/* Cage Night's front door. Nothing of the app loads until Google says who this is.
   Who counts as the owner is decided by the Toolbox's Firestore rules (only the owner can read profile/me),
   the same check the App Store's owner view uses, so nothing here names anyone.
   A guest comes in by a second door, on a separate project whose rules open one empty line, door/cage, and nothing else
   for them. So a guest never signs in to the Toolbox, and no other private app knows that account.
   Players and hits stay in this phone's own storage. They are never sent anywhere. */
(() => {
  const get = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
  const OWN = { app: "[DEFAULT]", key: "cagenight.gate", line: "profile/me", cfg: { apiKey: "AIzaSyDT_wGN93U4oM70orIU8flSAnvXHApqW2A", authDomain: "nates-toolbox.firebaseapp.com", projectId: "nates-toolbox", storageBucket: "nates-toolbox.firebasestorage.app", messagingSenderId: "567737923830", appId: "1:567737923830:web:b597b5d71e7c7a73c4d4d7" } };
  const GUEST = { app: "door", key: "cagenight.gate.guest", line: "door/cage", cfg: { apiKey: "AIzaSyBUW4xdrFvCfzQE5Zh2CjoR2KzpWVo2bdc", authDomain: "cagenight-cards.firebaseapp.com", projectId: "cagenight-cards", appId: "1:194820824946:web:b994bbabcd7710c77947eb" } };
  /* At its own address (NEW) there is one door for everyone, the guest one, and the server also says whether this is the owner:
     only the owner can read door/owner. At the old address the guest link ends in #guest, and a phone the owner already uses ignores it. */
  const NEW = "https://cagenight.web.app", OLD = "https://natesteele888.github.io", home = location.origin === NEW;
  const DOOR = "cagenight.door", ROLE = "cagenight.role", SITE = location.origin + location.pathname, plain = location.href.split("#")[0];
  if (location.hash === "#guest") { if (!home && !get(OWN.key)) put(DOOR, "guest"); history.replaceState(null, "", plain); }
  const guest = home || get(DOOR) === "guest", D = home ? { ...GUEST, key: "cagenight.gate" } : guest ? GUEST : OWN;
  const apple = /iPhone|iPad/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, hasBT = !!(navigator.bluetooth && navigator.bluetooth.requestDevice);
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
    if (guest) more((apple ? `<button id="usecode">${hasBT ? "Use a code from Safari" : "Use a code"}</button>` : "") + (home ? "" : `<button id="other" class="link">Not a guest? Go to the main sign-in</button>`));
    else more(`<button id="other" class="link">Invited as a guest?</button>`);
    on("usecode", askCode); on("other", () => { put(DOOR, guest ? "" : "guest"); location.reload(); });
  }
  function open() {
    if (!opening) opening = (async () => {
      for (const f of ["r10.js", "fake-r10.js", "app.js"]) await script(f);
      inside = true; $("#gate").remove();
    })().catch(() => { opening = null; gate("The app didn't finish loading. Close it and open it again."); });
    return opening;
  }
  function lock() { saved(""); if (inside) location.reload(); }

  const role = f => store(f).doc("door/owner").get({ source: "server" }).then(() => "owner", e => { if (e && e.code === "permission-denied") return "guest"; throw e; });
  /* The server decides. Only an account its rules allow can make this read. */
  async function check(user) {
    const f = await fb();
    if (trading) return;                     // a code is being traded in: enter() checks once it's done
    if (!user) { lock(); gate(refused ? NOPE : ""); refused = false; return; }
    const known = saved() === user.uid, here = guest && apple && !hasBT;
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
        fresh = false; gate(guest && apple && hasBT ? "Google's sign-in didn't finish in this browser. Use a code from Safari instead." : /popup-blocked/.test(c) ? "This browser blocked Google's sign-in. Allow pop-ups for this page and try again." : /popup-closed|cancelled-popup/.test(c) ? "" : "Sign-in didn't finish. Try again.");
      }
    } catch (e) { gate(FAR); }
    b.disabled = false;
  }

  /* On an iPhone, Safari can sign in but has no Bluetooth, and the browser with Bluetooth may not show Google's sign-in.
     So Safari, signed in, makes a code that works once within 10 minutes, and the other browser trades it for its own way in. */
  const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function handOff() {
    if (inside || handing) return; handing = true; $("#gate").hidden = false; $("#signin").hidden = true; $("#gatemsg").textContent = "You're in. The R10 needs Bluetooth, so one more step.";
    more(`<ol><li>Get <a href="https://apps.apple.com/app/id1492822055" target="_blank" rel="noopener">Bluefy</a>, a free browser, from the App Store.</li><li>Open this same page in it: <button id="copylink">Copy the link</button></li><li>There, tap Use a code from Safari and type the code from the button below.</li></ol><button id="mint" class="go">Make a code</button><p id="codebox" role="status"></p><button id="anyway" class="link">Just look around here, with no R10</button>`);
    on("copylink", async () => { try { await navigator.clipboard.writeText((home ? SITE : SITE + "#guest")); $("#copylink").textContent = "Copied"; } catch (e) { $("#codebox").textContent = (home ? SITE : SITE + "#guest"); } });
    on("anyway", open);
    on("mint", async () => {
      const b = $("#mint"), c = Array.from(crypto.getRandomValues(new Uint8Array(8)), x => CHARS[x % 32]).join(""); b.disabled = true;
      try { const f = await fb(); await store(f).doc("pass/" + c).set({ at: f.firestore.FieldValue.serverTimestamp() }); $("#codebox").innerHTML = `<b class="code">${c.slice(0, 4)}-${c.slice(4)}</b><br>Works once, for 10 minutes.`; b.textContent = "Make another"; }
      catch (e) { $("#codebox").textContent = FAR; }
      b.disabled = false;
    });
  }
  function askCode() {
    $("#signin").hidden = true; $("#gatemsg").textContent = "Open this page in Safari, sign in there, and tap Make a code. Then type it here.";
    more(`<form id="codeform"><input id="code" aria-label="Code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="11" placeholder="ABCD-2345"><button class="go">Open Cage Night</button></form><button id="other" class="link">Back to Google sign-in</button>`);
    on("other", () => gate()); $("#code").focus();
    $("#codeform").onsubmit = e => { e.preventDefault(); e.stopPropagation(); enter($("#code").value); };
  }
  async function enter(text) {
    const c = String(text).toUpperCase().replace(/[^A-Z0-9]/g, ""), b = $("#codeform button");
    if (!/^[A-HJ-NP-Z2-9]{8}$/.test(c)) { $("#gatemsg").textContent = "That's not a whole code. It has 8 letters and numbers."; return; }
    b.disabled = true; trading = true;
    try {
      const f = await fb(), a = auth(f), u = a.currentUser && a.currentUser.isAnonymous ? a.currentUser : (await a.signInAnonymously()).user, s = store(f), all = s.batch();
      all.set(s.doc("let/" + u.uid), { pass: c, at: f.firestore.FieldValue.serverTimestamp() }); all.delete(s.doc("pass/" + c)); await all.commit();
      trading = false; await check(u);
    } catch (e) { trading = false; $("#gatemsg").textContent = e && e.code === "permission-denied" ? "That code didn't work. Codes last 10 minutes and work once, so make a new one in Safari." : FAR; }
    if (b) b.disabled = false;
  }

  async function start() {
    try {
      const f = await fb(); if (!guest) auth(f).getRedirectResult().catch(() => {});
      auth(f).onAuthStateChanged(check);
    } catch (e) { saved() && !(guest && apple && !hasBT) ? open() : gate(FAR); }   // sign-in can't load without signal: an account that got in before still gets in
  }
  window.cageGate = { NEW, OLD, home, get guest() { return home ? get(ROLE) !== "owner" : guest; }, out: async () => { saved(""); put(ROLE, ""); try { await auth(await fb()).signOut(); } catch (e) {} location.reload(); } };
  $("#signin").onclick = signIn;
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  start();
})();
