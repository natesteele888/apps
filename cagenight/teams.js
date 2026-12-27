/* Cage Night's shared teams. Two coaches see the same players and every hit either of them records.
   Only a team someone tapped Share on goes online, behind the same sign-in as the app, and only these things about it:
   the team's name, each player's name, age (worked out on the phone, never a birth date) and bat, and their hits.
   The phone's own copy always comes first: hits save there right away, and this catches up whenever there is a signal.
   No screen here: it is handed the app's data and a way to reach the storage, so it can be tested by itself. */
var TeamSync = (() => {
  const sig = v => { let h = 5381; for (const c of JSON.stringify(v)) h = Math.imul(h, 33) ^ c.charCodeAt(0); return (h >>> 0).toString(36); };
  const ms = at => !at ? 0 : at.toMillis ? at.toMillis() : +at, LAP = 120000;
  /* things from the other phone sit in front, so the newest of our own is always last */
  function order(db) {
    const far = new Set(db.sessions.filter(s => s.o).map(s => s.id));
    db.sessions.sort((a, b) => !!b.o - !!a.o || a.start - b.start);
    const k = h => far.has(h.s) ? 0 : 1; db.hits = db.hits.map((h, i) => [h, i]).sort((a, b) => k(a[0]) - k(b[0]) || (k(a[0]) ? a[1] - b[1] : a[0].t - b[0].t)).map(x => x[0]);
  }
  const person = p => ({ name: String(p.name).slice(0, 16), age: p.age || null, bat: p.bat || null });
  const nightOf = s => ({ start: s.start, ball: s.ball, aim: +(s.aim || 0), ft: s.ft || null });
  const packed = (h, side) => ({ t: h.t, m: h.mph, u: h.up == null ? null : h.up, d: side(h) == null ? null : +side(h).toFixed(1), r: h.src === "typed" ? 0 : 1, b: h.bat || null, a: h.age || null, ...(h.n ? { n: h.n } : {}) });
  /* The end of a round goes out beside its hits, as a line with no speed, which anything that only reads hits skips over. It waits a little, so an Undo comes first. */
  const endOf = r => ({ t: r.e, m: 0, n: r.id, e: 1 }), SOON = 12000, FRESH = 20 * 6e4;   /* rang: told once when a round that just ended is safely online, never for an old one */

  /* H: { db(), side(hit), keep(), fs, stamp(), at(ms), day(session) }. db() may be swapped for another object at any time, so it is always asked for. */
  function make(H, calm = new Map()) {   /* calm: when each team last had news, kept between rounds */
    const root = () => H.fs.collection("teams"), team = t => root().doc(t);
    async function put(jobs) { for (let i = 0; i < jobs.length; i += 200) { const b = H.fs.batch(); for (const [ref, data, opt] of jobs.slice(i, i + 200)) opt ? b.set(ref, data, opt) : b.set(ref, data); await b.commit(); } }

    /* ---- out ---- */
    async function push(t) {
      const db = H.db(), jobs = [], done = [], mine = new Set(db.sessions.filter(s => !s.o).map(s => s.id)), T = team(t.id);
      if (t.z !== sig(t.name)) { const z = sig(t.name); jobs.push([T, { name: t.name.slice(0, 24), at: H.stamp(), gone: false }]); done.push(() => t.z = z); }
      const on = new Set(db.players.filter(p => p.team === t.id).map(p => p.id));
      for (const p of db.players) if (on.has(p.id)) { const v = person(p), z = sig([t.id, v]); if (p.z !== z) { jobs.push([T.collection("players").doc(p.id), { ...v, at: H.stamp(), gone: false }]); done.push(() => p.z = z); } }
      const nights = new Map(), night = (s, p) => { const k = s + "~" + p; if (!nights.has(k)) nights.set(k, { s, p, hits: {}, n: 0 }); return nights.get(k); };
      for (const d of db.dead || []) if (d.team === t.id) { night(d.s, d.p).hits[d.h] = null; night(d.s, d.p).n++; done.push(() => H.db().dead = (H.db().dead || []).filter(x => x !== d)); }
      for (const h of db.hits) if (on.has(h.p) && mine.has(h.s)) { const v = packed(h, H.side), z = sig([t.id, h.p, v]); const N = night(h.s, h.p); if (h.z !== z) { N.hits[h.id] = v; N.n++; done.push(() => { h.z = z; h.zt = t.id; }); } }
      for (const r of db.rounds || []) if (on.has(r.p) && r.s && mine.has(r.s)) {
        const has = db.hits.some(h => h.n === r.id && h.p === r.p);
        if (r.z && (!r.e || !has)) { const N = night(r.s, r.p); N.hits["e_" + r.id] = null; N.n++; done.push(() => delete r.z); }
        else if (r.e && has && Date.now() - r.e >= SOON) { const z = sig([t.id, r.p, r.e]); if (r.z !== z) { const N = night(r.s, r.p); N.hits["e_" + r.id] = endOf(r); N.n++; done.push(() => { r.z = z; if (H.rang && Date.now() - r.e < FRESH) H.rang(t.id, r.p); }); } }
      }
      for (const [k, N] of nights) { const s = db.sessions.find(x => x.id === N.s), v = s && nightOf(s), day = s && H.day(s), z = v && sig([t.id, v, day]), was = s && s.z && s.z[N.p]; if (!N.n && was === z) continue; const data = { p: N.p, at: H.stamp(), gone: false, hits: N.hits }; if (v) { data.s = v; data.day = day; } jobs.push([T.collection("nights").doc(k), data, { merge: true }]); if (s) done.push(() => (s.z = s.z || {})[N.p] = z); }
      if (jobs.length) { await put(jobs); for (const f of done) f(); H.keep(); }
      return jobs.length;
    }

    /* ---- in ---- */
    async function pull() {
      const db = H.db(), said = [], heard = []; let changed = false;
      const all = await root().get({ source: "server" });
      for (const d of all.docs) {
        const v = d.data(); let t = (db.teams || []).find(x => x.id === d.id);
        if (v.gone) { if (t && t.on && t.z) {   /* no z: shared again just now, and not sent yet */ leave(t, true); changed = true; said.push(`${t.name} isn't shared any more.`); } continue; }
        if (!t) { t = { id: d.id, name: v.name, on: 1, o: 1, z: sig(v.name) }; db.teams = [...(db.teams || []), t]; changed = true; said.push(`${v.name} is shared with you now.`); }
        else if (!t.on) continue;
        else if (t.name !== v.name && t.z === sig(t.name)) { t.name = v.name; t.z = sig(v.name); changed = true; }
        /* Look back a little past the last thing heard, in case one was still on its way. Once it's been quiet a while, don't: that would read the same lines all night. */
        const m = calm.get(d.id), lap = m && m.got === t.got && Date.now() - m.at > LAP ? 0 : LAP, T = team(d.id), from = H.at(Math.max(0, (t.got || 0) - lap));
        const [ps, ns] = await Promise.all(["players", "nights"].map(c => T.collection(c).where("at", ">", from).get({ source: "server" })));
        heard.push({ t, ps: ps.docs.map(x => [x.id, x.data()]), ns: ns.docs.map(x => [x.id, x.data()]) });
      }
      /* Who left goes first, across every team, so a player moved from one shared team to another isn't missed. Then players, then their hits. */
      for (const { t, ps } of heard) for (const [id, w] of ps) if (w.gone && takePlayer(t, id, w)) changed = true;
      for (const { t, ps } of heard) for (const [id, w] of ps) if (!w.gone && takePlayer(t, id, w)) changed = true;
      for (const { t, ps, ns } of heard) {
        for (const [id, w] of ns) if (db.players.some(p => p.id === id.split("~")[1] && p.team === t.id) && takeNight(id, w)) changed = true;
        const got = Math.max(t.got || 0, ...[...ps, ...ns].map(([, w]) => ms(w.at))); if (got !== t.got) { t.got = got; changed = true; }
        const m = calm.get(t.id); if (!m || m.got !== t.got) calm.set(t.id, { got: t.got, at: Date.now() });
      }
      if (changed) { order(H.db()); H.keep(); }
      return { changed, said };
    }
    function dropFar(pid) {   /* what the other phone recorded for this player goes; what this phone recorded stays */
      const db = H.db(), far = new Set(db.sessions.filter(s => s.o).map(s => s.id)); db.hits = db.hits.filter(h => h.p !== pid || !far.has(h.s));
      const used = new Set(db.hits.map(h => h.s)); db.sessions = db.sessions.filter(s => !s.o || used.has(s.id));
    }
    function off(p) {   /* this player isn't on the shared team any more, as far as this phone goes */
      const db = H.db(); dropFar(p.id); delete p.z; delete p.team;
      for (const h of db.hits) if (h.p === p.id) { delete h.z; delete h.zt; } for (const r of db.rounds || []) if (r.p === p.id) delete r.z; for (const s of db.sessions) if (s.z) delete s.z[p.id];
      if (p.o) { if (db.hits.some(h => h.p === p.id)) delete p.o; else { db.players = db.players.filter(x => x !== p); if (db.up === p.id) db.up = db.players[0]?.id || null; } }
    }
    function takePlayer(t, id, v) {
      const db = H.db(), p = db.players.find(x => x.id === id);
      if (v.gone) { if (!p || p.team !== t.id) return false; off(p); return true; }
      const w = person(v), z = sig([t.id, w]);
      if (!p) { db.players.push({ id, name: w.name, ...(w.age ? { age: w.age } : {}), ...(w.bat ? { bat: w.bat } : {}), team: t.id, o: 1, z }); db.up = db.up || id; return true; }
      if (!p.team) { p.team = t.id; p.o = 1; delete p.z; }   /* shared again: the same player, back on the team */
      if (p.team !== t.id || p.z === z) return false;
      if (p.z && p.z !== sig([t.id, person(p)])) return false;   /* changed here since: ours goes out next and wins */
      p.name = w.name; if (!p.born) w.age ? p.age = w.age : delete p.age; w.bat ? p.bat = w.bat : delete p.bat; p.z = sig([t.id, person(p)]); return true;
    }
    function takeNight(id, v) {
      const db = H.db(), [sid, pid] = id.split("~"), s = db.sessions.find(x => x.id === sid);
      if (s && !s.o) return false;   /* our own night: this phone's copy is the real one */
      const there = db.hits.filter(h => h.s === sid && h.p === pid), hits = v.gone ? {} : v.hits || {}, new_ = Object.entries(hits).filter(([, h]) => h && h.m > 0 && !db.hits.some(x => x.id === h.id)).map(([hid, h]) => ({ id: hid, p: pid, s: sid, t: h.t, mph: h.m, up: h.u, side: h.d, src: h.r ? "far" : "typed", ...(h.b ? { bat: h.b } : {}), ...(h.a ? { age: h.a } : {}), ...(h.n ? { n: h.n } : {}) })).sort((a, b) => a.t - b.t);
      if (!db.players.some(p => p.id === pid) && new_.length) return false;
      if (sig(there.map(h => ({ ...h }))) === sig(new_) && (!new_.length || s && sig(nightOf(s)) === sig(nightOf(v.s)))) return false;
      db.hits = db.hits.filter(h => h.s !== sid || h.p !== pid).concat(new_);
      if (new_.length) { if (s) Object.assign(s, nightOf(v.s)); else db.sessions.push({ id: sid, ...nightOf(v.s), closed: true, o: 1 }); }
      else if (s && !db.hits.some(h => h.s === sid)) db.sessions = db.sessions.filter(x => x !== s);
      return true;
    }
    /* This phone's side of a team that stopped being shared. */
    function leave(t, theirs) {
      const db = H.db(); for (const p of db.players.filter(p => p.team === t.id)) { const mine = !p.o; off(p); if (mine && db.players.includes(p)) p.team = t.id; }
      if (t.o) { db.teams = db.teams.filter(x => x !== t); for (const p of db.players) if (p.team === t.id) delete p.team; } else { delete t.on; delete t.got; delete t.z; }
      db.dead = (db.dead || []).filter(d => d.team !== t.id);
    }

    /* ---- taking things back: the words and hits are wiped online, not just hidden ---- */
    async function wipePlayer(tid, pid) {
      const T = team(tid), ns = await T.collection("nights").where("p", "==", pid).get({ source: "server" });
      await put([...ns.docs.map(d => [d.ref, { p: pid, gone: true, hits: {}, at: H.stamp() }]), [T.collection("players").doc(pid), { name: "", age: null, bat: null, gone: true, at: H.stamp() }]]);
    }
    async function wipeTeam(t) {
      const T = team(t.id), [ps, ns] = await Promise.all(["players", "nights"].map(c => T.collection(c).get({ source: "server" })));
      await put([[T, { name: "", gone: true, at: H.stamp() }], ...ps.docs.map(d => [d.ref, { name: "", age: null, bat: null, gone: true, at: H.stamp() }]), ...ns.docs.map(d => [d.ref, { p: d.data().p, gone: true, hits: {}, at: H.stamp() }])]);
      leave(t); H.keep();
    }
    /* One round: hear first, then speak. */
    async function sync() {
      for (const o of [...(H.db().outs || [])]) { await wipePlayer(o.t, o.p); H.db().outs = H.db().outs.filter(x => x !== o); H.keep(); }
      const r = await pull(); let sent = 0; for (const t of [...(H.db().teams || [])]) if (t.on) sent += await push(t); return { ...r, sent };
    }
    return { sync, push, pull, wipePlayer, wipeTeam };
  }
  /* A hit that already went out was deleted or handed to another kid: remember to take it back online too. */
  const dead = (db, h) => { if (h.zt) { (db.dead = db.dead || []).push({ team: h.zt, s: h.s, p: h.p, h: h.id }); delete h.z; delete h.zt; } };
  return { make, order, dead, sig };
})();
if (typeof module === "object") module.exports = TeamSync;
