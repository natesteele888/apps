{
"use strict";
/* Cage Night. Players and hits stay in this phone's own storage. Nothing is sent anywhere. */
const $ = (s, e = document) => e.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const canBT = !framed && !!(navigator.bluetooth && navigator.bluetooth.requestDevice);
const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 || /iPhone|iPad/.test(navigator.userAgent);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const avg = a => a.reduce((x, y) => x + y, 0) / a.length, r1 = n => n.toFixed(1), r0 = n => String(Math.round(n));

/* ---------- storage ---------- */
const KEY = { real: "cagenight.v1", practice: "cagenight.practice.v1", mode: "cagenight.mode", log: "cagenight.log.v1" };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
const blank = () => ({ v: 1, players: [], sessions: [], hits: [], cfg: { ball: "Baseball", ft: 7, park: "small", board: "ever" }, up: null });
let practice = framed || store.get(KEY.mode) === "practice";
let db = load(), saveBad = false;
function load() { const d = store.get(practice ? KEY.practice : KEY.real); if (d && d.v === 1) return d; return practice ? sample() : blank(); }
function save() { saveBad = !store.set(practice ? KEY.practice : KEY.real, db); }

/* ---------- baseball flight ----------
   The R10 sends no distance. This works one out for a real baseball: 5.1 oz, 2.9 in wide, thick sea-level air.
   Spin is not taken from the R10, since it only guesses spin for a ball with no marker dots; a usual amount for the launch angle is used. */
function flight(mph, up, side) {
  const A = Math.PI * .0366 ** 2, k = .5 * 1.2 * A / .145, cd = .37, rpm = Math.min(3000, Math.max(500, 600 + 60 * up));
  let v = mph * .44704, a = up * Math.PI / 180, x = 0, y = .76, vx = v * Math.cos(a), vy = v * Math.sin(a), t = 0, top = y;
  const path = [[0, y]], dt = .01, s2 = side * Math.PI / 180;
  while (y > 0 && t < 12) {
    const s = Math.hypot(vx, vy) || 1, S = .0366 * rpm * Math.PI / 30 / s, cl = 1 / (2.32 + .4 / S);
    const ax = -k * cd * s * vx - k * cl * s * vy, ay = -9.81 - k * cd * s * vy + k * cl * s * vx;
    vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; t += dt; top = Math.max(top, y);
    path.push([x, Math.max(0, y)]);
  }
  const ft = 3.28084;
  return { ft: x * ft, top: top * ft, secs: t, path: path.map(([d, h]) => [Math.sin(s2) * d * ft, Math.cos(s2) * d * ft, h * ft]) };
}
const memo = new Map();
const fly = h => { const k = h.id + "/" + aimOf(h); if (!memo.has(k)) memo.set(k, flight(h.mph, h.up ?? 15, dir(h) ?? 0)); return memo.get(k); };

/* ---------- reading the numbers fairly ---------- */
const BANDS = [["Grounders", -91, 10], ["Line drives", 10, 25], ["Fly balls", 25, 50], ["Pop-ups", 50, 91]];
const kind = up => up == null ? "" : BANDS.find(b => up >= b[1] && up < b[2])[0].replace(/s$/, "");
const sess = id => db.sessions.find(s => s.id === id), aimOf = h => (sess(h.s) || {}).aim || 0;
const dir = h => h.side == null ? null : h.side + aimOf(h);
const where = h => { const d = dir(h); if (d == null) return "no direction"; if (Math.abs(d) > 45) return d < 0 ? "foul, left" : "foul, right"; return d < -27 ? "left" : d < -9 ? "left center" : d <= 9 ? "middle" : d <= 27 ? "right center" : "right"; };
const real = h => (sess(h.s) || {}).ball !== "Plastic ball";
const of = (p, s) => db.hits.filter(h => h.p === p && (!s || h.s === s));
function sum(hs) {
  if (!hs.length) return null;
  const v = hs.map(h => h.mph).sort((a, b) => b - a), ang = hs.filter(h => h.up != null);
  return { n: hs.length, top: v[0], half: avg(v.slice(0, Math.ceil(v.length / 2))), good: ang.length ? ang.filter(h => h.up >= 8 && h.up <= 32).length / ang.length * 100 : null };
}
function turns(p) { const ids = [...new Set(of(p).map(h => h.s))]; return db.sessions.filter(s => ids.includes(s.id)).sort((a, b) => a.start - b.start); }
function pair(p) { const t = turns(p), now = t.at(-1); if (!now) return {}; return { now, then: t.slice(0, -1).filter(s => s.ball === now.ball).at(-1) }; }
const day = t => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
const player = id => db.players.find(p => p.id === id);
function session() {
  let s = db.sessions.at(-1); const last = db.hits.at(-1);
  const stale = s && Date.now() - Math.max(s.start, last && last.s === s.id ? last.t : 0) > 3 * 36e5;
  if (!s || stale || s.closed || s.ball !== db.cfg.ball) { s = { id: uid(), start: Date.now(), ball: db.cfg.ball, aim: 0, tilt: live.tilt || null, ft: db.cfg.ft }; db.sessions.push(s); }
  return s;
}
function addHit({ mph, up, side, src }, who) {
  const s = session(), before = of(who).filter(h => (sess(h.s) || {}).ball === s.ball);
  const h = { id: uid(), p: who, s: s.id, t: Date.now(), mph: +mph.toFixed(1), up: up == null ? null : +up.toFixed(1), side: side == null ? null : +side.toFixed(1), src };
  h.pb = before.length >= 5 && h.mph > Math.max(...before.map(x => x.mph));
  db.hits.push(h); save(); return h;
}
function board() {
  const s = db.sessions.at(-1), night = db.cfg.board === "night";
  return db.players.map(p => { const hs = of(p.id, night && s ? s.id : null).filter(h => (sess(h.s) || {}).ball === (s || db.cfg).ball); return hs.length ? { p, top: Math.max(...hs.map(h => h.mph)) } : null; }).filter(Boolean).sort((a, b) => b.top - a.top);
}

/* ---------- the log ---------- */
let lines = store.get(KEY.log) || [], logT;
function log(t) { lines.push(new Date().toLocaleTimeString([], { hour12: false }) + "  " + t); if (lines.length > 3000) lines = lines.slice(-3000); clearTimeout(logT); logT = setTimeout(() => store.set(KEY.log, lines), 500); const el = $("#log"); if (el) { el.textContent = lines.slice(-200).join("\n"); el.scrollTop = 1e9; } }
const logText = () => `Cage Night log, ${new Date().toLocaleString()}\nBrowser: ${navigator.userAgent}\nBluetooth in this browser: ${canBT ? "yes" : "no"}\nHits saved: ${db.hits.length}\nNo names and no serial number are in this file.\n\n` + lines.join("\n");

/* ---------- the R10 ---------- */
const live = { on: false, state: "off", step: null, attempt: 1, phase: null, tilt: null, err: null, fault: null, level: null, read: 0, swinger: null };
const STEPS = [["link", "Phone reaches the R10"], ["service", "Paired"], ["hello", "They say hello"], ["live", "Listening for hits"], ["hit", "First hit read"]];
let r10 = null, fake = null, lock = null;
const PH = { 0: "Waking it up", 1: "Checking the radar", 2: "Ready for a hit", 3: "Hit seen", 4: "Working it out", 5: "R10 has a problem" };
function heard(e) {
  if (e.step) { live.step = e.step; live.attempt = e.attempt || 1; live.state = e.step === "live" ? "on" : "busy"; if (e.step === "live") { live.on = true; live.err = null; r10.setTee(db.cfg.ft); awake(); } }
  if (e.phase != null) { live.phase = e.phase; if (e.phase === 3) live.swinger = db.up; if (e.phase === 2) live.fault = null; }
  if (e.tilt) { live.tilt = e.tilt; const s = db.sessions.at(-1); if (s && !s.tilt && Date.now() - s.start < 3 * 36e5) { s.tilt = e.tilt; save(); } }
  if (e.fault) live.fault = e.fault;
  if (e.level) { live.level = e.level; if (e.level === "good") { live.fault = null; r10.ask("level"); } }
  if (e.lost) { live.on = false; live.state = "busy"; live.step = "link"; }
  if (e.off) { live.on = false; live.state = "off"; live.step = null; }
  if (e.failed) { live.on = false; live.state = "off"; live.err = why(e.failed); }
  if (e.hit) {
    const b = e.hit.ball, who = live.swinger || db.up; live.swinger = null;
    if (!b || b.mph < 5) { live.miss = "The R10 saw a swing but not the ball."; }
    else if (!who) { live.miss = `Read ${r1(b.mph)} mph, but nobody was picked. Tap who's up.`; live.read++; }
    else { live.miss = null; live.read++; const h = addHit({ mph: b.mph, up: b.up, side: b.side, src: "r10" }, who); shown(h); }
    if (live.read) live.gotHit = true;
  }
  draw();
}
const HOLD = "Only one phone or tablet can hold the R10. Close Drop N Launch and Garmin Golf on every phone nearby, and turn Bluetooth off on the phone that used it last.";
function why(e) {
  const at = e.at || live.step;
  if (e.name === "NotFoundError") return { t: "Nothing was picked", d: "If the R10 wasn't in the list, hold its power button until the light is blue, then try again. " + HOLD, all: true };
  if (e.name === "NotAllowedError" || e.name === "SecurityError") return { t: "Chrome isn't allowed to use Bluetooth", d: "In your phone's Settings, open Apps, Chrome, Permissions, and allow Nearby devices. Then try again." };
  if (/already in use|rejected/.test(e.message)) return { t: "Something else is using the R10", d: HOLD + " Then turn the R10 off and on." };
  if (at === "link") return { t: "Your phone couldn't reach the R10", d: HOLD + " Turn the R10 off and on, stand within 10 feet, and try again." };
  if (at === "service" || /pairing/.test(e.message)) return { t: "Pairing didn't finish", d: "If your phone asks to pair, tap Pair. If the R10 is already in your phone's Bluetooth list, forget it there. Then hold the R10's power button until the light is blue and try again." };
  return { t: "It connected, then went quiet", d: "Turn the R10 off and on and try once more. If it does this twice, send the log and type hits in by hand for now." };
}
async function connect(all) {
  live.err = null; live.miss = null;
  let bt = navigator.bluetooth;
  if (practice) { fake = fake || new FakeR10({ delay: 60 }); bt = fake.bluetooth; }
  else if (!canBT) { live.err = noBT(); return draw(); }
  if (r10) { r10.disconnect(); }
  r10 = new R10Lib.R10({ bluetooth: bt, on: heard, log, handshakeMs: practice ? 3000 : 12000 });
  live.step = null; live.state = "busy"; live.phase = null; draw();
  try { await r10.choose(all); await r10.connect(); }
  catch (e) { log("Gave up: " + (e.name || "") + " " + e.message); live.state = "off"; live.on = false; live.err = why(e); }
  draw();
}
const noBT = () => isApple ? { t: "Safari and Chrome can't use Bluetooth on an iPhone", d: "Open this page in Bluefy, a free browser from the App Store that can. That has not been tried with an R10 yet." }
  : framed ? { t: "This preview can't use Bluetooth", d: "Turn practice mode on to see it work with a pretend R10." } : { t: "This browser can't use Bluetooth", d: "Open the page in Chrome on an Android phone." };
async function awake() { try { if (!lock && navigator.wakeLock) { lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => lock = null); } } catch (e) {} }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && (live.on || tvOn)) awake(); });

/* ---------- pictures ---------- */
const PARKS = { small: ["200 ft fence, 60 ft bases", 200, 200, 60], mid: ["225 to 275 ft fence, 70 ft bases", 225, 275, 70], full: ["330 to 400 ft fence, 90 ft bases", 330, 400, 90] };
const park = () => PARKS[db.cfg.park] || PARKS.small;
const fence = deg => { const [, c, m] = park(); return c + (m - c) * Math.max(0, Math.cos(2 * deg * Math.PI / 180)); };
function pen(cv) { const w = cv.clientWidth, h = cv.clientHeight, q = Math.min(3, devicePixelRatio || 1); if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); } const c = cv.getContext("2d"); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); return [c, w, h]; }
const pol = (r, deg) => [Math.sin(deg * Math.PI / 180) * r, Math.cos(deg * Math.PI / 180) * r];
function chart(cv, hits, hot) {
  const [c, w, h] = pen(cv); if (!w || !h) return;
  const F = Math.max(fence(0), fence(45)), far = Math.max(F * 1.1, Math.min(F * 1.4, 1.08 * Math.max(0, ...hits.filter(x => x.side != null && x.up != null && real(x)).map(x => fly(x).ft)))), k = Math.min((h - 26) / far, (w - 16) / (2 * pol(fence(45), 45)[0] * 1.06)), P = ([x, y]) => [w / 2 + x * k, h - 14 - y * k];
  const line = (pts, close) => { c.beginPath(); pts.forEach((p, i) => { const q = P(p); i ? c.lineTo(...q) : c.moveTo(...q); }); if (close) c.closePath(); };
  const arc = []; for (let d = -45; d <= 45; d += 3) arc.push(pol(fence(d), d));
  line([[0, 0], ...arc], true); c.fillStyle = "#2f7d4f"; c.fill();
  c.save(); c.clip(); for (let r = 0; r < far; r += 50) if (r / 50 % 2) { c.beginPath(); c.arc(...P([0, 0]), (r + 50) * k, 0, 7); c.arc(...P([0, 0]), r * k, 0, 7, true); c.fillStyle = "#ffffff0f"; c.fill(); }
  const b = park()[3]; c.beginPath(); c.arc(...P([0, b * .7]), b * 1.02 * k, 0, 7); c.fillStyle = "#b9814f"; c.fill();
  line([[0, b * .12], pol(b * .92, 41), [0, b * 1.3], pol(b * .92, -41)], true); c.fillStyle = "#2f7d4f"; c.fill(); c.restore();
  c.strokeStyle = "#f6f3e7"; c.lineWidth = 2; line([pol(fence(45), -45), [0, 0], pol(fence(45), 45)]); c.stroke();
  c.strokeStyle = "#ffd23f"; c.lineWidth = 4; line(arc); c.stroke();
  c.fillStyle = "#fff"; for (const p of [[0, 0], pol(b, 45), [0, b * 1.414], pol(b, -45)]) { const [x, y] = P(p); c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-3.5, -3.5, 7, 7); c.restore(); }
  c.font = "600 13px Barlow,sans-serif"; c.textAlign = "center"; c.fillStyle = "#f6f3e7"; c.fillText(Math.round(fence(0)) + " ft", P([0, 0])[0], P([0, fence(0)])[1] - 7);
  const lim = far * 1.15;
  for (const x of hits.filter(x => x.side != null && x.up != null && real(x))) {
    const f = fly(x), r = Math.min(f.ft, lim), me = hot && x.id === hot.id, d = Math.max(-80, Math.min(80, dir(x)));
    const [X, Y] = P(pol(r, d)); const cx = Math.max(8, Math.min(w - 8, X)), cy = Math.max(8, Math.min(h - 8, Y));
    if (me) { c.strokeStyle = "#ff5a47"; c.lineWidth = 3; c.beginPath(); c.moveTo(...P([0, 0])); c.lineTo(cx, cy); c.stroke(); }
    c.beginPath(); c.arc(cx, cy, me ? 9 : 5.5, 0, 7); c.fillStyle = me ? "#ff5a47" : "#ffd23f"; c.fill(); c.lineWidth = 1.5; c.strokeStyle = "#0a241b"; c.stroke();
  }
}
let anim = 0;
function park3d(cv, hits, hot, frac) {
  const [c, w, h] = pen(cv); if (!w || !h) return;
  const far = fence(0), E = [0, -far * .34, far * .2], look = [0, far * .5, far * .03];
  const f = [look[0] - E[0], look[1] - E[1], look[2] - E[2]], n = Math.hypot(...f), fw = f.map(v => v / n), upv = [0, -fw[2], fw[1]], zoom = Math.min(h * 1.12, w * .82);
  const P = ([x, y, z = 0]) => { const d = [x - E[0], y - E[1], z - E[2]], q = d[1] * fw[1] + d[2] * fw[2], s = zoom / Math.max(1, q); return [w / 2 + d[0] * s, h * .46 - (d[1] * upv[1] + d[2] * upv[2]) * s, s]; };
  const line = (pts, close) => { c.beginPath(); pts.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); if (close) c.closePath(); };
  const sky = c.createLinearGradient(0, 0, 0, h * .45); sky.addColorStop(0, "#081c2c"); sky.addColorStop(1, "#23566a"); c.fillStyle = sky; c.fillRect(0, 0, w, h);
  const hz = P([0, far * 6, 0])[1]; c.fillStyle = "#1b5236"; c.fillRect(0, hz, w, h - hz);
  const arc = [], wall = []; for (let d = -45; d <= 45; d += 3) { const p = pol(fence(d), d); arc.push(p); wall.push([p[0], p[1], far * .03]); }
  line([[0, 0], ...arc], true); c.fillStyle = "#2f7d4f"; c.fill();
  const b = park()[3], ring = (cx, cy, r) => { const o = []; for (let a = 0; a < 6.3; a += .2) o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); return o; };
  c.save(); line([[0, -b * .3], pol(b * 2.4, -52), pol(b * 2.4, 52)], true); c.clip(); line(ring(0, b * .7, b * 1.02), true); c.fillStyle = "#b9814f"; c.fill(); c.restore();
  line([[0, b * .14], pol(b * .92, 41), [0, b * 1.3], pol(b * .92, -41)], true); c.fillStyle = "#2f7d4f"; c.fill(); line(ring(0, b * .72, b * .09), true); c.fillStyle = "#b9814f"; c.fill();
  c.strokeStyle = "#f6f3e7"; c.lineWidth = 2; line([pol(fence(45), -45), [0, 0], pol(fence(45), 45)]); c.stroke();
  line([...arc, ...wall.slice().reverse()], true); c.fillStyle = "#0f3a5c"; c.fill(); c.strokeStyle = "#ffd23f"; c.lineWidth = 3; line(wall); c.stroke();
  c.fillStyle = "#fff"; for (const p of [[0, 0], pol(b, 45), [0, b * 1.414], pol(b, -45)]) { const [x, y, s] = P(p); c.beginPath(); c.ellipse(x, y, Math.max(3, 1.6 * s), Math.max(1.5, .7 * s), 0, 0, 7); c.fill(); }
  for (const x of hits.filter(x => x.side != null && x.up != null && real(x) && !(hot && hot.id === x.id))) { const q = P(fly(x).path.at(-1)); if (q[0] > 0 && q[0] < w && q[1] < h) { c.beginPath(); c.ellipse(q[0], q[1], 5, 3, 0, 0, 7); c.fillStyle = "#ffd23fcc"; c.fill(); } }
  if (hot && hot.side != null && hot.up != null && real(hot)) {
    const all = fly(hot).path, pts = all.slice(0, Math.max(2, Math.ceil(all.length * frac)));
    c.strokeStyle = "#0008"; c.lineWidth = 3; line(pts.map(p => [p[0], p[1], 0])); c.stroke();
    c.strokeStyle = "#ff5a47"; c.lineWidth = 5; c.lineJoin = c.lineCap = "round"; line(pts); c.stroke();
    const q = P(pts.at(-1)); c.beginPath(); c.arc(q[0], q[1], 7, 0, 7); c.fillStyle = "#fff"; c.fill();
  }
}
function trend(p) {
  const t = turns(p), ball = t.at(-1)?.ball, pts = t.filter(s => s.ball === ball).slice(-8).map(s => ({ s, ...sum(of(p, s.id)) }));
  if (pts.length < 2) return `<p class="dim">The trend starts after a second session with the same ball.</p>`;
  const W = 560, H = 230, vals = pts.flatMap(q => [q.top, q.half]), lo = Math.floor(Math.min(...vals) / 5) * 5 - 2, hi = Math.ceil(Math.max(...vals) / 5) * 5 + 3;
  const X = i => 34 + i * (W - 74) / (pts.length - 1), Y = v => H - 34 - (v - lo) / (hi - lo) * (H - 60), L = k => pts.map((q, i) => `${X(i)},${Y(q[k])}`).join(" ");
  const grid = []; for (let v = Math.ceil(lo / 5) * 5; v <= hi; v += 5) grid.push(`<path d="M30 ${Y(v)}H${W - 6}" stroke="#2c5e4b"/><text x="0" y="${Y(v) + 5}">${v}</text>`);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Exit velocity by session" style="font:500 15px Barlow,sans-serif;fill:#b5cabd">${grid.join("")}
  <polyline points="${L("half")}" fill="none" stroke="#8fe3a4" stroke-width="3"/><polyline points="${L("top")}" fill="none" stroke="#ffd23f" stroke-width="3"/>
  ${pts.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q.half)}" r="5" fill="#8fe3a4"/><circle cx="${X(i)}" cy="${Y(q.top)}" r="5" fill="#ffd23f"/>${pts.length < 6 || i % 2 === (pts.length - 1) % 2 ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${day(q.s.start)}</text>` : ""}`).join("")}
  <text x="${X(0)}" y="${Y(pts[0].top) - 11}" style="fill:#ffd23f">Top</text><text x="${X(0)}" y="${Y(pts[0].half) + 22}" style="fill:#8fe3a4">Best half</text></svg>`;
}

/* ---------- screens ---------- */
let tab = "hit", tvOn = false, view3d = true, hot = null, look = null, sure = null;
const TABS = [["hit", "Hit"], ["progress", "Progress"], ["team", "Team"], ["setup", "Setup"]];
const status = () => live.on ? [live.phase === 5 || live.fault ? "bad" : live.phase === 2 ? "on" : "mid", live.fault ? FAULT[live.fault][0] : PH[live.phase] || "Connected"] : live.state === "busy" ? ["mid", "Connecting"] : ["", "R10 not connected"];
const FAULT = { level: ["R10 isn't level", "Set it back to its usual tilt, then tap Reset level while it sits still."], hot: ["R10 is too hot", "Turn it off and let it cool."], radar: ["Radar is getting noise", "Move fans, metal and phones away from in front of it."], unknown: ["R10 reported a problem", "Turn it off and on."] };
const names = () => db.players.map(p => `<button data-up="${p.id}" class="${db.up === p.id ? "up" : ""}" aria-pressed="${db.up === p.id}">${esc(p.name)}</button>`).join("");
const delta = (a, b, unit) => { const d = a - b; return Math.abs(d) < .5 ? `<span>same</span>` : `<span class="${d > 0 ? "up2" : "dn"}">${d > 0 ? "+" : "−"}${r1(Math.abs(d))}${unit}</span>`; };
const manual = `<button data-act="manual">Type a hit in</button>`;
function S_hit() {
  const [dot, txt] = status(), p = player(db.up), last = p && of(p.id).at(-1), s = db.sessions.at(-1), tonight = p && s ? of(p.id, s.id) : [], t = sum(tonight), pr = p ? pair(p.id) : {}, before = pr.then && pr.now === s ? sum(of(p.id, pr.then.id)) : null, freshLast = last && s && last.s === s.id ? last : null;
  return `<header><h1>Cage Night</h1><button class="go" data-act="tv">TV screen</button></header>
  <button class="stat" data-tab="setup"><span class="dot ${dot}"></span><b>${txt}</b><i>${live.on ? "" : "Connect"}</i></button>
  ${live.on && live.fault ? `<div class="msg"><b>${FAULT[live.fault][0]}</b>${FAULT[live.fault][1]}${live.fault === "level" ? `<p><button data-act="cal">Reset level</button></p>` : ""}</div>` : ""}${live.miss ? `<div class="msg">${esc(live.miss)}</div>` : ""}
  ${db.players.length ? `<h2>${p ? "Who's up" : "Tap who's up"}</h2><div class="names">${names()}</div>` : `<h2>Add your hitters first</h2><p class="dim">Names stay on this phone.</p><button class="go" data-act="add">Add a player</button>`}
  ${p ? `<section class="last"><div class="who">${esc(p.name)}${freshLast?.pb ? ` <span style="color:var(--sun)">New best!</span>` : ""}</div>
  <div class="big">${freshLast ? r1(freshLast.mph) : "--"}<small>mph</small></div>
  ${freshLast ? `<div class="trio"><div><b>${freshLast.up == null ? "--" : r0(freshLast.up) + "°"}</b><span>${kind(freshLast.up) || "launch angle"}</span></div><div><b>${freshLast.up != null && real(freshLast) ? r0(fly(freshLast).ft) + " ft" : "--"}</b><span>est. carry</span></div><div><b style="font-size:22px;line-height:30px">${where(freshLast)}</b><span>direction</span></div></div>
  <div class="row"><button data-act="move">Wrong kid?</button><button data-act="undo">Delete it</button></div>` : `<p class="dim">Waiting for the first hit.</p>`}</section>
  ${t ? `<div class="trio"><div><b>${r1(t.top)}</b><span>top tonight</span></div><div><b>${r1(t.half)}</b><span>best half average</span></div><div><b>${t.n}</b><span>hits</span></div></div>
  ${before && t.n >= 5 && before.n >= 5 ? `<p>Best half against ${day(pr.then.start)}: ${delta(t.half, before.half, " mph")}</p>` : ""}<canvas data-chart="${p.id}" style="height:300px"></canvas>` : ""}` : ""}
  <div class="row" style="margin-top:12px">${db.players.length ? manual : ""}${practice && live.on && p ? `<button class="go" data-act="fakehit">Pretend swing</button>` : ""}</div>`;
}
function S_progress() {
  look = player(look) ? look : db.up || db.players[0]?.id; const p = player(look); if (!p) return `<h1>Progress</h1><p class="dim">Add a player on the Team screen.</p>`;
  const { now, then } = pair(p.id), a = now && of(p.id, now.id), b = then && of(p.id, then.id), A = a && sum(a), B = b && sum(b);
  return `<h1>Progress</h1><label><span>Player</span><select id="who">${db.players.map(q => `<option value="${q.id}" ${q.id === look ? "selected" : ""}>${esc(q.name)}</option>`).join("")}</select></label>
  ${!A ? `<p class="dim">No hits yet.</p>` : `<h2>Exit velocity by session</h2>${trend(p.id)}
  <h2>Same kind of hit, then and now</h2><table><tr><th>Average mph</th><th>${then ? day(then.start) : "Last time"}</th><th>${day(now.start)}</th><th>Change</th></tr>
  ${BANDS.map(([n, lo, hi]) => { const f = l => (l || []).filter(h => h.up != null && h.up >= lo && h.up < hi).map(h => h.mph), x = f(b), y = f(a); return `<tr><td>${n}</td><td class="n">${x.length ? r1(avg(x)) : "--"}</td><td class="n">${y.length ? r1(avg(y)) : "--"}</td><td>${x.length >= 3 && y.length >= 3 ? delta(avg(y), avg(x), "") : `<span class="dim small">need 3 each</span>`}</td></tr>`; }).join("")}
  <tr><td>Best half</td><td class="n">${B ? r1(B.half) : "--"}</td><td class="n">${r1(A.half)}</td><td>${B ? delta(A.half, B.half, "") : ""}</td></tr>
  <tr><td>At a good angle</td><td class="n">${B && B.good != null ? r0(B.good) + "%" : "--"}</td><td class="n">${A.good != null ? r0(A.good) + "%" : "--"}</td><td></td></tr></table>
  <p class="dim small">Grounders are only compared with grounders, and so on, so one low rocket doesn't hide a better night. A good angle is 8 to 32 degrees.</p>
  ${then && now.tilt && then.tilt && Math.abs(now.tilt.pitch - then.tilt.pitch) > 2 ? `<div class="msg"><b>The R10 sat differently</b>It was tilted ${r0(Math.abs(now.tilt.pitch - then.tilt.pitch))} degrees off last time, so don't read much into launch angle changes.</div>` : ""}
  <h2>Hit chart, ${day(now.start)}</h2><canvas data-chart="${p.id}" style="height:320px"></canvas>`}`;
}
function S_team() {
  const b = board();
  return `<h1>Team</h1><h2>Top exit velocity</h2><div class="row"><button data-board="ever" class="${db.cfg.board !== "night" ? "go" : ""}">All nights</button><button data-board="night" class="${db.cfg.board === "night" ? "go" : ""}">Tonight</button></div>
  <table>${b.map((x, i) => `<tr><td>${i + 1}. ${esc(x.p.name)}</td><td class="n">${r1(x.top)}</td></tr>`).join("") || `<tr><td class="dim">No hits yet</td></tr>`}</table>
  <p><button data-act="tops">Copy tonight's top speed and distance</button></p>
  <h2>Players</h2>${db.players.map(p => `<div class="row" style="margin:8px 0"><b style="flex:1 1 40%">${esc(p.name)} <span class="dim small">${of(p.id).length} hits</span></b><button data-edit="${p.id}" style="flex:0 0 auto">Edit</button></div>`).join("")}<p><button class="go" data-act="add">Add a player</button></p>
  <h2>Backup</h2><p class="dim">Players and hits are only on this phone. Clearing Chrome's data erases them.</p><div class="row"><button data-act="backup">Save a backup</button><button data-act="restore">Load a backup</button></div><input id="file" type="file" accept="application/json,.json" hidden>`;
}
function S_setup() {
  const at = STEPS.findIndex(s => s[0] === live.step), done = i => live.gotHit && live.on ? true : live.on ? i < 4 : i < at, s = db.sessions.at(-1), prev = db.sessions.filter(x => x.tilt && x !== s).at(-1), nowT = live.tilt, off = nowT && prev ? Math.max(Math.abs(nowT.pitch - prev.tilt.pitch), Math.abs(nowT.roll - prev.tilt.roll)) : null, aim = s?.aim || 0;
  return `<h1>Setup</h1>
  ${!live.on ? `<ol class="how"><li>${HOLD}</li><li>Stand the R10 6 to 8 feet behind the hitter, at waist height, tipped back about 10 degrees, with its red line pointing where the pitcher would stand.</li><li>Hold its power button until the light is blue.</li><li>Tap Connect, pick Approach R10, and tap Pair if your phone asks.</li></ol>` : ""}
  <div class="row">${live.on ? `<button data-act="off">Disconnect</button>` : `<button class="go" data-act="connect" ${live.state === "busy" ? "disabled" : ""}>${live.state === "busy" ? "Connecting, try " + live.attempt : "Connect to the R10"}</button>`}${live.state === "busy" ? `<button data-act="off">Stop</button>` : ""}</div>
  ${live.err ? `<div class="msg" role="alert"><b>${live.err.t}</b>${live.err.d}${live.err.all ? `<p><button data-act="all">Show everything nearby</button></p>` : ""}</div>` : ""}
  ${live.on && live.gotHit ? `<div class="msg ok"><b>It works. ${live.read} ${live.read === 1 ? "hit" : "hits"} read.</b>Hit 5 to 10 more, then send the log below so the numbers can be checked.</div>` : ""}
  <ol class="steps" aria-live="polite">${STEPS.map(([k, n], i) => `<li><span class="dot ${done(i) ? "on" : live.state === "busy" && i === Math.max(0, at) || live.on && i === 4 ? "mid" : ""}"></span>${n}${live.on && i === 4 && !live.gotHit ? `<span class="dim">: pick a hitter and hit one</span>` : ""}</li>`).join("")}</ol>
  ${live.on && live.fault ? `<div class="msg"><b>${FAULT[live.fault][0]}</b>${FAULT[live.fault][1]}</div>` : ""}
  ${live.on ? `<h2>Same setup as last time?</h2><p>${nowT ? `Tilted back ${r1(nowT.pitch)}°, leaning sideways ${r1(nowT.roll)}°.` : "Reading the tilt."} ${off == null ? "" : off <= 2 ? `<b class="up2">Matches last time.</b>` : `<b class="dn">Last time it was ${r1(prev.tilt.pitch)}° and ${r1(prev.tilt.roll)}°.</b> Move it until they match.`}</p>
  <div class="row"><button data-act="level">Read tilt again</button><button data-act="cal">Reset level</button></div>
  <p><b>Aim:</b> hit one straight up the middle, then tap below. ${aim ? `Corrected by ${r1(aim)}°.` : ""}</p><button data-act="aim" ${s && db.hits.at(-1)?.s === s.id ? "" : "disabled"}>That last hit was up the middle</button>` : ""}
  <h2>Tonight</h2><label><span>Ball</span><select data-cfg="ball">${["Baseball", "Softball", "Plastic ball"].map(b => `<option ${db.cfg.ball === b ? "selected" : ""}>${b}</option>`).join("")}</select></label>
  <label><span>R10 to the hitter</span><select data-cfg="ft">${[6, 7, 8].map(n => `<option value="${n}" ${db.cfg.ft === n ? "selected" : ""}>${n} feet</option>`).join("")}</select></label>
  <label><span>Field on the TV</span><select data-cfg="park">${Object.entries(PARKS).map(([k, v]) => `<option value="${k}" ${db.cfg.park === k ? "selected" : ""}>${v[0]}</option>`).join("")}</select></label>
  <button data-act="newsession">Start a new session</button>
  <h2>If it won't connect</h2><p class="dim">Type hits in on the Hit screen, and send this log.</p><div class="row"><button data-act="sharelog">Send the log</button><button data-act="copylog">Copy it</button></div><pre id="log">${esc(lines.slice(-200).join("\n") || "Nothing yet.")}</pre>
  <h2>Practice mode</h2><p class="dim">Made-up players and a pretend R10, kept apart from your real hits.</p><button data-act="practice" ${framed ? "disabled" : ""}>${practice ? "Turn practice off" : "Turn practice on"}</button>
  ${window.cageGate ? `<h2>Sign-in</h2><p class="dim">Signing out locks Cage Night. It signs this phone out of your other private apps too. Players and hits stay saved on this phone.</p><button data-act="signout">Sign out</button>` : ""}`;
}
function S_tv() {
  const p = player(db.up), s = db.sessions.at(-1), hs = p && s ? of(p.id, s.id) : [], last = hs.at(-1), t = sum(hs), ever = p ? sum(of(p.id).filter(h => (sess(h.s) || {}).ball === (s || {}).ball)) : null, b = board();
  return `<div class="me"><h2>${p ? esc(p.name) : "Who's up?"}</h2><div class="ev">${last ? r1(last.mph) : "--"}</div><div class="evl">mph exit velo ${last?.pb ? `<b class="pb">New best!</b>` : ""}</div>
  <div class="duo"><div><b>${last && last.up != null ? r0(last.up) + "°" : "--"}</b><span>${last ? kind(last.up) || "angle" : "angle"}</span></div><div><b>${last && last.up != null && real(last) ? r0(fly(last).ft) : "--"}</b><span>ft carry, est.</span></div><div><b>${t ? r1(t.top) : "--"}</b><span>top tonight</span></div><div><b>${ever ? r1(ever.top) : "--"}</b><span>best ever</span></div></div></div>
  <div class="mid"><canvas id="tvfield"></canvas><div class="cap">${practice ? "Sample data. " : ""}${last && !real(last) ? "No flight for plastic balls." : "Flight is worked out from speed and angle."}</div></div>
  <div class="lb"><h2>Top exit velo</h2><p>${db.cfg.board === "night" ? "tonight, mph" : "all nights, mph"}</p>${b.slice(0, 7).map((x, i) => `<div class="${p && x.p.id === p.id ? "hot" : ""}"><em>${i + 1}</em><span>${esc(x.p.name)}</span><b>${r1(x.top)}</b></div>`).join("")}</div>
  <div class="strip"><button class="t" data-act="tvoff">Exit</button><button class="t" data-act="view">${view3d ? "From above" : "3D"}</button><span class="dot ${status()[0]}" title="${status()[1]}"></span>${names()}${practice ? `<button class="t" data-act="fakehit">Pretend swing</button>` : ""}</div>`;
}
let raf = 0;
function draw() {
  const y = $("#tv .strip")?.scrollLeft;
  if (tvOn) { $("#tv").innerHTML = S_tv(); if (y) $("#tv .strip").scrollLeft = y; field(); return; }
  $("#app").innerHTML = (practice ? `<p class="demo">Practice mode: made-up players and hits</p>` : "") + (saveBad ? `<div class="msg"><b>This phone isn't saving hits</b>Its storage is full or blocked.</div>` : "") + { hit: S_hit, progress: S_progress, team: S_team, setup: S_setup }[tab]();
  $("#nav").innerHTML = TABS.map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}" ${tab === k ? `aria-current="page"` : ""}>${n}</button>`).join("");
  charts();
}
function charts() { for (const cv of document.querySelectorAll("canvas[data-chart]")) { const s = pair(cv.dataset.chart).now; if (s) chart(cv, of(cv.dataset.chart, s.id), tab === "hit" ? of(cv.dataset.chart, s.id).at(-1) : null); } }
function field() {
  cancelAnimationFrame(raf); const cv = $("#tvfield"), s = db.sessions.at(-1); if (!cv) return;
  const hs = db.up && s ? of(db.up, s.id) : [], last = hs.at(-1), flying = hot && last && hot.id === last.id;
  if (!view3d) return chart(cv, hs, last);
  const secs = last && last.up != null ? fly(last).secs : 1, still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const go = () => { const f = flying && !still ? Math.min(1, (performance.now() - anim) / (secs * 1000)) : 1; park3d(cv, hs, last, f); if (f < 1) raf = requestAnimationFrame(go); }; go();
}
function shown(h) { hot = h; anim = performance.now(); }
addEventListener("resize", () => tvOn ? field() : charts());

/* ---------- small forms ---------- */
let onSubmit = null;
function sheet(html, submit) { const el = $("#sheet"); el.innerHTML = `<form>${html}</form>`; el.hidden = false; onSubmit = submit; $("input,button", el)?.focus(); }
function shut() { $("#sheet").hidden = true; $("#sheet").innerHTML = ""; onSubmit = null; }
const btns = (yes, extra = "") => `<div class="row" style="margin-top:14px"><button class="go">${yes}</button><button type="button" data-act="shut">Close</button>${extra}</div>`;
function editPlayer(id, draft) {
  const p = player(id);
  sheet(`<h2 style="margin-top:0">${p ? "Edit player" : "Add a player"}</h2><label><span>First name or nickname</span><input id="pname" maxlength="16" required autocomplete="off" value="${esc(draft || p?.name || "")}"></label>${btns(p ? "Save" : "Add", p ? `<button type="button" class="warn" data-del="${p.id}">${sure === p.id ? "Tap again to erase their " + of(p.id).length + " hits" : "Remove"}</button>` : "")}`, () => {
    const n = $("#pname").value.trim(); if (!n) return; if (p) p.name = n; else { const q = { id: uid(), name: n }; db.players.push(q); db.up = db.up || q.id; } save(); shut(); draw();
  });
}
function typeHit() {
  if (!player(db.up)) return say("Tap who's up first.");
  sheet(`<h2 style="margin-top:0">Hit for ${esc(player(db.up).name)}</h2><label><span>Exit velocity, mph</span><input id="m1" inputmode="decimal" required></label><label><span>Launch angle, degrees (optional)</span><input id="m2" inputmode="decimal"></label><label><span>Direction (optional)</span><select id="m3"><option value="">Not sure</option><option value="-36">Left</option><option value="-18">Left center</option><option value="0">Middle</option><option value="18">Right center</option><option value="36">Right</option></select></label><p id="bad" class="dn"></p>${btns("Save hit")}`, () => {
    const m = parseFloat($("#m1").value), u = $("#m2").value.trim() === "" ? null : parseFloat($("#m2").value), d = $("#m3").value === "" ? null : +$("#m3").value;
    if (!(m >= 5 && m <= 125)) return $("#bad").textContent = "Exit velocity should be between 5 and 125.";
    if (u != null && !(u >= -60 && u <= 90)) return $("#bad").textContent = "Launch angle should be between -60 and 90.";
    const s = session(); shown(addHit({ mph: m, up: u, side: d == null ? null : d - (s.aim || 0), src: "typed" }, db.up)); shut(); draw();
  });
}
const say = t => sheet(`<p>${esc(t)}</p>${btns("OK")}`, shut);
async function copy(t, ok) { try { await navigator.clipboard.writeText(t); say(ok); } catch (e) { sheet(`<label><span>Press and hold to copy</span><textarea id="cp" rows="10" style="width:100%;background:var(--deep);color:inherit">${esc(t)}</textarea></label>${btns("Done")}`, shut); } }
async function share(name, text, type) {
  const f = new File([text], name, { type });
  try { if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], title: name }); } catch (e) { if (e.name === "AbortError") return; }
  if (framed) return copy(text, "Copied.");
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const stamp = () => { const d = new Date(), z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`; };

/* ---------- taps ---------- */
const act = {
  connect: () => connect(false), all: () => connect(true), off: () => r10 && r10.disconnect(), add: () => editPlayer(null), manual: typeHit, shut,
  level: () => r10?.ask("level"), cal: () => r10?.ask("calibrate"),
  aim() { const s = db.sessions.at(-1), h = db.hits.at(-1); if (!s || !h || h.s !== s.id || h.side == null) return; if (Math.abs(h.side) > 15) return say(`That hit read ${r0(Math.abs(h.side))} degrees off, too much to correct here. Turn the R10 toward the pitcher and hit another.`); s.aim = +(-h.side).toFixed(1); log("Aim set by " + s.aim); save(); draw(); },
  undo() { const h = of(db.up).at(-1); if (h) { db.hits = db.hits.filter(x => x !== h); save(); draw(); } },
  move() { const h = of(db.up).at(-1); if (h) sheet(`<h2 style="margin-top:0">Whose hit was it?</h2><div class="names">${db.players.filter(p => p.id !== h.p).map(p => `<button type="button" data-mv="${h.id}|${p.id}">${esc(p.name)}</button>`).join("")}</div><button type="button" data-act="shut">Close</button>`, shut); },
  async tv() { tvOn = true; $("#tv").hidden = false; awake(); try { await document.documentElement.requestFullscreen({ navigationUI: "hide" }); await screen.orientation.lock("landscape"); } catch (e) {} draw(); },
  tvoff() { tvOn = false; $("#tv").hidden = true; try { screen.orientation.unlock(); } catch (e) {} if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); draw(); },
  view() { view3d = !view3d; draw(); },
  async fakehit() { if (!live.on) { await connect(); } if (!db.up) return; const g = () => (Math.random() + Math.random() + Math.random()) / 3 - .5, p = player(db.up); fake.hit(Math.max(35, (p.base || 60) + g() * 26), 14 + g() * 70, g() * 85); },
  newsession() { const s = db.sessions.at(-1); if (s) s.closed = true; save(); say("The next hit starts a new session."); draw(); },
  practice() { if (r10) r10.disconnect(); practice = !practice; store.set(KEY.mode, practice ? "practice" : "real"); fake = null; r10 = null; Object.assign(live, { on: false, state: "off", step: null, phase: null, tilt: null, err: null, fault: null, read: 0, gotHit: false, miss: null }); db = load(); memo.clear(); draw(); },
  sharelog: () => share(`cage-night-log-${stamp()}.txt`, logText(), "text/plain"), copylog: () => copy(logText(), "Log copied."),
  tops() { const s = db.sessions.at(-1); if (!s) return; const t = db.players.map(p => { const h = of(p.id, s.id); return h.length ? `${p.name}: ${r1(Math.max(...h.map(x => x.mph)))} mph${real(h[0]) && h.some(x => x.up != null) ? `, ${r0(Math.max(...h.filter(x => x.up != null).map(x => fly(x).ft)))} ft` : ""}` : null; }).filter(Boolean).join("\n"); copy(t, "Copied, ready to type into Hit Night."); },
  backup: () => share(`cage-night-backup-${stamp()}.json`, JSON.stringify(db), "application/json"), restore: () => $("#file").click()
};
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.tab) { tab = d.tab; sure = null; draw(); scrollTo(0, 0); }
  else if (d.up) { db.up = d.up; live.miss = null; save(); draw(); }
  else if (d.act) act[d.act] && act[d.act]();
  else if (d.board) { db.cfg.board = d.board; save(); draw(); }
  else if (d.edit) editPlayer(d.edit);
  else if (d.del) { if (sure !== d.del) { sure = d.del; editPlayer(d.del, $("#pname").value); } else { db.players = db.players.filter(p => p.id !== d.del); db.hits = db.hits.filter(h => h.p !== d.del); if (db.up === d.del) db.up = null; sure = null; save(); shut(); draw(); } }
  else if (d.mv) { const [h, p] = d.mv.split("|"); db.hits.find(x => x.id === h).p = p; save(); shut(); draw(); }
});
document.addEventListener("submit", e => { e.preventDefault(); onSubmit && onSubmit(); });
document.addEventListener("change", async e => {
  const t = e.target;
  if (t.id === "who") { look = t.value; draw(); }
  else if (t.dataset.cfg) { db.cfg[t.dataset.cfg] = t.dataset.cfg === "ft" ? +t.value : t.value; if (t.dataset.cfg === "ft") r10?.setTee(+t.value); save(); }
  else if (t.id === "file" && t.files[0]) { try { const d = JSON.parse(await t.files[0].text()); if (d.v !== 1 || !Array.isArray(d.players) || !Array.isArray(d.hits) || !Array.isArray(d.sessions)) throw 0; sheet(`<h2 style="margin-top:0">Replace what's here?</h2><p>The backup has ${d.players.length} players and ${d.hits.length} hits. It replaces the ${db.hits.length} hits on this phone.</p>${btns("Replace")}`, () => { db = { ...blank(), ...d }; memo.clear(); save(); shut(); draw(); }); } catch (x) { say("That file isn't a Cage Night backup."); } }
});
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && tvOn) act.tvoff(); });

/* ---------- made-up players for practice ---------- */
function sample() {
  const d = blank(); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, g = () => (rnd() + rnd() + rnd()) / 3 - .5;
  d.players = [["Rocket", 66], ["Moose", 70], ["Dash", 58], ["Biscuit", 55], ["Turbo", 62], ["Noodle", 51], ["Champ", 64], ["Pickles", 48]].map(([name, base], i) => ({ id: "s" + i, name, base }));
  const now = Date.now();
  [28, 21, 14, 7, 0].forEach((ago, k) => { const s = { id: "n" + k, start: now - ago * 864e5 - (ago ? 0 : 36e5), ball: "Baseball", aim: 0, ft: 7, tilt: { roll: .4, pitch: 9.6 + k * .1 } }; d.sessions.push(s);
    d.players.forEach((p, i) => { for (let n = 0; n < (ago ? 12 : 9); n++) d.hits.push({ id: `h${k}-${i}-${n}`, p: p.id, s: s.id, t: s.start + n * 6e4, mph: +(p.base + k * 1.1 + g() * 24).toFixed(1), up: +(15 + g() * 62).toFixed(1), side: +(g() * 88).toFixed(1), src: "sample" }); }); });
  d.up = "s0"; return d;
}

act.signout = () => window.cageGate && window.cageGate.out();

/* ---------- start ---------- */
draw();
if (!framed && navigator.storage?.persist) navigator.storage.persist().catch(() => {});
window.claude?.hot?.snapshot?.(() => ({ name: $("#pname")?.value || "" }));
window.claude?.hot?.ready?.(d => { if (d && d.name) editPlayer(null, d.name); });
if (typeof globalThis.__test === "object") Object.assign(globalThis.__test, { get db() { return db; }, set db(v) { db = v; }, act, live, flight, sum, pair, board, addHit, chart, park3d, fly, of, connect, heard, draw, why, get fake() { return fake; }, get r10() { return r10; }, logText, session, blank });
}
