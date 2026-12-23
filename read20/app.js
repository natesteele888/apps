/* Read 20: the screens. Shelf, reader (with the nightly timer), log, settings.
   Everything is saved on this phone only (localStorage). Nothing is sent anywhere. */
(function () {
  "use strict";
  const C = window.R20Core, B = window.R20Books;
  const CL = window.R20Cloud, WD = window.R20Words, AU = window.R20Audio, I = window.R20Icons;
  // Anonymous "someone really used it" counts for the owner's numbers page: a phone code and the week, nothing else (see install.js).
  function count(kind) { try { if (window.nateCount) window.nateCount(kind); } catch (e) {} }
  const BUILD = "2026-12-23";   // change on each release; shown in Settings so a phone that is behind is easy to spot
  const teen = () => S.lv === "older";   // older readers get the darker look with line icons
  const icon = (name, fallback, size) => (teen() ? I(name, size) : fallback);
  /* A computer (a mouse and a big screen, like a kids' laptop) or a phone or tablet. It only changes the words ("this computer"),
     the desktop layout itself comes from the screen width in read20.css. */
  const PC = (() => { try { return matchMedia("(pointer: fine)").matches && Math.min(screen.width, screen.height) >= 600; } catch (e) { return false; } })();
  const PH = PC ? "computer" : "phone";
  const KEY = "read20.v1";
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const today = () => window.__today || C.dayKey();
  /* Which day reading counts for: today, or last night while finishing it in the morning (ui.makeup). */
  const dayKey = () => ui.makeup || today();
  const nowHour = () => new Date().getHours();
  const byId = {}; B.books.forEach(b => (byId[b.id] = b));

  let stale = false;   // the log changed (from the cloud) while a pop-up covered the screen
  let R = C.emptyRoot(), S = R.profiles[R.active];   // R: every reader on this phone; S: the reader whose log is open
  const act = () => { S = R.profiles[R.active]; };
  /* Saving: the log is written to localStorage on every tick (instant, survives a closed app) and mirrored into
     IndexedDB every few seconds as a second copy. If either one is lost, the other brings the time back. */
  const store = { fail: false, idbAt: 0, ready: false }; // ready: the second copy has been read, so it is safe to write to it
  /* The watch link (../watchlink.js): a Wear OS watch can time one reader's reading. Nothing is sent unless a watch is linked. */
  const WL = window.WatchLink, WKEY = "read20.watchReader";
  const watch = { soon: 0, busy: false, again: false, last: "", msg: "", party: "" };   // party: "<reader>|<day>" whose goal the watch just reached while a pop-up was open   // last: the summary written this session (so an unchanged one is not sent again)
  function idb(mode, fn) {
    return new Promise((res, rej) => {
      try {
        const rq = indexedDB.open("read20", 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore("s");
        rq.onerror = () => rej(rq.error);
        rq.onsuccess = () => { const db = rq.result, tx = db.transaction("s", mode), r = fn(tx.objectStore("s")); tx.oncomplete = () => { db.close(); res(r && r.result); }; tx.onerror = tx.onabort = () => { db.close(); rej(tx.error); }; };
      } catch (e) { rej(e); }
    });
  }
  function load() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); R = C.sanitizeRoot(JSON.parse(raw)); }
    catch (e) { R = C.emptyRoot(); try { if (raw) localStorage.setItem(KEY + ".damaged", raw); } catch (e2) {} } // keep a damaged save instead of writing over it
    act();
  }
  function save(force) {
    try { localStorage.setItem(KEY, JSON.stringify(C.serializeRoot(R))); store.fail = false; } catch (e) { store.fail = true; }
    const now = Date.now();
    if (store.ready && (force || now - store.idbAt > 5000)) { store.idbAt = now; const copy = JSON.stringify(C.serializeRoot(R)); idb("readwrite", st => st.put(copy, "log")).catch(() => {}); }
    paintWarn(); if (CL) CL.schedule(); watchSoon();
  }
  async function recover() {
    try {
      const raw = await idb("readonly", st => st.get("log")); if (!raw) return;
      const merged = C.mergeRoot(R, JSON.parse(raw));
      if (C.totalAll(merged) > C.totalAll(R) || merged.order.length > R.order.length) { R = merged; act(); try { localStorage.setItem(KEY, JSON.stringify(C.serializeRoot(R))); } catch (e) {} if (ui.book) paintTimer(); else route(); }
    } catch (e) {}
  }
  /* The saved copy in the cloud has been merged in: keep whichever has more, never the other way round. */
  function adopt(merged) {
    const m = C.mergeRoot(R, merged); if (JSON.stringify(C.serializeRoot(m)) === JSON.stringify(C.serializeRoot(R))) return;
    R = m; act(); try { localStorage.setItem(KEY, JSON.stringify(C.serializeRoot(R))); } catch (e) {}
    store.idbAt = 0; if (ui.book) paintTimer(); else if (!document.querySelector(".overlay")) route(); else stale = true;   // a pop-up is open: redraw the screen under it when it closes
  }
  /* A child's own phone, linked to one reader: it shows only that reader and none of the parent screens. */
  const kid = () => { const k = CL.kid(); return !!(k && R.profiles[k.id]); };
  /* A brand new install: one empty reader, nothing read, not linked or shared. It shows "Joining a family? Enter code" first. */
  const freshPhone = () => !kid() && R.order.length === 1 && C.totalAll(R) === 0 && !CL.shareKey() && !Object.keys(CL.readerKeys()).length;
  const bkDate = () => R.order.reduce((m, i) => (R.profiles[i].bk > m ? R.profiles[i].bk : m), "");
  const markBackup = () => R.order.forEach(i => (R.profiles[i].bk = today()));
  const who = p => p.name || "Reader";
  const avOf = id => R.profiles[id].av || C.AVATARS[R.order.indexOf(id) % C.AVATARS.length];
  /* One reader's shared record has been merged in (a linked phone read, or a parent's phone got new reading from a child's phone). */
  function adoptReader(id, profile) {
    if (!R.profiles[id]) return;
    const m = C.merge(R.profiles[id], profile); if (JSON.stringify(C.serialize(m)) === JSON.stringify(C.serialize(R.profiles[id]))) return;
    R.profiles[id] = m; act(); try { localStorage.setItem(KEY, JSON.stringify(C.serializeRoot(R))); } catch (e) {}
    store.idbAt = 0; if (ui.book) paintTimer(); else if (!document.querySelector(".overlay")) route(); else stale = true;
  }
  /* This phone becomes a single-reader phone. Everything already read on it is added to that reader first, and a safety copy of the
     old save is kept, so nothing is lost. */
  function kidJoin(id, remote) {
    try { localStorage.setItem(KEY + ".beforelink", localStorage.getItem(KEY) || ""); } catch (e) {}
    let target = C.sanitize(remote);
    R.order.forEach(pid => { const p = R.profiles[pid]; if (p && !C.blank(p)) target = C.merge(target, p); });
    R = { v: 2, active: id, order: [id], gone: {}, profiles: { [id]: target } }; act();
    ui.levelSet = false; ui.month = null; ui.sel = null; save(true);
    if (!document.querySelector(".overlay")) route(); else stale = true;
  }
  function cloudLine() {
    const st = CL.status;
    if (st === "ok") return "☁️ Backed up as " + esc(CL.email) + (CL.at ? " · " + new Date(CL.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "");
    if (st === "signedin" || st === "loading") return "☁️ Checking the cloud…";
    if (st === "offline") return CL.email ? "☁️ Signed in, but no connection right now. It will back up when there is signal." : "☁️ No connection right now. Try again when there is signal.";
    if (st === "denied") return "⚠️ The cloud backup is not allowed for this account yet. Ask Dad to publish the Read 20 rules.";
    return "";
  }
  function cloudChanged() { if (!ui.book && !document.querySelector(".overlay")) { const h = $("#cloudbadge"); if (h) h.hidden = CL.status !== "ok"; } }
  function warnHtml() { return '<div class="warn" id="warn" role="alert"' + (store.fail ? "" : " hidden") + '>⚠️ This ' + PH + ' is not letting the app save. Open Read 20 from its ' + (PC ? 'app icon' : 'home-screen icon') + ' (not a private tab), or tap ⚙️ and save a backup.</div>'; }
  function paintWarn() { const w = $("#warn"); if (w) w.hidden = !store.fail; }

  const ui = { level: 1, month: null, sel: null, book: null, page: 0, paused: false, idle: false, acc: 0, last: 0, lastAct: 0, timer: 0, finishedNow: false, hl: -1 };

  /* ---------- sound, speech ---------- */
  function chime() { AU.chime(); }
  // The press-and-hold syllable pop-up is switched off for now while the pronunciations are being checked. Tapping a word says it.
  // Turn it back on for one phone with: localStorage.setItem("read20.syllables", "1")
  const sylOn = () => { try { return localStorage.getItem("read20.syllables") === "1"; } catch (e) { return false; } };
  function say(w) { if (S.say) AU.speak(w, 0.8); }

  /* ---------- routing: #  (shelf), #log, #b/<id> (reading) ---------- */
  /* Screen look (this phone, not each reader): "auto" follows the phone, or force "light" / "dark". Older readers always get their own dark look. */
  const getLook = () => { try { const v = localStorage.getItem("read20.look"); return v === "light" || v === "dark" ? v : "auto"; } catch (e) { return "auto"; } };
  const setLook = v => { try { localStorage.setItem("read20.look", v); } catch (e) {} };
  const phoneDark = () => { try { return !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches); } catch (e) { return false; } };
  const night = () => !teen() && (getLook() === "dark" || (getLook() === "auto" && phoneDark()));
  /* Winter holiday look (this phone, not each reader): snowflakes, presents, holiday colors and a Holiday Stories shelf.
     "auto" turns it on by itself from December 1 to January 6; Settings can force it "on" or "off". It only changes the look and
     which shelf tabs show: the reading log, streaks and stats are never touched. To end it for good, set HOLIDAY_SEASON to false. */
  const HOLIDAY_SEASON = true;
  const getHol = () => { try { const v = localStorage.getItem("read20.holiday"); return v === "on" || v === "off" ? v : "auto"; } catch (e) { return "auto"; } };
  const setHol = v => { try { if (v === "on" || v === "off") localStorage.setItem("read20.holiday", v); else localStorage.removeItem("read20.holiday"); } catch (e) {} };
  const holDates = () => { const md = String(today()).slice(5); return md >= "12-01" || (md >= "01-01" && md <= "01-06"); };
  const holiday = () => HOLIDAY_SEASON && (getHol() === "on" || (getHol() === "auto" && holDates()));
  const holShelf = () => holiday() && !teen();   // the holiday stories are first-grade stories, so only early readers get the tab
  /* Falling snow behind the shelf and the log (never over a story page). It never takes taps, and stays still for "reduce motion". */
  function paintSnow() {
    let el = document.getElementById("snow"); const want = holiday() && !ui.book;
    if (!want) { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement("div"); el.id = "snow"; el.setAttribute("aria-hidden", "true");
    let h = ""; for (let i = 0; i < 26; i++) { const x = (i * 37 + 11) % 100, d = 7 + (i * 13) % 9, dl = -((i * 7) % 14), sz = 0.7 + ((i * 5) % 7) / 10; h += `<i style="left:${x}%;--d:${d}s;--dl:${dl}s;--sz:${sz.toFixed(1)}rem">${i % 5 === 0 ? "❅" : "❄"}</i>`; }
    el.innerHTML = h; document.body.insertBefore(el, document.body.firstChild);
  }
  function applyTheme() {
    const t = teen(), n = night(), root = document.documentElement; root.classList.toggle("teen", t); root.classList.toggle("night", n); root.classList.toggle("holiday", holiday());
    const set = (nm, v) => { const m = document.querySelector('meta[name="' + nm + '"]'); if (m) m.setAttribute("content", v); };
    set("theme-color", t ? "#0b1020" : n ? "#1a1626" : holiday() ? "#f4f9ff" : "#fff6e3"); set("color-scheme", t || n ? "dark" : "light");
  }
  try { if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (getLook() === "auto") applyTheme(); }); } catch (e) {}
  function route() {
    const h = location.hash.replace(/^#/, "");
    stopTimer(); applyTheme(); if (ui.reading) { ui.reading = false; AU.stop(); }
    if (h.startsWith("b/") && byId[h.slice(2)]) {
      let fresh = false; if (!ui.book || ui.book.id !== h.slice(2)) { ui.book = byId[h.slice(2)]; ui.page = 0; ui.finishedNow = false; fresh = true; }
      ui.paused = false; ui.hl = -1; renderReader(); startTimer(); if (storyOn() && fresh) readAloud();
    } else if (h === "log") { ui.book = null; renderLog(); }
    else if (h.startsWith("reader=")) { const key = CL.parseReaderKey(h); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} ui.book = null; renderShelf(); if (key && !kid()) openJoinReader(key); }
    else if (h.startsWith("join=")) { const key = CL.parseKey(h); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} ui.book = null; renderShelf(); if (key) openJoin(key); }
    else { ui.book = null; renderShelf(); setTimeout(maybeMakeupPrompt, 350); }
    paintSnow();
  }
  const go = h => { if (location.hash.replace(/^#/, "") === h) route(); else location.hash = h; };

  /* ---------- timer ---------- */
  function startTimer() {
    ui.last = Date.now(); ui.lastAct = ui.last; ui.acc = 0; ui.idle = false;
    clearInterval(ui.timer); ui.timer = setInterval(tick, 1000); paintTimer();
  }
  function stopTimer() { clearInterval(ui.timer); ui.timer = 0; }
  function running() { return ui.book && !ui.paused && !ui.idle && !document.hidden; }
  function tick() {
    const now = Date.now(), dt = (now - ui.last) / 1000; ui.last = now;
    if (!ui.book) return;
    if (!ui.paused && !ui.idle && now - ui.lastAct > 120000) { ui.idle = true; paintTimer(); return; }
    if (!running()) return;
    const k = dayKey(), before = C.daySec(S, k);
    ui.acc += Math.min(dt, 3);
    const whole = Math.floor(ui.acc); ui.acc -= whole;
    if (whole > 0) { C.addSeconds(S, k, ui.book.id, whole); save(); count("reads"); }
    paintTimer();
    const d = C.day(S, k);
    if (before < C.goalSec(S) && C.daySec(S, k) >= C.goalSec(S) && d && !d.done) { d.done = 1; save(); count("goals"); celebrate(); }
    else if (d && d.done) { const m = R.active + "|" + k + "|" + Math.floor(C.daySec(S, k) / 60); if (ui.pbm !== m) { ui.pbm = m; checkBestDay(k); } }
  }
  function paintTimer() {
    const el = $("#tm"); if (!el) return;
    const sec = C.daySec(S, dayKey()), goal = C.goalSec(S);
    $("#tmnum").textContent = C.fmtClock(sec);
    $("#tmgoal").textContent = sec >= goal ? (teen() ? "goal reached" : "goal reached! ⭐") : "of " + C.fmtClock(goal) + (ui.makeup ? " · last night" : "");
    $("#tmbar").style.width = Math.min(100, sec / goal * 100) + "%";
    const st = ui.paused ? "paused" : ui.idle ? "idle" : "";
    el.className = "tm " + st;
    $("#pause").innerHTML = teen() ? I(ui.paused ? "play" : "pause") : ui.paused ? "▶" : "⏸";
    $("#pause").setAttribute("aria-label", ui.paused ? "Start the timer again" : "Pause the timer");
    $("#idlebox").hidden = !ui.idle;
  }
  function touch() { ui.lastAct = Date.now(); if (ui.idle) { ui.idle = false; ui.last = Date.now(); paintTimer(); } }
  document.addEventListener("visibilitychange", () => { ui.last = Date.now(); if (!document.hidden) ui.lastAct = Date.now(); });

  /* Confetti: a canvas of paper bits that falls for a few seconds. "big" is for milestones and records. Skipped when the phone asks for less motion. */
  function confetti(big) {
    try { if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
    const old = document.getElementById("confetti"); if (old) old.remove();
    const cv = document.createElement("canvas"); cv.id = "confetti"; cv.setAttribute("aria-hidden", "true");
    const w = (cv.width = innerWidth), h = (cv.height = innerHeight), cx = cv.getContext("2d"); if (!cx) return;
    document.body.appendChild(cv);
    const cols = ["#6c4ff0", "#ffbe3b", "#2fbf71", "#d6455d", "#ffe14d", "#3de0ff", "#ff8a3d"], n = big ? 190 : 90, ps = [];
    for (let i = 0; i < n; i++) ps.push({ x: Math.random() * w, y: -20 - Math.random() * h * 0.5, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: cols[i % cols.length] });
    const t0 = Date.now(), life = big ? 4200 : 3000;
    (function frame() {
      const age = Date.now() - t0; cx.clearRect(0, 0, w, h);
      if (age > life || !cv.isConnected) { cv.remove(); return; }
      const fade = age > life - 800 ? Math.max(0, (life - age) / 800) : 1;
      ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.r += p.vr; cx.save(); cx.globalAlpha = fade; cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.6); cx.restore(); });
      requestAnimationFrame(frame);
    })();
  }
  /* A short note across the top that fades by itself (used while reading, so it never blocks the page). */
  function banner(text) {
    const b = document.createElement("div"); b.className = "pbtoast"; b.setAttribute("role", "status"); b.innerHTML = text; document.body.appendChild(b);
    setTimeout(() => b.remove(), 5000);
  }
  const mm = sec => Math.max(1, Math.round(sec / 60));
  /* Reached tonight's goal: always the party card; plus a bigger cheer for a milestone streak or a new longest streak. */
  function celebrate() {
    chime();
    const mk = !!ui.makeup, ch = C.cheers(S, dayKey()), who = S.name ? esc(S.name) + ", you" : "You", lines = [];
    const fl = teen() ? I("flame", 20) : "🔥", tr = teen() ? I("star", 20) : "🏆";
    if (ch.milestone) lines.push(`${fl} <b>${ch.milestone} nights in a row!</b>`);
    if (ch.record && !ch.milestone) lines.push(`${tr} <b>New longest streak: ${ch.streak} nights!</b>`);
    else if (ch.record && ch.milestone) lines.push(`${tr} New longest streak!`);
    const o = document.createElement("div"); o.className = "overlay"; o.id = "party";
    o.innerHTML = `<div class="card party" role="dialog" aria-label="Twenty minutes done"><div class="big">${teen() ? I("star", 56) : ch.milestone ? "🎊🏆🎊" : holiday() ? "🎁🎄🎁" : "🎉⭐🎉"}</div><h2>${mk ? "Last night is finished!" : S.goal + " minutes!"}</h2>${lines.map(l => `<p class="cheer">${l}</p>`).join("")}<p>${mk ? who + " finished last night's reading. Great job!" : who + " did your reading tonight. Great job!"}</p><button class="btn" id="keep">${mk ? "Start today's reading" : "Keep reading"}</button><button class="btn alt" id="stop">${mk ? "I'm done for now" : "I'm done tonight"}</button></div>`;
    document.body.appendChild(o); trackOverlay(o); confetti(!!(ch.milestone || ch.record));
    $("#keep").onclick = () => { if (ui.makeup) { ui.makeup = null; ui.pbm = ""; } closeOverlay(o); touch(); };
    $("#stop").onclick = () => closeOverlay(o, () => { ui.makeup = null; go(""); });
  }
  /* A new personal best for minutes in one night (once per reader per night, after the goal, and only if there is a past night to beat). */
  function checkBestDay(k) {
    let seen = {}; try { seen = JSON.parse(localStorage.getItem("read20.pb") || "{}"); } catch (e) {}
    const key = R.active + "|" + k; if (seen[key]) return;
    const sec = C.daySec(S, k), prev = C.bestDay(S, k);
    if (sec < C.goalSec(S) || prev < C.goalSec(S) || sec <= prev) return;
    seen[key] = 1; const ks = Object.keys(seen).slice(-40), o = {}; ks.forEach(x => (o[x] = 1)); try { localStorage.setItem("read20.pb", JSON.stringify(o)); } catch (e) {}
    banner((teen() ? I("star", 20) : "🏆") + " <b>New personal best!</b> " + mm(sec) + " minutes in one night");
    confetti(true);
  }

  /* ---------- shelf ---------- */
  function nextUp() {
    const fin = C.finishedIds(S);
    if (S.lv === "older") return B.books.find(b => b.shelf === "older" && !fin[b.id]) || B.books.find(b => b.shelf === "older");
    if (holShelf()) { const bk = B.books.find(b => b.holiday && !fin[b.id]); if (bk) return bk; }
    for (const lv of B.LEVELS) { const bk = B.books.find(b => b.level === lv.n && !fin[b.id]); if (bk) return bk; }
    return B.books.find(b => b.shelf !== "older");
  }
  function ring(sec, goal) {
    const r = 54, c = 2 * Math.PI * r, p = Math.min(1, sec / goal);
    return `<svg viewBox="0 0 130 130" class="ring" aria-hidden="true"><circle cx="65" cy="65" r="${r}" class="rbg"/><circle cx="65" cy="65" r="${r}" class="rfg" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 65 65)"/></svg>`;
  }
  /* Second chance in the morning: last night ended short of the goal, so offer to finish it. Reading then counts for last night. */
  function startMakeup() { const m = C.makeup(S, today(), nowHour()); if (!m) return; ui.makeup = m.day; ui.pbm = ""; renderShelf(); }
  const mkSeen = () => { try { return JSON.parse(localStorage.getItem("read20.mkno") || "{}"); } catch (e) { return {}; } };
  function maybeMakeupPrompt() {
    const m = ui.makeup ? null : C.makeup(S, today(), nowHour()); if (!m) return;
    const key = R.active + "|" + m.day, seen = mkSeen(); if (seen[key] || ui.mkAsked === key) return; ui.mkAsked = key;
    const o = sheet(`<div class="wordpop"><h2>${teen() ? "" : "🌅 "}Good morning${S.name ? ", " + esc(S.name) : ""}!</h2>
      <p class="fine left" style="text-align:center">Last night you read ${Math.floor(m.sec / 60)} of ${S.goal} minutes. Want to finish the other ${Math.ceil(m.left / 60)} now?</p>
      <button class="btn" id="mkyes">Yes, finish last night</button><button class="btn alt" id="mkno">Not now</button></div>`);
    $("#mkyes").onclick = () => { closeOverlay(o, startMakeup); };
    $("#mkno").onclick = () => { const s2 = mkSeen(); s2[key] = 1; const ks = Object.keys(s2).slice(-30), out = {}; ks.forEach(x => (out[x] = 1)); try { localStorage.setItem("read20.mkno", JSON.stringify(out)); } catch (e) {} closeOverlay(o); };
  }
  function renderShelf() {
    const k = dayKey(), sec = C.daySec(S, k), goal = C.goalSec(S), done = sec >= goal, streak = C.streak(S, k), offer = ui.makeup ? null : C.makeup(S, today(), nowHour());
    const fin = C.finishedIds(S), nx = nextUp(), left = Math.max(0, Math.ceil((goal - sec) / 60));
    const older = S.lv === "older";
    if (!ui.levelSet) { ui.level = nx.level || 1; ui.topic = nx.topic || "sports"; ui.levelSet = true; }
    if (ui.level === "h" && !holShelf()) ui.level = typeof nx.level === "number" ? nx.level : 1;   // the season ended or the look was switched off
    const lv = ui.level === "h" ? B.HOLIDAY : B.LEVELS.find(l => l.n === ui.level) || B.LEVELS[0], tp = (B.TOPICS || []).find(t => t.id === ui.topic) || (B.TOPICS || [])[0];
    const list = older ? B.books.filter(b => b.shelf === "older" && b.topic === tp.id) : B.books.filter(b => b.level === ui.level);
    const readIn = list.filter(b => fin[b.id]).length;
    $("#view").innerHTML = `
    <header class="top"><h1>${icon("logo", "📖 ")}Read ${S.goal}${holiday() && !teen() ? ' <span class="holhat" aria-hidden="true">🎄</span>' : ""}</h1><span class="cloudbadge" id="cloudbadge" title="Backed up online" ${CL.status === "ok" ? "" : "hidden"}>☁️✓</span>${teen() ? "" : `<button class="icon moon" id="moon" aria-label="${night() ? "Switch to light screen" : "Switch to dark screen (easier on the eyes in bed)"}">${night() ? "☀️" : "🌙"}</button>`}<button class="icon" id="gear" aria-label="Settings">${icon("sliders", "⚙️")}</button></header>
    ${warnHtml()}
    <div class="home"><div class="hside">
    ${freshPhone() ? `<section class="nudge joincard"><b>Joining a family?</b><p>Got a code from a parent? Type it in to open your reader.</p><button class="btn" id="jcodego">Enter code</button></section>` : ""}
    <div class="readers" role="tablist" aria-label="Readers">${R.order.map(id => `<button role="tab" aria-selected="${id === R.active}" class="rd ${id === R.active ? "on" : ""}" data-id="${esc(id)}"><span class="av" aria-hidden="true">${avOf(id)}</span><span class="nm">${esc(who(R.profiles[id]))}</span></button>`).join("")}${kid() ? "" : '<button class="rd add" id="addrd" aria-label="Add a reader"><span class="av" aria-hidden="true">＋</span><span class="nm">Add</span></button>'}</div>
    ${offer ? `<section class="nudge makeup"><b>${teen() ? "" : "🌅 "}Finish last night?</b><p>${S.name ? esc(S.name) + ", you" : "You"} read ${Math.floor(offer.sec / 60)} of ${S.goal} minutes last night. You have until noon to finish the other ${Math.ceil(offer.left / 60)}.</p><button class="btn" id="mkgo">Finish last night's reading</button></section>` : ""}
    ${ui.makeup ? `<p class="nudge makeup"><b>Finishing last night.</b> Your reading now counts for last night.<br><button class="linkbtn" id="mkoff">Never mind, back to tonight</button></p>` : ""}
    <section class="today ${done ? "ok" : ""}">
      <div class="ringbox">${ring(sec, goal)}<div class="rtxt"><b>${Math.floor(sec / 60)}</b><span>min</span></div></div>
      <div class="ttxt">
        <h2>${ui.makeup ? (done ? "Last night is finished!" : "Finish last night") : ""}${ui.makeup ? "" : done ? "Tonight's reading is done!" + (teen() ? "" : holiday() ? " 🎁" : " ⭐") : (S.name ? esc(S.name) + ", " + (sec ? "keep going!" : "ready to read?") : (sec ? "Keep going!" : "Ready to read?"))}</h2>
        <p>${done ? "You can read more if you want." : left + " more minute" + (left === 1 ? "" : "s") + (ui.makeup ? " to finish last night." : " to go tonight.")}</p>
        <p class="streak">${streak ? icon("flame", "🔥", 18) + " " + streak + " night" + (streak === 1 ? "" : "s") + " in a row" : "Start a streak tonight!"}</p>
      </div>
    </section>
    <button class="btn big" id="next"><span class="bk">${older ? I(nx.topic, 34) : esc(nx.cover)}</span><span><small>Read next</small><br>${esc(nx.title)}</span></button>
    </div><div class="hmain">
    ${older ? `<h2 class="sec">The Library</h2>
    <div class="levels" role="tablist" aria-label="Topics">${B.TOPICS.map(t => `<button role="tab" aria-selected="${t.id === tp.id}" class="lv ${t.id === tp.id ? "on" : ""}" data-tp="${t.id}"><span>${I(t.id, 18)}</span>${t.name}</button>`).join("")}</div>
    <p class="lvinfo"><b>${esc(tp.name)}</b> · ${esc(tp.sub)}<br><small>${readIn} of ${list.length} read</small></p>` : `<h2 class="sec">${holShelf() ? "The Holiday Book Shop ❄️" : "The Book Shop"}</h2>
    <div class="levels" role="tablist" aria-label="Levels">${holShelf() ? `<button role="tab" aria-selected="${ui.level === "h"}" class="lv hol ${ui.level === "h" ? "on" : ""}" data-lv="h"><span>${B.HOLIDAY.icon}</span>Holiday</button>` : ""}${B.LEVELS.map(l => `<button role="tab" aria-selected="${l.n === ui.level}" class="lv ${l.n === ui.level ? "on" : ""}" data-lv="${l.n}"><span>${l.icon}</span>Level ${l.n}</button>`).join("")}</div>
    <p class="lvinfo"><b>${esc(lv.name)}</b> · ${esc(lv.sub)}<br><small>${readIn} of ${list.length} read</small></p>`}
    <div class="shelf">${list.map(b => `<button class="cover${older ? " tp-" + b.topic : ""}" data-id="${esc(b.id)}" style="--c:${esc(b.color)}" aria-label="${esc(b.title)}${fin[b.id] ? ", read" : ""}"><span class="ce">${older ? I(b.topic, 46) : esc(b.cover)}</span><span class="ct">${esc(b.title)}</span>${older ? `<span class="pips" aria-label="difficulty ${b.diff} of 3">${"●".repeat(b.diff)}${"○".repeat(3 - b.diff)}</span>` : ""}${fin[b.id] ? `<span class="check" aria-hidden="true">${older ? I("check", 18) : "✓"}</span>` : ""}</button>`).join("")}</div>
    </div><div class="hextra">
    ${!kid() && C.totalAll(R) >= 600 && !CL.enabled() && (!bkDate() || C.daysSince(bkDate(), k) >= 7) ? '<section class="nudge"><b>Keep the reading log safe ☁️</b><p>The log lives on this ' + PH + '. A parent can sign in with Google once to back it up online. Readers never have to sign in.</p><button class="btn alt" id="bknow">Set up the backup</button></section>' : ""}
    <button class="btn alt" id="manual">＋ Log a book from home</button>
    <p class="fine">Stories are free to share: written for this app, or old public-domain rhymes and fables. Everything stays on this ${PH}.</p>
    </div></div>`;
    nav("books");
    $("#gear").onclick = openSettings;
    if ($("#mkgo")) $("#mkgo").onclick = () => { startMakeup(); };
    if ($("#mkoff")) $("#mkoff").onclick = () => { ui.makeup = null; ui.levelSet = false; renderShelf(); };
    if ($("#moon")) $("#moon").onclick = () => { setLook(night() ? "light" : "dark"); route(); };
    document.querySelectorAll(".rd[data-id]").forEach(b => (b.onclick = () => { if (b.dataset.id !== R.active) switchTo(b.dataset.id); }));
    if ($("#addrd")) $("#addrd").onclick = openAddReader;
    $("#next").onclick = () => go("b/" + nx.id);
    $("#manual").onclick = openManual;
    if ($("#bknow")) $("#bknow").onclick = openSafe;
    if ($("#jcodego")) $("#jcodego").onclick = () => openCode("");
    document.querySelectorAll(".lv").forEach(b => (b.onclick = () => { if (b.dataset.tp) ui.topic = b.dataset.tp; else ui.level = b.dataset.lv === "h" ? "h" : +b.dataset.lv; renderShelf(); }));
    const on = document.querySelector(".lv.on"); if (on && on.scrollIntoView) on.scrollIntoView({ inline: "center", block: "nearest" });
    document.querySelectorAll(".cover").forEach(b => (b.onclick = () => go("b/" + b.dataset.id)));
  }

  /* ---------- reader ---------- */
  function renderReader() {
    const bk = ui.book, pg = bk.pages[ui.page], end = ui.page >= bk.pages.length;
    const n = bk.pages.length;
    $("#nav").hidden = true;
    const sz = ["s0", "s1", "s2"][S.size];
    const older = bk.shelf === "older";
    const emo = end || older ? bk.cover : pg.pic, cnt = Array.from(emo).length;
    $("#view").innerHTML = `
    <div class="reader ${sz}${older ? " older" : ""}" style="--c:${esc(bk.color)}">
      <header class="rtop">
        <button class="icon" id="back" aria-label="Back to the shelf">${icon("back", "⬅")}</button>
        <div class="tm" id="tm"><div class="tmrow"><b id="tmnum">0:00</b><span id="tmgoal"></span></div><div class="tmtrack"><i id="tmbar"></i></div></div>
        <button class="icon" id="pause" aria-label="Pause the timer">${icon("pause", "⏸")}</button>
      </header>
      ${warnHtml()}
      <div class="idle" id="idlebox" hidden>Still reading? ${PC ? "Click anywhere or press any key" : "Tap anywhere"} to keep the timer going.</div>
      <div class="pic ${older ? "sm tp-" + bk.topic : cnt > 2 ? "m3" : cnt > 1 ? "m2" : ""}" aria-hidden="true">${older ? I(bk.topic, 40) : esc(emo)}</div>
      ${end ? `<div class="the-end"><h2>The End</h2><p>${esc(bk.title)}</p>${older && bk.gloss && bk.gloss.length ? glossHtml(bk) : ""}${older && bk.quiz && bk.quiz.length ? quizHtml(bk) : ""}<button class="btn big" id="more">Pick another story</button><button class="btn alt" id="again">Read it again</button></div>`
        : `<p class="text" id="text">${pg.text.split(/\s+/).map((w, i) => `<span class="w" role="button" tabindex="0" data-i="${i}">${esc(w)}</span>`).join(" ")}</p>`}
      ${end ? "" : `<p class="hint">${older ? "" : "👆 "}${sylOn() ? "Press and hold a word to " + (older ? "see its syllables" : "break it into sounds") : S.say ? (PC ? "Click" : "Tap") + " a word to hear it" : "Turn on the speaker, then " + (PC ? "click" : "tap") + " a word to hear it"}</p>`}
      <footer class="rnav">
        <button class="pgbtn" id="prev" ${ui.page === 0 ? "disabled" : ""} aria-label="Previous page">${icon("back", "◀", 26)}</button>
        <div class="pgnum" aria-live="polite">${end ? "The End" : "Page " + (ui.page + 1) + " of " + n}</div>
        <button class="pgbtn go" id="nextp" ${end ? "disabled" : ""} aria-label="${ui.page === n - 1 ? "Finish the story" : "Next page"}">${icon("next", "▶", 26)}</button>
      </footer>
      <div class="tools"><button class="mini" id="sm" aria-label="Smaller words">A−</button><button class="mini" id="lg" aria-label="Bigger words">A+</button><button class="mini ${S.say ? "on" : ""}" id="spk" aria-pressed="${S.say}" aria-label="Say words out loud when tapped">${icon("volume", "🔊", 20)}</button>${AU.canSpeak() && !end ? `<button class="mini wide ${storyOn() ? "on" : ""}" id="story" aria-pressed="${storyOn()}" aria-label="Storytime: read each page aloud">${teen() ? I("volume", 18) + " " : "🎧 "}Storytime</button>${storyOn() ? `<button class="mini" id="hear" aria-label="Hear this page again">↻</button><button class="mini" id="spd" aria-label="Reading speed: ${speedName()}. Tap to change.">Speed: ${speedName()}</button>` : ""}` : ""}</div>
      ${end && !older ? '<div class="confetti" aria-hidden="true">' + (holiday() ? "🎁" : "🎉") + '</div>' : ""}
    </div>`;
    $("#back").onclick = () => go("");
    $("#pause").onclick = () => { ui.paused = !ui.paused; ui.last = Date.now(); ui.lastAct = Date.now(); paintTimer(); };
    $("#prev").onclick = () => turn(-1); $("#nextp").onclick = () => turn(1);
    $("#sm").onclick = () => size(-1); $("#lg").onclick = () => size(1);
    $("#spk").onclick = () => { S.say = !S.say; save(); renderReader(); startTimerKeep(); };
    if ($("#story")) $("#story").onclick = () => { setStory(!storyOn()); if (!storyOn()) { stopReading(); renderReader(); } else { AU.prime(); renderReader(); setTimeout(readAloud, 300); } };
    if ($("#hear")) $("#hear").onclick = () => { readAloud(); };
    if ($("#spd")) $("#spd").onclick = () => { const i = SPEEDS.findIndex(s => s[1] === speedName()); setRate(SPEEDS[(i + 1) % SPEEDS.length][0]); $("#spd").textContent = "Speed: " + speedName(); readAloud(); };
    if (end) {
      if (!ui.finishedNow) { ui.finishedNow = true; C.finish(S, dayKey(), bk.id); save(); }
      $("#more").onclick = () => { const nx = nextUp(); go(nx && nx.id !== bk.id ? "b/" + nx.id : ""); };
      $("#again").onclick = () => { ui.page = 0; ui.hl = -1; renderReader(); startTimerKeep(); };
      if (older && bk.quiz && bk.quiz.length) wireQuiz(bk);
    } else {
      document.querySelectorAll(".w").forEach(w => {
        const hit = () => { if (ui.reading) stopReading(); const i = +w.dataset.i; ui.hl = ui.hl === i ? -1 : i; paintHl(); if (ui.hl >= 0) say(w.textContent.replace(/[^\w']/g, "")); };
        let t = 0, x0 = 0, y0 = 0;
        const stop = () => { clearTimeout(t); t = 0; };
        w.onpointerdown = e => { if (e.button || !sylOn()) return; x0 = e.clientX; y0 = e.clientY; stop(); t = setTimeout(() => { t = 0; ui.lp = true; setTimeout(() => (ui.lp = false), 700); ui.hl = +w.dataset.i; paintHl(); openWord(w.textContent); }, 450); };
        w.onpointermove = e => { if (t && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) stop(); };
        w.onpointerup = w.onpointercancel = w.onpointerleave = stop;
        w.oncontextmenu = e => e.preventDefault();
        w.onclick = () => { if (ui.lp) { ui.lp = false; return; } hit(); };
        w.onkeydown = e => { if (sylOn() && (e.key === "Enter" && e.shiftKey || e.key === "?")) { e.preventDefault(); ui.hl = +w.dataset.i; paintHl(); openWord(w.textContent); } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } };
      });
      paintHl();
    }
    paintTimer();
  }
  /* Read the page aloud one sentence at a time, lighting up each word as it is said (where the phone reports it). */
  const SPEEDS = [[0.45, "Very slow"], [0.6, "Slow"], [0.75, "Normal"], [0.9, "Fast"], [1.05, "Very fast"]];
  /* The reading speed lives here (one setting for the Settings page and the story buttons), kept on this phone. */
  const getRate = () => { try { const r = parseFloat(localStorage.getItem("read20.rate")); return r >= 0.3 && r <= 1.3 ? r : 0.6; } catch (e) { return 0.6; } };
  const setRate = r => { try { localStorage.setItem("read20.rate", String(r)); } catch (e) {} };
  const speedName = () => (SPEEDS.reduce((b, s) => (Math.abs(s[0] - getRate()) < Math.abs(b[0] - getRate()) ? s : b), SPEEDS[1]))[1];
  const storyOn = () => { try { return localStorage.getItem("read20.story") === "1"; } catch (e) { return false; } };
  const setStory = on => { try { if (on) localStorage.setItem("read20.story", "1"); else localStorage.removeItem("read20.story"); } catch (e) {} };
  function stopReading() { ui.reading = false; ui.gen = (ui.gen || 0) + 1; AU.stop(); ui.hl = -1; paintHl(); }
  /* Storytime: reads the page aloud (and again each time the page is turned). "↻" reads this page again. */
  function readAloud() {
    ui.reading = false; AU.stop(); const gen = (ui.gen = (ui.gen || 0) + 1);
    const pg = ui.book && ui.book.pages[ui.page]; if (!pg || !AU.canSpeak()) return;
    const toks = pg.text.split(/\s+/), sents = []; let cur = [];
    toks.forEach((w, i) => { cur.push(i); if (/[.!?]["'\u201d\u2019)]*$/.test(w)) { sents.push(cur); cur = []; } });
    if (cur.length) sents.push(cur);
    ui.reading = true;
    let si = 0;
    const next = () => {
      if (!ui.reading || ui.gen !== gen) return;
      if (si >= sents.length) return stopReading();
      const idx = sents[si++], text = idx.map(i => toks[i]).join(" "), starts = []; let pos = 0;
      idx.forEach(i => { starts.push(pos); pos += toks[i].length + 1; });
      /* Where the voice reports each word (boundary events) the highlight follows it exactly. Many phone voices do not report, so
         the highlight is also timed from how long this voice took on the sentences before (and a first guess), and re-timed
         the moment a real boundary arrives. */
      const light = k => { if (!ui.reading || ui.gen !== gen) return; ui.hl = idx[k]; paintHl(); const el = document.querySelector('.w[data-i="' + idx[k] + '"]'); if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); } } };
      const rate = getRate(), cps = ui.cps && ui.cpsRate === rate ? ui.cps : 13 * rate, timers = []; let real = false, t0 = 0;
      const wts = idx.map(i => toks[i].length + 1 + (/[,;:]["'\u201d)]*$/.test(toks[i]) ? 4 : 0) + (/[.!?]["'\u201d)]*$/.test(toks[i]) ? 7 : 0)), tot = wts.reduce((x, y) => x + y, 0);
      const kill = () => { timers.forEach(clearTimeout); timers.length = 0; };
      const schedule = () => { let cum = 0; wts.forEach((w, k) => { const at = (cum / cps) * 1000; cum += w; timers.push(setTimeout(() => { if (!real) light(k); }, Math.max(0, at))); }); };
      light(0); touch();
      let ended = false;
      const dog = setTimeout(() => { if (ended || !ui.reading || ui.gen !== gen) return; ended = true; kill(); AU.stop(); setTimeout(next, 300); }, (tot / cps) * 1000 * 1.8 + 3500);   // a voice that never says it is done
      AU.speak(text, rate, {
        onstart: () => { t0 = Date.now(); if (!real && !timers.length) schedule(); },
        onboundary: e => { if (typeof e.charIndex !== "number") return; real = true; kill(); let k = 0; while (k + 1 < starts.length && starts[k + 1] <= e.charIndex) k++; light(k); },
        onend: () => { if (ended) return; ended = true; clearTimeout(dog); kill(); if (t0 && !real) { const secs = (Date.now() - t0) / 1000; if (secs > 0.3) { ui.cps = tot / secs; ui.cpsRate = rate; } } if (ui.reading && ui.gen === gen) setTimeout(next, 300); }
      });
      setTimeout(() => { if (ui.reading && !t0 && !timers.length && !real) { t0 = Date.now(); schedule(); } }, 700);   // a voice that never says it has started
    };
    next();
  }
  function startTimerKeep() { paintTimer(); } // the interval keeps running across re-draws
  function paintHl() { document.querySelectorAll(".w").forEach(w => w.classList.toggle("hl", +w.dataset.i === ui.hl)); }
  function turn(d) {
    const n = ui.book.pages.length, p = ui.page + d;
    if (p < 0 || p > n) return;
    if (ui.reading) { ui.reading = false; AU.stop(); }
    ui.page = p; ui.hl = -1; renderReader(); touch(); if (storyOn()) readAloud();
  }
  function size(d) { S.size = Math.min(2, Math.max(0, S.size + d)); save(); renderReader(); }

  document.addEventListener("pointerdown", () => { if (ui.book) touch(); }, true);
  /* Keyboard, for a computer: Right arrow, Page Down or Space turns to the next page; Left arrow, Page Up or Shift+Space goes back.
     Enter on The End page picks the next story. A key held down turns one page, not ten. A key pressed on a button or a word
     does that button's own thing instead. Escape closes the top pop-up. */
  const onControl = el => !!(el && el.closest && el.closest("button,input,select,textarea,a,label,[role=button]"));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && overlays.length) { e.preventDefault(); escTop(); return; }
    if (!ui.book) return; touch();
    if (overlays.length || e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key, end = ui.page >= ui.book.pages.length;
    let d = 0;
    if (k === "ArrowRight" || k === "PageDown") d = 1;
    else if (k === "ArrowLeft" || k === "PageUp") d = -1;
    else if (k === " " && !onControl(e.target)) d = e.shiftKey ? -1 : 1;
    else if (k === "Enter" && end && !onControl(e.target) && $("#more")) { e.preventDefault(); if (!e.repeat) $("#more").click(); return; }
    if (!d) return;
    e.preventDefault(); if (!e.repeat) turn(d);
  });
  let sx = null;
  document.addEventListener("touchstart", e => { sx = ui.book && e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener("touchend", e => { if (sx == null || !ui.book) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 70) turn(dx < 0 ? 1 : -1); }, { passive: true });

  /* ---------- log ---------- */
  function renderLog() {
    const k = today(), now = C.parseDay(k);
    if (!ui.month) ui.month = { y: now.getFullYear(), m: now.getMonth() };
    if (!ui.sel) ui.sel = k;
    const { y, m } = ui.month, cells = C.monthGrid(y, m), st = C.monthStats(S, y, m);
    const names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const fin = C.finishedIds(S), totalSec = C.total(S), nights = Object.keys(S.days).filter(d => C.isDone(S, d)).length;
    $("#view").innerHTML = `
    <header class="top"><h1>${icon("calendar", "🗓️ ")}${S.name ? esc(S.name) + "'s" : "My"} Reading Log</h1><button class="icon" id="gear" aria-label="Settings">${icon("sliders", "⚙️")}</button></header>
    <div class="logwrap"><section class="stats"><div><b>${icon("flame", "🔥", 20)} ${C.streak(S, k)}</b><span>nights in a row</span></div><div><b>${icon("star", "⭐", 20)} ${nights}</b><span>${S.goal}-minute nights</span></div><div><b>${icon("done", "📚", 20)} ${Object.keys(fin).length}</b><span>stories finished</span></div><div><b>${icon("clock", "⏱", 20)} ${C.fmtTotal(totalSec)}</b><span>read in all</span></div></section>
    <section class="logcal"><div class="mhead"><button class="icon" id="pm" aria-label="Last month">${icon("back", "◀", 20)}</button><h2>${names[m]} ${y}</h2><button class="icon" id="nm" aria-label="Next month">${icon("next", "▶", 20)}</button></div>
    <p class="mfine">${st.nights} night${st.nights === 1 ? "" : "s"} done this month</p>
    <div class="cal" role="grid"><div class="dow">S</div><div class="dow">M</div><div class="dow">T</div><div class="dow">W</div><div class="dow">T</div><div class="dow">F</div><div class="dow">S</div>
    ${cells.map(c => { if (!c) return '<div class="day empty"></div>'; const s = C.daySec(S, c), dn = +c.slice(8); const cls = (C.isDone(S, c) ? "done " : s ? "some " : "") + (c === k ? "now " : "") + (c === ui.sel ? "sel" : "");
      return `<button class="day ${cls}" data-d="${c}" aria-label="${c}${s ? ", " + C.fmtMin(s) : ""}${C.isDone(S, c) ? ", goal reached" : ""}"><b>${dn}</b><i>${C.isDone(S, c) ? icon("star", "⭐", 14) : s ? Math.round(s / 60) + "m" : ""}</i></button>`; }).join("")}</div></section>
    <div id="detail"></div>
    ${kid() ? "" : `<section class="keep"><h3>Keep the log safe</h3>
      <p class="ok">${store.fail ? "⚠️ This " + PH + " is not letting the app save." : "✓ Saved on this " + PH + ""}</p>
      <p class="cl2" id="cl2">${esc(cloudLine()) || "☁️ Not backed up online yet."}</p>
      <button class="btn" id="kcloud">${CL.status === "ok" ? "☁️ Back up now" : "☁️ Back up online (a parent signs in once)"}</button>
      <button class="btn alt" id="kfile">💾 Save a backup file</button>
      <p class="fine left" id="kmsg" role="status"></p>
    </section>`}</div>`;
    nav("log");
    $("#gear").onclick = openSettings;
    if ($("#kcloud")) $("#kcloud").onclick = () => { if (CL.status === "ok") { CL.syncNow(); $("#kmsg").textContent = "Backing up…"; setTimeout(() => { if ($("#cl2")) renderLog(); }, 1500); } else openSafe(); };
    if ($("#kfile")) $("#kfile").onclick = () => { backup(); $("#kmsg").textContent = "Backup file saved to this " + PH + "'s Downloads."; };
    $("#pm").onclick = () => { ui.month = m === 0 ? { y: y - 1, m: 11 } : { y, m: m - 1 }; renderLog(); };
    $("#nm").onclick = () => { ui.month = m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }; renderLog(); };
    document.querySelectorAll(".day[data-d]").forEach(b => (b.onclick = () => { ui.sel = b.dataset.d; renderLog(); }));
    renderDetail();
  }
  const delBtn = (attrs, title) => `<button class="del" ${attrs} data-t="${esc(title)}" aria-label="Remove ${esc(title)} from this day">${teen() ? I("trash", 18) : "🗑"}</button>`;
  function renderDetail() {
    const k = ui.sel, d = S.days[k], dt = C.parseDay(k);
    const label = dt.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    let rows = "";
    if (d) {
      Object.keys(d.books).forEach(id => { const b = byId[id], x = d.books[id]; if (!b) return; rows += `<li><span class="le">${b.shelf === "older" ? I(b.topic, 30) : esc(b.cover)}</span><span class="lt">${esc(b.title)}<small>${b.shelf === "older" ? esc(topicName(b.topic)) : b.holiday ? "Holiday story" : "Level " + b.level}${x.fin ? " · finished ✓" : ""}</small></span><span class="lm">${C.fmtMin(x.sec)}</span>${delBtn(`data-bk="${esc(id)}"`, b.title)}</li>`; });
      d.extra.forEach(x => { const w = x.title === C.WATCH_TITLE; rows += `<li><span class="le">${w ? "⌚" : "📕"}</span><span class="lt">${esc(x.title)}<small>${w ? "timed on the watch" : "from home"}</small></span><span class="lm">${C.fmtMin(x.sec)}</span>${delBtn(`data-xd="${esc(x.dev)}" data-xi="${x.i}"`, x.title)}</li>`; });
    }
    $("#detail").innerHTML = `<section class="dcard"><h3>${esc(label)}</h3>${d && d.sec ? `<p class="dtot">${C.fmtMin(d.sec)} total${C.isDone(S, k) ? (teen() ? "" : " ⭐") : ""}</p><ul class="list">${rows}</ul>` : "<p class='dtot'>No reading logged this day.</p>"}</section>`;
    document.querySelectorAll("#detail .del").forEach(b => (b.onclick = () => {
      const what = b.dataset.t, day = label;
      if (!confirm("Remove " + what + " from " + day + " for " + who(S) + "?\n\nThis takes that reading time out of the log and cannot be undone.")) return;
      const ok = b.dataset.bk ? C.removeBook(S, k, b.dataset.bk) : C.removeExtra(S, k, b.dataset.xd, +b.dataset.xi);
      if (ok) { save(true); if (CL.status === "ok") CL.syncNow(); renderLog(); }
    }));
  }

  /* ---------- sheets ---------- */
  function sheet(html) {
    const o = document.createElement("div"); o.className = "overlay"; o.innerHTML = `<div class="card sheet" role="dialog" aria-modal="true">${html}</div>`;
    o.addEventListener("pointerdown", e => { if (e.target === o) closeOverlay(o); });
    document.body.appendChild(o); trackOverlay(o); return o;
  }
  /* Android Back (and the browser's Back) closes the top pop-up instead of leaving the app, same as Locker.
     Each open pop-up owns one history entry; entries are added and given back a moment after the pop-ups change,
     so a tap that closes one and moves on costs nothing, and the entry we land on says how many should be open. */
  const overlays = [];
  let histDepth = 0, traveling = false, syncTimer = 0, afterTrip = null;
  /* While a pop-up is open, the screen under it can't be clicked or tabbed to (inert), and the keyboard starts inside the pop-up.
     When the last one closes, the keyboard goes back to where it was. */
  function trackOverlay(o) {
    o.r20From = document.activeElement; overlays.push(o); $("#app").inert = true;
    const card = o.querySelector(".card"); if (card && !card.contains(document.activeElement)) { card.tabIndex = -1; try { card.focus({ preventScroll: true }); } catch (e) {} }
    syncHistory();
  }
  function escTop() { const o = overlays[overlays.length - 1]; if (!o) return; const k = o.querySelector("#keep"); if (o.id === "party" && k) k.click(); else closeOverlay(o); }
  /* "then" runs once the pop-up's history entry is given back, so a page change can't land on top of it. */
  function closeOverlay(o, then) {
    const i = overlays.indexOf(o); if (i >= 0) overlays.splice(i, 1); o.remove();
    if (!overlays.length) { $("#app").inert = false; const f = o.r20From; try { (f && f.isConnected && f !== document.body ? f : $("#view")).focus({ preventScroll: true }); } catch (e) {} } if (then) afterTrip = then; else if (stale && !overlays.length && !ui.book) { stale = false; route(); } syncHistory(); if (watch.party && !overlays.length) setTimeout(watchParty, 600); }
  function syncHistory() { clearTimeout(syncTimer); syncTimer = setTimeout(reconcileHistory, 0); }
  function reconcileHistory() {
    if (traveling) return; // the popstate handler tidies up when our own trip back lands
    const want = overlays.length;
    try {
      if (want > histDepth) { while (histDepth < want) history.pushState({ r20Sheets: ++histDepth }, ""); }
      else if (want < histDepth) {
        const n = histDepth - want; histDepth = want; traveling = true;
        history.go(-n);
        setTimeout(() => { if (traveling) { traveling = false; reconcileHistory(); } }, 600);
      }
    } catch (e) { traveling = false; }
    if (!traveling && afterTrip) { const f = afterTrip; afterTrip = null; f(); }
  }
  try { if (history.state && history.state.r20Sheets) history.replaceState(null, ""); } catch (e) { /* ignore */ }
  window.addEventListener("popstate", e => {
    const at = (e.state && e.state.r20Sheets) || 0;
    histDepth = at;
    if (traveling) traveling = false;
    else while (overlays.length > at) closeOverlay(overlays[overlays.length - 1]);
    reconcileHistory();
  });
  function openManual() {
    const o = sheet(`<h2>Log a book from home</h2><p class="fine">A paper book counts too.</p>
      <label>Book title<input id="mt" maxlength="60" autocomplete="off" placeholder="Title"></label>
      <label>Minutes read<input id="mm" type="number" inputmode="numeric" min="1" max="240" value="10"></label>
      <label>Day<input id="md" type="date" value="${today()}" max="${today()}"></label>
      <div class="row"><button class="btn alt" id="mc">Cancel</button><button class="btn" id="ms">Save</button></div>`);
    $("#mc").onclick = () => closeOverlay(o);
    $("#ms").onclick = () => {
      if (C.addManual(S, $("#md").value || today(), $("#mt").value, $("#mm").value)) { save(); closeOverlay(o); route(); }
      else $("#mm").focus();
    };
  }
  /* ---------- readers (one phone, several children) ---------- */
  function switchTo(id) { if (!R.profiles[id]) return; R.active = id; act(); save(true); ui.levelSet = false; ui.month = null; ui.sel = null; route(); }
  const avatarGrid = sel => `<div class="avgrid" role="radiogroup" aria-label="Picture">${C.AVATARS.map(a => `<button type="button" role="radio" class="avp ${a === sel ? "on" : ""}" data-av="${a}" aria-checked="${a === sel}" aria-label="${a}">${a}</button>`).join("")}</div>`;
  function wireAvatars(root, set) { root.querySelectorAll(".avp").forEach(b => (b.onclick = () => { root.querySelectorAll(".avp").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); }); set(b.dataset.av); })); }
  function openAddReader() {
    let av = C.AVATARS[R.order.length % C.AVATARS.length];
    const o = sheet(`<h2>Add a reader</h2><p class="fine left">Each reader gets their own log, streak, goal and word size. Swap between them on the home screen.</p>
      <label>Name<input id="rn" maxlength="20" autocomplete="off" placeholder="Name"></label>
      <div class="lbl">Pick a picture</div>${avatarGrid(av)}
      <div class="lbl">Reading level</div>
      <div class="lvpick" role="radiogroup" aria-label="Reading level"><button type="button" role="radio" class="lvopt on" data-lv="early" aria-checked="true"><b>🌱 Learning to read</b><small>Short stories, big words, pictures</small></button><button type="button" role="radio" class="lvopt" data-lv="older" aria-checked="false"><b>📚 Older reader</b><small>Grades 5 and up: sports, photography, fitness, athletes, social studies and English</small></button></div>
      <div class="row"><button class="btn alt" id="rc">Cancel</button><button class="btn" id="ra">Add</button></div>`);
    wireAvatars(o, a => (av = a));
    let lvl = "early"; o.querySelectorAll(".lvopt").forEach(b => (b.onclick = () => { lvl = b.dataset.lv; o.querySelectorAll(".lvopt").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); }); }));
    $("#rc").onclick = () => closeOverlay(o);
    $("#ra").onclick = () => {
      const name = $("#rn").value.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 20); if (!name) { $("#rn").focus(); return; }
      const id = C.newId(), p = C.empty(); p.name = name; p.av = av; p.lv = lvl; if (lvl === "older") p.size = 0; R.profiles[id] = p; R.order.push(id);
      closeOverlay(o); switchTo(id);
    };
    $("#rn").focus();
  }
  function removeReader(o) {
    if (R.order.length < 2) return; const id = R.active, nm = who(S);
    if (!confirm("Remove " + nm + " and all of " + nm + "'s reading history from this " + PH + "" + (CL.status === "ok" ? " and from the cloud backup" : "") + "? This cannot be undone.")) return;
    R.gone[id] = 1; delete R.profiles[id]; R.order = R.order.filter(x => x !== id); R.active = R.order[0]; act(); save(true); if (CL.status === "ok") CL.overwrite();
    closeOverlay(o); ui.levelSet = false; ui.month = null; ui.sel = null; route();
  }

  /* ---------- settings: one reader's choices, and two short doors to everything else ---------- */
  function openSettings() {
    let av = S.av || avOf(R.active);
    const safe = CL.status === "ok" ? "☁️ Backed up online" + (CL.shareKey() ? " and shared with another home" : "") : "Saved on this " + PH + " only. A parent can add an online backup.";
    const o = sheet(`<h2>Settings</h2>
      <section class="set"><h3>${esc(avOf(R.active))} ${esc(who(S))}</h3>
        <label>Name<input id="sn" maxlength="20" autocomplete="off" value="${esc(S.name)}" placeholder="Name"></label>
        <div class="lbl">Picture</div>${avatarGrid(av)}
        <label>Reading goal each night<select id="sg">${C.GOALS.map(g => `<option ${g === S.goal ? "selected" : ""} value="${g}">${g} minutes</option>`).join("")}</select></label>
        <label>Reading level<select id="slv"><option value="early">Learning to read</option><option value="older">Older reader (grades 5 and up)</option></select></label>
        <label>Word size<select id="sz">${(S.lv === "older" ? ["Normal", "Large", "Extra large"] : ["Big", "Bigger", "Biggest"]).map((t, i) => `<option value="${i}">${t}</option>`).join("")}</select></label>
        ${teen() ? "" : `<label>Screen look (this ${PH})<select id="slk">${[["auto", "Match my " + PH], ["light", "Light"], ["dark", "Dark (easy on the eyes in bed)"]].map(([v, t]) => `<option value="${v}" ${getLook() === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>`}
        ${HOLIDAY_SEASON ? `<label>Holiday look: snow, presents and holiday stories (this ${PH})<select id="shol">${[["auto", "On in December, off after January 6"], ["on", "Always on"], ["off", "Off"]].map(([v, t]) => `<option value="${v}" ${getHol() === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>` : ""}
        <label class="chk"><input type="checkbox" id="ss" ${S.say ? "checked" : ""}> Say a word out loud when it is tapped</label>
        ${AU.canSpeak() ? `<label>Reading voice (this ${PH})<select id="svc"></select></label><label>Voice speed<select id="srt">${SPEEDS.map(([v, t]) => `<option value="${v}" ${Math.abs(getRate() - v) < 0.02 ? "selected" : ""}>${t}</option>`).join("")}</select></label><p class="fine left" id="svh">Pick the most natural-sounding one. Voices that say "Enhanced", "Natural" or "Premium" sound the most like a person.</p>` : ""}
        ${kid() ? "" : `<button class="btn alt" id="setcode">📲 Put ${esc(who(S))} on another phone…</button>`}
        ${WL ? `<button class="btn alt" id="setwatch">⌚ Time reading on a watch…</button>` : ""}
        ${R.order.length > 1 && !kid() ? `<button class="linkbtn danger" id="srm">Remove ${esc(who(S))}…</button>` : ""}
      </section>
      ${kid() ? "" : `<section class="set"><h3>Keep the log safe</h3><p class="fine left">${esc(safe)}</p><button class="btn alt" id="setsafe">Back up and share…</button></section>`}
      <section class="set"><h3>Help</h3>
        <button class="btn alt" id="stest">🔊 Test the sound</button><p class="fine left" id="stm" role="status"></p>
        <button class="btn alt" type="button" onclick="window.nateHealth&&nateHealth.report()">✉️ Send a problem report</button>
        <button class="btn alt" id="srefresh">🔄 Get the newest version</button>
        <p class="fine left" id="sver">Library: ${B.books.length} stories · version ${BUILD}</p>
        <p class="fine left">© 2026 Nate Steele. All rights reserved. Please do not copy or resell this app.</p>
        ${kid() ? '<button class="linkbtn" id="kunlink">Stop linking this ' + PH + '…</button>' : ""}</section>
      <div class="row"><button class="btn" id="sd">Done</button></div>`);
    $("#sz").value = String(S.size); $("#slv").value = S.lv;
    wireAvatars(o, a => (av = a));
    if ($("#setsafe")) $("#setsafe").onclick = openSafe;
    if ($("#setwatch")) $("#setwatch").onclick = openWatch;
    if ($("#setcode")) $("#setcode").onclick = openPutReader;
    if ($("#kunlink")) $("#kunlink").onclick = () => { if (confirm("Stop linking this " + PH + "? It keeps the reading it has, but it stops syncing with the parent's phone.")) { CL.unlinkKid(); closeOverlay(o); route(); } };
    $("#srefresh").onclick = refreshApp;
    if ($("#srm")) $("#srm").onclick = () => removeReader(o);
    $("#stest").onclick = () => {
      AU.unlock(); const ok = AU.beep(), i = AU.info(); if (i.speech) setTimeout(() => AU.speak("Hello! Can you hear me?", 0.85), 700);
      $("#stm").textContent = !ok ? "This browser cannot make sound." : "You should hear a beep" + (i.speech ? " and then a voice" : "") + ". " + (i.speech ? (i.voices ? "" : "This " + PH + " has not loaded a speaking voice yet; try again in a few seconds. ") : "This " + PH + " has no speaking voice, so word-reading is off. ") + "If you hear nothing: turn the media volume up and make sure the phone is not on silent.";
    };
    const fillVoices = () => { const sel = $("#svc"); if (!sel) return; const cur = (() => { try { return localStorage.getItem("read20.voice") || ""; } catch (e) { return ""; } })(), vs = AU.voices();
      sel.innerHTML = `<option value="">Best available${AU.voiceName() ? " (" + esc(AU.voiceName()) + ")" : ""}</option>` + vs.map(v => `<option value="${esc(v.uri)}" ${v.uri === cur ? "selected" : ""}>${esc(v.name)}</option>`).join(""); };
    fillVoices(); if ($("#svc")) { try { speechSynthesis.addEventListener("voiceschanged", fillVoices); } catch (e) {}
      $("#svc").onchange = () => { AU.setVoice($("#svc").value); AU.speak("Hello! Let's read a story together tonight.", getRate()); };
      $("#srt").onchange = () => { setRate(+$("#srt").value); AU.speak("This is how fast I will read.", getRate()); }; }
    if ($("#slk")) $("#slk").onchange = () => { setLook($("#slk").value); applyTheme(); };
    if ($("#shol")) $("#shol").onchange = () => { setHol($("#shol").value); applyTheme(); paintSnow(); };
    $("#sd").onclick = () => { S.name = $("#sn").value.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 20); S.av = av; if ($("#slv").value !== S.lv) { S.lv = $("#slv").value; ui.levelSet = false; } S.goal = +$("#sg").value; S.size = +$("#sz").value; S.say = $("#ss").checked; save(); closeOverlay(o); route(); };
  }

  /* Clears the saved copies of the app's files (never the reading log) and loads the newest version. */
  async function refreshApp() {
    $("#sver").textContent = "Getting the newest version…";
    try { const ks = await caches.keys(); await Promise.all(ks.filter(k => k.startsWith("read20-")).map(k => caches.delete(k))); } catch (e) {}
    try { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } catch (e) {}
    save(true); location.reload();
  }

  /* ---------- the watch, one step in from settings: which reader it times, and the link ---------- */
  function openWatch() {
    const many = R.order.length > 1;
    const o = sheet(`<h2>${icon("clock", "⌚ ")}Watch</h2>
      <section class="set" id="swatch">
        ${many ? `<label>The watch times reading for<select id="swr">${R.order.map(i => `<option value="${esc(i)}" ${i === watchId() ? "selected" : ""}>${esc(avOf(i))} ${esc(who(R.profiles[i]))}</option>`).join("")}</select></label>` : ""}
        <div id="swl"></div><p class="fine left" id="swm" role="status">${esc(watch.msg)}</p></section>
      <div class="row"><button class="btn" id="swdone">Done</button></div>`);
    WL.panel($("#swl"), { intro: "Time " + (many ? "a reader's" : who(S) + "'s") + " reading on a watch: open Read 20 on the watch. It shows a code. Type it here.",
      linkedText: "Reading timed on the watch goes into " + (many ? "the log of the reader picked above" : who(S) + "'s log") + ", and the watch shows tonight's minutes and the streak.",
      btn: "btn alt", btnPri: "btn", onLinked: () => { setWatchId(watchId()); watch.last = ""; watchSync(); } });
    if ($("#swr")) $("#swr").onchange = () => { setWatchId($("#swr").value); watch.last = ""; watchSync(); };
    $("#swdone").onclick = () => closeOverlay(o);
  }

  /* ---------- keep the log safe: online backup, sharing with another home, files ---------- */
  function openSafe() {
    const o = sheet(`<h2>Keep the log safe</h2>
      <p class="fine left">${store.fail ? "⚠️ This " + PH + " is not letting the app save." : "✓ Always saved on this " + PH + "."} This covers every reader on this ${PH}.</p>
      <section class="set"><h3>1 · Back up online</h3>
        <p class="fine left">A parent signs in with Google once. After that a lost, reset or new phone gets the log back. Readers never need to sign in.</p>
        <p class="fine left">🔒 Optional. Without it, your reading stays on this ${PH} (the app only sends anonymous counts of how many phones use it: a random code, no names). If a parent turns it on, the readers\u2019 names, minutes and the Google email are stored in the app\u2019s private database, locked to that family\u2019s Google sign-in. No ads, no tracking, never shared.</p>
        <p class="fine left" id="cl" role="status"></p>
        <button class="btn" id="cin" hidden>Sign in with Google</button>
        <button class="btn alt" id="cnow" hidden>Back up now</button>
        <button class="btn alt" id="cout" hidden>Sign out of the backup</button></section>
      <section class="set"><h3>2 · Share with another home</h3>
        <p class="fine left" id="shmsg" role="status"></p>
        <button class="btn" id="shmake" hidden>Create a family link</button>
        <button class="btn" id="shsend" hidden>📤 Send the family link</button>
        <button class="btn alt" id="shcopy" hidden>Copy the link</button>
        <button class="btn alt" id="shstop" hidden>Stop sharing on this ${PH}</button>
        <label class="fine left">Got a link or code from the other home?<input id="jcode" placeholder="Paste it here" autocomplete="off"></label>
        <button class="btn alt" id="jgo">Join their log</button></section>
      <section class="set"><h3>3 · Give one reader their own phone</h3>
        <p class="fine left">Makes a link for <b id="rdname"></b> only. The phone that opens it can see and use just this reader, with no other readers and no parent screens. Anything they already read on that phone is added in.</p>
        <p class="fine left" id="rlmsg" role="status"></p>
        <button class="btn" id="rlmake" hidden>Make a link for this reader</button>
        <button class="btn" id="rlsend" hidden>📤 Send the reader link</button>
        <button class="btn alt" id="rlcopy" hidden>Copy the link</button>
        <button class="btn alt" id="rlstop" hidden>Stop linking this reader's phone</button>
        <label class="fine left">Linking <b>this</b> ${PH} to a reader? Paste the link or code you were sent<input id="rcode" placeholder="Paste it here" autocomplete="off"></label>
        <button class="btn alt" id="rgo">Link this ${PH}</button></section>
      <section class="set"><h3>Or use a file</h3>
        <p class="fine left">${bkDate() ? "Last backup file: " + esc(bkDate()) + "." : "No backup file yet."} Keep it somewhere safe.</p>
        <button class="btn alt" id="sb">💾 Save a backup file</button>
        <button class="btn alt" id="sbs">📤 Send a backup file…</button>
        <label class="btn alt filebtn">📂 Restore from a backup file<input type="file" id="sr" accept=".json,application/json" hidden></label>
        <p class="fine left" id="sm" role="status"></p></section>
      <button class="linkbtn danger" id="se">Erase ${esc(who(S))}'s reading log…</button>
      <div class="row"><button class="btn" id="safedone">Done</button></div>`);
    const paintCloud = () => {
      if (!$("#cl")) return; const st = CL.status, on = st === "ok" || st === "signedin" || st === "denied" || (st === "offline" && CL.email);
      $("#cl").textContent = cloudLine() || (st === "signedout" && CL.msg ? CL.msg : "Not set up yet.");
      $("#cin").hidden = on || st === "loading"; $("#cnow").hidden = !(st === "ok" || st === "offline" && CL.email); $("#cout").hidden = !on;
      const key = CL.shareKey(); $("#shmake").hidden = !(on && !key); $("#shsend").hidden = $("#shcopy").hidden = $("#shstop").hidden = !key;
      $("#shmsg").textContent = key ? "Sharing is on. Reading minutes from both homes add up. Code: " + CL.pretty(key) : on ? "Make one link and text it to the other home. They open it, sign in with their own Google account, and both phones share one log, so nobody needs your Google account." : "Sign in above first, then you can make a family link.";
    };
    const paintReader = () => {
      if (!$("#rlmsg")) return; const signed = CL.status === "ok" || CL.status === "signedin" || (CL.status === "offline" && CL.email), key = CL.readerKeys()[R.active];
      $("#rdname").textContent = who(S); $("#rlmake").hidden = !(signed && !key); $("#rlsend").hidden = $("#rlcopy").hidden = $("#rlstop").hidden = !key;
      $("#rlmsg").textContent = key ? "This reader is linked. Code: " + CL.pretty(key) : signed ? "" : "Sign in above first.";
    };
    CL.onchange = () => { paintCloud(); paintReader(); cloudChanged(); if (!$("#cl")) CL.onchange = cloudChanged; };
    paintCloud(); paintReader();
    $("#rlmake").onclick = async () => { $("#rlmsg").textContent = "Making the link…"; const k = await CL.makeReaderLink(R.active); paintReader(); if (!k) $("#rlmsg").textContent = "Could not make the link. Check the signal, and that the cloud backup is allowed."; };
    $("#rlsend").onclick = async () => { const url = CL.readerLink(CL.readerKeys()[R.active]), text = "Open this link on the phone that should read " + who(S) + "'s stories:"; try { if (navigator.share) { await navigator.share({ title: "Read 20 reader link", text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; } try { await navigator.clipboard.writeText(url); $("#rlmsg").textContent = "Link copied. Paste it into a text message."; } catch (e) { $("#rlmsg").textContent = url; } };
    $("#rlcopy").onclick = async () => { const url = CL.readerLink(CL.readerKeys()[R.active]); try { await navigator.clipboard.writeText(url); $("#rlmsg").textContent = "Link copied. Paste it into a text message."; } catch (e) { $("#rlmsg").textContent = url; } };
    $("#rlstop").onclick = () => { CL.unlinkReader(R.active); paintReader(); };
    $("#rgo").onclick = () => { const sc = CL.parseCode($("#rcode").value); if (sc) { openCode(sc); return; } const k = CL.parseReaderKey($("#rcode").value); if (!k) { $("#rlmsg").textContent = "That does not look like a Read 20 reader link or code."; return; } openJoinReader(k); };
    $("#cin").onclick = () => CL.signIn();
    $("#shmake").onclick = async () => { $("#shmsg").textContent = "Making the link…"; const k = await CL.makeShare(); paintCloud(); if (!k) $("#shmsg").textContent = "Could not make the link. Check the signal, and that the cloud backup is allowed."; };
    $("#shsend").onclick = () => shareLink($("#shmsg"));
    $("#shcopy").onclick = async () => { try { await navigator.clipboard.writeText(CL.link()); $("#shmsg").textContent = "Link copied. Paste it into a text message."; } catch (e) { $("#shmsg").textContent = CL.link(); } };
    $("#shstop").onclick = () => { CL.leave(); paintCloud(); };
    $("#jgo").onclick = () => { const k = CL.parseKey($("#jcode").value); if (!k) { $("#shmsg").textContent = "That does not look like a Read 20 link or code."; return; } openJoin(k); };
    $("#cnow").onclick = () => CL.syncNow();
    $("#cout").onclick = () => CL.signOut();
    $("#sbs").onclick = () => sendBackup(m => ($("#sm").textContent = m));
    $("#sb").onclick = () => { backup(); $("#sm").textContent = "Backup saved to this " + PH + "'s Downloads."; };
    $("#sr").onchange = e => restore(e.target.files[0], msg => ($("#sm").textContent = msg));
    $("#se").onclick = () => { if (confirm("Erase every night in " + who(S) + "'s reading log" + (CL.status === "ok" ? ", including the cloud backup" : "") + "? This cannot be undone.")) { S.days = {}; S.bk = ""; save(true); if (CL.status === "ok") CL.overwrite(); closeOverlay(o); route(); } };
    $("#safedone").onclick = () => { closeOverlay(o); route(); };
  }

  /* ---------- "Check yourself": the questions at the end of an older-reader story ---------- */
  const glossHtml = bk => `<section class="gloss" aria-label="Words to know"><h3>Words to know</h3><dl>${bk.gloss.map(g => `<dt>${esc(g.w)}</dt><dd>${esc(g.d)}</dd>`).join("")}</dl></section>`;
  /* The answers are mixed up the same way every time (so the right one is not always first), chosen from the story and question. */
  function mixed(bk, i) {
    let h = 7; (bk.id + i).split("").forEach(c => (h = (h * 31 + c.charCodeAt(0)) % 100003));
    const o = bk.quiz[i].a.map((t, j) => ({ t, j }));
    for (let k = o.length - 1; k > 0; k--) { h = (h * 1103 + 12345) % 100003; const r = h % (k + 1); [o[k], o[r]] = [o[r], o[k]]; }
    return o;
  }
  function quizHtml(bk) {
    return `<section class="quiz" aria-label="Check yourself"><h3>Check yourself</h3>${bk.quiz.map((q, i) => `<div class="qq" data-i="${i}"><p class="qt">${i + 1}. ${esc(q.q)}</p><div class="qo">${mixed(bk, i).map(o => `<button type="button" class="qb" data-j="${o.j}">${esc(o.t)}</button>`).join("")}</div><p class="qf" role="status"></p></div>`).join("")}<p class="qs" id="qscore" role="status"></p></section>`;
  }
  function wireQuiz(bk) {
    let got = 0, done = 0;
    document.querySelectorAll(".qq").forEach(qq => {
      const q = bk.quiz[+qq.dataset.i];
      qq.querySelectorAll(".qb").forEach(b => (b.onclick = () => {
        if (qq.classList.contains("done")) return; qq.classList.add("done"); const ok = +b.dataset.j === q.ok; done++; if (ok) got++;
        qq.querySelectorAll(".qb").forEach(x => { x.disabled = true; if (+x.dataset.j === q.ok) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        qq.querySelector(".qf").textContent = ok ? "✓ Right!" : "Not quite. The answer is: " + q.a[q.ok];
        if (done === bk.quiz.length) $("#qscore").textContent = "You got " + got + " of " + done + (got === done ? " 🎉" : ". Read it again and try the ones you missed!");
      }));
    });
  }
  const topicName = id => ((B.TOPICS || []).find(t => t.id === id) || { name: "Reading" }).name;

  /* ---------- press and hold: syllables and sounds ---------- */
  function speak(text) { AU.speak(text, 0.75); }
  function openWord(raw) {
    const a = WD.analyze(raw); if (!a) return;
    const older = !!(ui.book && ui.book.shelf === "older"); if (older) a.tricky = false;   // older readers get the syllables only
    const can = AU.canSpeak(), n = a.syllables.length;
    const sounds = sy => sy.sounds.map(c => `<i class="${c.silent ? "silent" : ""}"${c.silent ? ' title="silent e"' : ""}>${esc(c.t)}</i>`).join("");
    const chips = a.syllables.map((sy, i) => `<button class="syl c${i % 4}" data-i="${i}" ${can ? "" : "disabled"} aria-label="${esc(sy.text)}"><span class="st">${esc(sy.text)}</span>${a.tricky || older ? "" : `<span class="snd">${sounds(sy)}</span>`}</button>`).join('<span class="dot" aria-hidden="true">·</span>');
    const o = sheet(`<div class="wordpop">
      <h2 class="wp-word">${esc(a.text)}</h2>
      <p class="wp-sub">${a.tricky ? "🧠 A tricky word! It does not sound out the way it looks. Look at it and remember it." : n + " syllable" + (n === 1 ? "" : "s") + (can ? " · " + (PC ? "click" : "tap") + " a part to hear it" : "")}</p>
      <div class="wp-syl">${chips}</div>
      ${can ? '<button class="btn alt" id="wphear">🔊 Say the whole word</button>' : ""}
      <button class="btn" id="wpdone">Got it</button></div>`);
    o.querySelectorAll(".syl").forEach(b => (b.onclick = () => { o.querySelectorAll(".syl").forEach(x => x.classList.remove("on")); b.classList.add("on"); speak(a.syllables[+b.dataset.i].say); }));
    if ($("#wphear")) $("#wphear").onclick = () => speak(a.word.replace(/-/g, " "));
    $("#wpdone").onclick = () => closeOverlay(o); $("#wpdone").focus();
  }

  /* ---------- a child's own phone: one reader only ---------- */
  function openJoinReader(key) {
    const o = sheet(`<h2>Link this ${PH} to a reader?</h2>
      <p>This ${PH} will show <b>only that one reader</b> and nothing else: no other readers, and none of the parent screens. Any reading already done on this ${PH} is kept and added to that reader.</p>
      <p class="fine left">You will sign in with Google to finish. Any Google account works; it does not have to be a parent's.</p>
      <p class="fine left" id="jrmsg" role="status"></p>
      <div class="row"><button class="btn alt" id="jrno">Not now</button><button class="btn" id="jryes">Link this ${PH}</button></div>`);
    const prev = CL.onchange;
    const update = () => {
      if (!$("#jrmsg")) { CL.onchange = prev; return; }
      if (kid()) { CL.onchange = prev; while (overlays.length) closeOverlay(overlays[overlays.length - 1]); stale = false; route(); return; }   // linked: close every pop-up (the parent screens are gone on this phone) and redraw as the child's single reader
      const st = CL.status;
      $("#jrmsg").textContent = st === "badlink" ? "That link was not found. Ask for a new one." : st === "denied" ? "Sharing is not turned on yet. Ask a parent to publish the Read 20 rules in Firebase." : st === "offline" ? "No signal right now. Try again when you have signal." : st === "loading" || st === "signedin" ? "Linking…" : "";
    };
    CL.onchange = () => { prev(); update(); };
    $("#jrno").onclick = () => { CL.forgetJoin(); closeOverlay(o); };
    $("#jryes").onclick = async () => { $("#jrmsg").textContent = "Linking…"; $("#jryes").disabled = true; const ok = await CL.joinReader(key); $("#jryes").disabled = false; if (ok) { const el = document.querySelector(".overlay"); if (el === o) closeOverlay(o); } update(); };
  }

  /* ---------- short reader codes: the simple way to put one reader on another phone ---------- */
  /* The other phone (a new install): type the 6-character code, sign in with Google once, and this phone becomes that reader's phone. */
  function openCode(prefill, waiting) {
    const signed = !!CL.email;
    const o = sheet(`<h2>Enter your code</h2>
      <p>Type the code you were sent. It has 6 letters and numbers.</p>
      <input id="ccode" class="codein" maxlength="9" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" aria-label="Code" placeholder="ABC123" value="${esc(prefill || "")}">
      <p class="fine left">${signed ? "Tap Join to finish." : "Then tap the button and sign in with Google. Any Google account works."} This ${PH} will show just that one reader.</p>
      <p class="fine left codemsg" id="ccmsg" role="status"></p>
      <button class="btn" id="ccgo">${signed ? "Join" : "Sign in with Google"}</button>
      <button class="linkbtn" id="ccno">Not now</button>`);
    const prev = CL.onchange;
    const update = () => {
      if (!$("#ccmsg")) { CL.onchange = prev; return; }
      if (kid()) { CL.onchange = prev; while (overlays.length) closeOverlay(overlays[overlays.length - 1]); stale = false; route(); return; }   // linked: show the reader
      const st = CL.status;
      $("#ccmsg").textContent = st === "badcode" ? "That code didn't work. It may be used up or more than a day old. Ask for a new one."
        : st === "badlink" ? "That code's reader wasn't found. Ask for a new code."
        : st === "denied" ? "Codes are not turned on yet. Ask the parent who sent it to publish the Read 20 rules."
        : st === "offline" ? "No signal right now. Try again when you have signal."
        : st === "loading" || st === "signedin" ? "Opening your reader…"
        : st === "signedout" && CL.msg ? CL.msg : "";
      const busy = st === "loading" || st === "signedin"; $("#ccgo").disabled = busy;
    };
    CL.onchange = () => { prev(); update(); };
    const box = $("#ccode");
    box.oninput = () => { const v = box.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); if (box.value !== v) box.value = v; };
    $("#ccno").onclick = () => { CL.forgetJoin(); closeOverlay(o); };
    $("#ccgo").onclick = async () => {
      const code = CL.parseCode(box.value);
      if (!code) { $("#ccmsg").textContent = "That doesn't look right. The code has 6 letters and numbers."; box.focus(); return; }
      $("#ccmsg").textContent = "Opening your reader…"; $("#ccgo").disabled = true;
      await CL.joinCode(code); update();
    };
    if (waiting) update(); else setTimeout(() => { try { if (!prefill) box.focus(); } catch (e) {} }, 50);
  }
  /* A parent's phone: make a code for the reader that is open, and text it. */
  function openPutReader() {
    const id = R.active, nm = who(S);
    const o = sheet(`<h2>Put ${esc(nm)} on another phone</h2>
      <p>Make a short code and text it. On the other phone they open Read 20, tap <b>Enter code</b>, type it and sign in with Google. That phone shows only ${esc(nm)}, and the reading adds up on both phones.</p>
      <p class="fine left" id="pcmsg" role="status"></p>
      <div class="bigcode" id="pccode" hidden></div>
      <button class="btn" id="pcin" hidden>Sign in with Google first</button>
      <button class="btn" id="pcmake" hidden>Make a code</button>
      <button class="btn" id="pcsend" hidden>📤 Text the code</button>
      <button class="btn alt" id="pcnew" hidden>Make a new code</button>
      <p class="fine left">A code works once and runs out after 24 hours. Making a new one cancels the old one.</p>
      <div class="row"><button class="btn" id="pcdone">Done</button></div>`);
    let busy = false;
    const paint = () => {
      if (!$("#pcmsg")) return;
      const st = CL.status, signed = st === "ok" || st === "signedin" || (st === "offline" && CL.email), c = CL.codeFor(id);
      $("#pcin").hidden = signed || st === "loading"; $("#pcmake").hidden = !signed || !!c || busy; $("#pcsend").hidden = $("#pcnew").hidden = !c || busy;
      $("#pccode").hidden = !c; if (c) $("#pccode").textContent = c.code.slice(0, 3) + " " + c.code.slice(3);
      if (busy) return;
      $("#pcmsg").textContent = c ? "Code for " + nm + ", good until " + new Date(c.exp).toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }) + ":" : signed ? "" : st === "loading" ? "Checking the sign-in…" : "Sign in with Google once on this " + PH + " (it also backs up the reading log).";
    };
    const prev = CL.onchange; CL.onchange = () => { prev(); if (!$("#pcmsg")) { CL.onchange = prev; return; } paint(); };
    paint();
    const make = async () => {
      busy = true; paint(); $("#pcmsg").textContent = "Making the code…";
      const c = await CL.makeCode(id); busy = false; paint();
      if (!c) $("#pcmsg").textContent = "Could not make a code. Check the signal, and that the Read 20 rules are published.";
    };
    $("#pcin").onclick = () => CL.signIn();
    $("#pcmake").onclick = make; $("#pcnew").onclick = make;
    $("#pcsend").onclick = async () => {
      const c = CL.codeFor(id); if (!c) return;
      const text = "Here is " + nm + "'s Read 20 code: " + c.code + "\nOpen Read 20, tap Enter code, type it in, then sign in with Google. It works once, for 24 hours.";
      try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      try { await navigator.clipboard.writeText(text); $("#pcmsg").textContent = "Copied. Paste it into a text message."; } catch (e) { $("#pcmsg").textContent = text; }
    };
    $("#pcdone").onclick = () => closeOverlay(o);
  }

  /* ---------- family link: one log for two homes ---------- */
  async function shareLink(msgEl) {
    const url = CL.link(), text = "Join our Read 20 reading log. Open this link and sign in with your own Google account:";
    try { if (navigator.share) { await navigator.share({ title: "Read 20 family link", text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); msgEl.textContent = "Link copied. Paste it into a text message."; } catch (e) { msgEl.textContent = url; }
  }
  function openJoin(key) {
    const o = sheet(`<h2>Join this reading log?</h2>
      <p>This ${PH} and the phone that sent the link will share <b>one</b> reading log. Reading minutes from both homes add up, and each of you signs in with your <b>own</b> Google account.</p>
      <p class="fine left" id="jmsg" role="status"></p>
      <div class="row"><button class="btn alt" id="jno">Not now</button><button class="btn" id="jyes">Join</button></div>`);
    const prev = CL.onchange;
    const update = () => {
      if (!$("#jmsg")) { CL.onchange = prev; return; }
      const st = CL.status, mine = CL.shareKey() === key;
      $("#jmsg").textContent = st === "ok" && mine ? "✓ Joined! You and the other home now share one log." : st === "denied" ? "Sharing is not turned on yet. Ask Dad to publish the Read 20 rules in Firebase." : st === "offline" ? "No signal right now. Try again when you have signal." : st === "loading" || st === "signedin" ? "Joining…" : "";
      if (st === "ok" && mine) { $("#jyes").hidden = true; $("#jno").textContent = "Done"; }
    };
    CL.onchange = () => { prev(); update(); };
    $("#jno").onclick = () => { if (CL.shareKey() !== key) CL.forgetJoin(); closeOverlay(o); };
    $("#jyes").onclick = async () => { $("#jmsg").textContent = "Joining…"; $("#jyes").disabled = true; const ok = await CL.join(key); $("#jyes").disabled = false; if (!ok && CL.status !== "denied" && CL.status !== "offline") $("#jmsg").textContent = CL.status === "ok" ? "" : "Sign in with Google to finish joining."; update(); };
  }

  /* ---------- backup and restore ---------- */
  function backupText() { markBackup(); save(true); return JSON.stringify({ app: "read20", v: 2, saved: new Date().toISOString(), data: C.serializeRoot(R) }, null, 1); }
  function backup() {
    const blob = new Blob([backupText()], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "read20-backup-" + today() + ".json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  /* Opens the phone's share sheet (text message, email...) with the backup file attached. */
  async function sendBackup(say) {
    const f = new File([backupText()], "read20-backup-" + today() + ".json", { type: "application/json" });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: "Read 20 backup" }); say("Sent. On the other phone: Settings, Restore from a backup file."); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    backup(); say("This " + PH + " cannot share files, so it was saved to Downloads instead.");
  }
  function restore(file, say) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(r.result);
        if (!j || j.app !== "read20" || !j.data) throw new Error("not a Read 20 backup");
        const before = C.totalAll(R); R = C.mergeRoot(R, j.data); act(); save(true);
        say("Restored. " + Math.round((C.totalAll(R) - before) / 60) + " minutes added back.");
      } catch (e) { say("That file is not a Read 20 backup."); }
    };
    r.onerror = () => say("Could not read that file."); r.readAsText(file);
  }

  /* ---------- the watch: reading timed on a linked Wear OS watch lands in one reader's log ---------- */
  /* Which reader the watch times. Picked in Settings; until then the reader open on the phone, kept once the watch first syncs. */
  function watchId() { let id = ""; try { id = localStorage.getItem(WKEY) || ""; } catch (e) {} return R.profiles[id] ? id : R.active; }
  function setWatchId(id) { try { localStorage.setItem(WKEY, id); } catch (e) {} }
  function wlOn() { return !!(WL && WL.linked()); }
  /* Soon after a save that changes what the watch shows (a new minute, the goal, the name), sync once. Nothing while unlinked. */
  function watchSoon() {
    if (!wlOn() || watch.soon) return;
    const p = R.profiles[watchId()]; if (!p || JSON.stringify(C.watchSummary(p, today())) === watch.last) return;
    watch.soon = setTimeout(() => { watch.soon = 0; watchSync(); }, 4000);
  }
  /* The goal was reached on the watch: the same party as on the phone, once the screen is clear (it waits for an open pop-up to close). */
  function watchParty() { const p = watch.party; if (!p || overlays.length || document.querySelector(".overlay")) return; watch.party = ""; if (p === R.active + "|" + dayKey()) celebrate(); }
  /* Take the watch's new reading sessions into the reader's log (as reading on that day, the same way as "Log a book from home",
     so the goal, the streak, the backup and a family link all see it), then tell the watch tonight's numbers. */
  async function watchSync() {
    if (!wlOn()) return; if (watch.busy) { watch.again = true; return; } watch.busy = true;
    try {
      const doc = await WL.read(), id = watchId(); if (!wlOn()) return;   // unlinked while asking
      setWatchId(id);
      const fresh = WL.fresh(doc, "r20");
      if (fresh.length) {
        const p = R.profiles[id], t = today(); let added = 0, party = false;
        for (const e of fresh) {
          const w = C.watchEntry(e, t); if (!w) continue;   // anything odd is skipped (and still marked as taken, so it is not looked at again)
          const before = C.daySec(p, w.d);
          if (!C.addManual(p, w.d, C.WATCH_TITLE, w.min)) continue;
          added++; const d = C.day(p, w.d);
          if (before < C.goalSec(p) && C.daySec(p, w.d) >= C.goalSec(p) && !d.done) { d.done = 1; count("goals"); if (id === R.active && w.d === dayKey()) party = true; }
        }
        if (added) {
          save(true); count("reads"); store.idbAt = 0;
          const covered = !!document.querySelector(".overlay");
          if (ui.book) paintTimer(); else if (!covered) route(); else stale = true;
          if (party) { watch.party = R.active + "|" + dayKey(); if (!covered) watchParty(); }
        }
        WL.took("r20", fresh);
      }
      const p = R.profiles[id], sum = C.watchSummary(p, today()), k = JSON.stringify(sum);
      if (k !== watch.last) { await WL.write("r20", Object.assign({ v: 1, at: Date.now() }, sum)); watch.last = k; }
      if (watch.soon && k === watch.last) { clearTimeout(watch.soon); watch.soon = 0; }   // the save above asked for a sync that this one already did
      watch.msg = "";
    } catch (e) { watch.msg = navigator.onLine === false ? "No signal right now. The watch catches up when there is signal." : "Could not reach the watch link just now. It tries again by itself."; }
    finally { watch.busy = false; const m = $("#swm"); if (m) m.textContent = watch.msg; if (watch.again) { watch.again = false; watchSync(); } }
  }

  /* ---------- bottom bar ---------- */
  function nav(on) {
    const n = $("#nav"); n.hidden = false;
    n.innerHTML = `<button class="${on === "books" ? "on" : ""}" data-go="">${icon("books", "📚", 26)}<span>Books</span></button><button class="${on === "log" ? "on" : ""}" data-go="log">${icon("calendar", "🗓️", 26)}<span>My Log</span></button>`;
    n.querySelectorAll("button").forEach(b => (b.onclick = () => go(b.dataset.go)));
  }

  function init() {
    try { let d = localStorage.getItem("read20.dev"); if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem("read20.dev", d); } C.dev = d; } catch (e) { C.dev = "t" + Math.random().toString(36).slice(2, 8); }
    load(); applyTheme();
    window.addEventListener("hashchange", route);
    window.addEventListener("pagehide", () => save(true));
    document.addEventListener("visibilitychange", () => { if (document.hidden) { save(true); CL.flush(); } });
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} // ask Chrome never to clear her log to free space
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
    /* Installed on a computer: Chrome opens an installed app in a smallish window the first time, so open it big once
       (the whole screen on a laptop, at most 1440 by 960). After that, whatever size the family leaves it at sticks. */
    try {
      if (PC && matchMedia("(display-mode: standalone)").matches && !localStorage.getItem("read20.win")) {
        localStorage.setItem("read20.win", "1");
        const w = Math.min(screen.availWidth, 1440), h = Math.min(screen.availHeight, 960);
        if (outerWidth < w - 40 || outerHeight < h - 40) { resizeTo(w, h); moveTo(Math.round((screen.availWidth - w) / 2), Math.round((screen.availHeight - h) / 2)); }
      }
    } catch (e) {}
    CL.init({ get: () => R, apply: adopt, applyReader: adoptReader, kidJoin, onchange: cloudChanged });
    route(); recover().then(() => { store.ready = true; save(true); });
    /* Back from signing in with Google in the middle of typing a code: show the code screen while it finishes. */
    if (CL.codePending() && !kid()) openCode(CL.codePending(), true);
    /* The watch: on open, whenever the app comes back on screen, and every 30 seconds while it is showing. */
    if (WL) {
      watchSync();
      setInterval(() => { if (!document.hidden) watchSync(); }, 30000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) watchSync(); });
      WL.onChange(on => { watch.last = ""; if (on) watchSync(); });
    }
  }
  window.R20App = { init, _state: () => S, _root: () => R };
})();
