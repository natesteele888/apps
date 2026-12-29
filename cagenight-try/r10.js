/* Reads live hits from a Garmin Approach R10 over Bluetooth, from a web page.
   Own code, written from the public notes of the open source "10over" project
   (github.com/divotmaker/10over, MIT or Apache-2.0). Not made or approved by Garmin.
   Layers: MultiLink handle > COBS > length+type+CRC frame > protobuf message. */
(function (root) {
"use strict";
const uuid = s => `6a4e${s}-667b-11e3-949a-0800200c9a66`;
const SERVICE = uuid("2800"), CH_NOTIFY = uuid("2810"), CH_WRITE = uuid("2820");
const GARMIN = 0x0087;
const T = { ACK:5000, FIT_DEF:5011, FIT_DATA:5012, INFO:5024, PB_REQ:5043, PB_RES:5044, CONFIG:5050 };

/* ---------- bytes ---------- */
const u16 = n => [n & 255, (n >> 8) & 255];
const u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
const rd16 = (b, i) => b[i] | (b[i + 1] << 8);
const rd32 = (b, i) => (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0;
const hex = b => Array.from(b, x => x.toString(16).padStart(2, "0")).join(" ");

function crc16(b, n = b.length) {
  let c = 0;
  for (let i = 0; i < n; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c & 1 ? (c >> 1) ^ 0xA001 : c >> 1; }
  return c;
}
function cobsEncode(d) {
  const out = [0]; let at = 0, code = 1;
  for (let i = 0; i < d.length; i++) {
    if (d[i] === 0) { out[at] = code; at = out.length; out.push(0); code = 1; }
    else {
      out.push(d[i]); code++;
      if (code === 255 && i < d.length - 1) { out[at] = code; at = out.length; out.push(0); code = 1; }
    }
  }
  out[at] = code;
  return out;
}
function cobsDecode(d) {
  const out = []; let i = 0;
  while (i < d.length) {
    const code = d[i++];
    if (!code) throw new Error("bad COBS");
    if (i + code - 1 > d.length) throw new Error("short COBS");
    for (let k = 1; k < code; k++) out.push(d[i++]);
    if (code < 255 && i < d.length) out.push(0);
  }
  return out;
}

/* ---------- frames ---------- */
function frame(type, payload) {
  const f = [...u16(payload.length + 6), ...u16(type), ...payload];
  return [...f, ...u16(crc16(f))];
}
const ack = (type, extra = []) => frame(T.ACK, [...u16(type), 0, ...extra]);
/* The answer to a protobuf message, laid out the way the R10 answers ours: which message, how far into it, kept, no error. */
const got = (type, id, off = 0) => ack(type, [...u16(id), ...u32(off), 0, 0]);
const wrap = f => [0, ...cobsEncode(f), 0];
function parseFrame(cobs) {
  let f = cobsDecode(cobs);
  // A frame whose last CRC byte is zero can lose it in the wrapping. The length says so.
  if (f.length >= 2 && f.length === rd16(f, 0) - 1) f = [...f, 0];
  if (f.length < 6) throw new Error("short frame");
  if (crc16(f, f.length - 2) !== rd16(f, f.length - 2)) throw new Error("bad checksum");
  const short = (f[3] & 0x80) !== 0;                 // compact header with a counter
  return { type: short ? f[2] + 5000 : rd16(f, 2), payload: f.slice(4, -2) };
}
function hostInfo() {
  const str = s => [s.length, ...Array.from(s, c => c.charCodeAt(0))];
  return ack(T.INFO, [...u16(150), 255, 255, 255, 255, 255, 255, ...u16(100), 255, 255,
    ...str("CageNight"), ...str("Web"), ...str("Phone"), 1]);
}
function hostCaps() { const bits = new Array(13).fill(0); bits[3] = 0x40; return frame(T.CONFIG, [13, ...bits]); }
const pbFrame = (id, pb, type = T.PB_REQ) => frame(type, [...u16(id), ...u32(0), ...u32(pb.length), ...u32(pb.length), ...pb]);

/* ---------- protobuf, only what the R10 uses ---------- */
const varint = n => { const o = []; do { let b = n % 128; n = Math.floor(n / 128); o.push(n ? b | 128 : b); } while (n); return o; };
const fMsg = (no, body) => [...varint(no * 8 + 2), ...varint(body.length), ...body];
const fInt = (no, v) => [...varint(no * 8), ...varint(v)];
const fFloat = (no, v) => { const d = new DataView(new ArrayBuffer(4)); d.setFloat32(0, v, true); return [...varint(no * 8 + 5), ...new Uint8Array(d.buffer)]; };
function fields(b) {
  const o = {}; let i = 0;
  const vi = () => { let r = 0, m = 1, x; do { if (i >= b.length) throw new Error("short message"); x = b[i++]; r += (x & 127) * m; m *= 128; } while (x & 128); return r; };
  while (i < b.length) {
    const key = vi(), no = Math.floor(key / 8), w = key & 7; let v;
    if (w === 0) v = vi();
    else if (w === 5) { v = new DataView(new Uint8Array(b.slice(i, i + 4)).buffer).getFloat32(0, true); i += 4; }
    else if (w === 1) { v = null; i += 8; }
    else if (w === 2) { const n = vi(); if (i + n > b.length) throw new Error("short message"); v = b.slice(i, i + n); i += n; }
    else throw new Error("unknown field kind");
    o[no] = v;
  }
  return o;
}
const REQ = {
  subscribe: fMsg(30, fMsg(1, fMsg(1, fInt(1, 8)))),
  wake: fMsg(38, fMsg(3, [])),
  status: fMsg(38, fMsg(1, [])),
  level: fMsg(38, fMsg(5, [])),
  calibrate: fMsg(38, fMsg(7, [])),
  tee: yards => fMsg(38, fMsg(11, fFloat(5, yards)))
};
const PHASES = ["asleep", "checking the radar", "ready", "hit seen", "working it out", "fault"];
const FAULTS = { 0: "unknown", 1: "hot", 2: "radar", 3: "level" };
const SPIN = { 0: "guessed", 1: "from flight", 2: "other", 3: "read" };

function decode(pb) {
  const e = fields(pb), out = [];
  if (e[30]) {
    const a = fields(e[30]);
    if (a[2]) { const r = fields(a[2]); out.push({ kind: "subscribed", ok: r[1] ? (fields(r[1])[1] || 0) === 0 : false }); }
    if (a[3]) {
      const n = fields(a[3]);
      if (n[1001]) {
        const m = fields(n[1001]);
        if (m[2]) out.push(readHit(fields(m[2])));
        if (m[1]) out.push({ kind: "phase", phase: fields(m[1])[1] || 0 });
        if (m[3]) { const f = fields(m[3]); out.push({ kind: "fault", cause: FAULTS[f[1] || 0] || "unknown", tilt: f[3] ? tilt(f[3]) : null }); }
        if (m[4]) { const l = fields(m[4]); out.push({ kind: "levelCheck", verdict: l[1] || 0, attempt: l[2] || 0 }); }
      }
    }
  }
  if (e[38]) {
    const c = fields(e[38]);
    if (c[2]) { const s = fields(c[2]); out.push({ kind: "phase", asked: true, phase: s[1] ? fields(s[1])[1] || 0 : 0 }); }
    if (c[4]) out.push({ kind: "woke", result: fields(c[4])[1] || 0 });
    if (c[6]) { const l = fields(c[6]); if (l[1]) out.push({ kind: "tilt", tilt: tilt(l[1]) }); }
    if (c[8]) out.push({ kind: "calibrating", progress: fields(c[8])[1] || 0 });
    if (c[12]) out.push({ kind: "teeSet", ok: !!fields(c[12])[1] });
  }
  return out;
}
const tilt = b => { const t = fields(b); return { roll: t[1] || 0, pitch: t[2] || 0 }; };
function readHit(s) {
  const r = { kind: "hit", id: s[1] || 0, clock: s[5] ? fields(s[5])[3] || null : null, regular: s[2] === 1, ball: null, bat: null };
  if (s[3]) {
    const b = fields(s[3]);
    r.ball = { mph: (b[3] || 0) * 2.236936, up: b[1] || 0, side: b[2] || 0, spin: b[5] || 0, spinHow: SPIN[b[6] || 0] || "other",
               axis: -(b[4] || 0) };            // the device counts left as plus; here right is plus, like side
  }
  if (s[4]) { const c = fields(s[4]); r.bat = { mph: (c[1] || 0) * 2.236936, attack: c[4] || 0 }; }
  return r;
}

/* ---------- the connection ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
class R10 {
  /* on(event) gets: {step}, {phase}, {hit}, {fault}, {tilt}, {lost}, {level}; log(line) gets plain text */
  constructor({ bluetooth, on, log, handshakeMs = 12000, retryMs = 1200, helloMs = 4000, pairMs = 30000, iphone = false }) {
    Object.assign(this, { bt: bluetooth, on, log: log || (() => {}), handshakeMs, retryMs, helloMs, pairMs, iphone });
    this.device = null; this.live = false; this.stop = false; this.seen = new Map(); this.run = 0;
    this.lostCb = () => this.lost();
  }
  async choose(showAll) {
    const optionalServices = [SERVICE];
    this.log("Asking for a device" + (showAll ? " (showing everything nearby)" : ""));
    // The iPhone browser with Bluetooth in it has trouble with a filter on the maker, so there it goes by name alone.
    const filters = [{ namePrefix: "Approach" }, { manufacturerData: [{ companyIdentifier: GARMIN }] }].slice(0, this.iphone ? 1 : 2);
    let d;
    try { d = await this.bt.requestDevice(showAll ? { acceptAllDevices: true, optionalServices } : { filters, optionalServices }); }
    catch (e) { throw e && e.message !== undefined ? e : Object.assign(new Error("the browser gave code " + e), { name: "NotFoundError" }); }   // that browser can give a bare number
    if (this.device && this.device !== d) this.device.removeEventListener("gattserverdisconnected", this.lostCb);
    this.device = d;
    d.addEventListener("gattserverdisconnected", this.lostCb);
    this.log(`Picked "${d.name || "no name"}"`);
  }
  /* Tries the whole connection a few times before giving up. */
  async connect(tries = 3) {
    this.stop = false; let last;
    const run = ++this.run;
    for (let n = 1; n <= tries; n++) {
      if (this.stop || run !== this.run) return false;
      try { this.log(`Try ${n} of ${tries}`); await this.once(n); return true; }
      catch (e) {
        last = e; if (!e || e.message === undefined) e = last = new Error("the browser gave code " + e);
        this.log(`Try ${n} failed at "${this.at}": ${e.name || "Error"} ${e.message}`);
        // Hanging up closes the phone's pair question, so leave time to tap it when the refusal came from the phone.
        if (n < tries && !this.stop && (this.at === "hello" || this.at === "service") && this.device.gatt.connected && !/already in use|rejected|refused|quiet|no answer/.test(e.message)) {
          this.log("Leaving the link open in case the phone is asking to pair"); this.on({ pairing: true }); await wait(this.helloMs * 2);
          if (this.stop || run !== this.run) return false;
        }
        this.close();
        if (n < tries) await wait(this.retryMs * n);
      }
    }
    last.at = this.at; throw last;
  }
  step(at, n) { this.at = at; this.log("Step: " + at); this.on({ step: at, attempt: n }); }
  async once(n) {
    this.live = false; this.handle = null; this.buf = []; this.queue = Promise.resolve(); this.reqId = 1; this.had = new Map(); this.newest = null; this.stage = "register"; this.parts = null;
    this.busy = true;
    const done = new Promise((ok, no) => { this.ok = ok; this.no = no; });
    done.catch(() => {});
    let timer;
    const limit = (p, ms, what) => Promise.race([p, new Promise((_, no) => { timer = setTimeout(() => no(new Error(what)), ms); })]).finally(() => clearTimeout(timer));
    this.step("link", n);
    const gatt = await limit(this.device.gatt.connect(), 20000, "the phone could not reach it");
    this.step("service", n);
    const svc = await limit(gatt.getPrimaryService(SERVICE), 15000, "no answer about its services");
    this.cn = await svc.getCharacteristic(CH_NOTIFY);
    this.cw = await svc.getCharacteristic(CH_WRITE);
    if (this.cb && this.cbOn) this.cbOn.removeEventListener("characteristicvaluechanged", this.cb);
    this.cb = ev => { const v = ev.target.value; this.receive(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)); };
    this.cbOn = this.cn;
    this.cn.addEventListener("characteristicvaluechanged", this.cb);
    await limit(this.cn.startNotifications(), 30000, "pairing was not finished");
    this.step("hello", n);
    await this.register(limit, done);
    await limit(done, this.handshakeMs, "it went quiet during hello");
    this.live = true; this.busy = false;
    this.log("Connected and listening");
    this.on({ step: "live" });
    this.ask("level"); this.ask("status");
  }
  /* An iPhone can fail when two things are sent at once, so there everything waits its turn. Android stays as it was. */
  turn(f) { if (!this.iphone) return f(); const p = this.queue.then(f); this.queue = p.catch(() => {}); return p; }
  /* Says hello. 10over, which is known to work with an R10, says it on 2810. Garmin watches take it on 2820,
     so that is the backup, tried once if 2810 refuses or stays quiet. */
  async register(limit, done) {
    const hello = new Uint8Array([0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0]);
    const put = ch => ch.writeValueWithResponse && (!ch.properties || ch.properties.write !== false) ? ch.writeValueWithResponse(hello) : ch.writeValueWithoutResponse ? ch.writeValueWithoutResponse(hello) : ch.writeValue(hello);
    const say = ch => this.turn(() => put(ch));
    const answer = ms => Promise.race([new Promise(r => { this.onHello = r; }), done, wait(ms).then(() => "quiet")]);
    let bad = null;
    for (const [name, ch] of [["2810", this.cn], ["2820", this.cw]]) {
      if (this.stage !== "register") return;
      try {
        this.log("out hello on " + name);
        let a = answer(this.pairMs + this.helloMs); a.catch(() => {});
        await limit(say(ch), this.pairMs, "pairing was not finished");
        a = await Promise.race([a, wait(this.helloMs).then(() => this.stage === "register" ? "quiet" : 0)]);
        // 2 means it is waiting for the pairing to be accepted, so keep asking while the person taps Pair.
        for (const end = Date.now() + this.pairMs; a === 2; a = await answer(this.helloMs)) {
          if (Date.now() > end) throw new Error("pairing was not finished");
          this.log("It is waiting on pairing"); this.on({ pairing: true });
          await Promise.race([wait(this.helloMs / 2), done]);
          if (this.stage === "register") say(ch).catch(() => {}); else { a = 0; break; }
        }
        if (a === 0) { this.log("Hello worked on " + name); return; }
        throw new Error(a === "quiet" ? "it went quiet during hello" : ["", "service refused", "", "already in use", "rejected"][a] || "refused");
      } catch (e) {
        if (this.stage !== "register") return;
        this.log(`Hello on ${name} failed: ${e.message}`); this.queue = Promise.resolve();   // a hello that never came back must not hold up the next one
        if (!this.device.gatt.connected) throw e;
        if (!bad || /already in use|rejected|pairing/.test(e.message)) bad = e;
      }
    }
    throw bad;
  }
  /* Only a check that the R10 is still there when it says it's ready but has gone quiet. It asks the same question as on connecting,
     and only believes silence means trouble if this R10 has answered that question before. */
  check(quietMs = 45000, waitMs = 6000) {
    if (!this.live || !this.answers || this.asking || this.phase !== 2 || Date.now() - this.heardAt < quietMs) return;
    this.asking = true; const since = this.heardAt; this.ask("status");
    setTimeout(() => { this.asking = false; if (!this.live || this.heardAt !== since) return; this.log("No answer, so it may not be ready"); this.phase = null; this.on({ quiet: true }); }, waitMs);
  }
  receive(b) {
    this.heardAt = Date.now();
    if (b.length >= 14 && b[0] === 0 && b[1] === 1) {
      this.log("in  register " + hex(b));
      if (b[12] === 0 && (this.stage === "register" || this.stage === "info")) { this.handle = b[13]; this.stage = "info"; }
      if (this.onHello) this.onHello(b[12]);
      return;
    }
    if (this.stage === "register") return;
    if (b[0] !== this.handle) return;
    for (let i = 1; i < b.length; i++) {
      if (b[i] !== 0) { this.buf.push(b[i]); if (this.buf.length > 8192) this.buf = []; continue; }
      if (!this.buf.length) continue;
      const c = this.buf; this.buf = [];
      let f;
      try { f = parseFrame(c); } catch (e) { this.log(`in  unreadable (${e.message}) ${c.length} bytes`); continue; }
      try { this.handleFrame(f); } catch (e) { this.log(`in  ${f.type} not understood (${e.message})`); }
    }
  }
  handleFrame({ type, payload }) {
    // Messages that carry the device's own serial number are never written to the log. Answers we sent aren't either, and a message that only says what the R10 is doing goes in
    // as those few words, so one night of readings fits.
    const pb_ = type === T.PB_REQ || type === T.PB_RES, priv = [T.INFO, T.FIT_DEF, T.FIT_DATA, 5003, 5004].includes(type) || (type >= 5101 && type <= 5112);
    if (type === T.INFO) this.log(`in  5024 device info: product ${rd16(payload, 2)}, software ${rd16(payload, 8)}, protocol ${rd16(payload, 0)}`);
    else if (!pb_ && type !== T.ACK) this.log(`in  ${type} ${priv ? "(not kept)" : hex(payload)}`);
    if (type === T.INFO) { this.version = rd16(payload, 8); this.send(hostInfo(), "hello back"); this.stage = "caps"; }
    else if (type === T.FIT_DEF || type === T.FIT_DATA) this.send(ack(type, [0]));
    else if (type === T.CONFIG) { this.send(ack(type)); this.send(hostCaps(), "what we can do"); this.stage = "capsAck"; }
    else if (type === T.ACK) {
      const of = rd16(payload, 0), st = payload[2];
      if (st) { this.log(`It refused message ${of} with code ${st}`); if (!this.live) this.no(new Error(`it refused message ${of}, code ${st}`)); return; }
      if (of === T.CONFIG && this.stage === "capsAck") { this.stage = "subscribe"; this.request(REQ.subscribe, "send me hits"); }
    }
    else if (type === T.PB_REQ || type === T.PB_RES) {
      const id = rd16(payload, 0), off = rd32(payload, 2), total = rd32(payload, 6), len = rd32(payload, 10);
      this.send(this.oldAck ? ack(type) : got(type, id, off));                 // answer first, and say which message, or it sends the same one again every 7 to 8 seconds
      if (this.again(type, id, off)) return;
      let pb = payload.slice(14, 14 + len);
      if (total > pb.length) {
        if (off === 0) this.parts = { id, got: [] };
        if (!this.parts || this.parts.id !== id || this.parts.got.length !== off) return;
        this.parts.got.push(...pb); if (this.parts.got.length < total) return;
        pb = this.parts.got; this.parts = null;
      }
      const evs = decode(pb), old = type === T.PB_REQ && this.older(id);
      if (evs.some(ev => ev.kind !== "phase") || !evs.length) this.log(`in  ${type} ${hex(payload)}`);
      for (const ev of evs) if (ev.kind === "phase" && old) this.log(`#${id} came late (${PHASES[ev.phase] || ev.phase}), skipped`); else this.event(ev);
    }
  }
  /* A message the R10 sends twice counts once. */
  again(type, id, off) {
    const k = type + "/" + id + "/" + off, now = Date.now(); for (const [q, t] of this.had) if (now - t > 60000) this.had.delete(q); else break;
    if (this.had.has(k)) { this.log(`#${id} again`); return true; } this.had.set(k, now); return false;
  }
  /* Its messages are numbered. One that shows up after a newer one is old news about what the R10 is doing. A hit still counts, whenever it comes. */
  older(id) { if (this.newest == null) { this.newest = id; return false; } const d = (id - this.newest) & 0xffff; if (d && d < 0x8000) { this.newest = id; return false; } return d !== 0; }
  event(ev) {
    switch (ev.kind) {
      case "subscribed":
        if (!ev.ok) return this.no(new Error("it would not send hits"));
        if (this.stage === "subscribe") { this.stage = "wake"; this.request(REQ.wake, "wake up"); }
        break;
      case "woke":
        if (ev.result === 2) return this.no(new Error("it would not wake up"));
        if (this.stage === "wake") { this.stage = "live"; this.ok(); }
        if (ev.result === 1) this.setPhase(2);
        break;
      case "phase":
        if (ev.asked) this.answers = true;
        this.setPhase(ev.phase);
        if (ev.phase === 0 && this.live) this.request(REQ.wake, "wake up again");
        break;
      case "fault": this.log(`Fault: ${ev.cause}${ev.tilt ? ` roll ${ev.tilt.roll.toFixed(1)} pitch ${ev.tilt.pitch.toFixed(1)}` : ""}`); this.phase = null; this.on({ fault: ev.cause, tilt: ev.tilt }); break;   // so hearing "ready" again after this counts
      case "tilt": this.log(`Tilt: roll ${ev.tilt.roll.toFixed(1)} pitch ${ev.tilt.pitch.toFixed(1)}`); this.on({ tilt: ev.tilt }); break;
      case "calibrating": this.log("Level reset: " + ["started", "running", "failed"][ev.progress]); this.on({ level: ["started", "running", "failed"][ev.progress] }); break;
      case "levelCheck": this.log(`Level check: verdict ${ev.verdict}, attempt ${ev.attempt}`); this.on({ level: ev.attempt ? "failed" : ev.verdict === 1 ? "good" : "off" }); break;
      case "hit": {
        const now = Date.now(), key = ev.id;
        for (const [k, t] of this.seen) if (now - t > 60000) this.seen.delete(k);
        if (this.seen.has(key)) { this.log(`Hit ${key} again, ignored`); break; }
        this.seen.set(key, now);
        const b = ev.ball;
        this.log(b ? `HIT ${key}: ${b.mph.toFixed(1)} mph, up ${b.up.toFixed(1)}, side ${b.side.toFixed(1)}, spin ${Math.round(b.spin)} (${b.spinHow})` : `HIT ${key}: no ball data`);
        this.on({ hit: ev });
      }
    }
  }
  setPhase(p) { if (p === this.phase) return; this.phase = p; this.log("R10 is " + (PHASES[p] || p)); this.on({ phase: p, name: PHASES[p] }); }
  request(pb, why) { this.send(pbFrame(this.reqId++ & 0xffff, pb), why); }
  ask(what) { if (this.live) this.request(REQ[what], what); }
  setTee(feet) { if (this.live) this.request(REQ.tee(feet / 3), `set back ${feet} ft`); }
  send(f, why) {
    if (rd16(f, 2) !== T.ACK || why) this.log(`out ${rd16(f, 2)} ${why || "ok"}`);
    const w = wrap(f), h = this.handle, ch = this.cw, run = this.run;
    this.queue = this.queue.then(async () => {
      for (let i = 0; i < w.length; i += 19) {
        const part = new Uint8Array([h, ...w.slice(i, i + 19)]);
        if (ch.writeValueWithoutResponse && (!ch.properties || ch.properties.writeWithoutResponse)) await ch.writeValueWithoutResponse(part);
        else if (ch.writeValueWithResponse) await ch.writeValueWithResponse(part);
        else await ch.writeValue(part);
      }
    }).catch(e => { this.log("Send failed: " + (e && e.message !== undefined ? e.message : "code " + e)); if (!this.live && run === this.run) this.no(e); });
  }
  lost() {
    this.log("Bluetooth link dropped"); this.phase = null;
    if (this.busy) { this.no && this.no(new Error("the link dropped")); return; }
    if (!this.live) return;
    this.live = false; this.on({ lost: true });
    if (!this.stop) this.connect(8).catch(e => this.on({ failed: e }));
  }
  close() { this.busy = false; this.live = false; try { this.device && this.device.gatt.connected && this.device.gatt.disconnect(); } catch (e) {} }
  disconnect() { this.stop = true; this.run++; if (this.cbOn) { this.cbOn.removeEventListener("characteristicvaluechanged", this.cb); this.cbOn = null; } this.log("Disconnected by hand"); this.close(); this.phase = null; this.on({ off: true }); }
}
const api = { R10, SERVICE, CH_NOTIFY, CH_WRITE, T, crc16, cobsEncode, cobsDecode, frame, ack, got, wrap, parseFrame, pbFrame, decode, fields, fMsg, fInt, fFloat, REQ, hostCaps, hostInfo, u16, u32, hex };
if (typeof module !== "undefined") module.exports = api; else root.R10Lib = api;
})(typeof window !== "undefined" ? window : globalThis);
