/* Read 20: optional Google sign-in and cloud backup.
   Reading never needs this. A parent signs in once in Settings; after that the log is merged with a copy in
   Firebase (nates-toolbox project, one document per signed-in account: r20_users/<uid>) so a lost, reset or new phone
   gets it all back. A family link lets two homes use one log: both phones sync with one shared document (r20_shared/<key>, the key is
   a long random code in the link) and each phone signs in with its own Google account. The merge only ever adds time, so two phones can't erase each other.
   The Firebase scripts load only when a parent has turned this on, so the app starts instantly and works offline.
   A short reader code (6 characters, r20_codes/<code>) stands in for a one-reader link so it can be typed: it works once,
   runs out after 24 hours and needs a Google sign-in to use (see the r20_codes rules).
   iPhone home-screen app: Google's sign-in pop-up can't report back there, and Firebase's own redirect loses its answer to
   Safari's storage rules (the answer is kept on firebaseapp.com, a different site). So there the app sends the phone to
   Google itself and Google hands the sign-in straight back to this page, which gives it to Firebase. */
(function () {
  "use strict";
  const CONFIG = { apiKey: "AIzaSyDT_wGN93U4oM70orIU8flSAnvXHApqW2A", authDomain: "nates-toolbox.firebaseapp.com", projectId: "nates-toolbox", storageBucket: "nates-toolbox.firebasestorage.app", messagingSenderId: "567737923830", appId: "1:567737923830:web:b597b5d71e7c7a73c4d4d7" };
  const V = "11.6.0", FLAG = "read20.cloud", COL = "r20_users", SHARED = "r20_shared", SHARE = "read20.share", PEND = "read20.joinPending", READERS = "read20.readers", KID = "read20.kid", PENDK = "read20.kidPending",
    PENDC = "read20.codePending", CODES = "r20_codes", MYCODES = "read20.myCodes", OAUTH = "read20.oauth", GCID = "read20.gcid";
  const CODE_A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", CODERE = /^[A-HJKMNP-Z2-9]{6}$/, CODE_MS = 24 * 3600 * 1000;
  const KEYRE = /^[a-z2-7]{20}$/, PEND_MS = 15 * 60 * 1000;
  const SCRIPTS = ["app", "auth", "firestore"].map(n => "https://www.gstatic.com/firebasejs/" + V + "/firebase-" + n + "-compat.js");
  const C = window.R20Core;
  const get = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
  const put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
  /* A join waiting on Google sign-in holds the code and when it was tapped. An abandoned one must not join this phone later, so it lapses. */
  const pendingKey = () => { const m = /^([a-z2-7]{20})\.(\d+)$/.exec(get(PEND)); return m && Date.now() - Number(m[2]) < PEND_MS ? m[1] : ""; };
  const pendingCode = () => { const m = /^([A-HJKMNP-Z2-9]{6})\.(\d+)$/.exec(get(PENDC)); return m && Date.now() - Number(m[2]) < PEND_MS ? m[1] : ""; };
  const pendingKid = () => { const m = /^([a-z2-7]{20})\.(\d+)$/.exec(get(PENDK)); return m && Date.now() - Number(m[2]) < PEND_MS ? m[1] : ""; };
  /* One reader per link: a parent's phone can hand a single reader to a child's own phone. The parent keeps {reader id: code}; the
     child's phone keeps {id, code} and then syncs ONLY that one reader's log (it never touches the family backup or other readers). */
  const readerMap = () => { try { const m = JSON.parse(get(READERS) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } };
  const kidInfo = () => { try { const k = JSON.parse(get(KID) || "null"); return k && KEYRE.test(k.key) && /^[a-z0-9]{1,12}$/.test(k.id) ? k : null; } catch (e) { return null; } };
  const cloud = { status: "off", email: "", at: 0, msg: "", onchange: () => {} };
  let getS = null, apply = null, applyReader = null, kidJoin = null, loading = null, ready = false, timer = 0, busy = false, again = false;

  const flag = v => { try { if (v === undefined) return localStorage.getItem(FLAG) === "1"; v ? localStorage.setItem(FLAG, "1") : localStorage.removeItem(FLAG); } catch (e) {} return false; };
  function set(status, msg) { cloud.status = status; cloud.msg = msg || ""; cloud.onchange(); }

  function loadScripts() {
    if (window.firebase && window.firebase.auth && window.firebase.firestore) return Promise.resolve();
    return SCRIPTS.reduce((p, src) => p.then(() => new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("offline")); document.head.appendChild(s); })), Promise.resolve());
  }
  /* Starts Firebase and watches the sign-in. Resolves once the first sign-in state is known. */
  function start() {
    if (loading) return loading;
    set("loading");
    loading = loadScripts().then(() => new Promise(res => {
      const fb = window.firebase; if (!fb.apps.length) fb.initializeApp(CONFIG);
      let first = true;
      fb.auth().onAuthStateChanged(u => {
        cloud.email = u && u.email || "";
        if (u) { const pk = pendingKey(), kk = pendingKid(), pc = pendingCode(); put(PEND, ""); put(PENDK, ""); put(PENDC, ""); if (pk) put(SHARE, pk); set("signedin"); if (pc) finishCode(pc); else if (kk) finishKid(kk); else sync(); }
        else { set("signedout", backErr); backErr = ""; }
        if (first) { first = false; ready = true; res(); }
      });
    })).then(() => {
      /* Back from Google on an iPhone home-screen app: hand the sign-in to Firebase. */
      if (!back) return; const t = back; back = null;
      if (window.firebase.auth().currentUser) return;
      return window.firebase.auth().signInWithCredential(window.firebase.auth.GoogleAuthProvider.credential(t)).catch(() => set("signedout", "Sign-in did not finish. Try again."));
    }).catch(e => { loading = null; set("offline"); });
    return loading;
  }
  const ref = () => { const fb = window.firebase, u = fb.auth().currentUser, k = get(SHARE); return KEYRE.test(k) ? fb.firestore().collection(SHARED).doc(k) : fb.firestore().collection(COL).doc(u.uid); };

  /* One round trip: read the saved copy, merge it with this phone's log, and write the result back if it grew. */
  async function sync(force) {
    if (!ready || !window.firebase || !window.firebase.auth().currentUser) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(timer); timer = 0;
    try {
      const fb = window.firebase, db = fb.firestore();
      if (kidInfo()) { await syncReaders(); cloud.at = Date.now(); set("ok"); busy = false; if (again) { again = false; schedule(2000); } return; }
      const r = ref();
      await db.runTransaction(async tx => {
        const snap = await tx.get(r);
        let remote = null; try { remote = snap.exists ? JSON.parse(snap.data().log) : null; } catch (e) {}
        const mine = getS(), merged = force ? mine : C.mergeRoot(mine, remote || C.emptyRoot());
        const text = JSON.stringify(C.serializeRoot(merged));
        if (!snap.exists || snap.data().log !== text) tx.set(r, { log: text, updated: fb.firestore.FieldValue.serverTimestamp() });
        cloud.merged = merged;
      });
      if (!force) apply(cloud.merged);
      await syncReaders();
      cloud.at = Date.now(); set("ok");
    } catch (e) { set(e && e.code === "permission-denied" ? "denied" : "offline"); }
    busy = false; if (again) { again = false; schedule(2000); }
  }
  /* Each linked reader has its own small shared record (r20_shared/<code>) that holds that reader's log and nothing else. */
  async function syncReaders() {
    const fb = window.firebase, db = fb.firestore(), kid = kidInfo(), targets = kid ? [[kid.id, kid.key]] : Object.entries(readerMap());
    for (const [id, key] of targets) {
      if (!KEYRE.test(key) || !getS().profiles[id]) continue;
      let merged = null;
      await db.runTransaction(async tx => {
        const r = db.collection(SHARED).doc(key), snap = await tx.get(r);
        let remote = null; try { const j = snap.exists ? JSON.parse(snap.data().log) : null; if (j && j.kind === "reader" && j.id === id) remote = j.profile; } catch (e) {}
        const mine = getS().profiles[id]; merged = remote ? C.merge(mine, remote) : mine;
        const text = JSON.stringify({ kind: "reader", id, profile: C.serialize(merged) });
        if (!snap.exists || snap.data().log !== text) tx.set(r, { log: text, updated: fb.firestore.FieldValue.serverTimestamp() });
      });
      if (merged && applyReader) applyReader(id, merged);
    }
  }
  /* A child's phone joining a reader link: read that one reader's record, then let the app make this phone a single-reader phone. */
  async function finishKid(key) {
    try {
      const fb = window.firebase, snap = await fb.firestore().collection(SHARED).doc(key).get();
      let j = null; try { j = snap.exists ? JSON.parse(snap.data().log) : null; } catch (e) {}
      if (!j || j.kind !== "reader" || !/^[a-z0-9]{1,12}$/.test(j.id || "") || !j.profile) { set("badlink"); return false; }
      kidJoin(j.id, j.profile); put(KID, JSON.stringify({ id: j.id, key })); put(SHARE, ""); put(READERS, "");
      await sync(); return cloud.status === "ok";
    } catch (e) { set(e && e.code === "permission-denied" ? "denied" : "offline"); return false; }
  }
  /* A short code: claim it (once, while it is fresh), read the long reader code behind it, then link like a reader link.
     A claim this account already made (a retry after no signal) is fine: the read decides. */
  async function finishCode(code) {
    set("signedin");
    try {
      const fb = window.firebase, r = fb.firestore().collection(CODES).doc(code), uid = fb.auth().currentUser.uid;
      try { await r.update({ by: uid }); } catch (e) { if (e && e.code !== "permission-denied" && e.code !== "not-found") throw e; }
      let snap = null; try { snap = await r.get(); } catch (e) { if (e && e.code === "permission-denied") { set("badcode"); return false; } throw e; }
      const d = snap && snap.exists ? snap.data() : null;
      if (!d || d.by !== uid || !KEYRE.test(d.key || "")) { set("badcode"); return false; }
      const ok = await finishKid(d.key);
      if (ok) r.delete().catch(() => {});
      return ok;
    } catch (e) { put(PENDC, code + "." + Date.now()); set("offline"); return false; }
  }
  /* Called after every local save: send the change within about 20 seconds. */
  function schedule(ms) { if (!flag() || cloud.status === "off") return; if (ms == null && timer) return; clearTimeout(timer); timer = setTimeout(() => { timer = 0; sync(); }, ms == null ? 20000 : ms); } // at most one send per 20 seconds while she reads

  /* ----- iPhone home-screen app: sign in with Google by sending the phone there and back ----- */
  let back = null, backErr = "";   // the Google sign-in this page was just handed (waiting for Firebase), or why one was turned away
  const iosApp = () => { try { return window.__r20Redirect === true || navigator.standalone === true; } catch (e) { return false; } };
  const here = () => location.origin + location.pathname.replace(/[^/]*$/, "");
  const rand = n => { const b = new Uint8Array(n); (window.crypto || window.msCrypto).getRandomValues(b); return Array.from(b, x => ("0" + x.toString(16)).slice(-2)).join(""); };
  const jwt = t => { try { const p = String(t).split(".")[1].replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(decodeURIComponent(escape(atob(p + "===".slice((p.length + 3) % 4))))); } catch (e) { return null; } };
  /* The Google client this Firebase project signs in with (a public id, the same one Firebase's own sign-in uses). */
  async function clientId() {
    const c = get(GCID); if (/^[\w.-]+\.apps\.googleusercontent\.com$/.test(c)) return c;
    const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:createAuthUri?key=" + CONFIG.apiKey, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ providerId: "google.com", continueUri: "https://" + CONFIG.authDomain + "/__/auth/handler" }) });
    const j = await r.json(), id = j && j.authUri ? new URL(j.authUri).searchParams.get("client_id") : "";
    if (!/^[\w.-]+\.apps\.googleusercontent\.com$/.test(id || "")) throw new Error("no client id"); put(GCID, id); return id;
  }
  async function googleRedirect() {
    let cid = ""; try { cid = await clientId(); } catch (e) { set("signedout", "No connection right now. Try again when there is signal."); return; }
    const st = rand(16), nonce = rand(16); put(OAUTH, JSON.stringify({ st, nonce, cid, at: Date.now() }));
    const q = new URLSearchParams({ client_id: cid, redirect_uri: here(), response_type: "id_token", scope: "openid email profile", nonce, state: st, prompt: "select_account" });
    location.assign("https://accounts.google.com/o/oauth2/v2/auth?" + q.toString());
  }
  /* Google sends the phone back to this page with the sign-in after the #. Take it off the address straight away, and only
     keep it if it answers the sign-in this phone started in the last 20 minutes (same state and nonce, made for this app). */
  function takeBack() {
    const h = location.hash.replace(/^#/, ""); if (!/(^|&)state=/.test(h) || !/(^|&)(id_token|error)=/.test(h)) return;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    const p = new URLSearchParams(h); let o = null; try { o = JSON.parse(get(OAUTH) || "null"); } catch (e) {} put(OAUTH, "");
    const t = p.get("id_token") || "", c = jwt(t);
    if (o && o.st === p.get("state") && Date.now() - o.at < 20 * 60 * 1000 && c && c.nonce === o.nonce && c.aud === o.cid && c.exp * 1000 > Date.now()) { back = t; flag(true); return; }
    backErr = p.get("error") === "access_denied" ? "" : "Sign-in did not finish. Try again.";
  }

  cloud.init = (opts) => { getS = opts.get; apply = opts.apply; applyReader = opts.applyReader; kidJoin = opts.kidJoin; cloud.onchange = opts.onchange || cloud.onchange; takeBack(); if (flag()) start(); };
  cloud.enabled = () => flag();
  cloud.signIn = async () => {
    flag(true); await start();
    if (!ready) return;
    if (iosApp()) return googleRedirect();
    const fb = window.firebase, p = new fb.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
    try { await fb.auth().signInWithPopup(p); }
    catch (e) { if (e && /popup/.test(e.code || "")) fb.auth().signInWithRedirect(p); else set("signedout", "Sign-in did not finish. Try again."); }
  };
  cloud.signOut = async () => { flag(false); try { await window.firebase.auth().signOut(); } catch (e) {} set("off"); };
  cloud.syncNow = () => sync();
  /* Family link: one shared log for two homes. */
  cloud.shareKey = () => { const k = get(SHARE); return KEYRE.test(k) ? k : ""; };
  cloud.parseKey = text => { const m = String(text || "").toLowerCase().replace(/[^a-z2-7]/g, ""); const t = /join=([a-z2-7]{20})/.exec(String(text || "").toLowerCase()); return t ? t[1] : KEYRE.test(m) ? m : m.length > 20 && KEYRE.test(m.slice(-20)) ? m.slice(-20) : ""; };
  cloud.link = k => location.origin + location.pathname.replace(/[^/]*$/, "") + "#join=" + (k || cloud.shareKey());
  cloud.pretty = k => (k || cloud.shareKey()).replace(/(.{5})(?=.)/g, "$1-");
  cloud.makeShare = async () => {
    const bytes = new Uint8Array(20); (window.crypto || window.msCrypto).getRandomValues(bytes);
    const A = "abcdefghijklmnopqrstuvwxyz234567"; let k = ""; for (const b of bytes) k += A[b % 32];
    put(SHARE, k); await sync(); return cloud.status === "ok" ? k : (put(SHARE, ""), "");
  };
  /* Joins the log a family link points to. Signs in first if this phone has not. */
  cloud.join = async key => {
    if (!KEYRE.test(key)) return false;
    put(PEND, key + "." + Date.now()); flag(true); await start(); if (!ready) return false;
    if (window.firebase.auth().currentUser) { put(SHARE, key); put(PEND, ""); await sync(); return cloud.status === "ok"; }
    cloud.signIn(); return false;   // finishes in the sign-in listener (also after a redirect)
  };
  cloud.leave = () => { put(SHARE, ""); put(PEND, ""); cloud.onchange(); };
  cloud.forgetJoin = () => { put(PEND, ""); put(PENDK, ""); put(PENDC, ""); };
  /* ----- one reader on a child's own phone ----- */
  cloud.kid = kidInfo; cloud.readerKeys = readerMap;
  cloud.parseReaderKey = text => { const t = String(text || "").toLowerCase(); const m = /reader=([a-z2-7]{20})/.exec(t); if (m) return m[1]; const c = t.replace(/[^a-z2-7]/g, ""); return KEYRE.test(c) ? c : c.length > 20 && KEYRE.test(c.slice(-20)) ? c.slice(-20) : ""; };
  cloud.readerLink = k => location.origin + location.pathname.replace(/[^/]*$/, "") + "#reader=" + k;
  cloud.makeReaderLink = async id => {
    const bytes = new Uint8Array(20); (window.crypto || window.msCrypto).getRandomValues(bytes);
    const A = "abcdefghijklmnopqrstuvwxyz234567"; let k = ""; for (const b of bytes) k += A[b % 32];
    const m = readerMap(); m[id] = k; put(READERS, JSON.stringify(m)); await sync(); if (cloud.status === "ok") return k;
    delete m[id]; put(READERS, Object.keys(m).length ? JSON.stringify(m) : ""); return "";
  };
  cloud.unlinkReader = id => { const m = readerMap(); delete m[id]; put(READERS, Object.keys(m).length ? JSON.stringify(m) : ""); cloud.onchange(); };
  cloud.joinReader = async key => {
    if (!KEYRE.test(key)) return false;
    put(PENDK, key + "." + Date.now()); flag(true); await start(); if (!ready) return false;
    if (window.firebase.auth().currentUser) { put(PENDK, ""); return finishKid(key); }
    cloud.signIn(); return false;
  };
  cloud.unlinkKid = () => { put(KID, ""); cloud.onchange(); };
  /* ----- short reader codes ----- */
  cloud.parseCode = text => { const c = String(text || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); return CODERE.test(c) ? c : ""; };
  cloud.codePending = pendingCode;
  const myCodes = () => { try { const m = JSON.parse(get(MYCODES) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } };
  /* This phone's live code for a reader, if it made one that has not run out: {code, exp}. */
  cloud.codeFor = id => { const c = myCodes()[id]; return c && CODERE.test(c.code) && c.exp > Date.now() ? c : null; };
  /* A parent makes a new code for one reader (making the reader's long link first if it has none). An older code is cancelled. */
  cloud.makeCode = async id => {
    if (!window.firebase || !window.firebase.auth().currentUser) return null;
    let key = readerMap()[id]; if (!KEYRE.test(key || "")) { key = await cloud.makeReaderLink(id); if (!key) return null; }
    const fb = window.firebase, db = fb.firestore(), uid = fb.auth().currentUser.uid, m = myCodes(), old = m[id];
    for (let i = 0; i < 4; i++) {
      const b = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(b); let code = "";
      for (const x of b) { if (x < 248 && code.length < 6) code += CODE_A[x % 31]; }   // 248 = 8 x 31, so every character is equally likely
      if (code.length < 6) continue;
      const exp = Date.now() + CODE_MS;
      try { await db.collection(CODES).doc(code).set({ key, owner: uid, exp: fb.firestore.Timestamp.fromMillis(exp) }); }
      catch (e) { if (e && e.code === "permission-denied") continue; return null; }   // denied: that code is already someone's, try another
      if (old && old.code && old.code !== code) db.collection(CODES).doc(old.code).delete().catch(() => {});
      m[id] = { code, exp }; put(MYCODES, JSON.stringify(m)); cloud.onchange(); return m[id];
    }
    return null;
  };
  /* The other phone types the code: sign in (once), then claim it. Finishes in the sign-in listener after a redirect too. */
  cloud.joinCode = async code => {
    if (!CODERE.test(code)) return false;
    put(PENDC, code + "." + Date.now()); flag(true); await start(); if (!ready) return false;
    if (window.firebase.auth().currentUser) { put(PENDC, ""); return finishCode(code); }
    cloud.signIn(); return false;
  };
  cloud.schedule = schedule;
  cloud.flush = () => { if (cloud.status === "ok" || cloud.status === "signedin") sync(); };
  /* Overwrite the saved copy (used by "erase the log" so the cloud copy doesn't bring it back). */
  cloud.overwrite = () => sync(true);
  window.R20Cloud = cloud;
})();
