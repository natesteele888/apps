/* Hits on a watch, live. Off until a watch is added on Setup, and each watch can be switched off or removed there.
   One small line online per watch (live/{watch}), rewritten in place, on the same private storage as shared teams. Only that one watch can read it,
   and only while the phone keeps writing: ten minutes after the phone stops, the storage stops answering by itself.
   A player's own watch is only ever sent that player: nobody else's name, hits or turn is in its line, and nothing about the game, since the runners and the score are other kids.
   The hits from earlier nights sit in a second line (past/{watch}), for that same watch only: a summary this phone writes, so a watch never reads the
   teams' storage. It goes when the watch is switched off or removed, and shuts by itself 30 days after this phone last wrote it.
   Hits are saved on the phone before any of this. No screen here, so it can be tested by itself. */
var WatchFeed = (() => {
  const GAP = 400, BEAT = 30000, KEEP = 10 * 60000, LONG = 3 * 36e5, DOOR = 10 * 60000, REMEMBER = 80, MONTH = 30 * 864e5, LOOK = 60000;
  const wait = ms => new Promise(r => setTimeout(r, ms)), soon = (p, ms = 9000) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error("no signal")), ms); })]).finally(() => clearTimeout(t)); };
  const rand = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => "abcdefghijklmnopqrstuvwxyz234567"[b & 31]).join("");
  /* what the watch shows, typed any way, as the code it stands for */
  const clean = s => { const c = String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/0/g, "o").replace(/1/g, "l"); return /^[a-z2-7]{8}$/.test(c) ? c : ""; };
  const sig = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = Math.imul(h, 33) ^ t.charCodeAt(i); return (h >>> 0).toString(36) + t.length; };
  /* night: { ses, state, up, hits: this session's, newest last }. show(hit): { mph, deg, ft, dir, bat, best }. name(id).
     Gives back the watch's own numbering (which hit is number what, so a deleted one is noticed) and the words to send. */
  function pack(w, night, name, show) {
    const all = w.who == null, mine = all ? night.hits : night.hits.filter(h => h.p === w.who); let { sid, ses, c, ns } = w;
    if (!sid || ses !== night.ses) { sid = rand(10); ses = night.ses; c = 0; ns = []; }
    const had = new Map(ns); let from = mine.length; while (from > 0 && !had.has(mine[from - 1].id) && mine.length - from < 20) from--;
    for (const h of c ? mine.slice(from) : mine.slice(-1)) { had.set(h.id, ++c); }
    ns = [...had].slice(-REMEMBER); const h = mine.at(-1), n = h ? had.get(h.id) : 0;
    return { mem: { sid, ses, c, ns }, body: { for: all ? "all" : name(w.who), sid, state: night.state, wall: night.wall || null, base: night.base || null, game: all && night.game ? (({ id, wait, ...g }) => { const k = id && had.get(id) || 0; return { n: k, wait: k ? wait : 0, ...g }; })(night.game) : null, up: night.up != null && (all || night.up === w.who) ? name(night.up) || null : null, n, hit: h ? { n, t: h.t, who: name(h.p), ...show(h) } : null } };
  }
  /* H: { cloud() gives { fs, stamp, at }, list(), keep(list), night(), name(id), show(hit), live(), saved(who) }. A watch is { id, who, on, open, shut, sid, ses, c, ns } */
  function make(H) {
    const last = new Map(); let timer = 0, busy = false, state = "", sent = 0, hold = 0, looked = 0; const going = new Set();   /* watches being removed right now: nothing more may be written for them, or a late word would open the line again */
    const line = (c, id) => c.fs.collection("live").doc(id), old = (c, id) => c.fs.collection("past").doc(id), get = id => going.has(id) ? undefined : H.list().find(w => w.id === id), set = (id, x) => H.keep(H.list().map(w => w.id === id ? { ...w, ...x } : w));
    const put = (c, w, body) => going.has(w.id) ? Promise.resolve() : soon(line(c, w.id).set({ on: true, until: c.at(Date.now() + KEEP), at: c.stamp(), ...body }));
    const NONE = { for: "", sid: "", state: "off", wall: null, base: null, game: null, up: null, n: 0, hit: null };
    async function blank(w, x) { const c = await H.cloud(); last.delete(w.id); if (going.has(w.id)) return; await soon(line(c, w.id).set({ on: false, until: c.at(0), at: c.stamp(), ...NONE })); set(w.id, { open: 0, ...x }); }
    /* Earlier nights. Never during a session, so it can't get in the way of a live hit. H.saved(who) is null when now isn't the time. */
    async function erase(w) { const c = await H.cloud(); if (going.has(w.id)) return; await soon(old(c, w.id).set({ on: false, until: c.at(0), at: c.stamp(), j: "" })); set(w.id, { pz: "", pt: 0 }); }
    async function earlier() {
      if (Date.now() - looked < LOOK) return; const todo = []; for (const w of H.list()) { const gone = !w.on || w.who != null && !H.name(w.who), j = gone ? "" : H.saved(w.who); if (j == null) return; todo.push([w.id, gone, j]); } looked = Date.now();
      for (const [id, gone, j] of todo) { const w = get(id); if (!w) continue; if (gone) { if (w.pz) await erase(w); continue; } const z = sig(j); if (w.pz === z && Date.now() - w.pt < 864e5) continue; const c = await H.cloud(); if (going.has(id)) continue; await soon(old(c, id).set({ on: true, until: c.at(Date.now() + MONTH), at: c.stamp(), j })); set(id, { pz: z, pt: Date.now() }); }
    }
    /* Packing and handing over happen in one breath, so a newer word can never be overtaken by an older one, and a hit doesn't wait for the last write to finish. */
    async function send() {
      clearTimeout(timer); timer = 0; if (Date.now() < hold) return;
      try {
        const c = await H.cloud(), live = H.live(), night = H.night(), at = night.hits.at(-1)?.t || 0, go = [];
        for (const { id } of H.list()) {
          const w = get(id); if (!w) continue;
          if (!live || !w.on || w.who != null && !H.name(w.who)) { if (w.open && (w.c || Date.now() - (w.made || 0) > 120000)) go.push(blank(w, { shut: 0 })); else if (w.shut) set(id, { shut: 0 }); continue; }   /* a watch just added stays open a little, so it can see that it's in */
          if (w.shut && at <= w.shut) continue;   /* it cleared by itself after three quiet hours: the next hit opens it again */
          if (w.open && Date.now() - Math.max(at, w.open) > LONG) { go.push(blank(w, { shut: Date.now() })); continue; }
          const { mem, body } = pack(w, night, H.name, H.show), text = JSON.stringify(body), was = last.get(id); if (w.open && was && was.text === text && Date.now() - was.at < BEAT - 2000) continue;
          set(id, { ...mem, shut: 0, open: w.open || Date.now() }); const now = { text, at: Date.now() }; last.set(id, now); sent = now.at; go.push(put(c, w, body).catch(e => { if (last.get(id) === now) last.delete(id); throw e; }));
        }
        if (go.length) { await Promise.all(go); state = "ok"; }
        if (!busy) { busy = true; try { await earlier(); } finally { busy = false; } }
      } catch (e) { state = e && e.code === "permission-denied" ? "no" : "wait"; hold = Date.now() + (state === "no" ? 60000 : 3000); }
    }
    /* A hit goes the moment it's saved (now). Only changes of the light are spaced out a little. */
    function changed(now) { if (now) { send(); return; } if (!timer && H.list().some(w => w.on || w.open)) timer = setTimeout(send, Math.max(30, sent + GAP - Date.now())); }

    /* ---- adding a watch: the phone opens the door for 10 minutes, the watch leaves its code, the phone picks it up ---- */
    async function door(open) { const c = await H.cloud(); await soon(c.fs.collection("wopen").doc("now").set({ until: c.at(open ? Date.now() + DOOR : 0) })); }
    async function add(typed, who, tries = 9) {
      const code = clean(typed); if (!code) throw new Error("Type the 8 letters and numbers the watch shows.");
      await door(true); const c = await H.cloud(), ref = c.fs.collection("wcode").doc(code); let got;
      for (let i = 0; ; i++) { got = await soon(ref.get({ source: "server" })); if (got.exists || i >= tries) break; await wait(2000); }   /* the watch tries every few seconds */
      if (!got.exists) throw new Error("The watch hasn't sent that code. Check the letters, and that the watch is online and still showing it.");
      const id = got.data().u, w = { id, who: who ?? null, on: true, open: Date.now(), made: Date.now(), shut: 0 }, first = pack(w, { ses: "new", state: "off", up: null, hits: [] }, H.name, H.show);
      last.delete(id); await put(c, w, first.body); H.keep([...H.list().filter(x => x.id !== id), { ...w, ...first.mem }]); await soon(ref.delete()); await door(false).catch(() => {}); hold = 0; looked = 0; changed(); return id;
    }
    async function remove(id) {
      going.add(id);
      try { const c = await H.cloud(); await soon(Promise.all([old(c, id).delete(), line(c, id).delete()])); last.delete(id); H.keep(H.list().filter(w => w.id !== id)); }
      finally { going.delete(id); }   /* no signal: it's still added, so its words go again */
    }
    async function flick(id, yes) { if (yes) { set(id, { on: true, shut: 0 }); hold = 0; looked = 0; changed(); } else { set(id, { on: false }); const w = get(id); if (w.pz) await erase(w); if (w.open) await blank(w); } }
    return { send, changed, door, add, remove, flick, get state() { return state; } };
  }
  return { make, pack, clean, BEAT, GAP, LONG };
})();
if (typeof module === "object") module.exports = WatchFeed;
