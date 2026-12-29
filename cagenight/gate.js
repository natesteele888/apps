/* Cage Night's front door. Nothing of the app loads until Google says who this is.
   Who counts as the owner is decided by the Toolbox's Firestore rules (only the owner can read profile/me),
   the same check the App Store's owner view uses, so nothing here names anyone.
   A guest comes in by a second door, on a separate project whose rules open one empty line, door/cage, and nothing else
   for them. So a guest never signs in to the Toolbox, and no other private app knows that account.
   Players and hits stay in this phone's own storage. Only a team someone shares goes online, to that same second project. */
(() => {
  const get = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
  const OWN = { app: "[DEFAULT]", key: "cagenight.gate", line: "profile/me", cfg: { apiKey: "AIzaSyDT_wGN93U4oM70orIU8flSAnvXHApqW2A", authDomain: "nates-toolbox.firebaseapp.com", projectId: "nates-toolbox", storageBucket: "nates-toolbox.firebasestorage.app", messagingSenderId: "567737923830", appId: "1:567737923830:web:b597b5d71e7c7a73c4d4d7" } };
  const GUEST = { app: "door", key: "cagenight.gate.guest", line: "door/cage", cfg: { apiKey: "AIzaSyBUW4xdrFvCfzQE5Zh2CjoR2KzpWVo2bdc", authDomain: "cagenight-cards.firebaseapp.com", projectId: "cagenight-cards", appId: "1:194820824946:web:b994bbabcd7710c77947eb" } };
  /* At its own address (NEW) there is one door for everyone, the guest one, and the server also says whether this is the owner:
     only the owner can read door/owner. At the old address the guest link ends in #guest, and a phone the owner already uses ignores it. */
  const NEW = "https://cagenight.web.app", OLD = "https://natesteele888.github.io", home = location.origin === NEW;
  const DOOR = "cagenight.door", ROLE = "cagenight.role", SITE = location.origin + location.pathname, plain = location.href.split("#")[0];
  if (/^#in=/.test(location.hash) && !home && !get(OWN.key)) put(DOOR, "guest");
  if (location.hash === "#guest") { if (!home && !get(OWN.key)) put(DOOR, "guest"); history.replaceState(null, "", plain); }
  const guest = home || get(DOOR) === "guest", D = home ? { ...GUEST, key: "cagenight.gate" } : guest ? GUEST : OWN;
  const apple = /iPhone|iPad/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, hasBT = () => !!(navigator.bluetooth && navigator.bluetooth.requestDevice);
  /* A link that ends in #kids is only for looking at the kids' numbers. It opens right in Safari or Chrome after the same sign-in, with no trip to Bluefy, which is only for the R10. */
  const looking = home && location.hash === "#kids", needsBluefy = () => guest && apple && !hasBT() && !looking;
  if (apple) put("nate.install.later:" + location.pathname.split("/").slice(0, 3).join("/"), String(Date.now()));   // a home screen copy on an iPhone opens without Bluetooth, so don't offer one

  const FB = "https://www.gstatic.com/firebasejs/11.6.0/", $ = s => document.querySelector(s);
  const saved = v => v === undefined ? get(D.key) : put(D.key, v);
  const script = u => new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); no(new Error("load " + u)); }; document.head.appendChild(s); });
  const HELLO = home ? "This one is private. Sign in with the Google account that was let in." : guest ? "Sign in with the Google account you were invited with." : "This one is private. Sign in to open it.", NOPE = "That account can't open this.", FAR = "Can't reach Google right now. Check your signal and try again.";
  let fbP = null, inside = false, opening = null, fresh = false, refused = false, handing = false, trading = false;

  const fb = () => fbP || (fbP = (async () => {
    if (!window.firebase) await script(FB + "firebase-app-compat.js");
    if (!firebase.auth) await script(FB + "firebase-auth-compat.js");
    if (!firebase.firestore) await script(FB + "firebase-firestore-compat.js");
    if (guest) { if (!firebase.apps.some(a => a.name === D.app)) firebase.initializeApp(D.cfg, D.app); }
    else if (!firebase.apps.length) firebase.initializeApp(D.cfg);
    return firebase;
  })().catch(e => { fbP = null; throw e; }));
  const auth = f => guest ? f.app(D.app).auth() : f.auth(), store = f => guest ? f.app(D.app).firestore() : f.firestore();

  const more = html => { const m = $("#gatemore"); if (m) m.innerHTML = html || ""; };
  const on = (id, fn) => { const b = $("#" + id); if (b) b.onclick = fn; };
  function gate(msg) {
    if (inside) return; $("#gate").hidden = false; $("#gatemsg").textContent = msg || HELLO; $("#signin").hidden = $("#signin").disabled = false;
    if (guest) more((apple ? `<button id="usecode">${hasBT() ? "Use a code from Safari" : "Use a code"}</button>` : "") + (home ? "" : `<button id="other" class="link">Not a guest? Go to the main sign-in</button>`));
    else more(`<button id="other" class="link">Invited as a guest?</button>`);
    on("usecode", askCode); on("other", () => { put(DOOR, guest ? "" : "guest"); location.reload(); });
  }
  function open() {
    if (!opening) opening = (async () => {
      await script("tour.js").catch(() => {});   // only a how-to video, so the app opens without it
      for (const f of ["r10.js", "fake-r10.js", "teams.js", "app.js"]) await script(f);
      inside = true; $("#gate").remove();
    })().catch(() => { opening = null; gate("The app didn't finish loading. Close it and open it again."); });
    return opening;
  }
  function lock() { saved(""); if (inside) location.reload(); }

  const role = f => store(f).doc("door/owner").get({ source: "server" }).then(() => "owner", e => { if (e && e.code === "permission-denied") return "guest"; throw e; });
  /* The server decides. Only an account its rules allow can make this read. */
  async function check(user) {
    const f = await fb();
    if (carried && carry(user)) return;
    if (trading) return;                     // a code is being traded in: enter() checks once it's done
    if (!user) { lock(); gate(refused ? NOPE : ""); refused = false; return; }
    const known = saved() === user.uid, here = needsBluefy();
    if (known && !here) open();              // this account got in before on this phone, so no signal is needed at the cage
    try { await store(f).doc(D.line).get({ source: "server" }); if (home) put(ROLE, await role(f)); saved(user.uid); here ? handOff() : await open(); }
    catch (e) {
      if (e && e.code === "permission-denied") { lock(); gate(user.isAnonymous ? "" : NOPE); if (fresh) { refused = true; auth(f).signOut().catch(() => {}); } }   // only undo a sign-in made here
      else if (known && here) handOff();
      else if (!known) gate(FAR);
    }
    fresh = false;
  }
  async function signIn() {
    const b = $("#signin"); b.disabled = true;
    try {
      const f = await fb(), p = new f.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); fresh = true;
      try { const was = auth(f).currentUser, r = await auth(f).signInWithPopup(p); if (was && r && r.user && was.uid === r.user.uid) check(r.user); }   // same account again: no change event comes
      catch (e) {
        const c = (e && e.code) || "";
        if (/popup-blocked|operation-not-supported/.test(c) && !guest) return void auth(f).signInWithRedirect(p);
        fresh = false; gate(guest && apple && hasBT() ? "Google's sign-in didn't finish in this browser. Use a code from Safari instead." : /popup-blocked/.test(c) ? "This browser blocked Google's sign-in. Allow pop-ups for this page and try again." : /popup-closed|cancelled-popup/.test(c) ? "" : "Sign-in didn't finish. Try again.");
      }
    } catch (e) { gate(FAR); }
    b.disabled = false;
  }

  /* On an iPhone, Safari can sign in but has no Bluetooth, and Bluefy, the browser with Bluetooth, may not show Google's sign-in.
     So Safari, signed in, opens Bluefy itself with a code in the link. The code works once within 10 minutes, and Bluefy trades it
     for its own way in as soon as the page opens, so there is nothing to type or paste. It sits after the #, which browsers never
     send to a server, and comes out of the address once it's used. One big button at a time. Typing the code is the way round. */
  const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", STEP = "cagenight.bluefy", TAG = "#in=";
  const linkFor = c => SITE + TAG + c;
  let code = "", madeAt = 0, spent = false, making = null, carried = "";
  const takeCarried = () => { const m = location.hash.match(/^#in=([A-Z0-9]{8})$/); if (!m) return ""; history.replaceState(null, "", plain); return m[1]; };
  function mint() {
    if (code && !spent && Date.now() - madeAt < 4 * 6e4) return Promise.resolve(code);
    return making || (making = (async () => {
      const c = Array.from(crypto.getRandomValues(new Uint8Array(8)), x => CHARS[x % 32]).join(""), f = await fb();
      await store(f).doc("pass/" + c).set({ at: f.firestore.FieldValue.serverTimestamp() }); code = c; madeAt = Date.now(); spent = false; return c;
    })().finally(() => making = null));
  }
  function handOff() {
    if (inside || handing) return; handing = true; $("#gate").hidden = false; $("#signin").hidden = true; get(STEP) ? toBluefy() : getBluefy();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && !inside && $("#openb")) ready(); });
  }
  function getBluefy() {
    $("#gatemsg").textContent = "You're in. The R10 only works through a free app called Bluefy, so get that first.";
    more(`<a id="getb" class="go" href="https://apps.apple.com/app/id1492822055">Get Bluefy</a><p>Once it's on your phone, come back here.</p><button id="haveb" class="link">I have it already</button>`);
    const next = () => { put(STEP, "1"); toBluefy(); };
    on("getb", () => { put(STEP, "1"); setTimeout(next, 800); }); on("haveb", next);   // a moment, so the App Store opens before the button under the finger changes
  }
  function toBluefy() {
    $("#gatemsg").textContent = "Now tap the button. If your iPhone asks to open Bluefy, tap Open.";
    more(`<a id="openb" class="go">Open Cage Night</a><p id="codebox" role="status"></p><button id="stuck" class="link">It didn't open</button>`);
    on("openb", async e => { if (!code || spent || Date.now() - madeAt > 9 * 6e4) { e.preventDefault(); if (await ready()) location.href = $("#openb").href; } setTimeout(() => { spent = true; }, 0); });
    on("stuck", stuck); ready();
  }
  async function ready() {
    try { const c = await mint(), b = $("#openb"); if (b) b.href = "bluefy://open?url=" + encodeURIComponent(linkFor(c)); if ($("#codebox") && $("#codebox").textContent === FAR) $("#codebox").textContent = ""; if ($("#shown")) $("#shown").textContent = c.slice(0, 4) + "-" + c.slice(4); return true; }
    catch (e) { if ($("#codebox")) $("#codebox").textContent = FAR; return false; }
  }
  function stuck() {
    $("#gatemsg").textContent = "No Bluefy yet? Get it first. If you have it, copy the link, open Bluefy and paste it at the top.";
    more(`<button id="copylink" class="go">Copy the link</button><a id="getb" class="link" href="https://apps.apple.com/app/id1492822055">Get Bluefy</a><p id="codebox" role="status"></p><p>If it asks for a code: <b id="shown" class="code"></b></p><button id="back" class="link">Back</button><button id="anyway" class="link">Just look around here, with no R10</button>`);
    on("copylink", async () => { try { if (!code || spent) await ready(); await navigator.clipboard.writeText(linkFor(code)); $("#copylink").textContent = "Copied"; } catch (e) { $("#codebox").textContent = code ? linkFor(code) : FAR; } });
    on("back", toBluefy); on("anyway", open); ready();
  }
  function askCode() {
    $("#signin").hidden = true; $("#gatemsg").textContent = "Open this page in Safari and sign in there. It opens Bluefy for you. If it doesn't, tap It didn't open there, and type its code here.";
    more(`<form id="codeform"><input id="code" aria-label="Code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="11" placeholder="ABCD-2345"><button class="go">Open Cage Night</button></form><button id="other" class="link">Back to Google sign-in</button>`);
    on("other", () => gate()); $("#code").focus();
    $("#codeform").onsubmit = e => { e.preventDefault(); e.stopPropagation(); enter($("#code").value); };
  }
  async function enter(text) {
    const c = String(text).toUpperCase().replace(/[^A-Z0-9]/g, ""), b = $("#codeform button");
    if (!/^[A-HJ-NP-Z2-9]{8}$/.test(c)) { $("#gatemsg").textContent = "That's not a whole code. It has 8 letters and numbers."; return; }
    if (b) b.disabled = true; trading = true;
    try {
      const f = await fb(), a = auth(f), u = a.currentUser && a.currentUser.isAnonymous ? a.currentUser : (await a.signInAnonymously()).user, s = store(f), all = s.batch();
      all.set(s.doc("let/" + u.uid), { pass: c, at: f.firestore.FieldValue.serverTimestamp() }); all.delete(s.doc("pass/" + c)); await all.commit();
      trading = false; await check(u);
    } catch (e) {
      trading = false; const old = e && e.code === "permission-denied";
      if (b) { $("#gatemsg").textContent = old ? "That code didn't work. Codes last 10 minutes and work once, so get a new one in Safari." : FAR; b.disabled = false; }
      else if (old) gate("That link was already used, or it's more than 10 minutes old. Go back to Safari and tap Open Cage Night again.");
      else { gate(FAR); $("#signin").hidden = true; more(`<button id="again" class="go">Try again</button>`); on("again", () => { more(""); $("#gatemsg").textContent = "Letting you in"; enter(c); }); }
    }
  }
  /* The link Safari opened Bluefy with. A browser that is in already just opens; Safari itself, or a computer, has no use for the code. */
  function carry(user) {
    const c = carried; carried = ""; if (!c || !apple || !hasBT() || inside || user && saved() === user.uid) return false;
    $("#gate").hidden = false; $("#signin").hidden = true; more(""); $("#gatemsg").textContent = "Letting you in"; enter(c); return true;
  }

  async function start() {
    /* Wi-Fi that's connected but goes nowhere never answers and never fails. An account that got in before gets in after a few seconds, the same as with no signal. */
    if (saved() && !needsBluefy()) setTimeout(() => { if (!inside && !opening && !trading && !carried && saved()) open(); }, 6000);
    carried = takeCarried(); window.addEventListener("hashchange", async () => { const c = takeCarried(); if (c && !inside && !trading) { carried = c; const f = await fb().catch(() => null); if (f) carry(auth(f).currentUser); } });
    try {
      const f = await fb(); if (!guest) auth(f).getRedirectResult().catch(() => {});
      auth(f).onAuthStateChanged(check);
    } catch (e) { saved() && !needsBluefy() ? open() : gate(FAR); }   // sign-in can't load without signal: an account that got in before still gets in
  }
  /* For shared teams, at the new address only: the storage, as whoever is signed in. The storage's own rules decide what they can see. */
  const cloud = async () => {
    const f = await fb(), a = auth(f); if (!a.currentUser) await new Promise(ok => { const off = a.onAuthStateChanged(() => { setTimeout(() => off && off(), 0); ok(); }); });
    if (!a.currentUser) throw new Error("not signed in"); return { fs: store(f), stamp: () => f.firestore.FieldValue.serverTimestamp(), at: ms => f.firestore.Timestamp.fromMillis(ms) };
  };
  window.cageGate = { NEW, OLD, home, cloud: home ? cloud : null, get guest() { return home ? get(ROLE) !== "owner" : guest; }, out: async () => { saved(""); put(ROLE, ""); try { await auth(await fb()).signOut(); } catch (e) {} location.reload(); } };
  $("#signin").onclick = signIn;
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  start();
})();
