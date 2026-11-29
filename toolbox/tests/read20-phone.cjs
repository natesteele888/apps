// One "phone" for tests/read20-join.mjs: the real Firebase SDK (compat, as the app loads it) against the Auth and Firestore
// emulators, running the app's own read20/core.js and read20/cloud.js in a stand-in page. Each run is one page load; what the
// page keeps in localStorage is saved to a state file between runs. Placeholder accounts only.
// node tests/read20-phone.cjs <stateFile> <step> [args]
const fs = require('fs'), vm = require('vm'), path = require('path');
const APP = path.join(__dirname, '../..');
const firebase = require('firebase/compat/app').default; require('firebase/compat/auth'); require('firebase/compat/firestore');
const [stateFile, step, arg, arg2] = process.argv.slice(2);
const st = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : { ls: {}, hash: '' };
const ls = { getItem: k => (k in st.ls ? st.ls[k] : null), setItem: (k, v) => { st.ls[k] = String(v); }, removeItem: k => { delete st.ls[k]; } };
firebase.initializeApp({ apiKey: 'fake', authDomain: 'nates-toolbox.firebaseapp.com', projectId: 'demo-toolbox' });
firebase.auth().useEmulator('http://127.0.0.1:9099', { disableWarnings: true }); firebase.firestore().useEmulator('127.0.0.1', 8085);
let assigned = '';
const loc = { origin: 'https://natesteele888.github.io', pathname: '/apps/read20/', search: '', hash: st.hash ? '#' + st.hash : '', assign: u => { assigned = u; } };
const win = globalThis;
Object.assign(win, { firebase, localStorage: ls, location: loc, history: { replaceState: () => { loc.hash = ''; } },
  fetch: async (u, o) => { st.fetched = u; return { json: async () => ({ authUri: 'https://accounts.google.com/o/oauth2/auth?client_id=1234-test.apps.googleusercontent.com&redirect_uri=x' }) }; },
  document: { head: { appendChild() {} } } });
Object.defineProperty(win, 'navigator', { value: {}, configurable: true });
if (step.startsWith('ios')) win.__r20Redirect = true;
if (step === 'parent' || step === 'android-join') st.ls['read20.cloud'] = '1';
// Firestore's long-lived connection logs a line for each refused write; those refusals are what the test expects.
firebase.firestore.setLogLevel('silent');
win.window = win;
for (const f of ['core.js', 'cloud.js']) vm.runInThisContext(fs.readFileSync(APP + '/read20/' + f, 'utf8'), { filename: f });
const C = win.R20Core, CL = win.R20Cloud;
let R = st.root || C.emptyRoot(); const statuses = [];
CL.init({ get: () => R, apply: m => { R = C.mergeRoot(R, m); }, applyReader: (id, p) => { if (R.profiles[id]) R.profiles[id] = C.merge(R.profiles[id], p); },
  kidJoin: (id, remote) => { R = { v: 2, active: id, order: [id], gone: {}, profiles: { [id]: C.sanitize(remote) } }; }, onchange: () => statuses.push(CL.status) });
const wait = async (fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await new Promise(r => setTimeout(r, 100)); } return false; };
const fakeGoogle = (claims) => { const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'); return b({ alg: 'none', typ: 'JWT' }) + '.' + b(claims) + '.'; };
const out = {};
(async () => {
  if (step === 'parent') {
    // Nathan's phone (Android, pop-up sign-in works; here the emulator stands in for Google), with two readers.
    R = C.emptyRoot(); R.profiles.main.name = 'ReaderA'; R.profiles.main.days = { '2026-11-28': { parts: { local: { sec: 900, books: {}, extra: [] } } } };
    R = C.sanitizeRoot(R); let gid = 'r' + Date.now().toString(36).slice(-6); R.profiles[gid] = C.sanitize({ ...C.empty(), name: 'ReaderG', days: { '2026-11-28': { parts: { local: { sec: 1200, books: {}, extra: [] } } } } }); R.order.push(gid); R.active = gid;
    await firebase.auth().signInWithCredential(firebase.auth.GoogleAuthProvider.credential(fakeGoogle({ sub: 'dad1', email: 'dad@example.com', email_verified: true, iss: 'https://accounts.google.com', aud: 'x' })));
    await wait(() => CL.status === 'ok');
    const c = await CL.makeCode(gid); out.code = c && c.code; out.codeFor = CL.codeFor(gid); out.gid = gid; out.readerKey = CL.readerKeys()[gid];
  } else if (step === 'ios-start') {
    // The other home's iPhone home-screen app: a fresh install types the code and taps Sign in with Google.
    const p = CL.joinCode(arg); await wait(() => assigned); await p; out.assigned = assigned; out.pending = CL.codePending();
    const q = new URL(assigned).searchParams; out.q = Object.fromEntries(q);
    st.google = q.get('state') + '|' + q.get('nonce') + '|' + q.get('client_id');
  } else if (step === 'ios-back') {
    // Google sends her back to the page (a page load) with the sign-in after the #.
    await wait(() => CL.kid() || ['badcode', 'badlink', 'denied', 'offline'].includes(CL.status));
    await new Promise(r => setTimeout(r, 1500));
    out.kid = CL.kid(); out.status = CL.status; out.order = R.order; out.names = R.order.map(i => R.profiles[i].name); out.sec = C.totalAll(R); out.hashLeft = loc.hash; out.user = firebase.auth().currentUser && firebase.auth().currentUser.providerData[0].providerId;
  } else if (step === 'android-join') {
    // A second phone (already signed in to its own Google account) uses the same code: it must fail.
    await firebase.auth().signInWithCredential(firebase.auth.GoogleAuthProvider.credential(fakeGoogle({ sub: arg, email: arg + '@example.com', email_verified: true })));
    await wait(() => CL.status === 'ok' || CL.status === 'signedout');
    const ok = await CL.joinCode(arg2); out.ok = ok; out.status = CL.status; out.kid = CL.kid();
  }
  out.statuses = [...new Set(statuses)]; st.root = R; st.hash = '';
  if (step === 'ios-start') { const [s, n, cid] = st.google.split('|'); st.hash = 'state=' + (process.env.BADSTATE ? 'forged' : s) + '&id_token=' + fakeGoogle({ sub: 'mom1', email: 'mom@example.com', email_verified: true, iss: 'https://accounts.google.com', aud: cid, nonce: n, exp: Math.floor(Date.now() / 1000) + 3600 }) + '&authuser=0&prompt=consent'; }
  fs.writeFileSync(stateFile, JSON.stringify(st)); console.log(JSON.stringify(out)); process.exit(0);
})().catch(e => { console.log('ERR', e && e.stack || e); process.exit(1); });
