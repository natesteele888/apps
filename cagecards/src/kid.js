import { initializeApp } from "firebase/app"; import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence, signInAnonymously } from "firebase/auth"; import { getFirestore } from "firebase/firestore/lite"; import { getMessaging, getToken, deleteToken } from "firebase/messaging";
import { look, tryPin, isCode } from "./client.js"; import { claim, nights, blend, today, lastRound } from "./live.js"; import { note, pad, stats, swings } from "./page.js"; import * as turn3 from "./spin.js"; import * as ring from "./ring.js"; import * as play from "./play.js"; import example from "./example.json";
const app = initializeApp({ apiKey: "AIzaSyBUW4xdrFvCfzQE5Zh2CjoR2KzpWVo2bdc", authDomain: "cagenight-cards.firebaseapp.com", projectId: "cagenight-cards", messagingSenderId: "194820824946", appId: "1:194820824946:web:b994bbabcd7710c77947eb" });
const db = getFirestore(app), auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence] }), box = document.querySelector("main"), KEY = "cage.card";
const keep = v => { try { return v === undefined ? localStorage.getItem(KEY) : v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) { return null; } };
let docs = new Map(), sent = [], touched = false, tick = 0, code = "", uid = "", typed = "", busy = false, pick = -1, data = null, turn = 0, want = "";   /* want: the night a link was sent for */
const push = { token: reg => getToken(getMessaging(app), { serviceWorkerRegistration: reg }), drop: () => deleteToken(getMessaging(app)) }; let bellSays = "", ringing = false;
const page = () => stats(data, pick, data?.live && !data.example ? { is: ring.state(), says: bellSays, busy: ringing } : null);
const names = x => [x.hard && `No. ${x.hard} hardest`, x.far && `No. ${x.far} farthest`].filter(Boolean).join(", ");
const put = h => { box.innerHTML = h; const e = box.querySelector("#spin"); if (e && data) try { const O = swings(data, pick); turn3.spin(e, O.Y, O.l, { key: data.who || "", label: e.querySelector("svg").getAttribute("aria-label"), ready: () => play.warm(O.Y), replay: x => play.open([{ h: x.h, when: x.when, name: names(x) }], O.Y) }); window.CageTour?.near(e); (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => play.fetchAhead(O.Y), { timeout: 4000 }); } catch (x) { e.classList.remove("on"); e.querySelector(".spin3")?.remove(); } }, FAR = "Can't get through right now. Check your signal and try again.", again = '<button class="go" data-again="1">Try again</button>';
const pin = (msg = "", shut) => put(pad(typed, msg, shut));
const SHUT = { off: () => put(note("This card is off", "Ask your coach about it. If you got a new card, scan that one.")), locked: () => pin("Too many wrong tries. Ask your coach for a new PIN.", true) };
const says = { wrong: r => `That's not it. ${r.left} ${r.left === 1 ? "try" : "tries"} left.`, wait: r => `Too many wrong tries. Wait ${r.mins} ${r.mins === 1 ? "minute" : "minutes"}, then try again.`, again: () => "That didn't go through. Try once more." };

async function open() {
  const my = ++turn, [tag, nightOf] = location.hash.slice(1).split("."); if (/^\d{4}-\d\d-\d\d$/.test(nightOf || "")) want = nightOf; typed = ""; busy = false; pick = -1; data = null; docs = new Map(); touched = false; clearTimeout(tick);
  if (tag === "example") { code = ""; data = { who: "Rocket B.", nights: JSON.stringify(example), example: true }; tonight(); return put(stats(data, pick)); }   /* a made-up kid, so a parent can see the page before saying yes */
  code = isCode(tag) ? tag : tag ? "" : keep() || "";
  if (!isCode(code)) return put(note(tag ? "That link isn't a card" : "Scan your card", tag ? "Try scanning the card again." : "Point your phone's camera at the square on your card."));
  keep(code); if (!tag || nightOf) history.replaceState(null, "", "#" + code);   /* so a home screen icon remembers which card it is */
  put(note("One second", "Getting your swings."));
  try { await auth.authStateReady(); uid = (auth.currentUser || (await signInAnonymously(auth)).user).uid; const r = await look(db, code); if (my !== turn) return; if (r.is !== "stats") ring.turnOff(db, push).catch(() => {});   /* a card that is off, or has a new PIN: no more alerts either */ if (r.is === "stats") { data = r.data; try { sent = JSON.parse(data?.nights || "[]"); } catch (e) { sent = []; } if (data?.live) await catchUp(my, true); if (my !== turn) return; tonight(); put(page()); if (data?.live) { soon(my); if (ring.state() === "on") ring.save(db, uid, data.live, push).catch(() => {}); } else ring.turnOff(db, push).catch(() => {}); } else r.is === "pin" ? pin() : SHUT.off(); }
  catch (e) { if (my === turn) put(note("No luck yet", FAR, again)); }
}
/* Reads what's new. The first time, every night; after that only tonight's, every 20 seconds while the page is on screen. */
async function catchUp(my, all) {
  try { if (all) await claim(db, uid, code); const got = await nights(db, data.live, all ? "" : today()); if (my !== turn) return false; for (const [id, v] of got) docs.set(id, v); const n = JSON.stringify(blend(sent, docs)), r = lastRound(docs, sent), same = n === data.nights && r?.id === data.round?.id && r?.n === data.round?.n; if (same) return false; data.nights = n; data.round = r; return true; }
  catch (e) { return e && /permission-denied/.test(e.code || "") && !all ? "shut" : false; }   /* no signal, or the team isn't shared: what the coach sent still shows */
}
/* Opens on the night a link was sent for, or on the latest one, unless they've picked a night themselves. */
function tonight() { if (touched) return; let N = []; try { N = JSON.parse(data.nights).filter(n => n.h?.length); } catch (e) {} const i = N.findIndex(n => n.d === want); pick = i < 0 ? N.length - 1 : i; }
function redraw() { const y = scrollY, x = box.querySelector(".chips")?.scrollLeft; put(page()); scrollTo(0, y); const c = box.querySelector(".chips"); if (c && x) c.scrollLeft = x; }
function soon(my) { clearTimeout(tick); tick = setTimeout(async () => { if (my !== turn) return; if (!document.hidden) { const r = await catchUp(my); if (my !== turn) return; if (r === "shut") return open(); if (r) { tonight(); redraw(); } } soon(my); }, window.TICK || 20000); }
async function enter() {
  const my = turn, p = typed; busy = true; pin("Checking...", true);
  try { const r = await tryPin(db, uid, code, p); if (my !== turn) return; typed = ""; busy = false; if (r.is === "in") return open(); SHUT[r.is] ? SHUT[r.is]() : pin(says[r.is](r)); }
  catch (e) { if (my !== turn) return; typed = ""; busy = false; pin(FAR); }
}
const key = n => { if (busy) return; if (n === "Del") typed = typed.slice(0, -1); else if (typed.length < 4) typed += n; typed.length === 4 ? enter() : pin(); box.querySelector(`[data-n="${n}"]`)?.focus({ preventScroll: true }); };
addEventListener("click", e => { const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.play) return play.press(d.play);
  if (d.n) key(d.n); else if (d.again) open();
  else if (d.night) { touched = true; pick = +d.night; redraw(); box.querySelector(`[data-night="${d.night}"]`)?.focus({ preventScroll: true }); }
  else if (d.bell) bell(d.bell);
  else if (d.out) { turn++; ring.turnOff(db, push).finally(() => auth.signOut().catch(() => {})); clearTimeout(tick); keep(""); want = ""; data = null; history.replaceState(null, "", location.pathname); put(note("Signed out", "Scan your card to come back.")); } });
/* The alert's own buttons, and what the phone says back when one comes in. */
async function bell(what) {
  if (ringing || !data?.live) return; const my = turn; ringing = true; bellSays = what === "on" ? "Tap Allow when your phone asks." : ""; redraw();
  try {
    if (what === "on") { const r = await ring.turnOn(db, uid, data.live, push); bellSays = r === "on" ? "You're set. Tap Send a test to try it." : ""; }
    else if (what === "try") { await ring.tryIt(); bellSays = "Sent. It pops up in a few seconds. It can send once a minute."; }
    else { await ring.turnOff(db, push); bellSays = "Alerts are off."; }
  } catch (e) { bellSays = "That didn't go through. Check your signal and try again."; }
  ringing = false; if (my === turn) redraw();
}
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", async e => { if (!data?.live) return; if (e.data?.bell === "look") { await open(); scrollTo(0, 0); } else if (e.data?.bell === "rang") { const my = turn; bellSays = "It came through."; await catchUp(my); if (my === turn) { tonight(); redraw(); } } });
addEventListener("keydown", e => { if (box.querySelector(".pad") && !e.metaKey && !e.ctrlKey) { if (/^\d$/.test(e.key)) key(e.key); else if (e.key === "Backspace") key("Del"); } });
addEventListener("hashchange", () => { want = ""; open(); });
let left = 0; document.addEventListener("visibilitychange", () => { if (document.hidden) left = Date.now(); else if (data && !data.example && left && Date.now() - left > 6e4) open(); });   /* back after a while: fresh numbers, and a card turned off closes */
open();
