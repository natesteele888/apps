{
"use strict";
/* Cage Night. Players and hits stay in this phone's own storage. Only a team someone tapped Share on goes anywhere: see teams.js. */
const $ = (s, e = document) => e.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const canBT = !framed && !!(navigator.bluetooth && navigator.bluetooth.requestDevice);
const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 || /iPhone|iPad/.test(navigator.userAgent);
const guest = () => !!(window.cageGate && window.cageGate.guest);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const avg = a => a.reduce((x, y) => x + y, 0) / a.length, r1 = n => n.toFixed(1), r0 = n => String(Math.round(n));

/* ---------- storage ---------- */
const KEY = { real: "cagenight.v1", practice: "cagenight.practice.v1", mode: "cagenight.mode", log: "cagenight.log.v1", watch: "cagenight.watch.v1", odd: "cagenight.unread.v1" };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
const BATS = ["USA", "USSSA"];   /* up here because made-up players need it while the app is still starting */
const blank = () => ({ v: 1, players: [], sessions: [], hits: [], cfg: { ball: "Baseball", ft: 7, park: "small", board: "ever", empty: 1 }, up: null });
let practice = framed || store.get(KEY.mode) === "practice";
let last = null, saveBad = false, odd = "", twice = 0;   /* last: what this copy of the app last read or wrote. odd: saved hits that couldn't be read, and where they were put */
let db = load();
function load() {
  const key = practice ? KEY.practice : KEY.real; let d = null; last = null; odd = ""; try { last = localStorage.getItem(key); d = JSON.parse(last); } catch (e) {}
  if (d && d.v === 1) return grow(d);
  if (last && !practice) { try { localStorage.setItem(KEY.odd, last); odd = "kept"; } catch (e) { odd = "full"; } }   /* never write over something that couldn't be read */
  return practice ? sample() : blank();
}
/* A birth date stays in this phone's own storage. Everything else in the app only ever uses the age worked out from it.
   An age typed in before there were birth dates stays until one is entered. */
function yrs(born, at) { const [y, m, d] = born.split("-").map(Number), t = new Date(at || Date.now()); return t.getFullYear() - y - (t.getMonth() + 1 < m || t.getMonth() + 1 === m && t.getDate() < d ? 1 : 0); }
function grow(d) { for (const p of d.players || []) if (p.born) p.age = yrs(p.born); if (d.cfg && !d.cfg.empty) { if (d.cfg.men) d.cfg.men = false; d.cfg.empty = 1; } return d; }   /* the field starts out empty in buckets: whoever had the pretend fielders on gets them switched off, once. Games always have them, derbies never do. */
/* ---------- the app open twice on one phone ----------
   Each open copy holds the whole list, so a copy left open in the background used to write its old list over the new hits. Now every save first looks at what's on
   the phone. If another copy has changed it since, both changes are kept: what each one added, took off or edited since the last time they agreed.
   `sv` counts the saves. A lower number than last time means an older version of the app wrote its old list back, so nothing missing from that one counts as taken off. */
const plain = x => !!x && typeof x === "object" && !Array.isArray(x), idIn = x => plain(x) ? x.id ?? x.p : undefined, listed = l => Array.isArray(l) && l.every(x => idIn(x) != null), twin = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
function blend(b, m, t, old) {
  for (const k of new Set([...Object.keys(b), ...Object.keys(m), ...Object.keys(t)])) {
    if (k === "sv" || twin(m[k], t[k]) || twin(t[k], b[k])) continue;
    if (listed(m[k] ?? []) && listed(t[k] ?? []) && (m[k] || t[k])) { const l = blendList(listed(b[k]) ? b[k] : [], m[k] || [], t[k] || [], old); if (l.length || m[k] || t[k]) m[k] = l; }
    else if (plain(m[k]) && plain(t[k])) blend(plain(b[k]) ? b[k] : {}, m[k], t[k], old);
    else if (!old && twin(m[k], b[k])) { if (t[k] === undefined) delete m[k]; else m[k] = t[k]; }
  }
  return m;
}
function blendList(b, m, t, old) {
  const by = l => new Map(l.map(x => [idIn(x), x])), B = by(b), M = by(m), T = by(t), mine = !old && twin(m, b) ? t : m;   /* whose order: theirs if only they moved things */
  const keep = id => M.has(id) && T.has(id) ? blend(B.get(id) || {}, M.get(id), T.get(id), old) : M.has(id) ? (old || !B.has(id) ? M.get(id) : null) : B.has(id) ? null : T.get(id);
  return [...new Set([...mine.map(idIn), ...m.map(idIn), ...t.map(idIn)])].map(keep).filter(Boolean);
}
/* Takes in what another copy saved. True if there was something. */
function takeIn() {
  let raw = null, t = null; try { raw = localStorage.getItem(practice ? KEY.practice : KEY.real); if (!raw || raw === last) return false; t = JSON.parse(raw); } catch (e) { return false; } if (t?.v !== 1) return false;
  let b = {}; try { b = JSON.parse(last) || {}; } catch (e) {} const old = (t.sv || 0) < (b.sv || 0); blend(b, db, t, old); grow(db);
  db.hits.sort((x, y) => x.t - y.t); if (db.rounds) { db.rounds.sort((x, y) => !x.e - !y.e || x.t - y.t); for (const r of db.rounds.slice(0, -1)) if (!r.e) r.e = Math.max(r.t, ...db.hits.filter(h => h.n === r.id).map(h => h.t)) + 1; } TS.order(db); db.sv = Math.max(t.sv || 0, db.sv || 0); last = raw; memo.clear(); plays.clear(); return old ? "old" : "new";
}
function save() {
  if (odd === "full") { saveBad = true; return; }
  if (takeIn()) twice = Date.now(); db.sv = (db.sv || 0) + 1; const s = JSON.stringify(db); try { localStorage.setItem(practice ? KEY.practice : KEY.real, s); last = s; saveBad = false; } catch (e) { saveBad = true; try { if (cutLog(0)) { localStorage.setItem(practice ? KEY.practice : KEY.real, s); last = s; saveBad = false; } } catch (e) {} } touch(); toWatch();
}
/* Another copy saved something: show it here too, unless somebody is typing or a sheet is up. */
function heardOther() {
  const got = takeIn(); if (!got) return; twice = Date.now(); if (got === "old") save(); quietly();
}
const asideRaw = () => { try { return localStorage.getItem(KEY.odd); } catch (e) { return null; } };
const saveNote = () => (saveBad ? `<div class="msg" role="alert"><b>This phone isn't saving hits</b>Its storage is full or blocked. Save a backup on Team before you close the app.</div>` : "")
  + (odd ? `<div class="msg" role="alert"><b>What was saved here couldn't be read</b>It isn't erased. ${odd === "kept" ? "It's kept aside on this phone, and Team can send it." : "This phone has no room to set it aside, so nothing new gets saved over it."} Your last backup can go back in on Team.</div>` : "")
  + (Date.now() - twice < 6e5 ? `<div class="msg"><b>Cage Night is open twice on this phone</b>Nothing is lost, and both keep the same hits. Close the other one.</div>` : "");
const quietly = () => { if ($("#sheet").hidden && !$("#app").contains(document.activeElement?.closest?.("select,input"))) { const y = window.scrollY; draw(); if (y && !tvOn) scrollTo(0, y); } };
/* This phone's own latest night. A night that came from the other coach's phone (o) is never the one being hit in. */
const cur = () => { const s = db.sessions.at(-1); return s && !s.o ? s : undefined; };

const TS = typeof TeamSync === "undefined" ? { dead() {}, order(d) { d.sessions.sort((a, b) => a.start - b.start); } } : TeamSync;   /* an older saved copy may load without it */

/* ---------- shared teams: when to talk to the other phone ----------
   The work itself is in teams.js. A hit always saves here first, and goes over a few seconds later if there's a signal. */
const link = { on: false, busy: false, again: false, quiet: false, state: "", last: 0, T: null, timer: 0 };   /* on: only once the app is up, at its own address */
function touch(ms = 5000) { if (!link.on || link.quiet || practice || !(teams().some(t => t.on) || db.dead?.length || db.outs?.length)) return; if (link.busy) { link.again = true; return; } if (!link.timer) link.timer = setTimeout(() => round(), ms); }
async function round(job) {
  if (!link.on || practice || link.busy) return false;
  clearTimeout(link.timer); link.timer = 0; link.busy = true; link.again = false; let ok = false, r = null;
  try {
    const c = await G.cloud(); link.T = TeamSync.make({ fs: c.fs, stamp: c.stamp, at: c.at, side: sideOf, day: s => new Date(s.start).toLocaleDateString("en-CA"), db: () => { if (practice) throw new Error("pretend mode"); return db; }, keep: () => { link.quiet = true; save(); link.quiet = false; }, rang: (t, p) => ringUp(c.fs, t, p) }, link.calm = link.calm || new Map());
    r = await (job ? job(link.T) : link.T.sync()); ok = true; link.state = "ok"; if (!guest()) await linkPages(c.fs);
  } catch (e) { link.state = e && e.code === "permission-denied" ? "no" : "wait"; }
  link.busy = false; link.last = Date.now(); if (link.again) touch(2000);
  if (r?.changed) memo.clear();
  if (r?.said?.length && !tvOn && !live.on && $("#sheet").hidden) say(r.said.join(" "));
  if (!tvOn && $("#sheet").hidden && !$("#app").contains(document.activeElement?.closest?.("select,input"))) { if (r?.changed || tab === "team" || tab === "kids" && looking()) { const y = window.scrollY; draw(); if (y) scrollTo(0, y); } }
  return ok;
}
/* A kid who turned alerts on, on their own page, gets one when their round is done. It says the same thing every time: no name and no number.
   The phone's code for it is read from the locked storage, and the small sender passes it on. No signal, or no alerts turned on: nothing happens. */
const SENDER = "https://script.google.com/macros/s/AKfycbzEbDdKKngJSL3_Tzp1pgHVH6HhK9CHWjg3LPJWqbsuWd_JgJ-QSGrH3TWfjEixp4cMLg/exec";
async function ringUp(fs, t, p) { try { const r = await fs.collection("teams").doc(t).collection("bells").where("p", "==", p).get({ source: "server" }), k = r.docs.map(d => d.data().k).filter(Boolean).slice(0, 5); if (k.length) await fetch(SENDER, { method: "POST", mode: "no-cors", body: JSON.stringify({ k }) }); } catch (e) { log("The alert didn't go: " + (e.code || e.message)); } }
/* A kid with a page (a parent said yes, and it's online) on a shared team: their page may read their own hits there as they come in, whichever
   coach's phone is recording. Only the owner's phone sets this, once, and it goes away with the card or the sharing. */
const liveFor = p => { const t = teamOf(p); return t?.on ? { t: t.id, p: p.id } : null; };
async function linkPages(fs) {
  for (const p of db.players) { const w = p.web, l = liveFor(p); if (!w || !w.sent || w.need || JSON.stringify([w.live || null, w.lvl || null]) === JSON.stringify([l, p.level || null])) continue;
    const b = fs.batch(); b.update(fs.collection("cards").doc(w.c), { t: l && l.t, p: l && l.p }); b.update(fs.collection("stats").doc(w.c), { live: l, lvl: p.level || null }); try { await b.commit(); } catch (e) { log("A kid's page didn't link: " + (e.code || e.message)); continue; }
    w.live = l; w.lvl = p.level || null; link.quiet = true; save(); link.quiet = false; }
}
const linkLine = () => link.state === "ok" ? "Up to date." : link.state === "no" ? "This phone was turned away. Sign out and in again, on Setup, This phone." : link.state === "wait" ? "Waiting for a signal. Hits are saved on this phone." : "Checking for new hits.";
/* A player leaves a shared team: what's online about them there is wiped the next time there's a signal. */
function offTeam(p) { const t = teamOf(p); if (!t?.on) return; db.outs = [...(db.outs || []), { t: t.id, p: p.id }]; db.dead = (db.dead || []).filter(d => d.p !== p.id); delete p.z; for (const r of db.rounds || []) if (r.p === p.id) delete r.z; for (const h of db.hits) if (h.p === p.id) { delete h.z; delete h.zt; } for (const s of db.sessions) if (s.z) delete s.z[p.id]; }

/* ---------- baseball flight ----------
   The R10 sends no distance, so this works it out for a real baseball: 5.125 oz, 9.125 in around.
   It follows physicist Alan Nathan's own trajectory calculator (new 3D version, June 2026, baseball.physics.illinois.edu), in our own code:
   his drag and lift, and his usual spin for a batted ball, both the backspin that holds it up and the sidespin that only slows it.
   His spin rule was fitted to hits near 100 mph, so it is scaled with speed here: half as hard, half the spin.
   The R10's own spin isn't used, since it mostly says it guessed, and the one it said it read on Dec 28 can't be true: 6735 turns a minute on a 29 mph ball. His calculator leaves spin wear-off out, and so does this:
   it moves a hit by less than a foot. Nobody's batting side is known, so a hit gets the middle of a righty's and a lefty's. Feet and seconds.
   His rule for sidespin has two parts. One depends on the batting side, so it isn't used. The other is the same for everybody: a ball hit toward a line bends toward that line, more the harder
   and the higher it's hit. That one bends the path here. It never touches how far a hit went, and a ball that starts out fair is never bent foul. bend is how far around it had come, in degrees,
   when it landed, and back is its backspin in turns a minute, under zero when it was topped. Both are worked out, not read. */
const airOf = f => { const c = (f - 32) / 1.8, k = c + 273.15, wet = .5 * 610.94 * Math.exp(17.625 * c / (c + 243.04)); return (101325 - wet) / (287.058 * k) + wet / (461.495 * k); };   /* kg per cubic metre, sea level, half humid */
const airF = () => +db.cfg.air || 70;
const brg = p => Math.atan2(p[0], p[1]) * 180 / Math.PI;   /* which way a spot on the field is from home, in degrees right of center */
function flight(mph, up, side, f = airF()) {
  const back = (120 * up - 763) * mph / 100, push = 94 * side * mph / 100, wide = Math.hypot(849, 94 * side) * mph / 100, rpm = Math.hypot(back, wide), k = 5.509e-3 * airOf(f) / 1.225, cd = .3008 + .0292 * rpm / 1000, rim = 9.125 / 12 / (2 * Math.PI) * rpm * Math.PI / 30, turn = rpm ? back / rpm : 0, lean = rpm ? push / rpm : 0;
  const lift = v => { const S = rim / v; return 1.12 * S / (.583 + 2.333 * S); }, pull = ([, , vx, vy]) => { const v = Math.hypot(vx, vy) || 1e-6, cl = turn * lift(v); return [vx, vy, -k * v * (cd * vx + cl * vy), -k * v * (cd * vy - cl * vx) - 32.174]; };
  const go = (s, d, h) => s.map((x, i) => x + d[i] * h), a = up * Math.PI / 180, dt = .01, R = 180 / Math.PI, room = Math.abs(side) <= 45 ? 45 - Math.abs(side) : 90;
  let s = [0, 2.5, mph * 22 / 15 * Math.cos(a), mph * 22 / 15 * Math.sin(a)], t = 0, top = s[1], ft = 0, off = 0, vo = 0, bend = 0; const path = [[0, 0, s[1]]];
  while (s[1] > 0 && t < 12) {
    const p = s, A = pull(s), B = pull(go(s, A, dt / 2)), C = pull(go(s, B, dt / 2)), D = pull(go(s, C, dt)); s = s.map((x, i) => x + dt / 6 * (A[i] + 2 * B[i] + 2 * C[i] + D[i])); t += dt; top = Math.max(top, s[1]);
    ft = s[1] > 0 ? s[0] : p[0] + (s[0] - p[0]) * p[1] / (p[1] - s[1]);
    const v = Math.hypot(p[2], p[3]) || 1e-6, ao = k * v * (lean * lift(v) * p[2] - cd * vo); off += vo * dt + ao * dt * dt / 2; vo += ao * dt;
    bend = Math.sign(off) * Math.min(room, Math.asin(Math.min(1, Math.abs(off) / Math.max(ft, .01))) * R); const w = (side + bend) / R; path.push([Math.sin(w) * ft, Math.cos(w) * ft, Math.max(0, s[1])]);
  }
  return { ft, top, secs: t, path, back, bend, deg: side + bend };
}
const memo = new Map();
const fly = h => { const k = h.id + "/" + dir(h) + "/" + airF(); if (!memo.has(k)) memo.set(k, flight(h.mph, h.up ?? 15, dir(h) ?? 0)); return memo.get(k); };
/* The bend came in with this version. A night from before it keeps the calls, outs and points it had, so its plays are still worked out on the straight line. Its charts and replays show the bend:
   that moves no distance. The same date on every phone, so two coaches never see two scores. */
let SINCE = Date.UTC(2026, 11, 30, 9);
const early = h => !!h.t && h.t < SINCE && !h.top;   /* top: one played back from a card or a top five */
/* Kid-sized fielding: where the infield stands, how fast a kid gets there and what a weak grounder is worth. SMART turns it on, and then a hit from before KIDS keeps the call it got that night. Off, every call is worked out the way it always was. CUTAWAYS and SOUNDS are the quick looks at a play and the sounds of it. */
let SMART = true, CUTAWAYS = true; const SOUNDS = true;
let KIDS = Date.UTC(2026, 11, 31, 0, 28), kidWay = SMART; const oldCall = h => !SMART || !!h.t && h.t < KIDS && !h.top;
/* Well hit balls fall in more, a diving catch is a rare thing, an infielder by the bag takes the force himself, and an outfielder who isn't deep throws straight to the base. From FALLIN on: a hit from before it keeps the call it got that night. */
let FALLIN = Date.UTC(2027, 0, 2, 11, 42), fairWay = true; const before = h => oldCall(h) || !!h.t && h.t < FALLIN && !h.top;
const flew = h => { const f = fly(h); if (!early(h) || !f.bend) return f; const k = h.id + "/" + dir(h) + "/" + airF() + "/s"; if (!memo.has(k)) { const w = dir(h) * Math.PI / 180, x = Math.sin(w), y = Math.cos(w); memo.set(k, { ...f, bend: 0, deg: dir(h), path: f.path.map(p => { const r = Math.hypot(p[0], p[1]); return [x * r, y * r, p[2]]; }) }); } return memo.get(k); };

/* ---------- reading the numbers fairly ---------- */
const BANDS = [["Grounders", -91, 10], ["Line drives", 10, 25], ["Fly balls", 25, 50], ["Pop-ups", 50, 91]];
const kind = up => up == null ? "" : BANDS.find(b => up >= b[1] && up < b[2])[0].replace(/s$/, "");
const sess = id => db.sessions.find(s => s.id === id), aimOf = h => (sess(h.s) || {}).aim || 0;
/* The published notes say the R10 counts right as plus. If a real one turns out the other way, Setup has a swap for the R10's own hits. */
const sideOf = h => h.side == null ? null : h.src === "r10" && db.cfg.flip ? -h.side : h.side;
const dir = h => h.side == null ? null : sideOf(h) + aimOf(h);
const where = h => { const d = dir(h); if (d == null) return "no direction"; if (Math.abs(d) > 45) return d < 0 ? "foul, left" : "foul, right"; return d < -27 ? "left" : d < -9 ? "left center" : d <= 9 ? "middle" : d <= 27 ? "right center" : "right"; };
const real = h => (sess(h.s) || {}).ball !== "Plastic ball";
/* s: a night's id, or a night and one round of it, as "night#round" */
const of = (p, s) => { const [a, n] = s ? s.split("#") : []; return db.hits.filter(h => h.p === p && (!a || h.s === a) && (!n || h.n === n)); };
function sum(hs) {
  if (!hs.length) return null;
  const v = hs.map(h => h.mph).sort((a, b) => b - a), ang = hs.filter(h => h.up != null);
  return { n: hs.length, top: v[0], half: avg(v.slice(0, Math.ceil(v.length / 2))), good: ang.length ? ang.filter(h => h.up >= 8 && h.up <= 32).length / ang.length * 100 : null };
}
function turns(p) { const ids = [...new Set(of(p).map(h => h.s))]; return db.sessions.filter(s => ids.includes(s.id)).sort((a, b) => a.start - b.start); }
function pair(p) { const t = turns(p), now = t.at(-1); if (!now) return {}; return { now, then: t.slice(0, -1).filter(s => s.ball === now.ball).at(-1) }; }
const day = t => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
const player = id => db.players.find(p => p.id === id);
/* Three hours with nothing means the next hit starts a new night. Until that first hit, the last night's numbers aren't tonight's. */
const gone3 = s => { const last = db.hits.at(-1); return Date.now() - Math.max(s.start, last && last.s === s.id ? last.t : 0) > 3 * 36e5; };
function session() {
  let s = cur();
  if (!s || gone3(s) || s.closed || s.ball !== db.cfg.ball) { s = { id: uid(), start: Date.now(), ball: db.cfg.ball, aim: 0, tilt: live.tilt || null, ...(live.on && live.tilt ? { tilts: [[Date.now(), +live.tilt.roll.toFixed(1), +live.tilt.pitch.toFixed(1)]] } : {}), ft: db.cfg.ft, ...(tonight() && db.tonight.temp ? { temp: db.tonight.temp } : {}) }; db.sessions.push(s); }
  return s;
}
/* How warm the cage was, in Fahrenheit. It's only kept for the record: no speed, distance or best ever looks at it. */
const ongoing = () => { const s = cur(); return s && !gone3(s) && !s.closed && s.ball === db.cfg.ball ? s : null; };
const readTemp = t => { t = String(t ?? "").replace(/[°f\s]/gi, ""); if (!t) return 0; const n = Math.round(+t); return n >= 20 && n <= 120 ? n : null; }, BADTEMP = "The temperature should be between 20 and 120, or left blank.";
function setTemp(s, n) { if (s) n ? s.temp = n : delete s.temp; if (db.tonight && (!s || s === ongoing())) n ? db.tonight.temp = n : delete db.tonight.temp; }
const tempField = v => `<label class="tmp"><span>Cage temperature, °F<small>Not required</small></span><input id="cagetemp" inputmode="numeric" maxlength="3" autocomplete="off" value="${esc(v || "")}"></label>`;
function tempSheet(sid) {
  const s = sess(sid); if (!ownNight(s)) return;
  sheet(`<h2 style="margin-top:0">How warm was the cage?</h2><p class="dim">${day(s.start)}. This is only for the record. No hit changes.</p>${tempField(s.temp)}<p id="bad" class="dn"></p>${btns("Save")}`, () => { const n = readTemp($("#cagetemp").value); if (n == null) return $("#bad").textContent = BADTEMP; setTemp(s, n); save(); shut(); draw(); });
}
/* ---------- bats ----------
   A bat with no name is only its kind, USA or USSSA. A kid can also have their own named ones: p.bats is [{ id, n: name, k: kind }].
   What's in their hands now is p.bat (the kind) and p.bid (which named one). A hit keeps the same two, so a bat can be marked long after
   the hits, and no measured number ever changes. Names stay on this phone: a shared team only gets the kind. */
/* A bat can be a teammate's: then p.bo or the hit's bo is whose it is, and the key that stands for it is "@owner:bat". The hit stays the hitter's.
   m and z are optional: the make and model, and the size. */
const batsOf = p => p?.bats || [], batSplit = key => key && key[0] === "@" ? key.slice(1).split(":") : [null, key];
const batNamed = (key, p) => { const [o, k] = batSplit(key); return batsOf(o ? player(o) : p).find(b => b.id === k); };
const batKey = (x, p) => { const o = x?.bo && x.bo !== p?.id && player(x.bo) ? x.bo : null, b = x?.bid && batsOf(o ? player(o) : p).find(b => b.id === x.bid), k = b && b.k === x.bat ? b.id : x?.bat || ""; return o && k ? `@${o}:${k}` : k; };
const batKind = (key, p) => batNamed(key, p)?.k || batSplit(key)[1] || "", batOwner = key => player(batSplit(key)[0]), batAbout = b => [b?.m, b?.z].filter(Boolean).join(", ");
const ownBats = p => [...batsOf(p).map(b => b.id), ...BATS.filter(k => !batsOf(p).some(b => b.k === k))];
/* Their own bats, the one in their hands, and the last few they borrowed. */
const batList = p => { const lent = []; for (const x of [p, ...of(p.id).slice().reverse()]) { const k = batKey(x, p); if (k[0] === "@" && !lent.includes(k)) lent.push(k); if (lent.length === 3) break; } return [...ownBats(p), ...lent]; };
const batShort = (key, p) => { const b = batNamed(key, p), o = batOwner(key); return o ? `${o.name}'s${b ? / year's$/i.test(b.n) ? ` ${b.n.toLowerCase()} bat` : " " + b.n : ` ${batKind(key, p)}`}` : b?.n || key; };
const batWord = (key, p) => batNamed(key, p) ? `${batShort(key, p)} (${batKind(key, p)})` : key ? `${batShort(key, p)} bat` : "no bat marked", batThe = (key, p) => batNamed(key, p) || batOwner(key) ? batShort(key, p) + (batNamed(key, p) ? "" : " bat") : `the ${key} bat`;
function giveBat(x, key, p) { const b = batNamed(key, p), o = batOwner(key), k = batKind(key, p); k ? x.bat = k : delete x.bat; b ? x.bid = b.id : delete x.bid; o && k ? x.bo = o.id : delete x.bo; }
/* The hits this phone may mark: a night the other coach recorded is marked on that phone. */
const ownNight = s => !!s && !s.o;
/* One night's hits for one kid, a bucket at a time: their rounds, and for hits from before there were rounds, a new bucket after 4 minutes with no hit. */
const GAP = 24e4;
function buckets(pid, sid) {
  const R = roundsOf(pid, sid).map(r => ({ id: r.id, t: r.t, hs: r.hs, no: r.no })), loose = []; let g = null;
  for (const h of of(pid, sid).filter(h => !h.n).sort((a, b) => a.t - b.t)) { if (!g || h.t - g.hs.at(-1).t > GAP) loose.push(g = { id: "@" + h.id, t: h.t, hs: [] }); g.hs.push(h); }
  return [...R, ...loose].sort((a, b) => a.t - b.t);
}
const markable = (sid, pid, gid) => !ownNight(sess(sid)) ? [] : gid === "*" ? of(pid, sid) : buckets(pid, sid).find(b => b.id === gid)?.hs || [];
/* What a set of hits was hit with, in words, and the one bat if it was one. */
const batOne = (hs, p) => { const k = new Set(hs.map(h => batKey(h, p))); return k.size === 1 ? [...k][0] : null; };
function batSum(hs, p) { const m = new Map(); for (const h of hs) { const k = batKey(h, p); m.set(k, (m.get(k) || 0) + 1); } return m.size === 1 ? batWord([...m][0][0], p) : [...m].sort((a, b) => !a[0] - !b[0] || b[1] - a[1]).map(([k, n]) => k ? `${n} ${batWord(k, p)}` : `${n} not marked`).join(", "); }
const cap = t => t[0].toUpperCase() + t.slice(1);
/* One tap marks them all. Tapping the one that's on takes the mark off. */
const batChips = (p, on, ref) => `<div class="chips" role="group" aria-label="${esc(p.name)}'s bat">${batList(p).map(k => { const b = batNamed(k, p); return `<button type="button" ${ref ? `data-bm="${ref}|${k}"` : `data-bat="${k}"`} aria-pressed="${k === on}">${b ? `${esc(batShort(k, p))}<small>${b.k}</small>` : batOwner(k) ? `${esc(batOwner(k).name)}'s<small>${batKind(k, p)}</small>` : k}</button>`; }).join("")}<button type="button" class="more" data-other="${ref || p.id}">Other bat</button></div>`;
/* What each hit was hit with, and how old they were. Both come from the player at the time, so an old hit keeps its own; a hit with neither says nothing. */
const tag = (h, p) => { for (const k of ["bat", "age"]) p?.[k] ? h[k] = p[k] : delete h[k]; giveBat(h, batKey(p, p), p); if (p?.born) h.age = yrs(p.born, h.t); return h; }, facts = x => [x?.age && `Age ${x.age}`, x?.bat && `${x.bat} bat`].filter(Boolean).join(", ");
/* ---------- rounds ----------
   A round is one hitter's bucket: Start, hit, End. Nothing depends on anybody remembering: the first hit starts one, picking another
   hitter ends it, and one that's gone quiet for ten minutes ends by itself. A round with no hits never existed. r: { id, p, s, t, e } */
const QUIET = 6e5, LATE = 8000, HELD = 2000;
const openRound = () => { const r = db.rounds?.at(-1); return r && !r.e ? r : null; }, hitsIn = r => db.hits.filter(h => h.n === r.id);
let linPick = () => {}, picked = null;   /* picked: kids tapped on the start screen before anything started */
let over = null;   /* the round that just ended, for as long as that can be undone */
function endRound(at = Date.now()) { const r = openRound(); if (!r) return null; if (!hitsIn(r).length && !r.g?.ab.length) { db.rounds = db.rounds.filter(x => x !== r); return null; } r.e = at; setTimeout(() => touch(300), 12500); return r; }
function startRound(p) { endRound(); const st = stnOn() ? stns().filter(x => stationed(p).includes(x.id)).map(x => x.n) : [], d = bySides() ? sideIn(p) : null, r = { id: uid(), p, s: null, t: Date.now(), ...(d == null ? {} : { d }), ...(st.length ? { st } : {}), ...(db.cfg.game && !derbyOn() ? { g: { b: 0, s: strikes0(), ab: [], was: [], ask: null } } : {}), ...(ripkenOn() ? { k: turnOf(p).k + (swingsOf(p).length ? 1 : 0), c: { on: Date.now(), used: 0, outs: derby().outs ?? 1, secs: derby().secs ?? 90 } } : {}) }; db.rounds = [...(db.rounds || []), r]; return r; }
/* A ball already on its way when End was tapped, or another hitter picked, still belongs to the round it was hit in. */
function roundFor(who, s) {
  const r = openRound(), was = [...(db.rounds || [])].reverse().find(x => x.e); if (r && r.p === who && (!r.s || r.s === s.id)) { r.s = s.id; return r.id; }
  if (was && was.p === who && was.s === s.id && Date.now() - was.e < LATE) return was.id;
  const n = startRound(who); n.s = s.id; return n.id;
}
function roundsOf(p, s) { const m = new Map(); for (const h of of(p, s)) if (h.n) m.has(h.n) ? m.get(h.n).push(h) : m.set(h.n, [h]); return [...m].map(([id, hs]) => ({ id, hs, t: Math.min(...hs.map(h => h.t)) })).sort((a, b) => a.t - b.t).map((r, i) => ({ ...r, no: i + 1 })); }
function quietRound() { const r = openRound(), last = r && hitsIn(r).at(-1); const at = Math.max(last ? last.t : r?.t, r?.at || 0); if (r && Date.now() - at > QUIET) { endRound(at + QUIET); over = null; save(); return true; } return false; }
/* ---------- kinds of session ---------- */
const MODES = { bucket: ["Bucket", "Each kid hits a full bucket, then you rotate.", "Full bucket, then rotate"], game: ["Game", "At bats from a count. The fielders call every hit.", "At bats from a count"], derby: ["Derby", "", "Home runs, targets or the clock"] };
const mode = () => derbyOn() ? "derby" : db.cfg.game ? "game" : "bucket";
function setMode(m) {
  if (m !== mode()) { if (derby().on) db.cfg.derby = { ...derby(), on: false }; if (m === "derby") db.cfg.derby = { swings: 10, pts: {}, ...derby(), kind: derbyKind(), on: true, id: uid() }; db.cfg.game = m === "game"; }
  if (m !== "bucket" && !isMini()) db.cfg.field = "mini";
}

/* ---------- game rounds ----------
   A hitter comes up with a count, usually one strike already. The R10 only reads a ball that's hit, so balls and strikes are tapped.
   A hit is called by the simulated fielders; with no angle or direction to go on, the coach taps hit or out. r.g: { b, s, ab: [], was: [], ask } */
/* A different kind of derby starts its own count of turns. */
function setKind(k) { if (!KINDS[k] || k === derbyKind() && derby().kind) return; if (derby().on) endRound(); db.cfg.derby = { swings: 10, pts: {}, ...derby(), kind: k, ...(derby().on ? { id: uid() } : {}) }; }
const strikes0 = () => db.cfg.strikes ?? 1, gameOn = () => { const r = openRound(); return r?.g ? r : null; };
const HITS = ["1B", "2B", "3B", "HR"], SAYS = { K: "Strikeout", BB: "Walk", out: "Out", hit: "Hit", "1B": "Single", "2B": "Double", "3B": "Triple", HR: "Home run", FC: "Fielder's choice", E1: "Safe on an error", E2: "Second on an error", E3: "Third on an error" };
/* Outs already made when this kid bats. With no sides nobody counts them. */
const outsIn = r => { if (r?.d == null || !(r.t >= db.tonight?.at)) return 0; const x = inning(r.d); return x.done ? 0 : x.outs; };
function gameTap(k, h) {
  const r = gameOn(); if (!r) return; const g = r.g; if (k[0] === "*") { if (!g.auto) return; gameBack(); if (k === "*no") return; k = k.slice(1); } delete g.auto; if (k === "fix" || k[0] === "=") return fixCall(g, k); delete g.fix; if (sideOut(r)) return; if (!h && g.ask) { h = db.hits.find(x => x.id === g.ask); } else if (h) g.ask = null;
  g.was.push({ b: g.b, s: g.s, n: g.ab.length, h: h?.id || null, ask: g.ask, on: basesNow(g), o: outsIn(r), k }); if (g.was.length > 40) g.was.shift(); g.ask = null; g.last = ""; r.at = Date.now();
  const over = o => { if (g.cut) delete g.cut[g.ab.length]; if (g.go) delete g.go[g.ab.length]; g.ab.push(o); g.last = SAYS[o]; g.b = 0; g.s = strikes0(); };
  if (k === "ball") ++g.b === 4 && over("BB"); else if (k === "strike") ++g.s === 3 && over("K"); else if (k === "foul") g.s = Math.min(2, g.s + 1); else over(k);
}
function gameHit(h) {
  const g = gameOn()?.g; if (!g || h.n !== openRound().id) return; delete g.auto; if (bySides() && batted(openRound())) { const n = coming()[0]; delete g.fix; g.last = sideOut(openRound()) ? "Saved, but the side is already out" : "Saved, not counted. Tap Next"; if (n && n !== h.p) { h.q = n; h.nx = 1; } return; } if (sideOut(openRound())) { delete g.fix; g.last = "Saved, but the side is already out"; return; } if (!drawn(h)) { delete g.fix; g.ask = h.id; return; }
  const P = play(h); gameTap(P.call === "foul" ? "foul" : P.fc ? "FC" : P.err && P.base ? "E" + P.base : P.base ? HITS[P.base - 1] : "out", h); if (P.call !== "foul") g.last = P.text || g.last;
  if (P.call !== "foul" && P.go) (g.go ||= {})[g.ab.length - 1] = P.go;
  if (P.nab) (g.cut ||= {})[g.ab.length - 1] = P.nab.to;   /* a runner thrown out is off the bases, and it's an out; the hit stands */
}
/* The coach has the last word: the at bat that just ended, called another way. The runners, the outs and the runs all follow from it. */
function fixCall(g, k) { if (!g.ab.length || g.ask) return; if (k === "fix") { if (g.fix) delete g.fix; else g.fix = 1; return; } delete g.fix; const i = g.ab.length - 1; k = k.slice(1); if (!SAYS[k]) return; g.ab[i] = k; if (g.cut) delete g.cut[i]; if (g.go) delete g.go[i]; g.last = `Your call: ${SAYS[k].toLowerCase()}`; }
/* Takes back the last tap, or the call on a hit that's being deleted. */
function gameBack(h) { const r = gameOn(), g = r?.g; if (!g) return; delete g.fix; delete g.auto; if (h && g.ask === h.id) { g.ask = null; return; } if (h && g.was.at(-1)?.h !== h.id) return; const w = g.was.pop(); if (!w) return; g.b = w.b; g.s = w.s; g.ab.length = w.n; g.ask = h ? null : w.ask && db.hits.some(x => x.id === w.ask) ? w.ask : null; g.last = ""; }
const gameLine = g => { const n = k => g.ab.filter(o => k.includes(o)).length, h = n([...HITS, "hit"]), ab = g.ab.length - n(["BB"]); return [`${h} for ${ab}`, n(["HR"]) && plural(n(["HR"]), "home run", "home runs"), n(["BB"]) && plural(n(["BB"]), "walk", "walks"), n(["K"]) && plural(n(["K"]), "strikeout", "strikeouts"), n(["E1", "E2", "E3"]) && `${n(["E1", "E2", "E3"])} on ${n(["E1", "E2", "E3"]) === 1 ? "an error" : "errors"}`].filter(Boolean).join(", "); };
/* ---------- runners ----------
   Pretend runners, worked out from the at bats in this turn: on a hit everyone moves up as many bases as the hitter, on a walk only if they're pushed. On an out
   they stay put. A runner thrown out on a hit comes off. With no sides a new round starts with nobody on; with two sides they carry over from kid to kid until the side is out. */
const runnersOn = () => db.cfg.runs !== "off";
const basesAfter = (ab, cut, go) => ab.reduce((b, o, i) => atBat(b, 0, o, cut?.[i], go?.[i]).b, [0, 0, 0]);
const basesNow = g => { if (!runnersOn() || !g) return [0, 0, 0]; const r = (db.rounds || []).findLast(r => r.g === g); return r?.d != null && r.t >= db.tonight?.at ? inning(r.d).b : basesAfter(g.ab, g.cut, g.go); };
/* Who was on when this ball was hit: from the at bat it made, or whoever is on now if it hasn't been called yet. */
const onAt = h => { if (!db.cfg.game || !runnersOn() || !h.n) return [0, 0, 0]; const r = (db.rounds || []).findLast(r => r.id === h.n), g = r?.g; if (!g) return [0, 0, 0]; const w = g.was.findLast(w => w.h === h.id); return w?.on ? w.on : w ? basesAfter(g.ab.slice(0, w.n), g.cut, g.go) : r.e || g.was.length >= 40 ? [0, 0, 0] : basesNow(g); };
const outsAt = h => { if (!db.cfg.game || !h.n) return 0; const r = (db.rounds || []).findLast(r => r.id === h.n), w = r?.g?.was.findLast(w => w.h === h.id); return w ? w.o || 0 : r && !r.e && r.g ? outsIn(r) : 0; };
const SAID = ["first", "second", "third"], basesSay = b => { const l = SAID.filter((_, i) => b[i]); return !l.length ? "Bases empty" : l.length === 3 ? "Bases loaded" : `Runner${l.length > 1 ? "s" : ""} on ${l.join(" and ")}`; };
const onBases = b => { const l = ["1st", "2nd", "3rd"].filter((_, i) => b[i]); return !l.length ? "Bases empty" : l.length === 3 ? "Bases loaded" : `On ${l.join(" & ")}`; };
const diamond = b => `<svg class="dia" viewBox="0 0 64 50" role="img" aria-label="${basesSay(b)}">${[[47, 32], [32, 17], [17, 32]].map(([x, y], i) => `<rect x="${x - 8.5}" y="${y - 8.5}" width="17" height="17" rx="2" transform="rotate(45 ${x} ${y})" class="${b[i] ? "on" : ""}"/>`).join("")}</svg>`;
const COUNT = g => `${plural(g.b, "ball", "balls")}, ${plural(g.s, "strike", "strikes")}`;
const gameKeys = g => g.fix ? `<button data-game="=out">Out</button>${HITS.map(k => `<button data-game="=${k}">${k === "HR" ? "Homer" : SAYS[k]}</button>`).join("")}<button data-game="fix">Leave it</button>` : g.ask ? `<button data-game="hit">Hit</button><button data-game="out">Out</button><button data-game="foul">Foul</button>` : `<button data-game="ball">Ball</button><button data-game="strike">Strike</button><button data-game="foul">Foul</button>${g.auto ? `<button class="not" data-game="*hit">Was a hit</button><button class="not" data-game="*out">Was an out</button><button class="not" data-game="*no">Take back</button>` : ""}`;

/* ---------- two sides ----------
   A game can put the night's hitters on two sides, Blue and Red. They last for that session only and have nothing to do with the Team screen.
   A side bats until it makes three outs, then the other one is up. Each kid gets an at bat, and the runners and outs carry over to the next kid on that side.
   A run counts when it crosses the plate. When a side comes back up, it starts with whoever is next in its order. None of that is saved: it's worked out
   from the at bats every time, so taking one back or calling it another way always puts the score right. A round keeps the side it was hit for (r.d). */
const SIDES = ["Blue", "Red"], BASES = { hit: 1, FC: 1, BB: 1, "1B": 1, "2B": 2, "3B": 3, HR: 4, E1: 1, E2: 2, E3: 3 }, OUTS = 3;
const bySides = () => !!db.tonight?.sides && mode() === "game", sideIn = p => db.tonight?.who.find(x => x.p === p)?.d ?? null;
const sideRounds = d => (db.rounds || []).filter(r => r.d === d && r.t >= (db.tonight?.at ?? 0));
/* One at bat: who scores, who is out, who is on after it. `go` is where the play sent each runner: a base, 4 for home, 0 if he was thrown out. Without one (a tap, or the
   coach's own call) everybody moves up with the hitter, and a single brings a runner in from second. With `cut`, the runner headed for that base was thrown out. */
/* w and me: the same runners by name (which at bat put each of them on), for the picture only. */
function atBat(b, outs, o, cut, go, w = [], me = null) {
  if (o === "BB") { const full = b[0] && b[1] && b[2]; return { b: [1, b[1] || b[0] ? 1 : 0, b[2] || b[0] && b[1] ? 1 : 0], outs, runs: full ? 1 : 0, w: [me, b[0] ? w[0] : w[1], b[0] && b[1] ? w[1] : w[2]] }; }
  const n = BASES[o] || 0, c = [0, 0, 0], nw = [], one = n === 1 && o[0] !== "E" && o !== "FC"; let runs = 0; if (!n) outs++;
  b.forEach((on, i) => { if (!on) return; const to = go ? go[i] ?? i + 1 : !n ? i + 1 : i + 1 + n === cut ? 0 : i + 1 + n + (one && i === 1 ? 1 : 0); if (!to) outs++; else if (to > 3) runs++; else { c[to - 1] = 1; nw[to - 1] = w[i]; } });
  if (n > 3) runs++; else if (n) { c[n - 1] = 1; nw[n - 1] = me; }
  if (outs >= OUTS && (!n || n === 1 && cut && (!go || go.indexOf(0) === cut - 2) && b.slice(0, cut - 1).every(Boolean))) runs = 0;   /* no run scores when the third out is the hitter's or a force */
  return { b: c, outs, runs, w: nw };
}
/* Which at bat put each runner on, so the same body stays that runner from play to play, and a hitter's own pick follows them around the bases. */
const tag_ = (r, i) => ({ k: r.id + "/" + i, p: r.p }), whoOn = (r, n) => !r?.g ? [] : r.d != null && r.t >= (db.tonight?.at ?? 0) ? inning(r.d, { r, n }).w : r.g.ab.slice(0, n).reduce((x, o, i) => atBat(x.b, 0, o, r.g.cut?.[i], r.g.go?.[i], x.w, tag_(r, i)), { b: [0, 0, 0], w: [] }).w;
/* A side's whole game so far, or up to just before one at bat: { r, n }. `done` means its last at bat ended the side's turn. */
function inning(d, till) {
  let b = [0, 0, 0], outs = 0, runs = 0, here = 0, turns = 0, done = false, n = 0, w = []; const by = new Map(), end = () => { done = true; turns++; b = [0, 0, 0]; w = []; }, out = () => ({ b, outs, runs, here, turns, done, n, by, w });
  for (const r of sideRounds(d)) {
    const ab = r.g?.ab || []; for (let i = 0; i <= ab.length; i++) {
      if (till && till.r === r && till.n === i) return out(); if (i === ab.length) break; if (done) { done = false; outs = here = n = 0; }
      const x = atBat(b, outs, ab[i], r.g.cut?.[i], r.g.go?.[i], w, tag_(r, i)); b = x.b; w = x.w; outs = x.outs; runs += x.runs; here += x.runs; n++; by.set(r.id, (by.get(r.id) || 0) + x.runs); if (outs >= OUTS) end();
    }
    if (r.off && n && !done) end();
  }
  return out();
}
const score = () => [0, 1].map(d => inning(d).runs), runsBy = r => r.d == null ? 0 : inning(r.d).by.get(r.id) || 0;
const lastSided = () => (db.rounds || []).filter(r => r.d != null && r.t >= (db.tonight?.at ?? 0)).at(-1), sideOut = r => !!r && r.d != null && (r.off || !!r.g?.ab.length) && inning(r.d).done;
/* Which side bats now, and how many it has out. */
const sideUp = () => { const r = lastSided(); return r ? sideOut(r) ? 1 - r.d : r.d : tonight()?.[0].d ?? 0; };
const outsNow = d => { const x = inning(d), r = lastSided(); return x.done && !(r?.d === d && sideOut(r)) ? 0 : x.outs; };
/* What one hit did: runs in, and whether it was the third out. */
function did(h) { const r = (db.rounds || []).findLast(r => r.id === h?.n); if (!r || r.d == null || !(r.t >= db.tonight?.at)) return null; const n = r.g?.was.findLast(w => w.h === h.id)?.n; if (n == null || r.g.ab.length <= n) return null; const a = inning(r.d, { r, n }), b = inning(r.d, { r, n: n + 1 }); return { d: r.d, runs: b.runs - a.runs, out: b.done, total: b.runs }; }
const scoreLine = () => { const [a, b] = score(); return a === b ? `Tied at ${a}` : `${SIDES[+(b > a)]} leads ${Math.max(a, b)} to ${Math.min(a, b)}`; };
const lightSide = who => who.filter(x => x.d === 1).length < who.filter(x => x.d === 0).length ? 1 : 0;
/* ---------- tonight's hitters ----------
   Who's in the cage tonight, in the order they were tapped. Everyone goes once before anyone's turn comes round again: a kid with fewer
   turns than the rest is still to go. c is turns given without hits: a late arrival joins level with the others, and a skipped turn counts. */
const tonight = () => { const t = db.tonight; if (!t || t.over) return null; const l = t.who.filter(x => player(x.p)); return l.length && Date.now() - Math.max(t.at, db.hits.at(-1)?.t || 0) < 6 * 36e5 ? l : null; };
const went = x => x.c + (db.rounds || []).filter(r => r.e && r.p === x.p && r.t >= db.tonight.at).length;
function lap() { const l = tonight(); if (!l) return null;
  if (bySides()) { const low = [0, 1].map(d => Math.min(...l.filter(x => x.d === d).map(went))), on = x => went(x) > low[x.d]; return { no: Math.min(...low) + 1, low, gone: l.filter(on).map(x => x.p), left: l.filter(x => !on(x)).map(x => x.p) }; }
  const n = l.map(went), low = Math.min(...n); return { no: low + 1, gone: l.filter((x, i) => n[i] > low).map(x => x.p), left: l.filter((x, i) => n[i] === low).map(x => x.p) }; }
const running = () => !!(tonight() || openRound());
/* A hit always counts: with no session started, it starts one with just that hitter in it, never the whole team, and a hitter who wasn't picked joins in. */
function joinIn(who) { const r = openRound(); if (!tonight()) db.tonight = { at: r ? r.t : Date.now(), who: [{ p: who, c: 0 }], auto: 1 }; else if (!tonight().some(x => x.p === who)) { const L = lap(), d = bySides() ? lightSide(tonight()) : null; const w = db.tonight.who; if (d != null) w.push({ p: who, c: isFinite(L.low[d]) ? L.low[d] : 0, d }); else { const at = db.up === who ? w.findIndex(x => x.p === (db.rounds || []).findLast(r => r.p !== who)?.p) + 1 : w.findIndex(x => x.p === db.up); w.splice(at > 0 ? at : w.length, 0, { p: who, c: L.no - 1 }); } } }   /* last in line; or, hitting already, right where he stepped in */
/* Who's next in the batting order. With two sides, the side that's batting, and whoever comes next in its order. */
function line_() {
  const l = tonight(); if (!l) return null; const two = bySides(), rs = two ? (db.rounds || []).filter(r => r.d != null && r.t >= db.tonight.at) : [];
  return { l, two, n: new Map(l.map(x => [x.p, went(x)])), up: two ? sideUp() : null, by: [0, 1].map(d => rs.filter(r => r.d === d).at(-1)?.p) };
}
function pickNext(q, after) {
  let g = q.l; if (q.two) { let d = q.up; if (!g.some(x => x.d === d)) d = 1 - d; g = g.filter(x => x.d === d); if (!g.some(x => x.p === after)) after = q.by[d]; }
  const at = g.findIndex(x => x.p === after); return g[(at + 1) % g.length].p;   /* a batting order: whoever comes after the last one up, however many turns each has had */
}
function nextUp(after) { const q = line_(); return q && pickNext(q, after); }
/* Everybody coming after the one who's up now, in order. With two sides that's the rest of the side that's batting, then the other side: nobody knows yet when the third out comes. */
function coming() {
  const q = line_(), out = []; if (!q || q.l.length < 2) return out; const take = p => { const x = q.l.find(x => x.p === p); if (!x) return; q.n.set(p, q.n.get(p) + 1); if (q.two) q.by[x.d] = p; };
  let at = db.up; take(at);
  if (q.two) { const x = q.l.find(x => x.p === at), o = openRound(), mine = x && (o ? !sideOut(o) : true), first = !x ? q.up : mine ? x.d : 1 - x.d; for (const d of [first, 1 - first]) { q.up = d; const all = q.l.filter(x => x.d === d).length; for (let i = Math.max(all && d === x?.d && all === 1 ? 1 : 0, all - (d === x?.d ? 1 : 0)); i-- > 0;) { const p = pickNext(q); out.push(p); take(p); } } return out; }
  for (let i = q.l.length - 1; i-- > 0;) { at = pickNext(q, at); out.push(at); take(at); } return out;
}
/* A good amount of swings for everybody: a bucket counts up to a number the coach picks in Setup. It counts readings, since that's all the R10 can count. It never stops anybody from ending. */
const LEAST = 8, least = () => mode() === "bucket" && tonight() ? +(db.cfg.least ?? LEAST) || 0 : 0;
function askEnd() {
  const r = openRound(), n = r ? hitsIn(r).length : 0, m = least(), name = r && esc(player(r.p)?.name || ""); if (!m || n >= m || !r || !n && Date.now() - r.t < 2e4) return false;
  sheet(tvOn ? `<h2 style="margin-top:0">A few more swings?</h2><button type="button" class="rnd go" data-act="shut">Keep going</button><button type="button" class="full" data-act="endnow">That's it for now</button>`   /* the kids can see this one, so no count and no name */
    : `<h2 style="margin-top:0">Keep ${name} going?</h2><p>${n ? `That's ${n} of ${m} hits read` : "No hits read yet"}${r.nr ? `, and ${r.nr} the R10 missed` : ""}.</p><button type="button" class="rnd go" data-act="shut">Keep going</button><button type="button" class="full" data-act="endnow">End ${name}'s round anyway</button>`, shut); return true;
}
const pips = (n, m) => m ? `<div class="pips${n >= m ? " all" : ""}" role="img" aria-label="${n} of ${m} hits">${Array.from({ length: m }, (_, i) => `<i${i < n ? ' class="on"' : ""}></i>`).join("")}<b>${n >= m ? `${plural(n, "hit", "hits")}, plenty` : `${n} of ${m}`}</b></div>` : "";
function pickUp(id) { const r = openRound(); if (r && r.p !== id) { const e = endRound(); over = e ? e.id : null; } db.up = id; }
/* End: the round is over and the next kid is up. One that was open a while with nothing read still counts as that kid's turn. */
function finish() {
  const r = openRound(); if (!r) return; const e = endRound(); over = e ? e.id : null;
  if (!e && Date.now() - r.t > 6e4) skipTurn(r.p); db.up = nextUp(r.p) || db.up;
}
/* Two sides: the at bat is over, so the next thing to tap is the next kid. */
const batted = r => !!r?.g && r.d != null && r.g.ab.length > 0 && !r.g.ask && (sideOut(r) || !r.g.b && r.g.s === strikes0()), nextIn = r => player(coming()[0]) || player(r.p);
/* The coach can send a side out early, with fewer than three outs. */
function endSide() { const d = sideUp(), o = openRound(), e = o ? endRound() : null, r = sideRounds(d).filter(r => r.g?.ab.length).at(-1); if (r && !inning(d).done) { r.off = 1; over = r.id; } else over = e ? e.id : over; db.up = nextUp(db.up) || db.up; }
/* The night's kids as the list shows them: whoever is up, then the rest in the order they'll come. */
function order() {
  const l = tonight(); if (!l) return []; const ids = l.map(x => x.p), at = ids.indexOf(db.up), first = at < 0 ? [] : [db.up];
  if (bySides()) { const c = coming().filter((p, i, a) => p !== db.up && a.indexOf(p) === i); return [...first, ...c, ...ids.filter(p => p !== db.up && !c.includes(p))]; }
  return [...first, ...ids.slice(at + 1), ...ids.slice(0, Math.max(0, at))];
}
function setOrder(N) {
  if (bySides()) { const by = line_().by; const own = sideIn(N[0]); for (const d of [1, 0]) if (d !== own && by[d] && N.includes(by[d])) N = [N[0], by[d], ...N.slice(1).filter(p => p !== by[d])]; }   /* the last one up on a side is where that side's order starts from */
  const w = db.tonight.who; db.tonight.who = [...N.map(p => w.find(x => x.p === p)), ...w.filter(x => !N.includes(x.p))];
}
/* Puts one kid somewhere else in the list. Turns already taken stay as they are; where they land only says whether they still go this time (below: dropped under "Gone this time"). */
function place(p, to, below) {
  const o = order(), from = o.indexOf(p), r = openRound(); if (from < 0 || r && !from) return false; to = Math.max(r ? 1 : 0, Math.min(o.length - 1, to)); if (bySides() && !to && sideIn(p) !== sideIn(o[0])) to = 1;   /* dropping a kid on top never changes which side is up */
  const N = o.filter(x => x !== p); N.splice(to, 0, p); const l = tonight(), at = q => l.find(x => x.p === q), x = at(p), two = bySides(), near = a => a.find(q => !two || at(q).d === x.d);
  if (to) {
    const low = Math.min(...l.map(went)), a = near(N.slice(1, to).reverse()), b = near(N.slice(to + 1)); let lo = a ? went(at(a)) : -Infinity, hi = b ? went(at(b)) : Infinity;
    if (!two && below === true) lo = Math.max(lo, low + 1); if (!two && below === false) hi = Math.min(hi, low);
    const n = went(x); x.c += Math.max(lo, Math.min(hi, n)) - n;
  }
  if (!r) db.up = N[0]; setOrder(N); save(); return true;
}
/* A tap on a name: that kid is up now, and nobody else changes places. */
function callUp(id) { const o = order(); pickUp(id); if (o.includes(id)) setOrder([id, ...o.filter(p => p !== id)]); }
/* The side that's batting right now, once somebody on it has had an at bat this time up. A tap on a kid from the other side asks first, so it never flips by accident. */
const sideAt = () => { const o = openRound(), d = o && o.d != null ? sideOut(o) ? 1 - o.d : o.d : sideUp(), x = inning(d); return bySides() && x.n && !x.done ? d : null; };
const crosses = id => { const d = sideAt(), s = d == null ? null : sideIn(id); return s != null && s !== d; };
function askSide(id) {
  const d = sideAt(), n = esc(player(id).name), out = outsNow(d);
  sheet(`<h2 style="margin-top:0">${SIDES[d]} is still up</h2><p>${plural(out, "out", "outs")}, and ${n} is on ${SIDES[1 - d]}.</p><button type="button" class="rnd go" data-act="shut">Keep ${SIDES[d]} batting</button><button type="button" class="full" data-cross="end|${id}">End ${SIDES[d]}'s turn, ${n}'s up</button><button type="button" class="full" data-cross="move|${id}">Move ${n} to ${SIDES[d]}</button>`, shut);
}
/* Another hit after the at bat was over, with nobody tapping Next: it's the next kid's more often than not. It's saved, it doesn't count as a second at bat, and one tap gives it to him. */
function nextWas(h, p) {
  if (openRound()?.p !== p) { finish(); callUp(p); startRound(p); } const r = openRound(), from = h.p; TS.dead(db, h); h.p = p; h.n = r.id; r.s = h.s; delete h.q; delete h.nx; tag(h, player(p)); rebest([from, p], h.t); memo.clear();
  if (r.g && !r.g.ab.length) { gameHit(h); shown(h); } feed?.changed(true); save();
}
/* ---------- taking things back ----------
   A whole session thrown out, or a whole round handed to the kid who really hit it. */
const ofSession = () => { const t = db.tonight, R = new Map((db.rounds || []).map(r => [r.id, r])); return t ? { rounds: (db.rounds || []).filter(r => r.t >= t.at), hits: db.hits.filter(h => ownNight(sess(h.s)) && (R.has(h.n) ? R.get(h.n).t : h.t) >= t.at) } : { rounds: [], hits: [] }; };
/* A round that already went to the other coach's phone is taken back there too. */
const unsent = r => { const t = teamOf(player(r.p)); if (r.z && t && r.s) (db.dead = db.dead || []).push({ team: t.id, s: r.s, p: r.p, h: "e_" + r.id }); delete r.z; };
/* A kid's page that was sent with hits that are gone now needs sending again. */
const stale = ids => [...new Set(ids)].map(player).filter(p => p?.web?.sent && p.web.on && p.web.sentN > of(p.id).length && (p.web.need = true));
let dropped = 0;
function dropSession() {
  const { rounds, hits } = ofSession(), H = new Set(hits), S = new Set(hits.map(h => h.s)), had = hits.some(h => h.zt); for (const h of hits) TS.dead(db, h); for (const r of rounds) unsent(r);
  db.hits = db.hits.filter(h => !H.has(h)); { const R = new Set(rounds.map(r => r.id)); if (db.aside && !(db.aside = db.aside.filter(h => !R.has(h.n))).length) delete db.aside; } db.rounds = (db.rounds || []).filter(r => !rounds.includes(r)); db.sessions = db.sessions.filter(s => !S.has(s.id) || db.hits.some(h => h.s === s.id));
  const ids = new Set(hits.map(h => h.id)); for (const [p, m] of Object.entries(db.miles || {})) { for (const n in m) if (ids.has(m[n])) delete m[n]; if (!Object.keys(m).length) delete db.miles[p]; }
  db.tonight.over = 1; over = null; demo = null; hot = null; anim = 0; live.miss = null; dropped = Date.now(); memo.clear(); const web = stale(hits.map(h => h.p)); save(); return { web, had };
}
/* Bests, worked out again as if the hits had always been where they are now. */
function rebest(ids, from) { for (const h of db.hits) if (ids.includes(h.p) && h.t >= from && ownNight(sess(h.s))) { const ball = sess(h.s).ball, b = db.hits.filter(x => x.p === h.p && x.t < h.t && (sess(x.s) || {}).ball === ball); h.pb = b.length >= 5 && b.some(x => x.s !== h.s) && h.mph > Math.max(...b.map(x => x.mph)); } }
function moveRound(id, to) {
  const hs = db.hits.filter(h => h.n === id && ownNight(sess(h.s))), r = (db.rounds || []).find(r => r.id === id), from = r?.p || hs[0]?.p, q = player(to); if (!q || !from || from === to) return 0;
  const isOpen = r && r === openRound(), o = isOpen ? order() : []; for (const h of hs) TS.dead(db, h);
  const turn = new Map(); for (const g of new Set(hs.map(h => h.g).filter(Boolean))) turn.set(g, Math.max(0, ...db.hits.filter(h => h.p === to && h.g === g).map(h => h.k || 0)) - Math.min(...hs.filter(h => h.g === g).map(h => h.k)) + 1);   /* a derby turn stays a turn of its own */
  if (r) { unsent(r); if (isOpen) joinIn(to); r.p = to; delete r.st; if (r.k != null) r.k = r.k + (turn.get(derby().id) ?? turnOf(to).k + (swingsOf(to).length ? 1 : 0) - r.k); if (r.d != null && r.t >= (db.tonight?.at ?? 0)) r.d = sideIn(to) ?? r.d; }
  for (const h of hs) { h.p = to; if (h.g) h.k += turn.get(h.g); tag(h, q); }
  for (const p of [from, to]) { const m = (db.miles ||= {})[p] ||= {}, l = of(p).sort((a, b) => a.t - b.t); for (const n in m) if (!l.some(h => h.id === m[n])) delete m[n]; for (const n of MILES) if (l.length >= n && !m[n]) m[n] = l[n - 1].id; if (!Object.keys(m).length) delete db.miles[p]; }
  if (isOpen) { db.up = to; if (tonight()) setOrder([to, ...o.filter(p => p !== to)]); }
  if (hs.length) rebest([from, to], Math.min(...hs.map(h => h.t))); memo.clear(); stale([from]); save(); return hs.length;
}
/* One hit handed to another kid: into the round he's hitting in, or his last one that night. */
function moveHit(x, p) {
  const from = x.p; TS.dead(db, x); x.p = p; delete x.q; { const R = roundsOf(p, x.s).filter(r => r.id !== x.n).at(-1), o = openRound(); if (o && o.p === p) x.n = o.id; else if (R) x.n = R.id; else delete x.n; }
  tag(x, player(p)); if (x.g && x.g === derby().id) enter(x); rebest([from, p], x.t); memo.clear(); stale([from]); save();
}
/* ---------- a kid taken off ----------
   Taking a player off the list used to take every hit along with no way back. Now they're kept whole in db.offs, newest first, and Team puts them back in one tap.
   They count nowhere while they're off, and a kid's page or a shared team lets go of them as before. */
function keepOff(p) {
  const { web, ...q } = JSON.parse(JSON.stringify(p)), clean = ({ z, zt, ...x }) => x, me = l => (l || []).filter(x => x.p === p.id).map(x => clean(JSON.parse(JSON.stringify(x)))); delete q.z; delete q.o;
  const x = { id: p.id, at: Date.now(), who: q, hits: me(db.hits), rounds: me(db.rounds), aside: me(db.aside), sess: db.sessions.filter(s => db.hits.some(h => h.p === p.id && h.s === s.id)).map(({ z, ...s }) => ({ ...s, closed: true })), t: tonight()?.find(k => k.p === p.id) || null };
  if (x.hits.length || x.aside.length || x.rounds.length) db.offs = [x, ...(db.offs || []).filter(o => o.id !== p.id)].slice(0, 12);
}
function backOn(id) {
  const x = (db.offs || []).find(o => o.id === id); if (!x || player(id)) return 0; db.players.push(x.who); if (x.who.team && !teamOf(x.who)) delete x.who.team; const add = (k, l) => { const have = new Set((db[k] || []).map(y => y.id)), more = l.filter(y => !have.has(y.id)); if (more.length) db[k] = [...(db[k] || []), ...more]; };
  add("sessions", x.sess); add("hits", x.hits); add("rounds", x.rounds.map(r => r.e ? r : { ...r, e: r.t + QUIET })); add("aside", x.aside); db.sessions.sort((a, b) => a.start - b.start); db.hits.sort((a, b) => a.t - b.t); db.rounds?.sort((a, b) => !a.e - !b.e || a.t - b.t); TS.order(db); if (cur() && !running()) cur().closed = true;
  if (!(db.offs = db.offs.filter(o => o !== x)).length) delete db.offs; reMile([id]); if (x.hits.length) rebest([id], 0); memo.clear(); plays.clear(); save(); return x.hits.length;
}
const offs_ = () => (db.offs || []).filter(x => !player(x.id)), offBox = () => offs_().length ? `<h2>Taken off</h2><p class="dim">Their hits are still saved here.</p>${offs_().map(x => `<div class="pl"><span><b>${esc(x.who.name)}</b><small>${plural(x.hits.length, "hit", "hits")}, taken off ${day(x.at)}</small></span><button data-backon="${x.id}">Put back</button></div>`).join("")}` : "";
/* ---------- a reading that isn't right ----------
   Set aside, a hit is kept whole in its own list, db.aside, and leaves db.hits. Every number here, on a kid's page, on a shared team and on a watch is worked out from db.hits,
   so it stops counting in all of them at once. A game's at bats and score are kept with the round, so they stay as they were played. It goes back the same way, to the same kid or another one. */
const asideOf = (p, D) => (db.aside || []).filter(h => (p == null || h.p === p) && (!D || kidsWhen(h) === D)).sort((a, b) => b.mph - a.mph), mayAside = h => h && ownNight(sess(h.s));
function reMile(ids) { for (const p of ids) { const m = (db.miles ||= {})[p] ||= {}, l = of(p).sort((a, b) => a.t - b.t); for (const n in m) if (!l.some(h => h.id === m[n])) delete m[n]; for (const n of MILES) if (l.length >= n && !m[n]) m[n] = l[n - 1].id; if (!Object.keys(m).length) delete db.miles[p]; } }
function setAside(id) {
  const h = db.hits.find(h => h.id === id); if (!mayAside(h)) return false; TS.dead(db, h); delete h.q; delete h.nx; h.pb = false; db.hits = db.hits.filter(x => x !== h); db.aside = [...(db.aside || []), h];
  if (hot?.id === id) hot = null; if (demo?.id === id) demo = null; reMile([h.p]); rebest([h.p], h.t); memo.clear(); plays.clear(); stale([h.p]); save(); return true;
}
function putBack(id, to) {
  const h = (db.aside || []).find(h => h.id === id), p = to || h?.p; if (!h || !player(p) || db.hits.some(x => x.id === id)) return false; db.aside = db.aside.filter(x => x !== h); if (!db.aside.length) delete db.aside; db.hits.push(h); db.hits.sort((a, b) => a.t - b.t); TS.order(db);
  if (p !== h.p) { const o = openRound(), R = roundsOf(p, h.s).at(-1); h.p = p; if (h.g) { delete h.g; delete h.k; delete h.pts; } if (o?.p === p) h.n = o.id; else if (R) h.n = R.id; else delete h.n; tag(h, player(p)); }
  reMile([p]); rebest([p], h.t); memo.clear(); plays.clear(); if (player(p).web?.sent) player(p).web.need = true; save(); return true;
}
/* That night's hits, hardest first, with one tap to set one aside. */
let sortAt = null;
function sortSheet(p, D, give) {
  sortAt = [p, D]; const q = player(p); if (!q) return; const at = t => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), hs = of(p).filter(h => sess(h.s) && (!D || kidsWhen(h) === D)).sort((a, b) => b.mph - a.mph || a.t - b.t), A = asideOf(p, D), g = give && A.find(h => h.id === give), far = h => h.up != null && real(h) ? `, ${r0(fly(h).ft)} ft` : "", row = (h, b, c) => `<div class="sa${c}"><b>${r1(h.mph)}</b><span>mph${far(h)}<small>${D ? "" : dayName(kidsWhen(h)) + ", "}${at(h.t)}</small></span>${b}</div>`;
  if (g) return sheet(`<h2 style="margin-top:0">Who really hit the ${r1(g.mph)}?</h2><p class="dim">It counts for them from now on.</p>${kidBars(db.players.filter(x => x.id !== p), x => `data-back="${g.id}|${x}"`)}<div class="row"><button type="button" data-sort="${p}|${D}">Back</button></div>`, shut);
  sheet(`<div class="sort"><h2 style="margin-top:0">Is one of ${esc(q.name)}'s hits wrong?</h2>${A.length ? `<div class="lab"><b>Set aside</b><span>Saved, and counts for nobody</span></div>${A.map(h => row(h, `<button type="button" data-back="${h.id}">Put back</button><button type="button" data-give="${h.id}">Another kid's</button>`, " off")).join("")}` : `<p class="dim">Set it aside, and it stays saved but counts for nobody. You can put it back any time.</p>`}<div class="lab"><b>${D ? dayName(D) : "All nights"}</b><span>Hardest first</span></div>${hs.map(h => row(h, mayAside(h) ? `<button type="button" data-aside="${h.id}">Set aside</button>` : `<small>The other coach's phone has this one</small>`, "")).join("") || `<p class="dim">No hits left here.</p>`}<div class="row"><button type="button" class="go" data-act="shut">Done</button></div></div>`, shut);
}
const sortKey = (p, D) => { const n = asideOf(p, D).length; return `<button class="full" data-sort="${p}|${D || ""}">Hit looks wrong? Set it aside${n ? `<small>${n} set aside now</small>` : ""}</button>`; };
/* ---------- one kid entered twice ----------
   Everything under one entry moves to the other: hits, rounds, bats, turns. Nothing is thrown away, and it can be undone until the next hit. */
let joined = null;
const nameKey = n => n.toLowerCase().replace(/\s+/g, ""), whoIs = p => [lvlOf(p) !== NOLVL && lvlOf(p), p.age && `age ${p.age}`, plural(of(p.id).length, "hit", "hits")].filter(Boolean).slice(0, 2).join(", "), sameName = p => p && db.players.find(q => q !== p && !q.o && !p.o && nameKey(q.name) === nameKey(p.name));
/* A new kid with a name that's already here: one tap says which it is, before there are two of them. */
function askSame(l, name, use, two, back) {
  sheet(`<h2 style="margin-top:0">Same kid?</h2><p>${esc(l[0].name)} is already on the team.</p>${l.map(q => `<button type="button" class="rnd go" data-sheetdo="use" data-v="${q.id}">Same kid${running() || back.put ? `, put ${esc(q.name)} in` : ""}<small>${esc(whoIs(q))}</small></button>`).join("")}<button type="button" class="full" data-sheetdo="two">Two different kids<small>Adds a second ${esc(name)}</small></button><div class="row"><button type="button" data-act="shut">Back</button></div>`, shut); sheetDo = { use: id => use(player(id)), two }; goBack = back;
}
const twins = () => { const out = [], seen = new Set(); for (const p of db.players) { const q = !seen.has(p.id) && !(db.notwins || []).includes(p.id) && sameName(p); if (q) { out.push([p, q]); seen.add(p.id).add(q.id); } } return out; };
/* The entry that stays is the one with more on it: a page of its own, a birth date, a shared team, then whichever was added first. */
const keeper = (a, b) => { const w = p => (p.web ? 8 : 0) + (teamOf(p)?.on ? 4 : 0) + (p.born ? 2 : 0); return w(b) > w(a) || w(b) === w(a) && db.players.indexOf(b) < db.players.indexOf(a) ? [b, a] : [a, b]; };
function joinKids(x, y) {
  const [to, from] = keeper(player(x) || {}, player(y) || {}); if (!to.id || !from.id || to === from || to.o || from.o || to.web && from.web) return 0;
  const was = JSON.stringify(db), n = of(to.id).length + of(from.id).length, hs = of(from.id), rs = (db.rounds || []).filter(r => r.p === from.id), up = db.up === from.id;
  const turn = new Map(); for (const g of new Set(hs.map(h => h.g).filter(Boolean))) turn.set(g, Math.max(0, ...of(to.id).filter(h => h.g === g).map(h => h.k || 0)) - Math.min(...hs.filter(h => h.g === g).map(h => h.k || 0)) + 1);
  offTeam(from); for (const h of hs) TS.dead(db, h); for (const r of rs) unsent(r);
  for (const h of db.aside || []) if (h.p === from.id) h.p = to.id;
  for (const h of hs) { h.p = to.id; if (h.g) h.k += turn.get(h.g); } for (const r of rs) { r.p = to.id; if (r.k != null && turn.has(derby().id)) r.k += turn.get(derby().id); }
  for (const q of [...db.players, ...db.hits]) if (q.bo === from.id) q.bo = to.id; for (const q of [to, ...of(to.id)]) if (q.bo === to.id) delete q.bo; for (const h of db.hits) if (h.q === from.id) delete h.q;
  to.bats = [...batsOf(to), ...batsOf(from).filter(b => !batNamed(b.id, to))]; if (!to.bats.length) delete to.bats; if (!to.bat && from.bat) for (const k of ["bat", "bid", "bo"]) if (from[k]) to[k] = from[k]; for (const k of ["born", "age", "level", "team", "hand"]) if (!to[k] && from[k]) to[k] = from[k]; if (from.web) to.web = from.web;
  const t = db.tonight; if (t) { const a = t.who.find(x => x.p === to.id), b = t.who.find(x => x.p === from.id); if (b && !a) b.p = to.id; else if (b) { a.c += b.c; t.who = t.who.filter(x => x !== b); } for (const r of rs) if (r.d != null && r.t >= t.at) r.d = t.who.find(x => x.p === to.id)?.d ?? r.d; }
  if (up) db.up = to.id; if (live.swinger === from.id) live.swinger = to.id; db.players = db.players.filter(p => p !== from); (db.joined ||= {})[from.id] = to.id; for (const k in db.joined) if (db.joined[k] === from.id) db.joined[k] = to.id;
  { const m = (db.miles ||= {}), l = of(to.id).sort((a, b) => a.t - b.t); delete m[from.id]; const o = {}; for (const n of MILES) if (l.length >= n) o[n] = l[n - 1].id; if (Object.keys(o).length) m[to.id] = o; else delete m[to.id]; }
  try { const l = watches(); if (l.some(w => w.who === from.id)) store.set(KEY.watch, l.map(w => w.who === from.id ? { ...w, who: to.id } : w)); } catch (e) {}
  if (hs.length) rebest([to.id], 0); memo.clear(); if (to.web?.sent) to.web.need = true;
  if (of(to.id).length !== n || db.hits.some(h => h.p === from.id)) { db = JSON.parse(was); save(); return 0; }   /* it counts them after, and puts it all back if one is missing */
  save(); joined = { was, n: db.hits.length, id: to.id }; feed?.changed(true); return n;
}
const mayPart = () => !!joined && db.hits.length === joined.n && !!player(joined.id);
function askJoin(x, y, back) {
  const [to, from] = keeper(player(x), player(y)), a = of(to.id).length, b = of(from.id).length, line = p => { const l = of(p.id), ns = [...new Set(l.map(h => day(h.t)))]; return `<li><b>${esc(p.name)}</b>${plural(l.length, "hit", "hits")}${ns.length ? `, ${ns.slice(-3).join(", ")}` : ""}</li>`; };
  if (to.web && from.web) return sheet(`<h2 style="margin-top:0">Both have their own page</h2><p>Turn one page off on Team, Kids' own pages, first, then join them.</p><button type="button" data-act="shut">Close</button>`, shut);
  sheet(`<h2 style="margin-top:0">Same kid twice?</h2><ul class="two">${line(to)}${line(from)}</ul><p><b>${esc(to.name)} ends up with all ${plural(a + b, "hit", "hits")}.</b> Bats and rounds come along too. You can undo it until the next hit.</p><button type="button" class="rnd go" data-join="${to.id}|${from.id}">Join them</button><div class="row"><button type="button" data-notwin="${to.id}|${from.id}">Two different kids</button><button type="button" data-act="shut">Not now</button></div>`, shut); sheetBack = back || null;
}
let sheetBack = null;
const twinBar = () => twins().slice(0, 1).map(([a, b]) => `<div class="did plain twin"><span><b>${esc(a.name)} is on the list twice</b><small>${of(a.id).length} and ${plural(of(b.id).length, "hit", "hits")}</small></span><button data-twin="${a.id}|${b.id}">Same kid?</button></div>`).join("");
function skipTurn(p) { const x = tonight()?.find(x => x.p === p); if (x) x.c++; }
const mayUndo = () => { const r = over && db.rounds?.find(x => x.id === over); if (!r || !r.e) return null; const now = openRound(); return now && (hitsIn(now).length || now.g?.was.length) || db.rounds.some(x => x.e > r.e) ? null : r; };
function addHit({ mph, up, side, src, at, rid, sp }, who) {
  if (takeIn()) twice = Date.now();   /* another open copy may have moved on */
  const s = session(), before = of(who).filter(h => (sess(h.s) || {}).ball === s.ball);
  const h = { id: uid(), p: who, s: s.id, t: at || Date.now(), mph: +mph.toFixed(1), up: up == null ? null : +up.toFixed(1), side: side == null ? null : +side.toFixed(1), src, ...(sp ? { sp } : {}) };   /* sp: the spin the R10 sent, how it lies, and whether it says it read it or guessed. Kept on this phone to look into later. Nothing uses or shows it */
  h.pb = before.length >= 5 && before.some(x => x.s !== s.id) && h.mph > Math.max(...before.map(x => x.mph));
  joinIn(who); h.n = rid || roundFor(who, s); tag(h, player(who)); db.hits.push(h); if (at) db.hits.sort((a, b) => a.t - b.t); reached(h); if (derbyOn()) enter(h); gameHit(h); feed?.changed(true); save(); return h;
}
function board() {
  const s = cur(), night = db.cfg.board === "night";
  return db.players.map(p => { const hs = of(p.id, night && s ? s.id : null).filter(h => (sess(h.s) || {}).ball === (s || db.cfg).ball); return hs.length ? { p, top: Math.max(...hs.map(h => h.mph)) } : null; }).filter(Boolean).sort((a, b) => b.top - a.top);
}

/* Whose hits were these? The whole round goes over in one tap, or only the last hit. */
function whose(rid, h) {
  const hs = rid ? db.hits.filter(x => x.n === rid) : [], from = h?.p || (db.rounds || []).find(r => r.id === rid)?.p || hs[0]?.p; let all = hs.length > 1 || !h; if (!from || !h && !hs.length) return;
  const ids = db.players.map(p => p.id).filter(p => p !== from), n = plural(hs.length, "hit", "hits");
  const html = () => `<h2 style="margin-top:0">Who really hit ${all ? hs.length === 1 ? "it" : "them" : "it"}?</h2>${h && hs.length > 1 ? seg("whole", all ? "1" : "0", [["1", `The whole round, ${n}`], ["0", "Only the last hit"]], "How much to move") : `<p class="dim">${n} from ${esc(player(from).name)}'s round move over together.</p>`}${kidBars(ids.map(player), p => all ? `data-mr="${rid}|${p}"` : `data-mv="${h.id}|${p}"`)}<button type="button" data-act="shut">Close</button>`;
  wholePick = v => { all = v === "1"; $("#sheet form").innerHTML = html(); }; sheet(html(), shut);
}
let wholePick = () => {};
/* Asked once the button has been held. It says which session and how much, because there's no way back. */
function askDrop() {
  const { rounds, hits } = ofSession(), t = db.tonight; if (!tonight()) return; const kids = new Set(hits.map(h => h.p)).size, ab = rounds.some(r => r.g?.ab.length), older = db.hits.some(h => !hits.includes(h) && ownNight(sess(h.s)) && Date.now() - h.t < 12 * 36e5);
  sheet(`<h2 style="margin-top:0">Cancel this session?</h2><p>${MODES[mode()][0]} session, started at ${new Date(t.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}.</p><p>${hits.length ? `<b>${plural(hits.length, "hit", "hits")} from ${plural(kids, "kid", "kids")}</b> ${hits.length === 1 ? "gets" : "get"} thrown out, with every stat${ab ? " and at bat" : ""} from it. This can't be undone.` : `No hits were read${ab ? ", so only the at bats you tapped go" : ", so there's nothing to lose"}.`}</p><p class="dim">${older ? "Today's earlier session and every other night stay as they are." : "Every other night stays as it is."}</p><button type="button" class="rnd go" data-act="shut">Keep the session</button><button type="button" class="warn full" data-act="dropit">${hits.length ? `Yes, throw out ${plural(hits.length, "hit", "hits")}` : "Yes, cancel it"}</button>`, shut);
}
const lastMine = p => of(p).filter(h => !(sess(h.s) || {}).o).at(-1);

/* ---------- the count at the end ----------
   End session saves first. Then it reads back what the phone really kept and shows each kid's hits, so a coach can check them against what he remembers. */
function counted() {
  const { rounds, hits } = ofSession(); let disk = null; try { disk = JSON.parse(localStorage.getItem(practice ? KEY.practice : KEY.real)); } catch (e) {} const kept = new Set((disk?.hits || []).map(h => h.id));
  const who = [...new Set([...rounds.map(r => r.p), ...hits.map(h => h.p), ...(db.tonight?.auto ? [] : (db.tonight?.who || []).map(x => x.p))])].map(player).filter(Boolean);
  return { hits, lost: hits.filter(h => !kept.has(h.id)).length, kids: who.map(p => { const rs = rounds.filter(r => r.p === p.id); return { p, n: hits.filter(h => h.p === p.id).length, turns: rs.length, ab: rs.reduce((a, r) => a + (r.g?.ab.length || 0), 0), nr: rs.reduce((a, r) => a + (r.nr || 0), 0) }; }) };
}
function countSheet() {
  const c = counted(), some = c.kids.filter(k => k.n || k.turns), none = c.kids.filter(k => !k.n && !k.turns), tw = twins().find(([a, b]) => some.some(k => k.p === a || k.p === b));
  sheet(`<div class="tally"><h2 style="margin-top:0">${c.lost ? "Not everything saved" : "Session saved"}</h2>${c.lost ? `<div class="msg" role="alert"><b>${plural(c.lost, "hit isn't", "hits aren't")} saved on this phone</b>Keep the app open, make some room, then end the session again.</div>` : `<p class="sum"><b>${c.hits.length}</b> ${c.hits.length === 1 ? "hit" : "hits"} from ${plural(some.filter(k => k.n).length, "kid", "kids")}, all on this phone. Do these look right?</p>`}
  <div class="tl">${some.map(k => `<button type="button" data-tally="${k.p.id}"><b>${k.n}</b><span>${esc(k.p.name)}<small>${[k.ab ? plural(k.ab, "at bat", "at bats") : plural(k.turns, "round", "rounds"), k.nr && `${k.nr} not read`].filter(Boolean).join(", ")}</small></span></button>`).join("")}</div>
  ${none.length ? `<p class="dim small">No hits: ${none.map(k => esc(k.p.name)).join(", ")}.</p>` : ""}${tw ? twinBar() : ""}<button type="button" class="rnd go" data-act="shut">Looks right</button><p class="dim small">Something off? Tap a kid to see each round, and hand one to somebody else.</p><div class="row"><button type="button" data-act="backup">Save a backup</button></div></div>`, shut);
}
function tallyKid(id) {
  const { rounds, hits } = ofSession(), p = player(id), rs = rounds.filter(r => r.p === id), at = t => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); if (!p) return countSheet();
  sheet(`<div class="tally"><h2 style="margin-top:0">${esc(p.name)}, ${plural(hits.filter(h => h.p === id).length, "hit", "hits")}</h2><div class="tl one">${rs.map(r => { const l = hits.filter(h => h.n === r.id && h.p === id); return `<div><b>${l.length}</b><span>${at(r.t)}<small>${l.length ? `top ${r1(Math.max(...l.map(h => h.mph)))} mph` : r.g?.ab.length ? plural(r.g.ab.length, "at bat", "at bats") : "no hits"}</small></span>${l.length ? `<button type="button" data-whose="${r.id}">Wrong kid?</button>` : ""}</div>`; }).join("") || "<p>No rounds.</p>"}</div><button type="button" class="full" data-act="tally">Back to everybody</button></div>`, countSheet); tallying = true;
}
let tallying = false;   /* a round moved from here comes back here */

/* ---------- the log ---------- */
/* Kept in pieces, so a whole night fits and only the last piece is written again and again. The oldest pieces go first, and all of them go before a hit doesn't fit. */
const PIECE = 500, PIECES = 40; let lines = store.get(KEY.log) || [], logT, logNo = store.get(KEY.log + ".n") || 0, logDay = "";
const pieceKey = n => KEY.log + "." + n, allLines = () => { const l = []; for (let n = Math.max(0, logNo - PIECES); n < logNo; n++) l.push(...(store.get(pieceKey(n)) || [])); return l.concat(lines); };
const cutLog = left => { let n = 0; for (let k = 0; k < logNo - left; k++) if (localStorage.getItem(pieceKey(k))) { localStorage.removeItem(pieceKey(k)); n++; } return n; };
function log(t) {
  const d = new Date(), on = d.toDateString(); if (on !== logDay) { logDay = on; lines.push("---- " + on); } lines.push(d.toLocaleTimeString([], { hour12: false }) + "  " + t);
  if (lines.length > PIECE) try { store.set(pieceKey(logNo), lines); store.set(KEY.log + ".n", ++logNo); lines = []; cutLog(PIECES); } catch (e) {}
  clearTimeout(logT); logT = setTimeout(() => store.set(KEY.log, lines), 500); const el = $("#log"); if (el) { el.textContent = allLines().slice(-200).join("\n"); el.scrollTop = 1e9; }
}
const logText = () => `Cage Night log, ${new Date().toLocaleString()}\nBrowser: ${navigator.userAgent}\nBluetooth in this browser: ${canBT ? "yes" : "no"}\nHits saved: ${db.hits.length}\nNo names and no serial number are in this file.\n\n` + allLines().join("\n");

/* ---------- the R10 ---------- */
const live = { on: false, state: "off", step: null, attempt: 1, phase: null, phAt: 0, tilt: null, err: null, fault: null, level: null, read: 0, swinger: null, swAt: 0, base: null, bump: null, dry: null, saw: null, tiltAt: 0, off: null, off1: 0, tiltWant: null, tiltAsk: 0, tiltSay: 0, leanOk: false, back: false, locking: 0 };
const STEPS = [["link", "Phone reaches the R10"], ["service", "Paired"], ["hello", "They say hello"], ["live", "Listening for hits"], ["hit", "First hit read"]];
let r10 = null, fake = null, lock = null;
const PH = { 0: "Waking it up", 1: "Checking the radar", 2: "Ready for a hit", 3: "Hit seen", 4: "Working it out", 5: "R10 has a problem" };
/* The R10 caught something, but not where the ball went: "foul" when a ball was hit and lost, like one that goes dead left or dead right into the net, and "swing" when nothing says a
   ball was hit at all. A direction or an angle of exactly zero is how a reading that never came looks, so it's never drawn as a ball hit straight up the middle. With no ball in the
   reading, it takes a real swing with a bat speed to call it a foul: a pitch going by or a practice swing gets no call, and Foul is one tap away. */
const CANT = b => !(b.mph <= 130) || Math.abs(b.up) > 90 || Math.abs(b.side) > 90;   /* no ball off any bat does that, so it's a reading gone wrong */
const lostBall = x => { const b = x.ball && !CANT(x.ball) ? x.ball : null, seen = b && b.mph >= 5; return seen && b.up && b.side ? "" : seen || x.regular && x.bat?.mph >= 5 ? "foul" : "swing"; };
/* In a game a lost ball is a foul, and the coach can change that with one tap. In a bucket or a derby it isn't a hit: no speed is saved, no best, no average, and it uses up no swing. */
function noRead(lost, who) {
  const r = openRound(); live.miss = null;
  if (lost === "swing") { live.miss = "The R10 saw a swing but not the ball."; return; }
  if (!who) { live.miss = "The R10 couldn't track that one, and nobody was picked. Tap who's up."; return; }
  if (Date.now() - dropped < LATE && !tonight() || Date.now() - (of(who).at(-1)?.t || 0) < 2500) return;   /* thrown out with its session, or the last ball coming back off the net */
  const say = () => { lostAt = Date.now(); setTimeout(() => { if (!hot) draw(); }, 4200); };
  if (mode() !== "game") { if (r?.p === who) r.nr = (r.nr || 0) + 1; live.miss = "No read. The R10 couldn't track that one, so it isn't counted."; say(); save(); return 1; }
  if (r?.p !== who) { const was = (db.rounds || []).at(-1); if (was?.p === who && was.e && Date.now() - was.e < LATE) return; joinIn(who); startRound(who); }
  const now = openRound(), g = now.g; if (!g || g.ask) return; now.at = Date.now(); say(); if (bySides() && batted(now)) { g.last = "Not counted. Tap Next"; save(); return 1; }
  gameTap("foul"); g.auto = 1; g.last = "Foul ball"; if (tab === "home" && !running()) tab = "hit"; save(); return 1;
}
let lostAt = 0;
/* A hit that comes in with nobody picked is never thrown away. It waits in db.loose until somebody says whose it was, and counts for nobody till then. */
const loose = () => db.loose || [];
function holdHit(b, at) { db.loose = [...loose(), { id: uid(), t: at || Date.now(), mph: +b.mph.toFixed(1), up: +b.up.toFixed(1), side: +b.side.toFixed(1), ...(b.spin ? { sp: [Math.round(b.spin), Math.round(b.axis || 0), b.spinHow] } : {}) }].slice(-60); log(`Nobody was picked, so that hit waits: ${loose().length} waiting`); save(); }
function giveLoose(p) {
  const l = loose(); if (!l.length || !player(p)) return 0; delete db.loose; const on = openRound(); if (on && on.p !== p && !hitsIn(on).length) endRound(); callUp(p);
  for (const x of l) addHit({ mph: x.mph, up: x.up, side: x.side, src: "r10", sp: x.sp || null, at: x.t }, p); hot = null; anim = 0; save(); return l.length;
}
const looseBox = () => { const l = loose(); return l.length ? `<div class="msg ask"><b>${l.length > 1 ? `Whose ${l.length} hits were these?` : "Whose hit was that?"}</b>Nobody was picked, so ${l.length > 1 ? "they're" : "it's"} saved and waiting.<div class="row"><button data-act="loose">Pick who hit ${l.length > 1 ? "them" : "it"}</button></div></div>` : ""; };
function looseSheet() { const l = loose(); if (!l.length) return shut(); sheet(`<h2 style="margin-top:0">Who hit ${l.length > 1 ? `these ${l.length}` : "it"}?</h2><p class="dim">${unseen() ? plural(l.length, "hit", "hits") : l.slice(-6).map(x => r1(x.mph) + " mph").join(", ")}, read with nobody picked.</p>${kidBars(db.players, p => `data-loose="${p}"`)}<div class="row"><button type="button" data-act="shut">Not now</button><button type="button" data-act="looseno">Nobody, throw ${l.length > 1 ? "them" : "it"} out</button></div>`, shut); }
/* ---------- whose hit, when a reading comes in late ----------
   Every reading carries the R10's own clock at contact, in thousandths of a second. The quickest one so far says how far that clock is from the phone's, so a reading that got held up shows
   by how much, and goes to the round that was going when the ball was hit. When even that can't tell, it stays with the kid who's up and asks. Nothing already saved is ever moved. */
const HELDUP = 2500, roundAt = t => (db.rounds || []).findLast(r => r.t <= t && (!r.e || r.e >= t));
function whoHit(clock) {
  const now = Date.now(), up = db.up; if (clock == null || !up) return { who: live.swinger || up, late: 0 };
  const d = now - clock, first = live.base == null || Math.abs(d - live.base) > 12e4; if (first || d < live.base) live.base = d; const late = d - live.base, at = now - late;
  if (live.swinger && Math.abs(live.swAt - at) < (first ? 2e4 : 7000)) return { who: live.swinger, late, at };
  if (late >= HELDUP) { const r = roundAt(at); return r ? { who: r.p, late, at, rid: r.id } : { who: up, late, at, ask: (db.rounds || []).findLast(r => r.e && r.p !== up)?.p }; }
  const o = openRound(), was = (db.rounds || []).at(-2); return { who: up, late, at, ask: first && o && now - o.t < 9000 && was && was.p !== o.p && now - was.e < 2e4 ? was.p : undefined };
}
/* The R10 can get stuck partway through a reading, or stop answering, and then nothing more came in until the app was closed and opened. Now the app asks how it's doing after 9 seconds,
   and connects again by itself if that doesn't help. It needs no tap: it's still the same R10. */
let nudged = 0, ticked = Date.now();
function unstick() {
  const now = Date.now(), gap = now - ticked; ticked = now; if (gap > 6000 && live.on && document.visibilityState === "visible") log(`The app was held up for ${Math.round(gap / 1000)} seconds`);
  const r = r10, held = r?.live && live.on && !live.fault && (live.phase === 3 || live.phase === 4 || live.phase == null) && now - (live.phAt || now) > 9000;
  if (!held) { nudged = 0; return; } if (!nudged) { nudged = now; log("Stuck, so asking the R10 how it's doing"); return r.ask("status"); }
  if (now - nudged < (r.heardAt > nudged ? 12000 : 4500)) return;
  nudged = 0; live.phAt = now; log("Still stuck, so connecting again"); live.miss = "The R10 got stuck, so it's connecting again by itself. Wait for Ready."; const run = r.run; try { r.device.gatt.disconnect(); } catch (e) {} setTimeout(() => { if (r === r10 && r.live && r.run === run) r.lost(); }, 1200); draw();   /* only if the phone never said the old link dropped: a new link that is already up is left alone */
}
setInterval(unstick, 2000);
/* Is the R10 still pointing the right way? On Dec 28 it got bumped near the end of a game, came back to the same tilt, said Ready, saw 25 more hits and sent no numbers for any of them. It feels a tilt but
   can't tell which way it's facing, so the phone has to say it: after a bump, and after DRY hits in a row that it saw and couldn't read. A hit that reads clears it. Never on the TV. */
const DRY = 8;
function watchAim(e) {
  if (e.phase === 3) live.saw = 1;
  if (e.hit) { if (e.hit.ball?.mph >= 5) { live.saw = 0; live.dry = 0; live.bump = null; } }
  else if (e.phase === 2 && live.saw) { live.saw = 0; live.dry = (live.dry || 0) + 1; log("Nothing came of that one"); if (testing()) spotNow().seen++; }
  if (e.fault && e.tilt && (e.fault === "unknown" || e.fault === "level")) { live.bump = "bump"; log("It moved, so check which way it points"); }
  if (e.off) live.dry = live.saw = live.bump = null;
}
const aimNote = () => tvOn || !live.on || live.fault || !(live.bump || live.dry >= DRY) ? "" : `<div class="msg"><b>${live.bump ? "Check the tape marks" : "Check where the R10 points"}</b>${live.bump ? `${live.bump === "bump" ? "The R10 got bumped" : "The R10 dropped off and came back"}, and it can't feel being turned.` : `It saw the last ${live.dry} go by but couldn't read them.`} Its red line should point at the pitcher, with nobody standing in front of it.<p><button data-act="aimed">It's lined up</button></p></div>`;
/* The read test, for finding the best spot for the R10: hit some off a tee from one spot, move the R10, hit some more, and see which spot read more. It only counts while Setup's R10 screen is open, and none of it is saved as anybody's hit. */
const SPOTS_ = ["Spot 1", "Spot 2"], reads = { on: false, at: 0, n: store.get(KEY.log + ".reads") || [] };
const spotNow = () => reads.n[reads.at] = reads.n[reads.at] || { seen: 0, l: 0, m: 0, r: 0 }, testing = () => reads.on && tab === "setup" && part_ === "r10" && !tvOn && live.on;
function countRead(b) { const n = spotNow(), side = (db.cfg.flip ? -1 : 1) * (b.side || 0) + (cur()?.aim || 0); n.seen++; n[side < -10 ? "l" : side > 10 ? "r" : "m"]++; store.set(KEY.log + ".reads", reads.n); }
const testBox = () => `<h2>Tee test</h2><p class="dim">Hit 10 off a tee to the pull side, then 10 the other way. Move the R10 and use Spot 2 to compare. Nothing here is saved as anybody's hit.</p>
  ${seg("spot", reads.at, SPOTS_.map((n, i) => [i, n]), "Which spot")}
  <div class="rd">${SPOTS_.map((n, i) => { const x = reads.n[i] || { seen: 0, l: 0, m: 0, r: 0 }, got = x.l + x.m + x.r; return `<div class="${i === reads.at && testing() ? "on" : ""}"><small>${n}</small><b>${got}</b><span>read</span><small>${x.l} left, ${x.m} middle, ${x.r} right</small><small>${x.seen - got} seen but not read</small></div>`; }).join("")}</div>
  <div class="row"><button class="${testing() ? "" : "go"}" data-act="reads">${testing() ? "Stop counting" : "Start counting"}</button><button data-act="noreads" ${reads.n.some(Boolean) ? "" : "disabled"}>Clear</button></div>`;

/* ---------- the locked setup ----------
   How the R10 sat when a grown-up said "this is right": tipped back (pitch), sideways lean (roll), height and distance. OFF is two degrees, far more than its own wobble, and it takes two readings at least a second apart. The only thing ever asked is "level", the
   same question the app asks when it connects: only when the R10 says Ready, never between a hit and its reading, and by itself no more than once in EVERY. */
const OFF = 2, LEAN = 3, EVERY = 20000, REST = 3000;
const locked = () => { const l = db.cfg.lock; return l && Number.isFinite(l.pitch) && Number.isFinite(l.roll) ? l : null; };
const deg = n => { const d = Math.round(Math.abs(n)); return `${d} ${d === 1 ? "degree" : "degrees"}`; };
/* Which way a lean goes. No reading so far says which sign is which side, so it says "sideways" until somebody looks at the real one and taps the side, in Setup. */
const sideOfLean = roll => db.cfg.leanR ? ` to the ${Math.sign(roll) === db.cfg.leanR ? "right" : "left"}` : " sideways";
const idle = () => !!(r10?.live && live.on && live.phase === 2 && !live.fault && !live.saw);
function askTilt() { live.tiltAsk = Date.now(); live.tiltWant = null; r10.ask("level"); }
/* A tilt that has settled: an answer, or the one in a "not level" fault. The "unknown" fault comes while it's still moving, so that one only counts as a bump. */
function tiltIn(t) {
  if (!Number.isFinite(t.roll) || !Number.isFinite(t.pitch)) return; const now = Date.now(), l = locked(), s = cur(); live.tilt = t; live.tiltAt = now;
  if (s && !s.closed && now - s.start < 12 * 36e5) { const L = s.tilts = s.tilts || [], was = L.at(-1); if (!was || Math.max(Math.abs(was[1] - t.roll), Math.abs(was[2] - t.pitch)) > 1) { if (was) log(`Tilt changed: sideways ${was[1]} to ${r1(t.roll)}, back ${was[2]} to ${r1(t.pitch)}`); L.push([now, +t.roll.toFixed(1), +t.pitch.toFixed(1)]); if (L.length > 60) L.splice(1, 1); save(); } }
  if (Math.abs(t.roll) <= LEAN) live.leanOk = false;
  if (live.locking) return lockNow();
  const d = l && { pitch: t.pitch - l.pitch, roll: t.roll - l.roll }, far = d ? Math.max(Math.abs(d.pitch), Math.abs(d.roll)) : 0;
  if (far < (live.off ? OFF - .5 : OFF)) { if (live.off) log("Back where it was locked"); live.off = null; live.off1 = 0; }
  else if (live.off) live.off = d;
  else if (!live.off1) { live.off1 = now; live.tiltWant = live.tiltWant || "look again"; }
  else if (now - live.off1 >= 1000) { live.off = d; log(`Moved since it was locked: sideways ${r1(d.roll)}, back ${r1(d.pitch)}`); }
}
function watchTilt(e) {
  if (e.step === "live") { live.tiltAsk = Date.now(); live.off1 = 0; if (live.back) { live.back = false; if (locked()) live.bump = live.bump || "back"; } }   /* connecting asks for the tilt by itself */
  if (e.lost) live.back = true; if (e.off) { live.back = false; live.off = null; live.off1 = 0; live.leanOk = false; live.locking = 0; live.tiltWant = null; }
  if (e.fault || e.phase === 0) live.tiltWant = "it moved or went to sleep";
  if (e.level === "good") live.tiltWant = null;
  if (e.tilt && (!e.fault || e.fault === "level")) tiltIn(e.tilt);
}
let tiltTurn = null;
function checkTilt() {
  const now = Date.now(), turn = openRound()?.id || "";
  if (live.locking && now - live.locking > 15000) { live.locking = 0; say("The R10 hasn't told its tilt yet. Wait for Ready, then lock it again."); }
  if (!live.on) return; if (turn !== tiltTurn) { tiltTurn = turn; if (locked()) live.tiltWant = live.tiltWant || "between turns"; }
  if (live.off || live.off1 || leaning() || tab === "setup" && part_ === "r10" && !tvOn) live.tiltWant = live.tiltWant || "look again";
  if (!(idle() || (live.locking || live.tiltSay) && live.on && r10?.live && live.fault && live.phase !== 3 && live.phase !== 4) || now - (live.phAt || 0) < (live.locking || live.tiltSay ? 0 : REST)) return;
  if (live.locking || live.tiltSay) { if (now - live.tiltAsk > 1500) { live.tiltSay = 0; askTilt(); } }
  else if (live.tiltWant && now - live.tiltAsk >= EVERY) askTilt();
}
setInterval(checkTilt, 1000);
/* A lean worth a word when there's nothing locked to hold it up against, or before a night's first hit. */
const leaning = () => !!(live.on && live.tilt && !live.leanOk && Math.abs(live.tilt.roll) > LEAN && !(locked() && Math.abs(locked().roll) > LEAN && !live.off) && (!locked() || !cur() || !db.hits.some(h => h.s === cur().id)));
function offSay() {
  const d = live.off, l = locked(), t = live.tilt; if (!d || !l || !t) return ""; const out = [];
  if (Math.abs(d.pitch) >= OFF - .5) out.push(d.pitch < 0 ? `${deg(d.pitch)} too flat. Tip it back a little, until Setup says ${r0(l.pitch)}.` : `${deg(d.pitch)} too far back. Tip it forward a little, until Setup says ${r0(l.pitch)}.`);
  if (Math.abs(d.roll) >= OFF - .5) out.push(Math.abs(l.roll) < 1.5 ? `It leans ${deg(t.roll)}${sideOfLean(t.roll)}. Level it.` : `It leans ${deg(d.roll)}${db.cfg.leanR ? ` more${sideOfLean(d.roll)}` : " sideways"} from where you locked it. Bring it back to ${r0(Math.abs(l.roll))}.`);
  return out.join(" ");
}
const tiltNote = () => { if (tvOn || !live.on) return ""; const open = `<p><button data-act="tiltpage">See the tilt</button></p>`, on = tab === "setup" && part_ === "r10";
  if (live.off) return `<div class="msg" role="status"><b>The R10 moved</b>${offSay()}${on ? "" : open}</div>`;
  return leaning() ? `<div class="msg" role="status"><b>The R10 is leaning</b>It leans ${deg(live.tilt.roll)}${sideOfLean(live.tilt.roll)}. Level it before anybody hits.${on ? "" : `<div class="row"><button data-act="tiltpage">See the tilt</button><button data-act="leanok">Leave it</button></div>`}</div>` : ""; };
const tvMark = () => live.on && (live.off || live.bump) ? `<span class="mvd" aria-hidden="true"></span>` : "";
function lockNow() {
  live.locking = 0; const t = live.tilt; if (!t) return;
  if (Math.abs(t.roll) > LEAN && !live.leanSure) return sheet(`<h2 style="margin-top:0">It's leaning ${deg(t.roll)}${sideOfLean(t.roll)}</h2><p>Level it first, then lock it. A lean makes high hits look like they went to one side.</p><div class="row" style="margin-top:14px"><button type="button" class="go" data-act="shut">I'll level it</button><button type="button" data-act="locklean">Lock it like this</button></div>`, shut);
  live.leanSure = false; db.cfg.lock = { roll: +t.roll.toFixed(1), pitch: +t.pitch.toFixed(1), high: +db.cfg.high || null, back: +(db.cfg.back ?? db.cfg.ft) || null, t: Date.now() };
  live.off = null; live.off1 = 0; live.bump = null; log(`Locked: sideways ${db.cfg.lock.roll}, back ${db.cfg.lock.pitch}, ${db.cfg.lock.high || "?"} inches high, ${db.cfg.lock.back || "?"} feet back`); save(); say("Locked. It stays locked until you lock a new one."); draw();
}
/* The two boxes keep what's being typed when a reading comes in. */
const typingAt = () => !tvOn && tab === "setup" && part_ === "r10" && !!document.activeElement?.closest?.("#app input[type=number]");
const lockBox = () => { const t = live.on ? live.tilt : null, l = locked(), big = (n, w, was) => `<div><b>${n == null ? "--" : `${r1(n === 0 || Math.abs(n) < .05 ? 0 : n)}°`}</b><span>${w}</span>${l ? `<small>Locked at ${r1(was)}°</small>` : ""}</div>`, same = t && l && !live.off && !live.off1;
  return `<h2>How it sits now</h2>${tiltNote()}<div class="rd tl2">${big(t && t.pitch, "tipped back", l?.pitch)}${big(t && t.roll, "leaning sideways", l?.roll)}</div>
  ${live.on ? `<p class="dim small">${same ? `<b class="up2">Matches your lock.</b> ` : ""}Reads itself about every 20 seconds while the R10 is ready. Moving it? Tap Read tilt again.</p>
  ${t && Math.abs(t.roll) >= 1.5 && !db.cfg.leanR ? `<p><b>Stand behind it. Which way is it leaning?</b> Asked once, so it can say left or right after this.</p><div class="row"><button data-act="leanl">Left</button><button data-act="leanr">Right</button></div>` : ""}
  <div class="row"><button data-act="level">Read tilt again</button><button data-act="cal">Reset level</button></div>` : `<p class="dim small">Connect the R10 to see its tilt.</p>`}
  <div class="pick2"><label><span>Height off the floor, inches</span><input type="number" inputmode="decimal" min="0" max="96" step="0.5" data-cfg="high" value="${esc(String(db.cfg.high ?? ""))}" placeholder="24"></label><label><span>Behind the plate, feet</span><input type="number" inputmode="decimal" min="0" max="20" step="0.5" data-cfg="back" value="${esc(String(db.cfg.back ?? ""))}" placeholder="${db.cfg.ft || 7}"></label></div>
  <button class="full go" data-act="lockset" ${live.on ? "" : "disabled"}>${live.locking ? "Reading the tilt" : l ? "Lock it again like this" : "Lock this setup"}</button>
  ${l ? `<p class="dim">Locked ${new Date(l.t).toLocaleDateString([], { month: "short", day: "numeric" })}: ${[`tipped back ${r1(l.pitch)}°`, `leaning ${r1(l.roll)}°`, l.high && `${l.high} inches high`, l.back && `${l.back} feet back`].filter(Boolean).join(", ")}. The phone says so if it moves 2 degrees or more.</p>` : `<p class="dim">Once it's right, lock it. After that the phone says so if it gets moved.</p>`}`; };
function heard(e) {
  watchAim(e);
  if (e.step) { live.step = e.step; live.attempt = e.attempt || 1; live.state = e.step === "live" ? "on" : "busy"; if (e.step === "live") { live.on = true; live.err = null; live.phAt = Date.now(); r10.setTee(db.cfg.ft); awake(); } }
  if (e.phase != null) { live.phase = e.phase; live.phAt = Date.now(); if (e.phase === 3) { live.swinger = db.up; live.swAt = Date.now(); } if (e.phase === 2) { live.fault = null; if (/got stuck/.test(live.miss || "")) live.miss = null; if (tvOn && db.up && !demo) tuck(); } }
  if (e.tilt && !e.fault) { live.tilt = e.tilt; const s = cur(); if (s && !s.tilt && Date.now() - s.start < 3 * 36e5) { s.tilt = e.tilt; save(); } }
  if (e.fault) live.fault = e.fault === "unknown" && e.tilt ? "moved" : e.fault;   /* the one with no name comes while it's being moved, just before "not level" */
  if (e.pairing) live.pairing = true; if (e.step) live.pairing = false;
  if (e.level) { live.level = e.level; if (e.level === "good") { live.fault = null; live.tiltAsk = Date.now(); r10.ask("level"); } }
  if (e.quiet) live.phase = null;
  if (e.lost) { live.on = false; live.phase = null; live.state = "busy"; live.step = "link"; }
  if (e.off) { live.on = false; live.phase = null; live.state = "off"; live.step = null; }
  if (e.failed) { live.on = false; live.state = "off"; live.err = why(e.failed); }
  watchTilt(e);
  if (e.hit) {
    const b = e.hit.ball, { who, late, at, rid, ask } = whoHit(e.hit.clock); live.swinger = null; if (late >= HELDUP) log(`That reading came ${(late / 1000).toFixed(1)} seconds late`);
    const lost = lostBall(e.hit); if (testing()) { if (!lost || e.hit.ball?.mph >= 5) { countRead(e.hit.ball); live.saw = 0; } }
    else if (lost) { if (noRead(lost, who)) { hot = null; anim = 0; demo = null; } }
    else if (!who || !player(who)) { live.miss = null; live.read++; if (!(Date.now() - dropped < LATE && !tonight())) holdHit(b, at); }
    else if (Date.now() - dropped < LATE && !tonight()) live.miss = null;   /* it was already in the air when the session was thrown out */
    else { live.miss = null; live.read++; if (tab === "home" && !running()) tab = "hit"; const h = addHit({ mph: b.mph, up: b.up, side: b.side, src: "r10", sp: b.spin ? [Math.round(b.spin), Math.round(b.axis || 0), b.spinHow] : null, ...(late >= HELDUP ? { at, rid } : {}) }, who); if (ask && player(ask)) { h.q = ask; save(); }
      if (rid && rid !== openRound()?.id) live.miss = `${seeing() === "none" ? "A hit" : r1(b.mph) + " mph"} came in ${Math.round(late / 1000)} seconds late, so it went to ${player(who).name}'s last turn.`; shown(h); }
    if (live.read) live.gotHit = true;
  }
  try { toWatch(); if (!typingAt()) draw(); } catch (x) { log("The picture stopped: " + x.message + ". Starting it over"); hot = null; anim = 0; demo = null; cancelAnimationFrame(raf); try { draw(); } catch (y) { log("It stopped again: " + y.message); } }   /* the hit is saved before this, and the next one gets in */
}
const HOLD = "Only one phone or tablet can hold the R10. Close Drop N Launch and Garmin Golf on every phone nearby, and turn Bluetooth off on the phone that used it last.";
function why(e) {
  const at = e.at || live.step;
  if (e.name === "NotFoundError") return { t: "Nothing was picked", d: "If the R10 wasn't in the list, turn it off, hold its button until the light is solid blue, then try again. " + HOLD, all: true };
  if (isApple && (e.name === "NotAllowedError" || e.name === "SecurityError")) return { t: "Bluefy isn't allowed to use Bluetooth", d: "On your iPhone open Settings, Privacy & Security, Bluetooth, and turn Bluefy on. Then try again." };
  if (e.name === "NotAllowedError" || e.name === "SecurityError") return { t: "Chrome isn't allowed to use Bluetooth", d: "In your phone's Settings, open Apps, Chrome, Permissions, and allow Nearby devices. Then try again." };
  if (/already in use|rejected/.test(e.message)) return { t: "Something else is using the R10", d: HOLD + " Then turn the R10 off and on." };
  if (at === "link") return { t: "Your phone couldn't reach the R10", d: HOLD + " Turn the R10 off and on, stand within 10 feet, and try again." };
  if (at === "service" || /pairing/.test(e.message)) return { t: "Pairing didn't finish", d: "Turn the R10 off. Then hold its button until the light is solid blue, tap Connect, and tap Pair when your phone asks. If it still won't, forget the R10 in your phone's Bluetooth list and pair it once more." };
  return { t: "It connected, then went quiet", d: "Turn the R10 off and on and try once more. If it does this twice, send the log and type hits in by hand for now." };
}
async function connect(all) {
  live.err = null; live.miss = null;
  let bt = navigator.bluetooth;
  if (practice) { fake = fake || new FakeR10({ delay: 60 }); bt = fake.bluetooth; }
  else if (!canBT) { live.err = noBT(); return draw(); }
  if (r10) { r10.disconnect(); }
  r10 = new R10Lib.R10({ bluetooth: bt, on: heard, log, handshakeMs: practice ? 3000 : 12000, helloMs: practice ? 800 : 4000, iphone: isApple });
  r10.oldAck = db.cfg.ack === "old"; if (r10.oldAck) log("Answering the R10 the old way");
  live.step = null; live.state = "busy"; live.phase = null; draw();
  try { await r10.choose(all); await r10.connect(); }
  catch (e) { log("Gave up: " + (e.name || "") + " " + e.message); live.state = "off"; live.on = false; live.err = why(e); }
  draw();
}
const noBT = () => isApple ? { t: "This browser can't use Bluetooth on an iPhone", d: "It needs Bluefy, a free browser. Open Cage Night in Safari and it takes you there." }
  : framed ? { t: "This preview can't use Bluetooth", d: "Turn pretend mode on to see it work with a pretend R10." } : { t: "This browser can't use Bluetooth", d: "Open the page in Chrome on an Android phone." };
/* Bluefy says no to the usual way of keeping the screen on and has its own switch for it. Setup also has the iPhone's own setting. */
async function awake() { try { if (isApple && navigator.bluetooth && navigator.bluetooth.setScreenDimEnabled) Promise.resolve(navigator.bluetooth.setScreenDimEnabled(false)).catch(() => {}); } catch (e) {} try { if (!lock && navigator.wakeLock) { lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => lock = null); } } catch (e) {} }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && (live.on || tvOn)) awake(); });

/* ---------- pictures ---------- */
/* The mini park: a real old ballpark's posted distances and wall heights in real feet, all shrunk by 200/420.
   Posted: left 310, end of the tall wall 379, center 390, deepest corner 420, right center 380, right 302.
   Walls 37, 17, 5 and 3 feet; the tall one is 228 feet long in fair ground. The curve into the right corner is drawn by eye.
   Each point: angle from straight center, distance, wall height at that point and after it. */
const MINI = 200 / 420, BOSTON = [[-45, 310, 37, 37], [-8.04, 379, 37, 17], [11.2, 420, 17, 17], [16, 385, 17, 5], [29, 380, 5, 5], [34, 372, 5, 5], [38, 359, 5, 5], [41, 342, 5, 4], [43, 325, 4, 4], [44.3, 312, 4, 3], [45, 302, 3, 3]].map(([d, r, h0, h1]) => ({ d, r: r * MINI, h0: h0 * MINI, h1: h1 * MINI }));
/* Seats behind each stretch of wall: where they start and end behind it, and how high they are there. */
const BOSTONSEATS = [[1, 20, 38, 50], [2, 105, 17, 60], [2, 105, 17, 60], [23, 125, 10, 62]].map(a => a.map(v => v * MINI)), RIGHTSEATS = [4, 105, 6, 58].map(v => v * MINI);
/* The other MLB parks, by city. Each wall point is four numbers: angle, real feet, wall height up to there and after it.
   Built by build_parks.py from public outline tracings and posted distances. No team names, park names, logos or signs. */
/*CITIES>*/
const CITIES = {"anaheim":{"n":"Anaheim","q":[-45,347,5,5,-41.0,362,5,5,-39.0,365,5,5,-30,381,5,8,-23.5,393,8,8,2.0,399,8,8,28.5,367,8,8,30,367,8,5,35.0,369,5,5,40.0,366,5,5,45,350,5,5],"e":0,"s":"#1f5a40","w":"#1f4a35","open":[[-27,-7]],"p":[["rocks",-17],["hills",70],["palms",-3,13],["palms",34,44]],"c":0.12,"b":[24,262]},"arlington":{"n":"Arlington","q":[-45,329,8,8,-43.0,334,8,8,-39.0,342,8,8,-35.0,351,8,8,-31.0,359,8,8,-27.0,368,8,8,-20.8,382,8,8,-14.4,398,8,8,-10.1,407,8,8,-8.0,410,8,8,-6.0,410,8,8,4.0,408,8,8,8.0,410,8,8,10.1,407,8,8,14.4,399,8,8,16.5,394,8,8,20.8,384,8,8,27.0,369,8,8,33.0,355,8,8,39.0,341,8,8,45,326,8,8],"e":1,"s":"#1f4a3a","w":"#1c3a58","p":[["truss"],["brick",-34,300,120,52,"#8d6248"],["brick",34,300,120,52,"#8d6248"]],"c":0.3,"b":[24,262]},"atlanta":{"n":"Atlanta","q":[-45,335,6,6,-34.0,372,6,6,-32.0,377,6,6,-30,378,6,8,-23.5,386,8,8,-6.5,400,8,8,-4.5,401,8,8,4.0,401,8,8,5.5,402,8,8,7.5,399,8,8,22.5,377,8,8,25,370,8,16,30.0,355,16,16,45,325,16,16],"e":0,"s":"#17324f","w":"#16304a","p":[["rocks",4],["pines",-6,12],["brick",-33,300,90,58,"#84503d"]],"c":0.6,"b":[-22,262]},"baltimore":{"n":"Baltimore","q":[-45,333,8,8,-41.0,349,8,8,-39.0,357,8,8,-37.0,363,8,8,-35.0,368,8,8,-33.0,371,8,8,-31.0,373,8,8,-30,373,8,7,-27.3,374,7,7,-20.0,376,7,7,-17.8,383,7,7,-13.2,404,7,7,-11.0,410,7,7,-7.3,408,7,7,-3.7,404,7,7,0.0,400,7,7,4.0,395,7,7,8.0,391,7,7,12.0,386,7,7,16.0,381,7,7,24.0,372,7,7,28,368,7,21,30.0,364,21,21,33.8,354,21,21,39.4,336,21,21,45,318,21,21],"e":1,"s":"#1f5038","w":"#1d4a35","open":[[28,45]],"p":[["brick",37,268,250,56,"#8a4a36"]],"c":0.8,"b":[4,262]},"chicagon":{"n":"Chicago, North Side","q":[-45,355,15,15,-38,353,15,11.5,-32.0,355,11.5,11.5,-29.5,349,11.5,11.5,-27.0,348,11.5,11.5,-4.5,390,11.5,11.5,-0.5,399,11.5,11.5,3.5,404,11.5,11.5,7.5,404,11.5,11.5,10.0,402,11.5,11.5,16.0,391,11.5,11.5,18.5,384,11.5,11.5,31.5,353,11.5,11.5,33.5,353,11.5,11.5,35.5,363,11.5,11.5,38,361,11.5,15,45,353,15,15],"e":0,"s":"#1f5a3e","w":"#2f6a34","t":"ivy","hi":24,"p":[["flats",-38,-14],["flats",14,38]],"c":0.25,"b":[0,250]},"chicagos":{"n":"Chicago, South Side","q":[-45,330,8,8,-34.0,350,8,8,-30.0,358,8,8,-21.0,376,8,8,-15.0,386,8,8,-7.0,400,8,8,-4.5,402,8,8,5.5,402,8,8,15.5,388,8,8,17.5,384,8,8,23.5,372,8,8,30.0,358,8,8,45,335,8,8],"e":0,"s":"#1d4f3a","w":"#1c3a2e","hi":36,"p":[["pins",-1]],"c":0.35,"b":[-1,262,52]},"cincinnati":{"n":"Cincinnati","q":[-45,328,12,12,-41.0,335,12,12,-30.0,352,12,12,-15.5,388,12,12,-12,389,12,8,-1.5,403,8,8,0.5,404,8,8,6.5,394,8,8,10.5,386,8,8,21.0,367,8,8,31.5,350,8,8,45,325,8,8],"e":0,"s":"#8f1f22","w":"#23282d","open":[[13,30]],"p":[["water",5,75],["stacks",19],["hills",50]],"c":0.25,"b":[-24,262]},"cleveland":{"n":"Cleveland","q":[-45,325,19,19,-35.5,351,19,19,-33.0,356,19,19,-18,371,19,9,-4.0,413,9,9,-2.0,411,9,9,1.5,401,9,9,24.5,378,9,9,30.0,362,9,9,34,349,9,14,45,325,14,14],"e":0,"s":"#1f5a3e","w":"#1c3a5a","p":[["pines",2,12]],"c":1,"b":[-24,262]},"denver":{"n":"Denver","q":[-45,347,13,13,-36,357,13,8,-16.5,417,8,8,-14.5,419,8,8,5.5,420,8,8,7.5,422,8,8,9.5,414,8,8,14,397,8,16.5,30.0,362,16.5,16.5,45,350,16.5,16.5],"e":0,"s":"#1f5a3e","w":"#1d4a35","p":[["mountains",150],["rocks",8],["pines",0,16]],"c":0.2,"b":[-24,262]},"detroit":{"n":"Detroit","q":[-45,342,6,6,-30,360,6,8.5,-24.0,372,8.5,8.5,-16.0,385,8.5,8.5,-12,402,8.5,7,-9.5,413,7,7,-7.5,415,7,7,8.5,420,7,7,10.5,420,7,7,16.0,396,7,7,21.0,385,7,7,24.5,366,7,7,30.0,355,7,7,45,330,7,7],"e":1,"x":"Center field came in for 2023.","s":"#1d4a38","w":"#1d3a30","p":[["fountain",-5,5],["brick",-30,300,130,50,"#85543f"]],"open":[[-6,6]],"c":0.8,"b":[-27,262]},"houston":{"n":"Houston","q":[-45,315,19,19,-36.0,335,19,19,-30.0,359,19,19,-29,362,19,25,-28.0,366,25,25,-24.0,379,25,25,-20,391,25,10,-16.0,399,10,10,-12.0,404,10,10,-10.0,405,10,10,-6.0,407,10,10,0.0,409,10,10,6.0,409,10,10,12.0,408,10,10,13.9,405,10,10,17.6,396,10,10,23.2,380,10,10,30,362,10,7,31.0,360,7,7,37.0,345,7,7,41.0,336,7,7,45,326,7,7],"e":1,"s":"#1f5038","w":"#35523a","p":[["truss"],["brick",-36,262,110,60,"#a98258"]],"c":0.6,"b":[22,262]},"kansascity":{"n":"Kansas City","q":[-45,330,8.5,8.5,-43.0,331,8.5,8.5,-41.0,340,8.5,8.5,-38.5,348,8.5,8.5,-30.0,371,8.5,8.5,-18.5,391,8.5,8.5,-14.5,399,8.5,8.5,-8.0,409,8.5,8.5,-4.0,410,8.5,8.5,0.5,410,8.5,8.5,6.5,409,8.5,8.5,10.5,404,8.5,8.5,15.0,397,8.5,8.5,23.5,380,8.5,8.5,30.0,370,8.5,8.5,39.0,347,8.5,8.5,43.0,331,8.5,8.5,45,330,8.5,8.5],"e":1,"x":"The fence came in for 2026.","s":"#1c3f8a","w":"#1b3c74","open":[[4,40]],"p":[["fountain",6,38],["hills",45]],"c":0.03,"b":[-1,258]},"losangeles":{"n":"Los Angeles","q":[-45,330,4,4,-41.0,349,4,4,-38,359,4,8,-37.0,362,8,8,-30.0,370,8,8,-21.0,378,8,8,-14.0,386,8,8,-5.5,397,8,8,0.0,400,8,8,5.0,398,8,8,13.5,386,8,8,20.5,377,8,8,30.0,369,8,8,36.5,363,8,8,38,358,8,4,40.5,351,4,4,45,330,4,4],"e":0,"s":"#b99a3c","w":"#1c3f78","hi":26,"p":[["zigzag",-42,-10],["zigzag",10,42],["hills",110],["palms",-9,9]],"c":0.06,"b":[-26,275,66]},"miami":{"n":"Miami","q":[-45,344,7,7,-34.3,368,7,7,-30,380,7,14,-28.8,383,14,14,-25.1,388,14,14,-19.3,393,14,14,-13.5,397,14,14,-9,398,14,20,-7.7,399,20,20,-3.9,400,20,20,0.0,400,20,20,6.2,399,20,20,9,398,20,11,12.5,397,11,11,18.8,393,11,11,25.0,387,11,11,26.8,384,11,11,28.7,380,11,11,30,375,11,7,32.3,369,7,7,38.2,352,7,7,45,335,7,7],"e":1,"s":"#1b5f86","w":"#1a6d9a","p":[["truss"],["palms",-24,8]],"c":1,"b":[20,262]},"milwaukee":{"n":"Milwaukee","q":[-45,342,8,8,-41.5,353,8,8,-30.0,372,8,8,-12.0,379,8,8,-8.5,398,8,8,-6.5,402,8,8,5.5,402,8,8,7.5,399,8,8,9.5,387,8,8,11.0,383,8,8,22.5,373,8,8,28.5,361,8,8,30.5,349,8,8,45,345,8,8],"e":0,"s":"#1f4f3a","w":"#1c3a58","p":[["fan"],["brick",34,300,110,54,"#8a4f3c"]],"c":0.05,"b":[0,262]},"minneapolis":{"n":"Minneapolis","q":[-45,339,8,8,-23.0,377,8,8,-7.0,409,8,8,-5.0,408,8,8,5.0,403,8,8,7.5,398,8,8,9,393,8,23,24.0,363,23,23,26.0,358,23,23,27.5,348,23,23,29.5,341,23,23,45,328,23,23],"e":0,"s":"#1f4f3a","w":"#1c3a58","p":[["pines",-8,8],["brick",34,262,120,48,"#c3a878"]],"c":1,"b":[-25,262]},"queens":{"n":"New York, Queens","q":[-45,335,8,8,-39.5,352,8,8,-30.0,361,8,8,-17.0,373,8,8,-8,398,8,11,-5.5,407,11,11,-3.5,409,11,11,2.5,409,11,11,5.0,405,11,11,8,396,11,18,20,373,18,8,21.0,371,8,8,23.0,371,8,8,27.5,377,8,8,29.5,376,8,8,38.0,352,8,8,42.5,334,8,8,45,330,8,8],"e":1,"x":"Right field came in for 2023.","s":"#1d4a34","w":"#1c3f8a","p":[["span",27,"#3f5a78"],["brick",-34,300,110,48,"#86523e"]],"c":0.4,"b":[0,262]},"bronx":{"n":"New York, the Bronx","q":[-45,318,8.5,8.5,-40.5,341,8.5,8.5,-37.5,354,8.5,8.5,-30.0,378,8.5,8.5,-20.5,396,8.5,8.5,-15.0,407,8.5,8.5,-9.0,412,8.5,8.5,-3.5,411,8.5,8.5,3.0,407,8.5,8.5,6.5,404,8.5,8.5,10.5,396,8.5,8.5,12,392,8.5,8,14.0,386,8,8,30.0,349,8,8,40.5,326,8,8,45,314,8,8],"e":0,"s":"#1b2f5e","w":"#1a2c55","hi":34,"p":[["frieze"]],"c":0.45,"b":[0,262,74]},"philadelphia":{"n":"Philadelphia","q":[-45,329,11,11,-30.0,351,11,11,-17.0,382,11,11,-15.0,388,11,11,-11.0,386,11,11,-8,399,11,6,-6.0,408,6,6,8,400,6,13,9.5,400,13,13,11.5,396,13,13,30.0,345,13,13,45,330,13,13],"e":0,"s":"#1c3a6a","w":"#1d4a35","p":[["brick",8,240,80,34,"#8a4a36"],["pines",2,14]],"open":[[1,14]],"c":0.9,"b":[-26,262]},"phoenix":{"n":"Phoenix","q":[-45,330,8,8,-41.0,351,8,8,-38.5,348,8,8,-30.0,364,8,8,-15.0,401,8,8,-13.0,405,8,8,-9,401,8,25,-7.5,399,25,25,-5.5,406,25,25,0.0,407,25,25,4.5,408,25,25,6.0,399,25,25,9,401,25,8,12.0,404,8,8,14.5,401,8,8,30.0,363,8,8,38.0,350,8,8,42.0,352,8,8,45,335,8,8],"e":0,"s":"#1f4a3a","w":"#1d4a35","open":[[16.5,25.5]],"p":[["truss"],["pool",21],["mountains",60,"#5a4038",0]],"c":0.35,"b":[0,262]},"pittsburgh":{"n":"Pittsburgh","q":[-45,325,6,6,-39.5,357,6,6,-37.5,367,6,6,-30.0,379,6,6,-17.0,405,6,6,-15.0,404,6,6,-13.5,395,6,6,-12,395,6,10,0.5,399,10,10,11.5,391,10,10,22,378,10,21,24.0,375,21,21,30.0,354,21,21,45,320,21,21],"e":0,"s":"#1c3a5c","w":"#1d4a35","open":[[16,45]],"p":[["water",-10,80],["span",14,"#e2b32c"],["pines",-6,5]],"c":1,"b":[-27,262]},"sandiego":{"n":"San Diego","q":[-45,336,4,4,-30,355,4,7.5,-17.0,386,7.5,7.5,-12,394,7.5,7,-11.0,396,7,7,-7.0,392,7,7,-2.5,396,7,7,6.0,399,7,7,12,399,7,10,14.5,396,10,10,18.5,388,10,10,38.0,349,10,10,40.0,345,10,10,43.0,325,10,10,45,322,10,10],"e":0,"s":"#1c3a5a","w":"#1c3a52","berm":[[4,22]],"p":[["brick",-45,196,44,56,"#8a4a36"],["palms",2,24]],"c":1,"b":[-24,262]},"sanfrancisco":{"n":"San Francisco","q":[-45,339,8,8,-41.5,346,8,8,-30,360,8,11,-12,396,11,10,-11.0,399,10,10,-9.0,399,10,10,0.0,391,10,10,17,415,10,24,18.0,417,24,24,19.5,419,24,24,20.0,417,24,24,27.0,370,24,24,29.5,367,24,24,31.5,362,24,24,45,309,24,24],"e":0,"s":"#1f5038","w":"#1d4a35","t":"brickright","open":[[17,45]],"p":[["water",9,85],["span",34,"#8f9aa8"],["hills",60]],"c":0.2,"b":[0,262]},"seattle":{"n":"Seattle","q":[-45,331,8,8,-30.0,358,8,8,-23.0,375,8,8,-15.0,387,8,8,-2.5,405,8,8,18.0,384,8,8,20.0,381,8,8,30.0,351,8,8,45,326,8,8],"e":0,"s":"#1d4a3a","w":"#1d4a40","p":[["truss"],["mountains",90]],"c":0.9,"b":[23,262]},"stlouis":{"n":"St. Louis","q":[-45,336,8,8,-42.5,341,8,8,-30.0,366,8,8,-19.0,391,8,8,-4.5,401,8,8,4.0,401,8,8,6.5,399,8,8,18.5,390,8,8,21.0,386,8,8,30.0,365,8,8,34.0,357,8,8,42.5,343,8,8,45,335,8,8],"e":0,"s":"#8a1f26","w":"#1d4a35","berm":[[-6,6]],"p":[["arch",5]],"c":0.9,"b":[26,262]},"tampabay":{"n":"Tampa Bay","q":[-45,315,11,11,-43.0,327,11,11,-41.5,333,11,11,-30.0,360,11,11,-13.5,404,11,11,-12,407,11,9,-9.5,414,9,9,0.0,404,9,9,7.0,407,9,9,9.5,406,9,9,12,398,9,11,13.0,395,11,11,30.0,350,11,11,45,322,11,11],"e":0,"s":"#1c4a7a","w":"#1b4684","p":[["dome"]],"c":0,"b":[0,258]},"toronto":{"n":"Toronto","q":[-45,328,14.3,14.3,-39.0,350,14.3,14.3,-35.0,363,14.3,14.3,-34,365,14.3,11.5,-33.0,368,11.5,11.5,-31.2,372,11.5,11.5,-27.5,376,11.5,11.5,-23.8,379,11.5,11.5,-18.0,385,11.5,11.5,-12,392,11.5,8,-6.0,398,8,8,-2.0,400,8,8,0.0,400,8,8,4.0,398,8,8,6.0,396,8,8,10.0,390,8,8,12,387,8,10.75,16.0,381,10.75,10.75,26.0,367,10.75,10.75,27,366,10.75,13,30.0,362,13,13,34.2,355,13,13,38.5,344,13,13,45,328,13,13],"e":1,"s":"#1c4a9a","w":"#1c3f8a","p":[["truss"],["needle",-9]],"c":1,"b":[0,262]},"washington":{"n":"Washington","q":[-45,336,8,8,-34.5,362,8,8,-30.0,372,8,8,-15.0,383,8,8,-13.0,379,8,8,-12,381,8,12,-3.5,403,12,12,-1.5,406,12,12,31.0,370,12,12,33.5,367,12,12,45,335,12,12],"e":0,"s":"#1c3a6a","w":"#1c3a5a","p":[["blossoms",-40,-14]],"open":[[-40,-24]],"c":0.5,"b":[22,262]},"westsacramento":{"n":"West Sacramento","q":[-45,330,8,8,-36.8,345,8,8,-30.7,358,8,8,-24.5,371,8,8,-20.5,380,8,8,-14.3,391,8,8,-10.2,396,8,8,-6.1,400,8,8,-4.1,402,8,8,0.0,403,8,8,4.1,402,8,8,6.1,400,8,8,10.2,396,8,8,14.3,389,8,8,16.4,386,8,8,20.5,378,8,8,24.5,369,8,8,30.7,355,8,8,36.8,341,8,8,45,325,8,8],"e":1,"x":"A temporary home. Its wall heights aren't posted, so 8 feet is a guess.","s":"#8a1f2a","w":"#1d4a35","hi":14,"berm":[[-45,45]],"p":[["span",12,"#d9a52c"],["pines",-44,-26],["pines",26,44]],"c":0.15,"b":[-14,250]}};
/*<CITIES*/
/* Our own fields, in real feet, with a 4 foot chain-link fence. The first is 200 all the way around, with 70 foot bases and a mound at 50.
   The second is about 180 to left, 186 to center and 171 to right (off Google Maps), with 60 foot bases and a mound at 46; the fence between those is read off a picture from above. */
CITIES.marshall = { n: "Powell Field", own: 1, base: 70, mound: 46, q: Array.from({ length: 19 }, (_, i) => [i * 5 - 45, 200, 4, 4]).flat(), s: "#5d6f37", w: "#7d867f", open: [[-46, 46]], c: 0 };
{ const at = [[-45, 180], [-38, 180], [-18, 184], [0, 186], [15, 183.5], [32, 177.5], [45, 171]], far = d => { let i = 0; while (i < at.length - 2 && d > at[i + 1][0]) i++; const [a, r] = at[i], [b, q] = at[i + 1]; return +(r + (q - r) * (d - a) / (b - a)).toFixed(1); };
/* The softball field up the hill from the first: 200 all the way around too, an all-gravel infield, no mound. The 60 foot bases and the 40 foot rubber are our pick. */
CITIES.marshallup = { ...CITIES.marshall, n: "Marshall Softball", own: 3, base: 60, mound: 40 };
/* The same field in 1995, when it was the Little League diamond: a grass infield, 60 foot bases, a mound at 46. */
/* Marshall's little gravel T-ball field, for fun: about 94 feet down the right line, 98 to center, 103 down the left, 50 foot bases. It's played at half size, so the 3D park draws it twice as big, people too. */
CITIES.marshalltee = { ...CITIES.marshall, n: "Marshall T-Ball", own: 5, base: 50, mound: 31, size: .5, grow: 2, trees: 1, q: Array.from({ length: 19 }, (_, i) => { const d = i * 5 - 45; return [d, +(d < 0 ? 98 - d / 9 : 98 - d * 4 / 45).toFixed(1), 8, 8]; }).flat() };
CITIES.marshall95 = { ...CITIES.marshall, n: "Old Marshall Park 1995", own: 4, base: 60, mound: 46 };
CITIES.mcnally = { n: "McNally Field", own: 2, base: 60, mound: 46, q: Array.from({ length: 19 }, (_, i) => [i * 5 - 45, far(i * 5 - 45), 4, 4]).flat(), s: "#55762f", w: "#7d867f", open: [[-46, 46]], c: 0 }; }
/* The field in the woods by the road. One straight fence, set by how far it is down the left line and in center; it ends in right center with a taller piece that turns in, and right field is open, out to the
   softball field that shares the grass. FITZ is measured off the picture from above on the map's own scale: 149 and 206. By that scale the bases are 60 feet and the mound is at 46. The 6 and 8 foot heights
   are our pick. Past the end of the fence a ball is gone once it's by the softball field, about 275 to 300 feet out. */
const FITZ = [149, 206];
{ const m = FITZ[0] * Math.SQRT2 / FITZ[1] - 1, at = d => { const t = (45 + d) * Math.PI / 180; return [d, +(FITZ[0] / (Math.cos(t) + m * Math.sin(t))).toFixed(1)]; }, deg = (a, b) => Math.atan2(b - a, a + b) * 180 / Math.PI, end = deg(FITZ[0] - m * 248, 248), tip = deg(138, 266), q = [];
  for (let d = -45; d < end - 1; d += 5) q.push(...at(d), 6, 6); q.push(...at(+end.toFixed(1)), 6, 8, +tip.toFixed(1), 299.7, 8, 8, +(tip + .2).toFixed(1), 300, 0, 0, 24, 297, 0, 0, 32.6, 280, 0, 0, 39, 276, 0, 0, 45, 274, 0, 0);
  CITIES.fitz = { n: "Fitzgerald Field", own: 6, base: 60, mound: 46, q, s: "#55762f", w: "#7d867f", open: [[-46, 46]], c: 0 }; }
const cityOf = k => k.startsWith("c_") ? CITIES[k.slice(2)] : null;
let MINIWALL = BOSTON, onNow = "mini", sizeNow = 1, demo = null;   /* demo: a replay or the sample. One from a kid's card brings its own field along (demo.yard) */
/* An MLB park can be made smaller than 200 ft: walls, seats and bases all shrink together. The local fields always keep their real size. */
/* 200 to start. The coach picks a smaller one in Setup, Park and games. */
const shrinks = true;
const SIZES = [200, 175, 150, 125], sizeOf = k => cityOf(k)?.size || (shrinks && (k === "mini" || k.startsWith("c_") && !cityOf(k).own) && SIZES.includes(+db.cfg.deep) ? db.cfg.deep / 200 : 1), small = l => sizeNow === 1 || !l ? l : l.map(v => v * sizeNow);
/* What stands behind each stretch of wall. Null where it's open. */
const seatsAt = i => { const C = cityOf(onNow); if (!C) return small(BOSTONSEATS[i] || RIGHTSEATS); const A = MINIWALL[i], B = MINIWALL[i + 1], m = (A.d + B.d) / 2, low = Math.max(A.h1, B.h0) + sizeNow; return (C.open || []).some(([a, b]) => m > a && m < b) ? null : [2 * sizeNow, 46 * sizeNow, low, Math.max(low + 6 * sizeNow, (C.hi || 29) * sizeNow)]; };
function toPark(k) {
  onNow = k; sizeNow = sizeOf(k); const C = cityOf(k); if (!C) { MINIWALL = sizeNow === 1 ? BOSTON : BOSTON.map(p => ({ d: p.d, r: p.r * sizeNow, h0: p.h0 * sizeNow, h1: p.h1 * sizeNow })); return; }
  const far = Math.max(...C.q.filter((_, i) => i % 4 === 1)), s = C.own ? 1 : 200 * sizeNow / far, cuts = new Set([...(C.open || []), ...(C.berm || [])].flat().filter(d => Math.abs(d) < 45)), w = [];
  for (let i = 0; i < C.q.length; i += 4) w.push({ d: C.q[i], r: C.q[i + 1] * s, h0: C.q[i + 2] * s, h1: C.q[i + 3] * s });
  for (const d of cuts) { const i = w.findIndex(p => p.d >= d); if (Math.abs(w[i].d - d) < .3 || Math.abs(w[i - 1].d - d) < .3) continue; const A = w[i - 1], B = w[i], [ax, ay] = pol(A.r, A.d), [bx, by] = pol(B.r, B.d), [ux, uy] = pol(1, d), r = (ax * (by - ay) - ay * (bx - ax)) / (ux * (by - ay) - uy * (bx - ax)); w.splice(i, 0, { d, r, h0: A.h1, h1: A.h1 }); }
  MINIWALL = w;
}
const PARKS = { mini: ["Boston", 390 * MINI, 0, 90 * MINI], small: ["Plain field, 200 ft fence, 60 ft bases", 200, 200, 60], mid: ["Plain field, 225 to 275 ft fence, 70 ft bases", 225, 275, 70], full: ["Plain field, 330 to 400 ft fence, 90 ft bases", 330, 400, 90] };
for (const [k, C] of Object.entries(CITIES)) { const far = Math.max(...C.q.filter((_, i) => i % 4 === 1)); PARKS["c_" + k] = [C.n, 200, 0, C.own ? C.base / (C.size || 1) : 90 * 200 / far]; }
const parkLine = () => { const C = cityOf(parkKey()); if (!C) return `In real life: 310 ft to left, 390 to center, 302 to right. Here everything is ${r0(48 * sizeNow)}% of that, walls too.`; if (C.own) return `Real distances here, nothing shrunk: ${C.own === 5 ? "about 103 ft to left, 98 to center and 94 to right" : C.own === 6 ? `about ${FITZ[0]} ft to left and ${FITZ[1]} to center along a straight fence, and right field is open` : C.own !== 2 ? "200 ft all the way around" : "about 180 ft to left, 186 to center and 160 to right"}, ${C.base} ft bases and a ${C.q[2]} ft fence.`; const n = C.q.length, real = d => { const w = realAt(d); return r0(w.r / 200 / sizeNow * Math.max(...C.q.filter((_, i) => i % 4 === 1))); }; return `In real life: ${C.q[1]} ft to left, ${real(0)} to center, ${C.q[n - 3]} to right. Here everything is ${r0(20000 * sizeNow / Math.max(...C.q.filter((_, i) => i % 4 === 1)))}% of that, walls too.${C.x ? " " + C.x : ""}${C.e ? " The curve between the posted distances is an estimate." : ""}`; };
const parkKey = () => { const k = PARKS[demo?.yard] ? demo.yard : PARKS[db.cfg.field] ? db.cfg.field : "mini"; if (k !== onNow || sizeOf(k) !== sizeNow) toPark(k); return k; }, park = () => { const p = PARKS[parkKey()]; return sizeNow === 1 ? p : [p[0], ...p.slice(1).map(v => v * sizeNow)]; }, isMini = () => { const k = parkKey(); return k === "mini" || k.startsWith("c_"); };   /* a real park, shrunk */
const pol = (r, deg) => [Math.sin(deg * Math.PI / 180) * r, Math.cos(deg * Math.PI / 180) * r];
/* A closer fence, put up in front of the park's own at one distance all the way around. The real one stays behind it. */
const NEARTALL = 4, closer = () => { const n = demo?.yard ? 0 : +db.cfg.fence || 0; return isMini() && n >= 60 && n <= 400 ? n : 0; };
const shape = () => `${parkKey()}/${sizeNow}/${closer()}`;   /* everything that decides where a ball ends up */
/* The fence in one direction: the closer one if there is one there, or else the park's own. */
function wallAt(deg) { const R = realAt(deg), n = closer(); return n && n < R.r - 2 ? { r: n, h: NEARTALL, seg: -2, real: R } : R; }
/* The park's own: how far, and how tall. */
function realAt(deg) {
  if (!isMini()) { const [, c, m] = park(); return { r: c + (m - c) * Math.max(0, Math.cos(2 * deg * Math.PI / 180)), h: m * .03, seg: -1 }; }
  const d = Math.max(-45, Math.min(45, deg)); let i = 0; while (i < MINIWALL.length - 2 && d > MINIWALL[i + 1].d) i++;
  const A = MINIWALL[i], B = MINIWALL[i + 1], [ax, ay] = pol(A.r, A.d), [bx, by] = pol(B.r, B.d), [ux, uy] = pol(1, d), k = (ax * (by - ay) - ay * (bx - ax)) / (ux * (by - ay) - uy * (bx - ax));
  const t = Math.hypot(ux * k - ax, uy * k - ay) / Math.hypot(bx - ax, by - ay); return { r: k, h: A.h1 + (B.h0 - A.h1) * t, seg: i };
}
const fence = deg => wallAt(deg).r;
/* One hit in the park that's picked: does it clear the wall, hit it or stay in, and the path to draw. */
const trips = new Map();
function trip(h) {
  const key = [h.id, dir(h), shape(), airF(), early(h)].join("/"); if (trips.has(key)) return trips.get(key);
  const f = flew(h), d = dir(h), out = { pts: f.path, cut: Infinity, call: "in", text: "In the park" };
  if (Math.abs(d) > 45) { out.call = "foul"; out.text = "Foul ball"; }
  else {
    const i = f.path.findIndex(p => Math.hypot(p[0], p[1]) >= wallAt(brg(p)).r), at = i > 0 ? brg(f.path[i]) : d, w = wallAt(at);
    if (i > 0) {
      const A = f.path[i - 1], B = f.path[i], ra = Math.hypot(A[0], A[1]), rb = Math.hypot(B[0], B[1]), t = (w.r - ra) / (rb - ra || 1), z = A[2] + (B[2] - A[2]) * t, on = r => pol(r, at);
      if (z > w.h) {
        const by = z - w.h, name = w.real ? `${r0(w.r)} ft fence` : "wall"; out.call = "over"; out.text = w.h < .2 ? "All the way past the softball field!" : by < 1 ? `Just over the ${name}!` : `Over the ${name} by ${r0(by)} ft!`; out.cut = i;
        const F = w.real; if (F) {   /* still inside the park: it lands on the grass, hits the park's own wall, or goes over that one too */
          const j = f.path.findIndex(p => Math.hypot(p[0], p[1]) >= F.r); if (j > 0) { const zz = f.path[j][2]; if (zz > F.h) { out.both = j; out.text = `Over both fences! The real one is ${r0(F.r)} ft`; } else { out.pts = f.path.slice(0, j); out.pts.push([...on(F.r - .4), zz]); for (let s = .01, y = zz; y > 0; s += .01) { y = zz - 16.1 * s * s; out.pts.push([...on(F.r - .4 - 9 * s), Math.max(0, y)]); } } }
        }
        const S = isMini() && (!F || out.both) && seatsAt((F || w).seg);
        if (S) { const j = f.path.findIndex((p, n) => { const b = Math.hypot(p[0], p[1]) - (F || w).r; return n >= i && b >= S[0] && (b > S[1] ? p[2] < S[3] : p[2] <= S[2] + (S[3] - S[2]) * (b - S[0]) / (S[1] - S[0])); }); if (j > 0) out.pts = f.path.slice(0, j + 1); }
      } else {
        out.call = "wall"; out.text = `Off the wall, ${r0(Math.max(z, 1))} ft up`; out.pts = f.path.slice(0, i); out.pts.push([...on(w.r - .4), z]); out.hit = out.pts.length - 1;
        for (let s = .01, y = z; y > 0; s += .01) { y = z - 16.1 * s * s; out.pts.push([...on(w.r - .4 - 11 * s), Math.max(0, y)]); }
      }
    }
  }
  out.secs = out.pts.length * .01; if (trips.size > 4000) trips.clear(); trips.set(key, out); return out;
}
const drawn = x => x.side != null && x.up != null && real(x);

/* ---------- derby ----------
   Three kinds. Targets: boards on the field with points. Home runs: so many swings, count the ones that go out. All Star: a clock, as many swings as fit,
   one point for a ball that rolls to the fence, three for hitting it in the air, five for a home run. One fence: the park's own, or the closer one if a coach put one up.
   The All Star numbers are from memory, not a rules sheet, so every one can be changed. */
const KINDS = { homer: ["Home Run Derby", "Home runs", "A set number of swings. Count the ones that leave the park."], target: ["Target Derby", "Targets", "Boards on the field with points on them. Hit them, or clear the wall."], ripken: ["Cal Ripken All Star Derby", "Cal Ripken", "Beat the clock. Swing as often as you can before time runs out."] };
const kindSays = k => { const d = db.cfg.derby || {}, n = d.swings ?? 10; return k === "ripken" ? `${d.secs ?? 90} seconds, as many swings as fit. ${`${worth("rroll", 1)} for rolling it to the fence, ${worth("rfront", 3)} for hitting the fence in the air, ${worth("rback", 5)} for a home run.`}` : k === "homer" ? `${n ? `${n} swings each.` : "Swing all you like."} Count the balls that leave the park.` : `${n ? `${n} swings each.` : "Swing all you like."} Hit the boards on the field for points.`; };
const derbyKind = () => KINDS[derby().kind] ? derby().kind : "target", RIPKEN = { roll: ["Rolled to the fence", 1], front: ["Off the fence in the air", 3], back: ["Home run", 5] };
/* ---------- target derby ----------
   Boards stand on the field with points on them, and a ramp sends a rolling ball back into the air.
   Each target: where it stands (degrees from center, share of the way to the wall), how wide and tall, how high off the grass, and its points.
   The first board a ball meets takes it. The ramp pays and lets it carry on. Points, swings and targets can be changed in Setup. */
const TARGETS = [
  ["gl", "Left gate", -23, .42, 13, 4, 0, 50], ["gm", "Middle gate", -1, .5, 11, 4, 0, 50], ["gr", "Right gate", 24, .42, 13, 4, 0, 50],
  ["ramp", "Ramp", 8, .56, 13, 5, 0, 75],
  ["ll", "Left center board", -11, .66, 18, 10, 3, 100], ["lr", "Right center board", 17, .68, 18, 10, 3, 100],
  ["bl", "Big left board", -25, .85, 20, 12, 6, 200], ["br", "Big right board", 27, .85, 20, 12, 6, 200],
  ["top", "High board", 2, .88, 20, 12, 16, 300]
].map(([id, name, deg, far, w, tall, up, pts]) => ({ id, name, deg, far, w, tall, up, pts }));
const PAYS = { hr: ["Home run", 500], wall: ["Off the wall", 100] };
const derby = () => db.cfg.derby || {}, derbyOn = () => !!derby().on && isMini(), SWINGS = () => derbyKind() === "ripken" ? 0 : derby().swings ?? 10;
const sign = (id, def) => { const v = (derby().pts || {})[id]; return v == null ? def : v; };
/* A home run is the best thing a kid can hit: never under 500, and always more than the biggest sign up that night, whatever an older phone has saved. */
const worth = (id, def) => id === "hr" ? Math.max(PAYS.hr[1], sign("hr", 0), 50 + Math.max(...TARGETS.map(t => sign(t.id, t.pts)))) : sign(id, def);
const targets = () => derbyKind() !== "target" ? [] : TARGETS.filter(t => worth(t.id, t.pts) > 0).map(t => { const r = fence(t.deg) * t.far, [x, y] = pol(r, t.deg); return { ...t, pts: worth(t.id, t.pts), r, x, y }; });
/* The whole ride: through the air, the bounces and the roll, until a board, the wall or the grass stops it. */
const rides = new Map();
/* How the ground slows a ball that's down: what each hop keeps of its speed on a plain roll and in the derbies, and how much a rolling one loses every second, in feet a second. LAWN is a short big league cut, and
   gravel. THICK is the grass at the local fields, a little longer, and it's only for the picture: games, and whether a derby ball gets to something that pays, still go by the first. */
const LAWN = [.8, .74, 9], THICK = [.73, .67, 12];
const sod = () => { const own = cityOf(parkKey())?.own; if (!own) return null; const b = park()[3], c = b * .707, R = own === 3 ? 58 : b * .84, bare = own === 3 || own === 5; return (r, d) => { const [x, y] = pol(r, d); return Math.hypot(x, y - c) < R && (bare || Math.abs(x) + Math.abs(y - c) > c - 6) || r < 10 ? LAWN : THICK; }; };
function ride(h) { const a = ride_(h), g = sod(); if (!g || a.marks.length || a.call !== "in") return a; const b = ride_(h, g); return b.marks.length || b.call !== "in" ? a : b; }
function ride_(h, turf) {
  if (h.late) { const t = trip(h); return { ...t, marks: [], score: 0, text: "After the clock, no points" }; }
  const d = dir(h), key = [h.id, d, early(h), shape(), airF(), derbyKind(), JSON.stringify(derby().pts || 0), turf ? 1 : 0].join("/"); if (rides.has(key)) return rides.get(key);
  const f = flew(h), kind = derbyKind(), out = { pts: [], marks: [], cut: Infinity, call: "in", score: 0, text: "" };
  if (Math.abs(d) > 45) { const t = trip(h); return { ...t, marks: [], score: 0, text: derbyKind() === "homer" ? "Foul ball" : "Foul ball, no points" }; }
  const way = r => { const p = f.path.find(p => Math.hypot(p[0], p[1]) >= r); return p ? brg(p) : f.deg; }, W = wallAt(way(wallAt(f.deg).r)), T = targets().map(t => { const a = (way(t.r) - t.deg) * Math.PI / 180, ramp = t.id === "ramp"; return { ...t, at: t.r / Math.cos(a) - (ramp ? 8 : 0), off: Math.abs(t.r * Math.tan(a)), ramp }; }).filter(t => t.off < t.w / 2 + .12).sort((x, y) => x.at - y.at);
  const put = (r, z) => { const [x, y] = pol(r, r > 0 ? way(r) : d); out.pts.push([x, y, z]); }, pay = (t, i) => { out.marks.push({ i, id: t.id, name: t.name, pts: t.pts }); out.score += t.pts; };
  const P = f.path.map(p => [Math.hypot(p[0], p[1]), p[2]]), dt = .01; let i = 0, r = 0, z = P[0][1], vr = 0, vz = 0, air = true, on = null, n = 0;
  const under = r => turf ? turf(r, way(r)) : LAWN;
  put(0, z);
  while (n++ < 1400) {
    const r0 = r, z0 = z;
    if (air === true) { i++; if (i >= P.length - 1) { const A = P[Math.max(0, P.length - 3)], B = P[Math.max(0, P.length - 2)]; vr = (B[0] - A[0]) / dt; vz = Math.min(-2, (B[1] - A[1]) / dt); r = P[P.length - 1][0]; z = 0; air = "hop"; vz = -vz * .42; vr *= .7; } else { [r, z] = P[i]; vr = (r - r0) / dt; vz = (z - z0) / dt; } }
    else if (on) { r += vr * dt; z = Math.min(on.tall, (r - on.at) / 16 * on.tall); vr -= 10 * dt; if (r >= on.at + 16) { vz = vr * .36; air = "hop"; on = null; } if (vr < 3) { put(r, z); break; } }
    else if (air === "hop") { vz -= 32.174 * dt; r += vr * dt; z += vz * dt; if (z <= 0) { z = 0; if (vz > -5) { air = false; vz = 0; } else { vz *= -.42; vr *= under(r)[1]; } } }
    else { vr -= under(r)[2] * dt; if (vr < 1) break; r += vr * dt; z = 0; }
    let stop = false;
    for (const t of T) {
      /* the ramp takes any ball that meets it: one that rolls up it, one that hops onto it, and one that comes down on it out of the air. Slow ones stop on it, and still get paid. */
      if (t.ramp) { if (t.done || r < t.at || r0 > t.at + 16) continue; const top = Math.max(0, Math.min(1, (r - t.at) / 16)) * t.tall, low = r0 < t.at && z0 + (z - z0) * (t.at - r0) / (r - r0 || 1) < .12; if (z > top + .1 && !low) continue; t.done = true; if (air !== false) vr *= .85; on = t; air = false; if (low) { r = t.at; z = 0; } else z = top; put(r, z); pay(t, out.pts.length - 1); continue; }
      if (t.done || r < t.at || r0 >= t.at) continue; const k = (t.at - r0) / (r - r0 || 1), hz = z0 + (z - z0) * k;
      if (hz >= t.up - .12 && hz <= t.up + t.tall + .12) { t.done = true; put(t.at - .3, Math.max(0, hz)); pay(t, out.pts.length - 1); out.hit = out.pts.length - 1; out.call = "target"; for (let s = dt, y = hz; y > 0; s += dt) { y = hz - 16.1 * s * s; put(t.at - .3 - 7 * s, Math.max(0, y)); } stop = true; break; }
    }
    if (stop) break;
    if (r >= W.r && out.cut === Infinity) {
      if (z > W.h && (air === true || kind === "target")) { const T2 = trip(h), a = out.pts.length; out.cut = a; out.call = "over"; if (air === true) { out.pts.push(...T2.pts.slice(T2.cut)); } else for (let s = 0; s < 60 && z > 0; s++) { vz -= 32.174 * dt; r += vr * dt; z += vz * dt; put(r, Math.max(0, z)); } if (out.pts.length === a) put(r, z); pay({ id: "hr", name: PAYS.hr[0], pts: kind === "homer" ? 1 : kind === "ripken" ? worth("rback", 5) : worth("hr", PAYS.hr[1]) }, a); break; }
      put(W.r - .4, Math.min(z, W.h)); out.hit = out.pts.length - 1; if (kind !== "target") { const how = air === true ? "front" : "roll", n = worth("r" + how, RIPKEN[how][1]); if (kind === "ripken" && n) pay({ id: "wall", name: RIPKEN[how][0], pts: n }, out.hit); if (air === true) out.call = "wall"; } else if (air === true || out.pts.length && z > 3) { if (!out.score || air === true) { pay({ id: "wall", name: PAYS.wall[0], pts: worth("wall", PAYS.wall[1]) }, out.hit); out.call = "wall"; } } for (let s = dt, y = z; y > 0; s += dt) { y = z - 16.1 * s * s; put(W.r - .4 - 9 * s, Math.max(0, y)); } break;
    }
    put(r, z);
  }
  if (out.score && out.call === "in") out.call = "target";
  out.text = kind === "homer" ? (out.score ? "Home run!" : out.call === "wall" ? "Off the wall. So close!" : "Stayed in the park") : kind === "ripken" ? (out.score ? `${out.marks.at(-1).name}, ${plural(out.score, "point", "points")}` : "Short of the fence") : out.score ? out.marks.map(m => m.name).join(" and ") + `, ${out.score} points` : "No target, no points"; out.secs = out.pts.length * dt;
  if (rides.size > 2000) rides.clear(); rides.set(key, out); return out;
}
/* ---------- simulated fielders ----------
   Nine average kids stand where big leaguers do, shrunk with the park, and the ball either finds one or it doesn't. The same hit always gets the same call.
   Speeds are a guess at a 12 year old on a 200 foot field: 4.1 seconds to first, 14 feet a second chasing a ball, throws around 40 mph for the calls, and drawn quicker (ZIP). */
const MEN = [["the pitcher", 0, 0, 0], ["the catcher", 0, -4, 0], ["first", 36, 112, 1], ["second", 13, 152, 1], ["short", -13, 150, 1], ["third", -36, 116, 1], ["left", -27, 297, 2], ["center", 0, 324, 2], ["right", 27, 294, 2]];
/* How long an outfielder takes from glove to throw: at least this, and up to that much more. */
const QUICK = [.9, 1.5];
/* The throw from the outfield on a hit, in seconds, all guesses for a 12 year old: GATHER is how long he's still on the move with the ball (a share of how far he had to run, and the least
   it takes), PLANT to set his feet and let go, RELAY for the cutoff man to catch it, turn and throw, each with how much it varies. OUTARM is how much a long throw loses to its arc.
   DARE is how much later than the throw a kid still thinks he'll beat it to second, by the size of the field. LONG is added twice on 70 foot bases, so a ball in the gap goes for two there about as often as it did before. */
const CLOSE = .3, BEHIND = .12;   /* on his own hit a kid is never thrown out at second: when the throw would beat him by more than CLOSE he stops at first, and any closer than that it gets there BEHIND him, a little more or less */
const GATHER = [.45, .2], PLANT = [.4, .35], RELAY = [.55, .4], OUTARM = .8, DARE = () => ({ 1: .12, 2: .12, 3: -.2, 4: -.2, 5: .12, 6: -.2 })[cityOf(onNow)?.own] ?? .5, LONG = () => DIA() === 70 ? .18 : 0;
const PACE = { run: [5, 9, 14], wait: [.5, .4, .7], reach: [1.8, 2.8, 3], air: [1.5, 2.2, 2.6], throw: 55, grab: [.8, 1.6], bases: [4.1, 7.6, 11.1, 14.8], sure: .1 };
/* How far apart the bases really are, and the seconds it takes to reach each one. Our own field has 70 foot bases: 10 more feet a base, at the same running speed. */
/* A kid from Minors or younger bats in a game the way he plays all spring: 60 foot bases, a mound at 46 and a defense his own age. It goes by the level on the player, for that at bat only,
   and the next Majors kid gets the big diamond back. A runner keeps the base he's on; the bags move, not him. The fence and the ball never change.
   `asLvl` is whose at bat is being worked out, `onScreen` whose is on the screen. */
const YOUNG = ["T-ball", "Farm", "Rookies", "Minors"], young = id => { const k = db.cfg.game && player(id) ? YOUNG.indexOf(lvlOf(player(id))) : -1; return k < 0 ? 0 : k === 3 ? 1 : k === 2 ? 2 : 3; }; let asLvl = null, onScreen = false; const OUTBOX = .55, DASH = [19.2, 17.8, 16.2, 14.6], HUM = 66; const little = () => asLvl ?? onScreen, playAs = (v, f) => { const was = asLvl; asLvl = v; try { return f(); } finally { asLvl = was; } };
const SMALLER = { tall: 4, run: .94, arm: .92, miss: 1.2, sharp: 0, deep: 138, mound: 46 };   /* what a Minors defense means, all our guess: 4 inches shorter, 6% slower, 8% less arm, 1.2 times the bobbles, and the outfield 19 feet closer in. Hit night's own balls, nudged a little, are outs about 42 times in 100 for a Minors kid and 52 for a Majors kid */
const base0 = () => cityOf(onNow)?.base || 60, DIA = () => little() ? Math.min(60, base0()) : base0(), leg_ = () => park()[3] * DIA() / base0(), RUNS = () => { if (kidWay) { const leg = DIA() / DASH[+little()], one = OUTBOX + leg; return [one, one + leg + .05, one + 2 * leg + .1, one + 3 * leg + .15]; } return DIA() === 70 ? [4.7, 8.8, 12.9, 17.2] : DIA() === 50 ? [3.5, 6.5, 9.5, 12.5] : PACE.bases; };
/* How long it really takes. A 12 year old gets down a 70 foot line in about 4.35 seconds from contact on average, and a good 12U group covers 75 feet in 3.93 from a standing start, so ours are at the quick end: 4.2.
   OUTBOX is the swing and the first step, DASH the feet a second after that for Majors, Minors, Rookies, and Farm and T-ball. Everybody at a level runs the same. HUM is a Majors infielder's throw, 45 miles an hour. */
/* The infield is drawn smaller than the 60 foot diamond kids really play on, while the ball keeps its real speed, so infielders cover less of the drawn ground here. */
const menOn = () => !!(db.cfg.men || db.cfg.game) && !derbyOn() && isMini();   /* a game always has them */
/* The same for Rookies, and for Farm and T-ball: shorter, slower, softer arms, and everybody plays closer in. All our guess. */
const YOUNGER = [null, { ...SMALLER, sharp: 4 }, { ...SMALLER, sharp: 9, tall: 9, run: .88, arm: .8, miss: 1.7, deep: 116 }, { ...SMALLER, sharp: 13, tall: 14, run: .8, arm: .66, miss: 2.4, deep: 98 }], ageOf = () => kidWay ? YOUNGER[+little()] || null : little() ? SMALLER : null;
/* Where the infield stands: degrees off center and how many feet behind the line between the bases, on 60 foot bases. That's straight up, about halfway to the next bag. DEPTH pulls the younger ones in.
   TWO is double play depth, a few steps in and toward the bag, only with a runner on first and less than two outs. With a runner on third the corners come in. */
const SPOT = { 2: [35.5, 8], 3: [19.5, 17], 4: [-19.5, 17], 5: [-35.5, 8] }, DEPTH = [1, .85, .6, .45], TWO = [15, 9], IN = 4;
const spotOf = (i, on, outs, roll) => { const b = leg_(), q = b / 60; let [a, back] = SPOT[i]; const mid = i === 3 || i === 4; if (outs < 2 && on?.[0] && mid) { a = Math.sign(a) * TWO[0]; back = TWO[1]; } else if (outs < 2 && on?.[2] && !mid) back -= IN; back *= DEPTH[+little()] ?? 1;
  if (roll) { a += (roll() - .5) * 3.6; back += (roll() - .5) * 6; } const t = Math.abs(a) * Math.PI / 180; return pol(b * Math.SQRT2 / (Math.cos(t) + Math.sin(t)) + Math.max(-2, back) * q, a); };
/* With a runner on first and nobody on second, the first baseman holds him on. That opens a hole on the right side. */
const holds = on => kidsOn() && !!on?.[0] && !on[1], nowOn = () => { const g = gameOn()?.g; return g || !bySides() || !runnersOn() ? basesNow(g) : inning(batSide() ?? sideUp()).b; };
function stand(on = nowOn(), outs = 0, roll = null) { const b = leg_(), k = b / 90, Y = ageOf(), own = cityOf(onNow)?.own, C = cityOf(onNow); return MEN.map(([name, deg, r, kind], i) => { let [x, y] = i ? i === 1 ? [0, -4] : pol(own ? (kind === 2 ? own === 5 ? fence(deg) - 9 : Math.min(Y ? Y.deep : own === 6 && deg > -5 ? (deg < 9 ? 195 : 185) - (Y ? 157 - Y.deep : 0) : own !== 2 ? 157 : 1e3, fence(deg) - 32) : Math.min(r * (own === 1 ? Y ? .58 : .67 : own === 5 ? .47 : .58), fence(deg) - 8)) : Math.min(r * k, fence(deg) - 13), deg) : [0, own ? (Y ? Math.min(Y.mound, C.mound) : C.mound) + 1 : b * .67 + 1]; let [tall, run, arm, miss, wide, look] = kidsOn() ? NINE[i] : [58, 1, 1, 0, 1, -1]; if (Y && kidsOn()) { tall -= Y.tall; run *= Y.run; arm *= Y.arm; miss *= Y.miss; } if (kidWay && kind === 1) [x, y] = spotOf(i, on, outs, roll); else if (kidWay && kind === 2 && roll) { const r = Math.hypot(x, y), d = deg + (roll() - .5) * 8; [x, y] = pol(Math.min(r + (roll() - .5) * 14, fence(d) - 13), d); } if (i === 2 && holds(on)) [x, y] = pol(b - 3, 42); return { name, kind, x, y, tall, run, arm, miss, wide, look }; }); }
/* The nine: how tall in inches, how fast against the average, how strong an arm, how often a ball gets away against the average, how broad, and a look.
   All made up. Heights run from 4 foot 6 to 5 foot 2, the usual span at 11 and 12. */
const NINE = [[60, .95, 1.08, 1, 1.05, 0], [57, .85, 1.05, 1, 1.12, 1], [62, .86, .96, .85, 1.12, 2], [54, 1.08, .9, .95, .9, 3], [59, 1.12, 1.08, .8, .96, 4], [60, .95, 1.1, 1.1, 1.06, 5], [56, .95, .94, 1.35, 1, 6], [58, 1.14, 1.04, .9, .94, 7], [55, .88, .9, 1.4, .98, 8]];
const kidsOn = () => db.cfg.kids !== "off";
/* Girls among the made-up players: off until the switch in Setup is on. Then they can be in the field, and each hitter's own page has the pick of a boy or a girl to bat and run as them. It starts on a boy, and the pick stays on this phone. */
const girlsOn = () => db.cfg.girls === "on", asGirl = p => girlsOn() && !!p?.girl, girlUp = () => girlsOn() && (tonight() ? tonight().some(x => player(x.p)?.girl) : !!player(db.up)?.girl);
const dice = h => { let q = 7; for (const c of String(h.id) + Math.round(h.mph * 10) + Math.round(h.up || 0)) q = (q * 31 + c.charCodeAt(0)) % 2147483647; q = q * 16807 % 2147483647; return () => (q = q * 16807 % 2147483647) / 2147483647; };
/* How often a kid doesn't come up with it. There's no published table for this at 11 and 12, so these are guesses: an easy one gets away about 1 time in 14,
   a 60 mile an hour grounder about 1 in 4, and a long run or a weaker glove makes it likelier. */
const slip = (m, mph, ran, air) => m.kind === 2 && !air ? 0 : Math.min(.5, m.miss * (air ? (m.kind === 2 ? .07 + ran * .0045 : .06 + Math.max(0, mph - 45) * .011) : .06 + Math.max(0, mph - 42) * .0105));
/* Whether a safe ball is one base or two comes down to how far the outfielder had to go for it, the same for every hitter. One hit near him is a single: he's set and throws
   right away. One down the line or splitting two of them is a double: he has to stop, turn around and set his feet. The numbers are our guess, in feet and seconds.
   The two 200 foot fields with 60 foot bases gave doubles too easily, so the throw is a bit quicker there. */
const lean = (q, P) => Math.min(.16, 26 / Math.max(1, Math.hypot(P[0] - q.x0, P[1] - q.y0)));   /* how far the others drift toward the ball, never faster than a kid can run */
const TURN = [36, .1, -1.2, 1.8], turn = (m, P) => m.kind === 2 ? Math.max(TURN[2], Math.min(TURN[3], (Math.hypot(P[0] - m.x, P[1] - m.y) - TURN[0]) * TURN[1])) - (cityOf(onNow)?.own && DIA() === 60 && fence(0) > 195 ? 1.7 : 0) : 0;
const plays = new Map();
const whereMen = (men, t) => (men || stand().map(m => ({ x0: m.x, y0: m.y, x1: m.x, y1: m.y, t0: 0, t1: 1 }))).map(m => { const leg = (x0, y0, q) => { const u = Math.max(0, Math.min(1, (t - q.t0) / Math.max(.01, q.t1 - q.t0))); return { x: x0 + (q.x1 - x0) * u, y: y0 + (q.y1 - y0) * u }; }; return m.b && t > m.b.t0 ? leg(m.x1, m.y1, m.b) : leg(m.x0, m.y0, m); });
const called = (h, f) => { const was = kidWay, was2 = fairWay; kidWay = !oldCall(h); fairWay = !before(h); try { return playAs(h.n != null && young(h.p), f); } finally { kidWay = was; fairWay = was2; } }, play = h => called(h, () => play_(h));
/* How fast a kid moves in the field, in feet a second, and how long before he goes: pitcher and catcher, infield, outfield. The first numbers had a pitcher walking to a ball in front of him. */
const FAST = { run: [12, 13, 15], wait: [.35, .35, .6] };
/* A ball that's gone or foul: nobody can get it, but everybody goes with it. The nearest outfielder runs it down to the fence, the others drift that way, and the infield turns and takes a few steps. For the picture only. */
function after(S, T, roll) {
  const P = T.pts, land = P[Math.min(P.length - 1, Number.isFinite(T.cut) ? T.cut : P.length - 1)], ld = Math.hypot(land[0], land[1]), la = Math.atan2(land[0], land[1]) * 180 / Math.PI, secs = P.length * .01, far = S.map(m => Math.hypot(land[0] - m.x, land[1] - m.y)), near = Math.min(...S.map((m, i) => m.kind === 2 ? far[i] : 1e9));
  return S.map((m, i) => {
    const wait = (m.kind === 2 ? .35 : .5) + roll() * .45, sp = m.run * (m.kind === 2 ? 14 : 8), first = far[i] === near, most = first ? 1e3 : m.kind === 2 ? 26 + roll() * 16 : i === 1 ? 5 : 6 + roll() * 9, stop = first && T.call === "over" ? 1 : first ? 10 : 0;
    const wall = fence(Math.max(-45, Math.min(45, la))) - 5, [tx, ty] = ld > wall && Math.abs(la) <= 45 ? pol(wall, la) : [land[0], land[1]], d = Math.hypot(tx - m.x, ty - m.y) || 1, go = Math.max(0, Math.min(d - stop, most, sp * Math.max(0, secs + 1 - wait)));
    return go < 1.5 ? { x0: m.x, y0: m.y, x1: m.x, y1: m.y, t0: 0, t1: 1 } : { x0: m.x, y0: m.y, x1: m.x + (tx - m.x) / d * go, y1: m.y + (ty - m.y) / d * go, t0: wait, t1: wait + go / sp };
  });
}
/* What a ball does once it's down: a few hops, each one lower, then it rolls until it dies or comes off the fence at `most` feet out. Adds a point for every hundredth of a second. */
function rollOn(pts, call, d, most, turf) {
  const under = r => turf ? turf(r, d) : LAWN;
  const dt = .01, end = pts.length - 1, A = pts[Math.max(0, end - 3)], B = pts[Math.max(0, end - 1)], R = p => Math.hypot(p[0], p[1]);
  let r = R(pts[end]), z = 0, vr = (R(B) - R(A)) / dt / Math.max(1, end - 1 - Math.max(0, end - 3)), vz = Math.max(2, (A[2] - B[2]) / dt / Math.max(1, end - 1 - Math.max(0, end - 3))) * .42, hop = true;
  if (call === "wall") { vr = -9; vz = 0; hop = false; } else vr *= .72;
  for (let n = 0; n < 900 && Math.abs(vr) > .8; n++) { if (hop) { vz -= 32.174 * dt; z += vz * dt; if (z <= 0) { z = 0; if (vz > -5) hop = false; else { vz *= -.42; vr *= under(r)[0]; } } } else vr -= Math.sign(vr) * under(r)[2] * dt; r += vr * dt; if (r > most) { r = most; vr *= -.3; } pts.push([...pol(r, d), z]); }
}
/* With nobody in the field the ball still plays out: `roll` is where it goes after it lands. For the picture only: where it landed, how far it went and when the numbers come up stay as they were. A foul ball only trickles. */
const rolls = new WeakMap(); function rolled(h) {
  const T = trip(h); if (T.call === "over" || T.pts.length < 5) return T; if (rolls.has(T)) return rolls.get(T);
  const pts = T.pts.map(p => [...p]), n = pts.length, d = brg(pts.at(-1)), out = Math.hypot(pts.at(-1)[0], pts.at(-1)[1]); rollOn(pts, T.call, d, T.call === "foul" ? out + 14 : wallAt(d).r - 1, sod());
  const S = { ...T, roll: pts.slice(n) }; rolls.set(T, S); return S;
}
function play_(h) {
  const T = trip(h), on = onAt(h), key = [h.id, dir(h), early(h), shape(), airF(), kidsOn(), on.join(""), outsAt(h), little(), kidWay, fairWay].join("/"); if (plays.has(key)) return plays.get(key);
  const o0 = outsAt(h); let S = kidWay && kidsOn() ? stand(on, o0, dice({ ...h, id: "at" + h.id })) : stand(on); const KID = kidsOn(), { run: RUN_, wait: WAIT } = kidWay ? FAST : PACE, roll = dice(h), still = S.map(m => ({ x0: m.x, y0: m.y, x1: m.x, y1: m.y, t0: 0, t1: 1 })); let out;
  if (T.call === "over" || T.call === "foul") out = { ...T, men: KID ? after(S, T, dice({ ...h, id: "go" + h.id })) : still, base: T.call === "over" ? 4 : 0, ...(T.call === "over" && on.some(Boolean) ? { go: on.map(o => o ? 4 : null) } : {}) };
  else {
    const dt = .01, d = brg(T.pts.at(-1)), W = wallAt(d), b = leg_(), pts = T.pts.map(p => [...p]), down = T.call === "wall" ? T.hit : pts.length - 1, end = pts.length - 1;
    rollOn(pts, T.call, d, W.r - 1);
    /* who gets there first */
    const RUN = m => RUN_[m.kind] * m.run, ARM = m => (kidWay ? HUM : PACE.throw) * m.arm, REACH = (m, air) => (air ? PACE.air : PACE.reach)[m.kind] * m.tall / 58;
    const quick = Math.max(0, h.mph - SHARP[0]) * SHARP[1], past = [], down1 = S.map((m, i) => { const p = KID ? beats(m, i, h) : 0; if (!p) return 0; const beat = roll() < p, by = roll() < (kidWay ? THRU : BYHIM); return beat ? by || i !== 1 && i && m.kind < 2 && (h.up || 0) >= 8 && Math.hypot(pts[down][0], pts[down][1]) - Math.hypot(m.x, m.y) > 8 ? 1 : 2 : 0; });   /* 1: it goes by him, 2: it knocks him down */
    const upTo = m => m.kind === 2 ? 7 : KID ? m.tall * OVER[0] + OVER[1] : 7.5, liner = KID && (h.up || 0) < 22 ? OVER[3] : 0;
    const hot = KID && fairWay ? Math.max(0, Math.min(1, (h.mph + (ageOf()?.sharp || 0) - GAPPY[0]) / GAPPY[1])) : 0, lays = KID && fairWay && dice({ ...h, id: "lay" + h.id })() >= LAYOUT;
    const land = Math.hypot(pts[down][0], pts[down][1]), hang = down * dt; let who = -1, at = pts.length - 1; S.forEach((m, i) => { const m0 = Math.hypot(m.x, m.y) || 1; for (let n = 12; n < at; n++) { const p = pts[n], air = n < down; if (p[2] > (air ? upTo(m) : 7.5)) continue; let gap = Math.hypot(p[0] - m.x, p[1] - m.y); if (KID && m.kind < 2 && i !== 1 && !air && (h.up || 0) >= 8 && Math.hypot(pts[down][0], pts[down][1]) > m0 + 4 && Math.hypot(p[0], p[1]) > m0 + 4) continue;   /* it landed behind him: that one belongs to the outfield */ const t = n * dt, inf = KID && m.kind < 2 && air && i !== 1; if (inf) { if (hang < POPUP && land - m0 > PAST[0]) continue; const back = Math.max(0, (p[0] * m.x + p[1] * m.y) / m0 - m0); if (back > PAST[1]) continue; const over = Math.sqrt(Math.max(0, gap * gap - back * back)); gap = Math.hypot(over, back / OVER[2]); } if (gap <= Math.min(inf && liner && Math.hypot(pts[down][0], pts[down][1]) - m0 > 8 ? OVER[4] : 1e3, REACH(m, air) + RUN(m) * (air && m.kind === 2 ? 1 - GAPPY[2] * hot : 1) * Math.max(0, t - WAIT[m.kind] - (KID && m.kind < 2 ? quick : 0) - (inf ? liner : 0) - (air && m.kind === 2 ? GAPPY[3] * hot : 0)))) { if (lays && air && p[2] < 2.2 && gap > 7 && gap > 8 * (t - WAIT[m.kind])) continue;   /* flat out for one at his shoe tops: most of those drop in */ if (down1[i] === 1) { past.push([n, i]); break; } at = n; who = i; break; } } });
    for (let k = past.length; k--;) if (past[k][0] > at) past.splice(k, 1);
    if (who < 0) { const q = pts[at], [t, i] = S.map((m, i) => [WAIT[m.kind] + Math.max(0, Math.hypot(q[0] - m.x, q[1] - m.y) - REACH(m)) / RUN(m), i]).sort((a, c) => a[0] - c[0])[0]; who = i; while (pts.length * dt < t) pts.push([...q]); at = pts.length - 1; }   /* it stopped before anyone got there */
    const m = S[who], P = pts[at], t = at * dt, first = pol(b, 45), second = [0, b * Math.SQRT2], third = pol(b, -45), far = q => Math.hypot(q[0] - P[0], q[1] - P[1]), men = still.map((q, i) => i === who ? { ...q, x1: P[0], y1: P[1], t0: Math.min(WAIT[m.kind], t * .6), t1: Math.max(.2, t) } : { ...q, x1: q.x0 + (P[0] - q.x0) * lean(q, P), y1: q.y0 + (P[1] - q.y0) * lean(q, P), t0: .5, t1: Math.max(1.4, t) });
    const line = pts.slice(0, at + 1), side = ["left", "left center", "center", "right center", "right"][Math.min(4, Math.max(0, Math.floor((Math.atan2(P[0], P[1]) * 180 / Math.PI + 45) / 18)))], wall = T.call === "wall" && at >= T.hit;
    const ran = Math.hypot(P[0] - m.x, P[1] - m.y), air = at < down, tough = m.kind < 2 && !air ? hardTo(m, h, d, who) : 0, knock = down1[who] === 2, miss = knock || KID && roll() < (m.kind < 2 && !air ? m.miss * (MUFF0 + MUFF * tough) + (who === 0 ? Math.max(0, h.mph - 50) * .03 : 0) : slip(m, h.mph, ran, air));
    if (KID) S = goFor(S, pts, at, who), men.forEach((q, i) => { if (S[i].go) men[i] = tryFirst(S[i]); });
    if (KID) out = kidPlay({ h, on, o0, knock, past: past.length ? S[past.sort((a, c) => a[0] - c[0])[0][1]].name : "", tough, T, S, m, who, men, line, pts, at, t, P, air, miss, roll, b, first, second, third, far, ARM, RUN, side, wall, down, dt });
    else if (at < down) { const top = Math.max(...line.map(p => p[2])), how = m.kind === 2 ? (h.up < 18 ? "Lined out" : "Flew out") : top < 14 ? "Lined out" : "Popped out"; out = { call: "out", base: 0, text: `${how} to ${m.name}`, pts: line }; }
    else {
      const toss = PACE.grab[0] + far(first) * DIA() / b / PACE.throw, bag = who === 2 ? Math.min(far(first) / 11 + .2, toss) : toss;   /* they throw across the real diamond, whatever size it is drawn */
      if (m.kind < 2 && t + bag < RUNS()[0]) { for (let k = 0; k < 45; k++) line.push([P[0], P[1], Math.max(P[2], 2.5 * k / 45)]); const n = Math.max(12, Math.round((bag - .45) / dt)); for (let k = 1; k <= n; k++) { const u = k / n; line.push([P[0] + (first[0] - P[0]) * u, P[1] + (first[1] - P[1]) * u, 2.5 + 14 * u * (1 - u) * Math.min(1, far(first) / 60) + u]); } if (who !== 2) men[2] = { ...men[2], x1: first[0] - 1, y1: first[1] + 1, t0: .4, t1: Math.min(t + bag, 2.6) }; out = { call: "out", base: 0, text: who === 2 ? "Grounded out to first" : `Grounded out to ${m.name}`, pts: line }; }
      else {
        const back = PACE.grab[1] + (T.call === "wall" ? .5 : 0) + (far(second) > 110 ? .5 : 0), late = [0, t + back + turn(m, P) + far(second) / PACE.throw, t + back + .2 + far(third) / PACE.throw, t + back + .4 + far([0, 0]) / PACE.throw]; let base = 1; while (base < 4 && RUNS()[base] + PACE.sure < late[base]) base++;
        out = { call: "hit", base, text: base === 4 ? "Inside the park home run!" : m.kind < 2 && base === 1 ? "Infield single" : `${["", "Single", "Double", "Triple"][base]} ${wall ? "off the wall in" : "to"} ${side}`, pts: line };
      }
    }
    const caught = at < down && !miss;
    /* With two outs everybody runs on contact. Before that, on an out on the ground: whoever is pushed has to go, and a runner on second takes third on a ball to the right side. On a caught ball they stay. */
    if (!out.go && on.some(Boolean)) out.go = on.map((o, i) => !o ? null : !out.base ? o0 === 2 || !caught && (on.slice(0, i).every(Boolean) || i === 1 && !on[2] && (who === 2 || who === 3)) ? i + 2 : i + 1 : Math.min(4, i + 1 + out.base + (out.base === 1 && !out.err && m.kind === 2 && i === 1 ? 1 : 0)));
    out = { cut: Infinity, ...(T.hit < out.pts.length ? { hit: T.hit } : {}), men, at, caught, who, ...out }; out.acts = actsOf(out, S, h); out.show = showOf(out, S, h); out.secs = out.pts.length * dt;
  }
  if (T.call === "over" && KID) { const far = out.men.map((m, i) => S[i].kind === 2 ? Math.hypot(m.x1 - m.x0, m.y1 - m.y0) : 0), i = far.indexOf(Math.max(...far)), secs = T.pts.length * .01; if (far[i] > 14 && secs > 2.4 && dice({ ...h, id: "gone" + h.id })() < .55) out.show = { all: [{ kind: "gone", t0: secs - 1.75, t1: secs + .25, i }], pick: 0 }; }   /* about half the time, a look at the outfielder going back on it as it leaves */
  if (plays.size > 4000) plays.clear(); plays.set(key, out); return out;
}
/* What the kids do with their bodies, for the picture only: who bends for the ball, who throws and when, and an infielder who lays out for one that gets by him. Each is { i: which kid, t, for: seconds, do }.
   Nothing here changes the call. */
function actsOf(o, S, h) {
  const l = [], P = o.pts, at = o.at, pick = P[Math.min(at, P.length - 1)], roll = dice({ ...h, id: "act" + h.id }); if (at < P.length && pick[2] < 2.4) l.push({ i: o.who, t: at * .01 - .3, for: .55, do: "bend" });
  const near = (p, t) => whereMen(o.men, t).map((m, i) => [Math.hypot(m.x - p[0], m.y - p[1]), i]).sort((a, b) => a[0] - b[0])[0];
  for (let j = at + 4; j < P.length - 3; j++) { const v = k => Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); if (v(j) < .1 && v(j + 1) > .16) { const [d, i] = near(P[j], j * .01); if (d < 9) l.push({ i, t: j * .01 - .28, for: .5, do: "throw" }); } }
  if (S[o.who].kind === 2 && h.mph >= 44 && (h.up || 0) < 16) {
    let best = null; S.forEach((m, i) => { if (m.kind === 2 || i === 1) return; let n = 0, d = 1e9; for (let k = 8; k < at; k++) { const w = Math.hypot(P[k][0] - (m.go?.x ?? m.x), P[k][1] - (m.go?.y ?? m.y)); if (w < d) { d = w; n = k; } } if (P[n][2] < 5 && d > 1.2 && d < 9 && (!best || d < best.d)) best = { i, n, d }; });
    if (best && roll() < .75) { const t = best.n * .01 - .26, m = whereMen(o.men, t)[best.i], x = P[best.n][0] - m.x, y = P[best.n][1] - m.y, d = Math.hypot(x, y) || 1; if (t > .25 && d > 1) l.push({ i: best.i, t, for: 1.5, do: "dive", dx: x / d, dy: y / d, far: Math.min(5, Math.max(1.5, d - 1.6)) }); }
  }
  return l;
}
/* Now and then the picture cuts away for a second or two, picked by what the ball did: a kid laying out, the ball skipping past an infielder, an outfielder coming in on it, a catch, a close one at first, a turn at first on the way to second.
   About one hit in CUTS that could have one gets it, and never the same kind twice in a row. { kind, t0, t1, i } */
const CUTS = 3; let lastCut = "";
function showOf(o, S, h) {
  if (o.call === "over" || o.call === "foul") return null; const roll = dice({ ...h, id: "cut" + h.id }), t = o.at * .01, m = S[o.who], l = [], dive = o.acts.find(a => a.do === "dive"), top = Math.max(...o.pts.slice(0, o.at + 1).map(p => p[2]));
  /* a grounder an infielder comes up with: about half the time, a close look at him scooping it and letting it go, and then the play at first if there is one */
  if (m.kind < 2 && o.who !== 1 && !o.caught && t > .9 && o.acts.some(a => a.i === o.who && a.do === "bend") && dice({ ...h, id: "scoop" + h.id })() < .5) { const u = o.ump?.to === 1 || !o.base && !o.nab ? o.ump?.at ?? o.crest ?? o.secs : 0, t1 = t + 1; return { all: [{ kind: "scoop", t0: t - .8, t1, i: o.who, ...(u > t1 + .5 && o.who !== 2 ? { then: { kind: "bang", t0: Math.max(t1, u - 1.15), t1: u + .75, i: 2 } } : {}) }], pick: 0 }; }
  /* a double or a triple: often a look at the hitter making his turn at first, while the ball's still out there */
  const luck = roll(), turn = { kind: "turn", t0: RUNS()[0] - 1, t1: RUNS()[0] + 1.35 }; if (luck * CUTS > 1) return o.base > 1 && luck < .8 ? { all: [turn], pick: 0 } : null; if (o.base > 1) l.push(turn);
  if (dive) l.push({ kind: "dive", t0: dive.t - .35, t1: dive.t + 1.15, i: dive.i });
  if (m.kind === 2 && !o.caught && (h.up || 0) < 14 && t > 1.7) l.push({ kind: "chase", t0: .45, t1: Math.min(t - .2, 2.2) });
  if (m.kind === 2 && !o.caught && t > 2) l.push({ kind: "grass", t0: t - 1.2, t1: t + .7, i: o.who });
  if (o.caught && top > 18 && t > 2) l.push({ kind: "catch", t0: t - 1.3, t1: t + .8, i: o.who });
  if (o.ump && o.ump.to === 1 || m.kind < 2 && !o.base && !o.caught && !o.nab && o.crest - t > 1 && o.who !== 2) l.push({ kind: "bang", t0: (o.ump?.at ?? o.crest ?? o.secs) - 1.15, t1: (o.ump?.at ?? o.crest ?? o.secs) + .75, i: 2 });
  return l.length ? { all: l, pick: roll() } : null;
}
const cutFor = (o, h) => { const l = o?.show?.all.filter(c => c.kind !== lastCut && (c.kind !== "turn" || runnersOn() && (!h || batsUp(h)))) || []; if (!l.length) return null; const c = l[Math.floor(o.show.pick * l.length)]; lastCut = c.kind; return c; };
/* Where the others go. Every bag that can get a throw has a kid on it: first baseman at first, third baseman at third, catcher home, and at second the shortstop or the
   second baseman, whichever isn't out in the grass as the cutoff. The pitcher backs up the throw. `COVER` is how fast they get there, in feet a second. */
const COVER = 13, LEG = () => kidWay ? DIA() / DASH[+little()] + .25 : DIA() === 70 ? 4.1 : 3.6;   /* the seconds a runner already on takes for one base */
/* A runner waits on a ball in the air until it looks like it's coming down, or he'd be doubled off. */
const READ = () => DIA() === 70 ? [.1, .3] : [.6, 1.2], jumpOf = (T, h) => { const [k, most] = READ(); return h.up < 5 ? 0 : Math.min(most, (T.call === "wall" ? T.hit : T.pts.length) * .01 * k); };
const reachBy = (m, x, y) => m.go ? m.go.t + .3 + Math.hypot(x - m.go.x, y - m.go.y) / (COVER * m.run) : .35 + Math.hypot(x - m.x, y - m.y) / (COVER * m.run);
/* An infielder goes after any ball that comes near him, until it's by him. `go` is how far he gets, and when. */
const goFor = (S, pts, at, who) => S.map((m, i) => { if (m.kind > 1 || i === 1 || i === who) return m; let n = 0, d = 1e9; for (let k = 1; k < at; k++) { const r = Math.hypot(pts[k][0] - m.x, pts[k][1] - m.y); if (r < d) { d = r; n = k; } } const t = n * .01; if (d > (i === 2 ? 9 : 18) || n >= at - 2 || t < .3 || pts[n][2] > 14) return m; const u = Math.min(Math.max(0, d - 1.2), 13 * m.run * (t - .15)) / Math.max(.01, d); return { ...m, go: { t, x: m.x + (pts[n][0] - m.x) * u, y: m.y + (pts[n][1] - m.y) * u } }; });
const tryFirst = (m, q) => m.go ? { x0: m.x, y0: m.y, x1: m.go.x, y1: m.go.y, t0: .15, t1: m.go.t, ...(q ? { b: { x1: q.x, y1: q.y, t0: m.go.t + .3, t1: Math.max(m.go.t + .45, reachBy(m, q.x, q.y)) } } : {}) } : null;
const sendTo = (men, S, i, x, y) => { if (i === 2) { men[2] = toBag(S, x, y).man; return; } men[i] = tryFirst(S[i], { x, y }) || { x0: S[i].x, y0: S[i].y, x1: x, y1: y, t0: .35, t1: Math.max(.5, reachBy(S[i], x, y)) }; };
/* Runners on second on a single, and on first on a double, are sent on when they look like making it. How long before the throw they'd get there, in seconds: sent for sure, or as a gamble. */
const SEND = [.3, -.45, .4], LEAD = .9, PLATE = 1.35;   /* the last of SEND is how often the gamble is taken. LEAD is the time a lead and a running start save him, PLATE what it costs a kid to throw home on line and the catcher to make the tag */
/* How hard a grounder is to play, from 0 (right at him, medium speed) to 1 (hit hard, or deep in the hole). Hits, bobbles and bad throws come from this, so a routine one is
   nearly always an out: about 1 in 50 gets away. SHARP is the speed where a ball starts to beat them to the spot, and how much it costs in seconds for each mile an hour. */
const MUFF0 = .02, MUFF = .16, WIDE = .12, SHARP = [52, .0145], hardTo = (m, h, d, who) => { const a = d * Math.PI / 180, side = Math.abs(m.x * Math.cos(a) - m.y * Math.sin(a)); return Math.max(0, Math.min(1, Math.max((h.mph - 54) / 13, (side - 4) / 6, who === 0 ? (h.mph - 48) / 12 : 0))); };
/* A ball hit over 60 is as hard as anybody hits it at this age. A liner or a grounder at an infielder starts to beat him before that, and by the high 60s he hardly ever comes up with
   it, the pitcher least of all, since he's the closest. BEAT: for the pitcher and for the others, the speed where it starts, how many more miles an hour until it nearly always does, and the
   most it ever is. Most of those go right by him into the outfield, and the rest knock him down (BYHIM is the share that goes by). */
/* ROCKET is the same since the kid-sized rules: a hard one finds the grass more often. It starts sooner, and sooner still for the younger levels (sharp), and it goes by him more than it knocks him down. */
const ROCKET = [[52, 11, .92], [52, 11, .86]], THRU = .76, BEAT = [[54, 11, .95], [56, 14, .88]], BYHIM = .62, TANK = 57, beats = (m, who, h) => { if (m.kind > 1 || who === 1 || (h.up || 0) > 18) return 0; if (who === 0 && h.mph >= TANK - .05) return 1;   /* 57 or harder back at the pitcher is never an out: it gets by him, or it knocks him down and everybody is safe */
  const [from, over, most] = (kidWay ? ROCKET : BEAT)[who === 0 ? 0 : 1]; return Math.max(0, Math.min(most, (h.mph - from + (ageOf()?.sharp || 0)) / over)); };
/* A ball in the air over an infielder. He reaches up as high as a kid that tall can with a glove and a little jump (feet for each inch of him, and the jump), he goes back at only a part of the
   speed he goes sideways, and on a liner it takes him longer to get going. One that carries past him he only gets if it's right at him, within a step and a reach. So a ball that clears the infield drops in, and a pop up around him is still an out. */
const OVER = [.107, .2, .35, .4, 5];
/* Infielders stay in the infield. A ball that comes down more than PAST[0] feet behind one is the outfielders' to get to, unless it's a real pop up, in the air POPUP seconds or more, and nobody on the infield ever goes back more than PAST[1] feet for one. */
const PAST = [9, 11], POPUP = 3;
/* A weak grounder somebody gets to is an out, for the most part. When the throw would be a little late, he hurries it and it's a bang-bang out at first. Now and then the runner still beats it. */
/* GAPPY: a ball in the air hit harder than the first number starts to beat the outfielders, and it's as hard as it gets that many miles an hour later. By then they cover that much less ground, and start that many seconds later. LAYOUT is how often a kid comes up with one he has to dive for. */
const GAPPY = [44, 14, .5, .35], LAYOUT = .3;
/* How close to the bag he has to be to step on it himself, and to go to second with it when it's a hard play or there are two outs, in feet on a real diamond. */
const BASEMAN = { 3: "Second base", 4: "Shortstop", 5: "Third base" }, STEPON = 15, FLIP = 34;
const WEAK = 48, EASY = .35, HURRY = .95, BANG = [.92, .85, .68, .5], rush = (late, roll) => { const go = roll() < (BANG[+little()] ?? BANG[0]); return late > -.06 && late < HURRY && go ? late + .06 + roll() * .12 : 0; };
/* How a throw looks. Every call is settled by the numbers above and never by these: a quick kid's throw across the infield is ZIP feet a second (about 53 miles an hour) and LONGZIP from the outfield, he's rid of it in
   SNAP of the time the call allows (never under SNAP[1] or over SNAP[2] seconds), and TOBAG is the first baseman going straight to his bag. When the runner's safe the ball still gets there behind him. */
const ZIP = 78, LONGZIP = 68, SNAP = [.6, .4, .75], TOBAG = 17, snap = g => Math.max(SNAP[1], Math.min(SNAP[2], g * SNAP[0]));
const toBag = (S, x, y) => { const m = S[2], g = m.go, X = g ? g.x : m.x, Y = g ? g.y : m.y, t0 = g ? g.t + .3 : .2, t1 = t0 + Math.max(.2, Math.hypot(x - X, y - Y) / TOBAG); return { by: t1, man: g ? { ...tryFirst(m), b: { x1: x, y1: y, t0, t1 } } : { x0: m.x, y0: m.y, x1: x, y1: y, t0, t1 } }; };
/* What happens once a kid gets to the ball: caught, dropped, fielded clean or kicked away, and then the throw against the runner. */
function kidPlay({ h, on, o0, knock, past, tough, T, S, m, who, men, line, at, t, P, air, miss, roll, b, first, second, third, far, ARM, side, wall, dt }) {
  const inf = m.kind < 2, top = Math.max(...line.map(p => p[2])), run = RUNS(), Q = [P[0], P[1]], hold = secs => { const z = line.at(-1)[2], n = Math.max(6, Math.round(secs / dt)); for (let k = 1; k <= n; k++) line.push([Q[0], Q[1], z + (2.5 - z) * Math.min(1, k / 6)]); };
  const lob = (to, secs, up = 14) => { const n = Math.max(10, Math.round(secs / dt)), A = [Q[0], Q[1]], d = Math.hypot(to[0] - A[0], to[1] - A[1]); for (let k = 1; k <= n; k++) { const u = k / n; line.push([A[0] + (to[0] - A[0]) * u, A[1] + (to[1] - A[1]) * u, 2.5 + up * u * (1 - u) * Math.min(1, d / 60) + u]); } Q[0] = to[0]; Q[1] = to[1]; };
  const back = on.map((o, i) => o ? i + (o0 === 2 ? 2 : 1) : null), any = on.some(Boolean), J = .3 - LEAD + LEG(), from0 = (q, p) => Math.hypot(q[0] - p[0], q[1] - p[1]);   /* J: when a runner with a lead gets to the next base */
  const step0 = ([x, y]) => { const r = Math.hypot(Q[0] - x, Q[1] - y) || 1; return [x + (Q[0] - x) / r * 2, y + (Q[1] - y) / r * 2]; };
  if (air && !miss) {
    const how = `${m.kind === 2 ? (h.up < 18 ? "Lined out" : "Flew out") : top < 14 ? "Lined out" : "Popped out"} to ${m.name}`, o = { call: "out", base: 0, text: how, pts: line, ...(any ? { go: back } : {}) };
    /* a liner at the first baseman holding the runner: he steps on the bag before the runner can dive back */
    if (inf && who === 2 && on[0] && o0 < 2 && top < 14 && t < .8) { if (roll() < .8) { hold(.3); lob([first[0], first[1]], .3, 0); men[2] = { ...men[2], b: { x1: first[0], y1: first[1], t0: t + .1, t1: t + .55 } }; const go = [...back]; go[0] = 0; hold(.8); return { ...o, go, nab: { from: 1, to: 1 }, ump: { at: t + .65, safe: false, to: 1 }, text: "Lined out to first. Double play!" }; } }
    /* a fly deep enough brings the runner in from third after the catch */
    if (m.kind === 2 && on[2] && o0 < 2) { const eta = t + .35 + LEG(), D = from0([0, 0], Q), tb = t + QUICK[0] + roll() * .5 + D / ARM(m) + PLATE * .6; if (tb - eta > .1) { const fly = D / ARM(m), go = [...back]; go[2] = 4; const home0 = step0([0, 0]); sendTo(men, S, 1, home0[0], home0[1]); hold(Math.max(.2, tb - fly - t)); lob(home0, fly, D > 90 ? 20 : 12); hold(.4); return { ...o, go, tag: t, text: `${how}. Runner tags and scores` }; } }
    return o;
  }
  let now = t; const at0 = ["", "first", "second", "third"], spot = m.kind === 2 ? `in ${m.name}` : who < 2 ? `by ${m.name}` : `at ${m.name}`;
  if (miss) {   /* it gets away a few feet, and the same kid has to go and get it */
    const r = Math.hypot(P[0], P[1]) || 1, a = Math.atan2(P[0], P[1]) + (roll() - .5) * 1.6, kick = knock || who === 0 && !air && h.mph >= 54, d = knock ? 12 + roll() * 8 : kick ? 9 + roll() * 6 : 5 + roll() * 5, R = Math.min(r + d, wallAt(Math.atan2(P[0], P[1]) * 180 / Math.PI).r - 3), ux = Math.sin(a), uy = Math.cos(a), k0 = Math.max(1.5, R - r), secs = (knock ? 2.3 : kick ? 1.7 : 1) + roll() * .8, n = Math.round(secs / dt), z0 = P[2];
    for (let k = 1; k <= n; k++) { const u = k / n, go = 1 - (1 - Math.min(1, u * 1.6)) ** 2; line.push([P[0] + ux * k0 * go, P[1] + uy * k0 * go, Math.max(.2, z0 * Math.max(0, 1 - u * 3) + 2.4 * Math.abs(Math.sin(u * 7)) * (1 - Math.min(1, u * 1.6)))]); }
    Q[0] += ux * k0; Q[1] += uy * k0; men[who] = { ...men[who], b: { x1: Q[0], y1: Q[1], t0: t + .35, t1: t + secs } }; now += secs;
  }
  const from = q => Math.hypot(q[0] - Q[0], q[1] - Q[1]);
  if (inf) {   /* across the diamond to first: real throws cover 60 feet between bases, whatever size it is drawn */
    const far_ = DIA() / b, weak = kidWay && !air && h.mph < WEAK - (ageOf()?.sharp || 0), grab = miss ? .7 + roll() * .85 : (weak ? .6 : kidWay ? .7 : .8) + roll() * (weak ? .35 : .4) + tough * (.35 + roll() * .9), hot = miss && (knock || h.mph >= 57 || who === 0);
    /* Where the runners go on a ball on the ground: whoever is pushed has to run. From second he goes on a ball to the right side, from third on one hit to the middle of the infield. */
    const right = who === 2 || who === 3, middle = who === 3 || who === 4 || miss, home = on[2] && (on[0] && on[1] || middle), go = o0 === 2 ? on.map((o, i) => o ? i + 2 : null) : [on[0] ? 2 : null, on[1] ? on[0] || right && (!on[2] || home) ? 3 : 2 : null, on[2] ? home ? 4 : 3 : null];
    /* The lead runner, if there's time: home with the bases full on a ball in front of them, or second. */
    const cover = who === 3 ? 4 : 3, tries = [on[0] && on[1] && on[2] && (who === 0 || who === 2 || who === 5) && [4, [0, 0], 1, 3], on[0] && who !== 2 && who !== 1 && [2, second, cover, 1]].filter(Boolean);
    /* A kid who has it right by a bag somebody is forced at goes and steps on it himself, and with two outs that's the third one. Near second, or near third with runners on first and second. */
    if (fairWay && !miss && !air) for (const [to, B, lead] of [[2, second, 1], [3, third, 2]]) {
      if (!on[0] || to === 3 && !on[1] || !(to === 2 ? who === 3 || who === 4 : who === 5 || who === 4)) continue; const D = from(B) * far_; if (D > STEPON) continue;
      const got = snap(grab) * .7, at2 = now + got + Math.max(.15, (D - 1) / (COVER * m.run)); if (at2 > J - .1) continue; const spot_ = step0(B), nab = { from: lead, to }, ump = { at: at2 + .1, safe: false, to }, name = to === 2 ? "2nd" : "3rd";
      hold(got); lob([(spot_[0] + B[0]) / 2, (spot_[1] + B[1]) / 2], at2 - now - got, 0); men[who] = { ...men[who], b: { x1: Q[0], y1: Q[1], t0: now + got, t1: at2 } }; go[lead - 1] = 0; men[2] = toBag(S, first[0] - 1, first[1] + 1).man;
      const D2 = Math.hypot(Q[0] - first[0], Q[1] - first[1]) * far_, back2 = at2 + .55 + roll() * .5 + D2 / ARM(m);
      if (o0 < 2 && back2 < run[0]) { const f2P = D2 / (ZIP * m.arm), back2P = Math.min(back2, Math.max(at2 + .45 + f2P, toBag(S, first[0] - 1, first[1] + 1).by + .1)); hold(Math.max(.1, back2P - f2P - at2)); lob([first[0], first[1]], f2P, 7); hold(.5); return { pts: line, call: "out", base: 0, crest: back2P, go, nab, ump, own: true, text: `Double play! ${BASEMAN[who]} steps on ${name} and throws` }; }
      hold(Math.max(.8, (o0 === 2 ? at2 + 1 : run[0] + .2) - line.length * dt)); return { pts: line, call: "hit", fc: true, base: 1, go, nab, ump, own: true, crest: at2, text: `${BASEMAN[who]} steps on ${name} for the out` };
    }
    /* up the middle with somebody on first, the short throw is the one to second, however far he had to go for it */
    const flip = fairWay && on[0] && (who === 3 || who === 4) && from(second) * far_ < FLIP;
    if (!miss && (o0 < 2 || flip) && (tough < .8 || flip) && !air) for (const [to, B, bagman, lead] of tries) {
      const fly = Math.max(.25, from(B) * far_ / ARM(m)), at2 = Math.max(now + grab * .92 + fly, reachBy(S[bagman], B[0], B[1]) + .1); if (at2 > J - .12) continue;
      const spot_ = step0(B), flyP = Math.max(.22, from(B) * far_ / (ZIP * m.arm)), at2P = Math.min(at2, Math.max(now + snap(grab * .92) + flyP, reachBy(S[bagman], B[0], B[1]) + .1)); hold(Math.max(.1, at2P - flyP - now)); lob(spot_, flyP, 5); sendTo(men, S, bagman, spot_[0], spot_[1]); go[lead - 1] = 0;
      const back2 = at2 + .75 + roll() * .5 + Math.hypot(B[0] - first[0], B[1] - first[1]) * far_ / ARM(S[bagman]), nab = { from: lead, to }, ump = { at: at2P + .1, safe: false, to }, name = to === 4 ? "home" : "2nd";
      const one = toBag(S, first[0] - 1, first[1] + 1); men[2] = one.man;
      if (o0 < 2 && back2 < run[0]) { const D2 = Math.hypot(B[0] - first[0], B[1] - first[1]) * far_, f2 = D2 / ARM(S[bagman]), f2P = D2 / (ZIP * S[bagman].arm), back2P = Math.min(back2, Math.max(at2P + snap(back2 - f2 - at2) + f2P, one.by + .1)); hold(Math.max(.1, back2P - f2P - at2P)); lob([first[0], first[1]], f2P, 7); hold(.5); return { pts: line, call: "out", base: 0, crest: back2P, go, nab, ump, text: `Double play! ${cap(m.name.replace(/^the /, ""))} starts it` }; }
      hold(Math.max(.8, run[0] + .2 - line.length * dt)); return { pts: line, call: "hit", fc: true, base: 1, go, nab, ump, crest: at2P, text: `Fielder's choice. Out at ${name}` };
    }
    const wide = !miss && who !== 2 && roll() < WIDE * tough, off = [first[0] - 5, first[1] - 3];
    const toss = grab + from(first) * far_ / ARM(m), solo = who === 2 ? from(first) / (kidWay ? 13 : 9) / m.run + (kidWay ? .35 : .5) : Infinity, cov = who === 2 ? Math.max(0, reachBy(S[0], first[0], first[1]) + .1 - now) : 0, bag0 = Math.min(solo, Math.max(toss, cov)) * 1, hurry = (weak || kidWay && !air && tough < EASY) && !miss && !wide ? rush(now + Math.min(solo, Math.max(toss, cov)) - run[0], roll) : 0, slow = knock && who === 0 && h.mph >= TANK - .05 ? Math.max(0, run[0] + .15 + roll() * .5 - now - bag0) : 0, bag = bag0 - hurry + slow, there = now + bag, late = there >= run[0], safe = late || wide, clean = t + Math.min(who === 2 ? Math.hypot(P[0] - first[0], P[1] - first[1]) / 9 / m.run + .5 : Infinity, 1 + Math.hypot(P[0] - first[0], P[1] - first[1]) * far_ / ARM(m)), close = !wide && Math.abs(there - run[0]) < .4, bagAt = Math.max(.15, bag - .35 - slow);
    const own1 = solo <= bag, one = toBag(S, first[0] - 1, first[1] + 1); let flyP = Math.max(.22, from(first) * far_ / (ZIP * m.arm)), at1 = now; const soonest = Math.max(now + snap(grab) + slow + flyP, who === 2 ? cov + now : one.by + .1), thereP = own1 ? there : Math.min(there, late ? Math.max(soonest, run[0] + BEHIND) : close ? Math.max(soonest, run[0] - .34) : soonest);   /* thereP: when the ball gets there in the picture */
    if (there < run[0] + 1.7) { const aim = wide ? off : [first[0], first[1]]; if (own1) { hold(Math.min(.35, bag0 * .6) + slow); lob(aim, bagAt, 0); men[2] = { ...men[2], b: { x1: first[0], y1: first[1], t0: now + .1, t1: there } }; } else {
      /* the ones he can't get in time are the ones he had to go a long way for: he's still running when he gets it, he has to stop and turn, and the throw has less on it. So he never just stands there with it. */
      let spare = late || close ? thereP - flyP - now - .7 : 0; if (spare > .1 && !miss) { const rx = P[0] - m.x, ry = P[1] - m.y, rl = Math.hypot(rx, ry) || 1, c = Math.min(.8, spare), n = Math.round(c / dt), go_ = Math.min(rl, 7) * c, z0 = line.at(-1)[2]; for (let k = 1; k <= n; k++) { const u = k / n, e = 1 - (1 - u) ** 1.7; line.push([P[0] + rx / rl * go_ * e, P[1] + ry / rl * go_ * e, z0 + (2.5 - z0) * Math.min(1, u * 2)]); } Q[0] += rx / rl * go_; Q[1] += ry / rl * go_; men[who] = { ...men[who], b: { x1: Q[0], y1: Q[1], t0: now, t1: now + n * dt } }; at1 += n * dt; spare -= c; flyP = Math.max(.22, from(first) * far_ / (ZIP * m.arm)); }
      if (spare > 0) flyP = Math.min(from(first) * far_ / (54 * m.arm), flyP + spare);
      hold(Math.max(.1, thereP - flyP - at1)); lob(aim, flyP, late ? 11 : 7); if (who === 2) sendTo(men, S, 0, first[0], first[1]); else men[2] = wide ? toBag(S, aim[0] - 1, aim[1] + 1).man : one.man; } }
    else hold(.8);
    const pad = Math.max(0, Math.round((run[0] + .25) / dt) - line.length); if ((safe || close) && pad) hold(pad * dt);
    const o = { pts: line, crest: Math.min(thereP, run[0]), ...(any ? { go } : {}), ...(close && Math.abs(thereP - run[0]) < .4 ? { ump: { at: Math.max(run[0], Math.min(thereP, run[0] + .3)) + .05, safe } } : {}) };
    if (!safe) return { ...o, call: "out", base: 0, text: miss ? `Bobbled ${spot}, but still out at first` : who === 2 && solo <= bag ? "Grounded out to first" : `Grounded out to ${m.name}` };
    if (wide && !late) return { ...o, call: "err", err: true, base: 1, text: `Throw from ${m.name} pulls first off the bag` };
    if (hot) return { ...o, call: "hit", base: 1, slip: at * dt, soft: true, text: who === 0 ? "Off the pitcher's glove! Infield single" : `Too hot for ${m.name}! Infield single` };
    return miss && clean < run[0] ? { ...o, call: "err", err: true, base: 1, text: `${air ? "Dropped" : "Error"} ${spot}, safe at first`, slip: at * dt } : { ...o, call: "hit", base: 1, text: close ? "Beat the throw! Infield single" : "Infield single" };
  }
  /* He's still running when he gets there on a ball in the gap, so he gathers it on the move, then plants and throws right away. He never stands and holds it. */
  const swing = Math.max(0, turn(m, P)) * GATHER[0], gather = miss ? 0 : GATHER[1] + LONG() + swing, set0 = roll(), pause0 = roll();
  if (gather > .05) { const rx = P[0] - m.x, ry = P[1] - m.y, rl = Math.hypot(rx, ry) || 1, sx = second[0] - P[0], sy = second[1] - P[1], sl = Math.hypot(sx, sy) || 1; let ux = rx / rl * Math.min(1, rl / 20) + sx / sl * .45, uy = ry / rl * Math.min(1, rl / 20) + sy / sl * .45; const ul = Math.hypot(ux, uy) || 1, far1 = 9 * gather; let gx = P[0] + ux / ul * far1, gy = P[1] + uy / ul * far1; const gr = Math.hypot(gx, gy), most = wallAt(Math.atan2(gx, gy) * 180 / Math.PI).r - 4; if (gr > most) { gx *= most / gr; gy *= most / gr; }
    const n = Math.max(4, Math.round(gather / dt)), z0 = line.at(-1)[2]; for (let k = 1; k <= n; k++) { const u = k / n, e = 1 - (1 - u) ** 1.6; line.push([P[0] + (gx - P[0]) * e, P[1] + (gy - P[1]) * e, z0 + (3 - z0) * Math.min(1, u * 2)]); } Q[0] = gx; Q[1] = gy; men[who] = { ...men[who], b: { x1: gx, y1: gy, t0: now, t1: now + n * dt } }; now += n * dt; }
  const est2 = now + PLANT[0] + PLANT[1] / 2 + from(second) / (OUTARM * ARM(m)) + (from(second) > 45 ? RELAY[0] + LONG() + RELAY[1] / 2 : 0) + (T.call === "wall" ? .5 : 0);
  const back1 = PACE.grab[1] + (T.call === "wall" ? .5 : 0) + (from(second) > 110 ? .5 : 0), late = [0, miss ? now + back1 + turn(m, P) + from(second) / ARM(m) : est2 + DARE(), now + back1 + .2 + from(third) / ARM(m), now + back1 + .4 + from([0, 0]) / ARM(m)]; let base = 1; while (base < (miss ? 3 : 4) && run[base] + PACE.sure < late[base]) base++;
  /* The batter's base is settled above. Now the throw: most go to the cutoff man and on from there, some go straight through, and always to a bag with a kid on it. */
  const jump = o0 === 2 ? 0 : jumpOf(T, h);   /* with two outs nobody waits to see if it drops */ let nab = null, ump = null, seen = 0, viaCut = false, sent = null;
  if (base < 4) {
    const left = P[0] < 0, mid = left ? 3 : 4, cutter = left ? 4 : 3, BAG = [null, first, second, third, [0, 0]], who4 = [0, 2, mid, 5, 1], set = now + PLANT[0] + set0 * PLANT[1] + (T.call === "wall" ? .5 : 0), relay = roll(), pause = RELAY[0] + LONG() + pause0 * RELAY[1], clean = roll();
    /* Out past halfway from the dirt to the fence he hits the cutoff man. Closer in than that, he throws it straight through to the base. */
    const R0 = Math.hypot(P[0], P[1]), W0 = wallAt(Math.atan2(P[0], P[1]) * 180 / Math.PI).r, dirt = b * 1.55, deep = (R0 - dirt) / Math.max(1, W0 - dirt) > .5;
    const plan = (to, was) => { const B = BAG[to], D = from(B), dc = Math.max(26, Math.min(D * .45, D - 30)), C = [B[0] + (Q[0] - B[0]) * dc / D, B[1] + (Q[1] - B[1]) * dc / D], fast = OUTARM * ARM(m), cut = D > 45 && (fairWay && !was ? deep : relay < (D > 95 ? .95 : .75)) && reachBy(S[cutter], C[0], C[1]) < set + (D - dc) / fast + .2, tc = cut ? Math.max(set + (D - dc) / fast, reachBy(S[cutter], C[0], C[1]) + .1) : 0, own = to === 4 ? 0 : reachBy(S[who4[to]], B[0], B[1]) + .15, tb = Math.max(own, cut ? tc + pause + dc / ARM(S[cutter]) : set + D / fast) + (to === 4 ? PLATE : 0); return { to, B, D, C, cut, tc, tb, dc }; };
    if (base === 2 && !miss && plan(2, true).tb < run[1] - CLOSE) base = 1; const own2 = () => { const p = plan(2); return { ...p, tb: Math.max(p.tb, run[1] + BEHIND + clean * .3) }; };
    const dare = roll(), to_ = on.map((o, i) => { if (!o) return null; const to = Math.min(4, i + 1 + base); if (to !== 3 || miss) return to; const m4 = plan(4).tb - (.3 + jump - LEAD + LEG() * (base + 1)); return m4 > SEND[0] || m4 > SEND[1] && dare < SEND[2] ? 4 : 3; }); sent = to_;
    const tries = [base === 2 && !miss && { from: 0, eta: run[1], ...own2() }, ...on.map((o, i) => o && i + 1 + base < 5 && { from: i + 1, eta: .3 + jump - LEAD + LEG() * (to_[i] - i - 1), ...plan(to_[i]) })].filter(x => x && x.tb - x.eta < .45).sort((a, b) => a.tb - a.eta - b.tb + b.eta), go = tries[0] || (base === 2 && !miss ? own2() : plan(base + 1)), at2 = () => line.length * dt;
    const step = ([x, y]) => { const r = Math.hypot(Q[0] - x, Q[1] - y) || 1; return [x + (Q[0] - x) / r * 2, y + (Q[1] - y) / r * 2]; };
    for (const [i, to] of [[2, 1], [mid, 2], [5, 3]]) sendTo(men, S, i, ...step(BAG[to]));
    sendTo(men, S, 1, ...step([0, 0])); if (go.cut || go.D > 60) sendTo(men, S, cutter, go.C[0], go.C[1]); { const [x, y] = go.B, r = Math.hypot(x - Q[0], y - Q[1]) || 1; sendTo(men, S, 0, x + (x - Q[0]) / r * 18, y + (y - Q[1]) / r * 18); if (go.to === 2 && !S[0].go) men[0] = { ...men[0], x1: S[0].x, y1: S[0].y + 8, t1: 1.6 }; }
    viaCut = go.cut; const thru = tries.length || !go.cut, end = step(go.B), nabbed = !!tries.length && go.tb + .1 < go.eta && clean > .3, fO = LONGZIP * m.arm, fC = ZIP * S[cutter].arm, own_ = go.to === 4 ? 0 : reachBy(S[who4[go.to]], go.B[0], go.B[1]) + .15;
    const tcP = go.cut ? Math.min(go.tc, Math.max(set + (go.D - go.dc) / fO, reachBy(S[cutter], go.C[0], go.C[1]) + .1)) : 0, tb0 = Math.max(own_, go.cut ? tcP + Math.max(.4, pause * .75) + go.dc / fC : set + go.D / fO) + (go.to === 4 ? PLATE : 0), tbP = Math.min(go.tb, tries.length && !nabbed ? Math.max(tb0, go.eta + BEHIND) : tb0);   /* the same as in the infield: only how it looks */
    if (go.cut) { const fly = (go.D - go.dc) / fO; hold(Math.max(.1, tcP - fly - at2())); lob(go.C, fly, 11); if (thru) { const f2 = go.dc / fC; hold(Math.max(.1, tbP - f2 - at2())); lob(end, f2, 7); } else hold(.5); }
    else { const fly = go.D / fO; hold(Math.max(.1, tbP - fly - at2())); lob(end, fly, go.D > 90 ? 20 : 12); }
    if (tries.length) { const out = nabbed; if (out) nab = { from: go.from, to: go.to }; seen = go.eta + .3; if (out || Math.abs(tbP - go.eta) < (go.from === 0 ? .28 : .45)) { ump = { at: Math.max(tbP, go.eta - .2) + .08, safe: !out, to: go.to }; seen = ump.at + .4; } }
  }
  const need = Math.round((Math.max(seen, Math.min(run[base - 1], 8) + .2)) / dt) - line.length; if (need > 0) hold(need * dt);
  const o = { pts: line, base, crest: miss ? now : at * dt, jump, relay: viaCut, ...(sent && on.some(Boolean) ? { go: sent.map((x, i) => nab?.from === i + 1 ? 0 : x) } : {}), ...(nab ? { nab } : {}), ...(ump ? { ump } : {}) }, say = (long, short) => nab ? `${short}. Runner out at ${["", "", "2nd", "3rd", "home"][nab.to]}` : long;   /* short enough to sit beside the buttons on the TV */
  if (miss) return { ...o, call: "err", err: true, slip: at * dt, text: say(`Dropped ${spot}! Safe at ${at0[base]}`, "Error") };
  return { ...o, call: "hit", text: base === 4 ? "Inside the park home run!" : say(`${past ? `Right by ${past}! ` : ""}${["", "Single", "Double", "Triple"][base]} ${wall ? "off the wall in" : "to"} ${side}`, ["", "Single", "Double", "Triple"][base]) };
}
/* A runner takes a lead: this many feet toward the next bag. */
const offBag = B => [1, 2, 3].map(i => { const [x, y] = B[i], [u, v] = B[i + 1], q = 9 / DIA(); return [x + (u - x) * q, y + (v - y) * q]; });
/* Where the runners are through a play: each has a path of [seconds, x, y], and is gone after the last one if they score or are out. One typical pace for everyone. */
const BAGS = () => { const b = leg_(); return [[0, 0], pol(b, 45), [0, b * Math.SQRT2], pol(b, -45), [0, 0]]; };
function runsFor(h) { return h && !demo && drawn(h) ? called(h, () => runsFor_(h)) : []; }
function runsFor_(h) {
  if (!runnersOn() || !h || !drawn(h) || demo || !menOn()) return []; const T = play(h), B = BAGS(), r = (db.rounds || []).find(r => r.g?.was.some(w => w.h === h.id)), on = onAt(h), c = batOf(h), out = [], nth = r ? r.g.was.findLast(w => w.h === h.id).n : 0, w = r ? whoOn(r, nth) : [];
  if (T.call === "foul") return on.map((o, i) => o && { ...w[i], path: [[0, ...offBag(B)[i]], [.6, ...offBag(B)[i]], [1.8, ...B[i + 1]]], c }).filter(Boolean);
  const n = T.base, off = offBag(B);
  on.forEach((o, i) => { if (!o) return; const [x, y] = B[i + 1], path = [[0, ...off[i]]], to = T.nab?.from === i + 1 ? T.nab.to : T.go?.[i] ?? i + 1 + n, far = Math.min(4, to) - i - 1, J = T.jump || 0; if (far > 0) { if (J) path.push([.3 + J, ...off[i]]); for (let k = 1; k <= far; k++) path.push([.3 + J - LEAD + LEG() * k, ...B[i + 1 + k]]); } else path.push([.5, ...off[i]], [1.5, x, y]); if (T.tag && far > 0) { path.length = 1; path.push([1, x, y], [T.tag + .3, x, y], [T.tag + .35 + LEG(), ...B[i + 2]]); } out.push({ ...w[i], path, c, home: T.nab?.from !== i + 1 && far > 0 && to >= 4, gone: T.nab?.from === i + 1 ? T.ump.at + .8 : far > 0 && to >= 4 ? path.at(-1)[0] : Infinity }); });
  const path = [[0, 1.5, .5], [.35, 1.5, .5]]; for (let k = 1; k <= Math.max(1, n); k++) path.push([RUNS()[k - 1], ...B[k]]); if (!n && T.caught) { const [x, y] = B[1], u = Math.min(.72, Math.max(.12, (T.at * .01 - .35) / (RUNS()[0] - .35))), s = .35 + u * (RUNS()[0] - .35); path.length = 2; path.push([s, x * u, y * u], [s + 1.4, x * u + 9, y * u - 7]); } else if (!n) { const [x, y] = B[1]; path.push([RUNS()[0] + .5, x * 1.09, y * 1.09]); }
  out.push({ k: r ? r.id + "/" + nth : h.id, p: h.p, path, c, me: true, home: n === 4, gone: n === 4 ? path.at(-1)[0] : n ? Infinity : Math.max(T.secs + .4, T.ump ? RUNS()[0] + .9 : 0) });
  /* he slides into second, third or home when the ball is on its way there too */
  for (const r of out) { const [s, x, y] = r.path.at(-1), k = B.findIndex((b, i) => i > 1 && Math.hypot(b[0] - x, b[1] - y) < 1); if ((k > 1 || r.home) && !T.tag && T.call !== "over" && (T.ump?.to === (r.home ? 4 : k) || Math.abs(T.secs - s) < 1.2)) r.slide = s - .62; }
  { const me = out.at(-1); if (me.me && n === 1 && T.call !== "over") me.past = T.who > 5 || T.at == null ? "turn" : "through"; }
  return out;
}
/* How a kid really runs the bases, for the picture only: when he gets to each bag comes from the play and never moves. Going on past a bag, he bows out a few steps before it, hits the inside corner in stride and swings wide on the way out.
   A single to the outfield gets a turn toward second and back. A ball on the infield, he runs straight through first, on the foul edge of the bag, so the first baseman has the other side. */
/* how far outside the line: on the orange half of the double base at the local parks, on the edge of the one bag anywhere else */ const SAFE = () => cityOf(onNow)?.own && cityOf(onNow).own !== 4 ? .62 : .92; const lanes = new WeakMap(), laneOf = r => {
  if (lanes.has(r)) return lanes.get(r); const thru = r.me && (r.past === "through" || r.path.length === 4 && r.path[2][1] > 9 && Math.abs(r.path[3][1] - r.path[2][1] * 1.09) < .01), p = thru ? r.path.map((q, i) => i > 1 ? [q[0], q[1] + SAFE(), q[2] - SAFE()] : q) : r.path, legs = [], B = BAGS(), bag = q => B.some((b, i) => i && i < 4 && Math.hypot(b[0] - q[1], b[1] - q[2]) < .5), len = i => p[i + 1] ? Math.hypot(p[i + 1][1] - p[i][1], p[i + 1][2] - p[i][2]) : 0, dir = i => { const n = len(i) || 1; return [(p[i + 1][1] - p[i][1]) / n, (p[i + 1][2] - p[i][2]) / n]; }, far = leg_() * .7;
  const turn = i => { if (i < 1 || !(len(i - 1) > far * .8 && len(i) > far) || !bag(p[i])) return null; const a = dir(i - 1), b = dir(i), n = Math.hypot(a[0] + b[0], a[1] + b[1]); return n > .5 ? [(a[0] + b[0]) / n, (a[1] + b[1]) / n] : null; };
  const curve = (a, c1, c2, b, l) => { for (let k = 1; k <= 14; k++) { const u = k / 14, v = 1 - u; l.push([0, 1].map(i => v * v * v * a[i] + 3 * v * v * u * c1[i] + 3 * v * u * u * c2[i] + u * u * u * b[i])); } }, on = (q, d, n) => [q[0] + d[0] * n, q[1] + d[1] * n];
  const lay = (l, t0, t1) => { let s = 0; const at = [0]; for (let k = 1; k < l.length; k++) at.push(s += Math.hypot(l[k][0] - l[k - 1][0], l[k][1] - l[k - 1][1])); legs.push({ t0, t1, l, at, s }); };
  for (let i = 0; i < p.length - 1; i++) { const A = [p[i][1], p[i][2]], C = [p[i + 1][1], p[i + 1][2]], L = len(i), d = dir(i), out = turn(i), inn = turn(i + 1), M = on(A, d, L / 2), l = [A]; if (out) curve(A, on(A, out, L * .24), on(M, d, -L * .2), M, l); else if (inn) l.push(M); if (inn) curve(M, on(M, d, L * .16), on(C, inn, -L * .27), C, l); else l.push(C); lay(l, p[i][0], p[i + 1][0]); }
  const z = p.at(-1), q = [z[1], z[2]]; if (r.past && p.length > 1) { const d = dir(p.length - 2), k = leg_(); if (r.past === "turn") { const n = [-Math.SQRT1_2, Math.SQRT1_2], T = [0, 1], w = on(on(q, T, k * .1), n, k * .16), l = [q]; curve(q, on(q, T, k * .13), on(w, n, -k * .05), w, l); lay(l, z[0], z[0] + 1.15); lay([w, q], z[0] + 1.5, z[0] + 3.4); } else { const w = on(q, d, k * .2); lay([q, w], z[0], z[0] + .95); lay([w, q], z[0] + 1.4, z[0] + 3.6); } }
  lanes.set(r, legs); return legs;
};
const onLane = (L, t) => { let i = 0; while (i < L.length - 1 && t > L[i + 1].t0) i++; const g = L[i], u = Math.max(0, Math.min(1, (t - g.t0) / Math.max(.01, g.t1 - g.t0))), s = u * g.s; let k = 1; while (k < g.l.length - 1 && g.at[k] < s) k++; const a = g.l[k - 1], b = g.l[k] || a, w = g.l[k] ? (s - g.at[k - 1]) / Math.max(1e-6, g.at[k] - g.at[k - 1]) : 0; return { x: u >= 1 ? b[0] : a[0] + (b[0] - a[0]) * w, y: u >= 1 ? b[1] : a[1] + (b[1] - a[1]) * w, go: t > g.t0 && t <= g.t1 && g.s > 1, dx: b[0] - a[0], dy: b[1] - a[1] }; };
/* next: where he'll be over the next second and a half, so a fielder can be out of his way before he gets there */
const whereRun = (l, t) => { const who = r => r.k ? { k: r.k, p: r.p } : null; return l.filter(r => t < r.gone || r.gone == null || r.gone === Infinity).map(r => { const slid = r.slide && t > r.slide ? { slide: t - r.slide } : null, L = laneOf(r); if (!L.length) return { x: r.path[0][1], y: r.path[0][2], go: false, c: r.c, ...who(r) }; const { x, y, go, dx, dy } = onLane(L, t), next = [.2, .4, .6, .8, 1, 1.25, 1.5].map(d => { const q = onLane(L, t + d); return [q.x, q.y]; }); return go ? { x, y, go, dx, dy, next, c: r.c, ...(r.me && r.path.length > 3 && Math.abs(t - r.path[2][0]) < 1.1 ? { turn: true } : {}), ...slid, ...who(r) } : { x, y, go: false, next, c: r.c, ...slid, ...who(r) }; }); };
/* Between hits: whoever is on base in the turn that's going now. */
const standing = () => { const r = gameOn(), c = batSide(); if (demo || !menOn() || !r && (c == null || !runnersOn())) return []; const B = offBag(BAGS()), side = c == null ? null : inning(c), on = side ? side.b : basesNow(r.g), w = side ? side.w : whoOn(r, r.g.ab.length); return on.map((o, i) => o && { x: B[i][0], y: B[i][1], go: false, c, ...w[i] }).filter(Boolean); };
/* Which side is batting in the picture: Blue or Red, and never nothing while two sides are playing. While a ball is in the air it's the side that hit it. Once three are out it's the
   other side, whether or not Next has been tapped, and a ball hit before that tap belongs to the side coming up. A ball that made an out stays with the side that made it. */
const batOf = h => { const r = (db.rounds || []).findLast(r => r.id === h?.n); return r?.d == null ? null : !r.g?.was.some(w => w.h === h.id) && sideOut(r) ? 1 - r.d : r.d; };
const batSide = () => { if (demo || !bySides()) return null; const r = openRound(); return (hot && batOf(hot)) ?? (r?.d != null ? sideOut(r) ? 1 - r.d : r.d : sideIn(db.up) ?? sideUp()); };
/* The side in the field wears its own color. */
const shirts = () => { const d = batSide(); return d == null ? null : 1 - d; };
const SKIN = ["#e9b98f", "#c98f68", "#8d5a3b", "#f0c8a4", "#d9a37c", "#6f452d", "#f3d2b5", "#a8734e", "#dca986"], KIT = [["#2563eb", "#17305e"], ["#dc2626", "#5f1616"]], PLAIN_KIT = ["#f2ae17", "#17171a"], kitOf = q => KIT[q.c] || KIT[0];   /* with no sides: the other team in the field, gold and black, and ours at bat in blue */
const cast = (men, t, run) => { const side = shirts(), kit = KIT[side] || PLAIN_KIT; return [...whereMen(men, t).map((q, i) => ({ ...q, tall: kidsOn() ? NINE[i][0] : 58, wide: kidsOn() ? NINE[i][4] : 1, shirt: kit[0], hat: kit[1], skin: kidsOn() ? SKIN[i] : "#d9a37c" })), ...run.map(q => ({ ...q, tall: 58, wide: 1, runner: true, shirt: kitOf(q)[0], hat: kitOf(q)[1], skin: "#d9a37c" }))]; };
/* Is this hit an at bat in a game? Only there does somebody stand in the box, swing and run it out. In a bucket or a derby it's the ball and its line, nothing else. */
const batsUp = h => { const r = h && (db.rounds || []).find(r => r.id === h.n); return r ? !!r.g : !!h && !h.n && !h.g && !h.top && !!db.cfg.game; };
let kept = null; const runs = h => { const k = h.id + "/" + takes; if (kept?.k !== k) kept = { k, l: runsFor(h).filter(r => !r.me || batsUp(h)) }; return kept.l; };
/* Hits, at bats and home runs for a set of hits, if the fielders had been out there for all of them. A foul doesn't count. */
const line = hs => { const a = hs.filter(h => drawn(h) && !h.g).map(play).filter(p => p.call !== "foul"); return { ab: a.length, h: a.filter(p => p.base > 0 && !p.err && !p.fc).length, hr: a.filter(p => p.base === 4).length, xb: a.filter(p => !p.err && p.base === 2 || !p.err && p.base === 3).length }; };

/* ---------- what a hit session shows ----------
   The field, only the numbers, or nothing at all. It's for the whole screen, because a TV mirrors the phone, so the Hit screen and the TV view follow the same pick.
   Hits are read, saved and sent to a watch the same way in all three. A game and a derby need the field, so there it always shows. The pick is for everybody, never kept with
   one kid, so the screen can't point at who wanted it. */
const SEE = { field: "Field", num: "Numbers", none: "Nothing" }, seeing = () => mode() === "bucket" && SEE[db.cfg.see] ? db.cfg.see : "field", bare3 = () => !demo && seeing() !== "field", unseen = () => !demo && seeing() === "none";
const flown = h => h && drawn(h) && !bare3() ? show(h) : null;
const seeKeys = () => mode() !== "bucket" ? "" : `<div class="seew"><p><b>Screen shows</b>${seeing() === "field" && isMini() ? `<button type="button" class="txt" data-act="men">${menOn() ? "Fielders on" : "Fielders off"}</button>` : `<span>Every hit is saved</span>`}</p>${seg("see", seeing(), Object.entries(SEE), "What the screen shows")}</div>`;
/* The same pick, small, on the TV view's top bar: one tap as each kid comes up. A narrow or upright screen has no room, so there it stays under Menu. */
const seeBar = () => demo || mode() !== "bucket" ? "" : `<div class="sb" role="group" aria-label="What the screen shows">${Object.entries(SEE).map(([k, n]) => `<button data-see="${k}" aria-pressed="${k === seeing()}">${n}</button>`).join("")}</div>`;
/* One ball for each hit the R10 read, and a word that it did. Never how it was hit. */
const BALL = `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path d="M5 3.2c2.600 3.800 2.600 9.800 0 13.600M15 3.200c-2.600 3.800-2.600 9.800 0 13.600"/></svg>`;
const justNow = () => hot && Date.now() - shownAt < 1500 ? ` style="animation-delay:-${Date.now() - shownAt}ms"` : null;
function readBox(n) { const j = justNow(), most = 40; return `<div class="read" role="status"><b${j ? ` class="new"${j}` : ""}>${n ? "Hit read" : "Swing away"}</b><p aria-hidden="true">${Array.from({ length: Math.min(n, most) }, (_, i) => `<i${j && i === Math.min(n, most) - 1 ? ` class="new"${j}` : ""}>${BALL}</i>`).join("")}</p></div>`; }
/* Upright, the list of kids is long, so the last hit also stands right under End. Sideways it has its own column. */
const lastIn = r => { const hs = hitsIn(r), h = hs.at(-1), j = justNow(); return seeing() === "none" ? `<div class="lastin">${readBox(hs.length)}</div>` : seeing() === "num" ? `<div class="lastin" role="status"><b${j ? ` class="new"${j}` : ""}>${h ? r1(h.mph) : "--"}<small>mph</small></b>${h && h.up != null && real(h) ? `<span>${r0(fly(h).ft)} ft, est.</span>` : ""}</div>` : ""; };
/* The hit the way the screen shows it: a derby swing rides on to the targets, fielders chase it when they're on, any other hit just flies. */
const show = h => h.g ? ride(h) : h !== demo && menOn() ? play(h) : rolled(h);
/* The All Star derby's clock belongs to the round. c: { on: running since, used: ms before that, outs: timeouts left, secs, end: when it ran out }.
   A ball hit just before the end is read a moment later, so it still counts for a couple of seconds. */
const LAST = 2000, ripkenOn = () => derbyOn() && derbyKind() === "ripken", clocked = () => { const r = openRound(); return r?.c && ripkenOn() ? r : null; };
const clockLeft = (r, now = Date.now()) => r.c.end ? 0 : Math.max(0, r.c.secs * 1000 - r.c.used - (r.c.on ? now - r.c.on : 0)), mmss = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const inTime = (r, t) => !r?.c || (r.c.end ? t <= r.c.end + LAST : !r.c.on || r.c.secs * 1000 - r.c.used - (t - r.c.on) > -LAST);
let clockT = 0;
/* Only the numbers change, so a hit that's flying is never disturbed. */
function runClock() {
  const r = clocked(); if (!r || r.c.end || !r.c.on) { clearInterval(clockT); clockT = 0; return; }
  const go = () => { const r = clocked(); if (!r || r.c.end || !r.c.on) { clearInterval(clockT); clockT = 0; return; } const ms = clockLeft(r); if (ms <= 0) { r.c.end = r.c.on + r.c.secs * 1000 - r.c.used; r.c.used = r.c.secs * 1000; r.c.on = 0; save(); horn(); clockFace(); if (!(tvOn && hot && anim)) draw(); return; } clockFace(); };
  if (!clockT) clockT = setInterval(go, 200); go();
}
const clockSays = r => r.c.end ? "Time!" : mmss(clockLeft(r)), clockLook = r => r.c.end ? "end" : !r.c.on ? "stop" : clockLeft(r) <= 10500 ? "low" : "";
function clockFace() { const r = clocked(); if (r) for (const e of document.querySelectorAll("[data-clk]")) { const t = clockSays(r), k = clockLook(r); if (e.firstChild.textContent !== t) e.firstChild.textContent = t; if (e.dataset.clk !== k) e.dataset.clk = k; } }
const clockBox = r => `<b>${clockSays(r)}</b><small>${r.c.end ? `${plural(turnOf(r.p).score, "point", "points")}` : r.c.on ? "on the clock" : "timeout"}</small>`;
const clockKeys = r => r.c.end ? "" : r.c.on ? r.c.outs > 0 ? `<button data-act="timeout">Timeout</button>` : "" : `<button class="go" data-act="timein">Go</button>`;
/* A short buzzer when time runs out, if sound is on. */
function horn() { if (!soundOn() || !tvOn || !SND.ac || !SND.out) return; try { const n = SND.ac.currentTime, v = SND.ac.createGain(); v.gain.setValueAtTime(0, n); v.gain.linearRampToValueAtTime(.35, n + .02); v.gain.setValueAtTime(.35, n + .75); v.gain.linearRampToValueAtTime(0, n + .9); v.connect(SND.out); for (const f of [233, 277, 349]) { const o = SND.ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.connect(v); o.start(n); o.stop(n + .95); } } catch (e) {} }
/* Swings belong to a turn. A turn ends after its number of swings, and the next swing starts a new one. */
const swingsOf = (p, k) => db.hits.filter(h => h.g && h.g === derby().id && h.p === p && (k == null || h.k === k));
function turnOf(p) { const a = swingsOf(p), r = clocked(); if (r && r.p === p) { const b = a.filter(h => h.k === r.k); return { k: r.k, n: b.length, score: b.reduce((s, h) => s + (h.pts || 0), 0), done: !!r.c.end }; } if (!a.length) return { k: 1, n: 0, score: 0, done: false }; const k = Math.max(...a.map(h => h.k)), b = a.filter(h => h.k === k); return { k, n: b.length, score: b.reduce((s, h) => s + (h.pts || 0), 0), done: SWINGS() > 0 && b.length >= SWINGS() }; }
function bestTurn(p) { const s = {}; for (const h of swingsOf(p)) s[h.k] = (s[h.k] || 0) + (h.pts || 0); const v = Object.values(s); return v.length ? Math.max(...v) : null; }
function enter(h) { delete h.g; delete h.k; delete h.pts; const t = turnOf(h.p); const r = ripkenOn() ? (db.rounds || []).find(r => r.id === h.n) : null; h.g = derby().id; h.k = r?.k ?? (t.done ? t.k + 1 : t.k); delete h.late; if (r && !inTime(r, h.t)) h.late = 1; h.pts = drawn(h) ? ride(h).score : 0; }
const ranks = () => db.players.map(p => ({ p, top: bestTurn(p.id) })).filter(x => x.top != null).sort((a, b) => b.top - a.top);
function pen(cv) { const w = cv.clientWidth, h = cv.clientHeight, q = Math.min(3, devicePixelRatio || 1); if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); } const c = cv.getContext("2d"); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); return [c, w, h]; }
function chart(cv, hits, hot, tint) {
  const [c, w, h] = pen(cv); if (!w || !h) return;
  const real = d => realAt(d).r, mini = isMini(), F = mini ? 200 * sizeNow : Math.max(fence(0), fence(45)), far = Math.max(F * 1.1, Math.min(F * 1.4, 1.08 * Math.max(0, ...hits.filter(drawn).map(x => fly(x).ft)))), k = Math.min((h - 26) / far, (w - 16) / (2 * pol(real(-45), 45)[0] * 1.06)), P = ([x, y]) => [w / 2 + x * k, h - 14 - y * k];
  const line = (pts, close) => { c.beginPath(); pts.forEach((p, i) => { const q = P(p); i ? c.lineTo(...q) : c.moveTo(...q); }); if (close) c.closePath(); };
  const arc = []; for (let d = -45; d <= 45; d += mini ? .6 : 3) arc.push(pol(real(d), d));
  line([[0, 0], ...arc], true); c.fillStyle = "#2f7d4f"; c.fill();
  c.save(); c.clip(); for (let r = 0; r < far; r += 50) if (r / 50 % 2) { c.beginPath(); c.arc(...P([0, 0]), (r + 50) * k, 0, 7); c.arc(...P([0, 0]), r * k, 0, 7, true); c.fillStyle = "#ffffff0f"; c.fill(); }
  const b = park()[3]; c.beginPath(); c.arc(...P([0, b * .7]), b * 1.02 * k, 0, 7); c.fillStyle = "#b9814f"; c.fill();
  line([[0, b * .12], pol(b * .92, 41), [0, b * 1.3], pol(b * .92, -41)], true); c.fillStyle = "#2f7d4f"; c.fill(); c.restore();
  c.strokeStyle = "#f1f5f9"; c.lineWidth = 2; line([pol(real(-45), -45), [0, 0], pol(real(45), 45)]); c.stroke();
  c.strokeStyle = "#fbbf24"; c.lineWidth = 4; line(arc); c.stroke();
  if (onNow === "mini") { c.strokeStyle = "#0f4a30"; c.lineWidth = 9; line([pol(real(-45), -45), pol(real(-8.04), -8.04)]); c.stroke(); c.strokeStyle = "#fbbf24"; c.lineWidth = 2; c.stroke(); }
  c.fillStyle = "#fff"; for (const p of [[0, 0], pol(b, 45), [0, b * 1.414], pol(b, -45)]) { const [x, y] = P(p); c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-3.5, -3.5, 7, 7); c.restore(); }
  c.font = "600 13px 'DM Sans',sans-serif"; c.textAlign = "center"; c.fillStyle = "#f1f5f9"; for (const [d, x, y] of mini ? [[-45, -8, -14], [MINIWALL.reduce((a, b) => b.r > a.r ? b : a).d, 0, -9], [45, 27, -4]] : [[0, 0, -7]]) { const p = P(pol(real(d), d)); c.fillText(Math.round(real(d)) + " ft", p[0] + x, p[1] + y); }
  if (closer()) { const l = []; for (let d = -45; d <= 45; d += 1) if (closer() < real(d) - 2) l.push(pol(closer(), d)); if (l.length > 1) { c.strokeStyle = "#ff8a3d"; c.lineWidth = 3; line(l); c.stroke(); } }
  const lim = far * 1.15;
  for (const x of hits.filter(drawn)) {
    const f = flew(x), me = hot && x.id === hot.id, got_ = me && !demo && db.cfg.game && menOn() ? play(x) : null, r = got_?.caught ? Math.hypot(got_.pts[got_.at][0], got_.pts[got_.at][1]) : Math.min(trip(x).call === "wall" ? fence(f.deg) : f.ft, lim), d = Math.max(-80, Math.min(80, got_?.caught ? brg(got_.pts[got_.at]) : f.deg));
    const [X, Y] = P(pol(r, d)); const cx = Math.max(8, Math.min(w - 8, X)), cy = Math.max(8, Math.min(h - 8, Y));
    if (me) { c.strokeStyle = "#ff5a47"; c.lineWidth = 3; c.beginPath(); c.moveTo(...P([0, 0])); c.lineTo(cx, cy); c.stroke(); }
    c.beginPath(); c.arc(cx, cy, me ? 9 : 5.5, 0, 7); c.fillStyle = me ? "#ff5a47" : tint ? tint(x) : "#fbbf24"; c.fill(); c.lineWidth = 1.5; c.strokeStyle = "#0a1628"; c.stroke();
  }
}
let anim = 0;
function park3d(cv, hits, hot, frac) {
  if (isMini()) return mini3d(cv, hits, hot, frac);
  const [c, w, h] = pen(cv); if (!w || !h) return;
  const far = fence(0), E = [0, -far * .34, far * .2], look = [0, far * .5, far * .03];
  const f = [look[0] - E[0], look[1] - E[1], look[2] - E[2]], n = Math.hypot(...f), fw = f.map(v => v / n), upv = [0, -fw[2], fw[1]], { mid, size } = room(cv, w, h), zoom = size * .95;
  const P = ([x, y, z = 0]) => { const d = [x - E[0], y - E[1], z - E[2]], q = d[1] * fw[1] + d[2] * fw[2], s = zoom / Math.max(1, q); return [w / 2 + d[0] * s, mid - h * .02 - (d[1] * upv[1] + d[2] * upv[2]) * s, s]; };
  const line = (pts, close) => { c.beginPath(); pts.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); if (close) c.closePath(); };
  const sky = c.createLinearGradient(0, 0, 0, mid); sky.addColorStop(0, "#081c2c"); sky.addColorStop(1, "#23566a"); c.fillStyle = sky; c.fillRect(0, 0, w, h);
  const hz = P([0, far * 6, 0])[1]; c.fillStyle = "#1b5236"; c.fillRect(0, hz, w, h - hz);
  const arc = [], wall = []; for (let d = -45; d <= 45; d += 3) { const p = pol(fence(d), d); arc.push(p); wall.push([p[0], p[1], far * .03]); }
  line([[0, 0], ...arc], true); c.fillStyle = "#2f7d4f"; c.fill();
  const b = park()[3], ring = (cx, cy, r) => { const o = []; for (let a = 0; a < 6.3; a += .2) o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); return o; };
  c.save(); line([[0, -b * .3], pol(b * 2.4, -52), pol(b * 2.4, 52)], true); c.clip(); line(ring(0, b * .7, b * 1.02), true); c.fillStyle = "#b9814f"; c.fill(); c.restore();
  line([[0, b * .14], pol(b * .92, 41), [0, b * 1.3], pol(b * .92, -41)], true); c.fillStyle = "#2f7d4f"; c.fill(); line(ring(0, b * .72, b * .09), true); c.fillStyle = "#b9814f"; c.fill();
  c.strokeStyle = "#f1f5f9"; c.lineWidth = 2; line([pol(fence(45), -45), [0, 0], pol(fence(45), 45)]); c.stroke();
  line([...arc, ...wall.slice().reverse()], true); c.fillStyle = "#0f3a5c"; c.fill(); c.strokeStyle = "#fbbf24"; c.lineWidth = 3; line(wall); c.stroke();
  c.fillStyle = "#fff"; for (const p of [[0, 0], pol(b, 45), [0, b * 1.414], pol(b, -45)]) { const [x, y, s] = P(p); c.beginPath(); c.ellipse(x, y, Math.max(3, 1.6 * s), Math.max(1.5, .7 * s), 0, 0, 7); c.fill(); }
  for (const x of hits.filter(x => drawn(x) && !(hot && hot.id === x.id))) { const q = P(trip(x).pts.at(-1)); if (q[0] > 0 && q[0] < w && q[1] < h) { c.beginPath(); c.ellipse(q[0], q[1], 5, 3, 0, 0, 7); c.fillStyle = "#fbbf24cc"; c.fill(); } }
  if (hot && drawn(hot)) {
    const all = trip(hot).pts, pts = all.slice(0, Math.max(2, Math.ceil(all.length * frac)));
    c.strokeStyle = "#0008"; c.lineWidth = 3; line(pts.map(p => [p[0], p[1], 0])); c.stroke();
    c.strokeStyle = "#ff5a47"; c.lineWidth = 5; c.lineJoin = c.lineCap = "round"; line(pts); c.stroke();
    const q = P(pts.at(-1)); c.beginPath(); c.arc(q[0], q[1], 7, 0, 7); c.fillStyle = "#fff"; c.fill();
  }
}
/* The mini park in 3D. The park itself is drawn once and kept as two pictures, so a flying ball only costs two copies and a line.
   Ball past the wall goes between them, so it drops out of sight behind the wall like it should. No signs, names or logos. */
let set = null;
const newLayer = (w, h) => { if (typeof OffscreenCanvas === "function") return new OffscreenCanvas(w, h); const o = document.createElement("canvas"); o.width = w; o.height = h; return o; };
const canLayer = (() => { try { const o = newLayer(2, 2), c = newLayer(2, 2).getContext("2d"); return !!o.getContext("2d") && (c.drawImage(o, 0, 0), true); } catch (e) { return false; } })();
/* On the big screen the park fills everything behind the numbers. This says how much room they leave it. */
function room(cv, w, h) {
  if (cv.id !== "tvfield") return { mid: h * .5, size: Math.min(h * 1.2, w * .84) };
  if (w > h) return { mid: h * .53, size: Math.min(h * 1.16, w * .52) };
  const box = cv.getBoundingClientRect(), a = $("#tv .me")?.getBoundingClientRect(), b = $("#tv .foot")?.getBoundingClientRect(), top = a && a.height ? a.bottom - box.top : h * .28, end = b && b.height ? b.top - box.top : h * .74, tall = Math.max(120, end - top);
  const size = Math.max(w * .55, Math.min(w * .84, tall / .72)); return { mid: top + tall / 2 - size * .02, size };
}
function mini3d(cv, hits, hot, frac) {
  const [c, w, h] = pen(cv), boston = parkKey() === "mini", city = cityOf(onNow); if (!w || !h) return;
  const E = [0, -66, 34], look = [0, 100, 9], f = look.map((v, i) => v - E[i]), n = Math.hypot(...f), fw = f.map(v => v / n), up = [0, -fw[2], fw[1]], { mid, size: zoom } = room(cv, w, h);
  const P0 = ([x, y, z = 0]) => { const a = y - E[1], b = z - E[2], s = zoom / Math.max(2, a * fw[1] + b * fw[2]); return [w / 2 + (x - E[0]) * s, mid - (a * up[1] + b * up[2]) * s, s]; };
  const P = sizeNow === 1 ? P0 : p => P0(p.map(big));   /* a park played smaller fills the picture just the same */
  const trace = (g, pts, close) => { g.beginPath(); pts.forEach((p, i) => { const q = P(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); if (close) g.closePath(); };
  const paint = (g, pts, color) => { trace(g, pts, true); g.fillStyle = color; g.fill(); };
  const stroke = (g, pts, color, wide) => { trace(g, pts); g.strokeStyle = color; g.lineWidth = wide; g.stroke(); };

  function back(g) {
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const hz = P0([0, 4000, 0])[1], sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, "#0a1a33"); sky.addColorStop(.65, "#2b4f74"); sky.addColorStop(1, "#c98a5e"); g.fillStyle = sky; g.fillRect(0, 0, w, hz + 1);
    g.fillStyle = "#121b2b"; g.fillRect(0, hz, w, h - hz); const gy = P0([0, 96, 0])[1]; g.fillStyle = "#1c5236"; g.fillRect(0, gy, w, h - gy);
    if (city?.own) { for (let i = 0; i < 260; i++) { const x = -330 + rnd() * 660, far = 330 - i * .45, a = P0([x, far, 0]), b = P0([x, far, 26 + rnd() * 22]), pine = i % 6 === 0; if (x > 40 && x < 210 && far < 300) continue; g.fillStyle = pine ? "#23412a" : ["#6b5f55", "#7b6e62", "#5c5249"][i % 3]; g.beginPath(); if (pine) { g.moveTo(b[0], b[1]); g.lineTo(a[0] + 7 * a[2], a[1]); g.lineTo(a[0] - 7 * a[2], a[1]); } else g.ellipse(a[0], (a[1] + b[1]) / 2, 7 * a[2], (a[1] - b[1]) / 2, 0, 0, 7); g.fill(); } }
    else for (let x = -420; x < 420;) { const wide = 24 + rnd() * 34, tall = 26 + rnd() * 30, a = P0([x, 380, 0]), b = P0([x + wide, 380, tall]); g.fillStyle = "#1a2436"; g.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]); g.fillStyle = "#ffd98a66"; for (let i = 0; i < 9; i++) g.fillRect(a[0] + rnd() * (b[0] - a[0] - 2), b[1] + 3 + rnd() * (a[1] - b[1]) * .6, 1.6, 1.6); x += wide + 3; }
    for (const [x, y] of city?.own ? [] : [[-150, 215], [-58, 262], [70, 268], [158, 205]]) { const a = P0([x, y, 0]), b = P0([x, y, 74]), s = b[2]; g.strokeStyle = "#27394a"; g.lineWidth = Math.max(1.5, 1.2 * s); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
      const glow = g.createRadialGradient(b[0], b[1], 0, b[0], b[1], 22 * s); glow.addColorStop(0, "#fff6d8aa"); glow.addColorStop(1, "#fff6d800"); g.fillStyle = glow; g.fillRect(b[0] - 22 * s, b[1] - 22 * s, 44 * s, 44 * s); g.fillStyle = "#fffbe8"; for (let r = 0; r < 3; r++) for (let k = -3; k <= 3; k++) { g.beginPath(); g.arc(b[0] + k * 1.9 * s, b[1] + (r - 1) * 1.9 * s, .72 * s, 0, 7); g.fill(); } }
    /* seats behind the outfield wall */
    const out = (a, b, d0, d1, z0, z1, seat, rows) => {
      const at = (deg, r, d, z) => [...pol(r + d, deg), z], steps = Math.max(1, Math.round((b.d - a.d) / 4));
      paint(g, [at(a.d, a.r, d0, 0), at(b.d, b.r, d0, 0), at(b.d, b.r, d0, z0), at(a.d, a.r, d0, z0)], "#143d29");
      paint(g, [at(a.d, a.r, d0, z0), at(b.d, b.r, d0, z0), at(b.d, b.r, d1, z1), at(a.d, a.r, d1, z1)], seat);
      const m = (t, u) => { const A = at(a.d, a.r, d0 + (d1 - d0) * u, z0 + (z1 - z0) * u), B = at(b.d, b.r, d0 + (d1 - d0) * u, z0 + (z1 - z0) * u); return A.map((v, i) => v + (B[i] - v) * t); };
      for (let r = 1; r < rows; r++) stroke(g, [m(0, r / rows), m(1, r / rows)], "#00000030", 1);
      const crowd = ["#e8dcc8", "#c8453a", "#f3f3f3", "#35557f", "#d9a679", "#8c2f2a"], many = Math.round((b.d - a.d) * rows * 1.5);
      for (let k = 0; k < many; k++) { const q = P(m(rnd(), (Math.floor(rnd() * rows) + .45) / rows)); g.fillStyle = crowd[k % 6]; g.globalAlpha = .75; g.fillRect(q[0], q[1], Math.max(1, .75 * q[2]), Math.max(1, .9 * q[2])); } g.globalAlpha = 1;
      for (let k = 0; k <= steps; k++) stroke(g, [m(k / steps, 0), m(k / steps, 1)], "#cfd6cf66", 1.2);
    };
    MINIWALL.slice(0, -1).forEach((a, i) => { const s = seatsAt(i); if (!s) return; if (city) return out(a, MINIWALL[i + 1], ...s, city.s, 12); out(a, MINIWALL[i + 1], ...s, i === 0 ? "#1c5a3c" : i < 4 ? "#1f5f40" : "#7a2c2a", i === 0 ? 3 : 14); });
    /* low fence down both lines */
    for (const side of [-1, 1]) { const R = (side < 0 ? MINIWALL[0] : MINIWALL.at(-1)).r, on = (t, d, z) => { const [x, y] = pol(R * t, 45 * side), k = Math.SQRT1_2; return [x + side * k * d, y - k * d, z]; }; paint(g, [on(1, 9, 0), on(-.12, 17, 0), on(-.12, 17, 2), on(1, 9, 2)], "#143d29"); stroke(g, [on(1, 9, 2), on(-.12, 17, 2)], "#fbbf24", 1.5); }
  }
  const own_ = d => realAt(d).r;
  function front(g) {
    const arc = [], inner = []; for (let d = -45; d <= 45; d += .6) { const r = own_(d); arc.push(pol(r, d)); inner.push(pol(r - 7, d)); }
    paint(g, [[0, -9], pol(own_(-45), -45).map((v, i) => v + (i ? -5 : -5)), pol(own_(-45), -45), ...arc, pol(own_(45), 45).map((v, i) => v + (i ? -5 : 5))], "#a8744a");
    paint(g, [[0, 0], ...inner], "#2f8049");
    g.save(); trace(g, [[0, 0], ...inner], true); g.clip(); for (let d = -45; d < 45; d += 15) paint(g, [[0, 0], pol(230, d), pol(230, d + 7.5)], "#ffffff0d"); for (let r = 60; r < 220; r += 30) { const o = [], q = []; for (let d = -45; d <= 45; d += 3) { o.push(pol(r, d)); q.unshift(pol(r + 15, d)); } paint(g, [...o, ...q], "#0000000f"); } g.restore();
    const b = park()[3], ring = (cy, r) => { const o = []; for (let a = 0; a < 6.3; a += .15) o.push([Math.cos(a) * r, cy + Math.sin(a) * r]); return o; };
    g.save(); trace(g, [[0, -9], pol(b * 2.6, -48), pol(b * 2.6, 48)], true); g.clip(); paint(g, ring(b * .67, b * 1.055), "#b27a4c"); g.restore();
    paint(g, [[0, b * .16], pol(b * .92, 41), [0, b * 1.3], pol(b * .92, -41)], "#2f8049"); paint(g, ring(0, b * .14), "#b27a4c"); paint(g, ring(b * .67, b * .1), "#b27a4c");
    stroke(g, [pol(own_(-45), -45), [0, 0], pol(own_(45), 45)], "#f1f5f9", 2);
    for (const p of [[0, 0], pol(b, 45), [0, b * 1.414], pol(b, -45)]) { const [x, y, s] = P(p); g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x, y, Math.max(2.5, 1.2 * s), Math.max(1.3, .5 * s), 0, 0, 7); g.fill(); }
    /* walls */
    const tint = ["#2d6e4c", "#1d5239", "#174630", "#235e41"], face = (a, b, lo, hi, u0, u1) => { const [ax, ay] = pol(a.r, a.d), [bx, by] = pol(b.r, b.d), at = (u, v) => [ax + (bx - ax) * u, ay + (by - ay) * u, (a.h1 + (b.h0 - a.h1) * u) * v]; return [at(u0, lo), at(u1, lo), at(u1, hi), at(u0, hi)]; };
    MINIWALL.slice(0, -1).forEach((a, i) => { const e = MINIWALL[i + 1]; paint(g, face(a, e, 0, 1, 0, 1), city ? city.w : tint[Math.min(i, 3)]); const [x, y] = pol(a.r, a.d), [u, v] = pol(e.r, e.d); if (i !== 0 || city) stroke(g, [[x, y, a.h1], [u, v, e.h0]], "#fbbf24", 2); });
    const [a, e] = MINIWALL, px = Math.max(1, w / 700);
    if (boston) {
    for (let k = 1; k < 24; k++) { const q = face(a, e, 0, 1, k / 24, k / 24); stroke(g, [q[0], q[3]], "#0c2f1f66", px); } for (const v of [.33, .66]) { const q = face(a, e, v, v, 0, 1); stroke(g, [q[0], q[1]], "#0c2f1f66", px); }
    paint(g, face(a, e, .04, .4, .2, .74), "#133c29"); for (let r = 0; r < 2; r++) for (let k = 0; k < 13; k++) paint(g, face(a, e, .09 + r * .15, .19 + r * .15, .225 + k * .039, .25 + k * .039), k % 4 === 3 ? "#e9e4cf" : "#0a2418");
    for (const [k, col] of [[.12, "#ff5a47"], [.135, "#ff5a47"], [.15, "#93c5fd"]]) { const q = P(face(a, e, .25, .25, k, k)[0]); g.fillStyle = col; g.beginPath(); g.arc(q[0], q[1], Math.max(1.3, .5 * q[2]), 0, 7); g.fill(); }
    { const q = face(a, e, .4, 1.06, .56, .56), z = face(a, e, .4, 1.06, .572, .572); stroke(g, [q[0], q[3]], "#d9ded5aa", px); stroke(g, [z[0], z[3]], "#d9ded5aa", px); }
    { const q = face(a, e, 1, 1, 0, 1); stroke(g, [q[0], q[1]], "#c8453a", 2.5 * px); }
    }
    for (const s of [MINIWALL[0], MINIWALL.at(-1)]) { const [x, y] = pol(s.r, s.d); stroke(g, [[x, y, 0], [x, y, s.d < 0 ? 34 : 22]], "#fbbf24", Math.max(2, 3 * px)); }
  }
  const has = canLayer, key = [shape(), w, h, cv.width, r0(mid), r0(zoom)].join();
  if (has && (!set || set.key !== key)) { const make = fn => { const o = newLayer(cv.width, cv.height), g = o.getContext("2d"); g.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0); g.lineJoin = "round"; fn(g); return o; }; set = { key, back: make(back), front: make(front) }; }
  const layer = k => has ? c.drawImage(set[k], 0, 0, w, h) : (k === "back" ? back : front)(c);
  const dot = (p, big) => { const q = P(p); if (q[0] < 0 || q[0] > w || q[1] > h) return; c.beginPath(); c.ellipse(q[0], q[1], big ? 10 : 5, big ? 6 : 3, 0, 0, 7); if (big) { c.strokeStyle = "#fff"; c.lineWidth = 2.5; c.stroke(); } else { c.fillStyle = "#fbbf24dd"; c.fill(); } };
  const lit = hot && onFire(hot), red = pts => { if (pts.length < 2) return; trace(c, pts); c.lineJoin = c.lineCap = "round"; if (lit) { c.strokeStyle = "#ff6a0055"; c.lineWidth = 20; c.stroke(); c.strokeStyle = "#ff3b0a"; c.lineWidth = 9; c.stroke(); c.strokeStyle = "#ffd23f"; c.lineWidth = 3.5; c.stroke(); return; } c.strokeStyle = "#5a0d0688"; c.lineWidth = 9; c.stroke(); c.strokeStyle = "#ff3b26"; c.lineWidth = 5; c.stroke(); };
  const game = derbyOn() && !demo, others = game ? [] : hits.filter(x => drawn(x) && !(hot && hot.id === x.id)).map(trip), T = hot && drawn(hot) ? show(hot) : null, n1 = T ? Math.max(2, Math.ceil(T.pts.length * frac)) : 0, pts = T ? T.pts.slice(0, n1) : [], cut = T ? Math.min(T.cut, pts.length) : 0, past = T && pts.length > T.cut, done = frac >= 1;
  const ball = () => { const q = P(pts.at(-1)); c.beginPath(); c.arc(q[0], q[1], Math.max(4.5, 1.5 * q[2]), 0, 7); c.fillStyle = "#fff"; c.fill(); c.strokeStyle = "#b8332a"; c.lineWidth = 1.2; c.stroke(); };
  const signs = (marks, upto) => { for (const t of targets().sort((a, b) => b.r - a.r)) {
    const hit = marks.some(m => m.id === t.id && upto > m.i), s = Math.sin(t.deg * Math.PI / 180), q = Math.cos(t.deg * Math.PI / 180), at = (o, z, back = 0) => [t.x + q * o + s * back, t.y - s * o + q * back, z], W2 = t.w / 2, ramp = t.id === "ramp";
    if (t.up) for (const o of [-W2 * .7, W2 * .7]) stroke(c, [at(o, 0), at(o, t.up)], "#94a3b8", 2);
    paint(c, ramp ? [at(-W2, 0, -8), at(W2, 0, -8), at(W2, t.tall, 8), at(-W2, t.tall, 8)] : [at(-W2, t.up), at(W2, t.up), at(W2, t.up + t.tall), at(-W2, t.up + t.tall)], hit ? "#f5a623" : ramp ? "#b45309" : "#1d4ed8"); c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke();
    const m = P(at(0, t.up + t.tall * (ramp ? .5 : .5))), fs = Math.min(t.tall * .8, t.w * .36) * m[2]; c.fillStyle = hit ? "#0a1628" : "#fff"; c.font = `400 ${Math.max(9, fs)}px 'Bebas Neue',Impact,sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t.pts, m[0], m[1] + fs * .06); c.textBaseline = "alphabetic"; } };
  layer("back");
  for (const t of others) if (t.cut < Infinity) dot(t.pts.at(-1));
  if (past) { red(pts.slice(T.cut - 1)); if (done) dot(pts.at(-1), true); ball(); }
  layer("front"); if (closer()) { const n = closer(), up = [], low = []; for (let d = -45; d <= 45; d += 1.5) if (n < own_(d) - 2) { up.push([...pol(n, d), NEARTALL]); low.unshift(pol(n, d)); } if (up.length > 1) { paint(c, [...up, ...low], "#ff6a1388"); stroke(c, up, "#ffd21f", 2.5); const q = P([0, n, NEARTALL / 2]); if (n < own_(0) - 2) { c.font = `400 ${Math.max(11, 3.4 * q[2])}px 'Bebas Neue',Impact,sans-serif`; c.textAlign = "center"; c.fillStyle = "#fff"; c.fillText(n + " FT", q[0], q[1] + 1.2 * q[2]); } } }
  if (game) signs(T ? T.marks || [] : [], n1);
  for (const t of others) if (t.cut === Infinity) dot(t.pts[t.hit || t.pts.length - 1]);
  if (T && T.men || menOn() && !demo) for (const m of cast(T && T.men, T ? frac * T.secs : 0, hot && T && frac < 1 ? whereRun(runs(hot), frac * T.secs) : standing())) { const [x, y, k] = P([m.x, m.y, 0]), s = Math.max(5, 8 * k) * m.tall / 58, w = m.wide; c.fillStyle = "#0007"; c.beginPath(); c.ellipse(x, y, s * .4, s * .16, 0, 0, 7); c.fill(); c.fillStyle = "#e8ecf2"; c.fillRect(x - s * .17 * w, y - s * .5, s * .34 * w, s * .5); c.fillStyle = m.shirt; c.fillRect(x - s * .22 * w, y - s * .85, s * .44 * w, s * .42); c.fillStyle = m.skin; c.beginPath(); c.arc(x, y - s * .97, s * .15, 0, 7); c.fill(); c.fillStyle = m.hat; c.fillRect(x - s * .16, y - s * 1.14, s * .32, s * .13); if (m.runner) { c.strokeStyle = "#fff"; c.lineWidth = Math.max(1, s * .05); c.strokeRect(x - s * .22 * w, y - s * .85, s * .44 * w, s * .42); } }
  if (T) { stroke(c, pts.slice(0, cut).map(p => [p[0], p[1], 0]), "#0007", 3); red(pts.slice(0, cut)); if (!past) { if (done) dot(pts.at(-1), true); ball(); } if (T.hit && pts.length > T.hit) { const q = P(T.pts[T.hit]); c.strokeStyle = "#fbbf24"; c.lineWidth = 3; c.beginPath(); c.arc(q[0], q[1], 8, 0, 7); c.stroke(); } }
}
function trend(p) {
  const t = turns(p), ball = t.at(-1)?.ball, pts = t.filter(s => s.ball === ball).slice(-8).map(s => ({ s, ...sum(of(p, s.id)) }));
  if (pts.length < 2) return `<p class="dim">The trend starts after a second session with the same ball.</p>`;
  const W = 560, H = 230, vals = pts.flatMap(q => [q.top, q.half]), lo = Math.floor(Math.min(...vals) / 5) * 5 - 2, hi = Math.ceil(Math.max(...vals) / 5) * 5 + 3;
  const X = i => 34 + i * (W - 74) / (pts.length - 1), Y = v => H - 34 - (v - lo) / (hi - lo) * (H - 60), L = k => pts.map((q, i) => `${X(i)},${Y(q[k])}`).join(" ");
  const grid = []; for (let v = Math.ceil(lo / 5) * 5; v <= hi; v += 5) grid.push(`<path d="M30 ${Y(v)}H${W - 6}" stroke="#ffffff1f"/><text x="0" y="${Y(v) + 5}">${v}</text>`);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Exit velocity by session" style="font:500 15px 'DM Sans',sans-serif;fill:#a3b1c6">${grid.join("")}
  <polyline points="${L("half")}" fill="none" stroke="#93c5fd" stroke-width="3"/><polyline points="${L("top")}" fill="none" stroke="#fbbf24" stroke-width="3"/>
  ${pts.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q.half)}" r="5" fill="#93c5fd"/><circle cx="${X(i)}" cy="${Y(q.top)}" r="5" fill="#fbbf24"/>${pts.length < 6 || i % 2 === (pts.length - 1) % 2 ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${day(q.s.start)}</text>` : ""}`).join("")}
  <text x="${X(0)}" y="${Y(pts[0].top) - 11}" style="fill:#fbbf24">Top</text><text x="${X(0)}" y="${Y(pts[0].half) + 22}" style="fill:#93c5fd">Best half</text></svg>`;
}

/* ---------- screens ---------- */
let tab = "home", tvOn = false, view3d = true, hot = null, look = null, sure = null;
const TABS = () => [["home", "Home"], ...(running() ? [["hit", "Hit"]] : []), ["progress", "Progress"], ["team", "Team"], ["setup", "Setup"]];
/* The light people pitch by. Green only while the R10 itself says it's ready, the link is up and nothing says it got moved, never from a timer. */
const light = () => saveBad ? ["bad", "Not saving hits", "This phone's storage is full"] : !live.on ? live.state === "busy" ? ["mid", "Wait", "Connecting to the R10"] : ["", "R10 is off", "Tap to connect"]
  : live.fault ? ["bad", "Wait", FAULT[live.fault][0]] : live.phase === 2 ? live.off || live.bump || leaning() ? ["mid", "Wait", "Fix the R10 first"] : ["on", "Ready", "Go ahead and pitch"]
  : live.phase === 5 ? ["bad", "Wait", PH[5]] : ["mid", "Wait", { 0: "Waking up the R10", 1: "Checking the radar", 3: "Reading that hit", 4: "Reading that hit" }[live.phase] || "Checking the R10"];
const FAULT = { moved: ["The R10 got moved", "Let it sit still for a few seconds."], level: ["R10 isn't level", "Set it back to its usual tilt, then tap Reset level while it sits still."], hot: ["R10 is too hot", "Turn it off and let it cool."], radar: ["Radar is getting noise", "Move fans, metal and phones away from in front of it."], unknown: ["R10 reported a problem", "Turn it off and on."] };
/* Every place that picks a hitter shows the same long bar a kid: the name on the left, the level on the right, from A to Z. */
const AZ = l => [...l].sort((a, b) => a.name.localeCompare(b.name)), kidBar = (p, attr, on, right) => { const l = lvlOf(p); return `<button type="button" ${attr} class="kb${on ? " up" : ""}"${on == null ? "" : ` aria-pressed="${!!on}"`}>${on == null ? "" : `<i>${on ? "✓" : ""}</i>`}<b>${esc(p.name)}</b>${right != null ? `<small>${right}</small>` : l !== NOLVL ? `<small class="lv" style="--lv:${lvlTint(l)}">${esc(l)}</small>` : ""}</button>`; }, kidBars = (l, attr) => `<div class="kbs">${AZ(l).map(p => kidBar(p, attr(p.id))).join("")}</div>`;
/* Where a whole team gets tapped, small ones, three across. The stripe is the level's color, a number is the kid's spot in the order, and two kids with one name say which is which. */
const chip = (p, attr, n, cls = "") => { const l = lvlOf(p), two = db.players.some(q => q !== p && nameKey(q.name) === nameKey(p.name)); return `<button type="button" ${attr} class="kb sm${n ? " up" : ""}${cls}${p.name.length > 8 ? " long" : ""}"${n == null ? "" : ` aria-pressed="${!!n}"`} style="--lv:${l === NOLVL ? "transparent" : lvlTint(l)}">${n ? `<i>${n}</i>` : ""}<b>${esc(p.name)}${two ? `<small>${esc(whoIs(p))}</small>` : ""}</b></button>`; };
const chips = (l, attr, n, cls) => `<div class="kbs sm">${AZ(l).map(p => chip(p, attr(p.id), n?.(p.id), cls?.(p.id))).join("")}</div>`;
const newChip = attr => `<button type="button" class="kb sm new" ${attr}><i>+</i><b>New kid</b></button>`;
const names = () => { const T = tonight(), gone = lap()?.gone || []; return (T ? T.map(x => player(x.p)) : db.players).map(p => `<button data-up="${p.id}" class="${[db.up === p.id && "up", gone.includes(p.id) && "gone"].filter(Boolean).join(" ")}" aria-pressed="${db.up === p.id}">${T && bySides() ? `<i class="sd s${sideIn(p.id)}" aria-label="${SIDES[sideIn(p.id)]} side"></i>` : ""}${gone.includes(p.id) ? `<i aria-label="gone">✓</i>` : ""}${esc(p.name)}</button>`).join(""); };
/* One row of choices, one of them on. */
const seg = (key, on, list, name) => `<div class="seg" role="group" aria-label="${name}">${list.map(([k, n]) => `<button type="button" data-${key}="${k}" aria-pressed="${k === on}">${n}</button>`).join("")}</div>`;
/* ---------- stations ----------
   In a bucket session a kid works four stations before stepping in. The coach taps each one off, and they start fresh after every round.
   It never holds anything up: Start works either way. What was done is kept with the round, only as a record. */
const STATIONS = [["a", "Front hand", "little bat"], ["b", "Back hand", "little bat"], ["c", "Heavy", "bat or balls"], ["d", "Soft toss", ""]].map(([id, n, w]) => ({ id, n, w })), MOST = 6;
/* The four they start with, or the coach's own list from Setup. A kid's marks go by the station's id, so renaming or removing one never mixes up the rest. */
const stns = () => Array.isArray(db.cfg.stns) ? db.cfg.stns : STATIONS;
const stationsOn = () => mode() === "bucket" && !!tonight(), stnOn = () => stationsOn() && db.cfg.stations !== false && stns().length > 0, rounds_ = p => (db.rounds || []).filter(r => r.e && r.p === p && r.t >= db.tonight.at).length;
const stationed = p => { const x = tonight()?.find(x => x.p === p), m = x?.st && x.st[0] === rounds_(p) ? x.st[1] : []; return typeof m === "number" ? STATIONS.filter((_, i) => m >> i & 1).map(x => x.id) : m; }, togo = p => { const m = stationed(p); return stns().filter(x => !m.includes(x.id)).length; };
function stationTap(p, i) { if (p === "off" || p === "on") db.cfg.stations = p === "on"; else { const x = tonight()?.find(x => x.p === p), m = stationed(p); if (!x) return; x.st = [rounds_(p), m.includes(i) ? m.filter(k => k !== i) : [...m, i]]; } save(); draw(); }
function stationEdit(id, k, v) {
  const l = db.cfg.stns = stns().map(x => ({ ...x })), x = l.find(x => x.id === id); v = (v || "").replace(/\s+/g, " ").trim();
  if (id === "+") { if (l.length < MOST) l.push({ id: uid(), n: `Station ${l.length + 1}`, w: "" }); } else if (k === "x") db.cfg.stns = l.filter(y => y !== x); else if (x && (k === "w" || v)) x[k] = v.slice(0, 24); save();
}
const stationSet = () => `<h2>Stations</h2>${stns().length ? tog("data-stnuse", db.cfg.stations !== false, "Show them while hitting") : ""}<p class="dim">What each kid does before stepping in, in a bucket session. Change a name, or add and remove them. It never holds up Start.</p>${stns().map((x, i) => `<div class="stset"><b>${i + 1}</b><input data-stname="${x.id}|n" maxlength="24" autocomplete="off" aria-label="Station ${i + 1}" value="${esc(x.n)}"><input data-stname="${x.id}|w" maxlength="24" autocomplete="off" placeholder="With what" aria-label="What station ${i + 1} uses" value="${esc(x.w)}"><button data-stset="${x.id}" aria-label="Remove ${esc(x.n)}">Remove</button></div>`).join("") || `<p>No stations. Kids go straight to the bat check.</p>`}<div class="row">${stns().length < MOST ? `<button data-stset="+">Add a station</button>` : ""}${db.cfg.stns ? `<button data-stset="0">Back to the first four</button>` : ""}</div>`;
/* ---------- tonight's list ----------
   One long strip a kid, in the order they come up. Tap a name and that kid is up. Hold a strip anywhere, or pull it by its handle, and drag it to another spot. */
const HANDLE = `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14"/></svg>`;
function strips(sofar) {
  const o = order(), L = lap(), two = bySides(), r = openRound(), on = stnOn(), S = on ? stns() : [], gone = (L?.gone || []).filter(p => p !== db.up), at_ = two ? -1 : o.findIndex((p, i) => i && gone.includes(p) || !i && p !== db.up && gone.includes(p)), cut = o.slice(at_).every(p => gone.includes(p)) ? at_ : -1, had = sofar && !two && !unseen() ? new Map(ofSession().hits.reduce((m, h) => m.set(h.p, (m.get(h.p) || 0) + 1), new Map())) : null;
  const row = (p, i) => { const n = esc(player(p).name), up = p === db.up, hit = r?.p === p, m = on && !hit ? stationed(p) : [], ok = on && !hit && !togo(p); return `<div class="bar${up ? " up" : ""}${ok ? " ok" : ""}${gone.includes(p) ? " gone" : ""}${two ? ` s${sideIn(p)}` : ""}" data-row="${p}"${hit ? " data-fix" : ""}><button class="grip" data-grip="${p}" ${hit ? "disabled" : ""} aria-label="Move ${n}. Drag it, or press the up and down arrows">${HANDLE}</button><em>${up ? "UP" : o[0] === db.up && (!two || sideIn(p) === sideIn(db.up)) ? i : i + 1}</em><button class="nm" data-up="${p}" aria-pressed="${up}">${gone.includes(p) ? `<i aria-label="gone">✓</i>` : ""}<span>${n}</span></button>${had?.get(p) ? `<small class="had" aria-label="${plural(had.get(p), "hit", "hits")} so far">${had.get(p)}<u>${had.get(p) === 1 ? "hit" : "hits"}</u></small>` : ""}${hit ? `<small>Hitting now</small>` : S.map((x, i) => `<button class="st" data-stn="${p}|${x.id}" aria-pressed="${m.includes(x.id)}" aria-label="${n}, ${esc(x.n)}${x.w ? ", " + esc(x.w) : ""}">${m.includes(x.id) ? "✓" : i + 1}</button>`).join("")}</div>`; };
  const ready = on ? o.filter(p => r?.p !== p && !togo(p)).length : 0;
  /* two sides: each has its own list, with its own numbers */
  let was = null, no = 0; const head = p => { if (!two) return ""; const d = sideIn(p); if (d === was) return ""; const first = was == null; was = d; no = 0; const now = (batSide() ?? sideUp()) === d; return `<p class="cut sideh s${d}"><b>${SIDES[d]}</b>${first && r?.p === p && sideOut(r) ? "side's out" : now || first ? "batting now" : "up next"}</p>`; };
  return `${on ? `<p class="stkey"><b>Stations</b>${S.map((x, i) => `<span><i>${i + 1}</i>${esc(x.n)}${x.w ? `<small>${esc(x.w)}</small>` : ""}</span>`).join("")}<em>${ready}<u> of ${o.length - (r ? 1 : 0)}</u> ready</em></p>` : ""}<div class="strips" style="--st:${S.length}">${o.map((p, i) => `${i === cut ? `<p class="cut">Gone this time</p>` : ""}${head(p)}${row(p, two ? no++ : i)}`).join("")}</div>
  ${stationsOn() && stns().length ? `<button class="txt full stoff" data-stn="${on ? "off" : "on"}">${on ? "Turn stations off" : "Turn stations on"}</button>` : ""}`;
}
const dragHint = () => tonight().length > 1 ? `<p class="hint">Hold a name and drag it up or down. Tap a name to put that kid up now.</p>` : "";
/* Kids come and go all night. Both ways are right under the list, on the hitting screen and over the TV view, so nobody has to leave it, or take a player off the team because he went home. */
const kidKeys = () => `<div class="row kidio"><button type="button" class="in" data-act="kidin">Someone's here late</button><button type="button" data-act="kidout">Someone went home</button></div>`;
function kidIn(id) {
  if (id === "+") return editPlayer(null, "", "", undefined, "", q => kidIn(q.id), undefined, () => kidIn()); const was = id && tonight()?.some(x => x.p === id); if (id && player(id) && tonight()) { joinIn(id); save(); draw(); }
  const T = (tonight() || []).map(x => player(x.p)), l = db.players.filter(p => !T.includes(p)), y = $("#sheet form")?.dataset.kidin ? $("#sheet form").scrollTop : 0; sheet(`<h2 style="margin-top:0">Who's here late?</h2>${id && player(id) ? `<div class="did"><span><b>${esc(player(id).name)} is ${was ? "already in" : "in"}</b><small>${was ? "Nothing changed" : "Last in the order. Drag to move"}</small></span>${was ? "" : `<button type="button" data-kidout="${id}">Undo</button>`}</div>` : `<p class="dim">Tap everybody who just came in. They go last in the order.</p>`}<div class="kbs sm">${newChip('data-kidin="+"')}${AZ(l).map(p => chip(p, `data-kidin="${p.id}"`)).join("")}</div>${T.length ? `<div class="lab"><b>Already in</b><span>${T.length} here</span></div><div class="kbs sm in">${order().map((p, i) => chip(player(p), "disabled", i + 1)).join("")}</div>` : ""}<button type="button" class="rnd go" data-act="shut">Done</button>`, shut); $("#sheet form").dataset.kidin = 1; $("#sheet form").scrollTop = y;
}
/* He went home: off tonight's list and out of the order. The player and every hit stay. */
function kidOut(id) {
  const T = tonight(); if (!T) return shut(); let gone = null; if (id && T.length > 1 && T.some(x => x.p === id)) { gone = player(id); if (openRound()?.p === id) { const e = endRound(); over = e ? e.id : null; } db.tonight.who = T.filter(x => x.p !== id); if (live.swinger === id) live.swinger = null; if (db.up === id) db.up = nextUp() || tonight()[0].p; save(); draw(); }
  const l = tonight(), n = gone && of(gone.id).length; sheet(`<h2 style="margin-top:0">Who went home?</h2>${gone ? `<div class="did"><span><b>${esc(gone.name)} went home</b><small>${n ? `${n === 1 ? "The 1 hit is" : `All ${n} hits are`} saved` : "Still on the team"}</small></span><button type="button" data-kidin="${gone.id}">Undo</button></div>` : `<p class="dim">Tap who's gone. They come out of tonight's order. The player and every hit stay saved.</p>`}<div class="lab"><b>Still here</b><span>${plural(l.length, "kid", "kids")}</span></div>${chips(l.map(x => player(x.p)).filter(Boolean), p => `data-kidout="${p}" ${l.length < 2 ? "disabled" : ""}`)}<div class="row"><button type="button" class="go" data-act="shut">Done</button></div>`, shut);
}
/* On an upright phone the list waits at the bottom of the hitting screen, with who's next on its lid. Tap it or pull it up, and everything about the order is in there. */
let drawer = false;
const drawerBox = () => { const two = bySides(), L = lap(), so = two || !L ? "" : `${L.no > 1 ? `Time ${L.no}, ` : ""}${L.gone.length} of ${L.gone.length + L.left.length} gone`, c = coming().filter((p, i, a) => a.indexOf(p) === i).slice(0, 2).map(p => esc(player(p).name)); return `${drawer ? `<div class="dback" data-close></div>` : ""}<section class="drw${drawer ? " open" : ""}"><button class="lid" data-act="drawer" aria-expanded="${drawer}"><i></i><span><small>${[drawer ? "" : c.length ? "Next up" : "Tonight", so].filter(Boolean).join(", ")}</small><b>${drawer ? two ? "Batting order" : "Tonight's order" : c.length ? c.join(", then ") : "Just one kid so far"}</b></span><em>${drawer ? "Close" : "Order"}</em></button><div class="din">${kidKeys()}${dragHint()}${strips(true)}<button class="txt full" data-act="lineup">Everybody at once</button></div></section>`; };
/* The R10's own line at the top of a new session: connected, or one tap to connect without leaving. */
const linkRow = () => { const [c, a, b] = light(), off = !live.on && live.state !== "busy"; return `<div id="lr10" class="lr10 ${c || "off"}" role="status"><span class="lamp"></span><b>${live.on ? "R10 connected" : live.err ? esc(live.err.t) : esc(a)}</b>${off && canBT || off && practice ? `<button type="button" class="go" data-act="linkup">Connect</button>` : `<i>${live.on ? "" : esc(b)}</i>`}</div>`; };
/* The same list over the TV view, where the menu used to be the only way to it. */
function orderSheet() { sheet(`<h2 style="margin-top:0">Batting order</h2>${dragHint()}${strips()}${kidKeys()}<button type="button" class="rnd go" data-act="shut">Done</button>`, shut); $("#sheet form").dataset.order = 1; }
const reorder = () => { if (!$("#sheet").hidden && $("#sheet form")?.dataset.order) { const y = $("#sheet form").scrollTop; orderSheet(); $("#sheet form").scrollTop = y; } };
/* Which bat, asked right above Start when a kid comes up in a bucket session. The last one they used is already picked, so one tap checks it; a new one is two taps away.
   It never holds up Start, and it asks again after each round. */
const askBat = p => mode() === "bucket" && !!tonight()?.some(x => x.p === p?.id) && openRound()?.p !== p.id, batMark = p => `${rounds_(p.id)}|${batKey(p, p)}`, batSure = p => tonight()?.find(x => x.p === p.id)?.bk === batMark(p);
function sureBat(p, key) { giveBat(p, key, p); const x = tonight()?.find(x => x.p === p.id); if (x) x.bk = batMark(p); save(); draw(); }
function batTap(k) { const p = player(db.up), x = p && tonight()?.find(x => x.p === p.id); if (!x) return; if (k === "+") return batForm(p.id, null, () => { shut(); draw(); }, id => { shut(); sureBat(p, id); }); delete x.bk; save(); draw(); }
function batCheck(p) {
  const on = batKey(p, p), n = esc(p.name), say2 = k => { const b = batNamed(k, p), o = batOwner(k); return [`<b>${b || o ? esc(batShort(k, p)) : `${k} bat`}</b>`, [b?.k, b && b.z && esc(b.z)].filter(Boolean).join(", ")]; };
  if (batSure(p)) return `<div class="bchk ok" role="status"><span>${n}'s bat</span>${say2(on)[0]}<small>${say2(on)[1]}</small><button class="txt" data-bk="?">Change</button></div>`;
  return `<div class="bchk"><p>What bat is ${n} using?</p><div class="bpick" role="group" aria-label="${n}'s bat">${batList(p).sort((a, b) => (b === on) - (a === on)).map(k => { const [t, m] = say2(k); return `<button data-bat="${k}" aria-pressed="${k === on}">${t}<small>${[m, k === on ? "last one used" : ""].filter(Boolean).join(", ") || "Not a named bat"}</small></button>`; }).join("")}<button class="new" data-bk="+">Add a bat</button><button class="new" data-other="${p.id}">Borrowed</button></div></div>`;
}
const HOLDOFF = `<button class="hold" data-hold="cancel"><span>Cancel session</span><small>Hold 2 seconds</small></button>`;
/* Who's up, their round, and what just happened, in one box. */
function upBox(p) {
  const r = openRound(), L = lap(), mine = r && r.p === p?.id, n = mine ? hitsIn(r).length : 0, u = mayUndo(), done = u && player(u.p), hs = u ? hitsIn(u) : [], g = mine ? r.g : null, d = derbyOn() && p ? turnOf(p.id) : null, b = d && bestTurn(p.id), K = mine && clocked();
  const two = bySides(), S = two && score(), at = two && p ? sideIn(p.id) : null, fin = mine && two && batted(r), nx = fin && nextIn(r), gone_ = fin && sideOut(r), in_ = g && two ? runsBy(r) : 0;
  return `${two ? `<div class="vs">${SIDES.map((n, d) => `<div class="s${d}${at === d ? " on" : ""}"><span>${n}</span><b>${S[d]}</b><small>${at === d ? r && sideOut(r) && r.d === d ? "side's out" : `up now, ${plural(outsNow(d), "out", "outs")}` : "in the field"}</small></div>`).join("")}</div>` : ""}
  ${seeKeys()}${g ? `<div class="count" role="status">${two ? `<div class="bso"><b>${g.b}-${g.s}</b><p aria-label="${plural(outsNow(at), "out", "outs")}">${lamps(outsNow(at), OUTS, "ot")}<u>outs</u></p></div>` : `<b>${g.b}-${g.s}</b>`}${runnersOn() ? diamond(basesNow(g)) : ""}<span>${g.ask ? "Where did that go?" : g.last ? esc(g.last) : "The count"}<small>${g.ask ? "The R10 couldn't tell. Pick one." : g.auto ? "The R10 lost it, so it's a foul" : gameLine(g) + (in_ ? `, ${plural(in_, "run", "runs")} in` : "")}</small></span>${g.was.length ? `<div class="unfix">${two && g.ab.length && !g.ask && !g.fix && fin ? `<button class="txt" data-game="fix">Fix call</button>` : ""}<button class="txt" data-act="gameback">Undo</button></div>` : ""}</div>${gone_ && !g.fix ? "" : `<div class="keys">${gameKeys(g)}</div>`}` : ""}
  ${K ? `<div class="count clkr" role="timer"><span class="clkk" data-clk="${clockLook(K)}">${clockBox(K)}</span><div class="keys one">${clockKeys(K)}</div></div>` : ""}${d ? `<div class="trio"><div><b>${d.score}</b><span>${unit(d.score)}</span></div><div><b>${left(d)}</b><span>swings</span></div><div><b>${b == null ? "--" : b}</b><span>best turn</span></div></div>` : ""}
  ${p && askBat(p) ? batCheck(p) : ""}
  ${!p ? `<p class="dim">Tap who's up.</p>` : fin ? `<button class="rnd go nb s${sideIn(nx.id)}" data-act="nextbat">${gone_ ? `${SIDES[1 - r.d]}'s up: ${esc(nx.name)}` : `Next: ${esc(nx.name)}`}<small>${gone_ ? `${SIDES[r.d]} is out, ${plural(inning(r.d).here, "run", "runs")} this time up` : `${esc(p.name)} is done`}</small></button>` : mine ? `${pips(n, least())}<button class="rnd end" data-act="roundend">End ${esc(p.name)}'s ${two ? "at bat" : "round"}${unseen() ? "" : `<small>${g ? gameLine(g) : plural(n, "hit", "hits") + (r.nr ? `, ${r.nr} not read` : "")}</small>`}</button>${g ? "" : lastIn(r)}`
    : `<div class="go2"><button class="rnd ${stnOn() && togo(p.id) ? "soonest" : "go"}" data-act="roundstart">Start ${esc(p.name)}'s ${ripkenOn() ? "clock" : two ? "at bat" : "round"}${stnOn() && togo(p.id) ? `<small>${plural(togo(p.id), "station", "stations")} to go, or start now</small>` : ""}</button>${L && tonight().filter(x => !two || x.d === at).length > 1 ? `<button class="skip" data-act="skip" aria-label="Skip ${esc(p.name)} this time">Skip</button>` : ""}</div>`}
  ${done ? `<div class="did"><span><b>${esc(done.name)}'s ${u.d != null && two ? "at bat" : "round"} is done</b><small>${[u.g && gameLine(u.g), u.d != null && u.g && two && `${plural(runsBy(u), "run", "runs")} in for ${SIDES[u.d]}`, hs.length && (unseen() ? "Every hit is saved" : `${plural(hs.length, "hit", "hits")}, top ${r1(Math.max(...hs.map(h => h.mph)))} mph`)].filter(Boolean).join(". ")}${hs.length && batOne(hs, done) !== "" ? `. ${esc(cap(batSum(hs, done)))}` : ""}</small></span>${hs.length ? `<button data-act="roundlook">Recap</button>` : ""}<button data-act="roundback">Undo</button>${hs.length ? `<button data-whose="${u.id}">Wrong kid?</button>` : ""}${hs.length && done.web && mayText() ? `<button class="tell" data-parent="${done.id}|${pageDay(u.s, u.t)}">Text ${esc(done.name)}'s parent</button>` : ""}</div>${hs.length && batOne(hs, done) === "" ? `<div class="ask"><span>What bat did ${esc(done.name)} use?</span>${batChips(done, null, `${u.s}|${done.id}|${u.id}`)}</div>` : ""}` : ""}
  ${p && !askBat(p) ? `<div class="bats"><span>${esc(p.name)}'s bat</span><button class="txt" data-bats="${p.id}">Edit bats</button></div>${batChips(p, batKey(p, p))}` : ""}
  ${tonight() && !isWide() ? "" : `<div class="lab"><b>${two ? "Batting order" : "Who's up"}</b><span>${two ? `${SIDES[at ?? sideUp()]} bats until ${OUTS} outs` : L ? `${L.no > 1 ? `Time ${L.no}, ` : ""}${L.gone.length} of ${L.gone.length + L.left.length} gone` : ""}</span><button class="txt" data-act="lineup">Edit</button></div>`}
  ${tonight() ? isWide() ? dragHint() + strips(true) + kidKeys() : "" : kidBars(db.players, p => `data-up="${p}"`)}
  ${two && !gone_ && at === sideUp() && inning(at).n && !inning(at).done ? `<button class="txt full" data-act="sideend">End ${SIDES[at]}'s turn early</button>` : ""}
  ${tonight() && isWide() ? HOLDOFF : ""}`;
}
const delta = (a, b, unit) => { const d = a - b; return Math.abs(d) < .5 ? `<span>same</span>` : `<span class="${d > 0 ? "up2" : "dn"}">${d > 0 ? "+" : "−"}${r1(Math.abs(d))}${unit}</span>`; };
const callLine = h => `<p class="call ${show(h).call}">${show(h).text}</p>`;
const unit = n => derbyKind() === "homer" ? n === 1 ? "home run" : "home runs" : n === 1 ? "point" : "points";
const left = t => SWINGS() ? (t.done ? "Done" : `${SWINGS() - t.n} left`) : `${t.n}`;
/* An iPhone that has never read a hit gets the way to connect first, right on the opening screen. */
const firstUp = () => isApple && canBT && !practice && !live.on && live.state !== "busy" && !db.hits.length;
const manual = `<button data-act="manual">Type a hit in</button>`;
const lightBar = () => { const [c, t, more] = light(); return `<button class="light ${c || "off"}" ${live.state === "off" && !live.err && (practice || firstUp() || db.hits.some(h => h.src === "r10")) ? `data-act="quick"` : `data-tab="setup"`} role="status"><span class="lamp"></span><b>${t}</b><i>${more}</i></button>`; };
const alone = () => db.tonight?.auto && tonight() ? `<div class="msg ask"><b>This started with ${esc(player(tonight()[0].p).name)}'s first hit</b>Pick who else is here and they're in the order too.<div class="row"><button class="go" data-act="lineup">Who's here</button></div></div>` : "";
const troubles = () => `${live.on && live.fault ? `<div class="msg"><b>${FAULT[live.fault][0]}</b>${FAULT[live.fault][1]}${live.fault === "level" ? `<p><button data-act="cal">Reset level</button></p>` : ""}</div>` : ""}${tiltNote()}${aimNote()}${live.miss ? `<div class="msg">${esc(live.miss)}</div>` : ""}${looseBox()}${askWho()}`;
/* A reading that came in right as two kids switched: one tap says whose it was. It stays where it is until then, and the question goes away by itself with that kid's third hit. */
const unsure = () => { const h = db.hits.findLast(h => h.q), o = openRound(); if (h?.nx && !(o && (o.id === h.n || o.p === h.q && !o.g?.was.length))) return null; return h && Date.now() - h.t < 3e5 && player(h.q) && player(h.p) && db.hits.filter(x => x.p === h.p && x.t > h.t).length < 2 ? h : null; };
const unsureTv = () => { const h = unsure(); return h && (h.nx ? h.n === openRound()?.id : !gameOn()) ? h : null; };   /* it never stands in for Ball and Strike once the next kid is up */
const whoKeys = h => [h.q, h.p].map(p => `<button data-wh="${h.id}|${p}">${esc(player(p).name)}'s</button>`).join("");
const askWho = () => { const h = unsure(); return h ? `<div class="msg ask"><b>Whose hit was ${unseen() ? "that last one" : `the ${r1(h.mph)}`}?</b>${h.nx ? `${esc(player(h.p).name)}'s at bat was over, so it didn't count.` : `It came in right as the kids switched. It's ${esc(player(h.p).name)}'s for now.`}<div class="row">${whoKeys(h)}</div></div>` : ""; };
/* Where the app opens: the R10, the session that's running if there is one, and the ways to start one. */
function S_home() {
  const T = tonight(), L = lap(), p = player(db.up), r = openRound(), s = [...db.sessions].sort((a, b) => a.start - b.start).filter(x => db.hits.some(h => h.s === x.id)).at(-1), hs = s ? db.hits.filter(h => h.s === s.id) : [], kids = new Set(hs.map(h => h.p)).size, ended = db.tonight?.over && Date.now() - db.tonight.over < 36e5, bare = ownNight(s) ? hs.filter(h => !h.bat).length : 0;
  const tryit = !practice && !framed && !running() && !live.on && live.state !== "busy" ? `<button class="full batgo tryit" data-act="tryit">Try it out<small>Made-up kids and a pretend R10. Your real hits stay put.</small></button>` : "";   /* pretend mode, one tap away; not while the real R10 is on or a session is running */
  return `<div class="hero${running() ? " low" : ""}"><h1>Cage <span>Night</span></h1></div>${lightBar()}${practice && !framed ? `<div class="did plain tryon"><span><b>You're trying it out</b><small>${running() ? "On the hitting screen, tap Pretend swing" : "Start a session, then tap Pretend swing"}. Nothing here touches your real hits.</small></span><button class="go" data-act="practice">Stop</button></div>` : ""}${troubles()}
  ${firstUp() ? `<!--card--><div class="lab"><b>First, connect the R10</b></div><ol class="how"><li>Close any other app that uses the R10. Only one can have it at a time.</li><li>With the R10 off, hold its button until the light is solid blue.</li><li>Tap the button, pick Approach R10, then tap Pair if your iPhone asks.</li></ol><button class="rnd go" data-act="quick">Connect to the R10</button>` : ""}
  ${!db.players.length ? `<!--card--><div class="lab"><b>${live.on ? "Now add who's hitting" : firstUp() ? "Then add who's hitting" : "Add your hitters first"}</b></div><p class="dim">Names stay on this phone.</p><button class="${firstUp() ? "full" : "rnd go"}" data-act="add">Add a player</button>${tryit}`
    : `${running() ? `<!--card--><div class="now"><div class="lab"><b>${MODES[mode()][0]} session running</b></div><p>${p ? `${esc(p.name)} is up${r ? `, ${plural(hitsIn(r).length, "hit", "hits")} so far` : ""}. ` : ""}${bySides() ? `${scoreLine()}.` : L ? `${L.gone.length} of ${L.gone.length + L.left.length} have gone.` : ""}</p><div class="go2"><button class="rnd go" data-tab="hit">Back to hitting</button><button data-act="tv">TV view</button></div><button class="txt full" data-act="nightover">End this session</button></div>` : ""}
  <!--open-->${running() ? `<div class="lab"><b>Start a different one</b></div>` : `<div class="go2"><button class="rnd go" data-start="">Start a session</button><button data-act="tv">TV view</button></div>`}
  <div class="modes">${Object.entries(MODES).map(([k, [n, , t]]) => `<button data-start="${k}" class="art ${k}"><b>${n}</b><span>${t}</span></button>`).join("")}</div>${tryit}
  <!--card-->${parkRow()}
  ${ended && !running() ? `<!--card--><div class="did plain"><span><b>Session ended</b><small>${bySides() && score().some(Boolean) ? `${scoreLine().replace(" leads ", " won ")}. ` : ""}Every hit is saved.</small></span><button data-act="tally">See the count</button><button data-act="reopen">Undo</button></div>` : ""}
  ${s && !running() ? `<!--card--><button class="lastone" data-tab="progress"><span><b>Last session, ${day(s.start)}</b><small>${plural(kids, "hitter", "hitters")}, ${plural(hs.length, "hit", "hits")}${s.temp ? `, ${s.temp}° in the cage` : ""}</small></span><i>See progress</i></button><button class="full batgo coach" data-act="kids">League and players<small>Stop Smart View first if the TV is on</small></button><button class="full batgo coach" data-act="recap">Coaches' recap<small>Stop Smart View first if the TV is on</small></button>${mayText() ? `<button class="full batgo" data-parent="|${pageDay(s.id)}">Text the parents<small>Each kid's own stats, one text at a time</small></button>` : ""}${bare ? `<button class="full batgo" data-batnight="${s.id}">Mark their bats<small>${bare === hs.length ? "None of these hits has one yet" : `${plural(bare, "hit has", "hits have")} none yet`}</small></button>` : ""}` : ""}`}`;
}
const wrongBat = (p, h) => p?.bat && h?.n ? of(p.id, h.s).filter(x => x.n === h.n && batKey(x, p) !== batKey(p, p)) : [];
function S_hit() {
  const p = player(db.up), s = cur(), mine = p && s ? of(p.id, s.id) : [], t = sum(mine), pr = p ? pair(p.id) : {}, before = pr.then && pr.now === s ? sum(of(p.id, pr.then.id)) : null, was = p && !newUp(p) && lastMine(p.id), h = was && s && was.s === s.id ? was : null, stat = (b, n) => `<div><b>${b}</b><span>${n}</span></div>`, hid = seeing() === "none", plain = seeing() === "num";
  return `<header><button class="back" data-tab="home">Home</button><h1>${MODES[mode()][0]}</h1><button data-act="tv">TV view</button></header>${lightBar()}${troubles()}${alone()}
  <!--card-->${upBox(p)}
  ${p ? `<!--card--><section class="last"><div class="lab"><b>${esc(p.name)}${hid ? "" : "'s last hit"}</b>${hid ? "" : h?.pb ? `<span class="best">New best!</span>` : h ? "" : `<span>Waiting for the first one</span>`}</div>
  ${hid ? readBox(openRound()?.p === p.id ? hitsIn(openRound()).length : 0) + (h ? `<div class="row sm"><button data-act="move">Wrong kid?</button><button data-act="undo">Delete it</button></div>` : "") : h ? `<div class="hit1${plain ? " alone" : ""}"><div class="big">${r1(h.mph)}<small>mph</small></div>${plain ? h.up != null && real(h) ? `<p class="ft">${r0(fly(h).ft)} ft<small>est. carry</small></p>` : "" : drawn(h) ? callLine(h) : ""}</div>
  ${plain ? "" : `<div class="trio">${stat(h.up == null ? "--" : r0(h.up) + "°", kind(h.up) || "launch angle")}${stat(h.up != null && real(h) ? r0(fly(h).ft) + " ft" : "--", "est. carry")}${stat(where(h), "direction")}</div>`}
  <div class="row sm"><button data-act="move">Wrong kid?</button><button data-act="undo">Delete it</button>${p.bat && batKey(p, p) !== batKey(h, p) ? `<button data-act="batfix">It was ${esc(batThe(batKey(p, p), p))}</button>` : ""}${wrongBat(p, h).length > 1 ? `<button data-act="roundbat">Whole round was ${esc(batThe(batKey(p, p), p))}</button><button data-split="${h.s}|${p.id}|${h.n}">Switched partway</button>` : ""}</div>` : ""}</section>
  ${menOn() && !db.cfg.game && !plain && !hid ? (q => `<!--card--><div class="lab"><b>Against the fielders</b></div><div class="trio">${stat(`${q.h} for ${q.ab}`, "tonight")}${stat(q.xb, "doubles, triples")}${stat(q.hr, "home runs")}</div><p class="dim small">Pretend fielders, not a real game.</p>`)(line(mine)) : ""}
  ${t && !plain && !hid ? `<!--card--><div class="lab"><b>${esc(p.name)} tonight</b></div><div class="trio">${stat(r1(t.top), "top tonight")}${stat(r1(t.half), "best half avg")}${stat(t.n, "hits")}</div>
  <div class="row"><button data-look="${p.id}">How ${esc(p.name)} did</button>${anyReel(p.id, s.id) ? `<button data-top="all">Top hits</button>` : ""}</div>${before && t.n >= 5 && before.n >= 5 ? `<p class="dim">Best half against ${day(pr.then.start)}: ${delta(t.half, before.half, " mph")}</p>` : ""}<canvas data-chart="${p.id}" style="height:260px"></canvas>` : ""}` : ""}
  <div class="row tools">${db.players.length ? manual : ""}${practice && live.on && p ? `<button class="go" data-act="fakehit">Pretend swing</button>` : ""}</div>${tonight() && !isWide() ? HOLDOFF + drawerBox() : ""}`;
}
/* ---------- how it went ----------
   A short recap of one kid's session, worked out here from the saved hits. It only ever compares a kid with that same kid.
   Nothing is said that the hits don't back up: fewer than 5 hits gets no recap, advice waits for 10, and "harder" or "softer"
   than last time needs a gap that swing to swing luck rarely makes (a t of 2). A good angle is MLB's sweet spot, 8 to 32 degrees. */
const FEW = 5, ENOUGH = 10, GOOD = h => h.up >= 8 && h.up <= 32;
const spread = l => { const m = avg(l); return l.length > 1 ? l.reduce((a, x) => a + (x - m) ** 2, 0) / (l.length - 1) : 0; };
const apart = (a, b) => { const e = Math.sqrt(spread(a) / a.length + spread(b) / b.length); return e ? (avg(a) - avg(b)) / e : 0; };
const nOf = (n, all) => n === all ? `all ${all}` : `${n} of ${all}`, plural = (n, one, more) => `${n} ${n === 1 ? one : more}`;
function recap(pid, at) {
  const [sid, nid] = at.split("#"), s = sess(sid), hs = of(pid, at), n = hs.length, name = player(pid)?.name; if (!s || !n || !name) return null;
  const v = hs.map(h => h.mph), top = Math.max(...v), ang = hs.filter(h => h.up != null), far = real(hs[0]) && ang.length ? Math.max(...ang.map(h => fly(h).ft)) : null, aimed = hs.filter(h => dir(h) != null);
  const kinds = BANDS.map(([k, lo, hi]) => [k, ang.filter(h => h.up >= lo && h.up < hi).length]), good = ang.filter(GOOD).length, foul = aimed.filter(h => Math.abs(dir(h)) > 45).length;
  /* a night is held up against earlier nights, a round against earlier rounds (and against nights from before there were rounds) */
  const from = nid ? Math.min(...hs.map(h => h.t)) : s.start, units = turns(pid).filter(x => x.ball === s.ball).flatMap(x => { const R = nid ? roundsOf(pid, x.id) : []; return R.length ? R.map(r => ({ start: r.t, no: r.no, s: x.id, hs: r.hs })) : [{ start: x.start, s: x.id, hs: of(pid, x.id) }]; });
  const past = units.filter(x => x.start < from && x.hs.length >= FEW), then = past.at(-1), was = then ? then.hs : null, one = nid ? "round" : "night", when = then && (then.s === sid ? `in round ${then.no}` : `on ${day(then.start)}`);
  const out = { name, n, top, far, avg: avg(v), kinds, angles: ang.length, well: [], past: "", work: "", goal: "", early: n < FEW, same: null };
  if (out.early) return out;
  const say = t => out.well.length < 3 && out.well.push(t);
  /* what went well */
  const best = past.length ? Math.max(...past.flatMap(x => x.hs.map(h => h.mph))) : null;
  if (best != null && top > best) say(`New personal best: ${r1(top)} mph. The old one was ${r1(best)}.`);
  if (ang.length >= FEW && good / ang.length >= .4) say(`${good === ang.length ? "All " + good : nOf(good, ang.length)} came off the bat at a good angle. That's the kind that turns into line drives and long flies.`);
  const third = Math.floor(n / 3), start = v.slice(0, third), end = v.slice(-third), swing = n >= 15 ? apart(end, start) : 0;
  if (swing >= 2) say(`Got stronger as it went on: ${r1(avg(end))} mph on average at the end, up from ${r1(avg(start))} at the start.`);
  if (aimed.length >= ENOUGH) { const f = aimed.filter(h => Math.abs(dir(h)) <= 45), z = [f.filter(h => dir(h) < -15), f.filter(h => Math.abs(dir(h)) <= 15), f.filter(h => dir(h) > 15)].map(l => l.length); if (f.length && Math.min(...z) / f.length >= .2) say(`Used the whole field: ${z[0]} to the left side, ${z[1]} up the middle, ${z[2]} to the right side.`); }
  if (n >= ENOUGH) { const five = [...ang].sort((a, b) => b.mph - a.mph).slice(0, 5), g = five.filter(GOOD).length; if (five.length === 5 && g >= 3) say(`${g === 5 ? "All 5" : g + " of the 5"} hardest hits were at a good angle too.`); }
  if (!out.well.length) say(`${plural(n, "ball", "balls")} hit and measured. The hardest was ${r1(top)} mph, and that's the one to chase.`);
  /* against the same kid's last night */
  const who = player(pid), bat = l => { const c = {}; for (const h of l) if (h.bat) { const k = batKey(h, who); c[k] = (c[k] || 0) + 1; } return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }, kindOf = k => batKind(k, who), exact = k => !!(batNamed(k, who) || batOwner(k)), a = k => exact(k) ? batWord(k, who) : `a ${k} bat`;
  if (!then) out.past = `This is the first full ${one} with this ball, so there's nothing to compare it with yet. The next one will show the change.`;
  else {
    const t = apart(v, was.map(h => h.mph)), d = avg(v) - avg(was.map(h => h.mph)), few = Math.min(n, was.length) < ENOUGH, b1 = bat(hs), b2 = bat(was);
    out.same = few || Math.abs(t) < 2 || Math.abs(d) < 1 ? 0 : Math.sign(d);
    out.past = `Average exit velo was ${r1(avg(v))} mph, against ${r1(avg(was.map(h => h.mph)))} ${when}. ` + (few ? "That's too few hits to call it a change." : out.same > 0 ? "That's a real step up." : out.same < 0 ? `A lower ${one} happens to everyone. One ${one} isn't a trend.` : "That's about the same, once you allow for good and bad swings.");
    if (b1 && b2 && b1 !== b2 && (kindOf(b1) !== kindOf(b2) || exact(b1) && exact(b2))) out.past += ` It was ${a(b1)} this time and ${a(b2)} then, so some of that could be the bat.`;
  }
  /* one thing to work on, only with enough hits, and as something to aim for. How to get there is the coach's to say. */
  if (n < ENOUGH) { out.work = `With ${ENOUGH} hits or more, this picks one thing to work on.`; return out; }
  const pops = kinds[3][1], low = kinds[0][1], many = ang.length >= ENOUGH, share = k => k / ang.length, next = k => Math.min(ang.length, k + Math.max(2, Math.ceil(ang.length * .1)));
  if (many && share(low) >= .5) { out.work = `${nOf(low, ang.length)} were on the ground. Aim for hard line drives into the back net, above head height.`; out.goal = `${next(good)} at a good angle out of ${ang.length}. It was ${good} this time.`; }
  else if (many && share(pops) >= .2) { out.work = `${nOf(pops, ang.length)} went almost straight up. Aim for hard line drives into the back net, not the top of the cage.`; out.goal = `${next(good)} at a good angle out of ${ang.length}. It was ${good} this time.`; }
  else if (aimed.length >= ENOUGH && foul / aimed.length >= .3) { out.work = `${nOf(foul, aimed.length)} would have been foul. Aim back up the middle.`; out.goal = `${Math.max(0, Math.floor(foul / 2))} or fewer foul out of ${aimed.length}.`; }
  else if (swing <= -2) { out.work = `The last hits were softer than the first ones: ${r1(avg(end))} mph on average, down from ${r1(avg(start))}. Take a breath between swings, or do two shorter rounds.`; out.goal = "Finish as hard as the start."; }
  else if (many && share(good) < .4) { out.work = `${nOf(good, ang.length)} were at a good angle. Aim for hard line drives into the back net, above head height.`; out.goal = `${next(good)} out of ${ang.length} next time.`; }
  else { out.work = "Nothing stands out to fix. Keep doing this."; out.goal = `Beat ${r1(top)} mph.`; }
  return out;
}
/* ---------- every kid ----------
   One screen for the coaches with a card for each kid, laid out like the page a parent gets, so nobody has to open them one link at a time. A tap opens the whole card.
   In order of name, never of speed. It's worked out here from the hits on this phone, so the other coach sees the kids on a shared team and no one else. */
let kidsDay = null, kidOpen = null, kidsLvl = "", kidsView = "group", pairOf = [], pairNow = "", kidBack = 0; const KC = ["g", "l", "f", "p"];
const kidsWhen = h => localDay((sess(h.s) || {}).start || h.t);
/* Levels keep Minors, Majors and High school apart, so nobody's numbers sit in the wrong group. A shared player comes without a level, so a team named after one says it there. */
const LEVELS = [["T-ball", /^t.?ball/i, "#f472b6"], ["Farm", /^farm/i, "#2dd4bf"], ["Rookies", /^rook/i, "#fb923c"], ["Minors", /^minor/i, "#34d399"], ["Majors", /^major/i, "#60a5fa"], ["Seniors", /^senior|^intermediate|^junior/i, "#fbbf24"], ["High school", /^(high|hs\b)/i, "#c084fc"]], NOLVL = "No level yet";
const lvlOf = p => { const own = (p.level || "").trim(), at = t => LEVELS.find(l => l[1].test(t)); return own ? at(own)?.[0] || own[0].toUpperCase() + own.slice(1) : at(teamOf(p)?.name || "")?.[0] || NOLVL; }, lvlTint = l => LEVELS.find(x => x[0] === l)?.[2] || "#8fa3c4", lvlAt = l => { const i = LEVELS.findIndex(x => x[0] === l); return i < 0 ? l === NOLVL ? 99 : 50 : i; };
/* How far a kid has come: this night against his own last one, or his latest night against his first. */
function gainOf(every, day) {
  const by = new Map(); for (const h of every) { const d = kidsWhen(h); if (!day || d <= day) by.set(d, [...(by.get(d) || []), h.mph]); } const ok = [...by.keys()].sort().filter(d => by.get(d).length >= FEW), to = day || ok.at(-1), from = day ? ok.filter(d => d < day).at(-1) : ok[0];
  if (!from || !ok.includes(to) || from === to) return null; const A = by.get(from), B = by.get(to), a = avg(A), b = avg(B); return { from, to, a, b, by: b - a, top: [Math.max(...A), Math.max(...B)], real: Math.min(A.length, B.length) >= ENOUGH && Math.abs(apart(B, A)) >= 2 && Math.abs(b - a) >= 1 };
}
const jumpSay = j => `${j.by >= 0 ? "+" : "-"}${r1(Math.abs(j.by))}`, jumpCls = j => j.real ? j.by > 0 ? "up" : "dn" : "";
/* One kid's numbers over some hits, all with the same ball. */
function cardSum(hs) {
  const v = hs.map(h => h.mph), ang = hs.filter(h => h.up != null), ft = ang.filter(h => real(h)).map(h => fly(h).ft), aim = hs.filter(h => dir(h) != null), fair = aim.filter(h => Math.abs(dir(h)) <= 45);
  return { n: hs.length, top: Math.max(...v), avg: avg(v), ang: ang.length, good: ang.filter(GOOD).length, far: ft.length ? Math.max(...ft) : null, kinds: BANDS.map(([k, lo, hi], i) => ({ k, c: KC[i], n: ang.filter(h => h.up >= lo && h.up < hi).length })), fair: fair.length, foul: aim.length - fair.length,
    zones: [["Left", h => dir(h) < -15, "z1"], ["Middle", h => Math.abs(dir(h)) <= 15, "z2"], ["Right", h => dir(h) > 15, "z3"]].map(([k, f, c]) => ({ k, c, n: fair.filter(f).length })) };
}
function kidCards(day) {
  return db.players.map(p => {
    const mine = of(p.id).filter(h => sess(h.s)), on = day ? mine.filter(h => kidsWhen(h) === day) : mine; if (!on.length) return null;
    const ball = day ? mainBall(on) : (sess(mine.reduce((a, h) => h.t > a.t ? h : a).s) || {}).ball, same_ = h => sess(h.s).ball === ball, every = mine.filter(same_).sort((a, b) => a.t - b.t), hs = on.filter(same_).sort((a, b) => a.t - b.t), was = day ? every.filter(h => kidsWhen(h) < day) : [];
    const days = [...new Set(every.map(kidsWhen))].sort(); return { p, ball, hs, every, days, lvl: lvlOf(p), jump: gainOf(every, day), S: cardSum(hs), other: on.length - hs.length, best: was.length >= FEW && cardSum(hs).top > Math.max(...was.map(h => h.mph)) };
  }).filter(Boolean).sort((a, b) => a.p.name.localeCompare(b.p.name));
}
/* Where they went, drawn on the field each level plays on: Powell for Majors, McNally for Minors and younger, a full size field for high school. */
/*FIELD>*/
const FIELD = (() => {
/* The field a kid's hits are drawn on, from above, in real feet: home plate is 0,0 and center field is straight up.
   Copied word for word into cagenight/app.js, so a kid's page and the coaches' page show the same field. page.test.mjs checks that the two agree.
   q: the fence, as degrees and feet. l and r: the side fences, as feet along the foul line and feet outside it. back: the backstop. d: the dirt in foul ground, the same way.
   skin: the infield dirt is a circle, this far around the middle of the mound. cut: how much dirt is around first and third, second, and home. bulb: the dirt on the mound, and where its tail toward home ends. */
const YARDS = {
  minors: { n: "McNally Field", base: 60, mound: 46, skin: 50, cut: [8, 5, 11], bulb: [8.5, 26], k: .68, grass: ["#3b7a3a", "#33702f"], dirt: "#b09c86", q: [-45, 180, -40, 180, -35, 180.6, -30, 181.6, -25, 182.6, -20, 183.6, -15, 184.3, -10, 184.9, -5, 185.4, 0, 186, 5, 185.2, 10, 184.3, 15, 183.5, 20, 181.7, 25, 180, 30, 178.2, 35, 176, 40, 173.5, 45, 171], l: [[178, 35], [101, 35], [101, 28], [14, 27]], r: [[167, 17], [34, 24], [14, 24]], back: [[-15, -20], [12, -20]], d: { l: [[6, 8], [38, 17], [42, 25], [14, 25.5]], r: [[6, 8], [28, 13], [34, 21.5], [14, 22.5]] } },
  majors: { n: "Powell Field", base: 70, mound: 46, skin: 59, cut: [10, 8, 11], bulb: [9.5, 25], k: .68, grass: ["#3b7a3a", "#33702f"], dirt: "#b87f5c", q: Array.from({ length: 19 }, (_, i) => [i * 5 - 45, 200]).flat(), l: [[200, 7], [140, 12], [75, 18], [4, 27.5]], r: [[200, 7], [130, 12], [68, 18], [4, 27.5]], back: [[-14, -25], [14, -25]], d: { l: [[66, 2], [72, 16.5], [4, 26]], r: [[66, 2], [66, 16.5], [4, 26]] } },
  big: { n: "a full size field", base: 90, mound: 60.5, skin: 95, cut: [13, 13, 13], bulb: [9, 0], k: .38, grass: ["#3b7a3a", "#33702f"], dirt: "#b87f5c", q: Array.from({ length: 31 }, (_, i) => [i * 3 - 45, Math.round(330 + 70 * Math.cos((i * 3 - 45) * Math.PI / 90))]).flat(), l: [[330, 14], [200, 32], [80, 50], [6, 48]], r: [[330, 14], [200, 32], [80, 50], [6, 48]], back: [[-22, -48], [22, -48]], d: { l: [], r: [] } },
};
const yardOf = l => /minor|rook|farm|t.?ball/i.test(l || "") ? YARDS.minors : /senior|intermediate|junior|^(high|hs\b)/i.test(l || "") ? YARDS.big : YARDS.majors;
const spotAt = (deg, ft) => [Math.sin(deg * Math.PI / 180) * ft, Math.cos(deg * Math.PI / 180) * ft];
/* The empty field, drawn in feet. */
function ground(Y) {
  if (Y.svg) return Y.svg;
  const f = v => +v.toFixed(2), P = l => l.map(([x, y]) => f(x) + " " + f(y)).join("L"), side = (s, a, o) => [s * (a + o) * Math.SQRT1_2, (a - o) * Math.SQRT1_2], on = (s, l) => l.map(([a, o]) => side(s, a, o)), F = []; for (let i = 0; i < Y.q.length; i += 2) F.push(spotAt(Y.q[i], Y.q[i + 1]));
  const B = Y.base, H = B * Math.SQRT1_2, disc = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`, area = (l, c) => l.length ? `<path d="M${P(l)}Z" fill="${c}"/>` : "", D = Y.dirt, rim = [...F, ...on(1, Y.r), ...Y.back.slice().reverse(), ...on(-1, Y.l).reverse()], low = -13 * Math.PI / 180, ax = Y.skin * Math.cos(low), ay = Y.mound + Y.skin * Math.sin(low), lane = B > 80 ? 4 : 3, bag = (x, y) => `<rect x="${f(x - 1.4)}" y="${f(y - 1.4)}" width="2.8" height="2.8" transform="rotate(45 ${f(x)} ${f(y)})"/>`, bow = Y.mound - Y.bulb[0] * .45, wide = Y.bulb[0] * .89;
  return Y.svg = area(rim, Y.grass[1]) + area([[0, 0], ...F], Y.grass[0])   /* foul ground, then fair */
    + area(Y.d.l.length ? [...Y.back, ...on(1, Y.d.r).reverse(), [0, 0], ...on(-1, Y.d.l)] : [], D).replace("/>", ` stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`)
    + `<path d="M0 0L${P([side(1, B - 17, lane)])}Q${f(ax - 1)} ${f(ay - 5)} ${f(ax)} ${f(ay)}A${Y.skin} ${Y.skin} 0 ${1} 1 ${f(-ax)} ${f(ay)}Q${f(1 - ax)} ${f(ay - 5)} ${P([side(-1, B - 17, lane)])}Z" fill="${D}"/>`   /* the infield dirt */
    + `<path d="M${P([side(1, B, 0)])}L0 0L${P([side(-1, B, 0)])}" fill="none" stroke="${D}" stroke-width="${lane * 2}"/>`   /* the base paths */
    + area([[0, lane * Math.SQRT2], [H - lane * Math.SQRT2, H], [0, 2 * H - lane * Math.SQRT2], [lane * Math.SQRT2 - H, H]], Y.grass[0])   /* the infield grass, cut back around each base and home */
    + disc(H, H, Y.cut[0], D) + disc(-H, H, Y.cut[0], D) + disc(0, 2 * H, Y.cut[1], D) + disc(0, 0, Y.cut[2], D)
    + (Y.bulb[1] ? `<path d="M${f(-wide)} ${f(bow)}L0 ${Y.bulb[1]}L${f(wide)} ${f(bow)}Z" fill="${D}"/>` : "") + disc(0, Y.mound, Y.bulb[0], D)
    + `<g fill="none" stroke="#fff"><path d="M${P([[4.3, 4.3], F.at(-1)])}M${P([[-4.3, 4.3], F[0]])}" stroke-width="1.1"/><path d="M1.1 -2.5h3v6h-3ZM-1.1 -2.5h-3v6h3Z" stroke-width=".45"/></g>`   /* foul lines from the front of the batter's boxes to the fence, and the boxes */
    + `<g fill="#fff">${bag(H, H)}${bag(-H, H)}${bag(0, 2 * H)}<path d="M0 -.7L.7 0V.8H-.7V0Z"/><path d="M-1.5 ${Y.mound - .4}h3v.8h-3Z"/></g>`
    + `<path d="M${P([...on(-1, Y.l).reverse(), ...F, ...on(1, Y.r), ...Y.back.slice().reverse()])}Z" fill="none" stroke="#8d99a6" stroke-width="1"/><path d="M${P(F)}" fill="none" stroke="#f2c81e" stroke-width="2.2"/>`;   /* side fences and backstop, then the outfield fence with its yellow cap */
}
/* The field with hits on it. hits: [degrees right of center, feet]. Each one lands on its own spot, to scale; the picture only gets taller for one that clears the fence. high: the longest hit it has to hold. */
function chart(Y, hits, { high = 0, small = false, label = "" } = {}) {
  const k = Y.k, mid = Y.q[Y.q.indexOf(0) + 1], f = v => +v.toFixed(1), top = -Math.max(mid + (small ? 4 : 11) / k, high + 6 / k) * k, low = (Math.max(...Y.back.map(b => -b[1])) + 3) * k, far = hits.length ? hits.reduce((a, b) => b[1] > a[1] ? b : a) : null;
  const put = ([d, ft], r) => { const [x, y] = spotAt(d, ft); return [f(Math.max(r - 119, Math.min(119 - r, x * k))), f(Math.max(top + r, Math.min(low - r, -y * k)))]; }, dot = (h, r, c) => { const [x, y] = put(h, r); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#0a1628" stroke-width="${small ? 1 : .8}"/>`; };
  const num = (d, ft, dx, dy, at) => { const [x, y] = spotAt(d, ft); return `<text class="ft" x="${f(x * k + dx)}" y="${f(-y * k + dy)}" text-anchor="${at}">${ft}</text>`; };
  return `<svg class="sp" viewBox="-120 ${f(top)} 240 ${f(low - top)}" ${small ? `aria-hidden="true"` : `role="img" aria-label="${label}"`}><g transform="scale(${k} ${-k})">${ground(Y)}</g>${small ? "" : num(Y.q[0], Y.q[1], -4, -3, "end") + num(0, mid, 0, -4, "middle") + num(Y.q.at(-2), Y.q.at(-1), 4, -3, "start")}<g class="hits">${hits.map(h => h === far ? "" : dot(h, small ? 3.6 : 2.7, "#fff")).join("")}${far ? dot(far, small ? 6 : 4.4, "#f5a623") : ""}</g></svg>`;
}
return { YARDS, yardOf, spotAt, ground, chart };
})();
/*<FIELD*/
/*SPIN>*/
const SPIN = (({ ground, spotAt }) => {
/* The hit chart you can spin, tilt, pinch and tap. It draws the same field, from the same numbers, as the flat chart in field.js, so every dot sits on the same spot.
   Tap a ball for its numbers, and it flies there on the chart: the streak and the growing ball are the ones from the watch, every hit runs on the same clock so a hard one looks hard, and its shadow runs along the grass. Replay, in the same little box, plays it in the 3D park.
   Copied word for word into cagenight/app.js, between its own markers. Needs FIELD's ground(), spotAt() and YARDS. No 3D library, so it runs on any phone with a screen. */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, RAD = Math.PI / 180, SLOWMO = 1.35, NEAR = 4;
/* The five hardest are gold and the five farthest are blue. One that's in both is half and half, and every other hit is white. */
const GOLD = [245, 166, 35], SKY = [96, 165, 250], PALE = [226, 234, 246], hue = h => h.hard ? GOLD : h.far ? SKY : PALE, ink = (c, a = 1, w = 0) => `rgba(${c.map(v => Math.round(mix(v, 255, w))).join()},${+a.toFixed(3)})`;
/* The drawn field turned into plain shapes, in feet, so it can be seen from anywhere. */
function shapes(Y) {
  if (Y.shapes) return Y.shapes; const out = [], stack = [{}];
  for (const m of ground(Y).matchAll(/<(\/?)(\w+)([^>]*?)\/?>/g)) {
    if (m[1]) { stack.pop(); continue; } const a = { ...stack.at(-1) }; for (const x of m[3].matchAll(/([\w-]+)="([^"]*)"/g)) a[x[1]] = x[2]; if (m[2] === "g") { stack.push(a); continue; }
    if (a.stroke === "#8d99a6" || a.stroke === "#f2c81e") continue;   /* the fences stand up, further down */
    let l = []; if (m[2] === "circle") l = [Array.from({ length: 40 }, (_, i) => [+a.cx + a.r * Math.cos(i * Math.PI / 20), +a.cy + a.r * Math.sin(i * Math.PI / 20)])];
    else if (m[2] === "rect") { const x = +a.x, y = +a.y, w = +a.width, h = +a.height, [, cx, cy] = a.transform.match(/[-\d.]+/g).map(Number), q = Math.SQRT1_2; l = [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([u, v]) => [cx + (u - cx - v + cy) * q, cy + (u - cx + v - cy) * q])]; }
    else l = bend(a.d);
    if (a.fill && a.fill !== "none") out.push({ l, c: a.fill }); if (a.stroke) out.push({ l: l.flatMap(p => wide(p, a["stroke-width"] / 2, /z\s*$/i.test(a.d))), c: a.stroke });
  }
  return Y.shapes = out;
}
/* A path's straight and curved pieces as points. Only the kinds of piece field.js uses. */
function bend(d) {
  const T = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)/gi), out = []; let p = null, x = 0, y = 0, c = "", i = 0; const n = () => +T[i++], to = (a, b) => p.push([x = a, y = b]);
  while (i < T.length) {
    if (/[a-z]/i.test(T[i])) c = T[i++]; if (c === "Z") { [x, y] = p[0]; continue; } if (c === "M") { out.push(p = []); to(n(), n()); c = "L"; } else if (c === "L") to(n(), n()); else if (c === "H") to(n(), y); else if (c === "V") to(x, n()); else if (c === "h") to(x + n(), y); else if (c === "v") to(x, y + n());
    else if (c === "Q") { const [a, b] = [x, y], u = n(), v = n(), e = n(), f = n(); for (let k = 1; k <= 8; k++) { const t = k / 8, s = 1 - t; to(s * s * a + 2 * s * t * u + t * t * e, s * s * b + 2 * s * t * v + t * t * f); } }
    else if (c === "A") { const r = n(); i += 2; const big = n(), way = n(), a = x, b = y, e = n(), f = n(), dx = (a - e) / 2, dy = (b - f) / 2, h = dx * dx + dy * dy, k = (big === way ? -1 : 1) * Math.sqrt(Math.max(0, r * r / h - 1)), ox = k * dy + (a + e) / 2, oy = -k * dx + (b + f) / 2, s = Math.atan2(b - oy, a - ox); let g = Math.atan2(f - oy, e - ox) - s; if (way && g < 0) g += 2 * Math.PI; if (!way && g > 0) g -= 2 * Math.PI; for (let q = 1; q <= 40; q++) to(ox + r * Math.cos(s + g * q / 40), oy + r * Math.sin(s + g * q / 40)); }
    else throw new Error("spin: " + c);
  }
  return out;
}
/* A line with a width, as four sided pieces lying on the grass. */
function wide(p, h, shut) { const o = [], q = shut ? [...p, p[0]] : p; for (let i = 1; i < q.length; i++) { const [a, b] = q[i - 1], [c, d] = q[i], l = Math.hypot(c - a, d - b); if (l < .01) continue; const u = (c - a) / l * h, v = (d - b) / l * h; o.push([[a - u - v, b - v + u], [c + u - v, d + v + u], [c + u + v, d + v - u], [a - u + v, b - v - u]]); } return o; }
/* Fences as [x, y] runs: the outfield, then the ones along each side with the backstop between them. */
function walls(Y) { const F = [], on = (s, l) => l.map(([a, o]) => [s * (a + o) * Math.SQRT1_2, (a - o) * Math.SQRT1_2]); for (let i = 0; i < Y.q.length; i += 2) F.push(spotAt(Y.q[i], Y.q[i + 1])); return { F, side: [F[0], ...on(-1, Y.l), ...Y.back, ...on(1, Y.r).reverse(), F.at(-1)] }; }

/* The camera goes around a spot on the grass. yaw 0 looks out to center field, pitch 90 looks straight down, and up slides the picture down the screen, in pixels. */
function lens(v, W, H) {
  const sy = Math.sin(v.yaw * RAD), cy = Math.cos(v.yaw * RAD), sp = Math.sin(v.pitch * RAD), cp = Math.cos(v.pitch * RAD), f = Math.min(W, H) * 1.7, mid = H / 2 + (v.up || 0), see = (x, y, z = 0) => { x -= v.x; y -= v.y; const r = x * cy - y * sy, a = x * sy + y * cy; return [r, a * sp + z * cp, v.dist + a * cp - z * sp]; }, flat = ([a, b, d]) => [W / 2 + f * a / d, mid - f * b / d, d];
  return { f, mid, see, flat, aim: (x, y, z) => { const a = x * sy + y * cy; return [x * cy - y * sy, a * sp + z * cp, a * cp - z * sp]; }, at: (x, y, z) => flat(see(x, y, z)), grass: (px, py) => { const a = (px - W / 2) / f, b = (mid - py) / f, dz = b * cp - sp, t = v.dist * sp / -dz; if (dz > -.03) return null; const r = a * t, g = -v.dist * cp + t * (cp + b * sp); return [v.x + r * cy + g * sy, v.y - r * sy + g * cy]; } };
}
/* As close as it can be with all of these points in the picture. */
function frame(pts, yaw, pitch, W, H, pad = [26, 16, 12, 16]) {
  const v = { yaw, pitch, x: pts.reduce((a, q) => a + q[0], 0) / pts.length, y: Y0(pts), dist: 400, up: 0 }, w = W - pad[1] - pad[3], h = H - pad[0] - pad[2];
  for (let n = 0; n < 24; n++) {
    const L = lens(v, W, H); let a = 1e9, b = -1e9, c = 1e9, d = -1e9, near = 1e9; for (const p of pts) { const q = L.see(...p); near = Math.min(near, q[2]); const s = L.flat([q[0], q[1], Math.max(4, q[2])]); a = Math.min(a, s[0]); b = Math.max(b, s[0]); c = Math.min(c, s[1]); d = Math.max(d, s[1]); }
    const big = Math.max((b - a) / w, (d - c) / h), k = v.dist / L.f, dx = ((a + b) / 2 - (pad[3] + w / 2)) * k, low = (c + d) / 2 - (pad[0] + h / 2), dy = pitch > 60 ? -low * k : 0, s = Math.sin(yaw * RAD), o = Math.cos(yaw * RAD);
    v.x += (dx * o + dy * s) * .8; v.y += (-dx * s + dy * o) * .8; if (pitch <= 60) v.up -= low * .8; v.dist = clamp(v.dist * mix(1, big, .85), 30, 4000); if (near < v.dist * .12) v.dist += v.dist * .12 - near;
  }
  return v;
}
const Y0 = p => p.reduce((a, q) => a + q[1], 0) / p.length;
/* One hit's way through the air, ending on its own spot. No angle read: along the ground. */
function arc(h) { if (h.arc) return h.arc; const F = h.fly(), k = F.ft ? h.ft / F.ft : 0, p = F.path.map(([x, y, z]) => [x * k, y * k, h.up == null ? .3 : z]); p.push([...spotAt(h.deg, h.ft), 0]); return h.arc = { p, secs: F.secs, turn: h.up == null || F.back == null ? -9 : F.back * RAD * 6 / 20, top: Math.max(...p.map(q => q[2])) }; }
const kindOf = u => u == null ? "" : u < 10 ? "Grounder" : u < 25 ? "Line drive" : u < 50 ? "Fly ball" : "Pop-up";

const ICON = big => `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${big ? "M4 4l12 12M16 4L4 16" : "M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"}"/></svg>`, swap = (b, big) => { b.innerHTML = ICON(big); b.setAttribute("aria-label", big ? "Close" : "Full screen"); };
let S = null;   /* the one chart on the page: its picture, where it's looked at from, and the hit that's picked */
const still = () => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
/* Puts the chart in place of the flat one in host. hits: { mph, up, deg, ft, when, hard, far, fly }, hard and far being 1 to 5 for one in that top five. replay: what the button does. ready: called once a picked hit has landed, so the park can be got ready. The same chart drawn again keeps its view. */
function spin(host, Y, hits, { key = "", label = "", back = true, replay = null, ready = null } = {}) {
  if (!host || !hits.length) return; const sign = key + "|" + Y.n + "|" + hits.map(h => [h.mph, h.up, h.deg, h.ft].join()).join(";");
  if (S && S.sign === sign) { if (!S.big) host.append(S.box); host.classList.add("on"); Object.assign(S, { host, replay, ready }); size(); return S; } if (S?.big) shut();
  const probe = document.createElement("canvas").getContext?.("2d"); if (!probe) return;
  const box = document.createElement("div"); box.className = "spin3"; box.innerHTML = `<div class="spv"><canvas tabindex="0" role="application" aria-label="${label.replace(/"/g, "&quot;")} Tap a ball for its numbers. The left and right arrows go from hit to hit."></canvas><p class="sph">Tap a ball for its numbers</p><div class="spb" role="status" hidden></div></div><p class="spk">${[["h", "Hardest 5", h => h.hard], ["f", "Farthest 5", h => h.far], ["b", "Both", h => h.hard && h.far], ["", "The rest", h => !h.hard && !h.far]].filter(([, , f]) => hits.some(f)).map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join("")}</p><div class="spc"><button data-spin="above">Above</button><button data-spin="plate">Behind plate</button><button data-spin="side">Side</button><button data-spin="big" class="ic" aria-label="Full screen">${ICON(0)}</button></div>`;
  for (const h of hits) h.c = hue(h); const order = [...hits].sort((a, b) => !!(a.hard || a.far) - !!(b.hard || b.far) || (b.hard || b.far || 0) - (a.hard || a.far || 0));   /* No. 1 on top */
  S = { sign, host, box, cv: box.querySelector("canvas"), Y, hits, order, replay, ready, W: walls(Y), mode: "above", back, v: null, go: null, sel: null, t0: 0, raf: 0, big: false, fingers: new Map() }; host.append(box); host.classList.add("on"); hold(S); size(); return S;
}
/* A hit seen from the side fills the picture, however short it was, with a little grass around it. */
const near1 = h => { const a = arc(h), k = Math.max(h.ft, 45), o = [[0, -5, 0], [...spotAt(h.deg, k * 1.08), 0], [...spotAt(h.deg - 40, k * .5), 0], [...spotAt(h.deg + 40, k * .5), 0]]; for (let i = 0; i < a.p.length; i += 8) o.push(a.p[i]); return o; };
const pts3 = () => { const { W, hits, mode, sel } = S; if (sel && mode === "side") return near1(sel); const o = [...W.F, ...W.side].map(([x, y]) => [x, y, 0]); for (const h of hits) { const a = arc(h); o.push(a.p.at(-1)); if (mode !== "above" && (!sel || h === sel || a.top < 60)) o.push(a.p.reduce((b, q) => q[2] > b[2] ? q : b)); } return o; };
const poses = m => m === "above" ? [0, 89.9] : m === "plate" ? [0, S.big ? 38 : 27] : [(S.sel ? S.sel.deg : 0) - 90, 10];
function size() {
  if (!S) return; const b = S.box.querySelector(".spv"), w = b.clientWidth, h = b.clientHeight; if (!w || !h) return; const d = Math.min(globalThis.devicePixelRatio || 1, 2); if (S.w === w && S.h === h && S.d === d) return dirty();
  Object.assign(S, { w, h, d }); S.cv.width = Math.round(w * d); S.cv.height = Math.round(h * d); look(S.mode, true);
}
/* Goes to one of the set views, smoothly unless told not to. */
function look(mode, now) {
  if (!S?.w) return; S.mode = mode; const [yaw, pitch] = poses(mode), to = frame(pts3(), yaw, pitch, S.w, S.h, S.big ? [150, 28, 20, 28] : [mode === "above" ? 26 : S.sel ? Math.min(S.h * .52, S.box.querySelector(".spb").offsetHeight + 28) : 40, 24, 10, 24]); S.fit = to.dist; for (const b of S.box.querySelectorAll("[data-spin]")) if (b.dataset.spin !== "big") b.setAttribute("aria-pressed", String(b.dataset.spin === mode));
  if (now || !S.v || still()) { S.v = { ...to }; S.go = null; } else { const from = { ...S.v }; while (from.yaw - to.yaw > 180) from.yaw -= 360; while (from.yaw - to.yaw < -180) from.yaw += 360; S.go = { from, to, at: 0 }; } place(); dirty();
}
function pick(h, near = []) {
  if (!S) return; S.sel = h; S.t0 = 0; S.done = !h || still(); const b = S.box.querySelector(".spb"); const tip = S.box.querySelector(".sph"); tip.hidden = !h || near.length < 2; if (!tip.hidden) tip.textContent = `${near.length} balls here. Tap again for the next, or pinch to spread them`; b.hidden = !h;
  if (h) { b.style.setProperty("--c", ink(h.c)); b.innerHTML = `<div><p><b>${h.mph.toFixed(1)}</b> mph<small>Exit velo</small></p><p><b>${Math.round(h.ft)}</b> ft<small>Distance</small></p></div><span>${[h.up == null ? "" : `${kindOf(h.up)}, ${Math.round(h.up)}°`, [h.hard && `No. ${h.hard} hardest`, h.far && `No. ${h.far} farthest`].filter(Boolean).join("<br>"), h.when].filter(Boolean).join("<br>")}</span>${S.replay && h.up != null ? `<button data-spin="replay"><svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>Replay</button>` : ""}`; if (S.mode === "side") look("side"); if (S.v) { meet(h); place(); } } dirty();
}
/* The box sits in the top right corner, or the top left when the ball is coming down right under it. */
function place() { const h = S.sel, b = S.box.querySelector(".spb"); if (!h || !S.v) return; const e = lens(S.go?.to || S.v, S.w, S.h).at(...spotAt(h.deg, h.ft), 0); b.classList.toggle("lf", e[0] > S.w - b.offsetWidth - 22 && e[1] < b.offsetHeight + 22); }
/* Zoomed in with home plate out of the picture: ease back until the whole flight is in it. */
function meet(h) { if (S.mode === "side" || S.go) return; const L = lens(S.v, S.w, S.h), seen = p => { const [x, y, d] = L.at(...p); return d > NEAR && x > 8 && x < S.w - 8 && y > 8 && y < S.h - 8; }, p = arc(h).p; if (seen(p[0]) && seen(p.at(-1)) && seen(p[p.length >> 1])) return; const to = frame([[0, -4, 0], ...p.filter((_, i) => i % 8 === 0), p.at(-1)], S.v.yaw, S.v.pitch, S.w, S.h, [40, 24, 16, 24]); to.dist = Math.max(to.dist, Math.min(S.v.dist, S.fit || 1e9)); if (still()) S.v = to; else S.go = { from: { ...S.v }, to, at: 0 }; }
const dirty = () => { if (S && !S.raf) S.raf = requestAnimationFrame(paint); };
const step = d => { if (S) pick(S.hits[S.sel ? (S.hits.indexOf(S.sel) + d + S.hits.length) % S.hits.length : 0]); };

/* ---------- drawing ---------- */
function paint(now) {
  const s = S; if (!s) return; s.raf = 0; if (!s.box.isConnected) return; const g = s.cv.getContext("2d"), { w, h, d } = s; if (!w) return; let more = false;
  if (s.go) { s.go.at ||= now; const u = clamp((now - s.go.at) / 650, 0, 1), e = u * u * (3 - 2 * u); for (const k of ["yaw", "pitch", "x", "y", "dist", "up"]) s.v[k] = mix(s.go.from[k], s.go.to[k], e); if (u < 1) more = true; else s.go = null; }
  g.setTransform(d, 0, 0, d, 0, 0); const v = s.v, L = lens(v, w, h), tilt = clamp((84 - v.pitch) / 34, 0, 1), Y = s.Y, scale = clamp(Math.sqrt((s.fit || v.dist) / v.dist), .8, 2) * (s.big ? 1.15 : 1);
  /* sky and ground, only once it's tilted enough to see them */
  const hz = v.pitch > 60 ? -h : L.mid - L.f * Math.tan(v.pitch * RAD); g.fillStyle = "#0b1a30"; g.fillRect(0, 0, w, h); if (hz > -h * .6) { const k = g.createLinearGradient(0, hz - h * .7, 0, hz); k.addColorStop(0, "#0a1628"); k.addColorStop(1, "#24507a"); g.fillStyle = k; g.fillRect(0, 0, w, Math.max(0, hz)); const q = g.createLinearGradient(0, hz, 0, hz + h * .5); q.addColorStop(0, "#24507a"); q.addColorStop(.08, "#1a3a58"); q.addColorStop(.4, "#10263c"); q.addColorStop(1, "#0b1a30"); g.fillStyle = q; g.fillRect(0, hz, w, h); }
  const lay = (l, c, z = 0) => { g.fillStyle = c; g.beginPath(); for (const p of l) trace(g, L, p, z); g.fill(); };
  const B = shapes(Y); lay(B[0].l, B[0].c); lay(B[1].l, B[1].c); g.save(); g.beginPath(); for (const p of B[1].l) trace(g, L, p, 0); g.clip(); for (let y = 10; y < 420; y += 40) lay([[[-320, y], [320, y], [320, y + 20], [-320, y + 20]]], "rgba(255,255,255,.045)"); g.restore();   /* mowed */
  for (const x of B.slice(2)) lay(x.l, x.c);
  fences(g, L, s.W, Y, tilt);
  /* how far the fence is, as on the flat chart */
  g.font = `600 ${s.big ? 14 : 11}px "DM Sans",Barlow,sans-serif`; g.textAlign = "center"; g.fillStyle = "#cdd8ea"; g.strokeStyle = "rgba(10,22,40,.75)"; g.lineWidth = 3; g.lineJoin = "round"; for (const [a, f, o] of [[Y.q[0], Y.q[1], -1], [0, Y.q[Y.q.indexOf(0) + 1], 0], [Y.q.at(-2), Y.q.at(-1), 1]]) { const [x, y] = spotAt(a, f + 7), e = L.see(x, y, 9 * tilt); if (e[2] < 30) continue; const [px, py] = L.flat(e); g.strokeText(f, px + o * 8, py); g.fillText(f, px + o * 8, py); }
  const sel = s.sel;
  if (tilt > .02) for (const x of s.hits) if (x !== sel) line(g, L, arc(x).p, ink(x.c, tilt * (sel ? .16 : x.hard || x.far ? .75 : .34)), sel ? 1.2 : x.hard || x.far ? 2.1 : 1.3);
  for (const x of s.order) { if (x === sel) continue; const e = L.see(...spotAt(x.deg, x.ft), 0); if (e[2] < NEAR) continue; const [px, py] = L.flat(e); g.globalAlpha = sel ? .6 : 1; dot(g, px, py, x, scale, v.pitch); g.globalAlpha = 1; }
  if (sel) more = flyBall(g, L, s, now, tilt, scale) || more;
  if (more) dirty();
}
/* A ball on the grass. A top five one is bigger, and shows its number once there's room. */
function dot(g, x, y, h, scale, pitch) {
  const top = h.hard || h.far, r = (top ? 6.1 : 4) * scale, sq = clamp(Math.sin(pitch * RAD) * 1.25, .5, 1); disc(g, x, y, r + 1.3, "#0a1628", pitch); disc(g, x, y, r, ink(h.c, 1, top ? 0 : .75), pitch);
  if (h.hard && h.far) { g.fillStyle = ink(SKY); g.beginPath(); g.ellipse(x, y, r, r * sq, 0, -Math.PI / 2, Math.PI / 2); g.fill(); } if (top && r > 7.6) { g.fillStyle = "#0a1628"; g.font = `700 ${Math.round(r * 1.35)}px "DM Sans",Barlow,sans-serif`; g.textAlign = "center"; g.fillText(top, x, y + r * .47); }
}
const disc = (g, x, y, r, c, pitch) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r * clamp(Math.sin(pitch * RAD) * 1.25, .5, 1), 0, 0, 7); g.fill(); };
/* One shape, cut off where it would pass behind the camera. */
function trace(g, L, p, z) {
  const q = p.map(a => L.see(a[0], a[1], a[2] ?? z)), o = []; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], A = a[2] >= NEAR, B = b[2] >= NEAR; if (A) o.push(a); if (A !== B) { const t = (NEAR - a[2]) / (b[2] - a[2]); o.push(a.map((v, n) => mix(v, b[n], t))); } }
  if (o.length < 3) return; o.forEach((a, i) => { const [x, y] = L.flat(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
}
function line(g, L, p, c, w, from = 0, to = p.length - 1) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); let up = true; const n = Math.max(1, Math.floor((to - from) / 36)); for (let i = from; ; i = Math.min(to, i + n)) { const e = L.see(...p[i]); if (e[2] < NEAR) up = true; else { const [x, y] = L.flat(e); up ? g.moveTo(x, y) : g.lineTo(x, y); up = false; } if (i >= to) break; } g.stroke(); }
function fences(g, L, W, Y, tilt) {
  const tall = Y.base > 80 ? 8 : 4, run = (l, h, c, top, w) => { for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [x, y] = l[i]; g.fillStyle = c; g.beginPath(); trace(g, L, [[a, b, 0], [x, y, 0], [x, y, h], [a, b, h]], 0); g.fill(); } line(g, L, l.map(([x, y]) => [x, y, h]), top, w); };
  run(W.side, 4, "rgba(141,153,166,.16)", "#8d99a6", 1); run(W.F, tall, `rgba(22,68,48,${(.9 * tilt).toFixed(2)})`, "#f2c81e", 2.4);
}
/* The picked hit. Same look as on the watch, plus a shadow that softens and slides away as the ball climbs. */
function flyBall(g, L, s, now, tilt, scale) {
  const x = s.sel, A = arc(x), p = A.p, last = p.length - 1; s.t0 ||= now; const u = s.done ? 1 : clamp((now - s.t0) / 1000 / (A.secs * SLOWMO), 0, 1), i = Math.max(1, Math.round(u * last)), [bx, by, bz] = p[i], c = x.c; if (u >= 1 && !s.done) { s.done = true; s.hitAt = now; setTimeout(() => S === s && s.sel === x && s.ready?.(), 700); }
  const under = p.map(([a, b]) => [a, b, 0]); line(g, L, under, "rgba(0,0,0,.34)", 3 * scale, 0, i);
  if (u < 1) { const N = 26; let a = L.see(...p[0]); for (let k = 1; k <= N; k++) { const q = k / N, b = L.see(...p[Math.round(i * q)]); if (a[2] > NEAR && b[2] > NEAR) { const [ax, ay] = L.flat(a), [cx, cy] = L.flat(b); for (const [w, col] of [[(2.6 + 7 * q) * scale, ink(c, .3 * q)], [(1 + 2.8 * q) * scale, ink(c, .9 * q, .55 * q)]]) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(ax, ay); g.lineTo(cx, cy); g.stroke(); } } a = b; } }
  else { g.save(); g.setLineDash([.1, 7]); line(g, L, p, "rgba(255,255,255,.92)", 2.7 * Math.min(1.3, scale)); g.restore(); }
  /* the shadow falls a little to one side, more the higher the ball is */
  const S1 = L.see(bx + bz * .22, by - bz * .16, 0), grow = 1 + 1.25 * Math.min(1.7, bz / 65) * clamp(Math.sin(s.v.pitch * RAD), .25, 1), r = 5.6 * scale * grow;
  if (u < 1 && S1[2] > NEAR) { const [sx, sy] = L.flat(S1), soft = clamp(bz / 90, 0, 1), sr = r * (1.05 + soft * .55), k = g.createRadialGradient(0, 0, sr * (.55 - .45 * soft), 0, 0, sr); k.addColorStop(0, `rgba(0,0,0,${(.6 - .26 * soft).toFixed(2)})`); k.addColorStop(1, "rgba(0,0,0,0)"); g.save(); g.translate(sx, sy); g.scale(1, clamp(Math.sin(s.v.pitch * RAD) * 1.1, .28, 1)); g.fillStyle = k; g.beginPath(); g.arc(0, 0, sr, 0, 7); g.fill(); g.restore(); }
  const e = L.see(bx, by, bz); let more = u < 1; if (e[2] < NEAR) return more; const [px, py] = L.flat(e);
  if (u < 1) ball(g, L, px, py, r, headed(p, i, x.deg), u * A.secs * A.turn);
  else { const k = still() ? 1 : clamp((now - (s.hitAt || 0)) / 550, 0, 1); if (k < 1) { more = true; g.strokeStyle = ink(c, .8 * (1 - k), .4); g.lineWidth = 2.5; g.beginPath(); g.ellipse(px, py, 6 + 26 * k, (6 + 26 * k) * clamp(Math.sin(s.v.pitch * RAD), .3, 1), 0, 0, 7); g.stroke(); } for (const [m, a] of [[2.9, .22], [2, .35]]) disc(g, px, py, 5 * scale * m, ink(c, a), s.v.pitch); disc(g, px, py, 6.9 * scale, "#fff", s.v.pitch); dot(g, px, py, { ...x, c: x.hard || x.far ? c : [120, 140, 170] }, .84 * scale, s.v.pitch); }
  if (tilt > .5 && u >= 1 && A.top > 8) { const q = p.reduce((a, b) => b[2] > a[2] ? b : a), t = L.see(...q); if (t[2] > NEAR) { const [tx, ty] = L.flat(t), f = L.at(q[0], q[1], 0); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(tx, ty); g.lineTo(f[0], f[1]); g.stroke(); g.setLineDash([]); g.font = `600 ${s.big ? 15 : 12}px "DM Sans",Barlow,sans-serif`; g.textAlign = "center"; g.lineWidth = 3; g.strokeStyle = "rgba(10,22,40,.8)"; g.fillStyle = "#fff"; g.strokeText(`${Math.round(A.top)} ft high`, tx, ty - 9); g.fillText(`${Math.round(A.top)} ft high`, tx, ty - 9); } }
  return more;
}
/* The seam, once round, as points on a ball of size 1: [across the way it flies, along it, up]. */
const SEAM = Array.from({ length: 73 }, (_, i) => { const t = i / 36 * Math.PI, x = .75 * Math.cos(t) + .25 * Math.cos(3 * t), y = .75 * Math.sin(t) - .25 * Math.sin(3 * t), z = .866 * Math.sin(2 * t); return [(x + y) * Math.SQRT1_2, (y - x) * Math.SQRT1_2, z]; });
/* How the seam lies in the picture once the ball has turned this far: [right, up, away from the eye]. It turns end over end along the way it's going, about a level line across that way,
   so it looks right from every side. A ball hit in the air backs up as it flies, the way a bat really sends it, and a topped one rolls forward. How fast goes by that hit's own worked-out backspin,
   slowed down 20 times so an eye can follow it: twice the spin turns twice as fast. */
const headed = (p, i, deg) => { const a = p[Math.max(0, i - 1)], b = p[i], x = b[0] - a[0], y = b[1] - a[1]; return Math.hypot(x, y) > .01 ? Math.atan2(x, y) / RAD : deg; };
function seam(L, deg, turn) {
  const tx = Math.sin(deg * RAD), ty = Math.cos(deg * RAD), c = Math.cos(turn), s = Math.sin(turn);
  return SEAM.map(([a, b, z]) => { const f = b * c - z * s; return L.aim(a * ty + f * tx, f * ty - a * tx, b * s + z * c); });
}
function ball(g, L, x, y, r, deg, turn) {
  const k = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); k.addColorStop(0, "#fff"); k.addColorStop(.7, "#eef1f5"); k.addColorStop(1, "#aab4c2"); g.fillStyle = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (r < 4) return;
  const q = seam(L, deg, turn); g.strokeStyle = "#d33"; g.lineCap = "round";
  for (let i = 1; i < q.length; i++) { const [a, b, d] = q[i - 1], [e, f, h] = q[i], near = -(d + h) / 2; if (near < .08) continue; g.lineWidth = Math.max(.9, r * .13) * (.55 + .45 * near); g.beginPath(); g.moveTo(x + a * r, y - b * r); g.lineTo(x + e * r, y - f * r); g.stroke(); }
}

/* ---------- fingers ---------- */
function hold(s) {
  const cv = s.cv, F = s.fingers, xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let was = null, moved = 0, t = 0;
  const two = () => { const [a, b] = [...F.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, a: Math.atan2(b[1] - a[1], b[0] - a[0]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; };
  cv.addEventListener("pointerdown", e => { F.set(e.pointerId, xy(e)); if (F.size === 1) { moved = 0; t = e.timeStamp; } else moved = 99; was = F.size === 2 ? two() : null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener("pointermove", e => {
    if (!F.has(e.pointerId)) return; const [a, b] = F.get(e.pointerId), [x, y] = xy(e); F.set(e.pointerId, [x, y]); if (!s.v) return;
    if (F.size === 1) { moved += Math.hypot(x - a, y - b); if (moved < 9) return; s.go = null; s.v.yaw = s.v.yaw + (x - a) * .45; if (s.big || e.pointerType === "mouse") s.v.pitch = clamp(s.v.pitch + (y - b) * .4, 3, 89.9); free(s); }
    else if (F.size === 2 && was) { s.go = null; const n = two(); zoom(s, n.d / was.d, was.m, n.m); let g = (n.a - was.a) / RAD; if (g > 180) g -= 360; if (g < -180) g += 360; if (Math.abs(g) < 40) s.v.yaw -= g; was = n; free(s); }
    dirty();
  });
  const up = e => { const had = F.delete(e.pointerId); was = null; if (had && e.type === "pointerup" && moved < 9 && !F.size && e.timeStamp - t < 600) tap(s, ...xy(e)); };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  for (const n of ["touchstart", "touchmove"]) cv.addEventListener(n, e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); cv.addEventListener("gesturestart", e => e.preventDefault());
  cv.addEventListener("wheel", e => { if (!s.big && !e.ctrlKey) return; e.preventDefault(); s.go = null; zoom(s, Math.exp(-e.deltaY * .0016), xy(e), xy(e)); free(s); dirty(); }, { passive: false });
  cv.addEventListener("keydown", e => { const k = { ArrowRight: () => step(1), ArrowLeft: () => step(-1), Enter: () => s.sel && pick(s.sel), "+": () => zoom(s, 1.25, [s.w / 2, s.h / 2], [s.w / 2, s.h / 2]), "-": () => zoom(s, .8, [s.w / 2, s.h / 2], [s.w / 2, s.h / 2]) }[e.key]; if (k) { e.preventDefault(); k(); dirty(); } });
  s.box.addEventListener("click", e => { const b = e.target.closest("[data-spin]"); if (!b) return; e.stopPropagation(); const k = b.dataset.spin; if (k === "big") s.big ? leave() : grow(); else if (k === "replay") s.replay?.(s.sel); else look(k); });
}
const free = s => { for (const b of s.box.querySelectorAll('[aria-pressed="true"]')) b.setAttribute("aria-pressed", "false"); if (s.mode === "side") s.mode = "own"; else if (s.mode !== "above" || s.v.pitch < 80) s.mode = "own"; };
/* The spot on the grass under the fingers stays under them. */
function zoom(s, k, from, to) { const v = s.v, a = lens(v, s.w, s.h).grass(...from); v.dist = clamp(v.dist / k, (s.fit || 400) * .14, (s.fit || 400) * 1.35); const b = lens(v, s.w, s.h).grass(...to); if (a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 400) { v.x = clamp(v.x + a[0] - b[0], -260, 260); v.y = clamp(v.y + a[1] - b[1], -80, 460); } }
/* The nearest dot to the finger, or the nearest arc once they show. Tapping a bunch again goes to the next one in it. */
function tap(s, x, y) {
  const L = lens(s.v, s.w, s.h), l = s.hits.map(h => { const e = L.see(...spotAt(h.deg, h.ft), 0); let d = 1e9; if (e[2] > NEAR) { const [a, b] = L.flat(e); d = Math.hypot(a - x, b - y); } if (s.v.pitch < 70) { const p = arc(h).p; for (let i = 0; i < p.length; i += 6) { const q = L.see(...p[i]); if (q[2] < NEAR) continue; const [a, b] = L.flat(q); d = Math.min(d, Math.hypot(a - x, b - y) * 1.5 + 6); } } return { h, d }; }).sort((a, b) => a.d - b.d);
  if (l[0].d > 30) return pick(null); const near = l.filter(q => q.d <= Math.min(30, l[0].d + 9)).map(q => q.h), i = near.indexOf(s.sel); pick(near[(i + 1) % near.length], near);
}
/* ---------- full screen ---------- */
function grow() { const o = document.createElement("div"); o.className = "spbig"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Hit chart"); document.body.append(o); o.append(S.box); S.big = o; S.box.classList.add("full3"); swap(S.box.querySelector('[data-spin="big"]'), true); document.documentElement.style.overflow = "hidden"; const m = S.mode; if (m === "own") S.mode = "plate"; if (S.back) try { history.pushState({ spin: 1 }, ""); } catch (e) {} size(); o.querySelector("canvas").focus({ preventScroll: true }); }
function shut() { if (!S?.big) return false; const o = S.big; S.big = false; S.box.classList.remove("full3"); swap(S.box.querySelector('[data-spin="big"]'), false); if (S.host.isConnected) S.host.append(S.box); o.remove(); document.documentElement.style.overflow = ""; if (S.mode === "own") S.mode = "plate"; size(); return true; }
const leave = () => { const b = S?.back && history.state?.spin; shut(); if (b) history.back(); };
const isBig = () => !!S?.big, now3 = () => S;
globalThis.addEventListener?.("resize", () => size()); globalThis.addEventListener?.("popstate", e => { if (S?.back && !e.state?.spin) shut(); }); globalThis.addEventListener?.("keydown", e => { if (e.key === "Escape" && S?.big) leave(); });
return { shapes, lens, frame, arc, spin, look, pick, step, seam, shut, isBig, now3 };
})(FIELD);
/*<SPIN*/
const yardOf = FIELD.yardOf, onChart = h => h.up != null && real(h) && dir(h) != null;
/* The longest hit on each size of field, so every card there is the same height. */
const yardHigh = () => { const top = new Map(), of_ = new Map(db.players.map(p => [p.id, yardOf(lvlOf(p)).k])); for (const h of db.hits) if (of_.has(h.p) && onChart(h)) { const k = of_.get(h.p); top.set(k, Math.max(top.get(k) || 0, fly(h).ft)); } return Y => top.get(Y.k) || 0; };
function sprayPic(hs, lvl, small, high = yardHigh()) {
  const h = hs.filter(onChart), Y = yardOf(lvl); return FIELD.chart(Y, h.map(x => [fly(x).deg, fly(x).ft]), { high: high(Y), small, label: `Hit chart on ${Y.n}. ${h.length ? `The farthest went ${r0(Math.max(...h.map(x => fly(x).ft)))} feet.` : "Nothing to show here."}` });
}
const cutBar = (l, n, name) => `<div class="kcut" role="img" aria-label="${name}: ${l.map(x => `${x.n} ${x.k.toLowerCase()}`).join(", ")}">${n ? l.filter(x => x.n).map(x => `<i class="${x.c}" style="flex:${x.n}"></i>`).join("") : "<i></i>"}</div>`, cutKey = (l, n) => `<div class="kkey" style="--n:${l.length}">${l.map(x => `<span><i class="${x.c}"></i><b>${n >= ENOUGH ? pct(x.n / n) : x.n}</b><br>${x.k}</span>`).join("")}</div>`;
const dayPick = (days, D) => days.length > 1 ? `<div class="kdays" role="group" aria-label="Which night">${days.map(d => `<button data-kday="${d}" aria-pressed="${D === d}">${d === localDay(Date.now()) ? "Tonight" : dayName(d)}</button>`).join("")}<button data-kday="" aria-pressed="${!D}">All nights</button></div>` : "";
function S_kids() {
  const days = nightDays(), D = kidsDay === "" ? "" : days.includes(kidsDay) ? kidsDay : days[0]; if (D == null) { kidOpen = null; return `<header><button class="back" data-tab="progress">Progress</button><h1>Every kid</h1></header>${looking() ? `<div class="msg ask" role="status">${link.state === "ok" ? "<b>Nothing is shared yet</b>Ask the other coach to tap Share all on this page, on their phone. Then it fills in by itself." : link.state === "no" ? "<b>This account was turned away</b>Sign out under Setup, then in again." : link.state === "wait" ? "<b>Waiting for a signal</b>The kids show up as soon as there is one." : "<b>Getting the kids</b>The first time takes a few seconds."}</div>` : `<p class="dim">No hits yet. Every kid gets a card here after their first one.</p>`}`; }
  const one = kidOpen && player(kidOpen); if (one) return kidCard(one, D, days);
  if (kidsView === "group") return S_group(days);
  const all = kidCards(D), L = [...new Set(all.map(x => x.lvl))].sort((a, b) => lvlAt(a) - lvlAt(b) || a.localeCompare(b)), at = L.includes(kidsLvl) ? kidsLvl : "", n = l => l.reduce((a, x) => a + x.hs.length + x.other, 0), G = L.filter(l => !at || l === at), high = yardHigh();
  const card = x => `<button class="kc" data-kc="${x.p.id}"><span class="kt"><strong>${esc(x.p.name)}</strong>${x.best ? `<em>New best</em>` : ""}</span><span class="km"><b>${r1(x.S.top)}</b><small>mph, hardest</small></span>${sprayPic(x.hs, x.lvl, true, high)}${cutBar(x.S.kinds, x.S.ang, "Off the bat")}<span class="kf"><u><b>${x.S.n}</b>${x.S.n === 1 ? "hit" : "hits"}</u><u><b>${r1(x.S.avg)}</b>average</u><u><b>${x.S.far == null ? "--" : r0(x.S.far)}</b>ft, farthest</u></span><span class="kj ${x.jump ? jumpCls(x.jump) : "none"}">${x.jump ? `<b>${jumpSay(x.jump)}</b> mph since ${dayName(x.jump.from)}` : x.days.length > 1 ? "Too few hits to compare" : "First night"}</span></button>`;
  const group = l => {
    const K = all.filter(x => x.lvl === l), most = f => K.filter(x => f(x) != null).sort((a, b) => f(b) - f(a))[0], top = most(x => x.S.top), far = most(x => x.S.far), J = K.filter(x => x.jump).sort((a, b) => b.jump.by - a.jump.by), best = J.find(x => x.jump.by > 0), max = Math.max(1, ...J.flatMap(x => [x.jump.a, x.jump.b])), tile = (b, k, w) => `<div><small>${k}</small><b>${b}</b><span>${w}</span></div>`, w = v => Math.max(6, (v / max) * 100);
    return `<section class="lvlg" style="--lv:${lvlTint(l)}"><div class="lvh"><b>${esc(l)}</b><span>${plural(K.length, "kid", "kids")}, ${plural(n(K), "hit", "hits")}<br>Hit charts on ${yardOf(l).n}</span>${l === NOLVL && !guest() ? `<button data-act="setlevels">Set levels</button>` : ""}</div>
    <div class="tops3">${tile(`${r1(top.S.top)}<i>mph</i>`, "Hardest", esc(top.p.name))}${far ? tile(`${r0(far.S.far)}<i>ft</i>`, "Farthest, est.", esc(far.p.name)) : tile("--", "Farthest", "not read")}${best ? tile(`+${r1(best.jump.by)}<i>mph</i>`, "Biggest jump", esc(best.p.name)) : tile(`${r1(avg(K.map(x => x.S.avg)))}<i>mph</i>`, "Average hit", "all of them")}</div>
    ${J.length ? `<div class="jumps"><p class="jh"><b>Progress</b><span>Average mph, each kid against their own ${D ? "last" : "first"} night</span></p>${J.map(x => `<button data-kc="${x.p.id}"><strong>${esc(x.p.name)}</strong><span class="jb"><i style="width:${w(x.jump.a)}%"></i><i class="now" style="width:${w(x.jump.b)}%"></i></span><span class="jn"><u>${r1(x.jump.a)}</u> to <b>${r1(x.jump.b)}</b><small>${dayName(x.jump.from)} to ${dayName(x.jump.to)}</small></span><em class="${jumpCls(x.jump)}">${jumpSay(x.jump)}</em></button>`).join("")}${J.length < K.length ? `<p class="dim small">${plural(K.length - J.length, "kid shows", "kids show")} up here after a second night.</p>` : ""}</div>` : `<p class="jumps dim small">Progress starts after a second night.</p>`}
    <div class="wall">${K.map(card).join("")}</div></section>`;
  };
  return `<header><button class="back" data-tab="progress">Progress</button><h1>Every kid</h1></header>${kidTabs()}${dayPick(days, D)}${L.length > 1 ? `<div class="kdays klv" role="group" aria-label="Which level">${["", ...L].map(l => `<button data-klv="${esc(l)}" style="--lv:${l ? lvlTint(l) : "#f5a623"}" aria-pressed="${at === l}">${l ? esc(l) : "Everybody"}</button>`).join("")}</div>` : ""}
  ${G.map(group).join("")}<p class="kkey dim" style="--n:4">${BANDS.map(([k], i) => `<span><i class="${KC[i]}"></i>${k}</span>`).join("")}</p>${otherCoach()}`;
}
/* ---------- one night against another ----------
   A whole level, Minors, Majors or High school, on two nights side by side. A group's average moves just because other kids showed up, so the change is only worked out from the kids who hit on both
   nights, each held against their own hits and each counting the same, however many balls they hit. Everybody who came is shown too, and said to be just that. */
const kidTabs = () => `<div class="kdays ktab">${seg("kview", kidsView, [["group", "League"], ["cards", "Players"]], "The league or each player")}</div>`;
const nightNums = hs => { const ang = hs.filter(h => h.up != null); return { n: hs.length, avg: avg(hs.map(h => h.mph)), noise: spread(hs.map(h => h.mph)) / hs.length, luck: ang.length ? (q => q * (1 - q) / ang.length)(ang.filter(GOOD).length / ang.length) : 0, top: Math.max(...hs.map(h => h.mph)), good: ang.length >= FEW ? ang.filter(GOOD).length / ang.length : null }; };
function levelPair(l, A, B) {   /* no level: the whole league, every level together. No first night: just how the one night went */
  const kids = db.players.filter(p => !l || lvlOf(p) === l).map(p => {
    const all = of(p.id).filter(h => sess(h.s)), on = d => all.filter(h => kidsWhen(h) === d), b0 = on(B), a0 = on(A); if (!a0.length && !b0.length) return null;
    const ball = mainBall(b0.length ? b0 : a0), same_ = h => sess(h.s).ball === ball, a = a0.filter(same_), b = b0.filter(same_), both = a.length >= FEW && b.length >= FEW;
    return { p, a: a.length ? nightNums(a) : null, b: b.length ? nightNums(b) : null, was: !!a0.length, now: !!b0.length, both, jump: both ? gainOf([...a, ...b], B) : null };
  }).filter(Boolean).sort((x, y) => x.p.name.localeCompare(y.p.name));
  const same = kids.filter(k => k.both), of_ = (l, side, f) => { const v = l.map(k => k[side] && k[side][f]).filter(v => v != null); return v.length ? avg(v) : null; }, angs = same.filter(k => k.a.good != null && k.b.good != null);
  /* Good and bad swings alone move an average a little, more so with few kids or few balls. A change only counts once it's clearly bigger than that. */
  const real_ = (l, f, e, least) => { if (!l.length) return false; const d = avg(l.map(k => k.b[f] - k.a[f])), err = Math.sqrt(l.reduce((s, k) => s + k.a[e] + k.b[e], 0)) / l.length; return Math.abs(d) >= least && Math.abs(d) >= 2 * err; };
  return { l, kids, same, was: kids.filter(k => k.was), now: kids.filter(k => k.now), sure: real_(same, "avg", "noise", 1), sureGood: real_(angs, "good", "luck", .05), avg: same.length ? [of_(same, "a", "avg"), of_(same, "b", "avg")] : null, top: same.length ? [of_(same, "a", "top"), of_(same, "b", "top")] : null, good: angs.length ? [of_(angs, "a", "good"), of_(angs, "b", "good")] : null, all: [of_(kids, "a", "avg"), of_(kids, "b", "avg")] };
}
const wayOf = (d, sure) => !sure ? "eq" : d > 0 ? "up" : "dn", sgn = d => `${d >= 0 ? "+" : "-"}${r1(Math.abs(d))}`, GAL = { up: "M12 3l9 10h-5.5v8h-7v-8H3z", dn: "M12 21l-9-10h5.5V3h7v8H21z", eq: "M3 8h18v3.4H3zM3 13.6h18V17H3z" }, arrow = w => `<svg class="ga ${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="${GAL[w]}"/></svg>`;
function S_group(days) {
  const head = `<header><button class="back" data-tab="progress">Progress</button><h1>Every kid</h1></header>${kidTabs()}`, one = days.length < 2;
  let [A, B] = pairOf; if (!days.includes(B) || B === days.at(-1)) B = days[0]; if (!days.includes(A) || A >= B) A = days[days.indexOf(B) + 1]; if (one) A = ""; pairNow = B;
  const L = [...new Set(kidCards("").map(x => x.lvl))].sort((a, b) => lvlAt(a) - lvlAt(b) || a.localeCompare(b)).map(l => levelPair(l, A, B)).filter(g => g.kids.length), G = L.length > 1 ? [levelPair("", A, B), ...L] : L, at = L.length > 1 && L.some(g => g.l === kidsLvl) ? kidsLvl : "", a_ = A && dayName(A), b_ = dayName(B), tint = l => l ? lvlTint(l) : "#f5a623";
  const pick = (id, on, list, name) => `<label><span>${name}</span><select id="${id}">${list.map(d => `<option value="${d}" ${d === on ? "selected" : ""}>${dayName(d)}</option>`).join("")}</select></label>`;
  const pickers = one ? "" : `<div class="kdays gpick">${pick("gfrom", A, days.filter(d => d < B), "First night")}<i aria-hidden="true">to</i>${pick("gto", B, days.slice(0, -1), "Next night")}</div>`;
  const tile = g => { const d = g.avg && g.avg[1] - g.avg[0], w = g.avg ? wayOf(d, g.sure) : ""; return `<button data-klv="${at === g.l ? "" : esc(g.l)}" style="--lv:${tint(g.l)}" aria-pressed="${at === g.l}"><strong>${esc(g.l || "League")}</strong>${one ? `<b>${r1(g.all[1])}<i>mph</i></b><small>average, ${plural(g.now.length, "kid", "kids")}</small>` : g.avg ? `${arrow(w)}<b>${sgn(d)}<i>mph</i></b><small>${plural(g.same.length, "kid", "kids")} on both nights</small>` : `<b class="no">--</b><small>nobody on both nights</small>`}</button>`; };
  const row = (name, v, f, max, d) => { const w = x => Math.max(8, Math.min(100, x / max * 100)); return `<div class="gm"><p><b>${name}</b><em class="${d.w}">${d.t}</em></p>${[[a_, v[0], ""], [b_, v[1], "now"]].map(([n, x, c]) => `<div class="gb ${c}"><span>${n}</span><i><u style="width:${w(x)}%"></u></i><b>${f(x)}</b></div>`).join("")}</div>`; };
  const names = (l, c, t) => l.length ? `<p class="gw_ ${c}"><b>${t}</b>${l.map(k => `<button data-kc="${k.p.id}">${esc(k.p.name)}</button>`).join("")}</p>` : "";
  const sect = g => {
    const n = g.same.length, d = n && g.avg[1] - g.avg[0], w = n ? wayOf(d, g.sure) : "", hi = n && Math.max(...g.top) * 1.04, list = one ? g.now : g.same, ends = list.flatMap(k => one ? [k.b.avg] : [k.a.avg, k.b.avg]), most = Math.max(1, ...ends), lo = Math.max(0, Math.min(...ends) - 6), at_ = v => (v - lo) / Math.max(1, most + 2 - lo) * 100, few = g.kids.filter(k => k.was && k.now && !k.both);
    const angs = g.now.filter(k => k.b?.good != null), big = one ? `<div class="trio">${[[g.now.length, g.now.length === 1 ? "kid" : "kids"], [r1(g.all[1]), "mph, average hit"], [angs.length ? pct(avg(angs.map(k => k.b.good))) : "--", "good angles"]].map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join("")}</div>` : n ? `<div class="gbig ${w}">${arrow(w)}<div><b>${sgn(d)}<i>mph</i></b><span>${w === "up" ? "Hitting it harder" : w === "dn" ? "Not hitting it as hard" : Math.abs(d) < 1 ? "About the same" : "Too close to call"}</span><small>${n === 1 ? `Only ${esc(g.same[0].p.name)} was there both nights, so this is one kid, not the group` : `The ${n} kids who were there both nights, against their own first night`}${w === "eq" && Math.abs(d) >= 1 ? ". A change this size can be just good and bad swings" : ""}</small></div></div>` : `<div class="gbig none"><div><span>No progress to show yet</span><small>Nobody here has ${FEW} hits or more on both nights. Pick two other nights, or wait for the next one.</small></div></div>`;
    const ms = n ? row("Average hit", g.avg, x => r1(x), hi, { w, t: `${sgn(d)} mph` }) + row("Hardest hit", g.top, x => r1(x), hi, { w: "eq", t: `${sgn(g.top[1] - g.top[0])} mph` }) + (g.good ? row("Good angles", g.good, pct, 1, (q => ({ w: wayOf(q, g.sureGood), t: `${q >= 0 ? "+" : "-"}${Math.abs(q)} points` }))(r0(g.good[1] * 100) - r0(g.good[0] * 100))) : "") : "";
    /* the league goes level by level, a level goes kid by kid, and a tap opens either one */
    const came = L.filter(x => x.all[1] != null), top = Math.max(1, ...came.map(x => x.all[1])) * 1.04, levels = g.l || !came.length ? "" : `<div class="geach glev"><p class="jh"><b>Level by level</b><span>Average mph on ${b_}, everybody who came</span></p>${came.map(x => `<button data-klv="${esc(x.l)}" style="--lv:${lvlTint(x.l)}"><strong>${esc(x.l)}</strong><span class="gl"><i style="width:${x.all[1] / top * 100}%"></i><small>${plural(x.now.length, "kid", "kids")}</small></span><em>${r1(x.all[1])}</em></button>`).join("")}</div>`;
    const each = !g.l && L.length > 1 ? levels : list.length ? `<div class="geach"><p class="jh"><b>Each player</b><span>Average mph. Tap a name to open it</span></p>${list.map(k => { const y = at_(k.b.avg), x = one ? y : at_(k.a.avg), q = one ? 0 : k.b.avg - k.a.avg, w = one ? "eq" : wayOf(q, k.jump?.real); return `<button data-kc="${k.p.id}"><strong>${esc(k.p.name)}</strong><span class="gd" role="img" aria-label="${one ? "" : `${r1(k.a.avg)} to `}${r1(k.b.avg)} mph">${one ? "" : `<i class="${w}" style="left:${Math.min(x, y)}%;width:${Math.abs(x - y)}%"></i><u style="left:${x}%"></u>`}<u class="now" style="left:${y}%"></u></span><em class="${w}">${one ? r1(k.b.avg) : sgn(q)}</em></button>`; }).join("")}${one ? "" : `<p class="gkey dim small"><span><u></u>${a_}</span><span><u class="now"></u>${b_}</span></p>`}</div>` : "";
    const every = !one && g.all[0] != null && g.all[1] != null ? `<p class="gall"><b>Everybody who came</b><span>${plural(g.was.length, "kid", "kids")} averaged ${r1(g.all[0])} on ${a_}, and ${plural(g.now.length, "kid", "kids")} averaged ${r1(g.all[1])} on ${b_}.${g.was.length === n && g.now.length === n ? "" : " Different kids came, so that part isn't progress."}</span></p>` : "";
    return `<section class="lvlg gsec" style="--lv:${tint(g.l)}"><div class="lvh"><b>${esc(g.l || "League")}</b><span>${one ? `${plural(g.now.length, "kid", "kids")} on ${b_}` : `${plural(g.was.length, "kid", "kids")} on ${a_}, ${g.now.length} on ${b_}`}</span>${g.l === NOLVL && !guest() ? `<button data-act="setlevels">Set levels</button>` : ""}</div><div class="gbody">${big}${ms ? `<div class="gms">${ms}</div>` : ""}${each}
    ${one || !g.l && L.length > 1 ? "" : `<div class="gwho"><p class="jh"><b>Who was there</b></p>${names(g.same, "both", "Both nights")}${names(few, "few", "Both, but too few hits")}${names(g.kids.filter(k => k.was && !k.now), "one", `Only ${a_}`)}${names(g.kids.filter(k => !k.was && k.now), "one", `Only ${b_}`)}</div>`}${every}</div></section>`;
  };
  return `${head}${pickers}${one ? `<div class="msg ok"><b>Progress starts after a second night</b>For now, this is how ${b_} went.</div>` : ""}${G.length > 1 ? `<div class="gtiles" role="group" aria-label="The league or one level">${G.map(tile).join("")}</div>` : ""}${G.filter(g => !at || g.l === at).map(sect).join("")}<p class="dim small">The league here is every kid who has hit on a hit night. Good angles are balls that leave the bat between 8 and 32 degrees.${one ? "" : " Green and red are for changes bigger than good and bad swings usually make."}</p>${otherCoach()}`;
}
/* On a kid's own card: the same average beside the kids at their level and the whole league, on the same night and with the same ball. No places and no names. */
function fitIn(x, at) {
  const K = kidCards(at).filter(k => k.ball === x.ball), M = K.filter(k => k.lvl === x.lvl), rows = [[x.p.name, x.S.avg, "", lvlTint(x.lvl)], ...(M.length > 1 ? [[x.lvl, avg(M.map(k => k.S.avg)), `${M.length} kids`, lvlTint(x.lvl)]] : []), ...(K.length > M.length && K.length > 1 ? [["League", avg(K.map(k => k.S.avg)), `${K.length} kids`, "#f5a623"]] : [])], top = Math.max(...rows.map(r => r[1])) * 1.04;
  return `<!--card--><div class="lab"><b>In the league</b><span>Average mph, ${at ? dayName(at) : "all nights"}</span></div><div class="geach glev">${rows.length > 1 ? rows.map(([n, v, k, c], i) => `<div style="--lv:${c}" class="${i ? "" : "me_"}"><strong>${esc(n)}</strong><span class="gl"><i style="width:${v / top * 100}%"></i><small>${k}</small></span><em>${r1(v)}</em></div>`).join("") : `<p class="dim small">Nobody else to set beside this one yet.</p>`}</div><button class="full" data-fit="${esc(x.lvl)}">See all of ${x.lvl === NOLVL ? "the league" : esc(x.lvl)}</button>`;
}
/* George's tour lives with the kids' pages, so there is one copy of the video, and it never goes through sw.js, which can't hand an iPhone a video in pieces. */
const TOUR = "https://cagenight-cards.web.app/";
/* The kid's chart that spins, put over the flat one after each draw. The same five hardest and five farthest as everywhere else. */
function spinner() {
  const e = $("#app [data-spinner]"); if (!e) return; const p = player(e.dataset.spinner), D = kidsDay ?? nightDays()[0], x = kidCards(kidCards(D).some(k => k.p === p) ? D : "").find(k => k.p === p); if (!x) return; const at = kidCards(D).some(k => k.p === p) ? D : "", s = "day:" + at, no = by => new Map(best(p.id, s, by).map(q => [q.h.id, q.no])), hard = no("hard"), far = no("far");
  try { SPIN.spin(e, yardOf(x.lvl), x.hs.filter(onChart).map(h => ({ id: h.id, mph: h.mph, up: h.up, deg: fly(h).deg, ft: fly(h).ft, hard: hard.get(h.id) || 0, far: far.get(h.id) || 0, when: at ? "" : dayName(kidsWhen(h)), fly: () => fly(h) })), { key: p.id + s, label: $("svg", e).getAttribute("aria-label"), back: false, replay: q => { const h = db.hits.find(h => h.id === q.id); SPIN.shut(); if (h) oneHit(p.id, s, h, q.hard || q.far); } }); window.CageTour?.near(e, { history: false, video: TOUR + "tour.mp4", poster: TOUR + "tour.webp" }); } catch (err) { log("Hit chart: " + err.message); e.classList.remove("on"); $(".spin3", e)?.remove(); }
}
/* The whole card: the same parts as the page a parent gets, with the kid's own nights to hold it up against. */
function kidCard(p, D, days) {
  const mine = [...new Set(of(p.id).filter(h => sess(h.s)).map(kidsWhen))].sort().reverse(), at = mine.includes(D) ? D : "", x = kidCards(at).find(x => x.p === p), K = kidCards(D), i = K.findIndex(k => k.p === p), step = (k, t) => `<button data-kc="${K[(i + k + K.length) % K.length].p.id}">${t}</button>`, head = `<header><button class="back" data-kc="">${kidsView === "group" ? "League" : "Players"}</button><h1>${esc(p.name)}</h1></header>`; if (!x) return `${head}<p class="dim">No hits yet.</p>`;
  const S = x.S, A = cardSum(x.every), solo = x.days.length < 2, tile = (b, k, t) => `<div><b>${b}</b><span>${k}</span><small>${t}</small></div>`, vs = t => solo ? "the one to beat" : at ? t : "", N = x.days.map(d => ({ d, S: cardSum(x.every.filter(h => kidsWhen(h) === d)) })), show = N.slice(-6), lo = Math.min(...show.map(n => n.S.avg)) - 4, hi = Math.max(...show.map(n => n.S.avg));
  return `${head}${dayPick(mine, at)}
  <!--card--><p class="klvl" style="--lv:${lvlTint(x.lvl)}"><span>${esc(x.lvl)}</span></p><div class="velo">${r1(S.top)}</div><p class="vl">mph, ${at ? `hardest on ${dayName(at)}` : "hardest ever"}${x.best ? ` <b>New best!</b>` : at && !solo ? `. Best ever: ${r1(A.top)}` : ""}</p>
  <div class="trio four">${tile(S.n, S.n === 1 ? "hit" : "hits", solo ? "first night" : at ? `${A.n} all together` : `over ${x.days.length} nights`)}${tile(S.ang ? pct(S.good / S.ang) : "--", "at a good angle", S.ang ? at && !solo && A.ang ? `all nights ${pct(A.good / A.ang)}` : `${S.good} of ${S.ang}` : "no angles read")}${tile(r1(S.avg), "average mph", vs(`all nights ${r1(A.avg)}`))}${tile(S.far == null ? "--" : `${r0(S.far)} ft`, "farthest, est.", S.far == null ? "not read" : vs(A.far == null ? "" : `best ever ${r0(A.far)} ft`))}</div>${x.other ? `<p class="dim small">${plural(x.other, "hit", "hits")} with a different ball ${x.other === 1 ? "isn't" : "aren't"} mixed in.</p>` : ""}
  ${x.jump ? `<!--card--><div class="jcard ${jumpCls(x.jump)}"><b>${jumpSay(x.jump)}</b><span>mph on average since ${dayName(x.jump.from)}<small>${r1(x.jump.a)} to ${r1(x.jump.b)}. Hardest ${r1(x.jump.top[0])} to ${r1(x.jump.top[1])}. ${x.jump.real ? "That's more than good and bad swings make." : "Good and bad swings can make that much difference."}</small></span></div>` : ""}
  ${fitIn(x, at)}
  ${x.hs.some(onChart) ? `<!--card--><div class="lab"><b>Where they went</b><span>On ${yardOf(x.lvl).n}</span></div><div class="spin" data-spinner="${p.id}">${sprayPic(x.hs, x.lvl)}</div><p class="dim small">Tap a ball for its numbers and a replay. Pinch to zoom in, and drag sideways to spin it.</p>` : S.fair ? `<!--card--><div class="lab"><b>Where they went</b></div>` : ""}${S.fair ? `${cutBar(S.zones, S.fair, "Fair balls")}${cutKey(S.zones, S.fair)}<p class="dim small">Fair balls only. ${S.foul ? `${S.foul} more would have been foul.` : "None would have been foul."}</p>` : ""}
  ${S.ang ? `<!--card--><div class="lab"><b>How they hit it</b></div>${cutBar(S.kinds, S.ang, "Off the bat")}${cutKey(S.kinds, S.ang)}` : ""}
  ${N.length > 1 ? `<!--card--><div class="lab"><b>Night by night</b><span>Average mph</span></div><div class="kbars">${show.map(n => `<div><b>${r1(n.S.avg)}</b><i style="height:${Math.round(14 + (n.S.avg - lo) / (hi - lo) * 58)}%"></i>${dayName(n.d)}</div>`).join("")}</div>` : ""}
  <button class="full" data-kid="${p.id}" data-on="${at}">What went well, and what to work on</button>${sortKey(p.id, at)}${K.length > 1 && i >= 0 ? `<div class="row knext">${step(-1, "Last kid")}${step(1, "Next kid")}</div>` : ""}`;
}
/* Kids with no level, sorted in one place: a tap each. */
function setLevels() {
  const K = db.players.filter(p => !p.o && (levelling.has(p.id) || lvlOf(p) === NOLVL && of(p.id).length)); for (const p of K) levelling.add(p.id);
  sheet(`<h2 style="margin-top:0">What level are they?</h2>${K.map(p => `<div class="lset"><b>${esc(p.name)}</b><div class="chips">${["Rookies", "Minors", "Majors", "High school"].map(l => `<button type="button" data-lset="${p.id}|${l}" aria-pressed="${lvlOf(p) === l}">${l}</button>`).join("")}</div></div>`).join("")}<div class="row"><button type="button" class="go" data-act="shut">Done</button></div>`, shut);
}
const levelling = new Set();
/* Which of these kids the other coach can see, and one way to share the rest. Nothing goes until he says yes to a sheet that lists who and what. */
const unshared = () => guest() || practice || framed || !link.on ? [] : db.players.filter(p => !p.o && !teamOf(p)?.on && of(p.id).length);
/* A text with a link straight to this page. It opens in any browser, asks for the same sign-in as always, and holds nothing about a kid. */
const KIDLINK = "#kids", looking = () => location.hash === KIDLINK && guest(), kidLink = () => (G.NEW || "") + "/" + KIDLINK, textCoach = () => `<a class="full tcoach" href="sms:?${isApple ? "&" : ""}body=${encodeURIComponent(`Here's every kid's numbers from the cage: ${kidLink()} Sign in with your Gmail.`)}">Text the other coach the link<small>Opens your texts with it ready. You pick who and send it.</small></a><button class="txt full" data-act="kidlink">Copy the link instead</button>`;
const otherCoach = () => { const U = unshared(), all = db.players.filter(p => of(p.id).length).length; return guest() ? `<p class="dim small">These are the kids the other coach has shared, and any you added.</p>` : U.length ? `<div class="did plain kshare"><span><b>The other coach sees ${all - U.length} of these ${all} kids</b><small>${plural(U.length, "kid isn't", "kids aren't")} on a shared team.</small></span><button data-act="sharekids">Share all</button></div>${teams().some(t => t.on) ? textCoach() : ""}` : link.on && teams().some(t => t.on) && all ? `<p class="dim small">The other coach sees all of these kids too.</p>${textCoach()}` : ""; };
function shareKids() {
  const U = unshared(); if (!U.length) return; const T = new Set(U.map(teamOf).filter(Boolean)), more = db.players.filter(p => T.has(teamOf(p)) && !U.includes(p)), all = [...U, ...more].map(p => esc(p.name)).join(", ").replace(/, (?=[^,]*$)/, " and ");
  sheet(`<h2 style="margin-top:0">Share every kid with the other coach?</h2><p>They'll see ${all}, and you'll both see every hit either of you records for them.</p><p><b>This goes online:</b> each kid's name as you typed it, age, bat, and all their hits so far.</p><p><b>This stays on your phone:</b> birth dates, and everything about a bat except USA or USSSA.</p><p class="dim">Only the accounts let in to Cage Night can open it. Parents still see only their own kid. ${U.some(p => !teamOf(p)) ? "Kids with no team go on one named for their level, like Minors. " : ""}You can stop any time under Team, and that erases it online.</p>${btns("Share them all")}`, () => {
    const V = unshared().filter(p => U.includes(p)); for (const p of V) if (!teamOf(p)) { const l = lvlOf(p), name = l === NOLVL ? "Cage nights" : l, t = teams().find(t => same(t.name, name)); p.team = teamId(t?.o ? name + " 2" : name); }
    for (const t of new Set(V.map(teamOf))) if (t && !t.on) { t.on = 1; delete t.o; } link.state = ""; save(); shut(); draw(); round();
  });
}
let recapAt = null, prog = "night";
const nightAt = (p, at) => { const t = turns(p), [a, n] = at ? at.split("#") : [], s = t.find(x => x.id === a); return s ? (n && of(p, at).length ? at : a) : t.at(-1)?.id; };
const recapNight = p => nightAt(p, recapAt);
/* Every session, and under it each round when there's more to it than one round. */
function pickNight(id, p, at) {
  const t = turns(p), o = [...t].reverse().flatMap(x => { const n = day(x.start) + (t.filter(y => day(y.start) === day(x.start)).length > 1 ? ", " + new Date(x.start).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : ""), R = roundsOf(p, x.id); return [[x.id, n], ...(R.length > 1 || R.length && R[0].hs.length < of(p, x.id).length ? R.map(r => [x.id + "#" + r.id, `${n}, round ${r.no} (${plural(r.hs.length, "hit", "hits")})`]).reverse() : [])]; });
  return o.length > 1 ? `<label><span>Session</span><select id="${id}">${o.map(([v, n]) => `<option value="${v}" ${v === at ? "selected" : ""}>${n}</option>`).join("")}</select></label>` : "";
}
const recapText = (c, s) => [`${c.name}, ${day(s.start)}: ${plural(c.n, "hit", "hits")}, hardest ${r1(c.top)} mph${c.far == null ? "" : `, farthest about ${r0(c.far)} ft`}.`, c.early ? "" : "What went well:\n" + c.well.map(t => "- " + t).join("\n"), c.past, c.work && !c.early ? "To work on: " + c.work : "", c.goal ? "Goal for next time: " + c.goal : ""].filter(Boolean).join("\n\n");
function recapBox(p) {
  const at = recapNight(p.id), c = at && recap(p.id, at); if (!c) return "";
  const pick = pickNight("recapnight", p.id, at);
  const facts = `<div class="trio"><div><b>${c.n}</b><span>${c.n === 1 ? "hit" : "hits"}</span></div><div><b>${r1(c.top)}</b><span>hardest, mph</span></div><div><b>${c.far == null ? "--" : r0(c.far) + " ft"}</b><span>farthest, est.</span></div></div>`;
  const [sid, nid] = at.split("#"), hs = of(p.id, at), Rn = [...new Set(hs.map(h => h.n || ""))], one = ownNight(sess(sid)) && Rn.length === 1 && Rn[0], marks = new Set(hs.map(h => batKey(h, p)).filter(Boolean)).size;
  const bat = !ownNight(sess(sid)) ? `<p class="dim small">Bat: ${esc(batSum(hs, p))}. The other coach's phone recorded this, so a bat gets marked there.</p>`
    : `<div class="ask"><span>${marks > 1 ? "Bats" : "Bat"}: <b>${esc(batSum(hs, p))}</b></span><button class="txt" data-batnight="${sid}">Mark by bucket</button>${marks > 1 ? "" : batChips(p, batOne(hs, p), `${sid}|${p.id}|${nid || "*"}`)}</div>`;
  const most = Math.max(1, ...c.kinds.map(k => k[1])), bars = c.angles ? `<div class="kinds">${c.kinds.map(([k, q]) => `<span>${k}</span><i><em style="width:${q / most * 100}%"></em></i><b>${q}</b>`).join("")}</div>` : "";
  const warm = ownNight(sess(sid)) ? `<p class="deg"><span>Cage temperature: <b>${sess(sid).temp ? `${sess(sid).temp}°` : "not marked"}</b></span><button class="txt" data-temp="${sid}">${sess(sid).temp ? "Change" : "Add"}</button></p>` : "";
  return `<h2>How ${esc(p.name)} did</h2>${pick}${facts}${warm}${bat}${one ? `<button class="txt full" data-whose="${one}">Wrong kid? Move this round</button>` : ""}${c.early ? `<p>${plural(FEW - c.n, "more hit", "more hits")} and this says how it went.</p>` : `${bars}<h3>What went well</h3><ul class="well">${c.well.map(x => `<li>${esc(x)}</li>`).join("")}</ul><h3>Against ${esc(p.name)}'s own past ${at.includes("#") ? "rounds" : "nights"}</h3><p>${esc(c.past)}</p><h3>One thing to work on</h3><p>${esc(c.work)}</p>${c.goal ? `<p class="goal"><b>Goal for next time</b>${esc(c.goal)}</p>` : ""}<div class="row"><button data-act="recapcopy">Copy this recap</button></div>`}${mayText() ? `<button class="full${p.web ? " go" : ""}" data-parent="${p.id}|${pageDay(sid)}">${p.web ? `Text ${esc(p.name)}'s stats to a parent` : `Ask ${esc(p.name)}'s parent about sharing these`}</button>` : ""}`;
}
/* ---------- the coaches' recap ----------
   One night, all the kids, worked out here from the saved hits. It's for the coaches: it isn't in the TV view, a watch or a kid's page. Mirroring the phone still shows it, so the buttons that open it say so.
   Kids are never ranked against each other. "Improved the most" is each kid against their own last night, and the one whose change is the hardest to put down to luck.
   A change only counts with FAIR hits on both nights and a gap of SURE standard errors: with 18 kids who didn't change at all, somebody still gets named on about 1 night in 20. */
const FAIR = 15, SURE = 3; let recapDay = null;
const nightDays = () => [...new Set(db.hits.map(h => sess(h.s)).filter(Boolean).map(s => localDay(s.start)))].sort().reverse();
const mainBall = hs => { const c = {}; for (const h of hs) { const b = (sess(h.s) || {}).ball; c[b] = (c[b] || 0) + 1; } return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; };
function coachNight(day) {
  const when = h => localDay((sess(h.s) || {}).start || h.t), K = [];
  for (const p of db.players) {
    const mine = of(p.id).filter(h => sess(h.s)), night = mine.filter(h => when(h) === day); if (!night.length) continue; const ball = mainBall(night), same = h => sess(h.s).ball === ball;
    const hs = night.filter(same).sort((a, b) => a.t - b.t), old = mine.filter(h => same(h) && when(h) < day), days = [...new Set(old.map(when))].sort(), last = [...days].reverse().find(d => old.filter(h => when(h) === d).length >= FAIR), was = last ? old.filter(h => when(h) === last) : [];
    const v = hs.map(h => h.mph), ang = hs.filter(h => h.up != null), good = ang.filter(GOOD).length, x = { p, hs, all: night.length, last, first: !old.length, was, top: Math.max(...v), avg: avg(v), ang: ang.length, good, up: [] };
    if (old.length >= FEW && x.top > Math.max(...old.map(h => h.mph))) x.best = Math.max(...old.map(h => h.mph));
    if (last && hs.length >= FAIR) {
      const t = apart(v, was.map(h => h.mph)), d = x.avg - avg(was.map(h => h.mph)); if (t >= SURE && d >= 1) x.up.push({ k: "speed", t, a: avg(was.map(h => h.mph)), b: x.avg, na: was.length, nb: hs.length });
      const A = was.filter(h => h.up != null), g = A.filter(GOOD).length, q = (g + good) / (A.length + ang.length || 1), z = A.length >= FAIR && ang.length >= FAIR && q > 0 && q < 1 ? (good / ang.length - g / A.length) / Math.sqrt(q * (1 - q) * (1 / A.length + 1 / ang.length)) : 0;
      const tilt = l => (sess(l[0].s).tilt || {}).pitch, moved = tilt(hs) != null && tilt(was) != null && Math.abs(tilt(hs) - tilt(was)) > 2;   /* the R10 sat differently, so the angles can't be held against each other */
      if (z >= SURE && !moved) x.up.push({ k: "angle", t: z, a: g / A.length, b: good / ang.length, ga: g, gb: good, na: A.length, nb: ang.length });
      x.up.sort((a, b) => b.t - a.t); const kindOf = l => { const k = new Set(l.map(h => h.bat || "")); return k.size === 1 ? [...k][0] : ""; }, b1 = kindOf(hs), b2 = kindOf(was); if (b1 && b2 && b1 !== b2) x.bats = [b2, b1];
    }
    const n3 = Math.floor(hs.length / 3); if (n3 >= 8) { const e = v.slice(-n3), b = v.slice(0, n3); if (apart(e, b) >= SURE) x.late = [avg(b), avg(e)]; }
    const f = hs.map(dir).filter(d => d != null && Math.abs(d) <= 45), z3 = [f.filter(d => d < -15).length, f.filter(d => Math.abs(d) <= 15).length, f.filter(d => d > 15).length]; if (hs.length >= FAIR && f.length >= ENOUGH && Math.min(...z3) / f.length >= .2) x.field = z3;
    const m = db.miles?.[p.id], ids = new Set(night.map(h => h.id)); x.mile = m ? Math.max(0, ...Object.keys(m).filter(n => ids.has(m[n])).map(Number)) : 0; K.push(x);
  }
  return K.sort((a, b) => a.p.name.localeCompare(b.p.name));
}
const pct = q => Math.round(q * 100) + "%", upBy = u => u.k === "speed" ? `+${r1(u.b - u.a)} mph` : `${pct(u.a)} to ${pct(u.b)}`, upSay = u => u.k === "speed" ? "harder hit on average" : "of balls at a good angle";
/* The one thing worth saying about a kid tonight, in the order a coach would want it. */
function goodWord(x) {
  if (x.up[0]) return x.up[0].k === "speed" ? `Hit it harder than on ${dayName(x.last)}: ${r1(x.up[0].b)} mph on average, up from ${r1(x.up[0].a)}.` : `Better angles than on ${dayName(x.last)}: ${x.up[0].gb} of ${x.up[0].nb} at a good one, up from ${x.up[0].ga} of ${x.up[0].na}.`;
  if (x.best) return `New personal best, ${r1(x.top)} mph. The old one was ${r1(x.best)}.`; if (x.mile) return `Passed ${x.mile} balls hit.`;
  if (x.hs.length < FEW) return `Only ${plural(x.all, "ball", "balls")} read. More swings next time.`;
  if (x.late) return `Hit it harder at the end than at the start: ${r1(x.late[0])} mph to ${r1(x.late[1])}.`; if (x.ang >= ENOUGH && x.good / x.ang >= .4) return `${x.good} of ${x.ang} came off the bat at a good angle.`;
  if (x.field) return `Used the whole field: ${x.field[0]} left, ${x.field[1]} middle, ${x.field[2]} right.`; return `${plural(x.all, "ball", "balls")} hit, the hardest at ${r1(x.top)} mph.`;
}
const dayName = d => new Date(d + "T12:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
/* What the whole group could work on: only when a third of the kids with enough hits share it. */
function groupNeeds(K) {
  const E = K.filter(x => x.ang >= ENOUGH), low = E.filter(x => x.hs.filter(h => h.up != null && h.up < 10).length / x.ang >= .5), pop = E.filter(x => x.hs.filter(h => h.up >= 50).length / x.ang >= .2), l = [[low, "Get the ball in the air", "hit half their balls or more on the ground. Aim for hard line drives into the back net, above head height."], [pop, "Fewer pop-ups", "sent 1 in 5 or more almost straight up. Aim for the back net, not the top of the cage."]].filter(([w]) => w.length >= 3 && w.length >= E.length / 3).sort((a, b) => b[0].length - a[0].length)[0];
  return { of: E.length, ...(l ? { who: l[0], title: l[1], say: l[2] } : {}) };
}
function coachText(day) { const K = coachNight(day), U = improved(K); return [`Cage Night, ${dayName(day)}: ${plural(K.length, "kid", "kids")}, ${plural(K.reduce((n, x) => n + x.all, 0), "ball", "balls")} hit.`, U.length ? `Improved the most: ${U[0].p.name}, ${upBy(U[0].up[0])} ${upSay(U[0].up[0])}.` : "", K.map(x => `${x.p.name}: ${goodWord(x)}`).join("\n"), groupNeeds(K).title ? `Next time: ${groupNeeds(K).title.toLowerCase()}.` : ""].filter(Boolean).join("\n\n"); }
const improved = K => K.filter(x => x.up.length).sort((a, b) => b.up[0].t - a.up[0].t);
function S_recap() {
  const days = nightDays(), D = days.includes(recapDay) ? recapDay : days[0], top = `<header><button class="back" data-tab="home">Home</button><h1>Coaches' recap</h1></header>`; if (!D) return `${top}<p class="dim">No hits yet. This fills in after the first night.</p>`;
  const K = coachNight(D), U = improved(K), able = K.filter(x => x.last && x.hs.length >= FAIR).length, fresh = K.filter(x => x.first).length, best = K.filter(x => x.best), n = K.reduce((n, x) => n + x.all, 0), G = groupNeeds(K), nm = x => esc(x.p.name);
  const bar = (label, v, w, txt, c) => `<p class="${c}"><span>${label}</span><i><em style="width:${w}%"></em></i><b>${txt}</b></p>`;
  const hero = x => { const u = x.up[0], sp = u.k === "speed", m = sp ? Math.max(u.a, u.b) * 1.02 : 1, w = v => Math.max(4, sp ? (v / m) * 100 : v * 100); return `<button class="imp" data-kid="${x.p.id}"><small>Improved the most</small><strong>${nm(x)}</strong><span class="by"><b>${sp ? upBy(u) : `${pct(u.a)} to ${pct(u.b)}`}</b>${upSay(u)}</span><span class="cmp">${bar(dayName(x.last), u.a, w(u.a), sp ? r1(u.a) : `${u.ga} of ${u.na}`, "old")}${bar(dayName(D), u.b, w(u.b), sp ? r1(u.b) : `${u.gb} of ${u.nb}`, "now")}</span><span class="fine">Against their own last night, ${plural(u.na, "hit", "hits")} then and ${plural(u.nb, "hit", "hits")} now.${x.bats ? ` It was a ${x.bats[1]} bat this time and a ${x.bats[0]} bat then, so some of it could be the bat.` : ""}</span></button>`; };
  const why = able ? `<div class="imp none"><small>Improved the most</small><strong>Nobody stands out yet</strong><span class="fine">${plural(able, "kid has", "kids have")} enough hits on two nights to compare, and no change was bigger than good and bad swings usually make.</span></div>` : `<div class="imp none"><small>Improved the most</small><strong>Starts next time</strong><span class="fine">${fresh === K.length ? "This is everybody's first night" : "No kid has two full nights yet"}. A kid needs ${FAIR} hits on two nights before a change means anything.</span></div>`;
  const T = [], most3 = (l, f) => l.sort((a, b) => f(b) - f(a)).slice(0, 3).sort((a, b) => a.p.name.localeCompare(b.p.name)), left = f => K.filter(x => x !== U[0] && !T.some(t => t.x === x) && f(x)), put = (x, c, tag, big, say) => { if (x !== U[0] && !T.some(t => t.x === x)) T.push({ x, c, tag, big, say }); };
  for (const x of U.slice(1)) put(x, "gold", "Also improved", upBy(x.up[0]), upSay(x.up[0])); for (const x of most3(left(x => x.best), x => x.top - x.best)) put(x, "blue", "New personal best", `${r1(x.top)} mph`, `was ${r1(x.best)}`); for (const x of K) if (x.mile) put(x, "pink", "Milestone", `${x.mile} balls`, "hit so far");
  for (const x of most3(left(x => x.late), x => x.late[1] - x.late[0])) put(x, "coral", "Stronger as it went", `${r1(x.late[0])} to ${r1(x.late[1])}`, "mph, start to end"); for (const x of most3(left(x => x.field), x => Math.min(...x.field) / x.hs.length)) put(x, "purple", "Whole field", x.field.join(", "), "left, middle, right"); for (const x of most3(left(x => x.ang >= FAIR && x.good / x.ang >= .5), x => x.good / x.ang)) put(x, "green", "Great angles", `${x.good} of ${x.ang}`, "at a good angle");
  const A = K.flatMap(x => x.hs).filter(h => h.up != null), kinds = BANDS.map(([k, lo, hi]) => [k, A.filter(h => h.up >= lo && h.up < hi).length]), most = Math.max(1, ...kinds.map(k => k[1]));
  return `${top}${days.length > 1 ? `<label class="dayp"><span>Night</span><select id="recapday">${days.map(d => `<option value="${d}" ${d === D ? "selected" : ""}>${dayName(d)}</option>`).join("")}</select></label>` : ""}
  <div class="trio"><div><b>${K.length}</b><span>${K.length === 1 ? "kid" : "kids"}</span></div><div><b>${n}</b><span>${n === 1 ? "ball hit" : "balls hit"}</span></div><div><b>${best.length}</b><span>${best.length === 1 ? "personal best" : "personal bests"}</span></div></div>
  ${U.length ? hero(U[0]) : why}
  ${T.length ? `<h2>Worth talking about</h2><div class="hl">${T.slice(0, 10).map(t => `<button class="${t.c}" data-kid="${t.x.p.id}"><small>${t.tag}</small><strong>${nm(t.x)}</strong><b>${t.big}</b><span>${t.say}</span></button>`).join("")}</div>` : ""}
  ${A.length >= FAIR ? `<h2>For the whole group</h2>${G.title ? `<p><b>${G.title}.</b> ${G.who.length} of ${G.of} kids ${G.say}</p>` : ""}<div class="kinds">${kinds.map(([k, q]) => `<span>${k}</span><i><em style="width:${q / most * 100}%"></em></i><b>${q}</b>`).join("")}</div>` : ""}
  <h2>A good word for every kid</h2><div class="gw">${K.map(x => `<button data-kid="${x.p.id}"><strong>${nm(x)}</strong><span>${esc(goodWord(x))}${x.first ? ` <em>First night</em>` : ""}</span></button>`).join("")}</div>
  <button class="full cpr" data-act="copyrecap">Copy it as text</button><p class="dim small">Only for coaches. It isn't part of the TV view, a watch or a kid's own page, but mirroring your phone shows whatever is on it. Every kid is held against their own hits, not against each other.</p>`;
}
/* ---------- the kind of hitter ----------
   Every hit a kid has with one ball, read together. It says how many hits it rests on, and calls itself a first look until there are
   LOTS over two nights. A pattern is only named when it's well past luck: 20 hits or more, and a gap of 2 standard errors.
   Speeds with a USA bat and a USSSA bat are never mixed: with both, each gets its own line, and speed by kind of hit waits. */
const LOTS = 40, SOME = 20;
function profile(pid) {
  const now = turns(pid).at(-1), p = player(pid); if (!now || !p) return null;
  const hs = of(pid).filter(h => (sess(h.s) || {}).ball === now.ball), n = hs.length, nights = new Set(hs.map(h => h.s)).size, v = hs.map(h => h.mph);
  const bats = [...BATS, null].map(b => [b, hs.filter(h => (h.bat || null) === b).map(h => h.mph)]).filter(x => x[1].length), one = bats.length === 1;
  const ang = hs.filter(h => h.up != null), aimed = hs.filter(h => dir(h) != null), fair = aimed.filter(h => Math.abs(dir(h)) <= 45);
  const kinds = BANDS.map(([k, lo, hi]) => { const l = ang.filter(h => h.up >= lo && h.up < hi).map(h => h.mph); return { k, n: l.length, v: l }; });
  const zones = [["left", h => dir(h) < -15], ["middle", h => Math.abs(dir(h)) <= 15], ["right", h => dir(h) > 15]].map(([k, f]) => ({ k, n: fair.filter(f).length }));
  const clear = l => { const [a, b] = [...l].sort((x, y) => y.n - x.n); return a.n - b.n >= 2 * Math.sqrt(a.n + b.n) ? a : null; }, says = [];
  if (ang.length >= SOME) { const a = clear(kinds); says.push(a ? `More ${a.k.toLowerCase()} than anything else: ${nOf(a.n, ang.length)}.` : "A mix of grounders, line drives and fly balls. No one kind stands out."); }
  if (fair.length >= SOME) { const a = clear(zones); says.push(a ? `Most fair balls go ${a.k === "middle" ? "up the middle" : `to the ${a.k} side`}: ${nOf(a.n, fair.length)}.` : "Fair balls go all over the field, with no one favorite side."); }
  if (one && ang.length >= SOME) { const l = kinds.slice(0, 3).filter(x => x.n >= FEW).sort((a, b) => avg(b.v) - avg(a.v)), a = l[0], b = l.at(-1); if (l.length > 1 && apart(a.v, b.v) >= 2.5) says.push(`${a.k} come off the bat harder than ${b.k.toLowerCase()}: ${r1(avg(a.v))} mph on average, against ${r1(avg(b.v))}.`); }
  return { name: p.name, n, nights, ball: now.ball, other: of(pid).length - n, first: n < LOTS || nights < 2, early: n < FEW, bats, one, top: Math.max(...v), avg: avg(v), angles: ang.length, good: ang.filter(GOOD).length, kinds, zones, fair: fair.length, foul: aimed.length - fair.length, says, age: p.age };
}
/* A rough guide, only for the ages it was measured at: 51 kids, 9 to 17 and 11 and a half on average, best of three swings off a tee,
   56.1 mph give or take 8.0 (Western Kentucky University, International Journal of Exercise Science abstracts, vol. 16 no. 2). */
const guide = c => c.ball === "Baseball" && c.age >= 10 && c.age <= 13 ? `<p class="dim small"><b>A rough guide:</b> in one study of 51 kids, 11 and a half on average, the best of three swings off a tee averaged 56 mph, and most were between 48 and 64. A whole night's best runs higher than that.</p>` : "";
function fan(c) {
  const at = (a, r) => { const t = a * Math.PI / 180; return `${(100 + r * Math.sin(t)).toFixed(1)} ${(104 - r * Math.cos(t)).toFixed(1)}`; }, most = Math.max(1, ...c.zones.map(z => z.n));
  return `<svg class="fan" viewBox="0 0 200 112" role="img" aria-label="Fair balls: ${c.zones.map(z => `${z.n} ${z.k}`).join(", ")}">${c.zones.map((z, i) => { const a = -45 + i * 30; return `<path d="M${at(a + 1, 6)}L${at(a + 1, 100)}A100 100 0 0 1 ${at(a + 29, 100)}L${at(a + 29, 6)}Z" style="fill-opacity:${(.1 + .75 * z.n / most).toFixed(2)}"/>`; }).join("")}${c.zones.map((z, i) => { const [x, y] = at(-30 + i * 30, 76).split(" "); const dark = z.n / most > .55 ? ` dk` : ""; return `<text x="${x}" y="${+y + 2}" class="q${dark}">${z.n}</text><text x="${x}" y="${+y + 13}" class="${dark}">${z.k}</text>`; }).join("")}</svg>`;
}
function profileBox(p) {
  const c = profile(p.id); if (!c) return "";
  const mine = `<!--card--><div class="lab gear"><b>${esc(p.name)}'s bats</b><button class="txt" data-bats="${p.id}">${batsOf(p).length ? "Edit" : "Add a bat"}</button></div>${batsOf(p).map(b => `<div class="pl"><span><b>${esc(b.n)}</b><small>${esc([b.k, batAbout(b)].filter(Boolean).join(", "))}</small></span></div>`).join("") || `<p class="dim small">Add the one ${esc(p.name)} really uses, with its make, model and size.</p>`}`, head = `${mine}<h2>${esc(p.name)}'s hitting profile</h2>`; if (c.early) return `${head}<p class="dim">${plural(FEW - c.n, "more hit", "more hits")} and this starts.</p>`;
  const none = c.bats.find(b => !b[0]), nb = none ? none[1].length : 0, most = Math.max(1, ...c.kinds.map(k => k.n));
  const from = `${c.first ? "A first look, from" : "From"} ${plural(c.n, "hit", "hits")} ${c.nights === 1 ? "on one night" : `over ${c.nights} nights`}${c.other ? `, ${c.ball.toLowerCase()} only` : ""}.`;
  return `${head}<p class="dim">${from} ${nb === c.n ? "None of them has a bat marked, so this can't say USA or USSSA." : nb ? `${nb} of them ${nb === 1 ? "has" : "have"} no bat marked.` : c.one ? `All with a ${c.bats[0][0]} bat.` : ""}</p>
  ${c.one ? `<div class="trio"><div><b>${r1(c.top)}</b><span>hardest, mph</span></div><div><b>${r1(c.avg)}</b><span>average, mph</span></div><div><b>${c.angles ? `${c.good} of ${c.angles}` : "--"}</b><span>at a good angle</span></div></div>`
    : `<table class="batbox"><tr><th>Bat</th><th>Hardest</th><th>Average</th><th>Hits</th></tr>${c.bats.map(([k, l]) => `<tr><td>${k || "Not marked"}</td><td class="n">${r1(Math.max(...l))}</td><td class="n">${l.length >= FEW ? r1(avg(l)) : "--"}</td><td class="n">${l.length}</td></tr>`).join("")}</table>`}${guide(c)}
  ${c.angles ? `<h3>Off the bat</h3><div class="kinds${c.one ? " four" : ""}">${c.one ? `<u></u><u></u><u>hits</u><u>avg mph</u>` : ""}${c.kinds.map(x => `<span>${x.k}</span><i><em style="width:${x.n / most * 100}%"></em></i><b>${x.n}</b>${c.one ? `<b class="v">${x.n >= 3 ? r1(avg(x.v)) : "--"}</b>` : ""}`).join("")}</div>` : ""}
  ${c.fair >= FEW ? `<h3>Where it goes</h3>${fan(c)}${c.foul ? `<p class="dim small" style="text-align:center">Fair balls only. ${c.foul} more ${c.foul === 1 ? "was" : "were"} foul.</p>` : ""}` : ""}
  ${c.says.length ? `<h3>Patterns so far</h3><ul class="well">${c.says.map(t => `<li>${esc(t)}</li>`).join("")}</ul>${c.first ? `<p class="dim small">Still early. This can change over the next few nights.</p>` : ""}` : `<p class="dim">Patterns get named at ${SOME} hits with an angle and a direction. Until then these are just the numbers.</p>`}`;
}
/* ---------- by bat ----------
   Every hit a kid has with one ball, sorted by the bat it was marked with. Hits with no bat marked are their own line, never guessed.
   It only says one bat is ahead when the gap is well past swing to swing luck, the same test the recap uses, with 10 hits or more on each. */
const TINT = ["#fbbf24", "#60a5fa", "#f472b6", "#c084fc", "#fb923c", "#2dd4bf"], BARE = "#e2e8f0";
let batSeen = null;   /* the one bat whose dots show, or all of them */
function byBat(pid) {
  const now = turns(pid).at(-1), p = player(pid); if (!now || !p) return null;
  const hs = of(pid).filter(h => (sess(h.s) || {}).ball === now.ball), keys = [...new Set([...batsOf(p).map(b => b.id), ...BATS, ...hs.map(h => batKey(h, p)).filter(Boolean)])], tint = k => k ? TINT[keys.indexOf(k) % TINT.length] : BARE;
  const list = [...keys, ""].map(key => ({ key, hs: hs.filter(h => batKey(h, p) === key) })).filter(x => x.hs.length).map(({ key, hs: l }) => {
    const v = l.map(h => h.mph), ang = l.filter(h => h.up != null), far = ang.filter(h => real(h)).map(h => fly(h).ft); return { key, about: batAbout(batNamed(key, p)), name: batOwner(key) ? batNamed(key, p) ? batShort(key, p) : `${batOwner(key).name}'s bat` : batNamed(key, p)?.n || (key ? batsOf(p).some(b => b.k === key) ? `${key}, not named` : `${key} bat` : "No bat marked"), kind: batNamed(key, p) || batOwner(key) ? batKind(key, p) : "", tint: tint(key), hs: l, v, n: l.length, nights: new Set(l.map(h => h.s)).size, top: Math.max(...v), avg: avg(v), far: far.length ? Math.max(...far) : null, ang: ang.length, good: ang.filter(GOOD).length }; });
  const kindOf = x => x.kind || x.key, ok = list.filter(x => x.key && x.n >= ENOUGH).sort((a, b) => b.avg - a.avg), marked = list.filter(x => x.key), says = [];
  if (marked.length > 1 && ok.length < 2) says.push(`With ${ENOUGH} hits on each bat, this says whether one is really ahead.`);
  for (const b of ok.slice(1)) { const a = ok[0], d = a.avg - b.avg; says.push(apart(a.v, b.v) >= 2 && d >= 1 ? `${a.name} is ahead of ${b.name} by ${r1(d)} mph on average. That's a bigger gap than good and bad swings usually make.` : `${a.name} and ${b.name} are about the same so far, once you allow for good and bad swings.`); }
  if (ok.length > 1 && !ok[0].hs.some(h => ok[1].hs.some(x => x.s === h.s))) says.push("They were used on different nights, so some of the gap could be the night and not the bat.");
  if (ok.length > 1 && new Set(ok.map(kindOf)).size > 1) says.push("USSSA bats are made livelier than USA bats, so a faster ball doesn't always mean a better swing.");
  return { name: p.name, ball: now.ball, n: hs.length, other: of(pid).length - hs.length, list, marked: marked.length, says };
}
function batBox(p) {
  const c = byBat(p.id); if (!c) return ""; const on = c.list.some(x => x.key === batSeen) ? batSeen : null, hi = Math.max(...c.list.map(x => x.top)), last = turns(p.id).filter(ownNight).at(-1), short = c.n - c.list.filter(x => x.key).reduce((a, x) => a + x.n, 0);
  return `<h2>${esc(p.name)}'s bats</h2><p class="dim">${c.marked ? `${plural(c.n, "hit", "hits")}${c.other ? `, ${c.ball.toLowerCase()} only` : ""}. Tap a bat to see only its hits.` : "No hit has a bat marked yet."}</p>
  <div class="bts">${c.list.map(x => `<button data-bt="${x.key}" aria-pressed="${on === x.key}" style="--c:${x.tint}"><span class="h"><b>${esc(x.name)}</b>${x.kind ? `<i>${x.kind}</i>` : ""}<small>${plural(x.n, "hit", "hits")}${x.nights > 1 ? `, ${x.nights} nights` : ""}</small></span>${x.about ? `<span class="ab">${esc(x.about)}</span>` : ""}<span class="m"><em style="width:${x.top / hi * 100}%"></em><em style="width:${(x.n >= FEW ? x.avg : 0) / hi * 100}%"></em></span><span class="t"><span><b>${x.n >= FEW ? r1(x.avg) : "--"}</b>average mph</span><span><b>${r1(x.top)}</b>hardest</span><span><b>${x.far == null ? "--" : r0(x.far)}</b>farthest, ft</span><span><b>${x.ang ? `${r0(x.good / x.ang * 100)}%` : "--"}</b>good angle</span></span></button>`).join("")}</div>
  ${c.says.length ? `<ul class="well">${c.says.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
  ${short && last ? `<button class="full" data-batnight="${last.id}">Mark bats</button>` : ""}
  <h3>Where they went</h3><canvas data-batchart="${p.id}" style="height:300px"></canvas><p class="legend">${c.list.filter(x => on == null || x.key === on).map(x => `<span><i style="background:${x.tint}"></i>${esc(x.name)}</span>`).join("")}</p>
  <div class="row"><button data-bats="${p.id}">${batsOf(p).length ? "Edit" : "Name"} ${esc(p.name)}'s bats</button></div>`;
}
function S_progress() {
  look = player(look) ? look : db.up || db.players[0]?.id; const p = player(look); if (!p) return `<h1>Progress</h1><p class="dim">Add a player on the Team screen.</p>`;
  const { now, then } = pair(p.id), a = now && of(p.id, now.id), b = then && of(p.id, then.id), A = a && sum(a), B = b && sum(b);
  return `<h1>Progress</h1><button class="full rcp go" data-act="kids">League and players<small>Stop Smart View first if the TV is on</small></button><button class="full rcp" data-act="recap">Coaches' recap of the night<small>Stop Smart View first if the TV is on</small></button><div class="names pick" role="group" aria-label="Player">${db.players.map(q => `<button data-look="${q.id}" class="${q.id === look ? "up" : ""}" aria-pressed="${q.id === look}">${esc(q.name)}</button>`).join("")}</div>
  ${!A ? `<p class="dim">No hits yet.</p>` : `${seg("prog", prog, [["night", "By session"], ["bat", "By bat"], ["who", "Profile"]], "What to show")}${prog === "who" ? profileBox(p) : prog === "bat" ? batBox(p) : `${recapBox(p)}<h2>Exit velocity by session</h2>${trend(p.id)}
  ${topBox(p)}${sortKey(p.id, (x => x ? localDay(x.start) : "")(sess(String(topNight(p.id) || "").split("#")[0])))}
  <h2>Same kind of hit, then and now</h2><table><tr><th>Average mph</th><th>${then ? day(then.start) : "Last time"}</th><th>${day(now.start)}</th><th>Change</th></tr>
  ${BANDS.map(([n, lo, hi]) => { const f = l => (l || []).filter(h => h.up != null && h.up >= lo && h.up < hi).map(h => h.mph), x = f(b), y = f(a); return `<tr><td>${n}</td><td class="n">${x.length ? r1(avg(x)) : "--"}</td><td class="n">${y.length ? r1(avg(y)) : "--"}</td><td>${x.length >= 3 && y.length >= 3 ? delta(avg(y), avg(x), "") : `<span class="dim small">need 3 each</span>`}</td></tr>`; }).join("")}
  <tr><td>Best half</td><td class="n">${B ? r1(B.half) : "--"}</td><td class="n">${r1(A.half)}</td><td>${B ? delta(A.half, B.half, "") : ""}</td></tr>
  <tr><td>At a good angle</td><td class="n">${B && B.good != null ? r0(B.good) + "%" : "--"}</td><td class="n">${A.good != null ? r0(A.good) + "%" : "--"}</td><td></td></tr></table>
  <p class="dim small">Grounders are only compared with grounders, and so on, so one low rocket doesn't hide a better night. A good angle is 8 to 32 degrees.</p>
  ${then && now.tilt && then.tilt && Math.abs(now.tilt.pitch - then.tilt.pitch) > 2 ? `<div class="msg"><b>The R10 sat differently</b>It was tilted ${r0(Math.abs(now.tilt.pitch - then.tilt.pitch))} degrees off last time, so don't read much into launch angle changes.</div>` : ""}
  <h2>Hit chart, ${day(now.start)}</h2><canvas data-chart="${p.id}" style="height:320px"></canvas><h2>Take it with you</h2><p class="dim">Every hit ${esc(p.name)} has, as a file that opens in Sheets or Excel.</p><button class="full" data-act="sheetone">Save ${esc(p.name)}'s hits</button>`}`}`;
}
const topNight = p => nightAt(p, topAt);
/* The five, one tap each to watch. `when` puts the night on each one, for a list that holds more than one night. */
function topRows(p, b, n, when) { const hard = topBy === "hard"; return `<div class="tops">${b.map(({ h, no }) => { const ok = drawn(h), foot = h.up != null && real(h) ? r0(fly(h).ft) + " ft" : ""; return `<button data-top="${h.id}" ${ok ? `aria-label="Replay number ${no}"` : "disabled"}><em>${no}</em><b>${hard ? r1(h.mph) + " mph" : foot}</b><span>${[when ? dayName(kidsWhen(h)) : "", hard ? foot : r1(h.mph) + " mph", hard ? kind(h.up).toLowerCase() : "", h.side == null ? "" : where(h), h.bat ? esc(batWord(batKey(h, p), p)) : "", h.age ? "age " + h.age : ""].filter(Boolean).join(", ")}</span><i>${ok ? "Watch" : "No replay"}</i></button>`; }).join("")}</div>${n ? `<p><button class="go" data-top="all">${n > 1 ? `Play ${n === b.length ? "the top " + n : "these " + n}` : "Play it"}</button></p>` : ""}<p class="dim small">${hard ? `The hardest hits${when ? "" : " that night"}, grounders and fouls too.` : `The farthest fair balls${when ? "" : " that night"}. A hard grounder is under Hardest.`} Distances are estimates.${n < b.length ? " A replay needs an angle and a direction." : ""}</p>`; }
function topBox(p) {
  const at = topNight(p.id), t = turns(p.id), b = best(p.id, at), n = reels(p.id, at).length;
  return `<h2>Top hits</h2>${pickNight("topnight", p.id, at)}
  ${seg("by", topBy, Object.entries(BY), "Which hits")}
  ${b.length ? topRows(p, b, n) : `<p class="dim">No fair balls with an angle and a direction that night. Try Hardest.</p>`}`;
}
function S_team() {
  const b = board();
  return `<h1>Team</h1>${mayPart() ? `<div class="did plain"><span><b>Two entries joined</b><small>${esc(player(joined.id).name)} has ${plural(of(joined.id).length, "hit", "hits")}</small></span><button data-act="part">Undo</button></div>` : twinBar()}<h2>Players</h2><p class="dim">Tap Edit to set a player's birth date and team.</p>${roster()}<button class="go full" data-act="add">Add a player</button>${offBox()}
  ${pagesRow()}${/* every kid's numbers: closed until it's tapped, since a TV may be mirroring this phone */ ""}${fold("board", "Top exit velocity", `${seg("board", db.cfg.board === "night" ? "night" : "ever", [["ever", "All nights"], ["night", "Tonight"]], "Which nights")}
  <table>${b.map((x, i) => `<tr><td>${i + 1}. ${esc(x.p.name)}</td><td class="n">${r1(x.top)}</td></tr>`).join("") || `<tr><td class="dim">No hits yet</td></tr>`}</table>
  <div class="row sm" style="margin-top:8px"><button data-act="tops">Copy tonight's bests</button><button data-act="lb">${db.cfg.lbtv ? "Take this off the TV" : "Show this on the TV"}</button></div>`)}
  <h2>Backup</h2><p class="dim">${teams().some(t => t.on) ? "Players who aren't on a shared team are only on this phone." : "Players and hits are only on this phone."} ${isApple ? "Deleting Bluefy or clearing its data erases them, so save a backup after each night." : "Clearing Chrome's data erases them."}</p><div class="row sm"><button data-act="backup">Save a backup</button><button data-act="restore">Load a backup</button><button data-act="sheetall">Save a spreadsheet</button></div>${asideRaw() ? `<button class="full" data-act="aside">Send what couldn't be read</button>` : ""}<input id="file" type="file" accept="application/json,.json" hidden>`;
}
/* ---------- hits on a watch ----------
   The sending is in watchfeed.js, which only loads once there's a watch or Setup is open. Which watches there are stays in this phone's own storage,
   apart from the players and hits. Only the owner's phone does this. In pretend mode a coach's watch gets the pretend swings, so it can be tried at home. */
const canWatch = () => !!(G.home && G.cloud && !framed && !guest()), watches = () => store.get(KEY.watch) || [];
let feed = null, feedAt = 0;
function loadFeed() {
  if (feed || feedAt === 1 || !canWatch()) return; const go = () => { feed = WatchFeed.make({ cloud: G.cloud, list: watches, keep: l => store.set(KEY.watch, l), live: () => live.on || live.state === "busy" || running(), night: watchNight, name: id => player(id)?.name || "", show: watchHit, saved: watchSaved }); feedAt = 2; feed.changed(); if (tab === "setup") draw(); };
  if (typeof WatchFeed !== "undefined") return go();
  feedAt = 1; const s = document.createElement("script"); s.src = "watchfeed.js"; s.onload = go; s.onerror = () => { feedAt = 3; if (tab === "setup") draw(); }; document.head.appendChild(s);
}
/* Tonight's hits only, and the same light people pitch by. */
function watchNight() {
  const on = running(), at = !on ? 0 : db.tonight && !db.tonight.over && tonight() ? db.tonight.at : openRound().t, s = cur(), c = light()[0];
  return { ses: `${practice ? "p" : "r"}${at}`, state: { on: "ready", mid: "wait", bad: "trouble" }[c] || "off", up: db.up, wall: [-45, -30, -15, 0, 15, 30, 45].map(d => Math.round(fence(d))), base: Math.round(park()[3]), game: on ? watchGame() : null, hits: on && s ? db.hits.filter(h => h.s === s.id && h.t >= at - 3000) : [] };
}
/* What happened on the last play of a team game or an at bat, for a watch that gets every hitter: the call, who's on, the outs and the score after it. Worked out from the at bats,
   like the TV's own card, so a take back or another call is right here too. No names. `wait` is how long the TV still plays it, less a second for the trip to the watch. */
const KINDSOF = { K: "k", BB: "walk", out: "out", FC: "fc", HR: "hr", E1: "error", E2: "error", E3: "error" };
function watchGame() {
  if (derbyOn() || !db.cfg.game) return null; const last = (db.rounds || []).at(-1), r = last?.g && last.t >= (db.tonight && !db.tonight.over ? db.tonight.at : cur()?.start ?? 0) ? last : null; if (!r) return null;
  const g = r.g, w = g.was.at(-1), sided = r.d != null && r.t >= (db.tonight?.at ?? 0), run = runnersOn(), x = sided ? inning(r.d) : null, up = w && g.ab.length > w.n, o = up ? g.ab.at(-1) : "", n = g.ab.length - 1, h = w?.h ? db.hits.find(h => h.id === w.h) : null;
  const a = !up ? null : sided ? inning(r.d, { r, n }) : null, was = !up ? null : atBat(sided ? a.done ? [0, 0, 0] : a.b : basesAfter(g.ab.slice(0, n), g.cut, g.go), sided && !a.done ? a.outs : 0, o, g.cut?.[n], g.go?.[n]);
  const kind = !w ? g.ask ? "ask" : "none" : g.ask ? "ask" : up ? KINDSOF[o] || "hit" : w.k === "ball" || w.k === "strike" ? w.k : "foul", P = h && drawn(h) && menOn() ? play(h) : null, two = up && o === "out" && /Double play/.test(g.last || "");
  return { id: h?.id || "", wait: P && tvOn && view3d && !bare3() ? Math.max(0, Math.round(playEnd(P) * 1000 - 1000)) : 0, kind, what: { none: "", ask: "Your call", ball: "Ball", strike: "Strike", foul: "Foul ball", error: "Error" }[kind] ?? (two ? "Double play" : SAYS[o]), text: kind === "none" ? "" : (kind === "ask" ? "Tap Hit or Out on the phone" : up ? g.last || "" : "").slice(0, 60),
    on: run ? (sided ? x.b : basesAfter(g.ab, g.cut, g.go)).map(Boolean) : null, outs: sided ? x.done && !sideOut(r) ? 0 : x.outs : null, runs: run ? was?.runs || 0 : null, b: g.b, s: g.s, side: sided ? r.d : null, inn: sided ? x.turns + (sideOut(r) ? 0 : 1) : null, score: sided ? score() : null, over: !!sided && sideOut(r) };
}
/* Which way it went, for the dot on the watch's field: degrees from straight up the middle, right is plus, the same as this phone draws it. */
const aimFor = h => { const d = dir(h); return d == null ? null : +d.toFixed(1); };
/* One hit as the watch shows it. A best is only ever against that player's own earlier hits with the same kind of ball, and only once there are 5. */
function watchHit(h) {
  const far = x => x.up != null && real(x) ? Math.round(fly(x).ft) : null, ball = (sess(h.s) || {}).ball, old = of(h.p).filter(x => x.id !== h.id && x.t < h.t && (sess(x.s) || {}).ball === ball), ft = far(h), fts = old.map(far).filter(x => x != null);
  const m = old.length >= 5 && h.mph > Math.max(...old.map(x => x.mph)), f = ft != null && fts.length >= 5 && ft > Math.max(...fts);
  return { mph: h.mph, deg: h.up == null ? null : Math.round(h.up), ft, dir: aimFor(h), bat: h.bat || null, best: m && f ? "both" : m ? "mph" : f ? "ft" : null };
}
/* Earlier nights for a watch: the last 20 days with hits, newest first. A name, and each hit's speed, angle, distance and direction. No ages, teams, levels or birth dates. */
function watchSaved(who) {
  if (practice || running() || tvOn) return null; const days = new Map(), far = h => h.up != null && real(h) ? Math.round(fly(h).ft) : null, keep = 20;
  const hs = db.hits.filter(h => who == null || h.p === who).map(h => [new Date(sess(h.s)?.start || h.t).toLocaleDateString("en-CA"), h]), last = new Set([...new Set(hs.map(x => x[0]))].sort().slice(-keep));
  for (const [d, h] of hs) { if (!last.has(d) || !player(h.p)) continue; if (!days.has(d)) days.set(d, new Map()); const D = days.get(d); if (!D.has(h.p)) D.set(h.p, []); D.get(h.p).push(h); }
  const one = ([p, l]) => { const hits = l.sort((a, b) => a.t - b.t).map(h => [h.mph, h.up == null ? null : Math.round(h.up), far(h), aimFor(h)]), v = hits.map(x => x[0]), f = hits.map(x => x[2]).filter(x => x != null); return { who: player(p).name, n: hits.length, top: Math.max(...v), avg: +avg(v).toFixed(1), far: f.length ? Math.max(...f) : null, hits }; };
  const nights = [...days].sort((a, b) => a[0] < b[0] ? 1 : -1).map(([d, m]) => ({ d, hitters: [...m].map(one) })); let j; do j = JSON.stringify({ v: 1, nights }); while (j.length > 300000 && nights.pop()); return j;
}
const toWatch = () => { if (feed) feed.changed(); };
function watchBox() {
  if (!canWatch()) return ""; loadFeed(); const l = watches(), sending = live.on || live.state === "busy" || running(), st = feed?.state;
  const row = w => { const n = w.who == null ? "Every hitter" : player(w.who)?.name ? `${esc(player(w.who).name)} only` : practice ? "One player only" : "A player who was removed"; return `<div class="pl"><span><b>${n}</b><small>${!w.on ? "Off" : st === "no" ? "Turned away online" : !sending ? "Waiting for a session" : practice && w.who != null ? "Not in pretend mode" : st === "wait" ? "Waiting for a signal" : "On, sending"}</small></span><button data-wfl="${w.id}">${w.on ? "Turn off" : "Turn on"}</button><button data-wrm="${w.id}">${sure === w.id ? "Tap again" : "Remove"}</button></div>`; };
  return `<h2>Hits on a watch</h2><p class="dim">Each hit shows up on your wrist a few seconds after the R10 reads it: who hit it, how hard, the angle, how far, and a mark for a new best.</p>${l.map(row).join("")}
  ${feedAt === 3 ? `<p class="dim">This part needs a signal the first time. Close Cage Night and open it again once you have one.</p>` : `<button data-act="watchadd" class="full ${l.length ? "" : "go"}" ${feed ? "" : "disabled"}>${l.length ? "Add another watch" : "Add a watch"}</button>`}
  <p class="dim small">The watch also gets the names and hits from your last 20 nights. Only that watch can see any of it, and Turn off or Remove takes it all back. ${practice ? "Pretend mode is on, so the watch gets the pretend swings." : "To try it without the R10, turn on Pretend mode in Setup, This phone, tap the light, start a session, and tap Pretend swing."}</p>`;;
}
/* Picking a park lives in parks.js, which loads the first time it's wanted. If it can't, a plain list does the job. */
const nameOf = k => PARKS[k][0], parkRow = cls => { const k = parkKey(), real = isMini(); return `<button class="prow${cls ? " " + cls : ""}" data-act="park">${real ? `<i class="pic" style="background-image:url(${picOf(k)})"></i>` : ""}<span><small>${!real ? "Park" : night() ? "Park, at night" : db.cfg.sky === "day" ? "Park, by day" : "Park"}</small><b>${esc(nameOf(k))}</b></span><em>Change</em></button>${real ? `<button class="frow" data-act="fence"><span>Fence</span><b>${esc(fenceSays())}</b><em>Change</em></button>` : ""}`; };
/* A closer fence, or the whole MLB park smaller. */
const fenceSays = short => { const n = +db.cfg.fence || 0, k = Math.round(200 * sizeNow); return [n && `${n} ft${short ? "" : ", real one behind it"}`, short && sizeNow !== 1 && !cityOf(onNow)?.own && `shrunk to ${k} ft`].filter(Boolean).join(", ") || (short ? "real" : "The park's own"); };
const readFence = () => { const v = $("#ownfence")?.value.trim(), n = +v; if (!v || !(n >= 60 && n <= 400)) { $("#bad").textContent = "Type a number from 60 to 400."; $("#ownfence")?.focus(); return null; } return Math.round(n); };
/* The park from above, with the fences drawn in it, so a pick is something to look at. */
function fencePic() {
  const n = closer(), far = Math.max(...[-45, -22, 0, 22, 45].map(d => realAt(d).r)), full = cityOf(onNow)?.own ? far : far / sizeNow, k = 118 / Math.max(full, 1), P = ([x, y]) => [150 + x * k, 128 - y * k].map(v => v.toFixed(1)).join(), arc = f => { const l = []; for (let d = -45; d <= 45; d += 1.5) l.push(P(pol(f(d), d))); return l.join(" "); }, b = park()[3], has = n && [0, -45, 45].some(d => n < realAt(d).r - 2), t = (r, d, w, c, dy) => { const [x, y] = P(pol(r, d)).split(","); return `<text x="${x}" y="${+y + dy}" text-anchor="middle" fill="${c}">${w}</text>`; };
  return `<svg class="fpic" viewBox="0 -14 300 150" role="img" aria-label="${esc(nameOf(parkKey()))} from above${has ? `, with a ${n} foot fence` : ""}">${sizeNow < 1 && !cityOf(onNow)?.own ? `<path d="M${P([0, 0])} L${arc(d => realAt(d).r / sizeNow)}Z" fill="none" stroke="#5b7396" stroke-dasharray="4 4"/>` : ""}<path d="M${P([0, 0])} L${arc(d => realAt(d).r)}Z" fill="#2f7d4f" stroke="#fbbf24" stroke-width="3" stroke-linejoin="round"/><path d="M${[[0, 0], pol(b, 45), [0, b * 1.414], pol(b, -45)].map(P).join(" L")}Z" fill="#b9814f"/>${has ? `<polyline points="${arc(d => Math.min(n, realAt(d).r))}" fill="none" stroke="#ff7a28" stroke-width="4"/>${t(n, 0, n, "#fff", 15)}` : ""}${t(realAt(0).r, 0, r0(realAt(0).r), "#fbbf24", has && realAt(0).r - n < 32 ? -5 : -5)}</svg>`;
}
function fenceSheet() { parkKey(); const n = +db.cfg.fence || 0, set = [100, 125, 150, 175], mlb = shrinks && !cityOf(onNow)?.own, F = [-45, 0, 45].map(d => r0(realAt(d).r)); sheet(`<h2 style="margin-top:0">Fence</h2><p class="dim">${esc(nameOf(parkKey()))} is ${F[0]} ft to left, ${F[1]} to center and ${F[2]} to right.</p>${fencePic()}<h3>Put up a closer fence</h3><p class="dim small">An orange fence in front of the real one. The park stays the size it is, and any ball over the closer one is a home run.</p>${seg("fence", String(set.includes(n) || !n ? n : ""), [["0", "None"], ...set.map(v => [String(v), String(v)])], "Closer fence, in feet")}<div class="row ownf"><input id="ownfence" type="number" inputmode="numeric" min="60" max="400" placeholder="Any distance" aria-label="Any distance, in feet" value="${n && !set.includes(n) ? n : ""}"><button type="button" data-fence="own">Set</button></div><p id="bad" class="dn"></p>${mlb ? `<p class="dim small">Want the whole park smaller? That's Park size, in Setup under Park and games.</p>` : ""}<button class="go full" style="margin-top:14px">Done</button>`, () => { shut(); draw(); }); }
/* The size of an MLB park, right on the Setup page. The local fields have none: they're always real. */
const sizeRow = () => { parkKey(); if (!shrinks || !isMini() || cityOf(onNow)?.own) return ""; const n = Math.round(200 * sizeNow), F = [-45, 0, 45].map(d => r0(realAt(d).r)); return `<h2>Park size</h2>${seg("deep", String(n), SIZES.map(v => [String(v), `${v} ft`]), "Size of the park, by its deepest fence")}<p class="dim small">${n === 200 ? "Smaller makes home runs easier. The whole park shrinks: walls, bases and all." : `The whole park is shrunk: ${F[0]} ft to left, ${F[1]} to center, ${F[2]} to right.`} A hit still goes as far as it goes, so bests don't change.</p>`; };
const parkList = () => `<label><span>Park</span><select data-cfg="field">${[["Local", k => !!cityOf(k)?.own], ["MLB", k => k === "mini" || k.startsWith("c_") && !cityOf(k).own], ["Just grass", k => k !== "mini" && !k.startsWith("c_")]].map(([t, f]) => `<optgroup label="${t}">${Object.keys(PARKS).filter(f).sort((a, b) => t === "MLB" ? nameOf(a).localeCompare(nameOf(b)) : 0).map(k => `<option value="${k}" ${parkKey() === k ? "selected" : ""}>${nameOf(k)}</option>`).join("")}</optgroup>`).join("")}</select></label>`;
let parksAt = null, touring = false;
const parksReady = () => { CageParks.start(PARKHOOKS); parksAt = Promise.resolve(true); };
const parksFile = () => parksAt ||= new Promise(done => { const s = document.createElement("script"), t = setTimeout(() => done(false), 4000); s.src = "parks.js"; s.onload = () => { clearTimeout(t); if (!window.CageParks) { parksAt = null; return done(false); } parksReady(); done(true); }; s.onerror = () => { clearTimeout(t); parksAt = null; done(false); }; document.head.append(s); });
const PARKHOOKS = {
  esc, city: cityOf, keys: () => Object.keys(PARKS), name: nameOf, now: parkKey, opened: () => keepBack(), back: () => { const y = window.scrollY; draw(); if (!tvOn) scrollTo(0, y); },
  picOf, sky: () => skyNow(), setSky, feet: () => [-45, 0, 45].map(d => r0(realAt(d).r)), pick(k) { db.cfg.field = k; kept = null; hot = null; anim = 0; save(); parkKey(); },
  /* While the view turns over a park, the park's picture is lent out and the TV view waits. */
  tour(on) { touring = on; P3.key = P3.size = ""; if (on) cancelAnimationFrame(raf); },
  build() { if (!want3d()) return null; if (P3.state === "ready" && P3.built !== looks3d() || P3.state === "none") load3d(); return P3.state === "ready" ? { cv: P3.cv, park: P3.park, dpr: DETAIL[P3.level][0], part: DETAIL[P3.level][1] } : P3.state === "broken" ? null : 0; }
};
/* Kids' own pages live in cards.js, which loads the first time they're opened from Team. Nothing here waits on it. */
let cardsAt = 0, cardsThen = null;
function cardsBox() {
  if (guest()) return "";   // the kids' online pages belong to the owner's account
  if (practice || framed) return `<h2>Kids' own pages</h2><p class="dim">Each kid gets a card and a PIN to see only their own hits. ${practice ? "Turn pretend mode off to set it up." : "Set it up in Cage Night itself."}</p>`;
  if (window.CageCards) return CageCards.html(); getCards();
  return `<h2>Kids' own pages</h2><p class="dim">${cardsAt === 3 ? "This part needs a signal the first time. Close Cage Night and open it again once you have one." : "Loading..."}</p>`;
}
/* The text for parents is made there too. Offered once a parent has said yes; the coach sends it, never the app. */
const pageDay = (sid, t) => new Date((sess(sid) || {}).start || t).toLocaleDateString("en-CA"), mayText = () => !guest() && !practice && !framed;
function textParents(pid, day) {
  const go = () => pid ? CageCards.text(pid, day) : CageCards.list(day); if (window.CageCards) return go();
  sheet(`<p>One second.</p>${btns("Close")}`, shut); getCards(ok => $("#sheet").hidden ? 0 : ok ? go() : say("This part needs a signal the first time. Try again once you have one."));
}
function getCards(then) {
  if (cardsAt === 3 && then) cardsAt = 0; if (then) cardsThen = then;
  if (!cardsAt) { cardsAt = 1; const s = document.createElement("script"); s.src = "cards.js"; s.onload = () => { CageCards.start({ db: () => db, save, draw, sheet, shut, btns, say, copy, share, esc, $, log, of: pid => of(pid), date: h => new Date((sess(h.s) || {}).start || h.t).toLocaleDateString("en-CA"), side: dir, feet: h => h.up != null && real(h) ? fly(h).ft : null, live: liveFor }); cardsAt = 2; if (tab === "pages") draw(); cardsThen?.(true); cardsThen = null; }; s.onerror = () => { cardsAt = 3; if (tab === "pages") draw(); cardsThen?.(false); cardsThen = null; }; document.head.appendChild(s); }
}
const iSteps = () => `<h2>First time on an iPhone</h2><ol class="how">${isApple && canBT ? "" : `<li>Open Cage Night in Safari and sign in. It gets you Bluefy, a free browser, and opens itself there. Safari and Chrome on an iPhone don't let a page use Bluetooth.</li><li>Tap Allow when it asks for Bluetooth.</li>`}<li>In the iPhone's Settings, open Display & Brightness, Auto-Lock, and pick Never for the night, so the screen stays on.</li></ol><h2>Every time on an iPhone</h2><ol class="how"><li>${HOLD}</li><li>Stand the R10 behind the plate, 7 feet from the front edge of the plate, with its bottom 2 feet off the floor, tipped back about 10 degrees and level side to side. Point its red line at the pitcher.</li><li>With the R10 off, hold its button until the light is solid blue.</li><li>Tap Connect, pick Approach R10, and tap Pair if the iPhone asks.</li><li>Keep Bluefy on the screen. Going to another app can drop the R10.</li></ol><p class="dim">Nobody has tried a real R10 on an iPhone here yet, so keep the other app handy the first night.</p>`;
/* What's folded open stays open while the screen redraws itself. */
let part_ = null;   /* which screen of Setup is open */
const opened = new Set(), flat = t => t.replace(/<(\/?)h2>/g, "<$1h3>");
const fold = (id, name, html, first) => `<!--card--><details data-fold="${id}" ${(opened.has(id) || first && !opened.has("-" + id)) ? "open" : ""}><summary>${name}</summary>${flat(html)}</details>`;
/* ---------- Setup ----------
   The R10 on top, and four pictures under it. Each one opens its own screen, with everything about one thing in one place:
   tonight's hitting, the park and what's played on it, the TV with its sound and the watches, and this phone. Help with the R10 opens from the R10 itself. Kids' own pages are on Team, with the kids. */
const some = (...l) => l.filter(Boolean).join(", "), PARTS = {
  tonight: ["Tonight", () => some(db.cfg.ball, `${+(db.cfg.least ?? LEAST) || "any number of"} hits a bucket`, stnOff() ? "" : plural(stns().length, "station", "stations"))],
  park: ["Park and games", () => some(nameOf(parkKey()), derbyOn() ? KINDS[derbyKind()][0].toLowerCase() + " on" : menOn() ? "fielders out" : "open field")],
  tv: ["TV and sound", () => some(soundOn() ? "Crowd on" : "Crowd off", hotPct() ? "fire trail" : "", canWatch() && watches().length ? plural(watches().length, "watch", "watches") : "")],
  phone: ["This phone", () => practice ? "Pretend mode is on" : window.cageGate ? "Pretend mode, sign out" : "Pretend mode"],
  r10: ["The R10", () => ""],
}, stnOff = () => db.cfg.stations === false || !stns().length;
/* A switch, and a row of choices. Both set one thing in the settings. */
const tog = (attr, on, name, more = "") => `<button type="button" class="tog" role="switch" aria-checked="${!!on}" ${attr}><span>${name}${more ? `<small>${more}</small>` : ""}</span><i></i></button>`;
const flick = (key, on, name, more) => tog(`data-pick="${key}|${on ? "off" : "on"}"`, on, name, more);
const pickOf = (key, now, list, name) => `<div class="lab"><b>${name}</b></div><div class="seg" role="group" aria-label="${name}">${list.map(([v, n]) => `<button type="button" data-pick="${key}|${v}" aria-pressed="${String(v) === String(now)}">${n}</button>`).join("")}</div>`;
const tiltNow = short => { const s = cur(), prev = db.sessions.filter(x => x.tilt && x !== s).at(-1), t = live.tilt, off = t && prev ? Math.max(Math.abs(t.pitch - prev.tilt.pitch), Math.abs(t.roll - prev.tilt.roll)) : null; return `<p>${short && t ? "" : t ? `Tilted back ${r1(t.pitch)}°, leaning sideways ${r1(t.roll)}°.` : "Reading the tilt."} ${off == null ? "" : off <= 2 ? `<b class="up2">Matches last time.</b>` : `<b class="dn">Last time it was ${r1(prev.tilt.pitch)}° and ${r1(prev.tilt.roll)}°.</b> Move it until they match.`}</p>`; };
const howTo = () => isApple ? iSteps() : `<h3>First time on this phone</h3><ol class="how"><li>With the R10 off, hold its button until the light is solid blue. If that doesn't work, turn it on first, then hold the button until it's solid blue.</li><li>Open Garmin Golf on this phone, add the R10 there, and check that it connects.</li><li>Force close Garmin Golf: hold its icon, tap the i, then Force stop. It can't be running while Cage Night connects.</li></ol><h3>Every time</h3><ol class="how"><li>${HOLD}</li><li>Stand the R10 behind the plate, 7 feet from the front edge of the plate, with its bottom 2 feet off the floor, tipped back about 10 degrees and level side to side. Point its red line at the pitcher.</li><li>Turn the R10 on with a press of its button.</li><li>Tap Connect, pick Approach R10, and tap Pair if your phone asks.</li></ol>`;
const SCREEN = {
  tonight: () => `<!--card-->${pickOf("ball", db.cfg.ball, ["Baseball", "Softball", "Plastic ball"].map(b => [b, b.replace(" ball", "")]), "Ball")}
  <label><span>Hits in a bucket, at least</span><select data-cfg="least">${[0, 5, 6, 7, 8, 9, 10, 12, 15, 20].map(n => `<option value="${n}" ${+(db.cfg.least ?? LEAST) === n ? "selected" : ""}>${n || "Don't count"}</option>`).join("")}</select></label>
  ${pickOf("air", airF(), [[50, "Cold, 50°"], [70, "Normal, 70°"], [90, "Hot, 90°"]], "Air")}<p class="dim small">Balls carry a little farther in hot air. Distances are estimates from physicist Alan Nathan's published baseball numbers: the R10 measures how the ball leaves the bat, not where it lands.</p>
  ${stationSet()}<!--card--><button class="full" data-act="newsession">Count hits from here as a new night</button>`,
  park: () => `<!--card-->${parkRow()}${isMini() ? `<p class="dim small pline">${parkLine()}</p>` : ""}${sizeRow()}${hasSeason() ? seasonPick() : ""}${hasSeason() ? flick("rich", richOn(), "Movie light", "Sun through the trees, real shade, and richer grass and dirt. Turn it off if the park feels slow") : ""}
  <h2>Kids in the field</h2>${tog(`data-act="men"`, menOn(), "Put fielders out", "Nine pretend kids chase each hit, and the TV calls it an out, a single, a double, a triple or a home run")}${flick("kids", kidsOn(), "Fielders make mistakes", "Errors and close plays. Off, all nine play the same")}${flick("girls", girlsOn(), "Girl players", girlsOn() ? "Girls play in the field too. Pick a boy or a girl to bat for each hitter under Team" : "Off, every made-up player is a boy")}${flick("runs", runnersOn(), "Show runners on base")}${isMini() && hasSides(parkKey()) ? flick("nextdoor", sidesOn(), "Games and people around the park", "Kids playing on the other Marshall fields, families walking in, and cars coming and going. Not at night") : ""}<p class="dim small">Each fielder has their own height, speed and arm, from 4 foot 6 to 5 foot 2. How often they catch it is our guess.</p>
  <h2>Derby</h2>${seg("dkind", derbyKind(), Object.entries(KINDS).map(([k, v]) => [k, v[1]]), "Kind of derby")}<p class="dim">${{ homer: "Count the balls that leave the park. Fouls and balls off the wall are swings too.", target: "The first board the ball meets takes it, and a ball that rolls up the ramp keeps going. Set a target to 0 to take it off the field.", ripken: "Set up from memory, not from a rules sheet, so change anything that's off. It uses the park's own fence, or a closer one if you put one up." }[derbyKind()]}</p>
  <button data-act="derby" class="${derbyOn() ? "" : "go"}">${derbyOn() ? "End" : "Start"} ${KINDS[derbyKind()][0]}</button>
  ${derbyKind() === "ripken" ? `<label><span>Time on the clock</span><select data-derby="secs">${[[60, "1 minute"], [75, "1:15"], [90, "1:30"], [120, "2 minutes"], [180, "3 minutes"]].map(([v, n]) => `<option value="${v}" ${(derby().secs ?? 90) === v ? "selected" : ""}>${n}</option>`).join("")}</select></label><label><span>Timeouts</span><select data-derby="outs">${[0, 1, 2, 3].map(v => `<option ${(derby().outs ?? 1) === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>` : `<label><span>Swings in a turn</span><select data-derby="swings">${[[5, "5"], [8, "8"], [10, "10"], [15, "15"], [0, "No limit"]].map(([v, n]) => `<option value="${v}" ${(derby().swings ?? 10) === v ? "selected" : ""}>${n}</option>`).join("")}</select></label>`}
  ${derbyKind() === "homer" ? "" : `<details class="payd" data-fold="pays" ${opened.has("pays") ? "open" : ""}><summary>What each one pays</summary><div class="pays">${(derbyKind() === "ripken" ? Object.entries(RIPKEN).map(([k, v]) => ["r" + k, ...v]) : [...TARGETS.map(t => [t.id, t.name, t.pts]), ...Object.entries(PAYS).map(([k, v]) => [k, ...v])]).map(([id, n, v]) => `<label><span>${n}</span><input type="number" inputmode="numeric" min="0" max="999" step="${derbyKind() === "ripken" ? 1 : 5}" data-derby="${id}" value="${worth(id, v)}"></label>`).join("")}</div></details>`}`,
  tv: () => `<h2>On the TV</h2>${flick("autotv", goesTv(), "Go to the TV view when a round starts", "Exit closes it until the next Start")}${flick("real", !(park3() === "off" || store.get(SLOW, false)), "3D stadium", "Off, a drawn park that's easier on the phone")}${flick("eyes", eyesOn(), "Follow the ball up from the plate", "Every hit starts at the plate. Off, the picture goes up high sooner")}<button class="full" data-act="sample">Watch a sample hit</button>
  <h2>Sound and fire</h2>${flick("sound", soundOn(), "Crowd noise")}${pickOf("fire", hotPct() || "off", [["off", "Off"], [5, "Top 5%"], [10, "Top 10%"], [20, "Top 20%"]], "Fire trail on a kid's hardest hits")}
  ${watchBox()}`,
  phone: () => `${canTurn || framed ? `<h2>Turning it sideways</h2><label><span>Sideways for</span><select data-cfg="turn"><option value="on">Hitting and the TV</option><option value="all" ${db.cfg.turn === "all" ? "selected" : ""}>Every screen</option><option value="off" ${db.cfg.turn === "off" ? "selected" : ""}>Let me turn it myself</option></select></label><p class="dim small">Menus stand upright, so a TV that mirrors this phone shows them small. Stay on Hit or in the TV view while kids are hitting.</p>` : ""}
  <h2>Pretend mode</h2><p class="dim">Made-up players and a pretend R10, to try things out at home. It is kept apart from your real hits, so turn it off at the cage.</p><button class="full" data-act="practice" ${framed ? "disabled" : ""}>${practice ? "Turn pretend mode off" : "Turn pretend mode on"}</button>
  ${window.cageGate ? `<h2>Sign-in</h2><p class="dim">Signing out locks Cage Night. ${guest() || G.home ? "" : "It signs this phone out of your other private apps too. "}Players and hits stay saved on this phone.</p><button class="full" data-act="signout">Sign out</button>` : ""}`,
  r10: () => { const s = cur(), aim = s?.aim || 0; return `${lockBox()}${live.on ? aimNote() : ""}${live.on ? `${locked() ? "" : tiltNow(1)}
  <p><b>Aim:</b> hit one straight up the middle, then tap below. ${aim ? `Corrected by ${r1(aim)}°.` : ""}</p><button data-act="aim" ${s && db.hits.at(-1)?.s === s.id ? "" : "disabled"}>That last hit was up the middle</button>` : `<!--card-->${howTo()}`}
  <h2>What the R10 is told</h2>${pickOf("ft", db.cfg.ft, [6, 7, 8].map(n => [n, n + " feet"]), "R10 to the hitter")}<p><b>Left and right:</b> ${db.cfg.flip ? "swapped. " : ""}Hit one you know went left. If it shows up on the right, tap below.</p><button class="full" data-act="flip">${db.cfg.flip ? "Put left and right back" : "Swap left and right"}</button>
  ${live.on ? testBox() : ""}
  <h2>If it won't connect</h2><label><span>How Cage Night answers it</span><select data-cfg="ack"><option value="new">The new way</option><option value="old" ${db.cfg.ack === "old" ? "selected" : ""}>The old way, like Dec 28</option></select></label><p class="dim">The new way stops the R10 sending everything twice. If it won't connect or stops reading, pick the old way.</p><p class="dim">Type hits in on the Hit screen, and send this log.</p><div class="row"><button data-act="sharelog">Send the log</button><button data-act="copylog">Copy it</button></div><pre id="log">${esc(lines.slice(-200).join("\n") || "Nothing yet.")}</pre>
  ${live.on ? fold("how", "How to connect", howTo()) : ""}${isApple ? "" : fold("iphone", "On an iPhone", iSteps())}`; },
};
const tile = k => `<button class="stile ${k}" data-part="${k}" ${k === "park" && isMini() ? `style="--a:url(${picOf(parkKey())})"` : ""}>${icon(k)}<b>${PARTS[k][0]}</b><small>${esc(PARTS[k][1]())}</small></button>`;
function S_setup() {
  if (part_ && PARTS[part_]) return `<header><button class="back" data-part="">Setup</button><h1>${PARTS[part_][0]}</h1></header>${SCREEN[part_]()}`;
  const at = STEPS.findIndex(s => s[0] === live.step), done = i => live.gotHit && live.on ? true : live.on ? i < 4 : i < at, knows = practice || db.hits.some(h => h.src === "r10");
  return `<h1>Setup</h1>${moveBox()}<h2>The R10${live.on ? " is connected" : ""}</h2>
  <div class="row">${live.on ? `<button data-act="off">Disconnect</button>` : `<button class="go" data-act="connect" ${live.state === "busy" ? "disabled" : ""}>${live.state === "busy" ? "Connecting, try " + live.attempt : "Connect to the R10"}</button>`}${live.state === "busy" ? `<button data-act="off">Stop</button>` : ""}</div>
  ${live.state === "busy" && !live.err && !practice ? `<p class="dim" role="status">${live.pairing ? "The R10 is waiting on your phone. " : ""}If your phone asks to pair, tap Pair. It may show at the top of the screen.</p>` : ""}
  ${live.err ? `<div class="msg" role="alert"><b>${live.err.t}</b>${live.err.d}${live.err.all ? `<p><button data-act="all">Show everything nearby</button></p>` : ""}</div>` : ""}
  ${live.on && live.gotHit ? `<div class="msg ok"><b>It works. ${live.read} ${live.read === 1 ? "hit" : "hits"} read.</b>Hit 5 to 10 more, then send the log below so the numbers can be checked.</div>` : ""}
  ${live.state !== "off" || live.err || live.on ? `<ol class="steps" aria-live="polite">${STEPS.map(([k, n], i) => `<li><span class="dot ${done(i) ? "on" : live.state === "busy" && i === Math.max(0, at) || live.on && i === 4 ? "mid" : ""}"></span>${n}${live.on && i === 4 && !live.gotHit ? `<span class="dim">: pick a hitter and hit one</span>` : ""}</li>`).join("")}</ol>` : ""}
  ${live.on && live.fault ? `<div class="msg"><b>${FAULT[live.fault][0]}</b>${FAULT[live.fault][1]}</div>` : ""}
  ${live.on ? tiltNote() || (locked() ? `<p>${live.tilt ? `Tipped back ${r1(live.tilt.pitch)}°, leaning ${r1(live.tilt.roll)}°. <b class="up2">Matches your lock.</b>` : "Reading the tilt."}</p>` : tiltNow()) : ""}<button class="frow helpr" data-part="r10"><b>${live.on ? "Tilt, lock and tee test" : "Help with the R10"}</b><em>Open</em></button>
  ${!knows && !live.on ? `<!--card-->${howTo()}` : ""}
  <!--open--><div class="stiles">${["tonight", "park", "tv", "phone"].map(tile).join("")}</div>`;
}
/* Every kid's own page, opened from Team. */
function S_pages() { return `<header><button class="back" data-tab="team">Team</button><h1>Kids' own pages</h1></header><!--card-->${cardsBox().replace("<h2>Kids' own pages</h2>", "")}`; }
const pagesRow = () => { if (guest()) return ""; const w = practice ? [] : db.players.filter(p => p.web), on = w.filter(p => p.web.on && p.web.sent).length, late = w.filter(p => p.web.need || of(p.id).length !== p.web.sentN).length + (practice ? 0 : (db.gone || []).length); return `<!--card--><button class="lastone pgs" data-tab="pages">${icon("kids")}<span><b>Kids' own pages</b><small>${on ? `${plural(on, "kid has", "kids have")} one online${late ? `, ${late} to send` : ""}` : "A card and a PIN for each kid's own stats"}</small></span><i>Open</i></button>`; };
/* A real reading from another app, to show what a hit looks like. It is never saved, so it can't count for anyone. */
const SAMPLE = { id: "sample", s: null, mph: 64.2, up: 40, side: -12.1 };
/* A tap on the field sends the sample there: the angle comes from the kind of hit that's picked, and the speed is whatever it takes to carry that far. It's only for looks and is never saved. */
const SHOTS = [["Fly ball", 32], ["Line drive", 15], ["Ground ball", -3]]; let shotKind = 0, sampleN = 0;
const isSample = h => !!h && String(h.id).startsWith("sample");
function sampleTo(x, y) {
  const want = Math.hypot(x, y), d = Math.max(-44, Math.min(44, Math.atan2(x, y) * 180 / Math.PI)), up = SHOTS[shotKind][1]; let mph, out = d;
  if (up < 0) mph = Math.max(42, Math.min(95, 40 + want * .25)); else for (let k = 0; k < 4; k++) { let lo = 25, hi = 118, f; for (let i = 0; i < 16; i++) { const m = (lo + hi) / 2; f = flight(m, up, out); f.ft < want ? lo = m : hi = m; } mph = (lo + hi) / 2; const e = f.path.at(-1); out = Math.max(-44, Math.min(44, out + d - Math.atan2(e[0], e[1]) * 180 / Math.PI)); }   /* the ball bends toward the line, so it's aimed a little inside the spot */
  demo = { id: "sample-" + ++sampleN, s: null, mph: +mph.toFixed(1), up, side: +(out - aimOf(SAMPLE)).toFixed(1) }; view3d = true; shown(demo); asked = true; draw();
}
/* ---------- top hits ----------
   A player's five farthest fair balls from one session, or the five hardest of any kind, counted down to the best one. Each is a copy that flies in the open park, so nothing saved changes and a live hit cuts straight in. */
const TOPS = 5, BY = { far: "Farthest", hard: "Hardest" }; let reel = null, topAt = null, topBy = "far";
/* s can also be "day:" and a date from a kid's card, or "day:" alone for every night. The same ball only, like the rest of that card. */
const pool = (p, s) => { if (!String(s || "").startsWith("day:")) return of(p, s); const x = kidCards(s.slice(4)).find(x => x.p.id === p); return x ? [...x.hs] : []; };
const best = (p, s, by = topBy) => (by === "hard" ? pool(p, s).sort((a, b) => b.mph - a.mph || a.t - b.t) : pool(p, s).filter(h => drawn(h) && Math.abs(dir(h)) <= 45).sort((a, b) => fly(b).ft - fly(a).ft || b.mph - a.mph)).slice(0, TOPS).map((h, i) => ({ h, no: i + 1 }));
const reels = (p, s, by) => best(p, s, by).filter(x => drawn(x.h));   /* a hit with no angle or direction has a speed but nothing to draw */
const anyReel = (p, s) => reels(p, s, "far").length || reels(p, s, "hard").length;
function startReel(p, s, only) { if (!only && !reels(p, s).length) topBy = topBy === "far" ? "hard" : "far"; const all = reels(p, s), list = only ? all.filter(x => x.h.id === only) : all.reverse(); if (!list.length) return; reel = { list, p, s, by: topBy, of: best(p, s).length, live: demo?.top ? reel.live : tvOn }; reelAt(0); }
/* From a kid's card, the replay is on the field that kid's level plays on. Never while the R10 is connected: a live hit has to find its own park already up. */
const yardFor = r => live.on || !String(r.s || "").startsWith("day:") ? "" : { "McNally Field": "c_mcnally", "Powell Field": "c_marshall" }[yardOf(lvlOf(player(r.p) || {})).n] || "";
/* One hit off the chart, whether it's a top one or not. */
function oneHit(p, s, h, no) { reel = { list: [{ h, no: no || 0 }], p, s, by: topBy, of: 1, one: true, live: tvOn }; reelAt(0); }
function reelAt(i) { const x = reel?.list[i]; if (!x) return; reel.i = i; const { g, k, pts, pb, ...h } = x.h; demo = { ...h, id: "top-" + h.id, top: reel.one ? "one" : x.no, ...(yardFor(reel) ? { yard: yardFor(reel) } : {}) }; view3d = true; shown(demo); tvOn ? draw() : act.tv(); }
/* On the wall: which round this is, or who's next. */
function roundLine(p) { const r = openRound(); if (r && r.p === p.id) { const n = hitsIn(r).length, x = tonight() && (r.d == null ? nextUp(p.id) : coming()[0]); return x && x !== p.id ? `${r.d == null ? `${plural(n, "hit", "hits")}. ` : ""}Next: ${esc(player(x).name)}` : `Round ${roundsOf(p.id, r.s || cur()?.id || "-").filter(y => y.id !== r.id).length + 1}, ${plural(n, "hit", "hits")}`; } return tonight() && db.rounds?.some(y => y.e && y.t >= db.tonight.at) ? "Up next" : ""; }
/* A hitter who's just come up starts with a clean screen, not their last hit from earlier or anybody else's. */
const newUp = p => { const r = openRound(); return !!p && (r?.p === p.id ? !hitsIn(r).length : roundLine(p) === "Up next"); };
/* Everybody coming up, on the wall: beside the park when the phone is sideways, under the numbers when it's upright. */
const deck = (n, cls = "") => { const l = demo ? [] : coming(); return l.length ? `<div class="deck ${cls}"><p>Coming up</p>${l.slice(0, n).map((x, i) => `<span${bySides() ? ` class="s${sideIn(x)}"` : ""}><em>${i + 1}</em>${esc(player(x).name)}</span>`).join("")}</div>` : ""; };
/* The count and the bases, together, like the corner of a real broadcast. */
const lamps = (n, of, k) => Array.from({ length: of }, (_, i) => `<i class="${i < n ? k : ""}"></i>`).join("");
/* While a ball is in play the card still says how things stood before it. Each out lights up when it's made in the field, a run goes up when he crosses the plate, and the bases
   follow once the play is over. Without this the card had the answer before the ball was hit, and then hid until it was all done. */
const outTimes = t => [...(t.call === "out" ? [t.caught ? t.at * .01 : t.ump && !t.nab ? t.ump.at : t.crest ?? t.secs - .2] : []), ...(t.nab ? [t.ump.at] : [])], playEnd = t => Math.max(t.secs, t.ump ? t.ump.at + .1 : 0);
const inPlay = () => { if (!hot || demo || !tvOn || !view3d || bare3() || !inGame() || !drawn(hot) || matchMedia("(prefers-reduced-motion:reduce)").matches && !asked) return null; const g = openRound().g, w = g.was.findLast(w => w.h === hot.id); return w && w.n >= g.ab.length - 1 && w === g.was.at(-1) ? w : null; };
function midPlay() {
  const w = inPlay(); if (!w) return null; const r = openRound(), t = play(hot), s = anim ? (performance.now() - anim) / 1000 : 0; if (s >= playEnd(t)) return null;
  const m = { g: { b: w.b, s: w.s }, b: w.on || [0, 0, 0] }; if (r.d == null) return m;
  const a = inning(r.d, { r, n: w.n }), z = r.g.ab.length > w.n ? inning(r.d, { r, n: w.n + 1 }) : a, was = a.done ? 0 : a.outs;
  return { ...m, d: r.d, was, outs: Math.min(Math.max(was, z.outs), was + outTimes(t).filter(x => s >= x).length), runs: Math.min(z.runs, a.runs + runsFor(hot).filter(x => x.home && s >= x.path.at(-1)[0]).length) };
}
const bug = (g, m = midPlay()) => `<div class="bug">${runnersOn() ? diamond(m ? m.b : basesNow(g)) : ""}<div class="ct"><b aria-label="${COUNT(m ? m.g : g)}">${(m ? m.g : g).b}-${(m ? m.g : g).s}</b><p>Balls<span>${lamps((m ? m.g : g).b, 3, "ba")}</span></p><p>Strikes<span>${lamps((m ? m.g : g).s, 2, "st")}</span></p>${bySides() ? `<p class="${m && m.outs > m.was ? "fresh" : ""}">Outs<span>${lamps(m?.outs ?? outsNow(sideIn(db.up) ?? sideUp()), OUTS, "ot")}</span></p>` : ""}</div></div>`;
/* The line under the bases: who's on, or whose turn it is once a side is out. */
const sitLine = g => { const r = openRound(), m = midPlay(); if (m) return runnersOn() ? `<p class="on">${onBases(m.b)}</p>` : ""; return r?.g === g && sideOut(r) ? `<p class="on">${SIDES[1 - r.d]}'s up next</p>` : runnersOn() ? `<p class="on">${onBases(basesNow(g))}</p>` : ""; };
/* A strikeout or a walk has no ball in the air, so the TV says it in words for a moment. */
const tapSaid = g => { const r = openRound(); return g && !hot && r?.g === g && /^(Strikeout|Walk|Foul ball|Your call|Not counted)/.test(g.last || "") && Date.now() - (r.at || 0) < 4000 ? esc(g.last) : ""; };
const saidNow = G => tapSaid(G) || (!demo && !hot && mode() !== "game" && Date.now() - lostAt < 4000 ? "No read" : "");
const sitCard = (p, G, m = midPlay()) => `${bySides() ? `<div class="sides"><h2>The game</h2><div class="vs">${SIDES.map((n, d) => `<div class="s${d}${p && (batSide() ?? sideIn(p.id)) === d ? " on" : ""}"><span>${n}</span><b>${m?.d === d ? m.runs : score()[d]}</b></div>`).join("")}</div></div>` : ""}${G ? bug(G) + sitLine(G) : ""}`;
/* Only the card is drawn again, so the ball in the air is never disturbed. */
function recard() { const p = player(db.up), G = !demo && openRound()?.p === db.up ? openRound().g : null; if (!G) return; const a = $("#tv .sit"), b = $("#tv .nums .bug"); if (a) { const x = sitCard(p, G); if (a.dataset.k !== x) { a.dataset.k = x; a.innerHTML = x; } } if (b) { const x = bug(G); if (b.outerHTML !== x) b.outerHTML = x; } }
const endKey = (p, what) => { const r = openRound(); return bySides() && r?.p === p.id && batted(r) ? `<button class="rnd nx" data-act="nextbat">Next<span>: ${esc(nextIn(r).name)}</span></button>` : r?.p === p.id ? `<button class="rnd" data-act="roundend">End<span> ${bySides() ? "at bat" : "round"}</span></button>` : `<button class="rnd" data-act="roundstart">Start<span> ${bySides() ? "at bat" : what}</span></button>`; };
function S_tv() {
  const p = player(db.up), was = cur(), s = was && !gone3(was) && !was.closed ? was : null, hs = p && s ? of(p.id, s.id) : [], fresh = newUp(p), last = demo || (fresh ? undefined : hs.at(-1)), G = !demo && openRound()?.p === db.up ? openRound()?.g : null, t = sum(hs), ever = p ? sum(of(p.id).filter(h => (sess(h.s) || {}).ball === (s?.ball || db.cfg.ball))) : null, ball = s?.ball || db.cfg.ball, past = !!p && of(p.id).some(h => h.s !== s?.id && (sess(h.s) || {}).ball === ball), beat = past ? ever : t;
  const row = (n, t) => `<div><b>${n}</b><span>${t}</span></div>`, up = last && last.up != null, d = last ? dir(last) : null, [dot, txt] = light(), g = p ? turnOf(p.id) : { score: 0, n: 0 }, game = derbyOn() && !demo, top = demo?.top, q = top ? player(demo.p) : p, S = flown(last), CK = !demo && clocked();
  $("#tv").classList.toggle("flat", !view3d); $("#tv").classList.toggle("y95", cityOf(parkKey())?.own === 4); $("#tv").classList.toggle("game", !!G); $("#tv").classList.toggle("bare", bare3()); $("#tv").classList.toggle("drone", DR.on);
  const seen = bare3(), hid = unseen(), hn = hid && openRound()?.p === p?.id ? hitsIn(openRound()).length : 0;
  const ctl = demo ? "" : `<div class="ctl">${seeKeys()}<div class="strip" role="group" aria-label="Who's up">${names()}</div><div class="big2">${tonight() ? `<button class="go" data-act="order">Batting order</button>` : ""}${p && !openRound() && lap() && tonight().filter(x => !bySides() || x.d === sideIn(p.id)).length > 1 ? `<button data-act="skip">Skip ${esc(p.name)}</button>` : ""}${mayUndo() && player(mayUndo().p) ? `<button data-act="roundback">Undo: ${esc(player(mayUndo().p).name)} back up</button>` : ""}${last && drawn(last) && !seen ? `<button class="go" data-act="replay">Replay</button>` : ""}${p && s && anyReel(p.id, s.id) && !hid ? `<button data-act="reel">Top hits</button>` : ""}${G?.was.length ? `<button data-act="gameback">Take back the last call</button>` : ""}${G?.ab.length && bySides() && !G.ask && !G.fix ? `<button data-game="fix">Fix the last call</button>` : ""}${p ? `<button data-act="batnext">Bat: ${esc(batShort(batKey(p, p), p)) || "not set"}</button>` : ""}${practice ? `<button data-act="fakehit">Pretend swing</button>` : ""}<button data-act="derby">${derbyOn() ? "End derby" : "Derby"}</button>${G || db.cfg.game || mode() === "bucket" ? "" : `<button data-act="men">${menOn() ? "Fielders off" : "Fielders"}</button>`}${mayFly() ? `<button data-act="fly">Fly around</button>` : ""}<button data-act="park">Park: ${esc(nameOf(parkKey()))}</button>${isMini() ? `<button data-act="sky">${{ day: "Day", sunset: "Sunset", night: "Night" }[skyNow()]}: tap for ${nextSky()}</button><button data-act="fence">Fence: ${esc(fenceSays(1))}</button>` : ""}<button data-act="sample">Sample hit</button>${seen ? "" : `<button data-act="view">${view3d ? "From above" : "3D"}</button>`}<button data-act="sound">${townNow() ? soundOn() ? "Mute sounds" : "Sounds on" : soundOn() ? "Mute crowd" : "Crowd noise"}</button><button data-act="tvhelp">Put it on a TV</button></div></div>`;
  if (seen) return `<div class="bar"><b>Cage <span>Night</span></b>${seeBar()}${practice ? "<i>Pretend<span> mode</span></i>" : ""}${p ? endKey(p, "round") : ""}${again_(last)}<button data-act="tvoff" aria-label="Leave the TV view">Exit</button></div>
  ${demo?.top && !live.on ? "" : `<div class="rdy ${dot}" role="status"><span class="lamp"></span>${txt}${tvMark()}</div>`}
  <div class="solo"><h2>${p ? esc(p.name) : "Who's up?"}</h2>${hid ? readBox(hn) : `<div class="vel${justNow() ? ` new"${justNow()}` : `"`}>${last ? r1(last.mph) : "--"}<small>mph</small></div><p class="far">${up && real(last) ? `<b>${r0(fly(last).ft)} ft</b> est. distance` : ""}</p>${bestOf(last) ? `<p class="pb ${bestOf(last)}">${BEST[bestOf(last)]}</p>` : ""}`}</div>
  ${coming().length ? `<div class="after"><span>Coming up</span>${coming().slice(0, 4).map(x => `<b>${esc(player(x).name)}</b>`).join("")}</div>` : ""}<div id="best" role="status"></div>${ctl}`;
  return `<canvas id="tvfield" class="${view3d ? "" : "flat"}"></canvas>
  <div class="tag">${top && top !== "one" ? `<span>No. ${top}</span>` : ""}<b>${demo && !top ? "Sample hitter" : q ? esc(q.name) : ""}</b>${last ? `<span>${r1(last.mph)}<i>mph</i></span>` : ""}</div>
  <div class="bar"><b>Cage <span>Night</span></b>${seeBar()}${demo || practice ? `<i class="${top ? "long" : ""}">${top ? `${top === "one" ? "Hit chart" : `${BY[reel.by]} hits`}, ${day(sess(demo.s).start)}` : demo ? "Sample<span> hit</span>" : "Pretend<span> mode</span>"}</i>` : ""}${p && !demo ? endKey(p, ripkenOn() ? "clock" : "round") : ""}${again_(last)}<button data-act="tvoff" aria-label="Leave the TV view">Exit</button></div>
  ${demo?.top && !live.on ? "" : `<div class="rdy ${dot}" role="status"><span class="lamp"></span>${txt}${tvMark()}</div>`}
  <div class="me"><div class="eye">${top === "one" ? `${kind(demo.up)}${demo.bat ? `, ${demo.bat} bat` : ""}` : top ? `No. ${top} of ${reel.of}${demo.bat ? `, ${demo.bat} bat` : ""}` : !demo && p && roundLine(p) || !demo && facts(p) || (p || demo) && "Now hitting" ? !demo && p && roundLine(p) || !demo && facts(p) || "Now hitting" : "Tap to pick"}</div><h2>${demo && !top ? "Sample hitter" : q ? esc(q.name) : "Who's up?"}</h2>${!last && beat ? `<div class="ev beat">${r1(beat.top)}</div><div class="evl">mph, ${past ? "your best ever" : "your best tonight"}</div>` : `<div class="ev">${last ? r1(last.mph) : "--"}</div><div class="evl">mph exit velo</div>`}${bestOf(last) ? `<p class="pb ${bestOf(last)}">${BEST[bestOf(last)]}</p>` : ""}
  <div class="nums">${row(up ? r0(last.up) + "°" : "--", "launch angle")}${row(up && real(last) ? r0(fly(last).ft) + " ft" : "--", demo && !top ? "our distance" : "distance, est.")}${top ? row(r0(Math.abs(d)) + "°", Math.round(d) === 0 ? "off center" : d < 0 ? "left of center" : "right of center") : demo ? (demo === SAMPLE ? row("213 ft", "other app") : "") + row(r0(Math.abs(d)) + "°", d < 0 ? "left of center" : "right of center") : derbyOn() ? row(g.score, unit(g.score)) + row(!SWINGS() ? g.n : g.done ? "Done" : SWINGS() ? SWINGS() - g.n : g.n, SWINGS() ? "swings left" : "swings") : G ? bug(G) + `<div class="wo"><b>${t ? r1(t.top) : "--"}</b><span>top tonight</span></div><div class="wo"><b>${past && ever ? r1(ever.top) : hs.length}</b><span>${past ? "best ever" : "hits tonight"}</span></div>` : menOn() ? (q => row(`${q.h}/${q.ab}`, "vs. fielders") + row(q.hr, q.hr === 1 ? "home run" : "home runs"))(line(hs)) : row(t ? r1(t.top) : "--", "top tonight") + (past ? row(ever ? r1(ever.top) : "--", "best ever") : row(hs.length, hs.length === 1 ? "hit tonight" : "hits tonight"))}</div>${deck(8, "under")}</div>
  ${tonight() && !demo && (G || bySides()) ? `<div class="lb sit">${sitCard(p, G)}${G ? "" : deck(4, "one")}</div>` : game && db.cfg.lb !== false || !game && db.cfg.lbtv ? `<div class="lb"><h2>${game ? KINDS[derbyKind()][derbyKind() === "ripken" ? 1 : 0] : "Top exit velo"}</h2><p>${game ? `Best turn, ${unit(2)}` : (db.cfg.board === "night" ? "Tonight" : "All nights") + ", mph"}${practice ? ", made-up names" : ""}</p>${(game ? ranks() : board()).slice(0, coming().length && !demo ? 3 : 5).map((x, i) => `<div class="${(!demo || top) && q && x.p.id === q.id ? "hot" : ""}"><em>${i + 1}</em><span>${esc(x.p.name)}</span><b>${game ? x.top : r1(x.top)}</b></div>`).join("") || `<p>${game ? "No swings yet" : "No hits saved yet"}</p>`}${deck(4)}</div>` : coming().length && !demo ? `<div class="lb only">${deck(4, "one")}</div>` : ""}
  <div id="best" role="status"></div>
  <div id="ump" role="status"></div>
  <div class="foot">${S && (S.call === "over" || S.score) ? `<div class="boom" id="boom" role="status">${S.call === "over" ? `<b>Home run</b>${S.score && derbyKind() !== "homer" ? `<span class="pt">+${S.score}</span>` : ""}<span>${r0(fly(last).ft)} ft</span><span>${r1(last.mph)} mph</span>` : `<b>+${S.score}</b><span>${S.marks.map(m => m.name).join(" and ")}</span>`}</div>` : ""}<div class="call${saidNow(G) ? " tap" : ""}" id="call" role="status">${saidNow(G)}</div>${isSample(demo) && want3d() ? `<p class="aimhint">Tap the field to hit it there</p>` : ""}${demo ? `<div class="big2"><button class="go" data-act="replay">Replay</button>${top && reel.list.length > 1 ? reel.i < reel.list.length - 1 ? `<button data-act="next">Next</button>` : `<button data-act="reel">Play them all again</button>` : ""}<button data-act="sound">${townNow() ? soundOn() ? "Mute sounds" : "Sounds on" : soundOn() ? "Mute crowd" : "Crowd noise"}</button>${top ? `${top !== "one" && reels(reel.p, reel.s, reel.by === "far" ? "hard" : "far").length ? `<button data-act="flipreel">${BY[reel.by === "far" ? "hard" : "far"]}</button>` : ""}<button data-act="reeloff">${reel.live ? "Back to hitting" : "Close"}</button>` : `${want3d() ? `<button data-act="shotkind">${SHOTS[shotKind][0]}: tap for ${SHOTS[(shotKind + 1) % 3][0].toLowerCase()}</button>${mayFly() ? `<button data-act="fly">Fly around</button>` : ""}` : ""}<button data-act="park">Park: ${esc(nameOf(parkKey()))}</button><button data-act="tvhelp">Put it on a TV</button>${db.up ? `<button data-act="sampleoff">Back to hitting</button>` : `<button data-act="tvoff">Close</button>`}`}</div>` : ""}</div>
  ${!demo && loose().length && !unsureTv() ? `<div class="cnt who"><b>${plural(loose().length, "hit is", "hits are")} saved</b><button data-act="loose">Whose?</button></div>` : ""}
  ${!CK && !demo && unsureTv() ? `<div class="cnt who"><b>Whose was the ${r1(unsure().mph)}?</b>${whoKeys(unsure())}</div>` : ""}
  ${CK ? `<div class="clk" role="timer" data-clk="${clockLook(CK)}">${clockBox(CK)}</div>` : ""}${G && !(!demo && unsureTv()) && !(sideOut(openRound()) && !G.fix) ? `<div class="cnt">${gameKeys(G)}</div>` : CK && clockKeys(CK) ? `<div class="cnt one">${clockKeys(CK)}</div>` : ""}
  ${DR.on ? droneKeys() : ctl}`;
}
/* ---------- flying around the park ----------
   One thumb is enough: drag to look, tap a spot to go there, and hold Forward to fly the way you're looking. On a computer the arrow keys and the wheel work too. It only moves the picture. A live hit, or Done, puts everything back. */
const DR = { on: false, at: null, go: [0, 0], v: [0, 0], to: null, keys: {}, last: 0, moved: false };
const mayFly = () => want3d() && P3.state !== "broken" && !!cityOf(parkKey())?.own && !openRound();
const droneKeys = () => `<div class="flykeys"><button class="flyend" data-act="flyend">Done</button>${DR.moved ? "" : `<p>Drag to look around. Tap a spot to fly there.</p>`}<div class="flypad" role="group" aria-label="Fly"><button data-fly="0,1">Up</button><button data-fly="1,0" class="f">Forward</button><button data-fly="0,-1">Down</button><button data-fly="-1,0">Back</button></div></div>`;
function droneOff() { if (!DR.on) return; Object.assign(DR, { on: false, at: null, to: null, go: [0, 0], v: [0, 0], keys: {} }); if (P3.park) P3.park.drone = null; $("#tv").classList.remove("drone"); P3.size = ""; }
/* One step of it, called for every picture. Speed eases in and out, and it's quicker the higher you are. */
function droneStep(now) {
  const d = DR.at, dt = Math.min(.06, Math.max(.001, (now - DR.last) / 1000)), k = DR.keys, big_ = cityOf(parkKey())?.own === 5 ? 1.7 : 1; DR.last = now; if (!d) return;
  const f = DR.go[0] + (k.ArrowUp || k.w ? 1 : 0) - (k.ArrowDown || k.s ? 1 : 0), u = DR.go[1] + (k.e ? 1 : 0) - (k.q ? 1 : 0), e = 1 - Math.exp(-dt * 4); d.yaw += ((k.ArrowRight || k.d ? 1 : 0) - (k.ArrowLeft || k.a ? 1 : 0)) * dt * 1.1;
  const fast = (34 + Math.max(0, d.z) * .55) * big_; DR.v[0] += (f * fast - DR.v[0]) * e; DR.v[1] += (u * fast * .6 - DR.v[1]) * e; if (f || u) DR.to = null;
  if (DR.to) { const t = DR.to, g = 1 - Math.exp(-dt * 1.9), turn = Math.atan2(Math.sin(t.yaw - d.yaw), Math.cos(t.yaw - d.yaw)); d.x += (t.x - d.x) * g; d.y += (t.y - d.y) * g; d.z += (t.z - d.z) * g; d.yaw += turn * g; d.pitch += (t.pitch - d.pitch) * g; if (Math.hypot(t.x - d.x, t.y - d.y, t.z - d.z) < .6) DR.to = null; }
  const c = Math.cos(d.pitch); d.x += Math.sin(d.yaw) * c * DR.v[0] * dt; d.y += Math.cos(d.yaw) * c * DR.v[0] * dt; d.z += (Math.sin(d.pitch) * DR.v[0] + DR.v[1]) * dt; P3.park.keepIn(d);
}
/* To a spot somebody tapped: most of the way there, at head height or a little over it, facing the same way they were looking at it. */
function droneTo(p) { const d = DR.at, k = cityOf(parkKey())?.own === 5 ? 2 : 1, dx = p.x - d.x, dy = p.y - d.y, far = Math.hypot(dx, dy) || 1, stop = Math.min(far * .5, 26 * k); DR.to = { x: p.x - dx / far * stop, y: p.y - dy / far * stop, z: p.z + 9 * k, yaw: Math.atan2(dx, dy), pitch: -.16 }; }
/* The fingers on the park. press: where one went down. A short press that hardly moved is a tap. */
{ const F = new Map(); let sum = 0, t0 = 0, gap = 0; const park = e => tvOn && e.target === P3.cv, spot = e => { const b = P3.cv.getBoundingClientRect(); return P3.park.spotAt((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); };
  const two = () => { const [a, b] = [...F.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  document.addEventListener("pointerdown", e => { const b = DR.on && e.target.closest?.("[data-fly]"); if (b) { DR.go = b.dataset.fly.split(",").map(Number); DR.moved = true; e.preventDefault(); return; } if (!DR.on || !park(e)) return; F.set(e.pointerId, [e.clientX, e.clientY]); if (F.size === 1) { sum = 0; t0 = e.timeStamp; } else { sum = 99; gap = two(); } });
  document.addEventListener("pointermove", e => { const a = F.get(e.pointerId); if (!a || !DR.on) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; F.set(e.pointerId, [e.clientX, e.clientY]); sum += Math.hypot(dx, dy); if (F.size === 2) { const g = two(); DR.v[0] += (g - gap) * 1.6; gap = g; DR.to = null; return; } if (sum < 7) return; const k = 1.5 / Math.max(320, Math.min(innerWidth, innerHeight)); DR.to = null; DR.at.yaw -= dx * k; DR.at.pitch += dy * k; });
  const up = e => { DR.go = [0, 0]; if (!F.delete(e.pointerId) || !DR.on || e.type === "pointercancel") return; if (!F.size && sum < 7 && e.timeStamp - t0 < 450) { const p = spot(e); DR.moved = true; if (p) droneTo(p); } }; for (const k of ["pointerup", "pointercancel"]) document.addEventListener(k, up);
  document.addEventListener("wheel", e => { if (DR.on && park(e)) { DR.to = null; DR.v[0] -= Math.sign(e.deltaY) * 26; } }, { passive: true });
  document.addEventListener("keydown", e => { if (!DR.on) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (k === "Escape") return act.flyend(); if (/^(Arrow(Up|Down|Left|Right)|[wasdqe])$/.test(k)) { DR.keys[k] = DR.moved = true; e.preventDefault(); } }); document.addEventListener("keyup", e => { delete DR.keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]; });
  /* the same tap, with the sample up, is where to hit it */
  document.addEventListener("click", e => { if (DR.on || !isSample(demo) || !in3d() || !park(e)) return; const p = spot(e) || (b => { const d = P3.park.where(), r = ((e.clientX - b.left) / b.width - .5) * 1.1; return { x: Math.sin(d.yaw + r) * 260, y: Math.cos(d.yaw + r) * 260 }; })(P3.cv.getBoundingClientRect()); if (p.y > 8) sampleTo(p.x * sizeNow, p.y * sizeNow); });
}
/* The buttons only come up when someone asks for them, or when nobody is picked yet. A tap on the park puts them away again,
   and so does picking a hitter or the R10 getting ready. They never cover the light, which sits at the top. */
let ctlT = 0;
const tuck = () => { clearTimeout(ctlT); $("#tv").classList.remove("show"); };
function peek(ms = 8000) { clearTimeout(ctlT); $("#tv").classList.add("show"); ctlT = setTimeout(tuck, ms); }
/* Sizes come from the space there really is, since a phone's address bar and the Claude app both take some of the screen. */
function fit() { const el = $("#tv"), w = el.clientWidth, h = el.clientHeight; if (!w || !h) return false; el.classList.toggle("tall", h >= w); el.style.setProperty("--u", Math.min(...(h >= w ? [w / 100, h / 165] : [h / 104, w / 196])).toFixed(3) + "px"); return true; }
/* Every heading starts a card. */
const cards = html => html.split(/<!--card-->|(?=<!--open-->)|(?=<h2[ >])/).map((x, i) => i ? `<section class="${x.startsWith("<!--open-->") ? "open" : "card"}">${x}</section>` : x).join("");
/* ---------- the 3D park ----------
   park3d.js is our own code plus three.js. It loads only when the TV view opens. If the phone can't run it
   smoothly it steps down in detail, and after that the drawn park takes over, so there is always a picture. */
const DETAIL = [[1.5, 1], [1, .7], [.75, .4]], SLOW = "cagenight.slow3d", OLDKIDS = "cagenight.oldkids";
const P3 = { state: "none", park: null, cv: null, level: 0, key: "", n: 0, sum: 0, last: 0, size: "" };
const PARK = "on", park3 = () => db.cfg.real || PARK;   /* which park shows until someone picks in Setup */
const want3d = () => view3d && isMini() && park3() !== "off" && !store.get(SLOW, false);
/* The file is fetched quietly after the app opens. The park itself is built when the TV view opens, before any ball flies. */
function load3d(ahead) {
  if (P3.state === "ready" && P3.built !== looks3d()) { try { P3.park.stop(); } catch (e) {} P3.cv.remove(); Object.assign(P3, { state: "none", park: null, cv: null, kidsUp: false, sides: false, life: false }); }   /* another park was picked */
  if (P3.state !== "none" || !want3d()) return;
  if (typeof Park3D !== "undefined") return ahead ? 0 : make3d();
  P3.state = "loading"; const el = document.createElement("script"); el.src = "park3d.js"; el.onload = () => { P3.state = "none"; if (tvOn || touring) load3d(); }; el.onerror = () => { P3.state = "none"; log("The 3D park didn't load, so the drawn one is showing"); }; document.head.append(el);
}
/* The 3D park is always built at its 200 ft size. When a park is played smaller, everything sent to it is blown up to match, which looks the same and draws just as fast. */
const big = v => v / sizeNow, blow = T => sizeNow === 1 || !T ? T : { ...T, pts: T.pts.map(p => p.map(big)), ...(T.roll ? { roll: T.roll.map(p => p.map(big)) } : {}), ...(T.men ? { men: T.men.map(m => { const o = { ...m }; for (const k of ["x0", "y0", "x1", "y1"]) if (o[k] != null) o[k] = big(o[k]); if (o.b) o.b = { ...o.b, x1: big(o.b.x1), y1: big(o.b.y1) }; return o; }) } : {}), ...(T.acts ? { acts: T.acts.map(a => a.far ? { ...a, far: big(a.far) } : a) } : {}) }, blowAt = l => sizeNow === 1 ? l : l.map(o => { const q = { ...o }; for (const k of ["x", "y", "dx", "dy", "r", "w", "tall", "up"]) if (typeof q[k] === "number" && !(k === "tall" && "look" in o)) q[k] = big(q[k]); if (q.next) q.next = q.next.map(p => p.map(big)); return q; });
/* Day, sunset or night, for every park. Nothing picked is how each park has always looked: the local fields by day, the big league ones at sunset with the lights on.
   A local field has no sunset of its own, so there it's day. */
function skyAt(k) { const s = db.cfg.sky; return s === "night" ? "night" : cityOf(k)?.own ? "day" : s === "day" ? "day" : "sunset"; }
function skyNow() { return skyAt(parkKey()); }
function night() { return skyNow() === "night"; }
/* The town fields have a season: spring, summer or fall, starting on summer. Winter is a joke that stays out of sight until the word Season is pressed and held. The big league parks have none. */
const SEASONS = [["spring", "Spring"], ["summer", "Summer"], ["fall", "Fall"], ["winter", "Winter"]], hasSeason = () => !!cityOf(parkKey())?.own, seasonNow = () => SEASONS.some(([k]) => k === db.cfg.season) ? db.cfg.season : "summer"; let snowSeen = false;
const seasonPick = () => { const on = seasonNow(), l = SEASONS.filter(([k]) => k !== "winter" || snowSeen || on === "winter"); return `<div class="lab"><b class="snowkey">Season</b></div><div class="seg" role="group" aria-label="Season">${l.map(([k, n]) => `<button type="button" data-pick="season|${k}" aria-pressed="${k === on}">${n}</button>`).join("")}</div>`; };
/* the richer light and ground, at the local parks */ const richOn = () => db.cfg.rich !== "off"; const looks3d = () => parkKey() + { day: "/day", night: "/night", sunset: "" }[skyNow()] + (hasSeason() ? "/" + seasonNow() + (richOn() ? "/rich" : "") : "");
function setSky(v) { if (v === "night" || v === "day") db.cfg.sky = v; else delete db.cfg.sky; kept = null; hot = null; anim = 0; save(); }
function picOf(k) { return `parks/${skyAt(k) === "night" ? "night/" : skyAt(k) === "day" && !cityOf(k)?.own ? "day/" : ""}${k}.webp`; }   /* the picker's picture of it, in the same light */
const nextSky = () => { const l = cityOf(parkKey())?.own ? ["day", "night"] : ["day", "sunset", "night"]; return l[(l.indexOf(skyNow()) + 1) % l.length]; };
const spec3d = () => { const base = big(park()[3]), C = cityOf(onNow), seats = MINIWALL.slice(0, -1).map((_, i) => seatsAt(i)?.map(big) || null), wall = sizeNow === 1 ? MINIWALL : MINIWALL.map(p => ({ d: p.d, r: big(p.r), h0: big(p.h0), h1: big(p.h1) })); return C ? { wall, size: sizeNow, night: night(), day: skyNow() === "day", seats, base, tall: -1, colors: { seat: C.s, seat2: C.s, wall: C.w }, board: C.b, tex: C.t, props: C.p, berm: C.berm, city: C.c, seed: 11 + [...C.n].reduce((a, c) => a * 31 + c.charCodeAt(0) & 65535, 7), hiTop: C.hi, grow: C.grow, own: C.own, ...(C.own ? { season: seasonNow(), real: richOn() } : {}), name: C.own && C.n.toUpperCase() } : { wall, size: sizeNow, night: night(), day: skyNow() === "day", seats, base, tall: 0, boston: true, props: [["flag", -9], ["pens", 16.5, 38.5], ["ladder"], ["redseat", 30.5], ["backwall", -8, 38]] }; };
function make3d() {
  if (!demo && hot && anim && performance.now() - anim < 9000 && tvOn) { P3.state = "loading"; setTimeout(make3d, 1500); return; }   /* never in the middle of a hit */
  try {
    const cv = document.createElement("canvas"); cv.id = "tv3d"; cv.addEventListener("webglcontextlost", e => { e.preventDefault(); drop3d("the phone took its graphics back"); });
    P3.built = looks3d(); P3.park = Park3D.stadium(cv, spec3d());
    Object.assign(P3, { cv, state: "ready", level: 0, slowRich: false, key: "", size: "", n: 0, sum: 0 }); log("3D park ready"); kids3d(); if (demo && !touring) shown(demo); if (tvOn) field();
  } catch (e) { drop3d(e.message); }
}
/* The ballplayers come in after the park does, so nothing waits on them. If their file doesn't load, or this phone can't keep up with them, the drawn figures play instead. */
async function kids3d() {
  if (!Park3D.loadKids || store.get(OLDKIDS, false)) return; const park = P3.park;
  try {
    P3.kids ||= fetch("kids.glb").then(r => { if (!r.ok) throw new Error("not there"); return r.arrayBuffer(); }).then(Park3D.loadKids); const K = await P3.kids;
    const go = () => { if (P3.park !== park) return; if (anim && performance.now() - anim < 9000 && tvOn && !demo) return setTimeout(go, 700);   /* never in the middle of a hit */ park.girls?.(girlsOn(), girlUp()); park.kids(K); P3.kidsUp = true; P3.key = ""; sides(K); crowd(); if (tvOn) field(); }; go();
  } catch (e) { P3.kids = null; log("The new players didn't load, so the drawn ones are playing: " + e.message); }
}
/* The town park has three fields. While kids hit on one, made up games go on at the other two, far off and small. They're only for looks: no call, hit or number has anything to do with them.
   They need the new ballplayers, and they're the first thing to go when a phone falls behind. Nobody plays there at night: those fields have no lights. */
const sidesOn = () => db.cfg.nextdoor !== "off", hasSides = k => [1, 3, 5].includes(cityOf(k)?.own);
async function sides(K) {
  const park = P3.park, want = !!park?.games && sidesOn() && P3.kidsUp && !P3.slowSides && !P3.level; if (!park || want === !!P3.sides && (!want || P3.sideGirls === girlsOn())) return; if (!want) { P3.sides = false; park.games?.(null); return; }
  P3.sides = true; park.heard = farCrack; P3.sideGirls = girlsOn(); park.games(K || await P3.kids, girlsOn());
}
/* Everybody else at the park: families walking in, people in the stands, kids on the swings, cars in and out of the lot. They're made up and only for looks, like the games next door, and they know nothing but the ball and how big a hit it was.
   They come a few at a time between hits, so the picture never stops for them. On a slow phone half of them stay home, and then all of them. */
async function crowd() {
  const park = P3.park, want = !!park?.lively && !!Park3D.loadFolks && sidesOn() && !!P3.kidsUp && !P3.slowLife && !P3.level; if (!park || want === !!P3.life) return; P3.life = want; if (!want) return park.people?.(null);
  try {
    P3.folks ||= fetch("folks.bin").then(r => { if (!r.ok) throw new Error("not there"); return r.arrayBuffer(); }).then(Park3D.loadFolks); const F = await P3.folks; if (P3.park !== park || !P3.life) return;
    await park.people(F, async () => { do await new Promise(r => setTimeout(r, 24)); while (P3.park === park && tvOn && anim && performance.now() - anim < 9000); }); if (P3.park === park && P3.slowSides) park.fewer?.();
  } catch (e) { P3.folks = null; P3.slowLife = true; log("The people at the park didn't load: " + e.message); }
}
/* How hard the crowd should take a hit: only ever against that kid's own hits. It reads what's saved and changes nothing. Watching the same hit again is a smaller thing. */
const thrill = h => { const was = P3.took === h?.id, l = h && !demo ? of(h.p).filter(x => x.id !== h.id && x.mph > 0) : [], top = Math.max(0, ...l.map(x => x.mph)); P3.took = h?.id; return { more: ({ ever: 1, day: .6 }[bestOf(h)] || 0) * (was ? .3 : 1), heat: !was && l.length >= 5 && h.mph >= top * .93 ? .12 : 0 }; };
const clip01 = v => Math.max(0, Math.min(1, v));
/* a bat, a long way off */
function farCrack() {
  if (!SND.bed || !tvOn || !soundOn() || anim && performance.now() - anim < 9000) return; const a = SND.ac, n = a.currentTime, o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(1500 + Math.random() * 300, n); o.frequency.exponentialRampToValueAtTime(900, n + .08); f.type = "lowpass"; f.frequency.value = 1700; g.gain.setValueAtTime(.0001, n); g.gain.linearRampToValueAtTime(.022, n + .004); g.gain.exponentialRampToValueAtTime(.0001, n + .13); o.connect(f).connect(g).connect(SND.out); o.start(n); o.stop(n + .15);
}
function drop3d(why, slow) { log("3D park off: " + why); try { P3.park && P3.park.stop(); } catch (e) {} P3.cv && P3.cv.remove(); Object.assign(P3, { state: slow ? "none" : "broken", park: null, cv: null, kidsUp: false, sides: false, life: false }); if (slow) store.set(SLOW, true); if (tvOn) field(); }
function size3d() {
  const tv = $("#tv"), w = tv.clientWidth, h = tv.clientHeight, box = tv.getBoundingClientRect(), bar = $("#tv .bar").getBoundingClientRect(), me = $("#tv .me").getBoundingClientRect(), foot = $("#tv .foot").getBoundingClientRect(), tall = h >= w;
  const fly = tv.classList.contains("fly") || DR.on, lb = $("#tv .lb")?.getBoundingClientRect(), left = fly || tall ? 0 : me.width * .8 / w, right = fly || tall || !lb || !lb.width ? 1 : 1 - lb.width * .92 / w;
  const y = fly ? 0 : (tall ? me.bottom : bar.bottom) - box.top, end = fly ? h : tall ? Math.min(h, foot.top - box.top + 1) : h, dpr = Math.min(devicePixelRatio || 1, DETAIL[P3.level][0], Math.max(.9, Math.sqrt(4.2e6 / Math.max(1, w * h))) /* a big screen gets no finer a picture than anybody can see from across a room */), key = [w, h, Math.round(y), Math.round(end), dpr, P3.level, left.toFixed(2), right.toFixed(2)].join();
  if (key === P3.size) return; P3.size = key; P3.park.size(w, h, dpr, { y, h: Math.max(120, end - y), left, right }); P3.park.crowd(DETAIL[P3.level][1]); P3.park.less = P3.level ? 1 : 0;
}
/* ---------- on fire ----------
   A ball gets a fire trail when it's in the top HOT percent of what this kid hits, against his own hits with the same ball and nobody else's. Only hits he got hold of count toward that
   (at least SOLID of what his hard ones usually are), so topped balls and foul tips don't pull the line down. A new kid needs WARMUP of those first. LASTS: how many of his latest hits it looks at. */
const HOT = 10, SOLID = .75, WARMUP = 8, LASTS = 300, hotPct = () => db.cfg.fire === "off" ? 0 : +db.cfg.fire || HOT;
const hotLine = h => { const ball = (sess(h.s) || {}).ball, l = db.hits.filter(x => x.p === h.p && x.id !== h.id && x.t <= h.t && x.mph > 0 && (sess(x.s) || {}).ball === ball).sort((a, b) => b.t - a.t).slice(0, LASTS).map(x => x.mph).sort((a, b) => b - a), hard = l[Math.floor(l.length * .15)], ok = l.filter(m => m >= hard * SOLID); return ok.length < WARMUP ? Infinity : ok[Math.max(0, Math.ceil(ok.length * hotPct() / 100) - 1)]; };
const onFire = h => !!h && !!h.p && !demo && hotPct() > 0 && r0(h.mph * 10) >= r0(hotLine(h) * 10);
/* Contact comes first. The picture opens right behind home plate with the ball still there, and waits for the phone to draw it smoothly (LOOK at least, MOSTWAIT at most). No bat sound: the real one is in the room. A HANG later the ball
   leaves from that spot. With nobody in the box (a bucket or a derby) there's no swing to look at, so it goes as soon as the phone is drawing smoothly. The clock (anim) reads zero as it leaves, so a slow phone, a late reading or a long first picture never eats the start of a hit. */
const LOOK = .28, MOSTWAIT = 1.3, HANG = .12, contact = { take: -1, struck: -1, n: 0, t0: 0, hang: HANG };
function ready(now, gap, h) {
  const swung = batsUp(h), hang = swung ? HANG : .03; if (!anim) { Object.assign(contact, { take: takes, n: 0, t0: now, hang }); anim = now + ((swung ? LOOK : 0) + hang) * 1000; return "open"; }
  if (contact.struck === takes) { const s = (now - anim) / 1000; if (gap > 140 && gap < 5000 && s < 1.6 + gap / 1000) { anim = Math.min(now, anim + gap - 34); return "late"; } return ""; }   /* a hitch right after contact: pick up where the ball was */
  if (gap < 100) contact.n++; else contact.n = 0; if (contact.n < 3 && now - contact.t0 < MOSTWAIT * 1000) anim = Math.max(anim, now + hang * 1000 + 60);
  if (now < anim - hang * 1000) return ""; contact.struck = takes; anim = now + hang * 1000; return "hit";
}
/* At contact the picture is right behind the plate, then goes up over it. Setup can send it higher sooner. */
const eyesOn = () => db.cfg.eyes !== "off";
/* In a game whoever hit it swings, in the 3D stadium only, and he's the runner too. On a foul he swings and watches it go. For the picture only: the hit was already read. */
const withBat = (l, run, h, s) => { const me = run.find(r => r.me), q = me && l.find(q => q.k === me.k); if (q) q.bat = s; else if (batsUp(h) && !me) l.push({ k: "bat" + h.id, p: h.p, x: -2, y: -1.5, go: false, c: batOf(h), bat: s, stay: true }); return l; };
function field3d(last, flying, still, tell) {
  sides(); crowd();
  onScreen = young(last && drawn(last) && last !== demo ? last.p : db.up);
  const tv = $("#tv"), t = last && drawn(last) ? show(last) : null, key = (t ? last.id + "/" + takes : "empty") + shape() + (derbyOn() && !demo ? JSON.stringify(derby()) : "") + (menOn() && !demo) + shirts() + kidsOn() + girlsOn() + girlUp() + holds(nowOn()) + onScreen + eyesOn(), run = t && last ? runs(last) : [];
  if (P3.cv.parentNode !== tv) tv.prepend(P3.cv);
  size3d(); if (P3.key !== key) { P3.key = key; if (P3.kidsUp) P3.park.girls?.(girlsOn(), girlUp()); P3.park.targets(derbyOn() && !demo ? blowAt(targets()) : []); P3.park.fence?.(closer() ? big(closer()) : 0, closer() + " FT"); P3.park.bags?.(big(leg_())); P3.park.men(menOn() && !demo ? blowAt(stand()) : [], KIT[shirts()]); P3.park.calm = still || !flying; if (P3.life) Object.assign(P3.park, thrill(t && flying ? last : null)); P3.park.low = eyesOn(); P3.park.back = !!demo?.top; P3.park.angles = angled; const v = t?.ump?.to > 1 ? { ...t, ump: null } : t;   /* the park only moves in on first; for a play at another bag it stays with the ball */ const v2 = !v ? v : onFire(last) ? { ...blow(v), hot: true } : { ...blow(v) }; P3.shot = null; if (v2) P3.shot = v2.shot = flying && !still && !demo && CUTAWAYS && db.cfg.cuts === "on" ? cutFor(v, last) : null; P3.park.play(v && inTrees(v) >= 0 ? { ...v2, leaf: inTrees(v) } : v2, t && r1(last.mph) + " MPH"); }
  let told = false, encore = false, wide = tv.classList.contains("fly");
  const go = () => { raf = requestAnimationFrame(go); try { step(); } catch (e) { cancelAnimationFrame(raf); drop3d(e.message); } };
  const step = () => {
    const now = performance.now(), gap = now - P3.last; if (flying && still && !anim) { anim = now; cheer(t); tv.classList.remove("show"); plan(); } if (flying && !still && (!anim || now - anim < 9000)) { const r = ready(now, now - (P3.drew || 0), last); P3.drew = now; if (r === "open") tv.classList.remove("show"); if (r === "hit") { cheer(t, 1, contact.hang); if (SOUNDS && !demo) foley({ ...t, shot: P3.shot }, run, contact.hang); } if (r) plan(); }
    const s = flying && !still ? (now - anim) / 1000 : t ? t.secs + 90 : 0, busy = flying && !still && s < P3.park.length(t) + (t.roll?.length || 0) * .01 + 2; if (tv.classList.contains("fly") !== wide) { wide = !wide; size3d(); } if (flying && !still && !encore && s >= P3.park.again(t)) { encore = true; if (angled !== "now") cheer(t, .6); }
    if (flying && !still && angled && t && t.call !== "over" && s > P3.park.length(t) + .2) { angled = ""; P3.park.angles = ""; }   /* seen it: back to the usual view */
    if (DR.on) { droneStep(now); P3.park.drone = DR.at; } else if (P3.park.drone) P3.park.drone = null;
    if (!busy && !DR.on && gap < (P3.park.life && !P3.slowSides ? 31 : 62)) return; P3.last = now;            /* between hits the crowd moves at an easy pace, to keep the phone cool. People walking need it a little quicker */
    if (busy && s > .4 && gap < 250) {
      P3.sum += gap; if (++P3.n >= 45) { const avg = P3.sum / P3.n; P3.n = P3.sum = 0; if (avg > 42 && P3.park.real && !P3.slowRich) { P3.slowRich = true; P3.park.real.plain(); log(`The park has simpler ground and leaves now: ${r0(1000 / avg)} pictures a second`); } else if (avg > 42 && P3.sides) { P3.slowSides = true; sides(); P3.park.fewer?.(); log(`The games on the other fields stopped: ${r0(1000 / avg)} pictures a second`); } else if (avg > 42 && P3.life) { P3.slowLife = true; crowd(); log(`The people at the park went home: ${r0(1000 / avg)} pictures a second`); } else if (avg > 42) { if (++P3.level >= DETAIL.length && P3.kidsUp) { P3.level--; P3.kidsUp = false; store.set(OLDKIDS, true); P3.park.kids(null); P3.key = ""; log(`The drawn players are back: ${r0(1000 / avg)} pictures a second`); return field(); } if (P3.level >= DETAIL.length) { P3.level = 0; return drop3d(`${r0(1000 / avg)} pictures a second on the lowest detail`, true); } log(`3D park detail down to ${P3.level + 1}, was ${r0(1000 / avg)} pictures a second`); size3d(); } }
    }
    if (!busy && !DR.on && P3.kidsUp !== null) try { P3.park.warm?.(); } catch (e) { P3.park.warm = null; log("Couldn't get the far side ready: " + e.message); }
    try { P3.park.runners?.(blowAt(flying && !still && s < t.secs + .6 ? withBat(whereRun(run, Math.max(0, s)), run, last, s) : standing()).map(q => ({ ...q, girl: asGirl(player(q.p)), left: player(q.p)?.hand === "L", kit: kitOf(q), tall: 58 - (onScreen ? YOUNGER[+onScreen]?.tall || 0 : 0) }))); P3.park.frame(t ? clip01(s / t.secs) : 0, s, now / 1000); } catch (e) { return drop3d(e.message); }
    if (t && !told && s >= t.secs) { told = true; tell(); }
  }; go();
}

/* ---------- a personal best ----------
   By exit speed. Only ever against their own hits. An all-time best needs saved hits from an earlier night, and at least five in all. A best of the night needs three hits
   earlier that night, so a first swing never sets one off. */
const tonightBest = h => { const l = of(h.p, h.s), b = l.slice(0, l.findIndex(x => x.id === h.id)); return b.length >= 3 && r0(h.mph * 10) > Math.max(...b.map(x => r0(x.mph * 10))); };
const bestOf = h => !h || demo ? "" : h.pb ? "ever" : tonightBest(h) ? "day" : "", BEST = { ever: "All-time best", day: "Best tonight" };
/* Every hit that kid has saved counts. Each number pops up once: db.miles remembers the hit that did it. */
const MILES = [100, 300, 500], mileOf = h => { const m = h && !demo && db.miles?.[h.p]; return m ? +Object.keys(m).find(n => m[n] === h.id) || 0 : 0; };
const reached = h => { const n = of(h.p).length, m = (db.miles ||= {})[h.p] ||= {}; if (MILES.includes(n) && !m[n]) m[n] = h.id; else if (!Object.keys(m).length) delete db.miles[h.p]; };
const season = t => [10, 11, 0, 1, 2].includes(new Date(t).getMonth()) ? "this off season" : "so far";
const popsOf = h => { if (unseen()) return []; const b = bestOf(h), m = mileOf(h), play_ = demo || !bySides() ? null : did(h); return [b && [b, `<b>${BEST[b]}</b><span>${r1(h.mph)}<i>mph</i></span>`], play_ && (play_.out || play_.runs) && [play_.out ? "side" : "runs", play_.out ? `<b>${OUTS} outs</b><span>${SIDES[1 - play_.d]}'s up</span>` : `<b>${plural(play_.runs, "run scores", "runs score")}!</b><span>${SIDES[play_.d]} ${play_.total}</span>`], m && ["mile", `<b>${m} balls hit ${season(h.t)}</b><span>${m}</span><b>Way to go, ${esc(player(h.p)?.name || "")}!</b>`]].filter(Boolean); };
const BESTFOR = 3.6, landed = t => t ? (t.call === "over" ? playFor(t) : Math.max(t.secs + .5, t.ump ? t.ump.at + 2 : 0)) + .15 : .4;
/* ---------- a home run ---------- */
/* Shown from the moment the ball clears the wall. The next hit replaces it at once, so nobody waits. */
const PARTY = 4.15, partyAt = t => t.call === "over" ? t.secs + .25 : t.score ? t.marks.at(-1).i * .01 : Infinity; let partyT = [];
const in3d = () => P3.state === "ready" && want3d(), lookAgain = t => t && in3d() ? (P3.park.angles = angled, P3.park.again(t)) : Infinity, playFor = t => in3d() ? (P3.park.angles = angled, P3.park.length(t)) : t.secs + (t.call === "over" ? PARTY : 0);
/* While a ball is in the air the picture belongs to the ball: only a small name and speed stay up. The big words wait
   until a home run is down, and the numbers and names come back once it's all been seen. */
function party() {
  recard(); const tv = $("#tv"), el = $("#boom"), on = hot && anim && flown(hot), t = on ? show(hot) : null, s = on ? (performance.now() - anim) / 1000 : 0, at = on ? partyAt(t) : 0, big = on && t.call === "over", two = on ? lookAgain(t) : Infinity;
  tv.classList.toggle("fly", !!on && (s < (big || !two ? playFor(t) : Math.max(t.secs + .5, t.ump ? t.ump.at + 2 : 0)) || s >= two && s < playFor(t)));
  { const u = $("#ump"), k = !on || !two ? "" : t.ump && s >= t.ump.at && s < t.ump.at + 2 ? (t.ump.safe ? "safe" : "out") : t.err && t.slip && s >= t.slip && s < Math.min(t.slip + 1.5, t.ump?.at ?? 99) ? "slip" : ""; if (u && u.dataset.k !== k) { u.dataset.k = k; u.className = k ? "on " + k + (k !== "slip" && t.ump.to > 1 ? " side" : "") : ""; u.textContent = { safe: "Safe!", out: "Out!", slip: "Error!" }[k] || ""; } }
  { const u = $("#best"), l = hot && anim && two ? popsOf(hot) : [], n = l.length ? (performance.now() - anim) / 1000 - landed(t) : -1, x = n >= 0 && l[Math.floor(n / BESTFOR)] || ["", ""]; if (u && (u.dataset.k || "") !== x[0]) { u.dataset.k = x[0]; u.className = x[0] ? `on ${x[0]}` : ""; u.innerHTML = x[1]; if (x[0] && x[0] !== "day" && x[0] !== "side") hurrah(); } }
  if (el) el.classList.toggle("on", !!on && (big && (two && s >= at && s < at + PARTY || two < Infinity && s >= playFor(t) - 2.35 && s < playFor(t)) || !big && two && s >= at && s < at + PARTY));
}
/* In a game, once the hit has been seen, the picture goes back behind the plate for the next pitch: the bases, the count and who's up. The line comes back with Replay. */
const LINGER = 2.4, inGame = () => !demo && !!openRound()?.g && openRound().p === db.up, plate = () => { if (!tvOn || demo || !inGame()) return; hot = null; anim = 0; draw(); };
function plan() { partyT.forEach(clearTimeout); partyT = []; party(); if (!hot) return; const been = anim ? (performance.now() - anim) / 1000 : 0; const pops = popsOf(hot).length; if (pops) for (const x of Array.from({ length: pops + 1 }, (_, i) => landed(flown(hot)) + i * BESTFOR)) if (x > been) partyT.push(setTimeout(party, (x - been) * 1000 + 30)); if (inGame()) { const x = angled === "now" && drawn(hot) && in3d() ? playFor(show(hot)) + .3 : landed(flown(hot)) + pops * BESTFOR + LINGER; partyT.push(setTimeout(plate, Math.max(0, x - been) * 1000 + 60)); }
  if (!flown(hot)) return; const t = show(hot), at = partyAt(t), two = lookAgain(t), land2 = two < Infinity ? playFor(t) - 2.35 : 1e5, gone = anim ? (performance.now() - anim) / 1000 : 0; for (const x of [...(inPlay() ? [...outTimes(t), ...runsFor(hot).filter(x => x.home).map(x => x.path.at(-1)[0]), playEnd(t)] : []), at, at + PARTY, t.secs + .5, t.slip ?? 1e5, (t.slip ?? 1e5) + 1.5, t.ump?.at ?? 1e5, (t.ump?.at ?? 1e5) + 2, two, land2, playFor(t)]) if (x < 1e4 && x > gone) partyT.push(setTimeout(party, (x - gone) * 1000 + 20)); }
/* Fireworks for the drawn park. The 3D park sets off its own. */
function sparks(cv, s) {
  const c = cv.getContext("2d"), w = cv.clientWidth, h = cv.clientHeight, rnd = n => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); }; c.save(); c.globalCompositeOperation = "lighter";
  for (let k = 0; k < 11; k++) { const a = s - k * .42; if (a < 0 || a > 1.8) continue; const x = w * (.36 + rnd(k + 1) * .28), y = h * (.16 + rnd(k + 20) * .16), R = Math.min(w, h) * (.09 + rnd(k + 40) * .06) * (1 - Math.exp(-a * 3)); c.fillStyle = ["#ffd166", "#6ee7a8", "#ff7a6b", "#7cc4ff", "#ff9be0"][k % 5]; c.globalAlpha = Math.max(0, 1 - a / 1.8);
    for (let i = 0; i < 46; i++) { const g = i * 2.399, q = Math.sqrt((i + .5) / 46); c.beginPath(); c.arc(x + Math.cos(g) * q * R, y + Math.sin(g) * q * R + a * a * h * .02, Math.max(1.2, w / 640), 0, 7); c.fill(); } }
  c.restore();
}

/* ---------- crowd noise ---------- */
/* Real crowd recordings, the same two the owner's football app plays in its two minute drill, trimmed by sound/real.py. */
const SND = { ac: null, bed: null, roar: null, buf: {} };
const soundOn = () => db.cfg.sound !== "off";
/* Older iPhones can't play the first kind of file, so there's a second. */
async function clip(n) {
  let bad; for (const kind of isApple ? ["m4a", "webm"] : ["webm", "m4a"]) try { const f = await fetch(n + "." + kind); if (!f.ok) throw new Error("no " + n); return await SND.ac.decodeAudioData(await f.arrayBuffer()); } catch (e) { bad = e; }
  throw bad || new Error("no " + n);
}
async function openSound() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC || !soundOn() || bare3()) return;
  try {
    if (!SND.ac) { SND.ac = new AC(); SND.out = SND.ac.createDynamicsCompressor(); SND.out.connect(SND.ac.destination); }
    SND.ac.resume().catch(() => {});
    if (!SND.buf.crowd) { SND.buf.crowd = SND.buf.roar = 1; for (const n of ["crowd", "roar"]) SND.buf[n] = await clip(n); if (SOUNDS) clip("field").then(b => { SND.buf.field = b; }).catch(e => log("No field sounds: " + (e && e.message))); }
    await bedNow();
  } catch (e) { SND.buf = {}; log("No crowd noise: " + (e && e.message)); }
}
/* At a town field it isn't a stadium: a light breeze, a bird now and then, and a few parents clapping. All of it is ours, made from scratch by soundmaker/outside.py. The big league parks keep their crowd. */
const townNow = () => !!cityOf(onNow)?.own, FOLKS = [[0, 3], [3.2, 4.6]];
async function bedNow() {
  const town = townNow(); if (SND.bed && SND.bed.town !== town) { const { src, g } = SND.bed, n = SND.ac.currentTime; SND.bed = null; hush(); g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .3); try { src.stop(n + 1.5); } catch (e) {} }
  if (town && !SND.buf.outside) { SND.buf.outside = SND.buf.folks = 1; try { for (const n of ["outside", "folks"]) SND.buf[n] = await clip(n); } catch (e) { log("No outdoor sounds: " + (e && e.message)); } }
  const b = SND.buf[town ? "outside" : "crowd"]; if (SND.bed || !b?.duration || !tvOn || !soundOn() || town !== townNow()) return;
  const src = SND.ac.createBufferSource(), g = SND.ac.createGain(), at = town ? .5 : 1; src.buffer = b; src.loop = true; src.loopStart = at; src.loopEnd = town ? 36.5 : 19; g.gain.value = 0; g.gain.linearRampToValueAtTime(town ? OUTSIDE : .22, SND.ac.currentTime + 1.5); src.connect(g).connect(SND.out); src.start(0, at); SND.bed = { src, g, town };
}
const OUTSIDE = .2;
/* how many hands: 0 a few, 1 some, 2 all of them */
function claps(n, at, v) { const b = SND.buf.folks; if (!b?.duration) return; const src = SND.ac.createBufferSource(), g = SND.ac.createGain(); src.buffer = b; src.playbackRate.value = .96 + Math.random() * .08; g.gain.value = v; src.connect(g).connect(SND.out); src.start(at, ...FOLKS[n]); SND.roar = { src, g }; }
function hush(secs = .3) { for (const s of SND.play || []) try { s.stop(); } catch (e) {} SND.play = null; if (!SND.roar) return; const { src, g } = SND.roar, n = SND.ac.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, secs / 3); try { src.stop(n + secs * 2); } catch (e) {} SND.roar = null; }
function closeSound() { if (!SND.ac) return; hush(.1); if (SND.bed) { try { SND.bed.src.stop(); } catch (e) {} SND.bed = null; } SND.ac.suspend().catch(() => {}); }
/* It builds while the ball is in the air, roars if it clears the wall, and settles. A new hit cuts the old cheer short. */
/* The sounds of the play: the ball into a glove, feet running, a kid sliding on the grass, a ball landing or off the fence. All in one small file, field.webm or .m4a: where each one starts and how long it is, in seconds.
   Steps, leather, cloth and thuds are Kenney's (CC0, see sounds-license.txt); the pop, slide and fence are ours, made from noise and mixed with them. */
const FOLEY = { pop: [[0.0,0.2],[0.26,0.2],[0.52,0.2],[0.78,0.2],[1.04,0.2],[1.3,0.2]], step: [[1.56,0.2],[1.82,0.2],[2.08,0.2],[2.34,0.2],[2.6,0.2]], dirt: [[2.86,0.18],[3.1,0.18],[3.34,0.18],[3.58,0.18]], turf: [[3.82,0.2],[4.08,0.2],[4.34,0.2],[4.6,0.2]], dive: [[4.86,0.7],[5.62,0.7],[6.38,0.7]], fence: [[7.14,0.6],[7.8,0.6]] };
/* What's heard in a play and when: { k: which, t, v: how loud }. Read off the same moments that are drawn, so a pop is always a glove on the screen. */
function noisesOf(t, run = []) {
  const l = [], P = t.pts; if (P.length < 8) return l; const over = t.call === "over" || t.call === "foul", spd = k => Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]);
  const lands = P.findIndex((p, k) => k > 12 && p[2] < .5); if (lands > 0 && !(t.hit <= lands) && (over || lands < t.at)) l.push({ k: "turf", t: lands * .01, v: .35 }); if (t.call === "wall" && t.hit > 0) l.push({ k: "fence", t: t.hit * .01, v: .6 });
  if (over || t.at == null) return l;
  if (t.at < P.length) l.push({ k: "pop", t: t.at * .01, v: t.caught ? .9 : P[t.at][2] < 2 ? .5 : .75 });
  for (let j = t.at + 6; j < P.length - 1; j++) if (spd(j) > .16 && spd(j + 1) < .1) { const at = whereMen(t.men, j * .01).some(m => Math.hypot(m.x - P[j][0], m.y - P[j][1]) < 8); if (at && (!l.at(-1) || j * .01 - l.at(-1).t > .3)) l.push({ k: "pop", t: j * .01, v: 1 }); }
  for (const a of t.acts || []) if (a.do === "dive") l.push({ k: "dive", t: a.t + .3, v: .8 });
  const feet = (t0, t1, gap, k, v) => { for (let x = t0, i = 0; x < t1 && i < 40; x += gap * (.94 + (i * 7 % 5) * .03), i++) l.push({ k, t: x, v: v * (i % 2 ? 1 : .82) }); };
  const me = run.find(r => r.me); if (me && me.path.length > 2) feet(.5, Math.min(me.path.at(-1)[0], t.secs + .3), .27, "dirt", .3);
  const m = t.men?.[t.who]; if (m && Math.hypot(m.x1 - m.x0, m.y1 - m.y0) > 6) feet(m.t0 + .05, m.t1 - .08, .25, "step", .34);
  return l.sort((a, b) => a.t - b.t);
}
const lastTake = {}, takeOf = k => { const n = FOLEY[k].length; let i; do i = Math.floor(Math.random() * n); while (n > 1 && i === lastTake[k]); lastTake[k] = i; return FOLEY[k][i]; };
function foley(t, run, wait = 0) {
  const b = SND.buf.field; if (!b?.duration || !SND.bed) return; const n = SND.ac.currentTime + wait; SND.play = [];
  for (const q of noisesOf(t, run)) { const [at, len] = takeOf(q.k), src = SND.ac.createBufferSource(), g = SND.ac.createGain(), near = t.shot && q.t > t.shot.t0 && q.t < t.shot.t1 ? 1.5 : 1; src.buffer = b; src.playbackRate.value = .93 + Math.random() * .14; g.gain.value = q.v * near * .8 * (.88 + Math.random() * .2); src.connect(g).connect(SND.out); src.start(n + q.t, at, len + .02); SND.play.push(src); }
}
function cheer(t, k = 1, wait = 0) {
  if (!SND.bed || !t) return; if (P3.park?.life) k *= P3.park.life.loud; hush(); branches(inTrees(t), wait); const n = SND.ac.currentTime + wait, g = SND.bed.g.gain, at = t.cut < Infinity ? t.cut * .01 : (t.score ? t.marks[0].i : t.crest != null ? t.crest * 100 : t.hit ?? t.pts.length - 1) * .01, top = Math.max(...t.pts.map(p => p[2])), big = t.call === "over"; if (SND.bed.town) { if (big || t.call !== "foul" && (t.call === "wall" || t.score || t.base > 1)) claps(big ? 1 : 0, n + at + .15, (big ? .36 : .26) * k); return; } const peak = big ? .8 : t.call === "wall" || t.score || t.base > 1 ? .65 : t.call === "foul" ? .28 : Math.min(.5, .24 + top / 160);
  g.cancelScheduledValues(n); g.setValueAtTime(Math.max(.05, g.value), n); g.linearRampToValueAtTime(peak, n + Math.max(.3, at)); g.setTargetAtTime(.22, n + at + (big ? 4 : .4), big ? 1.4 : .8);
  if ((big || t.call === "wall" || t.score || t.base > 1) && SND.buf.roar.duration) { const src = SND.ac.createBufferSource(), v = SND.ac.createGain(); src.buffer = SND.buf.roar; if (!big) src.playbackRate.value = .93; v.gain.value = big ? .8 : .3; v.gain.value *= k; src.connect(v).connect(SND.out); src.start(n + at); if (!big) v.gain.setTargetAtTime(0, n + at + 1, .5); SND.roar = { src, g: v }; }
}
/* A ball that lands in the trees: where in its flight it hits the first branches, and the crash itself. Only on a park with woods right behind the fence.
   The recording is trees.webm (trees.m4a for older iPhones). With no file there, it stays quiet. */
const inTrees = t => { if (!t || t.call !== "over" || !cityOf(onNow)?.trees) return -1; const i = t.pts.findIndex(([x, y, z], i) => i >= t.cut && z < 44 && Math.hypot(x, y) > fence(Math.atan2(x, y) * 180 / Math.PI) + 7); return i < 0 ? t.pts.length - 1 : i; };
async function branches(i, wait = 0) {
  if (i < 0) return; const due = SND.ac.currentTime + wait + i * .01; if (!SND.buf.trees) { SND.buf.trees = 1; try { SND.buf.trees = await clip("trees"); } catch (e) { log("No tree sound"); } }
  const b = SND.buf.trees, at = Math.max(SND.ac.currentTime, due); if (!b?.duration || at - due > .4 || !SND.bed) return; const src = SND.ac.createBufferSource(), v = SND.ac.createGain(); src.buffer = b; src.playbackRate.value = .92 + Math.random() * .16; v.gain.value = 1; src.connect(v).connect(SND.out); src.start(at);
}
/* A short roar for a best or a milestone, over whatever the crowd is doing. */
function hurrah() { if (SND.bed?.town && soundOn()) return claps(0, SND.ac.currentTime, .28); if (!SND.bed || !SND.buf.roar?.duration || !soundOn()) return; const src = SND.ac.createBufferSource(), v = SND.ac.createGain(), n = SND.ac.currentTime; src.buffer = SND.buf.roar; v.gain.value = .55; src.connect(v).connect(SND.out); src.start(n); v.gain.setTargetAtTime(0, n + 2, .6); }
document.addEventListener("visibilitychange", () => { if (!SND.ac) return; document.visibilityState === "visible" ? tvOn && soundOn() && SND.ac.resume().catch(() => {}) : SND.ac.suspend().catch(() => {}); });

document.fonts?.load?.("20px 'Bebas Neue'").catch(() => {});   /* the stadium paints its signs with it */
setTimeout(() => load3d(true), 2500);
setTimeout(parksFile, 4000);

/* The phone's back button steps back through the app: a message closes, then the TV view, then any screen goes back to Hit, and Hit goes Home.
   It never drops the R10 by accident: with the R10 on, leaving asks first. One spare step is kept in the history for it to use up. */
let spare = false, leaving = false;
const deep = () => window.CageParks?.on || tvOn || tab !== "home" || !$("#sheet").hidden || live.on && !practice;
function keepBack() { if (framed || spare || leaving || !deep()) return; try { history.pushState({ cage: 1 }, ""); spare = true; } catch (e) {} }
addEventListener("popstate", () => {
  if (framed || leaving || !spare) return; spare = false;
  if (window.CageTour?.back() || window.CageParks?.back() || SPIN.shut()) ;
  else if (!$("#sheet").hidden) act.shut();
  else if (tvOn) act.tvoff();
  else if (drawer && tab === "hit") act.drawer();
  else if (part_ && tab === "setup") { part_ = null; draw(); scrollTo(0, 0); }
  else if (tab === "pages") { tab = "team"; draw(); scrollTo(0, 0); }
  else if (tab !== "home") { tab = tab !== "hit" && running() ? "hit" : "home"; sure = null; draw(); scrollTo(0, 0); }
  else if (live.on && !practice) sheet(`<h2 style="margin-top:0">Leave Cage Night?</h2><p>The R10 is still connected, and leaving drops it. Your hits are saved.</p><div class="row" style="margin-top:14px"><button class="go">Stay</button><button type="button" data-act="leave">Leave</button></div>`, shut);
  else { leaving = true; history.back(); setTimeout(() => leaving = false, 600); return; }
  keepBack();
});
/* On the TV view's top row. The rest of the buttons come up with a tap on the park. */
/* A hit seen again from three places: on a home run, on the farthest that kid has ever hit, and whenever somebody taps Replay. Only ever against their own hits, and nothing here is saved.
   angled: "now" goes straight to the three, "again" puts them after the hit, "" is the usual way. The next hit cuts in on any of it. */
let angled = "";
const farthestYet = h => { if (!h || demo || h === demo || inGame() || !drawn(h) || !real(h)) return false; const ball = (sess(h.s) || {}).ball, b = of(h.p).filter(x => x.id !== h.id && x.t < h.t && (sess(x.s) || {}).ball === ball && drawn(x) && real(x)); return b.length >= 5 && b.some(x => x.s !== h.s) && fly(h).ft > Math.max(...b.map(x => fly(x).ft)); };
const again_ = last => last && drawn(last) && !demo?.top && seeing() === "field" ? `<button data-act="replay" aria-label="Replay the last hit">Replay</button>` : "";
let raf = 0, quick = false, wasFull = false;
/* ---------- sideways ----------
   On an Android phone, hitting and the TV view turn the phone sideways, and the menus (Home, picking hitters, Team, Progress, Setup) stand upright. All of it is full screen.
   Going full screen uses up the tap that asked for it, and so does Bluetooth, sharing or picking a file. So only plain taps ask: never one that connects, saves or sends.
   An iPhone's browser doesn't let a page turn the phone. There, turning it by hand gives the same sideways screens. */
const canTurn = !framed && /Android/.test(navigator.userAgent) && !!document.documentElement.requestFullscreen, stayWide = () => canTurn && db.cfg.turn !== "off";
const bare = () => { try { return matchMedia("(display-mode:fullscreen)").matches; } catch (e) { return false; } }, isWide = () => { try { return matchMedia("(orientation:landscape) and (min-width:600px) and (max-height:560px)").matches; } catch (e) { return false; } };
/* Which way this screen wants the phone. */
const wantWay = () => tvOn ? "landscape" : !stayWide() ? "any" : db.cfg.turn === "all" || tab === "hit" && running() ? "landscape" : "portrait"; let way = "";
const lockWide = () => { way = wantWay(); try { return Promise.resolve(screen.orientation.lock(way)).catch(() => {}); } catch (e) { return Promise.resolve(); } };
const turnTo = () => { if (canTurn && way !== wantWay() && (document.fullscreenElement || bare())) lockWide(); };
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) way = ""; });
function goWide() {
  if (framed || !(stayWide() || tvOn)) return; if (document.fullscreenElement || bare()) return turnTo();
  try { document.documentElement.requestFullscreen({ navigationUI: "hide" }).then(lockWide).catch(() => {}); } catch (e) {}
}
/* Opened upright on a phone that keeps it sideways: one big button first, so the screens are only ever seen the way they'll stay. The tap turns it. */
function cover() {
  if (db.cfg.turn !== "all") return turnTo(); if (!stayWide() || bare() || document.fullscreenElement || $("#turn")) return; try { if (!matchMedia("(orientation:portrait) and (max-width:560px)").matches) return; } catch (e) { return; }
  const c = document.createElement("section"); c.id = "turn"; c.innerHTML = `<div class="hero"><h1>Cage <span>Night</span></h1></div><p>Turn your phone sideways</p><button class="rnd go">Start</button>`;
  const off = () => { c.remove(); draw(); }; c.querySelector("button").onclick = e => { e.stopPropagation(); goWide(); setTimeout(off, 700); }; document.body.append(c);
  try { matchMedia("(orientation:landscape)").addEventListener?.("change", e => { if (e.matches) off(); }, { once: true }); } catch (e) {}
}
const PLAIN = ["lineup", "roundstart", "roundend", "nextbat", "sideend", "nightover", "reopen", "add", "shut", "menu", "tvoff", "undo", "move", "derby", "timeout", "timein", "men", "replay", "level", "aim", "aimed", "leanok", "tiltpage"];
document.addEventListener("click", e => { const b = e.target.closest?.("button"), d = b?.dataset; if (!b || b.disabled || !stayWide() || goesTv() && !tvOn && (d.act === "roundstart" || d.act === "nextbat")) return; if (d.tab || d.up || d.look || d.prog || d.start != null || d.lin || d.by || d.board || d.part != null || PLAIN.includes(d.act)) goWide(); });
/* ---------- the sideways screens ----------
   Drawn for a wide, short screen: one bar across the top, and under it a screen that fits without scrolling. The pieces are the same ones the upright
   screens have, laid out again, so nothing is only on one of them. If a list gets long, only that list scrolls. */
const ICON = { home: `<path d="M3 11 12 4l9 7M6 9.5V20h12V9.5"/>`, hit: `<path d="M4 20 14.5 9.5M13 6.5 17 3l4 4-3.5 4L14.5 9.5z"/><circle cx="6" cy="7" r="2.6"/>`, progress: `<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>`, team: `<circle cx="8.5" cy="8" r="3.3"/><path d="M2.5 20c0-4 2.6-6 6-6s6 2 6 6M15.5 5.2a3.2 3.2 0 0 1 0 5.8M17 14.3c2.8.5 4.5 2.4 4.5 5.7"/>`, setup: `<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>`,
  tonight: `<circle cx="12" cy="12" r="8.5"/><path d="M7 5.5c2.6 3.8 2.6 9.2 0 13M17 5.5c-2.6 3.8-2.6 9.2 0 13"/>`, how: `<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500c0-3.400 5-3.400 5 0 0 2-2.500 2.200-2.500 4.200M12 17v.3"/>`, lr: `<path d="M8 7 3.500 12 8 17M16 7l4.500 5L16 17M4 12h16"/>`, park: `<path d="M12 20.500 3 11.500a12.700 12.700 0 0 1 18 0z"/><path d="M12 20.500 8.500 17l3.500-3.500 3.500 3.500z"/>`, phone: `<rect x="7" y="2.500" width="10" height="19" rx="2.400"/><path d="M10.800 18.500h2.400"/>`, games: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>`, tv: `<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>`, log: `<path d="M6 3h9l4 4v14H6zM9.500 12h6M9.500 16h6"/>`, stations: `<path d="M4 6.500 5.500 8 8.500 4.500M4 13l1.500 1.500L8.500 11M12 6.500h8M12 13h8M12 19h8"/><circle cx="6" cy="19" r="1.600"/>`, kids: `<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.4-2 5.600-2 6 0M15 10h3M15 14h3"/>`, watch: `<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M9 7l.6-4h4.800L15 7M9 17l.6 4h4.800l.6-4M12 10v2.300l1.500 1"/>`, turn: `<rect x="3" y="8" width="18" height="10" rx="2"/><path d="M9 4.500C11 3 13.500 3 15.500 4.500M15.500 2v2.700h-2.700"/>`, iphone: `<rect x="7.500" y="3" width="9" height="18" rx="2.200"/><path d="M11 18.200h2"/>`, pretend: `<path d="M12 3l2.400 5.600 6 .5-4.600 4 1.400 5.900L12 15.800 6.800 19l1.400-5.900-4.600-4 6-.5z"/>`, sign: `<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3.500"/>` };
const icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.setup}</svg>`;
const wideNav = () => `<b class="brand">Cage <span>Night</span>${practice ? "<small>Pretend mode</small>" : ""}</b><div class="tabs">${TABS().map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}" ${tab === k ? `aria-current="page"` : ""}>${icon(k)}${n}</button>`).join("")}</div>${lightBar()}<button class="tvgo" data-act="tv">${icon("tv")}TV</button>`;
const box = (name, ...kids) => { const d = document.createElement("div"); d.className = name; d.append(...kids.flat().filter(Boolean)); return d; };
function twoUp(el) {
  wasWide = isWide(); document.body.classList.toggle("wide", wasWide); if (!wasWide || !el.children.length) return;
  const whose = tab === "kids" && kidOpen || tab === "setup" && part_ || tab === "pages" ? el.querySelector(":scope>header") : null;   /* a kid's card keeps its name and the way back */
  el.querySelectorAll(":scope>.demo,:scope>.light,:scope>h1,:scope>header").forEach(x => x.remove());   /* the bar across the top has these */
  const all = [...el.children], cards_ = all.filter(x => x.classList.contains("card") || x.classList.contains("open")), top = all.filter(x => !cards_.includes(x) && !x.classList.contains("hero")), tall = x => x.offsetHeight;
  const deal = list => { const A = box("col"), B = box("col"); el.append(A, B); A.append(...list); const h = list.map(tall); let a = 0, b = 0; list.forEach((x, i) => { if (i && b <= a) { B.append(x); b += h[i]; } else a += h[i]; }); return [A, B]; };
  el.classList.remove("stns");
  if (tab === "home") {
    const open = el.querySelector(":scope>.open"), foot = cards_.filter(x => x.querySelector(".now,.did,.lastone")), rest = cards_.filter(x => x !== open && !foot.includes(x)), f = box("foot3", foot);
    open?.querySelector(":scope>.lab")?.remove(); open?.querySelector(":scope>.go2")?.remove(); f.querySelector('[data-act="tv"]')?.remove();
    el.append(box("mid", top, rest, open), ...(foot.length ? [f] : [])); el.classList.toggle("nofoot", !foot.length); return;
  }
  if (tab === "hit") {   /* who's up, then the count and the buttons, then the last hit */
    const who = cards_[0], see_ = who.querySelector(".seew"), act2 = [...who.children].filter(x => x.matches(".count,.keys,.trio,.go2,.rnd,.did,.ask,.bchk,.bats,.chips,.hold")), doing = document.createElement("section"); doing.className = "card do"; doing.append(...act2); el.classList.toggle("stns", !!who.querySelector(".stkey"));
    el.append(box("col", top.filter(x => !x.matches(".tools")), who), box("col", act2.length ? doing : null), box("col", see_, cards_.slice(1), top.filter(x => x.matches(".tools")))); return;
  }
  if (tab === "kids") { const W = top.filter(x => x.matches(".lvlg")); if (W.length) { el.append(box("heads", top.filter(x => x.matches(".kdays"))), box("cols", box("col", top.filter(x => !x.matches(".kdays"))))); return; } el.append(box("heads", whose, top.filter(x => x.matches(".kdays"))), box("cols")); const c = el.querySelector(".cols"), [A, B] = deal([...cards_, ...top.filter(x => !x.matches(".kdays"))]); c.append(A, B); return; }
  if (tab === "recap") { el.append(box("heads", top.filter(x => x.matches(".dayp,.trio"))), box("cols", top.filter(x => !x.matches(".dayp,.trio")))); const c = el.querySelector(".cols"), [A, B] = deal([...c.children, ...cards_]); c.append(A, B); return; }
  if (tab === "progress") { const heads = top.filter(x => x.matches(".names,.seg,.rcp")); el.append(box("heads", heads), box("cols", top.filter(x => !heads.includes(x)))); const c = el.querySelector(".cols"), [A, B] = deal(cards_); c.append(A, B); return; }
  if (tab === "team") { const rest = cards_.slice(1); el.append(box("col", top, cards_[0]), box("col", rest)); return; }
  if (whose) { el.append(box("heads", whose), box("cols", top)); const c = el.querySelector(".cols"), [A, B] = deal([...c.children, ...cards_]); c.append(A, B); return; }
  const tiles = cards_.find(x => x.classList.contains("open")); el.append(box("col", top, cards_.filter(x => x !== tiles)), box("col", tiles));   /* Setup: the R10 on the left, the four pictures beside it */
}
function draw() {
  if (drag) { drag.late = true; return; }   /* a strip is being moved: the picture waits until it lands */
  runClock();
  if (quick && (live.on || live.err)) { quick = false; if (live.on) tab = running() ? "hit" : "home"; }
  if (tab === "hit" && !running()) tab = "home";
  turnTo();
  const y = $("#tv .strip")?.scrollLeft;
  keepBack();
  if (tvOn) { $("#tv").innerHTML = S_tv(); if (y && $("#tv .strip")) $("#tv .strip").scrollLeft = y; field(); return; }
  const el = $("#app"), kept = [...el.querySelectorAll(".col,.names")].map(x => [x.scrollTop, x.scrollLeft]), same = el.dataset.at === tab, dy = same ? $(".din", el)?.scrollTop : 0; if (tab !== "hit") drawer = false; el.dataset.at = tab; el.classList.toggle("inpart", tab === "pages" || tab === "setup" && !!part_); el.innerHTML = cards((practice && (framed || tab !== "home") ? `<p class="demo">Pretend mode: made-up players and hits</p>` : "") + saveNote() + movedBar() + { home: S_home, hit: S_hit, progress: S_progress, recap: S_recap, kids: S_kids, team: S_team, pages: S_pages, setup: S_setup }[tab]()); twoUp(el); if (wasWide && same) [...el.querySelectorAll(".col,.names")].forEach((x, i) => { if (kept[i]) [x.scrollTop, x.scrollLeft] = kept[i]; });
  $("#nav").innerHTML = wasWide ? wideNav() : TABS().map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}" ${tab === k ? `aria-current="page"` : ""}>${n}</button>`).join("");
  if (dy && $(".din", el)) $(".din", el).scrollTop = dy; const lk = $("#lr10"); if (lk) lk.outerHTML = linkRow();
  const up = $("#app .many .up"); if (up) up.parentNode.scrollLeft = up.offsetLeft - up.parentNode.offsetLeft - 40;
  charts(); spinner();
}
function charts() { for (const cv of document.querySelectorAll("canvas[data-chart]")) { const s = pair(cv.dataset.chart).now; if (s) chart(cv, of(cv.dataset.chart, s.id), tab === "hit" ? of(cv.dataset.chart, s.id).at(-1) : null); }
  for (const cv of document.querySelectorAll("canvas[data-batchart]")) { const c = byBat(cv.dataset.batchart); if (!c) continue; const l = c.list.some(x => x.key === batSeen) ? c.list.filter(x => x.key === batSeen) : c.list, of_ = new Map(l.flatMap(x => x.hs.map(h => [h, x.tint]))); chart(cv, [...of_.keys()].sort((a, b) => a.t - b.t), null, h => of_.get(h)); } }
function field() {
  if (SND.bed && SND.bed.town !== townNow()) bedNow().catch(() => {});
  if (touring) return; cancelAnimationFrame(raf); clearTimeout(again);
  if (bare3()) { $("#tv").classList.remove("real", "fly", "flat"); P3.cv?.remove(); fit(); if (hot && !anim) anim = performance.now(); plan(); return; }   /* no park, no ball in the air, no cheer: only a best or a milestone can still pop up over the numbers */
  const cv = $("#tvfield"), s = cur(); if (!cv || !fit()) return;
  const hs = demo ? [demo] : db.up && s ? of(db.up, s.id) : [], seen = !demo && newUp(player(db.up)) ? undefined : hs.at(-1), flying = hot && seen && hot.id === seen.id, last = inGame() && !flying ? undefined : seen; if (hot && !flying) { hot = null; anim = 0; }
  const tell = () => { const el = $("#call"); if (el && !flying && saidNow(null)) { el.textContent = saidNow(null); el.className = "call tap"; } else if (el && last && drawn(last)) { const late = !demo && inGame() && sideOut(openRound()) && last.n === openRound().id && !openRound().g.was.some(w => w.h === last.id); el.textContent = late ? "Saved, but the side is already out. Tap Next" : show(last).text; el.className = "call " + show(last).call; } };
  plan(); if (P3.state === "ready" && P3.built !== looks3d()) load3d(); const real3 = in3d(); $("#tv").classList.toggle("real", real3); if (P3.cv && !real3) P3.cv.remove();
  if (!view3d) { tell(); return chart(cv, hs, last); }
  const secs = last && drawn(last) ? show(last).secs : 1, still = matchMedia("(prefers-reduced-motion:reduce)").matches && !asked;
  const done = () => { tell(); if (demo?.top) { const t = show(last), rest = t.call === "over" ? playFor(t) - t.secs + 1 : 2.6; again = setTimeout(() => { if (!demo?.top || !tvOn) return; reel.i < reel.list.length - 1 ? reelAt(reel.i + 1) : peek(); }, rest * 1000); return; } if (demo && !still) again = setTimeout(() => { if (demo && tvOn) act.rerun(); }, last && (show(last).call === "over" || lookAgain(show(last)) < Infinity) ? (playFor(show(last)) - show(last).secs + 3.5) * 1000 : 5000); };
  if (real3) return field3d(last, flying, still, done);
  let told = false; const over = last && drawn(last) && show(last).call === "over" && !still ? show(last) : null;
  const go = () => {
    const now = performance.now(); if (flying && still && !anim) { anim = now; if (last && drawn(last)) cheer(show(last)); $("#tv").classList.remove("show"); plan(); }
    if (flying && !still) { const r = ready(now, now - (P3.drew || 0), last); P3.drew = now; if (r === "open") $("#tv").classList.remove("show"); if (r === "hit" && last && drawn(last)) { cheer(show(last), 1, contact.hang); } if (r) plan(); }
    const f = flying && !still ? Math.max(0, Math.min(1, (performance.now() - anim) / (secs * 1000))) : 1; park3d(cv, hs, last, f);
    const s = flying && anim ? (performance.now() - anim) / 1000 : 99; if (over && s > partyAt(over) && s < partyAt(over) + PARTY) sparks(cv, s - partyAt(over));
    if (f < 1 || over && s < partyAt(over) + PARTY) raf = requestAnimationFrame(go);
    if (f >= 1 && !told) { told = true; done(); }
  }; go();
}
let again = 0, asked = false, takes = 0, shownAt = 0;
function shown(h) { droneOff(); if (window.CageParks?.on) CageParks.hit(); if (h !== demo) demo = null; hot = h; anim = 0; asked = !!h?.top; takes++; shownAt = Date.now(); angled = farthestYet(h) ? "again" : ""; }
let wasWide = false; const resized = () => tvOn ? field() : isWide() !== wasWide ? draw() : charts();
addEventListener("resize", resized);
if (typeof ResizeObserver === "function") { let was = ""; new ResizeObserver(() => { const el = $("#tv"), now = el.clientWidth + "x" + el.clientHeight; if (tvOn && now !== was) { was = now; field(); } }).observe($("#tv")); }

/* ---------- small forms ---------- */
let onSubmit = null;
let goBack = null;   /* where Close and the back button lead, when this sheet sits on top of another one */
function sheet(html, submit) { const el = $("#sheet"); goBack = null; el.innerHTML = `<form>${html}</form>`; el.hidden = false; onSubmit = submit; keepBack(); $("input,button", el)?.focus(); }
function shut() { tallying = false; $("#sheet").hidden = true; $("#sheet").innerHTML = ""; onSubmit = goBack = null; }
const btns = (yes, extra = "") => `<div class="row" style="margin-top:14px"><button class="go">${yes}</button><button type="button" data-act="shut">Close</button>${extra}</div>`;
/* Teams: he names them himself. A player is on one team, or none. db.teams holds { id, name }. */
const teams = () => db.teams || [], teamOf = p => teams().find(t => t.id === p?.team), same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
function teamId(name) { name = name.trim().replace(/\s+/g, " "); if (!name) return null; const t = teams().find(t => same(t.name, name)); if (t) return t.id; const n = { id: "t" + uid(), name }; db.teams = [...teams(), n]; return n.id; }
const about = p => [p.age ? `age ${p.age}` : "", teamOf(p) ? esc(teamOf(p).name) : ""].filter(Boolean).join(", ");
const teamPick = (at, theirs) => { const l = teams(); if (theirs) return `<p class="dim">On ${esc(l.find(t => t.id === at)?.name || "a shared team")}. The other coach added this player, so only they can move or remove them.</p>`; return `<label><span>Team (optional)</span>${l.length ? `<select id="pteam"><option value="">No team</option>${l.map(t => `<option value="${t.id}" ${t.id === at ? "selected" : ""}>${esc(t.name)}${t.on ? " (shared)" : ""}</option>`).join("")}<option value="new" ${at === "new" ? "selected" : ""}>Add a new team</option></select>` : ""}<input id="pnew" maxlength="24" autocomplete="off" aria-label="New team's name" placeholder="Type the team's name" ${l.length && at !== "new" ? "hidden" : ""} style="margin-top:${l.length ? 8 : 0}px"></label>`; };
function renameTeam(id) {
  const t = teams().find(t => t.id === id); if (!t) return;
  sheet(`<h2 style="margin-top:0">Team name</h2><label><span>Name</span><input id="tname" maxlength="24" required autocomplete="off" value="${esc(t.name)}"></label>${btns("Save", t.on ? "" : `<button type="button" data-noteam="${t.id}">Take this team off</button>`)}<p class="dim small">${t.on ? "The new name shows on both coaches' phones." : "Taking a team off keeps its players and their hits."}</p>`, () => {
    const n = $("#tname").value.trim().replace(/\s+/g, " "), twin = teams().find(x => x !== t && same(x.name, n)); if (!n) return;
    if (twin && (twin.on || t.on)) return say(`There's already a team called ${twin.name}.`);
    if (twin) { for (const p of db.players) if (p.team === t.id) p.team = twin.id; db.teams = teams().filter(x => x !== t); } else t.name = n; save(); shut(); draw();
  });
}
const canShare = t => !practice && link.on && (t.on || db.players.some(p => p.team === t.id));
/* Sharing says exactly what goes online, and to whom, before anything does. */
function shareTeam(id) {
  const t = teams().find(t => t.id === id); if (!t) return; const on = db.players.filter(p => p.team === t.id), who = on.map(p => esc(p.name)).join(", ").replace(/, (?=[^,]*$)/, " and ");
  if (t.on) return sheet(`<h2 style="margin-top:0">${esc(t.name)} is shared</h2><p>You and the other coach both see ${who || "its players"} and every hit either of you records. ${linkLine()}</p>${t.o ? `<p class="dim">The other coach shared this team, so only they can stop it.</p>` : `<p class="dim">Stopping erases all of it online and takes the team off the other coach's phone. They keep only hits they recorded. This phone keeps everything.</p>`}${btns("OK", t.o ? "" : `<button type="button" class="warn" data-stopshare="${t.id}">Stop sharing</button>`)}`, shut);
  sheet(`<h2 style="margin-top:0">Share ${esc(t.name)}?</h2><p>The other coach will see ${who}, and you'll both see every hit either of you records for them.</p><p><b>This goes online:</b> the team's name, and each player's name as you typed it, age, bat, and all their hits so far.</p><p><b>This stays on your phone:</b> birth dates, everything about a bat except USA or USSSA, and any player who isn't on this team.</p><p class="dim">Only the accounts let in to Cage Night can open it. You can stop any time, and that erases it online.</p>${btns("Share it")}`, () => { t.on = 1; delete t.o; link.state = ""; save(); shut(); draw(); round(); });
}
async function stopSharing(id, b) {
  const t = teams().find(t => t.id === id); if (!t || !t.on || t.o) return; b.disabled = true; b.textContent = "Stopping";
  for (let i = 0; link.busy && i < 60; i++) await new Promise(r => setTimeout(r, 250));
  const ok = await round(T => T.wipeTeam(t)); memo.clear(); shut(); draw(); say(ok ? `${t.name} isn't shared any more. It's erased online, and everything is still on this phone.` : "There's no signal right now, so nothing changed. Try again when there is.");
}
/* The Team screen's list, under each team's name. */
function roster() {
  const row = p => `<div class="pl"><span><b>${esc(p.name)}</b><small>${p.age ? `age ${p.age}, ` : ""}${of(p.id).length} hits</small></span><button data-look="${p.id}">Progress</button><button data-edit="${p.id}">Edit</button></div>`, off = db.players.filter(p => !teamOf(p));
  return teams().map(t => `<div class="pl tm"><h3>${esc(t.name)}</h3>${canShare(t) ? `<button data-share="${t.id}" class="${t.on ? "" : "go"}">${t.on ? "Shared" : "Share"}</button>` : ""}<button data-team="${t.id}">Rename</button></div>${t.on ? `<p class="dim small" role="status" style="margin:0">Shared ${t.o ? "by" : "with"} the other coach. ${linkLine()}</p>` : ""}${db.players.filter(p => p.team === t.id).map(row).join("") || `<p class="dim">Nobody yet.</p>`}`).join("") + (off.length ? `${teams().length ? `<div class="pl tm"><h3>No team yet</h3></div>` : ""}${off.map(row).join("")}` : "");
}
const localDay = t => { const d = new Date(t), z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
let who_ = null;   /* whose sheet is open */
/* What the open form says: a girl, a boy, or nothing when the choice isn't there. */
const girlNow = () => { const b = $('#pgirl [aria-pressed="true"]'); return b ? !!b.dataset.pgirl : undefined; }, handNow = () => $('#phand [aria-pressed="true"]')?.dataset.phand;
function editPlayer(id, draft, old, team, lvl, then, girl, back, hand) {
  const p = player(id); who_ = id;
  sheet(`<h2 style="margin-top:0">${p ? esc(p.name) : "Add a player"}</h2><label><span>First name or nickname</span><input id="pname" maxlength="16" required autocomplete="off" value="${esc(draft || p?.name || "")}"></label>
  <div class="lab" style="margin-top:14px"><b>Bats lefty or righty</b></div><div class="seg" id="phand" role="group" aria-label="Bats lefty or righty">${[["L", "Lefty"], ["R", "Righty"]].map(([v, n]) => `<button type="button" data-phand="${v}" aria-pressed="${v === (hand ?? p?.hand)}">${n}</button>`).join("")}</div><p id="nohand" class="dn" role="alert"></p>
  ${p ? `<div class="lab" style="margin-top:14px"><b>Their bats</b></div>${batsOf(p).map(b => batRow(p, b, "data-editbat")).join("")}<button type="button" class="full addbat" data-editbat="">Add a bat</button>` : ""}${p && !p.o && db.players.filter(q => !q.o).length > 1 ? `<button type="button" class="txt full" data-joinpick="${p.id}">On the list twice? Join them</button>` : ""}
  <div class="pick2" style="margin-top:14px"><label><span>Birth date</span><input id="pborn" type="date" min="1930-01-01" max="${localDay(Date.now())}" autocomplete="off" value="${esc(old ?? p?.born ?? "")}"></label>${p?.o ? "" : `<label><span>Level</span><input id="plevel" maxlength="24" autocomplete="off" placeholder="Majors" value="${esc(lvl ?? p?.level ?? "")}"></label>`}</div>${girlsOn() ? `<div class="lab" style="margin-top:14px"><b>Who bats as them</b><span>On the screen</span></div><div class="seg" id="pgirl" role="group" aria-label="Who bats as them">${[["", "Boy"], ["1", "Girl"]].map(([v, n]) => `<button type="button" data-pgirl="${v}" aria-pressed="${!!v === !!(girl ?? p?.girl)}">${n}</button>`).join("")}</div>` : ""}${teamPick(team ?? teamOf(p)?.id, p?.o)}<p class="dim small">${p?.age && !p.born ? `Age ${p.age} stays until you pick a birth date. ` : ""}Birth date, level and team are optional. The date stays on this phone; coaches see only the age.${p?.o ? "" : " The level shows on their own page."}${teams().some(t => t.on) && !p?.o ? " Anyone on a shared team shows on both coaches' phones." : ""}</p>${btns(p ? "Save" : "Add", p && !p.o ? `${running() && tonight()?.some(x => x.p === p.id) && tonight().length > 1 ? `<button type="button" data-kidout="${p.id}">Went home for tonight</button>` : ""}<button type="button" class="warn" data-del="${p.id}">${sure === p.id ? of(p.id).length ? `Tap again. ${plural(of(p.id).length, "hit stays", "hits stay")} saved under Team` : "Tap again to take them off" : "Remove"}</button>` : "")}`, () => {
    const n = $("#pname").value.trim(); if (!n) return; const hd = handNow(); if (!p && !hd) { $("#nohand").textContent = "Tap Lefty or Righty first."; $("#phand button").focus(); return; } const born = $("#pborn").value, age = born ? yrs(born) : 0; if (born && !(age >= 1 && age <= 99)) return say("That birth date doesn't look right. Tap Edit and pick it again.");
    const g = girlNow(), l = $("#plevel")?.value.trim().replace(/\s+/g, " "), pick = $("#pteam")?.value, fresh = $("#pnew")?.value;
    const put = () => { const q = p || { id: uid() }; q.name = n; if (hd) q.hand = hd; if (g) q.girl = true; else if (g === false) delete q.girl; if (l) q.level = l; else if (l === "") delete q.level; if (born) { q.born = born; q.age = age; } else if (q.born) { delete q.born; delete q.age; } if (!q.o) { const on = pick != null && pick !== "new" ? pick || null : teamId(fresh); if (q.team && q.team !== on) offTeam(q); if (on) q.team = on; else delete q.team; } if (!p) { db.players.push(q); db.up = db.up || q.id; } return q; };
    const done = q => { save(); shut(); draw(); then?.(q); }, twin = p ? [] : db.players.filter(q => nameKey(q.name) === nameKey(n)); if (!twin.length) return done(put());
    askSame(twin, n, q => {   /* what was just typed in only fills blanks */
      if (!q) return shut(); if (!q.o) { if (l && !q.level) q.level = l; if (born && !q.born) { q.born = born; q.age = age; } } if (hd && !q.hand) q.hand = hd; if (then) return done(q);
      const T = tonight(), had = T?.some(x => x.p === q.id); if (T && !had) joinIn(q.id); done(q); say(T ? `${q.name} is ${had ? "already in" : "in"} tonight.` : `${q.name} was already on the team, so there's still just one.`);
    }, () => { const q = put(); db.notwins = [...new Set([...(db.notwins || []), q.id, ...twin.map(t => t.id)])]; done(q); }, Object.assign(() => editPlayer(null, n, born, pick === "new" ? undefined : pick, l, then, g, back, hd), { put: !!then }));
  }); goBack = back || null;
}
const batRow = (p, b, attr) => `<button type="button" class="batrow" ${attr}="${b.id}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 34 31 7a4 4 0 0 1 5 5L10 36z"/><path d="M5 32l6 6"/></svg><span><b>${esc(b.n)}</b><small>${esc([same(b.m || "", b.n) ? "" : b.m, b.z].filter(Boolean).join(", ") || "No make or size yet")}</small></span><em class="${b.k === "USA" ? "usa" : ""}">${b.k}</em></button>`;
/* ---------- naming bats, and marking them afterwards ---------- */
let sheetDo = {};   /* what the buttons on the open bat sheet do */
const batCount = (p, id) => db.hits.filter(h => h.bid === id).length;
function batSheet(pid, back) {
  const p = player(pid); if (!p) return shut(); const done = back || (() => { shut(); draw(); });
  sheet(`<h2 style="margin-top:0">${esc(p.name)}'s bats</h2>${batsOf(p).map(b => batRow(p, b, 'data-sheetdo="edit" data-v')).join("") || `<p class="dim">No named bats yet. Without a name, a bat is just USA or USSSA.</p>`}<button type="button" class="full" data-sheetdo="add" style="margin-top:10px">Add a bat</button><p class="dim small">Bats stay on this phone.</p><div class="row"><button class="go">Done</button></div>`, done);
  sheetDo = { edit: id => batForm(pid, id, () => batSheet(pid, back)), add: () => batForm(pid, null, () => batSheet(pid, back)) };
}
/* Bats sold for youth ball lately (2025 to 2027 models, looked up at bat shops on Dec 27, 2026). Anything else goes in by hand under Another one. */
const SHELF = {
  Easton: ["Hype Fire", "The Dub", "Speed", "Speed Comp", "MAV1", "Havoc", "Typhoon", "Reflex", "Sundae Slammer", "Ghost (softball)"],
  "Louisville Slugger": ["Supra", "Atlas", "Select PWR", "Meta", "Omaha", "Dynasty", "LXT (softball)"],
  Rawlings: ["Icon", "Clout AI", "Mach AI", "Machine", "Threat", "Mantra (softball)"],
  Marucci: ["RCKLESS", "CATX RCKLESS", "CATX2", "CATX", "F5", "Code"],
  DeMarini: ["Zen", "The Goods", "Voodoo One", "Exile", "CF (softball)"],
  Victus: ["Vibe", "Vibe Pencil", "Vibe Warhawk", "Nova Lit"],
  Warstic: ["Bonesaber"], StringKing: ["Metal", "Metal Pro"], Soldier: ["Tank"] };
const INCHES = Array.from({ length: 11 }, (_, i) => 24 + i), OUNCES = Array.from({ length: 21 }, (_, i) => 11 + i);
/* What an older, typed-in bat means in the pickers. Whatever doesn't match stays exactly as it was typed. */
function unpack(b) {
  const m = b?.m || "", brand = Object.keys(SHELF).find(k => same(m.slice(0, k.length), k) && /^(\s|$)/.test(m.slice(k.length))) || (m ? "*" : ""), rest = brand && brand !== "*" ? m.slice(brand.length).trim() : m, model = brand && brand !== "*" ? SHELF[brand].find(x => same(x, rest)) || (rest ? "*" : "") : "";
  const z = b?.z || "", two = z.match(/^\D*(\d{2}(?:\.\d+)?)\D+(\d{2}(?:\.\d+)?)\D*$/), one = z.match(/^\D*(\d{2}(?:\.\d+)?)\s*(in\b|inch|inches|"|”|oz|ounce)/i), inch = two ? +two[1] : one && !/^o/i.test(one[2]) ? +one[1] : "", oz = two ? +two[2] : one && /^o/i.test(one[2]) ? +one[1] : "";
  return { brand, model, own: brand === "*" ? m : model === "*" ? rest : "", inch, oz, odd: z && inch === "" && oz === "" ? z : "" };
}
const bestSize = (i, o) => [i && `${i} inch`, o && `${o} oz`].filter(Boolean).join(", ");
/* No name is fine: it takes the model's, or a number, so nobody has to type at the cage. */
function batForm(pid, id, back, took) {
  const p = player(pid), old = batNamed(id, p), n = old ? batCount(p, id) : 0; if (!p) return; let kind = old?.k || "", sureOff = false; const go = back || (() => { shut(); draw(); }), u = unpack(old);
  const opts = (l, on, none, more) => `<option value="">${none}</option>${l.map(x => `<option value="${esc(x)}" ${String(x) === String(on) ? "selected" : ""}>${esc(x)}</option>`).join("")}${more ? `<option value="*" ${on === "*" ? "selected" : ""}>${more}</option>` : ""}`, has = (l, x) => x === "" || l.includes(x) ? l : [...l, x].sort((a, b) => a - b);
  const models = b => b && b !== "*" ? opts(SHELF[b], b === u.brand ? u.model : "", "Pick one", "Another one") : `<option value="">Pick one</option>`;
  sheet(`<h2 style="margin-top:0">${old ? "Edit this bat" : `${esc(p.name)}'s new bat`}</h2><div class="seg" role="group" aria-label="Kind of bat">${BATS.map(k => `<button type="button" data-sheetdo="kind" data-v="${k}" aria-pressed="${k === kind}">${k}</button>`).join("")}</div>
  <div class="pick2"><label><span>Brand</span><select id="bbrand" data-batpick="brand">${opts(Object.keys(SHELF), u.brand, "Pick one", "Another one")}</select></label><label id="bmodelbox" ${u.brand === "*" ? "hidden" : ""}><span>Model</span><select id="bmodel" data-batpick="model" ${u.brand && u.brand !== "*" ? "" : "disabled"}>${models(u.brand)}</select></label></div>
  <label id="bownbox" ${u.brand === "*" || u.model === "*" ? "" : "hidden"}><span>Which one is it?</span><input id="bown" maxlength="36" autocomplete="off" value="${esc(u.own)}"></label>
  <div class="pick2"><label><span>Length</span><select id="binch">${opts(has(INCHES, u.inch), u.inch, "Inches").replace(/>(\d[\d.]*)<\/option>/g, ">$1 inches</option>")}</select></label><label><span>Weight</span><select id="boz">${opts(has(OUNCES, u.oz), u.oz, "Ounces").replace(/>(\d[\d.]*)<\/option>/g, ">$1 ounces</option>")}</select></label></div>${u.odd ? `<p class="dim small">You typed: ${esc(u.odd)}. That stays until you pick a size.</p>` : ""}
  <label><span>Nickname (optional)</span><input id="bname" maxlength="16" autocomplete="off" placeholder="Uses the model's name" value="${esc(old?.n || "")}"></label><div class="chips">${["This year's", "Last year's"].map(t => `<button type="button" data-sheetdo="name" data-v="${t}">${t}</button>`).join("")}</div><p id="bad" class="dn" role="alert"></p>${n ? `<p class="dim small">Changes here show on its ${plural(n, "hit", "hits")} too.</p>` : ""}
  <div class="row" style="margin-top:14px"><button class="go">${old ? "Save" : "Add it"}</button><button type="button" data-sheetdo="back">Back</button>${old ? `<button type="button" class="warn" data-sheetdo="off">Remove</button>` : ""}</div>`, () => {
    if (!kind) return $("#bad").textContent = "Tap USA or USSSA first."; const tidy = q => $(q).value.trim().replace(/\s+/g, " "), brand = $("#bbrand").value, pick = $("#bmodel").value, own = tidy("#bown"), model = pick === "*" ? own : pick, inch = $("#binch").value, oz = $("#boz").value;
    const m = old && brand === u.brand && pick === u.model && own === u.own ? old.m || "" : brand === "*" ? own : [brand, brand && model].filter(Boolean).join(" "), z = String(u.inch) === inch && String(u.oz) === oz ? old?.z || "" : bestSize(inch, oz), call = ((brand === "*" ? own : model) || brand && brand !== "*" && brand || "").replace(" (softball)", "").slice(0, 16).trim(), free = t => !batsOf(p).some(b => b !== old && same(b.n, t));
    let t = tidy("#bname"); if (!t && call && free(call)) t = call; if (!t) { let i = batsOf(p).length + (old ? 0 : 1); while (!free("Bat " + i)) i++; t = "Bat " + i; }
    if (!free(t)) return $("#bad").textContent = `${p.name} already has a bat called ${t}.`;
    if (old) { old.n = t; m ? old.m = m : delete old.m; z ? old.z = z : delete old.z; if (old.k !== kind) { old.k = kind; for (const x of [...db.hits, ...db.players]) if (x.bid === old.id) x.bat = kind; } }
    else { const b = { id: "b" + uid(), n: t, k: kind, ...(m ? { m } : {}), ...(z ? { z } : {}) }; p.bats = [...batsOf(p), b]; if (took) return save(), took(b.id); if (!back) giveBat(p, b.id, p); }
    save(); go();
  });
  sheetDo = { kind: (k, el) => { kind = k; for (const b of el.parentNode.children) b.setAttribute("aria-pressed", b === el); $("#bad").textContent = ""; }, name: t => { $("#bname").value = t; }, back: go,
    pick: k => { const b = $("#bbrand").value; if (k === "brand") { $("#bmodel").innerHTML = models(b); $("#bmodel").disabled = !b || b === "*"; $("#bmodelbox").hidden = b === "*"; } const own = b === "*" || $("#bmodel").value === "*"; if ($("#bownbox").hidden === own) { $("#bownbox").hidden = !own; if (own) $("#bown").focus(); else $("#bown").value = ""; } },
    off: (_, el) => { if (!sureOff && n) { sureOff = true; el.textContent = "Tap again to remove it"; $("#bad").textContent = `Its ${plural(n, "hit stays", "hits stay")}, marked ${old.k}.`; return; } p.bats = batsOf(p).filter(b => b !== old); if (!p.bats.length) delete p.bats; for (const x of [...db.hits, ...db.players]) if (x.bid === id) delete x.bid; save(); go(); } };
}
/* A whole night at once: one tap a kid, or open one up and mark each bucket. */
let nightSheet = null;
function batNight(sid) { if (!ownNight(sess(sid))) return; nightSheet = { sid, open: new Set(), undo: [] }; showNight(); }
const onNight = () => !!nightSheet && $("#sheet form")?.dataset.batnight === nightSheet.sid && !$("#sheet").hidden;
function showNight() {
  const { sid, open, undo } = nightSheet, s = sess(sid), kids = db.players.filter(p => of(p.id, sid).length), others = db.sessions.filter(x => ownNight(x) && db.hits.some(h => h.s === x.id));
  const html = `<h2 style="margin-top:0">What bat was it?</h2>${others.length > 1 ? `<label><span>Session</span><select id="batsess">${others.sort((a, b) => b.start - a.start).map(x => `<option value="${x.id}" ${x.id === sid ? "selected" : ""}>${day(x.start)}, ${new Date(x.start).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</option>`).join("")}</select></label>` : `<p class="dim">${day(s.start)}</p>`}<p class="dim small">One tap marks all of a kid's hits. The numbers don't change.</p>
  ${kids.map(p => { const hs = of(p.id, sid), B = buckets(p.id, sid), up = open.has(p.id) && B.length > 1; return `<div class="bn"><div class="lab"><b>${esc(p.name)}</b><span>${plural(hs.length, "hit", "hits")}</span><button type="button" class="txt" data-split="${sid}|${p.id}|*">Switched bats</button>${B.length > 1 ? `<button type="button" class="txt" data-batopen="${p.id}" aria-expanded="${up}">${up ? "All at once" : `${B.length} buckets`}</button>` : ""}</div>${up ? B.map(b => `<p class="dim small">${new Date(b.t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}, ${plural(b.hs.length, "hit", "hits")}${batOne(b.hs, p) == null ? `. ${esc(cap(batSum(b.hs, p)))}` : ""}</p>${batChips(p, batOne(b.hs, p), `${sid}|${p.id}|${b.id}`)}`).join("") : `${batOne(hs, p) == null || batOne(hs, p) && !batList(p).includes(batOne(hs, p)) ? `<p class="dim small">${esc(cap(batSum(hs, p)))}</p>` : ""}${batChips(p, batOne(hs, p), `${sid}|${p.id}|*`)}`}</div>`; }).join("")}
  <div class="row foot2"><button class="go">Done</button><button type="button" data-batback="1" ${undo.length ? "" : "disabled"}>Undo</button></div>`;
  const f = onNight() && $("#sheet form"); if (f) f.innerHTML = html; else { sheet(html, () => { nightSheet = null; shut(); draw(); }); $("#sheet form").dataset.batnight = sid; ($("#batsess") || $("#sheet .go")).focus({ preventScroll: true }); }
}
function batOpen(pid) { if (!onNight()) return; const o = nightSheet.open; o.has(pid) ? o.delete(pid) : o.add(pid); showNight(); }
function batUndo() { if (!onNight()) return; for (const [h, bat, bid, bo] of nightSheet.undo.pop() || []) { bo ? h.bo = bo : delete h.bo; bat ? h.bat = bat : delete h.bat; bid ? h.bid = bid : delete h.bid; } save(); showNight(); }
/* Every other kid's bats, tonight's hitters first. */
function lenders(p, go) { const T = (tonight() || []).map(x => x.p); return db.players.filter(q => q !== p).sort((x, y) => T.includes(y.id) - T.includes(x.id)).map(q => `<div class="lend"><b>${esc(q.name)}</b><div class="chips">${ownBats(q).map(k => { const x = batNamed(k, q); return `<button type="button" data-sheetdo="${go}" data-v="@${q.id}:${k}">${x ? `${esc(x.n)}<small>${x.k}</small>` : k}</button>`; }).join("")}</div></div>`).join(""); }
/* Somebody else's bat, or one that isn't in the list yet. to: whose hands it goes in now, or "night|kid|bucket" for hits already hit. */
function otherBat(to) {
  const [a, b, c] = to.split("|"), p = player(b || a); if (!p) return; const night = onNight(), home = () => night ? showNight() : (shut(), draw());
  const give = key => { home(); if (b) markBats(a, b, c, key, true); else if (askBat(p)) sureBat(p, key); else { giveBat(p, key, p); save(); draw(); } };
  sheet(`<h2 style="margin-top:0">Which bat did ${esc(p.name)} use?</h2><button type="button" class="full" data-sheetdo="add">Add a new one for ${esc(p.name)}</button>${db.players.length > 1 ? `<div class="lab" style="margin-top:14px"><b>Borrowed from</b><span>Still counts as ${esc(p.name)}'s hit</span></div>` : ""}${lenders(p, "give")}<div class="row" style="margin-top:12px"><button>Back</button></div>`, home);
  sheetDo = { give, add: () => batForm(p.id, null, () => otherBat2(to, night), give) };
}
const otherBat2 = (to, night) => { if (night) showNight(); otherBat(to); };
/* A swap partway through: tap the first hit with the other bat, then the bat. It marks that hit and every one after it, so several swaps are just done in order. */
function batSplitUp(sid, pid, gid) {
  const p = player(pid), hs = markable(sid, pid, gid).slice().sort((a, b) => a.t - b.t); if (!p || !hs.length) return; const night = onNight(), was = hs.map(h => [h, h.bat, h.bid, h.bo]), home = () => { if (night) { if (moved) nightSheet.undo.push(was); showNight(); } else { shut(); draw(); } }; let from = null, moved = false;
  let more = false; const tint = h => { const k = batKey(h, p), i = [...new Set(hs.map(x => batKey(x, p)).filter(Boolean))].indexOf(k); return k ? TINT[i % TINT.length] : BARE; };
  const face = k => { const b = batNamed(k, p); return `${esc(batOwner(k) || b ? batShort(k, p) : k)}${b ? `<small>${b.k}</small>` : ""}`; };
  const show = () => {
    const used = [...new Set(hs.map(h => batKey(h, p)))], html = `<h2 style="margin-top:0">When did ${esc(p.name)} switch?</h2><p class="dim small">${from == null ? "Tap the first hit with the other bat. The number is its speed." : `Hit ${from + 1} and every one after it. Now pick the bat.`}</p>
    <div class="hs">${hs.map((h, i) => `<button type="button" data-sheetdo="from" data-v="${i}" aria-pressed="${from != null && i >= from}" aria-label="Hit ${i + 1}, ${r1(h.mph)} mph, ${esc(batWord(batKey(h, p), p))}" style="--c:${tint(h)}"><small>${i + 1}</small>${r0(h.mph)}</button>`).join("")}</div>
    <p class="legend">${used.map(k => `<span><i style="background:${k ? tint(hs.find(h => batKey(h, p) === k)) : BARE}"></i>${esc(cap(k ? batShort(k, p) : "not marked"))}</span>`).join("")}</p>
    ${from == null ? "" : `<div class="chips">${batList(p).map(k => `<button type="button" data-sheetdo="bat" data-v="${k}">${face(k)}</button>`).join("")}${more ? "" : `<button type="button" class="more" data-sheetdo="more">A teammate's</button>`}</div>${more ? lenders(p, "bat") : ""}`}
    <div class="row foot2"><button class="go">Done</button><button type="button" data-sheetdo="undo" ${moved ? "" : "disabled"}>Undo</button></div>`;
    const f = $("#sheet form"); if (f?.dataset.split) f.innerHTML = html; else { sheet(html, home); $("#sheet form").dataset.split = 1; }
    sheetDo = { more: () => { more = true; show(); }, from: i => { from = +i; more = false; show(); }, bat: k => { for (const h of hs.slice(from)) giveBat(h, k, p); moved = true; from = null; save(); show(); },
      undo: () => { for (const [h, bat, bid, bo] of was) { bat ? h.bat = bat : delete h.bat; bid ? h.bid = bid : delete h.bid; bo ? h.bo = bo : delete h.bo; } moved = false; from = null; save(); show(); } };
  }; show();
}
function markBats(sid, pid, gid, key, sure) {
  const p = player(pid), hs = markable(sid, pid, gid); if (!p || !hs.length) return; if (onNight()) nightSheet.undo.push(hs.map(h => [h, h.bat, h.bid, h.bo]));
  const k = !sure && batOne(hs, p) === key ? "" : key; for (const h of hs) giveBat(h, k, p); save();
  if (onNight()) { showNight(); [...document.querySelectorAll("#sheet [data-bm]")].find(b => b.dataset.bm === [sid, pid, gid, key].join("|"))?.focus({ preventScroll: true }); } else draw();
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
async function copy(t, ok) { try { await navigator.clipboard.writeText(t); say(ok); } catch (e) { sheet(`<label><span>Press and hold to copy</span><textarea id="cp" rows="10" style="width:100%;background:var(--navy2);color:inherit">${esc(t)}</textarea></label>${btns("Done")}`, shut); } }
async function share(name, text, type) {
  const f = new File([text], name, { type });
  try { if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], title: name }); } catch (e) { if (e.name === "AbortError") return; }
  if (framed) return copy(text, "Copied.");
  if (isApple) return copy(text, "This browser can't save a file, so it's copied instead. Paste it into Notes or an email to yourself to keep it.");
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
/* One line a hit, for Sheets or Excel. A name can't start a formula. */
const cell = v => { let t = v == null ? "" : String(v); if (typeof v === "string" && /^[=+\-@\t\r]/.test(t)) t = "'" + t; return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
const table = hs => [["Player", "Date", "Time", "Ball", "Exit velocity mph", "Launch angle", "Direction", "Degrees right of center", "Estimated distance ft", "From", "Bat", "Age", "Bat name", "Cage temperature F"], ...hs.map(h => { const s = sess(h.s) || {}, d = new Date(h.t), a = dir(h); return [player(h.p)?.name, d.toLocaleDateString("en-CA"), d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s/g, " "), s.ball, +h.mph.toFixed(1), h.up == null ? null : +h.up.toFixed(1), a == null ? null : where(h), a == null ? null : +a.toFixed(1), h.up != null && real(h) ? Math.round(fly(h).ft) : null, h.src === "typed" ? "Typed in" : "R10", h.bat || null, h.age || null, (k => batNamed(k, player(h.p)) || batOwner(k) ? [batShort(k, player(h.p)), batAbout(batNamed(k, player(h.p)))].filter(Boolean).join(", ") : null)(batKey(h, player(h.p))), s.temp || null]; })].map(l => l.map(cell).join(",")).join("\r\n");
const saveTable = (hs, who) => hs.length ? share(`cage-night-${who}-${stamp()}.csv`, "\ufeff" + table(hs), "text/csv") : say("No hits to save yet.");
const stamp = () => { const d = new Date(), z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`; };

/* A backup only ever adds. Anything this phone already has stays as it is, so nothing doubles and nothing newer is lost. */
function merge(d) {
  if (db.joined && d.players.some(p => db.joined[p.id])) { const to = id => db.joined[id] || id, re = x => db.joined[x.p] ? { ...x, p: to(x.p) } : x; d = { ...d, players: d.players.filter(p => !db.joined[p.id]), hits: d.hits.map(re), ...(Array.isArray(d.rounds) ? { rounds: d.rounds.filter(Boolean).map(re) } : {}) }; }   /* two entries joined since: the old one doesn't come back */
  { const A = new Set((db.aside || []).map(h => h.id)), H = new Set(db.hits.map(h => h.id)), more = (Array.isArray(d.aside) ? d.aside : []).filter(h => h && h.id != null && !A.has(h.id) && !H.has(h.id) && A.add(h.id)); d = { ...d, hits: d.hits.filter(h => !h || !A.has(h.id)) }; if (more.length) db.aside = [...(db.aside || []), ...more]; }   /* a hit set aside here stays aside */
  const add = (k, ok = () => true) => { const have = new Set(db[k].map(x => x.id)), more = d[k].filter(x => x && x.id != null && !have.has(x.id) && have.add(x.id) && ok(x)); db[k].push(...more); return more.length; };
  const fresh = !db.players.length && !db.hits.length, open = cur(), n = { players: add("players"), sessions: add("sessions"), hits: add("hits", h => db.players.some(p => p.id === h.p)) };
  if (Array.isArray(d.teams)) {   /* a team with the same name is the same team */
    const to = new Map(); for (const t of d.teams) if (t && t.id != null && t.name) { const here = teams().find(x => x.id === t.id) || teams().find(x => same(x.name, String(t.name))); if (here) to.set(t.id, here.id); else { db.teams = [...teams(), { ...t }]; to.set(t.id, t.id); } }
    for (const q of d.players) { const p = player(q.id); if (p && q.team && (!p.team || p.team === q.team)) p.team = to.get(q.team) || p.team; }
  }
  for (const q of d.players) { const p = player(q.id); if (p && !p.born && q.born) { p.born = q.born; p.age = yrs(q.born); } }
  for (const q of d.players) { const p = player(q.id); if (p && !p.web && q.web) p.web = q.web; }
  for (const q of d.players) { const p = player(q.id), more = p && p !== q ? batsOf(q).filter(b => b && b.id && !batNamed(b.id, p) && db.hits.some(h => h.bid === b.id)) : []; if (more.length) p.bats = [...batsOf(p), ...more]; }
  for (const q of d.sessions) { const x = q && sess(q.id); if (x && x !== q && !x.temp && q.temp) x.temp = q.temp; }
  if (d.gone) db.gone = [...new Set([...(db.gone || []), ...d.gone])];
  if (Array.isArray(d.rounds)) { const have = new Set((db.rounds || []).map(r => r.id)), more = d.rounds.filter(r => r && r.id != null && !have.has(r.id) && player(r.p)).map(r => r.e ? r : { ...r, e: r.t + QUIET }); if (more.length) db.rounds = [...(db.rounds || []), ...more].sort((a, b) => !a.e - !b.e || a.t - b.t); }
  if (n.hits) db.hits.sort((a, b) => a.t - b.t);
  if (n.sessions || n.hits) TS.order(db); if (n.sessions && !fresh && open && cur() !== open) cur().closed = true;
  if (fresh) db.cfg = { ...db.cfg, ...d.cfg }; if (!player(db.up)) db.up = player(d.up) ? d.up : db.players[0]?.id || null;
  memo.clear(); save(); return n;
}
const many = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
function readBackup(text) { try { const d = JSON.parse(String(text).trim()); if (d.v === 1 && [d.players, d.hits, d.sessions].every(Array.isArray)) return d; } catch (x) {} return null; }
function loadBackup(text) {
  const d = readBackup(text); if (!d) return say("That isn't a Cage Night backup.");
  const have = new Set([...db.hits, ...(db.aside || [])].map(h => h.id)), more = d.hits.filter(h => !have.has(h.id)).length;
  sheet(`<h2 style="margin-top:0">Add this backup?</h2><p>It has ${many(d.players.length, "player")} and ${many(d.hits.length, "hit")}. ${more ? `${more === d.hits.length ? (more === 1 ? "It isn't" : "None of them are") : `${more} of them ${more === 1 ? "isn't" : "aren't"}`} on this phone yet, so ${more === 1 ? "it gets" : "they get"} added.` : "This phone already has every one of them."} Everything already here stays.</p>${btns(more ? "Add them" : "OK")}`, () => { const n = merge(d); shut(); draw(); if (saveBad) say("This phone is out of room, so the backup didn't save. Your hits from before are still here."); else say(n.hits ? `Added ${many(n.hits, "hit")}. This phone has ${many(db.hits.length, "hit")} now.` : `Nothing was missing. This phone has ${many(db.hits.length, "hit")}.`); });
}

/* ---------- taps ---------- */
const goesTv = () => db.cfg.autotv !== "off", onTv = () => goesTv() && !tvOn ? act.tv() : draw();
const act = {
  connect: () => connect(false), all: () => connect(true), off: () => r10 && r10.disconnect(), add: () => editPlayer(null), manual: typeHit, shut: () => goBack ? goBack() : shut(),
  level() { live.tiltSay = 1; checkTilt(); draw(); }, tiltpage() { tab = "setup"; part_ = "r10"; draw(); scrollTo(0, 0); }, leanok() { live.leanOk = true; draw(); },
  leanl() { db.cfg.leanR = -Math.sign(live.tilt?.roll || 0) || undefined; save(); draw(); }, leanr() { db.cfg.leanR = Math.sign(live.tilt?.roll || 0) || undefined; save(); draw(); },
  lockset() { if (!live.on) return; live.leanSure = false; live.locking = Date.now(); if (live.tilt && live.tiltAt && Date.now() - live.tiltAt < 3000) return lockNow(); checkTilt(); draw(); }, locklean() { shut(); live.leanSure = true; lockNow(); },
  aimed() { live.bump = null; live.dry = 0; draw(); },
  reads() { reads.on = !testing(); if (reads.on) spotNow(); draw(); }, noreads() { reads.n = []; reads.on = false; store.set(KEY.log + ".reads", []); draw(); },
  cal: () => r10?.ask("calibrate"),
  aim() { const s = cur(), h = db.hits.at(-1); if (!s || !h || h.s !== s.id || h.side == null) return; const side = sideOf(h); if (Math.abs(side) > 15) return say(`That hit read ${r0(Math.abs(side))} degrees off, too much to correct here. Turn the R10 toward the pitcher and hit another.`); s.aim = +(-side).toFixed(1); log("Aim set by " + s.aim); save(); draw(); },
  men() { if (db.cfg.game) return; const on = !menOn(); db.cfg.men = on; if (on) { if (derbyOn()) db.cfg.derby = { ...derby(), on: false }; if (!isMini()) db.cfg.field = "mini"; } demo = null; save(); draw(); },
  derby() { const d = db.cfg.derby = { swings: 10, pts: {}, ...derby(), kind: derbyKind() }; d.on = !d.on; if (d.on) { db.cfg.men = db.cfg.game = false; d.id = uid(); if (!isMini()) db.cfg.field = "mini"; } demo = null; save(); draw(); },
  flip() {   /* turns over every hit the R10 read, and the aim that came from them, so old and new hits agree */
    for (const s of db.sessions) if (s.aim && !s.o) { for (const h of db.hits) if (h.s === s.id && h.src !== "r10" && h.side != null) h.side = +(h.side + 2 * s.aim).toFixed(1); s.aim = -s.aim; }
    db.cfg.flip = !db.cfg.flip; log("Left and right swapped: " + (db.cfg.flip ? "yes" : "no")); save(); draw();
  },
  batfix() { const h = lastMine(db.up), p = player(db.up); if (h && p?.bat) { giveBat(h, batKey(p, p), p); save(); draw(); } },
  roundbat() { const p = player(db.up), k = batKey(p, p); for (const h of wrongBat(p, p && lastMine(p.id))) giveBat(h, k, p); save(); draw(); },
  batnext() { const p = player(db.up); if (p) { const l = [...batList(p), ""]; giveBat(p, l[(l.indexOf(batKey(p, p)) + 1) % l.length], p); save(); draw(); } },
  timeout() { const r = clocked(); if (!r?.c.on || r.c.outs < 1) return; r.c.used += Date.now() - r.c.on; r.c.on = 0; r.c.outs--; save(); draw(); },
  timein() { const r = clocked(); if (!r || r.c.on || r.c.end) return; r.c.on = Date.now(); save(); draw(); },
  /* Full screen needs the tap that asked for it, so the TV view opens on this one. Closed on purpose, it stays closed until the next Start. */
  roundstart() { if (db.up) { demo = null; startRound(db.up); over = null; save(); onTv(); } },
  roundend() { if (!askEnd()) act.endnow(); },
  endnow() { if (!$("#sheet").hidden) shut(); demo = null; finish(); save(); draw(); if (tvOn && !coming().length) peek(6000); },
  roundback() { const r = mayUndo(); if (!r) return; const o = order(); db.rounds = db.rounds.filter(x => x.e); delete r.e; delete r.off; db.up = r.p; if (o.includes(r.p)) setOrder([r.p, ...o.filter(p => p !== r.p)]); over = null; save(); draw(); },
  roundlook() { const r = db.rounds?.find(x => x.id === over); if (r) { prog = "night"; look = r.p; recapAt = topAt = r.s + "#" + r.id; tab = "progress"; draw(); scrollTo(0, 0); } },
  nextbat() { demo = null; finish(); if (db.up) startRound(db.up); save(); onTv(); },
  sideend() { demo = null; endSide(); save(); draw(); },
  gameback() { gameBack(); save(); draw(); },
  skip() { skipTurn(db.up); db.up = nextUp(db.up) || db.up; save(); draw(); },
  /* One screen: tap who's here, and each kid lands at the end of the order right below. Then Start. */
  lineup(m) {
    const now = m == null && tonight(), was = tonight() || [], T = db.tonight, recent = !now && T && !T.auto && Date.now() - Math.max(T.at, T.over > 1 ? T.over : 0) < 12 * 36e5, same = recent ? T.who.map(x => x.p).filter(player) : [], old = !now && !was.length && picked && picked.at > (T?.at || 0) && Date.now() - picked.at < 2 * 36e5 ? picked : null;
    /* Whoever is in already is in here too, in the order they bat, and picks that never got started are still picked. */
    let md = m || mode(), dk = derby().kind || "homer", ids = now && bySides() ? now.map(x => x.p) : was.length ? order() : (old?.ids || []).filter(player), sides = now ? !!T.sides : db.cfg.sides !== false, more = false; const side = old?.side || new Map((T?.who || []).map(x => [x.p, x.d])), took = new Set();
    let warm = String(ongoing()?.temp || now && db.tonight.temp || ""); const keepWarm = () => { const e = $("#cagetemp"); if (e) warm = e.value; const f = $("#sheet .xtra"); if (f) more = f.open; };
    const two = () => md === "game" && sides && ids.length > 1, count = d => ids.filter(p => side.get(p) === d).length;
    const deal = () => { for (const p of [...side.keys()]) if (!ids.includes(p)) side.delete(p); for (const p of ids) if (side.get(p) == null) side.set(p, count(1) < count(0) ? 1 : 0); };
    const sides_ = bad => `${md === "game" && ids.length > 1 ? `<div class="sds"><div class="lab"><b>Sides</b><span>Just for this game</span></div>${seg("sides", sides ? "2" : "0", [["2", "Two sides"], ["0", "No sides"]], "Sides")}</div>` : ""}
      ${two() ? `<div class="pickside rows">${SIDES.map((n, d) => `<div class="s${d}"><b>${n}</b>${count(d) ? list(ids.filter(p => side.get(p) === d), d) : "<p>Nobody yet</p>"}</div>`).join("")}</div><div class="lab"><span>${bad ? "Put at least one on each side." : "Tap a name to switch sides. Drag to change the order."}</span></div><div class="row sm"><button type="button" data-sides="cap">Captains pick</button><button type="button" data-sides="mix">Mix them up</button></div>${bad ? "" : `<p class="dim small">${count(0) !== count(1) ? "Uneven is fine. " : ""}Each side bats until ${OUTS} outs, one kid at a time, and scores real runs. Next time up it goes on with the next kid.</p>`}` : ""}`;
    /* While it's running a late kid goes ahead of the ones who've had their turn this time, so he still gets his. */
    const late = p => { const gone = now && !two() && lap()?.gone || [], at = ids.findIndex((q, i) => i && gone.includes(q)); return at < 0 ? [...ids, p] : [...ids.slice(0, at), p, ...ids.slice(at)]; };
    const fixed = p => now && openRound()?.p === p, spot = p => (two() ? ids.filter(q => side.get(q) === side.get(p)) : ids).indexOf(p) + 1;
    const list = (l, d) => `<div class="strips" data-own>${l.map((p, i) => { const n = esc(player(p).name), f = fixed(p); return `<div class="bar" data-row="${p}"${f ? " data-fix" : ""}><button type="button" class="grip" data-grip="${p}" ${f ? "disabled" : ""} aria-label="Move ${n}. Drag it, or press the up and down arrows">${HANDLE}</button><em>${i + 1}</em>${d == null ? `<span class="nm"><span>${n}</span></span>` : `<button type="button" class="nm" data-sides="${p}" aria-label="Move ${n} to ${SIDES[1 - d]}"><span>${n}</span></button>`}${f ? "<small>Hitting now</small>" : `<button type="button" class="ud" data-nudge="${p}|${i - 1}" ${i && !fixed(l[i - 1]) ? "" : "disabled"} aria-label="${n} up one">▲</button><button type="button" class="ud" data-nudge="${p}|${i + 1}" ${i < l.length - 1 ? "" : "disabled"} aria-label="${n} down one">▼</button>`}</div>`; }).join("")}</div>`;
    const who = () => { const all = db.players.every(p => ids.includes(p.id)); return `<div class="lab"><b>${now ? "Who's here" : "Tap who's here"}</b><span>${ids.length ? `${ids.length} here` : "Nobody yet"}</span>${all && (now || !ids.length) ? "" : `<button type="button" class="txt" data-lin="*">${all ? "Clear" : "Everybody"}</button>`}</div>
      ${same.length && !ids.length ? `<button type="button" class="full same" data-lin="=">Same as last time<small>${plural(same.length, "kid", "kids")}, same order</small></button>` : ""}<div class="kbs sm" id="lin">${AZ(db.players).map(p => chip(p, `data-lin="${p.id}"`, ids.includes(p.id) ? spot(p.id) : 0, two() && ids.includes(p.id) ? ` s${side.get(p.id)}` : "")).join("")}${newChip('data-lin="+"')}</div>`; };
    const lines = () => ids.length ? `<div class="lab"><b>Batting order</b><span>${ids.length > 1 ? "Drag to change it" : ""}</span>${ids.length > 2 && !(now && openRound()) ? `<button type="button" class="txt" data-lin="~">Mix it up</button>` : ""}</div>${list(ids)}` : "";
    /* What hardly ever changes waits in here, with what it's set to on its lid. */
    const extra = () => `<details class="xtra" ${more ? "open" : ""}><summary><b>More</b><span>${esc([md === "bucket" && !now ? `Screen shows ${(SEE[db.cfg.see] || SEE.field).toLowerCase()}` : md === "game" && !now ? `Count starts at 0-${strikes0()}` : "", warm ? `${warm}°` : "Cage temperature"].filter(Boolean).join(", "))}</span></summary>${now ? "" : `${md === "derby" ? "" : `<p class="dim small">${MODES[md][1]}</p>`}${md === "bucket" ? `<p class="shows">The screen shows</p>${seg("see", SEE[db.cfg.see] ? db.cfg.see : "field", Object.entries(SEE), "What the screen shows")}` : ""}${md === "game" ? `<div class="bats"><span>Count starts at</span>${seg("strikes", String(strikes0()), [["0", "0-0"], ["1", "0-1"], ["2", "0-2"]], "Count")}</div>` : ""}`}${tempField(warm)}</details>`;
    const html = () => { deal(); const bad = two() && !(count(0) && count(1)); return `<div class="L"><h2 class="strip art ${md}">${now ? "Tonight's hitters" : "Start a session"}</h2>${now ? "" : `${linkRow()}${seg("kind", md, Object.entries(MODES).map(([k, v]) => [k, v[0]]), "Kind of session")}${md === "derby" ? `${seg("dkind", dk, Object.entries(KINDS).map(([k, v]) => [k, v[1]]), "Kind of derby")}<p class="dim small">${kindSays(dk)}</p>` : ""}`}</div>
      <div class="R">${who()}${sides_(bad)}${two() ? "" : lines()}${extra()}${now ? `<button type="button" class="full" data-act="nightover">End the session</button>` : ""}<p id="bad" class="dn"></p></div>
      <div class="F">${!now && running() ? `<p class="dim small">This ends the session that's running. Every hit is saved.</p>` : ""}<button type="button" data-act="shut">Cancel</button><button class="rnd go" ${ids.length && !bad ? "" : "disabled"}>${!ids.length ? "Tap who's here first" : bad ? "Put a kid on each side" : now ? "Save" : `Start, ${esc(player(ids[0]).name)} is up<small>${md === "derby" ? `${KINDS[dk][1]} derby` : `${MODES[md][0]} session`}, ${plural(ids.length, "kid", "kids")}</small>`}</button></div>`; };
    const go = () => {
      if (!ids.length) return; if (now) for (const x of tonight() || []) if (!ids.includes(x.p) && !took.has(x.p)) ids = late(x.p);   /* somebody whose hit came in while this was open is in too */
      if (two() && !(count(0) && count(1))) return; keepWarm(); const deg = readTemp(warm); if (deg == null) { $("#sheet .xtra").open = true; $("#bad").textContent = BADTEMP; return $("#cagetemp").focus(); } if (!now && md === "game" && ids.length > 1) db.cfg.sides = sides;
      if (now) {
        const L = lap(); db.tonight = { ...db.tonight, auto: undefined, who: ids.map(p => was.find(x => x.p === p) || { p, c: 0 }) };
        const had = db.tonight.sides; if (two()) { db.tonight.sides = 1; for (const x of db.tonight.who) x.d = side.get(x.p); } else delete db.tonight.sides;
        if (bySides()) { for (const d of [0, 1]) { const l = db.tonight.who.filter(x => x.d === d), old = l.filter(x => was.some(y => y.p === x.p)), low = old.length ? Math.min(...old.map(went)) : 0; for (const x of l) if (!old.includes(x)) x.c += low - went(x); } const o = openRound(); if (o && !had) o.d = sideIn(o.p); }
        else if (L) for (const x of db.tonight.who) if (!was.some(y => y.p === x.p)) x.c = L.no - 1 - (went(x) - x.c);   /* a late arrival joins this time through */
        if (openRound() && !ids.includes(openRound().p)) { const e = endRound(); over = e ? e.id : null; if (live.swinger && !ids.includes(live.swinger)) live.swinger = null; }   /* he left in the middle of it: what he hit stays his */
        if (!openRound() && !bySides()) db.up = ids[0]; else if (!openRound() && !ids.includes(db.up)) db.up = nextUp() || ids[0];
      } else { endRound(); over = picked = null; if (md === "derby") setKind(dk); setMode(md); db.tonight = { at: Date.now(), ...(two() ? { sides: 1 } : {}), who: ids.map(p => ({ p, c: 0, ...(two() ? { d: side.get(p) } : {}) })) }; db.up = ids[0]; demo = null; tab = "hit"; }
      setTemp(ongoing(), deg); save(); shut(); draw(); if (!now) scrollTo(0, 0);
    };
    const show = () => { if (!now && !was.length) picked = { at: Date.now(), ids, side }; const f = $("#sheet form"); if (f && f.dataset.lin) { const y = [...f.querySelectorAll(".L,.R")].map(x => x.scrollTop); f.innerHTML = html(); f.querySelectorAll(".L,.R").forEach((x, i) => x.scrollTop = y[i] || 0); } else { sheet(html(), go); $("#sheet form").dataset.lin = 1; } };
    linPick = (v, k) => {
      keepWarm(); if (k === "see") return show();
      if (k === "kind") md = v; else if (k === "dkind") dk = v; else if (k === "sides") { if (v === "2" || v === "0") sides = v === "2"; else if (v === "cap") return draft(ids, (a, b) => { side.clear(); for (const p of a) side.set(p, 0); for (const p of b) side.set(p, 1); ids = [...a, ...b, ...ids.filter(p => !side.has(p))]; show(); }, show); else if (v === "mix") { const l = ids.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]); l.forEach(([, p], i) => side.set(p, i % 2)); } else side.set(v, 1 - side.get(v)); } else if (k === "strikes") db.cfg.strikes = +v;
      else if (v === "+") return editPlayer(null, "", "", undefined, "", q => { if (!ids.includes(q.id)) ids = late(q.id); took.delete(q.id); show(); }, undefined, () => show());
      else if (v === "=") ids = [...same]; else if (v === "~") ids = ids.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]); else if (k === "move") { const [p, at] = v, two_ = two(), in_ = q => !two_ || side.get(q) === side.get(p), l = ids.filter(q => q !== p && in_(q)); l.splice(Math.max(l.length && fixed(l[0]) ? 1 : 0, at), 0, p); let i = 0; ids = ids.map(q => in_(q) ? l[i++] : q); }   /* the other side's spots stay as they are */
      else if (v !== "*" && ids.includes(v)) { took.add(v); ids = ids.filter(x => x !== v); }
      else ids = v === "*" ? ids.length === db.players.length ? [] : [...ids, ...db.players.map(p => p.id).filter(p => !ids.includes(p))] : late(v); show();
    }; show();
  },
  nightover() { endRound(); over = null; if (tonight()) db.tonight.over = Date.now(); tab = "home"; save(); shut(); draw(); scrollTo(0, 0); if (ofSession().rounds.length) countSheet(); },
  reopen() { if (db.tonight) delete db.tonight.over; tab = "hit"; save(); draw(); scrollTo(0, 0); },
  loose: () => looseSheet(), looseno() { log(`${loose().length} waiting hits thrown out by hand`); delete db.loose; save(); shut(); draw(); },
  undo() { const h = lastMine(db.up); if (h) { gameBack(h); TS.dead(db, h); db.hits = db.hits.filter(x => x !== h); save(); draw(); } },
  move() { const h = lastMine(db.up); if (h) whose(h.n || null, h); },
  kidin: () => kidIn(), kidout: () => kidOut(), setlevels() { levelling.clear(); setLevels(); }, kids() { kidsDay = kidOpen = null; kidsLvl = ""; kidsView = "group"; pairOf = []; tab = "kids"; draw(); scrollTo(0, 0); }, sharekids: shareKids, kidlink: () => copy(kidLink(), "Copied. Paste it into a text."),
  recap() { recapDay = null; tab = "recap"; draw(); scrollTo(0, 0); }, copyrecap() { const D = $("#recapday")?.value || nightDays()[0]; if (D) copy(coachText(D), "Copied. Paste it wherever you want it."); },
  dropit() { const { web, had } = dropSession(); tab = "home"; shut(); draw(); scrollTo(0, 0); say(`That session is gone. None of its hits count.${had ? " They come off the other coach's phone too, once there's a signal." : ""}${web.length ? ` ${web.map(p => p.name).join(" and ")}'s own page still has them until you send it again, from Kids' own pages on Team.` : ""}`); },
  /* Draw first. Full screen is a bonus: some places never answer that request, and the picture must not wait for it. */
  tv() {
    tvOn = true; wasFull = !!document.fullscreenElement; $("#tv").hidden = false; awake(); if (typeof Park3D !== "undefined") load3d(); draw(); db.up || demo ? tuck() : peek(8000); openSound(); setTimeout(load3d, 60);
    goWide();
  },
  park() { parksFile().then(ok => ok ? CageParks.open() : sheet(`<h2 style="margin-top:0">Pick a park</h2>${parkList()}<button class="go full">Done</button>`, () => { shut(); draw(); })); },
  fence() { fenceSheet(); },
  sky() { demo = null; setSky(nextSky()); draw(); },
  tvhelp() {
    sheet(`<h2 style="margin-top:0">Put it on a TV</h2>${framed ? `<p>This is only a preview. Do this from Cage Night itself, open in Chrome.</p>` : ""}${isApple ? `<ol class="how"><li>Put the iPhone and the TV on the same Wi-Fi. The TV needs AirPlay, which most newer smart TVs have in their settings.</li><li>Swipe down from the top right corner, tap Screen Mirroring, and pick the TV.</li><li>Come back to Bluefy, tap TV view and turn the phone sideways. The TV shows what your phone shows.</li><li>For crowd noise, take the iPhone off silent and turn it up.</li></ol>` : `<ol class="how"><li>With a Samsung TV: swipe down twice on the phone, tap Smart View and pick the TV. Come back here and tap TV view.</li><li>With another TV: put it on the same Wi-Fi and open the Google Home app. Press and hold your TV, tap Cast, then Cast my screen. If it stops there, turn on the microphone permission for Google Play Services.</li>Then come back here and tap TV view.</li></ol><p>The TV shows what your phone shows, on every screen.</p>`}<p class="dim">Tap the screen to bring the buttons back. They hide after a few seconds.</p>${btns("Got it")}`, shut);
  },
  recapcopy() { const p = player(look), at = p && recapNight(p.id), c = at && recap(p.id, at); if (c) copy(recapText(c, sess(at)), "Copied. Paste it into a text or a note."); },
  leave() { leaving = true; r10?.disconnect(); shut(); history.back(); setTimeout(() => leaving = false, 600); },
  /* From the Hit screen: straight to connecting, and back to Hit by itself once the R10 is on. */
  quick() { tab = "setup"; quick = true; connect(); draw(); scrollTo(0, 0); },
  menu() {},   /* the tap itself opens and closes it */
  sound() { db.cfg.sound = soundOn() ? "off" : "on"; save(); soundOn() ? openSound() : closeSound(); draw(); },
  fly() { if (!mayFly() || !in3d()) return; const d = P3.park.where(); demo = hot = null; anim = 0; Object.assign(DR, { on: true, at: d, last: performance.now(), to: { ...d, z: Math.max(d.z, 40), pitch: -.2 }, go: [0, 0], v: [0, 0], moved: false }); tuck(); draw(); },
  flyend() { droneOff(); draw(); db.up ? tuck() : peek(); },
  shotkind() { shotKind = (shotKind + 1) % 3; draw(); },
  tvoff() { droneOff(); tvOn = false; wasFull = false; demo = null; cancelAnimationFrame(raf); partyT.forEach(clearTimeout); closeSound(); $("#tv").hidden = true; if (!stayWide()) { try { screen.orientation.unlock(); } catch (e) {} if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } draw(); },
  view() { view3d = !view3d; draw(); },
  reel() { const s = cur(); demo?.top ? reelAt(0) : db.up && s && startReel(db.up, s.id); },
  flipreel() { if (demo?.top) { topBy = reel.by === "far" ? "hard" : "far"; startReel(reel.p, reel.s); } },
  next() { if (demo?.top) reelAt(reel.i + 1); },
  reeloff() { const on = reel?.live; demo = reel = null; on ? draw() : act.tvoff(); },
  sampleoff() { demo = hot = null; anim = 0; draw(); peek(); },   /* the sample's over: every button is back, still on the big screen */
  sample() { demo = SAMPLE; view3d = true; shown(SAMPLE); asked = true; tvOn ? draw() : act.tv(); },
  /* a tap on Replay: from three places */ replay() { act.rerun("now"); },
  rerun(how) { const s = cur(), h = demo || (db.up && s ? of(db.up, s.id).at(-1) : null); if (h) { view3d = true; shown(h); if (how === "now" && in3d()) angled = how; asked = true; draw(); } },
  async fakehit() { if (!live.on) { await connect(); } if (!db.up) return; const g = () => (Math.random() + Math.random() + Math.random()) / 3 - .5, p = player(db.up); if (mode() === "game" && (fake.swings = (fake.swings || 0) + 1) % 7 === 0) return fake.hit(null);   /* now and then the pretend R10 loses one too */ fake.hit(Math.max(35, (p.base || 60) + g() * 26), 14 + g() * 70, g() * 85); },
  newsession() { endRound(); over = null; const s = cur(); if (s) s.closed = true; save(); say("The next hit starts a new night."); draw(); },
  tryit() { if (practice || running()) return; act.practice(); tab = "home"; connect(); scrollTo(0, 0); },
  practice() { if (r10) r10.disconnect(); practice = !practice; store.set(KEY.mode, practice ? "practice" : "real"); fake = null; r10 = null; Object.assign(live, { on: false, state: "off", step: null, phase: null, tilt: null, err: null, fault: null, read: 0, gotHit: false, miss: null, bump: null, dry: null, saw: null, off: null, off1: 0, tiltWant: null, tiltSay: 0, leanOk: false, back: false, locking: 0 }); db = load(); memo.clear(); draw(); },
  lb() { db.cfg.lbtv = !db.cfg.lbtv; save(); draw(); },
  sheetall: () => saveTable([...db.hits].sort((a, b) => a.p < b.p ? -1 : a.p > b.p ? 1 : a.t - b.t), "all-hits"),
  sheetone() { const p = player(look); if (p) saveTable(of(p.id), p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "player"); },
  part() { if (!mayPart()) return; const sv = db.sv; db = JSON.parse(joined.was); db.sv = sv; joined = null; memo.clear(); try { last = localStorage.getItem(practice ? KEY.practice : KEY.real); } catch (e) {} save(); draw(); say("They're two entries again."); },
  drawer() { drawer = !drawer; draw(); }, linkup: () => connect(),
  tally: () => countSheet(),
  order: () => tonight() ? orderSheet() : act.lineup(),
  aside: () => share(`cage-night-unread-${stamp()}.txt`, asideRaw() || "", "text/plain"),
  sharelog: () => share(`cage-night-log-${stamp()}.txt`, logText(), "text/plain"), copylog: () => copy(logText(), "Log copied."),
  tops() { const s = cur(); if (!s) return; const t = db.players.map(p => { const h = of(p.id, s.id); return h.length ? `${p.name}: ${r1(Math.max(...h.map(x => x.mph)))} mph${real(h[0]) && h.some(x => x.up != null) ? `, ${r0(Math.max(...h.filter(x => x.up != null).map(x => fly(x).ft)))} ft` : ""}` : null; }).filter(Boolean).join("\n"); copy(t, "Copied, ready to type into Hit Night."); },
  backup: () => share(`cage-night-backup-${stamp()}.json`, JSON.stringify(db), "application/json"), restore() {
    if (!isApple) return $("#file").click();
    sheet(`<h2 style="margin-top:0">Load a backup</h2><button type="button" data-act="pickfile">Choose the file</button><label><span>Or paste a backup you copied</span><textarea id="paste" rows="5" style="width:100%;background:var(--navy2);color:inherit"></textarea></label>${btns("Load what I pasted")}`, () => loadBackup($("#paste").value));
  },
  pickfile: () => $("#file").click(),
  watchadd() {
    if (!feed) return; let msg = "", busy = false, code = "", who = "";
    const html = () => `<h2 style="margin-top:0">Add a watch</h2><ol class="how"><li>On the watch, open Cage Night. It shows 8 letters and numbers.</li><li>Type them here.</li></ol><label><span>From the watch</span><input id="wcode" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" value="${esc(code)}" ${busy ? "disabled" : ""}></label>
    ${practice || !db.players.length ? "" : `<label><span>What it shows</span><select id="wwho" ${busy ? "disabled" : ""}><option value="">Every hitter</option>${db.players.map(p => `<option value="${p.id}" ${who === p.id ? "selected" : ""}>${esc(p.name)} only</option>`).join("")}</select></label><p class="dim small">Every hitter is for a coach's watch. A kid's own watch gets that kid only. Either way it gets the live hits and the last 20 nights.</p>`}${msg ? `<p role="status">${msg}</p>` : ""}${busy ? "" : btns("Add it")}`;
    const go = async () => {
      if (busy) return; code = $("#wcode").value; who = $("#wwho")?.value || ""; busy = true; msg = "Looking for the watch. This can take 20 seconds."; show();
      try { await feed.add(code, who || null); busy = false; if (mine()) { shut(); draw(); say("That watch is in. It shows the light now, and each hit once a session is going."); } else draw(); }
      catch (e) { busy = false; msg = e.code === "permission-denied" ? "The storage turned this phone away." : /signal|offline|unavailable/i.test(e.code + e.message) ? "No signal right now. Try again in a moment." : esc(e.message); if (mine()) show(); }
    };
    const mine = () => !!$("#sheet form")?.dataset.watch, show = () => { const f = mine() && $("#sheet form"); if (f) { f.innerHTML = html(); onSubmit = go; } else { sheet(html(), go); $("#sheet form").dataset.watch = 1; } };
    show(); $("#wcode")?.focus(); feed.door(true).catch(() => {});
  }
};
/* One setting changes: from a list, a row of choices or a switch. */
const stay = () => { const y = window.scrollY; draw(); if (!tvOn) scrollTo(0, y); };
function setCfg(k, v) {
  db.cfg[k] = k === "ft" ? +v : k === "high" || k === "back" ? (parseFloat(v) > 0 ? Math.min(k === "high" ? 96 : 20, parseFloat(v)) : undefined) : v; if (k === "ft") r10?.setTee(+v); if (k === "ack" && r10) r10.oldAck = v === "old"; if (k === "real") { store.set(SLOW, false); store.set(OLDKIDS, false); } save(); if (k === "kids" || k === "runs") kept = null; if (k === "field") stay();
  if (k === "turn") { if (stayWide()) goWide(); else if (canTurn) { lockWide(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } }
}
const pickCfg = (k, v) => { setCfg(k, v); stay(); };
document.addEventListener("click", e => {
  if (tvOn && !(DR.on || isSample(demo) && e.target === P3.cv) && e.target.closest("#tv")) { const b = e.target.closest("button"), out = $("#tv").classList.contains("show"); if (b && (b.closest(".cnt,.sb") || b.classList.contains("rnd") || b.dataset.act === "replay" && b.closest(".bar"))) { if (out) tuck(); } else if (b ? b.dataset.up : out) tuck(); else peek(); }
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.part != null) { part_ = d.part || null; sure = null; draw(); scrollTo(0, 0); }
  else if (d.spot) { reads.at = +d.spot; draw(); }
  else if (d.pick) pickCfg(...d.pick.split("|"));
  else if (d.stnuse != null) { db.cfg.stations = db.cfg.stations === false; save(); stay(); }
  else if (d.tab) { opened.delete("board"); tab = d.tab; part_ = null; quick = false; sure = null; draw(); scrollTo(0, 0); }
  else if (d.up && crosses(d.up)) askSide(d.up);
  else if (d.cross) { const [k, id] = d.cross.split("|"), d_ = sideAt(); if (k === "end") endSide(); else if (d_ != null) db.tonight.who.find(x => x.p === id).d = d_; demo = null; callUp(id); live.miss = null; save(); shut(); draw(); }
  else if (d.up) { demo = null; drawer = false; callUp(d.up); live.miss = null; save(); draw(); reorder(); }
  else if (d.prog) { prog = d.prog; draw(); }
  else if (d.kidin) kidIn(d.kidin);
  else if (d.kidout) kidOut(d.kidout);
  else if (d.backon) { const x = (db.offs || []).find(o => o.id === d.backon), n = backOn(d.backon); draw(); if (x) say(n ? `${x.who.name} is back, with ${plural(n, "hit", "hits")}.` : `${x.who.name} is back.`); }
  else if (d.sort) { const [p, D] = d.sort.split("|"); sortSheet(p, D); }
  else if (d.give) sortSheet(...sortAt, d.give);
  else if (d.aside || d.back) { const y = $("#sheet form").scrollTop, [id, to] = (d.aside || d.back).split("|"); d.aside ? setAside(id) : putBack(id, to); draw(); sortSheet(...sortAt); $("#sheet form").scrollTop = y; }
  else if (d.klv != null) { kidsLvl = d.klv; draw(); }
  else if (d.kview) { kidsView = d.kview; kidsLvl = ""; draw(); scrollTo(0, 0); }
  else if (d.lset) { const [id, l] = d.lset.split("|"), p = player(id); if (p && !p.o) { p.level = l; save(); draw(); setLevels(); } }
  else if (d.phand) { for (const q of $("#phand").children) q.setAttribute("aria-pressed", q === b); $("#nohand").textContent = ""; }
  else if (d.pgirl != null) for (const q of $("#pgirl").children) q.setAttribute("aria-pressed", q === b);
  else if (d.kday != null) { kidsDay = d.kday; draw(); }
  else if (d.kc != null) { if (d.kc && !kidOpen) { kidBack = scrollY; if (kidsView === "group") kidsDay = pairNow; } const back = !d.kc && kidOpen; kidOpen = d.kc || null; draw(); scrollTo(0, back ? kidBack : 0); }
  else if (d.fit != null) { kidsView = "group"; kidsLvl = d.fit; kidOpen = null; draw(); scrollTo(0, 0); }
  else if (d.kid) { look = d.kid; prog = "night"; recapAt = topAt = null; const D = d.on || $("#recapday")?.value || nightDays()[0], t = turns(d.kid).filter(s => localDay(s.start) === D).at(-1); if (t) recapAt = topAt = t.id; tab = "progress"; draw(); scrollTo(0, 0); }
  else if (d.look) { const same = tab === "progress"; if (tab === "hit") prog = "night"; look = d.look; topAt = recapAt = null; tab = "progress"; draw(); if (!same) scrollTo(0, 0); }
  else if (d.act) act[d.act] && act[d.act]();
  else if (d.bk) batTap(d.bk);
  else if (d.bat) { const p = player(db.up); if (p && askBat(p)) sureBat(p, d.bat); else if (p) { giveBat(p, batKey(p, p) === d.bat ? "" : d.bat, p); save(); draw(); } }
  else if (d.bm) { const [s, p, g, k] = d.bm.split("|"); markBats(s, p, g, k); }
  else if (d.other) otherBat(d.other);
  else if (d.split) batSplitUp(...d.split.split("|"));
  else if (d.bt != null) { batSeen = batSeen === d.bt ? null : d.bt; draw(); }
  else if (d.temp) tempSheet(d.temp);
  else if (d.batnight) batNight(d.batnight);
  else if (d.batopen) batOpen(d.batopen);
  else if (d.batback) batUndo();
  else if (d.bats) batsOf(player(d.bats)).length ? batSheet(d.bats) : batForm(d.bats);
  else if (d.editbat != null) { const id = who_, k = [$("#pname").value, $("#pborn").value, $("#pteam")?.value, $("#plevel")?.value, undefined, girlNow(), undefined, handNow()]; batForm(id, d.editbat || null, () => editPlayer(id, ...k)); }
  else if (d.sheetdo) sheetDo[d.sheetdo]?.(d.v, b);
  else if (d.by) { topBy = d.by; draw(); }
  else if (d.top) { const hit = tab === "hit", kid = tab === "kids" && kidOpen, p = kid || (hit ? db.up : look), s = kid ? "day:" + (kidCards(kidsDay ?? nightDays()[0]).some(x => x.p.id === kid) ? kidsDay ?? nightDays()[0] : "") : hit ? cur()?.id : topNight(p); if (p && s) startReel(p, s, d.top === "all" ? null : d.top); }
  else if (d.lin) linPick(d.lin);
  else if (d.nudge) { const [p, i] = d.nudge.split("|"); linPick([p, +i], "move"); const same = [...document.querySelectorAll("#sheet .ud")].find(x => x.getAttribute("aria-label") === b.getAttribute("aria-label")); if (same) (same.disabled ? $(`#sheet [data-grip="${p}"]`) : same).focus(); }
  else if (d.sides) linPick(d.sides, "sides");
  else if (d.dr) draftTap(d.dr);
  else if (d.kind) linPick(d.kind, "kind");
  else if (d.see) { if (db.cfg.see === d.see) return; const was = seeing(); db.cfg.see = d.see; hot = null; anim = 0; partyT.forEach(clearTimeout); save(); if (!$("#sheet").hidden) return linPick(null, "see"); if (tvOn && (was === "field") !== (seeing() === "field")) seeing() === "field" ? openSound() : closeSound(); draw(); }
  else if (d.dkind) $("#sheet").hidden ? (setKind(d.dkind), save(), draw()) : linPick(d.dkind, "dkind");
  else if (d.fence != null || d.deep) { if (d.deep) db.cfg.deep = +d.deep; else { const n = d.fence === "own" ? readFence() : +d.fence; if (n == null) return; db.cfg.fence = n; } kept = null; hot = null; anim = 0; save(); draw(); if (!d.deep) fenceSheet(); }
  else if (d.strikes) linPick(d.strikes, "strikes");
  else if (d.start != null) act.lineup(d.start);
  else if (d.game) { gameTap(d.game); save(); draw(); }
  else if (d.parent) textParents(...d.parent.split("|"));
  else if (d.stn) stationTap(...d.stn.split("|"));
  else if (d.stset) { d.stset === "0" ? (delete db.cfg.stns, save()) : stationEdit(d.stset, "x"); draw(); if (d.stset === "+") { const l = document.querySelectorAll('[data-stname$="|n"]'), x = l[l.length - 1]; x?.focus(); x?.select(); } }
  else if (d.whose) whose(d.whose);
  else if (d.whole) wholePick(d.whole);
  else if (d.mr) { const [r, p] = d.mr.split("|"), n = moveRound(r, p), back = tallying; shut(); draw(); if (back) countSheet(); else if (n) say(`${plural(n, "hit is", "hits are")} ${player(p).name}'s now.`); }
  else if (d.hold) { if (!e.detail) askDrop(); else b.classList.add("tell"); }   /* a key or a screen reader can't hold; it still gets asked */
  else if (d.card) window.CageCards?.tap(d.card);
  else if (d.board) { db.cfg.board = d.board; save(); draw(); }
  else if (d.edit) editPlayer(d.edit);
  else if (d.team) renameTeam(d.team);
  else if (d.share) shareTeam(d.share);
  else if (d.stopshare) stopSharing(d.stopshare, b);
  else if (d.wfl) { const w = watches().find(w => w.id === d.wfl); if (!w || !feed) return; feed.flick(w.id, !w.on).catch(() => {}).then(() => draw()); draw(); }
  else if (d.wrm) { if (sure !== d.wrm) { sure = d.wrm; draw(); } else { sure = null; feed?.remove(d.wrm).then(() => draw(), () => say("No signal right now, so it's still added. Try again in a moment.")); } }
  else if (d.noteam) { if (teams().find(t => t.id === d.noteam)?.on) return; for (const p of db.players) if (p.team === d.noteam) delete p.team; db.teams = teams().filter(t => t.id !== d.noteam); save(); shut(); draw(); }
  else if (d.del) { if (sure !== d.del) { sure = d.del; editPlayer(d.del, $("#pname").value, $("#pborn").value, $("#pteam")?.value, $("#plevel")?.value, undefined, girlNow(), undefined, handNow()); } else { const gone = player(d.del); if (!gone || gone.o) return; offTeam(gone); keepOff(gone); if (db.aside && !(db.aside = db.aside.filter(h => h.p !== gone.id)).length) delete db.aside; const off = gone.web; if (off?.tried) db.gone = [...(db.gone || []), off.c]; db.players = db.players.filter(p => p.id !== d.del); db.hits = db.hits.filter(h => h.p !== d.del); for (const x of [...db.players, ...db.hits]) if (x.bo === d.del) { delete x.bo; delete x.bid; } db.rounds = (db.rounds || []).filter(r => r.p !== d.del); if (live.swinger === d.del) live.swinger = null; if (db.tonight?.who) { const q = nextUp(d.del), w = db.tonight.who.filter(x => x.p !== d.del); if (db.up === d.del) db.up = w.some(x => x.p === q) ? q : w[0]?.p || null; if (w.length) db.tonight.who = w; else delete db.tonight; } else if (db.up === d.del) db.up = null; if (hot && !player(hot.p) && hot !== demo) { hot = null; anim = 0; } sure = null; save(); shut(); draw(); } }
  else if (d.joinpick) { const id = d.joinpick, l = db.players.filter(q => q.id !== id && !q.o); sheet(`<h2 style="margin-top:0">Who's the same kid as ${esc(player(id).name)}?</h2>${kidBars(l, q => `data-twin="${id}|${q}"`)}<button type="button" data-act="shut">Close</button>`, shut); }
  else if (d.twin) askJoin(...d.twin.split("|"), !$("#sheet").hidden && $("#sheet .tally") ? countSheet : null);
  else if (d.join) { const back = sheetBack, n = joinKids(...d.join.split("|")); shut(); draw(); if (back && n) back(); else say(n ? `Joined. ${player(joined.id).name} has all ${plural(n, "hit", "hits")} now.` : "They couldn't be joined, so nothing changed."); }
  else if (d.notwin) { const back = sheetBack; db.notwins = [...new Set([...(db.notwins || []), ...d.notwin.split("|")])]; save(); shut(); draw(); if (back) back(); }
  else if (d.tally != null) tallyKid(d.tally);
  else if (d.loose) { const n = giveLoose(d.loose), p = player(d.loose); shut(); draw(); if (n) say(`${plural(n, "hit", "hits")} went to ${p.name}.`); }
  else if (d.wh) { const [h, p] = d.wh.split("|"), x = db.hits.find(x => x.id === h); if (!x) return draw(); delete x.q; if (x.nx && x.p !== p) nextWas(x, p); else if (x.p !== p) moveHit(x, p); else { delete x.nx; save(); } draw(); }
  else if (d.mv) { const [h, p] = d.mv.split("|"); moveHit(db.hits.find(x => x.id === h), p); shut(); draw(); }
});
/* ---------- captains ----------
   A captain for Blue and one for Red, who picks first, then they take turns. The order they're picked in is the order they bat in, captain first. */
let draftTap = () => {};
function draft(ids, done, back) {
  const S = [[], []]; let first = null, log_ = [], coin = "";
  const left = () => ids.filter(p => !S[0].includes(p) && !S[1].includes(p)), turn = () => (first + log_.length) % 2, big = (l, d) => `<div class="dr${d == null ? "" : ` s${d}`}">${chips(l.map(player), p => `data-dr="p|${p}"`)}</div>`;
  const teams_ = () => `<div class="pickside">${SIDES.map((n, d) => `<div class="s${d}"><b>${n}</b>${S[d].map((p, i) => `<p>${i ? `${i + 1}. ` : `<u>C</u> `}${esc(player(p).name)}</p>`).join("") || "<p>Nobody yet</p>"}</div>`).join("")}</div>`;
  const html = () => {
    const cap_ = !S[0].length ? 0 : !S[1].length ? 1 : null, l = left();
    if (cap_ != null) return `<h2 style="margin-top:0" class="capt s${cap_}">${SIDES[cap_]} captain</h2><p class="dim">Tap a kid.</p>${big(l, cap_)}`;
    if (first == null) return `<h2 style="margin-top:0">Who picks first?</h2>${teams_()}<div class="firsts">${SIDES.map((n, d) => `<button type="button" class="s${d}" data-dr="f|${d}">${esc(player(S[d][0]).name)}<small>${n}</small></button>`).join("")}</div><button type="button" class="full" data-dr="flip">Flip a coin</button>`;
    if (l.length) return `<h2 style="margin-top:0" class="capt s${turn()}">${esc(player(S[turn()][0]).name)}'s pick<small>${SIDES[turn()]}${coin && !log_.length ? `, ${coin}` : ""}</small></h2>${big(l, turn())}${teams_()}`;
    return `<h2 style="margin-top:0">Teams are set</h2>${teams_()}<p class="dim small">They bat in this order. You can drag it any time.</p><button type="button" class="rnd go" data-dr="done">Use these teams</button>`;
  };
  const show = () => sheet(`<div class="draft">${html()}<div class="row">${S[0].length ? `<button type="button" data-dr="undo">Undo</button>` : ""}<button type="button" data-dr="back">Cancel</button></div></div>`, () => {});
  draftTap = v => {
    const [k, x] = v.split("|");
    if (k === "back") return back(); if (k === "done") return done(S[0], S[1]);
    if (k === "undo") { if (log_.length) S[log_.pop()].pop(); else if (first != null) { first = null; coin = ""; } else if (S[1].length) S[1] = []; else S[0] = []; return show(); }
    if (k === "f") first = +x; else if (k === "flip") { first = Math.random() < .5 ? 0 : 1; coin = "won the flip"; }
    else if (k === "p" && left().includes(x)) { if (!S[0].length) S[0] = [x]; else if (!S[1].length) S[1] = [x]; else if (first != null) { const d = turn(); S[d].push(x); log_.push(d); } }
    show();
  }; show();
}
/* ---------- hold and drag ----------
   A quick tap stays a tap and a swipe still scrolls: a strip only comes loose after a short hold, or at once by its handle. */
let drag = null, press = null, noClick = 0;
const scroller = el => { for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) if (/auto|scroll/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight) return x; return document.scrollingElement || document.documentElement; };
function lift() {
  const { row, y } = press; clearTimeout(press.timer); press = null; if (!row.isConnected || row.dataset.fix != null) return; const sc = scroller(row);
  drag = { row, sc, y, y0: y, s0: sc.scrollTop, top: row.offsetTop, moved: false, late: false, raf: 0 }; row.classList.add("lift"); row.parentNode.classList.add("busy"); navigator.vibrate?.(12); drag.raf = requestAnimationFrame(edge);
}
function carry() {   /* the others step aside as it passes their middle; the strip itself never leaves its place on the page, so the finger keeps hold of it */
  const { row, sc } = drag, list = row.parentNode, off = () => drag.y - drag.y0 + sc.scrollTop - drag.s0 + drag.top - row.offsetTop; let d = off();
  for (;;) { const n = row.nextElementSibling; if (!n || row.offsetTop + d + row.offsetHeight < n.offsetTop + n.offsetHeight / 2) break; list.insertBefore(n, row); d = off(); }
  for (;;) { const n = row.previousElementSibling; if (!n || n.dataset.fix != null || row.offsetTop + d > n.offsetTop + n.offsetHeight / 2) break; list.insertBefore(n, row.nextElementSibling); d = off(); }
  row.style.transform = `translateY(${d}px)`; [...list.querySelectorAll(".bar")].forEach((x, i) => { const e = x.querySelector("em"); if (e && list.dataset.own != null) e.textContent = i + 1; else if (e && !bySides()) e.textContent = i === 0 ? "UP" : i; });
}
function edge() {   /* near the top or the bottom, the list scrolls under it */
  if (!drag) return; const { sc } = drag, whole = sc === (document.scrollingElement || document.documentElement), b = whole ? { top: 0, bottom: innerHeight } : sc.getBoundingClientRect(), v = drag.y < b.top + 56 ? drag.y - b.top - 56 : drag.y > b.bottom - 56 ? drag.y - b.bottom + 56 : 0;
  if (v && drag.moved) { const was = sc.scrollTop; sc.scrollTop = was + Math.max(-14, Math.min(14, v / 4)); if (sc.scrollTop !== was) carry(); } drag.raf = requestAnimationFrame(edge);
}
function dropIt(keep) {
  if (press) { clearTimeout(press.timer); press = null; } if (!drag) return false; const { row, moved, late, raf } = drag, list = row.parentNode, rows = [...list.querySelectorAll(".bar")], cut = list.querySelector(".cut:not(.sideh)"); cancelAnimationFrame(raf); drag = null;
  row.classList.remove("lift"); list.classList.remove("busy"); row.style.transform = ""; if (moved && keep && list.dataset.own != null) { noClick = Date.now(); linPick([row.dataset.row, rows.indexOf(row)], "move"); } else if (moved && keep) { place(row.dataset.row, rows.indexOf(row), cut ? !!(cut.compareDocumentPosition(row) & 4) : undefined); noClick = Date.now(); draw(); reorder(); } else if (moved || late) { draw(); reorder(); } return moved;
}
const grab = (t, x, y, hold) => { const row = t.closest?.(".strips .bar"); if (!row || row.dataset.fix != null || drag) return; if (press) clearTimeout(press.timer); press = { row, x, y, timer: 0 }; if (t.closest(".grip")) lift(); else if (hold) press.timer = setTimeout(() => press && lift(), 260); };
const slide = (x, y) => { if (press) { if (Math.hypot(x - press.x, y - press.y) > 8) { clearTimeout(press.timer); press = null; } return false; } if (!drag) return false; drag.y = y; if (Math.abs(y - drag.y0) > 5) drag.moved = true; if (drag.moved) carry(); return true; };
for (const el of [$("#app"), $("#sheet")]) {
  el.addEventListener("touchstart", e => { if (e.touches.length > 1) return void dropIt(false); const t = e.touches[0]; grab(e.target, t.clientX, t.clientY, true); }, { passive: true });
  el.addEventListener("touchmove", e => { const t = e.touches[0]; if (slide(t.clientX, t.clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
  el.addEventListener("touchend", e => { if (dropIt(true) && e.cancelable) e.preventDefault(); }); el.addEventListener("touchcancel", () => dropIt(false));
  el.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) grab(e.target, e.clientX, e.clientY, true); });
  document.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; if (press && Math.abs(e.clientY - press.y) > 6) lift(); slide(e.clientX, e.clientY); }); document.addEventListener("pointerup", e => { if (e.pointerType === "mouse") dropIt(true); });
  el.addEventListener("contextmenu", e => { if (e.target.closest(".strips,.hold")) e.preventDefault(); });
  /* Press and hold the word Season, and winter turns up. */ {
  let snow = 0; const thaw = () => { clearTimeout(snow); snow = 0; }; el.addEventListener("pointerdown", e => { if (!e.target.closest(".snowkey")) return; thaw(); snow = setTimeout(() => { snow = 0; if (snowSeen) return; snowSeen = true; navigator.vibrate?.(30); stay(); }, 800); }); for (const k of ["pointerup", "pointercancel", "pointerleave"]) el.addEventListener(k, thaw); el.addEventListener("contextmenu", e => { if (e.target.closest(".snowkey")) e.preventDefault(); }); }
  el.addEventListener("keydown", e => { const p = e.target.dataset?.grip, d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!p || !d) return; e.preventDefault(); if (e.target.closest("[data-own]")) { const l = [...e.target.closest(".strips").querySelectorAll(".bar")]; linPick([p, Math.min(l.length - 1, l.findIndex(x => x.dataset.row === p) + d)], "move"); return void $(`[data-grip="${p}"]`)?.focus(); } const at = order().indexOf(p); if (place(p, at + d)) { draw(); reorder(); $(`[data-grip="${p}"]`)?.focus(); } });
  document.addEventListener("click", e => { if (Date.now() - noClick < 400) { noClick = 0; e.stopPropagation(); e.preventDefault(); } }, true);
  /* The list's lid: pull it up to open, down to close. A tap does either. */
  if (el.id === "app") { let y0 = null; el.addEventListener("pointerdown", e => { y0 = e.target.closest(".lid") ? e.clientY : null; }); document.addEventListener("pointerup", e => { if (y0 == null) return; const d = e.clientY - y0; y0 = null; if (Math.abs(d) > 24 && d < 0 !== drawer) { noClick = Date.now(); act.drawer(); } }); el.addEventListener("click", e => { if (e.target.closest(".dback")) act.drawer(); }); }
  /* The cancel button fills up while it's held. Letting go early does nothing. */
  let held = 0; const stop = () => { clearTimeout(held); held = 0; document.querySelectorAll(".hold.on").forEach(x => x.classList.remove("on")); };
  el.addEventListener("pointerdown", e => { const b = e.target.closest(".hold"); if (!b) return; stop(); b.classList.add("on"); held = setTimeout(() => { stop(); noClick = Date.now(); navigator.vibrate?.(30); askDrop(); }, HELD); });
  document.addEventListener("pointerup", stop); document.addEventListener("pointercancel", stop); }
document.addEventListener("submit", e => { e.preventDefault(); onSubmit && onSubmit(); });
document.addEventListener("change", async e => {
  const t = e.target;
  if (t.id === "batsess") batNight(t.value);
  else if (t.id === "recapday") { recapDay = t.value; draw(); }
  else if (t.id === "gfrom" || t.id === "gto") { pairOf = [$("#gfrom").value, $("#gto").value]; draw(); }
  else if (t.id === "recapnight") { recapAt = t.value; draw(); }
  else if (t.dataset.stname) { stationEdit(...t.dataset.stname.split("|"), t.value); t.value = stns().find(x => x.id === t.dataset.stname.split("|")[0])?.[t.dataset.stname.split("|")[1]] ?? ""; }
  else if (t.id === "topnight") { topAt = t.value; draw(); }
  else if (t.dataset.derby) { const d = db.cfg.derby = { swings: 10, pts: {}, ...derby() }, k = t.dataset.derby; if (k === "swings" || k === "secs" || k === "outs") d[k] = +t.value; else { d.pts[k] = Math.max(0, Math.min(999, Math.round(+t.value || 0))); t.value = d.pts[k]; } save(); }
  else if (t.dataset.batpick) sheetDo.pick?.(t.dataset.batpick);
  else if (t.dataset.cfg) setCfg(t.dataset.cfg, t.value);
  else if (t.id === "pteam") { $("#pnew").hidden = t.value !== "new"; if (t.value === "new") $("#pnew").focus(); }
  else if (t.id === "file" && t.files[0]) { const f = t.files[0]; t.value = ""; loadBackup(await f.text()); }
});
/* A phone's back button leaves full screen first and tells the page nothing else, so take that as leaving the TV view. */
document.addEventListener("fullscreenchange", () => { if (!tvOn) return; if (!document.fullscreenElement && document.visibilityState === "visible" && !document.hidden && wasFull) { wasFull = false; act.tvoff(); } else { wasFull = !!document.fullscreenElement; field(); } });
document.addEventListener("toggle", e => { const id = e.target.dataset?.fold; if (!id) return; opened.delete(id); opened.delete("-" + id); opened.add(e.target.open ? id : "-" + id); }, true);

setInterval(() => { if (!framed && !document.hidden) heardOther(); if (!practice) r10?.check(); if (openRound() && quietRound() && !demo && $("#sheet").hidden) draw(); }, 5000);

/* ---------- made-up players for practice ---------- */
function sample() {
  const d = blank(); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, g = () => (rnd() + rnd() + rnd()) / 3 - .5;
  d.players = [["Rocket", 66], ["Moose", 70], ["Dash", 58], ["Biscuit", 55], ["Turbo", 62], ["Noodle", 51], ["Champ", 64], ["Pickles", 48]].map(([name, base], i) => ({ id: "s" + i, name, base, age: [12, 12, 11, 10, 12, 9, 11, 8][i], bat: BATS[i % 2], ...(i < 2 ? { bats: [{ id: "b" + i + "a", n: "Last year's", k: "USA" }, { id: "b" + i + "b", n: "This year's", k: "USSSA", m: "Thunder Pro", z: "30 inch, 20 oz" }], bid: "b" + i + "ab"[i % 2] } : {}) }));
  const now = Date.now();
  [28, 21, 14, 7, 0].forEach((ago, k) => { const s = { id: "n" + k, start: now - ago * 864e5 - (ago ? 0 : 36e5), ball: "Baseball", aim: 0, ft: 7, tilt: { roll: .4, pitch: 9.6 + k * .1 } }; d.sessions.push(s);
    d.players.forEach((p, i) => { for (let n = 0; n < (ago ? 12 : 9); n++) d.hits.push({ id: `h${k}-${i}-${n}`, p: p.id, s: s.id, t: s.start + n * 6e4, mph: +(p.base + k * 1.1 + g() * 24).toFixed(1), up: +(15 + g() * 62).toFixed(1), side: +(g() * 88).toFixed(1), src: "sample", bat: BATS[(i + (n > 5 ? 1 : 0)) % 2], age: p.age }); }); });
  for (const h of d.hits) { const p = d.players.find(p => p.id === h.p), b = p.bats?.find(b => b.k === h.bat); if (b) h.bid = b.id; if (h.s === "n4" && +p.id[1] > 3) delete h.bat; }
  d.up = "s0"; return d;
}

act.signout = () => window.cageGate && window.cageGate.out();

/* ---------- moving to Cage Night's own address ----------
   Each address has its own storage, so the old one hands its hits to the new one, page to page on the same phone; nothing goes online.
   Each side only listens to the other's exact address and to the page it opened, or was opened by. The old one keeps everything. */
const G = window.cageGate || {}, atOld = !!G.OLD && location.origin === G.OLD, MOVED = "cagenight.moved";
const idsOf = d => [...d.players, ...d.sessions, ...d.hits].map(x => x.id), theirs = () => { const d = store.get(KEY.real) || blank(), who = new Set(d.players.map(p => p.id)); return { ...d, hits: d.hits.filter(h => who.has(h.p)) }; };
const tally = d => `${many(d.players.length, "player")} and ${many(d.hits.length, "hit")}`;
let mover = null;
act.movehome = () => {
  if (practice) return say("Turn pretend mode off first.");
  const d = theirs(); mover = { win: window.open(G.NEW + "/#move", "_blank") };
  sheet(`<h2 style="margin-top:0">Take everything to the new address</h2><p id="moving">${mover.win ? `The new Cage Night just opened. Sign in there, and ${tally(d)} go over by themselves. Leave this page open until it says they made it.` : "This browser blocked the new page. Allow pop-ups for this page and try again."}</p><p class="dim small">Nothing goes online, and this one keeps its own copy. If nothing happens after you sign in, tap Save a backup here, then Load a backup on the Team screen of the new one.</p><div class="row"><button type="button" data-act="backup">Save a backup</button><button>Close</button></div>`, shut);
};
if (atOld) window.addEventListener("message", e => {
  if (!mover || !mover.win || e.origin !== G.NEW || e.source !== mover.win || !e.data) return;
  const d = theirs();
  if (e.data.cage === "ready") mover.win.postMessage({ cage: "hits", text: JSON.stringify(d) }, G.NEW);
  else if (e.data.cage === "got" && Array.isArray(e.data.ids)) {
    const there = new Set(e.data.ids), left = d.hits.filter(h => !there.has(h.id)).length, lost = idsOf(d).filter(i => !there.has(i)).length;
    if (!lost) store.set(MOVED, { at: Date.now(), n: d.hits.length });
    say(lost ? `${many(left, "hit")} didn't make it across. Everything is still here. Tap Take my hits there to try again.` : `Every one made it: ${tally(d)}. Use the new Cage Night from now on. This one keeps its copy.`); draw();
  } else if (e.data.cage === "full") say("The new address couldn't save them, so nothing moved. Everything is still here.");
});
if (G.home && location.hash === "#move") {
  history.replaceState(null, "", location.href.split("#")[0]);
  const from = window.opener; let took = false;
  if (!from) setTimeout(() => say("This phone didn't let the two pages talk. On the old one, tap Save a backup. Then come back here to Team and tap Load a backup."), 0);
  else {
    const ask = () => { if (!took) from.postMessage({ cage: "ready" }, G.OLD); };
    window.addEventListener("message", e => {
      if (took || e.origin !== G.OLD || e.source !== from || !e.data || e.data.cage !== "hits") return;
      const d = readBackup(e.data.text); if (!d) return; took = true;
      if (practice) act.practice();
      const n = merge(d); if (saveBad) { from.postMessage({ cage: "full" }, G.OLD); return say("This phone is out of room, so your hits couldn't be saved here. They're still at the old address."); }
      const now = theirs(); from.postMessage({ cage: "got", ids: idsOf(now) }, G.OLD); draw();
      const here = new Set(idsOf(now)), lost = d.hits.filter(h => !here.has(h.id)).length;
      say(lost ? `${many(lost, "hit")} didn't make it across. They're still at the old address.` : n.hits || n.players ? `Everything came over: ${tally(now)}. Use this one from now on.` : `Nothing was missing. This one has ${tally(now)}.`);
    });
    ask(); const again = setInterval(ask, 1500); setTimeout(() => clearInterval(again), 60000);
  }
}
/* ---------- players by link ----------
   #add= and a list the coach made: base64url of {"players":[{"name":"...","level":"..."}]}. The part after the # never leaves the phone, and it comes out of the address
   at once. It shows who it would add and adds them only on OK, through the same merge as a backup. A name that's already here is left alone, so tapping it twice is harmless. */
function readAdd(code) {
  try {
    const d = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)))), tidy = (v, n) => typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
    const l = []; for (const q of Array.isArray(d.players) ? d.players.slice(0, 60) : []) { const name = tidy(q?.name, 30), level = tidy(q?.level, 24); if (name && !l.some(x => same(x.name, name))) l.push({ id: uid(), name, ...(level ? { level } : {}) }); }
    return l.length ? l : null;
  } catch (e) { return null; }
}
function takeAdd() {
  const m = location.hash.match(/^#add=(.*)$/); if (!m) return; history.replaceState(null, "", location.href.split("#")[0]);
  const l = readAdd(m[1]); if (!l) return say("That link didn't come through whole, so nothing was added. Tap it again, or ask for a new one.");
  if (practice) act.practice();
  const fresh = l.filter(q => !db.players.some(p => same(p.name, q.name))), here = l.length - fresh.length, was = here ? ` ${here === 1 ? "One is" : `${here} are`} here already and ${here === 1 ? "stays as it is" : "stay as they are"}: ${esc(l.filter(q => !fresh.includes(q)).map(q => q.name).join(", "))}.` : "";
  if (!fresh.length) return say(l.length === 1 ? "That player is here already. Nothing to add." : `All ${l.length} players are here already. Nothing to add.`);
  tab = "team"; draw();
  sheet(`<h2 style="margin-top:0">Add ${many(fresh.length, "player")}?</h2><p>${fresh.map(q => `<b>${esc(q.name)}</b>${q.level ? ` <span class="dim">${esc(q.level)}</span>` : ""}`).join("<br>")}</p><p class="dim">${was.trim()} They're saved on this phone only.</p>${btns(`Add ${fresh.length === 1 ? "them" : `all ${fresh.length}`}`)}`, () => {
    const n = merge({ players: fresh, sessions: [], hits: [] }); shut(); draw(); say(saveBad ? "This phone is out of room, so they didn't save." : `Added ${many(n.players, "player")}. This phone has ${many(db.players.length, "player")} now.`);
  });
}
function movedBar() { const m = atOld && !practice && store.get(MOVED); return m ? `<div class="msg"><b>Cage Night moved to its own address</b>New hits belong there. <a href="${G.NEW}/" target="_blank" rel="noopener">Open the new one</a></div>` : ""; };
const moveBox = () => { const m = store.get(MOVED); return atOld ? `<h2>Cage Night has its own address</h2><p class="dim">${m ? `${many(m.n, "hit")} went there on ${day(m.at)}. This one kept its copy.` : "It's cagenight.web.app now. Take your players and hits there, then add that one to your home screen."}</p><button data-act="movehome" class="${m ? "" : "go"}">${m ? "Take newer hits there" : "Take my hits there"}</button>` : G.home && !db.hits.length && !guest() ? `<h2>Bring your hits over</h2><p class="dim">On this same phone, open the old Cage Night, go to Setup, and tap Take my hits there.</p>` : ""; };

/* ---------- start ---------- */
/* The look-only link opens on every kid. That's for the other coach: the owner's phone opens on Home, however it was opened, and the ending comes off the address so a saved tab or shortcut can't keep bringing it back.
   Tapped while the app is already open, the link still goes there for either of them. */
const toKids = first => { if (location.hash !== KIDLINK || !G.home) return; if (!guest()) { try { history.replaceState(history.state, "", location.href.split("#")[0]); } catch (e) {} if (first === true) return; } kidsDay = kidOpen = null; kidsLvl = ""; tab = "kids"; draw(); scrollTo(0, 0); };
draw(); toKids(true); window.addEventListener("hashchange", () => toKids());
/* A phone brings an app back on whatever screen was up last, even the next day. After AWAY it comes back on Home instead. Never with a session running, the R10 on or connecting, the TV view up, a message open or something half typed. */
const AWAY = 5 * 60000; let awayAt = 0;
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") { awayAt = Date.now(); return; } const long = awayAt && Date.now() - awayAt > AWAY; awayAt = 0;
  if (!long || framed || looking() || tab === "home" || running() || live.on || live.state === "busy" || tvOn || drag || !$("#sheet").hidden || [...document.querySelectorAll("#app input, #app textarea")].some(e => /^(text|number|date|tel|email|search|textarea)$/.test(e.type) && e.value !== e.defaultValue)) return;
  window.CageTour?.back(); window.CageParks?.back(); SPIN.shut(); part_ = null; sure = null; tab = "home"; draw(); scrollTo(0, 0);
});
takeAdd(); window.addEventListener("hashchange", takeAdd);
if (!framed) { addEventListener("storage", e => { if (e.key === (practice ? KEY.practice : KEY.real)) heardOther(); }); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") heardOther(); }); }
if (G.home && G.cloud && !framed && typeof TeamSync !== "undefined") {
  link.on = true; setTimeout(() => round(), looking() ? 0 : 3000); if (tab === "team") draw();
  setInterval(() => { if (document.visibilityState === "visible" && Date.now() - link.last > 110000) round(); }, 15000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && Date.now() - link.last > 20000) round(); });
}
if (canWatch()) { if (watches().length) loadFeed(); setInterval(() => { if (feed && watches().some(w => w.on || w.open)) feed.send(); }, 5000); }
if (framed) act.sample();
cover();
if (!framed && navigator.storage?.persist) navigator.storage.persist().catch(() => {});
window.claude?.hot?.snapshot?.(() => ({ name: $("#pname")?.value || "" }));
window.claude?.hot?.ready?.(d => { if (d && d.name) editPlayer(null, d.name); });
if (typeof globalThis.__test === "object") Object.defineProperties(globalThis.__test, Object.getOwnPropertyDescriptors({ PARKS, spec3d, realAt, get leaves() { return anim; }, aimNote, tiltNote, checkTilt, locked, reads, open: (t, p) => { tab = t; part_ = p || null; draw(); }, night, skyNow, picOf, nextSky, setSky, looks3d, SPIN, oneHit, localDay, FIELD, where_: dir, bestFive: best, get FALLIN() { return FALLIN; }, set FALLIN(v) { FALLIN = v; plays.clear(); }, get demo_() { return demo; }, fly, flew, trip, ride, play, get SINCE() { return SINCE; }, noisesOf, takeOf, FOLEY, cutFor, get KIDS() { return KIDS; }, set KIDS(v) { KIDS = v; plays.clear(); }, get SMART() { return SMART; }, set SMART(v) { SMART = kidWay = v; plays.clear(); }, set CUTAWAYS(v) { CUTAWAYS = v; }, get kidWay() { return kidWay; }, RUNS, set SINCE(v) { SINCE = v; memo.clear(); trips.clear(); rides.clear(); plays.clear(); }, onFire, hotLine, watchGame, shirts, batSide, cast, kitOf, outTimes, outsAt, midPlay, basesNow, basesSay, get shrinks() { return shrinks; }, set shrinks(v) { shrinks = v; }, parksReady, closer, realAt, clocked, get sizeNow() { return sizeNow; }, clockLeft, setKind, derbyKind, shape, blow, get touring() { return touring; }, order, place, moveRound, turnOf, of, seeing, readBox, watchNight, watchHit, popsOf, coachNight, improved, groupNeeds, goodWord, coachText, basesAfter, runsFor, inning, atBat, sideUp, sideOut, outsNow, runsBy, did, batted, whereRun, standing, BAG1: () => BAGS()[1], NINE, kidsOn, watchNight, watchHit, watchSaved, get feed() { return feed; }, profile, score, coming, nextUp, byBat, buckets, batKey, round, merge, recap, recapText, spec3d, parkKey, CITIES, shown, trip, ride, show, targets, turnOf, bestTurn, ranks, play, stand, young, playAs, leg_, DIA, line, menOn, gameOn, gameLine, lap, nextUp, roundsOf, openRound, mayUndo, quietRound, tonight, derby, wallAt, mini3d, SAMPLE, get demo() { return demo; }, get db() { return db; }, set db(v) { db = v; }, act, live, flight, sum, pair, board, addHit, chart, park3d, fly, of, connect, heard, draw, log, takeIn, save, joinKids, twins, counted, ofSession, player, setAside, putBack, keepOff, backOn, kidCards, unshared, link, tally: countSheet, why, get fake() { return fake; }, get r10() { return r10; }, logText, session, blank }));
}
