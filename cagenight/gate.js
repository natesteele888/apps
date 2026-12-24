/* Cage Night's front door. Nothing of the app loads until Google says who this is.
   Who counts as the owner is decided by the Toolbox's Firestore rules (only the owner can read profile/me),
   the same check the App Store's owner view uses, so nothing here names anyone.
   Players and hits stay in this phone's own storage. They are never sent anywhere. */
(() => {
  const FB_CFG = { apiKey: "AIzaSyDT_wGN93U4oM70orIU8flSAnvXHApqW2A", authDomain: "nates-toolbox.firebaseapp.com", projectId: "nates-toolbox", storageBucket: "nates-toolbox.firebasestorage.app", messagingSenderId: "567737923830", appId: "1:567737923830:web:b597b5d71e7c7a73c4d4d7" };
  const FB = "https://www.gstatic.com/firebasejs/11.6.0/", KEY = "cagenight.gate", $ = s => document.querySelector(s);
  const saved = v => { try { if (v === undefined) return localStorage.getItem(KEY) || ""; v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} return ""; };
  const script = u => new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); no(new Error("load " + u)); }; document.head.appendChild(s); });
  const HELLO = "This one is private. Sign in to open it.", NOPE = "That account can't open this.", FAR = "Can't reach Google right now. Check your signal and try again.";
  let fbP = null, inside = false, opening = null, fresh = false, refused = false;

  const fb = () => fbP || (fbP = (async () => {
    if (!window.firebase) await script(FB + "firebase-app-compat.js");
    if (!firebase.auth) await script(FB + "firebase-auth-compat.js");
    if (!firebase.firestore) await script(FB + "firebase-firestore-compat.js");
    if (!firebase.apps.length) firebase.initializeApp(FB_CFG);
    return firebase;
  })().catch(e => { fbP = null; throw e; }));

  function gate(msg) { if (inside) return; $("#gate").hidden = false; $("#gatemsg").textContent = msg || HELLO; $("#signin").hidden = $("#signin").disabled = false; }
  function open() {
    if (!opening) opening = (async () => {
      for (const f of ["r10.js", "fake-r10.js", "app.js"]) await script(f);
      inside = true; $("#gate").remove();
    })().catch(() => { opening = null; gate("The app didn't finish loading. Close it and open it again."); });
    return opening;
  }
  function lock() { saved(""); if (inside) location.reload(); }

  /* The server decides. Only the owner's account is allowed to make this read. */
  async function check(user) {
    const f = await fb();
    if (!user) { lock(); gate(refused ? NOPE : ""); refused = false; return; }
    const known = saved() === user.uid;
    if (known) open();                       // this account got in before on this phone, so no signal is needed at the cage
    try { await f.firestore().doc("profile/me").get({ source: "server" }); saved(user.uid); await open(); }
    catch (e) {
      if (e && e.code === "permission-denied") { lock(); gate(NOPE); if (fresh) { refused = true; f.auth().signOut().catch(() => {}); } }   // only undo a sign-in made here
      else if (!known) gate(FAR);
    }
    fresh = false;
  }
  async function signIn() {
    const b = $("#signin"); b.disabled = true;
    try {
      const f = await fb(), p = new f.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); fresh = true;
      try { const was = f.auth().currentUser, r = await f.auth().signInWithPopup(p); if (was && r && r.user && was.uid === r.user.uid) check(r.user); }   // same account again: no change event comes
      catch (e) {
        const c = (e && e.code) || "";
        if (/popup-blocked|operation-not-supported/.test(c)) return void f.auth().signInWithRedirect(p);
        fresh = false; gate(/popup-closed|cancelled-popup/.test(c) ? "" : "Sign-in didn't finish. Try again.");
      }
    } catch (e) { gate(FAR); }
    b.disabled = false;
  }
  async function start() {
    try {
      const f = await fb(); f.auth().getRedirectResult().catch(() => {});
      f.auth().onAuthStateChanged(check);
    } catch (e) { saved() ? open() : gate(FAR); }   // sign-in can't load without signal: an account that got in before still gets in
  }
  window.cageGate = { out: async () => { saved(""); try { await (await fb()).auth().signOut(); } catch (e) {} location.reload(); } };
  $("#signin").onclick = signIn;
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  start();
})();
