/* Read 20: the pure logic (days, minutes, streaks, the month grid). No page, no storage; the app and the tests both use it. */
(function (root) {
  "use strict";
  const C = {};
  const pad = n => (n < 10 ? "0" : "") + n;
  const DAY = /^\d{4}-\d{2}-\d{2}$/;

  /* Day keys look like 2026-11-08, always the local calendar day. */
  C.dayKey = d => { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  C.parseDay = k => { if (!DAY.test(k || "")) return null; const [y, m, d] = k.split("-").map(Number); const dt = new Date(y, m - 1, d, 12); return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d ? dt : null; };
  C.addDays = (k, n) => { const d = C.parseDay(k); d.setDate(d.getDate() + n); return C.dayKey(d); };

  C.GOALS = [10, 15, 20, 25, 30];
  C.AVATARS = ["🦊", "🐻", "🐼", "🦁", "🐯", "🐸", "🐵", "🦄", "🐙", "🐢", "🦋", "🐬"];
  C.empty = () => ({ v: 1, name: "", av: "", lv: "early", goal: 20, size: 1, say: false, bk: "", days: {} });
  const int = (x, lo, hi, dflt) => { x = Math.round(Number(x)); return isFinite(x) ? Math.min(hi, Math.max(lo, x)) : dflt; };
  const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f‪-‮⁦-⁩]/g, "").trim().slice(0, n);

  /* Each phone keeps its own running counts for a day (a "part"), so two phones reading on the same day add up instead of one
     overwriting the other. The day's totals (sec, books, extra) are worked out from the parts. */
  C.dev = "local";
  const cleanPart = p => {
    if (!p || typeof p !== "object") return null;
    const out = { sec: int(p.sec, 0, 86400, 0), books: {}, extra: [] };
    const books = p.books && typeof p.books === "object" ? p.books : {};
    for (const id of Object.keys(books).slice(0, 200)) { const b = books[id] || {}; out.books[clean(id, 60)] = { sec: int(b.sec, 0, 86400, 0), fin: b.fin ? 1 : 0 }; }
    (Array.isArray(p.extra) ? p.extra : []).slice(0, 50).forEach(e => { if (e && typeof e === "object") out.extra.push({ title: clean(e.title, 60) || "A book from home", sec: int(e.sec, 0, 86400, 0) }); });
    /* Removed entries are kept as marks (never by editing the time), so a removal survives merging with another phone or a backup:
       cut[story] = seconds of that story to ignore, xc[n] = the n-th book-from-home entry is removed. Merging only ever adds marks. */
    if (p.cut && typeof p.cut === "object") { out.cut = {}; Object.keys(p.cut).slice(0, 200).forEach(id => { const v = int(p.cut[id], 0, 86400, 0); if (v) out.cut[clean(id, 60)] = v; }); if (!Object.keys(out.cut).length) delete out.cut; }
    if (p.xc && typeof p.xc === "object") { out.xc = {}; Object.keys(p.xc).slice(0, 50).forEach(i => { if (p.xc[i] && /^\d{1,2}$/.test(i)) out.xc[i] = 1; }); if (!Object.keys(out.xc).length) delete out.xc; }
    return out.sec || Object.keys(out.books).length || out.extra.length ? out : null;
  };
  C.derive = d => {
    d.sec = 0; d.books = {}; d.extra = [];
    for (const dev of Object.keys(d.parts).sort()) {
      const p = d.parts[dev], cut = p.cut || {}, xc = p.xc || {}; let eff = p.sec;
      for (const id of Object.keys(p.books)) {
        const raw = p.books[id], gone = Math.min(cut[id] || 0, raw.sec), left = raw.sec - gone; eff -= gone;
        if (left > 0 || (raw.fin && !cut[id])) { const b = d.books[id] || (d.books[id] = { sec: 0, fin: 0 }); b.sec += left; b.fin = b.fin || (cut[id] ? 0 : raw.fin); }
      }
      p.extra.forEach((e, i) => { if (xc[i]) eff -= e.sec; else d.extra.push({ title: e.title, sec: e.sec, dev, i }); });
      d.sec += Math.max(0, eff);
    }
    d.sec = Math.min(d.sec, 86400); return d;
  };
  /* Remove all of one story's time from one day (on every phone that read it). Returns false if there was nothing to remove. */
  C.removeBook = (s, k, id) => {
    const d = s.days[k]; if (!d) return false; let any = false;
    for (const dev of Object.keys(d.parts)) { const b = d.parts[dev].books[id]; if (b && b.sec + (b.fin ? 1 : 0) > 0) { const p = d.parts[dev]; (p.cut || (p.cut = {}))[id] = Math.max(b.sec, p.cut[id] || 0, 1); any = true; } }
    if (any) C.derive(d); return any;
  };
  /* Remove one "book from home" entry (dev and i come from the day's extra list). */
  C.removeExtra = (s, k, dev, i) => {
    const d = s.days[k], p = d && d.parts[dev]; if (!p || !p.extra[i]) return false;
    (p.xc || (p.xc = {}))[String(i)] = 1; C.derive(d); return true;
  };
  const myPart = d => (d.parts || (d.parts = {}))[C.dev] || (d.parts[C.dev] = { sec: 0, books: {}, extra: [] });
  /* What gets saved and sent: only the parts (the totals are rebuilt on load). */
  C.serialize = s => { const o = Object.assign({}, s, { days: {} }); for (const k of Object.keys(s.days)) { const d = s.days[k]; o.days[k] = { done: d.done, parts: d.parts }; if (d.g) o.days[k].g = d.g; } return o; };

  /* Anything read back from storage goes through here, so a damaged save can't break the app. */
  C.sanitize = raw => {
    const s = C.empty();
    if (!raw || typeof raw !== "object") return s;
    s.name = clean(raw.name, 20);
    s.av = C.AVATARS.includes(raw.av) ? raw.av : "";
    s.lv = raw.lv === "older" ? "older" : "early";   // which shelf: early readers (learning to read) or older readers (about grades 5 and up)
    s.goal = C.GOALS.includes(raw.goal) ? raw.goal : 20;
    s.size = int(raw.size, 0, 2, 1);
    s.say = raw.say === true;
    s.bk = C.parseDay(raw.bk) ? raw.bk : "";
    const days = raw.days && typeof raw.days === "object" ? raw.days : {};
    for (const k of Object.keys(days)) {
      if (!C.parseDay(k)) continue;
      const d = days[k] || {}, out = { sec: 0, done: d.done ? 1 : 0, books: {}, extra: [], parts: {} };
      if (C.GOALS.includes(d.g)) out.g = d.g;   // the goal in force when this night was first logged (older saves have none)
      if (d.parts && typeof d.parts === "object") Object.keys(d.parts).slice(0, 12).forEach(dev => { const p = cleanPart(d.parts[dev]); if (p) out.parts[clean(dev, 12) || "x"] = p; });
      else { const p = cleanPart(d); if (p) out.parts.old = p; }   // a save from before phones were tracked separately: it all belongs to "old"
      C.derive(out); s.days[k] = out;
    }
    return s;
  };

  /* Making or adding to a day notes the goal it is being read against (g), once, so changing the goal later can't undo it. */
  C.day = (s, k, make) => { if (!s.days[k] && make) s.days[k] = { sec: 0, done: 0, books: {}, extra: [], parts: {} }; const d = s.days[k]; if (d && make && !d.g) d.g = s.goal; return d; };
  C.daySec = (s, k) => (s.days[k] ? s.days[k].sec : 0);
  C.goalSec = s => s.goal * 60;
  /* The goal one night is judged by: the goal noted when it was logged, or the goal now if that is lower. So raising the goal
     never takes a finished night (or a streak) away, and lowering it still helps. A night saved before goals were noted (no g)
     is judged by the goal now, exactly as it always was. */
  C.dayGoalSec = (s, k) => { const d = s.days[k], g = d && C.GOALS.includes(d.g) ? d.g : 0; return (g ? Math.min(g, s.goal) : s.goal) * 60; };
  C.isDone = (s, k) => C.daySec(s, k) >= C.dayGoalSec(s, k);
  /* Change the goal. Every night logged so far keeps the goal it was read against (the old one, unless it already has one). */
  C.setGoal = (s, goal) => {
    if (!C.GOALS.includes(goal) || goal === s.goal) return false;
    for (const k of Object.keys(s.days)) { const d = s.days[k]; if (!d.g && d.sec > 0) d.g = s.goal; }
    s.goal = goal; return true;
  };

  /* Time spent in a story. Whole seconds only; the day total and the story total move together. */
  C.addSeconds = (s, k, id, sec) => {
    sec = Math.floor(sec); if (!(sec > 0)) return 0;
    const d = C.day(s, k, true);
    sec = Math.min(sec, 86400 - d.sec); if (sec <= 0) return 0;
    const p = myPart(d); p.sec += sec; (p.books[id] || (p.books[id] = { sec: 0, fin: 0 })).sec += sec;
    C.derive(d);
    return sec;
  };
  C.finish = (s, k, id) => { const d = C.day(s, k, true); (myPart(d).books[id] || (myPart(d).books[id] = { sec: 0, fin: 0 })).fin = 1; C.derive(d); };
  C.addManual = (s, k, title, min) => {
    min = Math.round(Number(min)); if (!(min >= 1) || !C.parseDay(k)) return false; min = Math.min(min, 240);
    const d = C.day(s, k, true); if (d.sec + min * 60 > 86400) return false;
    const p = myPart(d); p.sec += min * 60; p.extra.push({ title: clean(title, 60) || "A book from home", sec: min * 60 }); C.derive(d);
    return true;
  };
  /* A second chance: if last night ended short of the goal (some reading, but not enough), and it is still morning, return
     { day, sec, left } so the app can offer to finish it. Otherwise null. */
  C.makeup = (s, today, hour) => {
    if (!(hour >= 0 && hour < 12)) return null;
    const day = C.addDays(today, -1), sec = C.daySec(s, day), goal = C.dayGoalSec(s, day);
    if (sec <= 0 || sec >= goal) return null;
    return { day, sec, left: goal - sec, goal: goal / 60 };
  };
  C.finishedIds = s => { const out = {}; for (const k of Object.keys(s.days)) for (const id of Object.keys(s.days[k].books)) if (s.days[k].books[id].fin) out[id] = (out[id] || 0) + 1; return out; };

  /* Nights in a row that reached the goal. Today not being done yet doesn't break the streak. */
  C.streak = (s, today) => {
    let k = C.isDone(s, today) ? today : C.addDays(today, -1), n = 0;
    while (C.isDone(s, k)) { n++; k = C.addDays(k, -1); }
    return n;
  };

  /* Longest run of nights that reached the goal, optionally ignoring one day (used to ask "is today a new record?"). */
  C.bestStreak = (s, skip) => {
    const ks = Object.keys(s.days).filter(k => k !== skip && C.isDone(s, k)).sort(); let best = 0, run = 0, prev = null;
    for (const k of ks) { run = prev && C.addDays(prev, 1) === k ? run + 1 : 1; if (run > best) best = run; prev = k; }
    return best;
  };
  /* The most seconds read in one day, optionally ignoring one day. */
  C.bestDay = (s, skip) => Object.keys(s.days).reduce((m, k) => (k === skip ? m : Math.max(m, s.days[k].sec)), 0);
  C.MILESTONES = [3, 5, 7, 10, 14, 21, 30, 50, 75, 100, 150, 200, 365];
  /* What to cheer for when today's goal has just been reached: the streak, a milestone on it, a new longest streak. */
  C.cheers = (s, today) => {
    const streak = C.streak(s, today), prev = C.bestStreak(s, today);
    return { streak, milestone: C.MILESTONES.indexOf(streak) >= 0 ? streak : 0, record: streak >= 2 && streak > prev };
  };

  /* Month grid for the log: Sunday first, null for blanks. month is 0 to 11. */
  C.monthGrid = (y, m) => {
    const first = new Date(y, m, 1, 12).getDay(), n = new Date(y, m + 1, 0).getDate(), cells = [];
    for (let i = 0; i < first; i++) cells.push(null);
    for (let d = 1; d <= n; d++) cells.push(y + "-" + pad(m + 1) + "-" + pad(d));
    while (cells.length % 7) cells.push(null);
    return cells;
  };
  C.monthStats = (s, y, m) => {
    let nights = 0, sec = 0;
    for (const k of Object.keys(s.days)) { const d = C.parseDay(k); if (d.getFullYear() === y && d.getMonth() === m) { sec += s.days[k].sec; if (C.isDone(s, k)) nights++; } }
    return { nights, sec };
  };

  C.total = s => Object.keys(s.days).reduce((a, k) => a + s.days[k].sec, 0);

  /* Combine two saves without ever losing time: for each day keep the bigger total, every story's bigger time and any
     finished mark. Used to restore a backup and to recover from the second copy of the log. */
  C.merge = (a, b) => {
    const out = C.sanitize(a), o = C.sanitize(b);
    if (!Object.keys(out.days).length && Object.keys(o.days).length) { out.goal = o.goal; out.size = o.size; out.say = o.say; out.lv = o.lv; } // a fresh phone takes the saved settings
    if (!out.name && o.name) out.name = o.name;
    if (!out.av && o.av) out.av = o.av;
    if (!out.bk || (o.bk && o.bk > out.bk)) out.bk = o.bk;
    for (const k of Object.keys(o.days)) {
      const x = out.days[k], y = o.days[k];
      if (!x) { out.days[k] = y; continue; }
      x.done = x.done || y.done;
      if (y.g && (!x.g || y.g < x.g)) x.g = y.g;   // two phones noted different goals for the night: the easier one, so a night is never lost
      for (const dev of Object.keys(y.parts)) {
        const px = x.parts[dev], py = y.parts[dev]; if (!px) { x.parts[dev] = py; continue; }
        px.sec = Math.max(px.sec, py.sec);
        if (py.cut) { px.cut = px.cut || {}; Object.keys(py.cut).forEach(id => { px.cut[id] = Math.max(px.cut[id] || 0, py.cut[id]); }); }
        if (py.xc) { px.xc = Object.assign({}, px.xc, py.xc); }
        for (const id of Object.keys(py.books)) { const t = px.books[id]; if (!t) px.books[id] = py.books[id]; else { t.sec = Math.max(t.sec, py.books[id].sec); t.fin = t.fin || py.books[id].fin; } }
        const sum = e => e.reduce((n, v) => n + v.sec, 0); if (sum(py.extra) > sum(px.extra)) px.extra = py.extra;
      }
      C.derive(x);
    }
    return out;
  };
  C.daysSince = (from, to) => Math.round((C.parseDay(to) - C.parseDay(from)) / 864e5);

  /* ---------- readers: one phone can hold several children, each with their own log and settings ---------- */
  const ID = /^[a-z0-9]{1,12}$/;
  C.newId = () => "p" + Math.random().toString(36).slice(2, 9);
  C.emptyRoot = () => ({ v: 2, active: "main", order: ["main"], gone: {}, profiles: { main: C.empty() } });
  C.blank = p => !p.name && !Object.keys(p.days).length;
  /* Anything saved before readers existed is one log; it becomes the reader called "main" (the same id on every phone, so a
     shared log from two phones lands on the same reader). */
  C.sanitizeRoot = raw => {
    const r = { v: 2, active: "main", order: [], gone: {}, profiles: {} };
    if (raw && typeof raw === "object" && raw.profiles && typeof raw.profiles === "object") {
      if (raw.gone && typeof raw.gone === "object") Object.keys(raw.gone).filter(i => ID.test(i)).slice(0, 50).forEach(i => (r.gone[i] = 1));
      Object.keys(raw.profiles).filter(i => ID.test(i) && !r.gone[i]).slice(0, 12).forEach(i => (r.profiles[i] = C.sanitize(raw.profiles[i])));
      (Array.isArray(raw.order) ? raw.order : []).forEach(i => { if (r.profiles[i] && !r.order.includes(i)) r.order.push(i); });
      Object.keys(r.profiles).forEach(i => { if (!r.order.includes(i)) r.order.push(i); });
      r.active = r.profiles[raw.active] ? raw.active : r.order[0];
    } else if (raw && typeof raw === "object") { r.profiles.main = C.sanitize(raw); r.order = ["main"]; }
    if (!r.order.length) { const e = C.emptyRoot(); e.gone = r.gone; return e; }
    return r;
  };
  C.serializeRoot = r => { const o = { v: 2, active: r.active, order: r.order.slice(), gone: Object.assign({}, r.gone), profiles: {} }; r.order.forEach(i => (o.profiles[i] = C.serialize(r.profiles[i]))); return o; };
  C.totalAll = r => r.order.reduce((n, i) => n + C.total(r.profiles[i]), 0);
  /* Same rule as one log: only ever adds. A reader removed on either phone stays removed. */
  C.mergeRoot = (a, b) => {
    const A = C.sanitizeRoot(a), B = C.sanitizeRoot(b), out = { v: 2, active: A.active, order: [], gone: Object.assign({}, B.gone, A.gone), profiles: {} };
    A.order.concat(B.order).forEach(i => {
      if (out.gone[i] || out.profiles[i]) return;
      out.profiles[i] = A.profiles[i] && B.profiles[i] ? C.merge(A.profiles[i], B.profiles[i]) : A.profiles[i] || B.profiles[i]; out.order.push(i);
    });
    const real = out.order.filter(i => !C.blank(out.profiles[i]));
    if (real.length) out.order.filter(i => C.blank(out.profiles[i])).forEach(i => { delete out.profiles[i]; out.order.splice(out.order.indexOf(i), 1); });   // an untouched starter reader is dropped once real ones arrive
    if (!out.order.length) return C.emptyRoot();
    if (!out.profiles[out.active]) out.active = out.order[0];
    return out;
  };
  /* ---------- the watch: reading timed on a Wear OS watch comes in through ../watchlink.js ---------- */
  C.WATCH_TITLE = "Read on the watch";   // how a watch session shows in the log (a "book from home" entry with this title)
  /* One reading session from the watch's log, checked (it is untrusted): { d, min }, or null when anything is odd.
     The day must be a real day no more than one day after today (the watch's clock may be a little ahead); minutes 1 to 180. */
  C.watchEntry = (e, today) => {
    if (!e || typeof e !== "object" || e.a !== "r20" || typeof e.d !== "string" || !C.parseDay(e.d)) return null;
    if (!Number.isInteger(e.min) || e.min < 1 || e.min > 180) return null;
    if (!C.parseDay(today) || C.daysSince(today, e.d) > 1) return null;
    return { d: e.d, min: e.min };
  };
  /* What the watch shows for one reader: first name, nightly goal, minutes read today and the streak (the app adds v and at). */
  C.watchSummary = (p, today) => ({ name: (p.name || "").split(/\s+/)[0] || "", goal: p.goal, d: today, today: Math.floor(C.daySec(p, today) / 60), streak: C.streak(p, today) });
  C.fmtClock = sec => { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ":" + pad(sec % 60); };
  C.fmtTotal = sec => (sec < 3600 ? Math.round(sec / 60) + " min" : (Math.round(sec / 360) / 10) + " hr");
  C.fmtMin = sec => (sec > 0 && sec < 60 ? "under 1 min" : Math.round(sec / 60) + " min");

  root.R20Core = C;
  if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : globalThis);
