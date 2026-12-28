/* Kids' own pages, on the coach's phone. Cage Night loads this when it is first needed, and works the same without it. */
import { initializeApp } from "firebase/app"; import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth"; import { getFirestore } from "firebase/firestore/lite";
import qrcode from "qrcode-generator"; import { newCode, newPin, shortName, nightsOf, sendCard, eraseCard, strays } from "./cloud.js";
const HOME = "https://cagenight-cards.web.app/", CONFIG = { apiKey: "AIzaSyBUW4xdrFvCfzQE5Zh2CjoR2KzpWVo2bdc", authDomain: "cagenight-cards.firebaseapp.com", projectId: "cagenight-cards", appId: "1:194820824946:web:b994bbabcd7710c77947eb" };
const NOTE = `Batting cage stats for your player

We track swings at the cage with a radar: how hard the ball was hit, its angle, its direction and about how far it would go. With your OK, your player gets a card and a PIN to see their own numbers on a phone.

What's kept online: first name and last initial (or a nickname), the level they play at if we add it, those numbers and the date. Nothing else about your child, and it isn't shown to other families, sold or used for ads. Here is a made-up example: ${HOME}#example

Say the word any time and it's erased. Saying no is fine. Your player still hits like everyone else.`;
/* What a coach texts to ask first. Nothing here is sent by the app: it only fills in a text for the coach to send. */
const first = p => String(p.name).trim().split(/\s+/)[0];
const ASK = n => `Hey, can I send you ${n}'s hitting stats from the cage? It's a private page that only opens with a PIN. What's kept online is a first name and last initial, the level they play at if we add it, the hit numbers and the dates, nothing else, and it's erased any time you say so. Here's what one looks like, with a made-up kid: ${HOME}#example`;
const TELL = (p, day) => `Hit night stats for ${first(p)}, ${nice(day)}:\n${link(p.web)}.${day}\nIt asks for ${first(p)}'s PIN. Other nights are in there too.`;
let H, cloud = null, busy = "", bad = "", good = "", sure = null, extra = [], view = null;
/* The real storage. The tests put a made-up one in its place. */
function online() {
  const app = initializeApp(CONFIG, "cards"), auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver });
  return { db: getFirestore(app), who: () => auth.currentUser, async in() { const g = new GoogleAuthProvider(); g.setCustomParameters({ prompt: "select_account" }); await signInWithPopup(auth, g); }, out: () => signOut(auth) };
}
const link = w => HOME + "#" + w.c, today = () => new Date().toLocaleDateString("en-CA"), nice = d => new Date(d + "T12:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
const kids = () => H.db().players, kid = id => kids().find(p => p.id === id), hits = p => H.of(p.id), gone = () => H.db().gone || [];
const waits = p => { const w = p.web; return !w ? "" : w.need ? "need" : hits(p).length !== w.sentN ? "new" : ""; };
const state = p => { const w = p.web, n = hits(p).length - (w?.sentN || 0); return !w ? "Nothing online" : !w.sent ? "Card made, not online yet" : w.need ? (w.on ? "A change is waiting to be sent" : "Not off yet: tap Send") : !w.on ? "Card is off" : n ? `Online, ${n > 0 ? `${n} new ${n === 1 ? "hit" : "hits"} to send` : "changes to send"}` : `Online, sent ${nice(w.sent)}`; };

export function html() {
  const list = kids(), on = list.filter(p => p.web), todo = on.filter(waits).length + gone().length, e = H.esc;
  return `<h2>Kids' own pages</h2><p class="dim">Each kid gets a card with a square to scan and a PIN, and sees only their own hits. Nothing about a kid goes online until you mark that a parent said yes.</p>
  <div class="row"><button data-card="note">Copy the note for parents</button><button data-card="example">See an example page</button></div>
  ${list.map(p => `<div class="row kid"><b>${e(p.name)} <span class="dim small">${state(p)}</span></b><button data-card="${p.web ? "open" : "yes"}|${p.id}">${p.web ? "Card" : "A parent said yes"}</button></div>`).join("") || `<p class="dim">Add your players on the Team screen first.</p>`}
  ${gone().length && !busy ? `<p class="dn">${gone().length === 1 ? "One erased card is" : gone().length + " erased cards are"} still online. Tap Send to finish.</p>` : ""}
  ${bad ? `<div class="msg" role="alert"><b>Not sent</b>${bad}</div>` : good ? `<div class="msg ok" role="status">${good}</div>` : ""}
  ${on.length || gone().length ? `<div class="row"><button class="${todo ? "go" : ""}" data-card="send" ${busy ? "disabled" : ""}>${busy || (todo ? "Send to the cards" : "Send again")}</button> ${on.length ? `<button data-card="print">Print the cards</button>` : ""}</div>` : ""}
  ${extra.length ? `<div class="msg"><b>${extra.length === 1 ? "One card is" : extra.length + " cards are"} online that this phone doesn't know</b>That can happen after a new phone or a cleared browser. Load your backup on the Team screen, or erase ${extra.length === 1 ? "it" : "them"}.<p><button class="warn" data-card="extra">${sure === "extra" ? "Tap again to erase for good" : "Erase from online"}</button></p></div>` : ""}`;
}
const grid = c => { const q = qrcode(0, "M"); q.addData(HOME + "#" + c); q.make(); return q; };
function square(c) { const q = grid(c), n = q.getModuleCount(); let d = ""; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`; return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="Square to scan"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#0a1628" d="${d}" shape-rendering="crispEdges"/></svg>`; }

function yesSheet(p) {
  const from = view; view = null;
  const w = p.web, e = H.esc;
  H.sheet(`<h2 style="margin-top:0">${w ? "Name on the page" : `Did a parent say yes for ${e(p.name)}?`}</h2>${w ? "" : `<p>Their hits, the dates and the name below go online, behind the card and its PIN${p.level ? `, with the level, ${e(p.level)}` : ""}. No age and no birth date.</p>`}<label><span>Name to show: first name and last initial, or a nickname</span><input id="who" maxlength="20" required autocomplete="off" value="${e(w ? w.who : shortName(p.name))}"></label>${H.btns(w ? "Save" : "Yes, a parent agreed")}`, () => {
    const who = shortName(H.$("#who").value); if (!who) return;
    if (w) { w.who = who; w.need = true; } else p.web = { yes: today(), who, c: newCode(), pin: newPin(), on: true, fresh: true, need: true };
    good = bad = ""; H.save(); H.draw(); from ? from() : cardSheet(p);
  });
}
function cardSheet(p) {
  view = null;
  const w = p.web, e = H.esc, b = (k, t, c = "") => `<button type="button" class="${c}" data-card="${k}|${p.id}" ${busy ? "disabled" : ""}>${t}</button>`;
  H.sheet(`<h2 style="margin-top:0">${e(w.who)}</h2><p class="dim">${state(p)}. A parent said yes ${nice(w.yes)}.</p>${bad ? `<div class="msg" role="alert"><b>Not sent</b>${bad}</div>` : ""}
  <div class="card2">${square(w.c)}<div><span class="dim">PIN</span><strong>${w.pin}</strong><span class="dim small">Tell them the PIN. It isn't printed on the card.</span></div></div>
  <div class="row">${waits(p) || !w.sent ? b("one", busy || (w.sent ? "Send this one" : "Put it online"), "go") : ""}${b("pic", "Share the card")}${b("link", "Copy the link")}</div>
  <div class="two">${b("pin", sure === "pin" + p.id ? "Tap again: old PIN stops working" : "New PIN")}${b("new", sure === "new" + p.id ? "Tap again: old card stops working" : "New card")}${b("onoff", w.on ? "Turn off" : "Turn on")}${b("name", "Change name")}</div>
  <div class="row">${b("erase", sure === "erase" + p.id ? "Tap again to erase it for good" : "Erase it from online", "warn")}<button type="button" data-act="shut">Close</button></div>`, H.shut);
}
const FAIL = { "permission-denied": "That Google account can't send. Use the one you open Cage Night with.", "auth/popup-closed-by-user": "The sign-in window was closed. Tap Send when you're ready.", "auth/cancelled-popup-request": "The sign-in window was closed. Tap Send when you're ready.", "auth/popup-blocked": "Chrome blocked the sign-in window. Allow pop-ups for this page, then tap Send." };
/* Sends what's waiting. `only` is one kid, right after a tap on their card. */
async function send(only) {
  if (busy) return; busy = "Sending..."; bad = good = ""; sure = null; const back = () => { H.draw(); if (H.$("#sheet").hidden) return; if (view) view(); else if (only && kid(only)?.web) cardSheet(kid(only)); }; back();
  let n = 0, c = null;
  try {
    cloud = cloud || online(); c = cloud; if (!c.who()) await c.in(); const base = H.db();
    for (const g of [...gone()]) { await eraseCard(c.db, g); base.gone = gone().filter(x => x !== g); H.save(); n++; }
    for (const p of kids().filter(p => p.web && (!only || p.id === only))) {
      const w = p.web, h = hits(p), was = JSON.stringify([w.pin, w.on, w.who, w.c]); w.tried = true; w.live = H.live ? H.live(p) : null; w.lvl = p.level || null; H.save(); await sendCard(c.db, w, nightsOf(h, H)); n++;
      if (p.web === w && JSON.stringify([w.pin, w.on, w.who, w.c]) === was) { w.fresh = w.need = false; w.sent = today(); w.sentN = h.length; H.save(); }
    }
    if (!only) extra = await strays(c.db, [...kids().map(p => p.web?.c), ...gone()].filter(Boolean));
    good = only === "none" ? "Erased from online." : only ? "Sent." : `Sent. ${kids().filter(p => p.web?.on).length} of ${kids().length} kids have a page.`;
  } catch (e) {
    const code = String(e?.code || "").replace("firestore/", ""); bad = FAIL[code] || "Couldn't get through. Check your signal and tap Send again. Nothing is lost."; if (code === "permission-denied") c?.out?.().catch?.(() => {}); H.log?.("Cards: " + (code || e?.message || e));
  }
  busy = ""; back();
}
/* A text for one kid's parent, with the link to that night. It's only offered once a parent has said yes and the page has the night's hits. */
const flows = p => { const w = p.web, l = H.live ? H.live(p) : null; return !!l && JSON.stringify(w.live || null) === JSON.stringify(l); };   /* on a shared team the hits reach the page by themselves */
const step = p => { const w = p.web; return !w ? "ask" : !w.on ? "off" : !w.sent || w.need || waits(p) === "new" && !flows(p) ? "send" : "text"; };
const SAYS = { ask: "No parent's yes yet", off: "Page is off", send: "Page needs the new hits", text: "Ready to text" };
export function text(id, day, many) {
  const p = kid(id), e = H.esc; if (!p) return; view = () => text(id, day, many); const w = p.web, n = e(first(p)), k = step(p), b = (a, t, c = "") => `<button type="button" class="${c}" data-card="${a}|${p.id}|${day}" ${busy ? "disabled" : ""}>${t}</button>`;
  const body = k === "ask" ? `<h2 style="margin-top:0">Ask ${n}'s parent first</h2><p>Here's a text that asks. Nothing about ${n} goes online until you tap that they said yes.</p><div class="note2">${e(ASK(first(p)))}</div><div class="row">${b("asktext", "Text it", "go")}${b("askcopy", "Copy it")}</div><div class="row">${b("yes", "They said yes")}</div>`
    : k === "off" ? `<h2 style="margin-top:0">${n}'s page is off</h2><p>Turn it on under Kids' own pages, on Setup.</p>`
    : k === "send" ? `<h2 style="margin-top:0">Put ${n}'s hits on the page</h2><p>One tap, then the text is ready.</p>${bad ? `<div class="msg" role="alert"><b>Not sent</b>${bad}</div>` : ""}<div class="row">${b("one", busy || (w.sent ? "Update the page" : "Put the page online"), "go")}</div>`
    : `<h2 style="margin-top:0">${n}'s stats, ready to text</h2><div class="note2">${e(TELL(p, day)).replace(/\n/g, "<br>")}</div><div class="row">${b("telltext", "Text it", "go")}${b("tellcopy", "Copy it")}</div><p class="dim small">First time? ${n}'s PIN is <b>${w.pin}</b>. Tell them in person or on its own. It isn't in this text.</p>`;
  H.sheet(`${body}<div class="row">${many ? `<button type="button" data-card="list|*|${day}">Back to everyone</button>` : ""}<button type="button" data-act="shut">Close</button></div>`, H.shut);
}
/* Everybody who hit that night, one line each. */
export function list(day) {
  view = () => list(day); const e = H.esc, all = kids().filter(p => hits(p).some(h => H.date(h) === day));
  H.sheet(`<h2 style="margin-top:0">Stats for parents, ${nice(day)}</h2><p class="dim">Each parent gets only their own kid's page. You send every text yourself.</p>${all.map(p => `<div class="row kid"><b>${e(p.name)} <span class="dim small">${SAYS[step(p)]}</span></b><button type="button" class="${step(p) === "text" ? "go" : ""}" data-card="open1|${p.id}|${day}">${{ ask: "Ask first", off: "See", send: "Update", text: "Text it" }[step(p)]}</button></div>`).join("") || `<p class="dim">Nobody has a hit that night.</p>`}<div class="row"><button type="button" data-act="shut">Close</button></div>`, H.shut);
}
async function out(t, ok) { if (navigator.share) try { await navigator.share({ text: t }); return; } catch (e) { if (e?.name === "AbortError") return; } H.copy(t, ok); }
/* A picture of the card to text to a parent. The PIN is never on it. */
async function picture(p) {
  const w = p.web, cv = document.createElement("canvas"), g = cv.getContext("2d"), W = cv.width = 1050, T = cv.height = 600, F = "'Bebas Neue',Impact,sans-serif"; try { await document.fonts?.load(`90px ${F}`); } catch (e) {}
  g.fillStyle = "#0d1f3c"; g.fillRect(0, 0, W, T); g.fillStyle = "#2563eb"; g.fillRect(0, 0, W, 14); g.fillStyle = "#f5a623"; g.fillRect(0, T - 14, W, 14); const q = grid(w.c), n = q.getModuleCount(), S = Math.floor(440 / (n + 8)), B = S * (n + 8), X = W - B - 60, Y = T - B >> 1; g.fillStyle = "#fff"; g.fillRect(X, Y, B, B); g.fillStyle = "#0a1628"; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(X + (x + 4) * S, Y + (y + 4) * S, S, S);
  g.textBaseline = "alphabetic"; g.font = `52px ${F}`; g.fillStyle = "#fff"; g.fillText("CAGE ", 60, 120); g.fillStyle = "#f5a623"; g.fillText("NIGHT", 60 + g.measureText("CAGE ").width, 120); g.fillStyle = "#fff"; let z = 110; do g.font = `${z -= 4}px ${F}`; while (g.measureText(w.who.toUpperCase()).width > X - 100 && z > 30); g.fillText(w.who.toUpperCase(), 60, 310); g.font = "500 30px 'DM Sans',sans-serif"; g.fillStyle = "#b4c2da"; g.fillText("Scan it, type your PIN,", 60, 400); g.fillText("see your swings.", 60, 442);
  const blob = await new Promise(ok => cv.toBlob(ok, "image/png")); return H.share(`card-${w.who.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "player"}.png`, blob, "image/png");
}
function print() {
  const e = H.esc, on = kids().filter(p => p.web); let el = document.querySelector("#print"); if (!el) { el = document.createElement("div"); el.id = "print"; document.body.append(el); }
  el.innerHTML = `<div class="sheet2">${on.map(p => `<div class="pc"><div><em>CAGE <i>NIGHT</i></em><b>${e(p.web.who)}</b><span>Scan it, type your PIN, see your swings.</span></div>${square(p.web.c)}</div>`).join("")}</div><div class="pins"><h2>PINs, for you only</h2>${on.map(p => `<p><b>${e(p.web.who)}</b> ${p.web.pin}</p>`).join("")}</div>`;
  document.body.classList.add("printing"); const done = () => { document.body.classList.remove("printing"); el.innerHTML = ""; removeEventListener("afterprint", done); }; addEventListener("afterprint", done); window.print();
}
export function tap(v) {
  const [k, id, day] = v.split("|"), p = id && kid(id), w = p?.web, twice = () => { if (sure === k + (id || "")) { sure = null; return true; } sure = k + (id || ""); id ? cardSheet(p) : H.draw(); return false; };
  if (!["pin", "new", "erase", "extra"].includes(k)) sure = null;
  if (k === "list") return list(day);
  if (k === "note") return H.copy(NOTE, "Copied. Paste it in a text to each parent.");
  if (k === "example") return void window.open(HOME + "#example", "_blank", "noopener");
  if (k === "send") return send(); if (k === "print") return print();
  if (k === "extra") { if (twice()) { const d = H.db(); d.gone = [...new Set([...gone(), ...extra])]; extra = []; H.save(); return send(); } return; }
  if (!p) return; if (k === "open1") return text(id, day, true); if (k === "asktext") return out(ASK(first(p)), "Copied. Paste it in a text to the parent."); if (k === "askcopy") return H.copy(ASK(first(p)), "Copied. Paste it in a text to the parent.");
  if (k === "yes") return yesSheet(p); if (!w) return;
  if (k === "telltext" || k === "tellcopy") return step(p) !== "text" ? text(id, day) : k === "telltext" ? out(TELL(p, day), "Copied. Paste it in a text to the parent.") : H.copy(TELL(p, day), "Copied. Paste it in a text to the parent.");
  if (k === "open") { bad = good = ""; return cardSheet(p); } if (k === "name") return yesSheet(p); if (k === "one") return send(id); if (k === "pic") return picture(p); if (k === "link") return H.copy(link(w), "Copied. Whoever opens it still needs the PIN.");
  const change = (...x) => { Object.assign(w, ...x, { need: true }); H.save(); return w.sent ? send(id) : cardSheet(p); };
  if (k === "onoff") return change({ on: !w.on }); if (k === "pin") return twice() && change({ pin: newPin(w.pin), fresh: true });
  if (k === "new") { if (twice()) { const d = H.db(); if (w.tried) d.gone = [...gone(), w.c]; return change({ c: newCode(), pin: newPin(w.pin), fresh: true }); } return; }
  if (k === "erase" && twice()) { const d = H.db(); if (w.tried) d.gone = [...gone(), w.c]; delete p.web; H.save(); H.shut(); return w.tried ? send("none") : H.draw(); }
}
export function start(host, fake) { H = host; view = null; cloud = fake || null; busy = bad = good = ""; sure = null; extra = []; if (!fake) try { cloud = online(); } catch (e) { cloud = null; } }
