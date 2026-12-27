/* Hits on a watch, live. Off until a watch is added on Setup, and each watch can be switched off or removed there.
   One small line online per watch (live/{watch}), rewritten in place, on the same private storage as shared teams. Only that one watch can read it,
   and only while the phone keeps writing: ten minutes after the phone stops, the storage stops answering by itself.
   A player's own watch is only ever sent that player: nobody else's name, hits or turn is in its line.
   Hits are saved on the phone before any of this. No screen here, so it can be tested by itself. */
var WatchFeed = (() => {
  const GAP = 1000, BEAT = 30000, KEEP = 10 * 60000, LONG = 3 * 36e5, DOOR = 10 * 60000, REMEMBER = 80;
  const wait = ms => new Promise(r => setTimeout(r, ms)), soon = (p, ms = 9000) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error("no signal")), ms); })]).finally(() => clearTimeout(t)); };
  const rand = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => "abcdefghijklmnopqrstuvwxyz234567"[b & 31]).join("");
  /* what the watch shows, typed any way, as the code it stands for */
  const clean = s => { const c = String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/0/g, "o").replace(/1/g, "l"); return /^[a-z2-7]{8}$/.test(c) ? c : ""; };
  /* night: { ses, state, up, hits: this session's, newest last }. show(hit): { mph, deg, ft, bat, best }. name(id).
     Gives back the watch's own numbering (which hit is number what, so a deleted one is noticed) and the words to send. */
  function pack(w, night, name, show) {
    const all = w.who == null, mine = all ? night.hits : night.hits.filter(h => h.p === w.who); let { sid, ses, c, ns } = w;
    if (!sid || ses !== night.ses) { sid = rand(10); ses = night.ses; c = 0; ns = []; }
    const had = new Map(ns); let from = mine.length; while (from > 0 && !had.has(mine[from - 1].id) && mine.length - from < 20) from--;
    for (const h of c ? mine.slice(from) : mine.slice(-1)) { had.set(h.id, ++c); }
    ns = [...had].slice(-REMEMBER); const h = mine.at(-1), n = h ? had.get(h.id) : 0;
    return { mem: { sid, ses, c, ns }, body: { for: all ? "all" : name(w.who), sid, state: night.state, up: night.up != null && (all || night.up === w.who) ? name(night.up) || null : null, n, hit: h ? { n, t: h.t, who: name(h.p), ...show(h) } : null } };
  }
  /* H: { cloud() gives { fs, stamp, at }, list(), keep(list), night(), name(id), show(hit), live() }. A watch is { id, who, on, open, shut, sid, ses, c, ns } */
  function make(H) {
    const last = new Map(); let timer = 0, busy = false, again = false, state = "", sent = 0, hold = 0;
    const line = (c, id) => c.fs.collection("live").doc(id), get = id => H.list().find(w => w.id === id), set = (id, x) => H.keep(H.list().map(w => w.id === id ? { ...w, ...x } : w));
    async function put(w, body) { const c = await H.cloud(); await soon(line(c, w.id).set({ on: true, until: c.at(Date.now() + KEEP), at: c.stamp(), ...body })); }
    const NONE = { for: "", sid: "", state: "off", up: null, n: 0, hit: null };
    async function blank(w, x) { const c = await H.cloud(); await soon(line(c, w.id).set({ on: false, until: c.at(0), at: c.stamp(), ...NONE })); last.delete(w.id); set(w.id, { open: 0, ...x }); }
    async function send() {
      clearTimeout(timer); timer = 0; if (busy) { again = true; return; } if (Date.now() < hold) return; busy = true; again = false;
      try {
        const live = H.live(), night = H.night(), at = night.hits.at(-1)?.t || 0;
        for (const { id } of H.list()) {
          const w = get(id); if (!w) continue;
          if (!live || !w.on || w.who != null && !H.name(w.who)) { if (w.open && (w.c || Date.now() - (w.made || 0) > 120000)) await blank(w, { shut: 0 }); else if (w.shut) set(id, { shut: 0 }); continue; }   /* a watch just added stays open a little, so it can see that it's in */
          if (w.shut && at <= w.shut) continue;   /* it cleared by itself after three quiet hours: the next hit opens it again */
          if (w.open && Date.now() - Math.max(at, w.open) > LONG) { await blank(w, { shut: Date.now() }); continue; }
          const { mem, body } = pack(w, night, H.name, H.show), text = JSON.stringify(body), was = last.get(id); if (w.open && was && was.text === text && Date.now() - was.at < BEAT - 2000) continue;
          set(id, { ...mem, shut: 0, open: w.open || Date.now() }); await put(w, body); last.set(id, { text, at: Date.now() }); sent = Date.now(); state = "ok";
        }
      } catch (e) { state = e && e.code === "permission-denied" ? "no" : "wait"; hold = Date.now() + (state === "no" ? 60000 : 5000); }
      busy = false; if (again) changed();
    }
    /* Something happened: say so right away, but never more than once a second. */
    function changed() { if (!timer && H.list().some(w => w.on || w.open)) timer = setTimeout(send, Math.max(120, sent + GAP - Date.now())); }

    /* ---- adding a watch: the phone opens the door for 10 minutes, the watch leaves its code, the phone picks it up ---- */
    async function door(open) { const c = await H.cloud(); await soon(c.fs.collection("wopen").doc("now").set({ until: c.at(open ? Date.now() + DOOR : 0) })); }
    async function add(typed, who, tries = 9) {
      const code = clean(typed); if (!code) throw new Error("Type the 8 letters and numbers the watch shows.");
      await door(true); const c = await H.cloud(), ref = c.fs.collection("wcode").doc(code); let got;
      for (let i = 0; ; i++) { got = await soon(ref.get({ source: "server" })); if (got.exists || i >= tries) break; await wait(2000); }   /* the watch tries every few seconds */
      if (!got.exists) throw new Error("The watch hasn't sent that code. Check the letters, and that the watch is online and still showing it.");
      const id = got.data().u, w = { id, who: who ?? null, on: true, open: Date.now(), made: Date.now(), shut: 0 }, first = pack(w, { ses: "new", state: "off", up: null, hits: [] }, H.name, H.show);
      last.delete(id); await put(w, first.body); H.keep([...H.list().filter(x => x.id !== id), { ...w, ...first.mem }]); await soon(ref.delete()); await door(false).catch(() => {}); hold = 0; changed(); return id;
    }
    async function remove(id) { const c = await H.cloud(); await soon(line(c, id).delete()); last.delete(id); H.keep(H.list().filter(w => w.id !== id)); }
    async function flick(id, yes) { if (yes) { set(id, { on: true, shut: 0 }); hold = 0; changed(); } else { set(id, { on: false }); const w = get(id); if (w.open) await blank(w); } }
    return { send, changed, door, add, remove, flick, get state() { return state; } };
  }
  return { make, pack, clean, BEAT, GAP, LONG };
})();
if (typeof module === "object") module.exports = WatchFeed;
