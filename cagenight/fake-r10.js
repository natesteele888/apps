/* A pretend R10 that speaks the same bytes as the notes describe, for practice and tests.
   It proves our side of the conversation, not that a real R10 behaves this way. */
(function (root) {
"use strict";
const L = typeof module !== "undefined" ? require("./r10.js") : root.R10Lib;
const { T, frame, ack, wrap, parseFrame, pbFrame, fields, fMsg, fInt, fFloat, u16, u32 } = L;
class Em { constructor() { this.l = {}; } addEventListener(t, f) { (this.l[t] ||= new Set()).add(f); } removeEventListener(t, f) { this.l[t]?.delete(f); } fire(t, e) { for (const f of [...(this.l[t] || [])]) f(e); } }
class FakeR10 {
  constructor(o = {}) {
    this.o = Object.assign({ handle: 3, chunk: 20, failLinks: 0, quietTimes: 0, registerStatus: 0, helloOn: "2810", wrongHello: "quiet", pairWaits: 0, wake: 0, notLevel: false, dupes: true, delay: 1, resend: 7500, tries: 3 }, o);
    this.buf = []; this.sent = []; this.shot = 0; this.num = 5800; this.waiting = new Map(); this.repeats = 0; this.notify = new Em();
    const self = this, dev = this.device = new Em();
    dev.name = "Approach R10";
    dev.gatt = {
      connected: false,
      async connect() { await tick(self.o.delay); if (self.o.failLinks-- > 0) { const e = new Error("Connection attempt failed."); e.name = "NetworkError"; throw e; } this.connected = true; self.buf = []; return this; },
      disconnect() { if (!this.connected) return; this.connected = false; dev.fire("gattserverdisconnected", {}); },
      async getPrimaryService() { return { getCharacteristic: async id => id === L.CH_NOTIFY ? self.cn : self.cw }; }
    };
    this.cn = Object.assign(this.notify, { async startNotifications() {}, async writeValueWithResponse(b) { await self.hello("2810", b); } });
    this.cw = { properties: { writeWithoutResponse: true, write: true }, async writeValueWithResponse(b) { await self.hello("2820", b); }, async writeValueWithoutResponse(b) { self.take([...b]); } };
    this.bluetooth = { requestDevice: async o => { self.asked = o; return dev; } };
  }
  raw(bytes) { const u = new Uint8Array(bytes); this.notify.fire("characteristicvaluechanged", { target: { value: new DataView(u.buffer) } }); }
  /* Like the real one in the log of Dec 28: every message has a number, and it's sent again until an answer names that number, three times in all. `lose` drops the first copy on the way. */
  tell(id, pb, type) {
    const key = type + "/" + id, w = { n: 1, timer: 0 }, go = () => this.push(pbFrame(id, pb, type)); if (this.lose > 0) this.lose--; else go();
    if (this.o.resend) { this.waiting.set(key, w); const again = () => { if (!this.device.gatt.connected || !this.waiting.has(key)) return this.waiting.delete(key); this.repeats++; go(); if (++w.n < this.o.tries) w.timer = setTimeout(again, this.o.resend); else this.waiting.delete(key); }; w.timer = setTimeout(again, this.o.resend); w.timer.unref?.(); }
  }
  push(f) { if (!this.device.gatt.connected) return; const w = wrap(f); for (let i = 0; i < w.length; i += this.o.chunk - 1) this.raw([this.o.handle, ...w.slice(i, i + this.o.chunk - 1)]); }
  /* helloOn says which channel this pretend R10 listens on; on the other it stays quiet or refuses the write */
  async hello(name, b) {
    (this.hellos ||= []).push(name);
    if (name !== this.o.helloOn) { if (this.o.wrongHello === "refuse") { const e = new Error("GATT operation not permitted."); e.name = "NotSupportedError"; throw e; } return; }
    this.register([...b]);
  }
  async register(b) {
    await tick(this.o.delay);
    if (this.o.quietTimes-- > 0) return;
    if (this.o.pairWaits-- > 0) return this.raw([0, 1, ...b.slice(2, 10), 1, 0, 2, 0, 0, 0]);
    this.raw([0, 1, ...b.slice(2, 10), 1, 0, this.o.registerStatus, this.o.handle, 0, 0]);
    if (this.o.registerStatus) return;
    const s = t => [t.length, ...Array.from(t, c => c.charCodeAt(0))];
    this.push(frame(T.INFO, [...u16(150), ...u16(3622), ...u32(0x5EED1D01), ...u16(450), ...u16(539), ...s("Approach R10"), ...s("ApproachR10"), 0]));
  }
  take(b) {
    if (b[0] !== this.o.handle) throw new Error("wrong handle");
    if (b.length > 20) throw new Error("write too long");
    for (const x of b.slice(1)) { if (x) this.buf.push(x); else if (this.buf.length) { const c = this.buf; this.buf = []; this.got(parseFrame(c)); } }
  }
  got(f) {
    this.sent.push(f);
    if (f.type === T.ACK && f.payload.length >= 9) { const key = (f.payload[0] | f.payload[1] << 8) + "/" + (f.payload[3] | f.payload[4] << 8), w = this.waiting.get(key); if (w && !f.payload[2] && !f.payload[9] && !f.payload[10]) { clearTimeout(w.timer); this.waiting.delete(key); } }
    const of = f.type === T.ACK ? L.fields && (f.payload[0] | f.payload[1] << 8) : 0;
    if (of === T.INFO) { this.push(frame(T.FIT_DEF, [1, 2, 3])); this.push(frame(T.CONFIG, [13, 0, 0, 0, 0x40, 0, 0, 0, 0, 0, 0, 0, 0, 0])); }
    if (f.type === T.CONFIG) { if (!(f.payload[4] & 0x40)) throw new Error("no swing sensor bit"); this.push(ack(T.CONFIG)); }
    if (f.type !== T.PB_REQ) return;
    const id = f.payload[0] | f.payload[1] << 8; this.push(ack(T.PB_REQ, [...u16(id), ...u32(0), 0, 0]));
    const e = fields(f.payload.slice(14)), res = pb => this.tell(id, pb, T.PB_RES);
    if (e[30]) res(fMsg(30, fMsg(2, fMsg(1, [...fInt(1, 0), ...fMsg(2, fInt(1, 8))]))));
    if (e[38]) {
      const c = fields(e[38]);
      if (c[3]) { res(fMsg(38, fMsg(4, fInt(1, this.o.wake)))); if (this.o.wake === 0) { this.phase(1); setTimeout(() => this.o.notLevel ? this.fault(3) : this.phase(2), this.o.delay * 5); } }
      if (c[5]) { this.levels = (this.levels || 0) + 1; this.onLevel?.(); res(fMsg(38, fMsg(6, fMsg(1, [...fFloat(1, (this.o.roll ?? 0.6) + this.shake()), ...fFloat(2, (this.o.pitch ?? 9.8) + this.shake())])))); }
      if (c[7]) { res(fMsg(38, fMsg(8, fInt(1, 0)))); this.o.notLevel = false; this.report(fMsg(4, [...fInt(1, 1), ...fInt(2, 0)])); this.phase(2); }
    }
  }
  report(m) { this.tell(++this.num & 0xffff, fMsg(30, fMsg(3, [...fInt(1, 8), ...fMsg(1001, m)])), T.PB_REQ); }
  shake() { return (Math.random() * 2 - 1) * (this.o.jitter || 0); }
  /* Like a bump on the real one: a problem with no name while it's moving, then "not level" with where it came to rest, and Ready. In between it says nothing. */
  bump(roll, pitch) { this.o.roll = roll; this.o.pitch = pitch; this.tip(0, roll + 1, pitch + 4); this.phase(2); this.tip(3, roll, pitch); this.phase(2); }
  tip(c, roll, pitch) { this.report(fMsg(3, [...fInt(1, c), ...fInt(2, 2), ...fMsg(3, [...fFloat(1, roll), ...fFloat(2, pitch)])])); }
  /* Somebody presses its button: it goes to sleep, and wakes when the app asks. */
  press() { this.phase(0); }
  phase(p) { this.report(fMsg(1, fInt(1, p))); }
  fault(c) { this.report(fMsg(3, [...fInt(1, c), ...fInt(2, 2), ...fMsg(3, [...fFloat(1, 4.5), ...fFloat(2, 21)])])); }
  async hit(mph, up, side, spin = 2400) {
    this.phase(3); await tick(this.o.delay * 10); this.phase(4); await tick(this.o.delay * 10);
    const ball = mph == null ? [] : fMsg(3, [...fFloat(1, up), ...fFloat(2, side), ...fFloat(3, mph / 2.236936), ...fFloat(4, 3), ...fFloat(5, spin), ...fInt(6, 0), ...fInt(7, 1)]);
    const m = fMsg(2, [...fInt(1, ++this.shot), ...fInt(2, 1), ...ball, ...fMsg(4, [...fFloat(1, 20), ...fFloat(2, 0), ...fFloat(3, 0), ...fFloat(4, 0)]), ...fMsg(5, fInt(3, this.clock?.() ?? Date.now() % 1e9))]);
    this.report(m); if (this.o.dupes) this.report(m);
    this.phase(2);
  }
  drop() { this.device.gatt.disconnect(); }
}
const tick = ms => new Promise(r => setTimeout(r, ms));
if (typeof module !== "undefined") module.exports = { FakeR10 }; else root.FakeR10 = FakeR10;
})(typeof window !== "undefined" ? window : globalThis);
