// The security fixes of Dec 2026: nothing out of a link, a shared document or a backup may run as code, and the meetings' lock only
// opens for the right account. Plain Node, no browser: the apps' own code runs
// in a vm with the page, Firebase faked.   node tests/lockdown.test.cjs
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
// in the repo (tests/) or in run.sh's temp layout (<work>/tests beside <work>/apps)
const ROOT = fs.existsSync(path.join(__dirname, '../apps/picks')) ? path.join(__dirname, '../apps') : path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const cut = (src, a, b) => { const i = src.indexOf(a); assert.ok(i >= 0, 'found ' + a); const j = src.indexOf(b, i + 1); assert.ok(j > i, 'found ' + b); return src.slice(i, j); };
const results = [];
async function test(name, fn) {
  if (process.env.ONLY && !new RegExp(process.env.ONLY, 'i').test(name)) return;
  try { await fn(); results.push([name, true]); console.log('PASS  ' + name); }
  catch (e) { results.push([name, false]); console.log('FAIL  ' + name + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n      ')); }
}
const eq = (a, b, m) => assert.strictEqual(a, b, (m ? m + ': ' : '') + 'expected ' + JSON.stringify(b) + ' got ' + JSON.stringify(a));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PIC = 'data:image/jpeg;base64,/9j/AAA+/w==', BAD = ['x" onerror="window.PWN=1', 'data:image/jpeg;base64,AA" onerror="window.PWN=1', 'data:image/svg+xml;base64,AAAA', 'javascript:alert(1)', 'https://example.com/a.jpg', PIC + '\n" x', { toString: () => PIC }];
// The attributes of the tags in a piece of HTML, the way a browser reads them (enough to see an attribute that shouldn't be there).
function tags(html) { return Array.from(html.matchAll(/<([a-z][\w-]*)((?:\s+[\w:-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>"']+))?|[^>])*)>/gi), m => ({ tag: m[1].toLowerCase(), attrs: Array.from(m[2].matchAll(/([\w:-]+)\s*=\s*("[^"]*"|'[^']*')/g), a => [a[1].toLowerCase(), a[2].slice(1, -1).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')]) })); }
const noHandlers = (html, m) => { for (const t of tags(html)) for (const [k] of t.attrs) assert.ok(!/^on(error|load|focus|mouse)/.test(k), (m || '') + ' has ' + k + ': ' + html.slice(0, 200)); };

(async () => {
  /* ---------- Photo Blueprint ---------- */
  const C = require(path.join(ROOT, 'photoblueprint/core.js'));
  const enc = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  await test('photoblueprint: only embedded pictures and Instagram links survive cleaning, and real sheets keep theirs', () => {
    for (const thumb of BAD) eq(C.clean({ id: 'a', title: 't', thumb }).thumb, '', String(thumb));
    for (const kind of ['jpeg', 'jpg', 'png', 'webp', 'gif']) { const p = 'data:image/' + kind + ';base64,AAA+/w=='; eq(C.clean({ thumb: p }).thumb, p); }
    const big = 'data:image/jpeg;base64,' + 'A'.repeat(950000); eq(C.safeImage(big), big, 'the biggest picture');
    eq('thumb' in C.clean({ title: 't' }), false, 'nothing added to a sheet that has no picture');
    eq(C.clean({ ig: 'javascript:alert(1)//instagram.com/' }).ig, ''); eq(C.clean({ ig: 'https://www.instagram.com/p/abc/' }).ig, 'https://www.instagram.com/p/abc/');
    const s = C.decodeShare(enc({ v: 2, title: 'Pier', thumb: PIC, id: '"><img src=x>', uid: 'u', _local: true, public: true, lat: 41.1, lon: -81.5, focal: '35', heading: '"x' }));
    eq(s.title, 'Pier'); eq(s.thumb, '', 'a link never brings a picture'); assert.ok(/^[a-z0-9]{12}$/.test(s.id), s.id); eq(s.uid, ''); eq(s._local, undefined); eq(s.public, false); eq(s.focal, 35); eq(s.heading, null);
    eq(C.decodeShare(enc({ v: 1, title: 'Old link', posture: 'kneeling' })).posture, 'kneeling');
  });
  await test('photoblueprint: the card and map marker escape the picture, and no screen puts one in raw', () => {
    const app = read('photoblueprint/app.js');
    const env = { C, F: require(path.join(ROOT, 'photoblueprint/figures.js')), isMine: () => false, L: { divIcon: o => o }, URL };
    vm.runInNewContext(cut(app, 'const esc = s =>', '\n') + '\n' + cut(app, 'function photoIcon(', '\n  function makeMap') + '\n' + cut(app, 'function card(s) {', '\n  async function screenSheet') + '\nthis.card = card; this.photoIcon = photoIcon;', env);
    const evil = { id: 'x" onfocus="1', title: '<b>', thumb: BAD[0], posture: 'standing' };
    noHandlers(env.card(evil), 'card'); noHandlers(env.photoIcon(evil, 48, '').html, 'marker');
    assert.ok(env.card({ id: 'abc', title: 'Pier', thumb: PIC, posture: 'standing' }).includes('<img src="' + PIC + '"'), 'a real picture still shows');
    for (const m of app.matchAll(/src="\$\{([^}]*)\}/g)) assert.ok(/^esc\(/.test(m[1]), 'raw src: ' + m[1]);
    for (const m of app.matchAll(/rec\.image[^;]*;/g)) assert.ok(/C\.safeImage\(rec\.image\)/.test(app.slice(m.index - 20, m.index + 20)), m[0]);
  });
  await test('photoblueprint: the feed, a sheet and its picture are cleaned as they come out of the cloud', async () => {
    const docs = { 'sp_feed/abc123': { title: 'T', thumb: BAD[0], ig: 'javascript:1', lat: 1, lon: 1, created: 1 }, 'sp_feed/abc456': { title: 'T', thumb: PIC, created: 2 }, 'sp_images/abc123': { data: BAD[0] }, 'sp_images/abc456': { data: PIC } };
    const snap = k => ({ id: k.split('/')[1], exists: k in docs, data: () => ({ ...docs[k] }), metadata: {} });
    const coll = c => ({ doc: id => ({ get: async () => snap(c + '/' + id) }), orderBy() { return this; }, limit() { return this; }, get: async () => ({ docs: Object.keys(docs).filter(k => k.startsWith(c + '/')).map(snap), metadata: {}, empty: false }) });
    const window = { SPCore: C, firebase: { apps: [1], firestore: () => ({ collection: coll }), auth: () => ({}) } };
    vm.runInNewContext(read('photoblueprint/store.js'), { window, localStorage: { getItem: () => null, setItem() {} }, console, document: {} });
    const { cloud } = window.SPStore, feed = await cloud.publicSheets();
    eq(feed[0].thumb, ''); eq(feed[0].ig, ''); eq(feed[1].thumb, PIC); eq((await cloud.getSheet('abc123')).thumb, '');
    eq(await cloud.getImage('abc123'), ''); eq(await cloud.getImage('abc456'), PIC); eq(await cloud.getImage('none'), '');
  });

  /* ---------- Catch Log ---------- */
  // Runs the whole page script with a fake page, storage and Firestore. `answer` is what the person taps on a confirm.
  function catchLog({ data, hash = '', crew = null, answer = true, img } = {}) {
    const html = read('catchlog/index.html'), src = html.slice(html.lastIndexOf('<script>', html.indexOf('const FB_CONFIG')) + 8, html.indexOf('</script>', html.indexOf('initAuth();\nif(')));
    const el = () => ({ innerHTML: '', textContent: '', className: '', style: {}, classList: { toggle() {}, add() {} }, setAttribute() {}, appendChild() {}, remove() {}, focus() {} });
    const root = el(), LS = crew ? { cl_crew: crew } : {}, asked = []; let auth;
    const photo = pid => { assert.ok(/^ph_[a-z0-9]+$/.test(pid), 'photo id ' + pid); return { get: async () => ({ exists: true, data: () => ({ img }) }) }; };
    const doc = code => ({ onSnapshot: cb => { env.opened = code; cb({ exists: true, metadata: {}, data: () => ({ data: JSON.stringify(data || {}) }) }); return () => {}; }, collection: () => ({ doc: photo }) });
    const fb = { apps: [1], auth: () => ({ getRedirectResult: async () => {}, onAuthStateChanged: cb => { auth = cb; } }), firestore: () => ({ collection: () => ({ doc }) }) };
    const env = { firebase: fb, location: { hash, pathname: '/apps/catchlog/', origin: 'https://example.com', protocol: 'http:', hostname: 'x' }, history: { replaceState: () => { env.location.hash = ''; } }, navigator: { onLine: true },
      localStorage: { getItem: k => LS[k] ?? null, setItem: (k, v) => { LS[k] = String(v); }, removeItem: k => { delete LS[k]; } }, confirm: t => { asked.push(t); return answer; }, crypto: globalThis.crypto, setTimeout, clearTimeout, console,
      document: { getElementById: id => id === 'root' ? root : el(), createElement: el, body: { appendChild() {}, contains: () => false }, head: { appendChild() {} }, addEventListener() {}, activeElement: null }, addEventListener() {}, scrollTo() {} };
    fb.auth.GoogleAuthProvider = function () {};
    env.window = env; vm.createContext(env); vm.runInContext(src, env);
    return { env, root, LS, asked, signIn: async () => { await sleep(0); auth({ uid: 'u1' }); }, run: code => vm.runInContext(code, env) };
  }
  const Q = "a');alert(1);('", CREW = 'abcdefghjkmnpqrstuv2345k9x', OTHER = 'zyxwvutsrqpnmkjhgfedc98765';
  await test('catchlog: hostile photos, avatars, ids and numbers in a crew never become markup or code', async () => {
    const evil = '<img src=x onerror=alert(1)>', today = new Date().toISOString();
    const a = catchLog({ crew: CREW, img: BAD[0], data: { gear: {}, spots: [{ id: Q, name: Q, type: evil, lat: '1', lng: evil }],
      profiles: [{ id: Q, firstName: evil, lastInitial: evil, hometown: evil, age: evil, avatar: evil, photo: BAD[0] }, { id: 'p_2', firstName: 'Sam', lastInitial: 'T', avatar: '🐟', photo: 'ph_abc1', age: 9 }, null, { id: 'p_3', firstName: 'Lee', lastInitial: 'T', avatar: '🐟', photo: '../x/y' }],
      sessions: [{ id: Q, profileId: Q, spotName: Q, loggedAt: today, startTime: evil, catches: [{ id: Q, species: evil, weight: evil, length: evil, combo: evil, bait: evil, time: today, photo: BAD[1] }, { id: 'c2', species: 'Bass', weight: '4.5', time: today, photo: PIC }] }] } });
    await a.signIn(); a.env.setMe(Q);
    const jsArgs = html => tags(html).flatMap(t => t.attrs).filter(([k]) => /^on/.test(k)).map(([, v]) => v);
    for (const [tab, extra] of [['home'], ['crew'], ['settings'], ['history'], ['trophies', "lbView='lifetime'"], ['trophies', "lbView='spots'"], ['spots'], ['gear']]) {
      a.run((extra || '1') + ";state.tab='" + tab + "';render()"); await sleep(0); a.run('render()');
      const h = a.root.innerHTML; assert.ok(!h.includes(evil), tab + ' shows raw markup'); noHandlers(h, tab);
      // every tap handler still parses, and calls only the app's own functions
      for (const code of jsArgs(h)) { let hit = false; const box = new Proxy({}, { has: () => true, get: (o, k) => k === Symbol.unscopables ? undefined : k === 'alert' ? (hit = true, () => {}) : k === 'window' ? {} : () => {}, set: () => true }); new Function('box', 'with(box){' + code + '}').call({}, box); assert.ok(!hit, tab + ' runs: ' + code); }
    }
    a.run("state.tab='history';render()"); assert.ok(a.root.innerHTML.includes('src="' + PIC + '"') && a.root.innerHTML.includes('4.5 lb'), 'a real catch still shows its photo and weight');
    a.run("state.tab='crew';render()"); assert.ok(a.root.innerHTML.includes('🐟') && a.root.innerHTML.includes('Age 9'), 'a real angler still shows');
    eq(a.run("imgOr('ph_abc1','x')"), 'x', 'a photo document that is not a picture is not shown');
    a.run("openEdit(" + JSON.stringify(Q) + ", 'c2')"); eq(a.run('editRef.species'), 'Bass', 'odd ids still find their catch');
  });
  await test('catchlog: a crew link asks before it joins, and No keeps the crew this phone has', async () => {
    let a = catchLog({ hash: '#crew=' + OTHER, crew: CREW, answer: false }); await a.signIn();
    eq(a.asked.length, 1); assert.ok(/^Join this crew\?.*will switch/.test(a.asked[0]), a.asked[0]); eq(a.LS.cl_crew, CREW); eq(a.env.opened, CREW); eq(a.env.location.hash, '', 'the link is used up');
    a = catchLog({ hash: '#crew=' + OTHER, crew: CREW, answer: true }); await a.signIn(); eq(a.LS.cl_crew, OTHER); eq(a.env.opened, OTHER);
    a = catchLog({ hash: '#crew=' + OTHER, answer: false }); await a.signIn(); eq(a.asked.length, 1); eq(a.LS.cl_crew, undefined); eq(a.env.opened, undefined); assert.ok(/Join your crew/.test(a.root.innerHTML));
    a = catchLog({ hash: '#crew=' + CREW, crew: CREW, answer: false }); await a.signIn(); eq(a.asked.length, 0, 'your own crew opens without asking'); eq(a.env.opened, CREW);
  });

  /* ---------- Meeting Secretary ---------- */
  // One device: the page's own sync, lock, sign-out and recently-deleted code on an in-memory IndexedDB, against a shared fake Firestore.
  const SEC = read('secretary/index.html');
  function device(cloud, { uid = 'owner', name = 'laptop' } = {}) {
    const stores = { meetings: new Map(), audio: new Map(), kv: new Map() }, copy = v => v === undefined ? undefined : structuredClone(v), els = {}, locked = new Set(['locked']), toasts = [];
    const el = id => els[id] = els[id] || { id, textContent: '', innerHTML: '' };
    const key = k => JSON.stringify(k);
    const DB = { put: async (s, v, k) => { stores[s].set(key(k !== undefined ? k : s === 'audio' ? [v.meetingId, v.seq] : v.id), [k !== undefined ? k : s === 'audio' ? [v.meetingId, v.seq] : v.id, copy(v)]); }, get: async (s, k) => copy((stores[s].get(key(k)) || [])[1]), all: async s => [...stores[s].values()].map(x => copy(x[1])),
      keys: async s => [...stores[s].values()].map(x => x[0]), clear: async s => stores[s].clear(), del: async (s, k) => { stores[s].delete(key(k)); }, audioFor: async id => [...stores.audio.values()].map(x => copy(x[1])).filter(r => r.meetingId === id), delAudio: async id => { for (const [k, x] of [...stores.audio]) if (x[0][0] === id) stores.audio.delete(k); } };
    const fail = code => Object.assign(new Error(code), { code });
    const gate = p => { if (cloud.mode) throw fail(cloud.mode); if (!p.startsWith('ms_users/owner/') || env.signedIn !== 'owner') throw fail('permission-denied'); };
    const doc = p => ({ get: async () => { gate(p); return { exists: cloud.docs.has(p), data: () => copy(cloud.docs.get(p)) }; }, set: async v => { gate(p); cloud.docs.set(p, copy(v)); }, delete: async () => { gate(p); cloud.docs.delete(p); }, collection: c => coll(p + '/' + c) });
    const metas = p => [...cloud.docs].filter(([k, v]) => k.startsWith(p + '/') && v.kind === 'meta').map(([, v]) => ({ data: () => copy(v) }));
    const coll = p => ({ doc: id => doc(p + '/' + id), where: () => ({ get: async () => { gate(p + '/'); return { docs: metas(p) }; }, onSnapshot: () => () => {} }) });
    const listeners = [], auth = () => ({ onAuthStateChanged: f => listeners.push(f), getRedirectResult: async () => {}, signOut: async () => { env.signedIn = null; listeners.forEach(f => f(null)); }, signInWithPopup: async () => { if (cloud.popup) throw fail(cloud.popup); const u = { uid: env.pick, email: '' }; if (env.signedIn !== u.uid) { env.signedIn = u.uid; listeners.forEach(f => f(u)); } return { user: u }; } });
    auth.GoogleAuthProvider = function () { this.setCustomParameters = () => {}; };
    const env = { signedIn: null, pick: uid, reloaded: 0, els, toasts, locked, DB, structuredClone, TextEncoder, console: { warn() {}, log: console.log, error() {} }, clearTimeout, setTimeout: (f, ms) => { return setTimeout(f, ms >= 20000 ? ms : Math.min(ms, 5)); },
      window: { addEventListener() {}, firebase: { apps: [1], auth, firestore: Object.assign(() => ({ settings() {}, collection: c => coll(c) }), {}) } }, location: { protocol: 'https:', hostname: 'x', reload: () => { env.reloaded++; } }, navigator: { userAgent: name === 'phone' ? 'Mobile' : 'x' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, crypto: globalThis.crypto, btoa, atob,
      document: { addEventListener() {}, visibilityState: 'visible', getElementById: () => null, documentElement: { classList: { remove: c => locked.delete(c), add: c => locked.add(c) } } }, $: el, toast: t => toasts.push(t) };
    const src = 'let SETTINGS = {}, DEFAULT_SETTINGS = {}, M = null, saveTimer = 0, view = "home"; const Engine = { running: false }; let modal = ""; const go = v => { view = v; }, renderHome = () => {}, renderFollow = () => {}, setTopStatus = () => {}, drawLockRow = () => {}, closeModal = () => {}, openModal = h => { modal = h; };' +
      'const fmtDateShort = d => d; let yes = null; function confirmModal(t, m, ok, f){ modal = t + " " + m; yes = f; }\n' + cut(SEC, 'const esc = s =>', '\n') + '\n' + cut(SEC, 'const uid = () =>', '\n') + '\n' + cut(SEC, '/* ---------- recently deleted ---', '/* ---------- HOME') + cut(SEC, 'const Cloud = {', 'function syncText()') + 'function drawSyncBar(){}\n' +
      cut(SEC, 'async function wipePressed()', 'async function exportAllMeetings') + cut(SEC, "const LOCK_KEY = 'ms.lock'", 'let hiddenAt') + '\n;initDevice();';
    vm.createContext(env); vm.runInContext(src, env); env.el = el; env.run = c => vm.runInContext(c, env); env.stores = stores;
    env.start = async () => { await env.run('initFirebaseCloud()'); await env.window.firebase.auth().signInWithPopup(); await env.run('Cloud.chain'); await sleep(5); };
    return env;
  }
  const meeting = (id, more) => ({ id, type: 'Board Meeting', date: '2026-12-01', updated: '2026-12-01T00:00:00Z', agenda: [], items: [], segments: [{ t: 0, text: 'x'.repeat(200000) }], status: 'ended', ...more });
  const has = async (d, id) => !!(await d.DB.get('meetings', id));
  const remove = (d, id) => d.run(`(async () => { const m = await DB.get('meetings', '${id}'); await trashPut(m); await cloudDelete(m.id); })()`);

  await test('secretary: Google opens the lock only for the owner, after the database let that account in', async () => {
    const open = async (cloud, opts, before) => { const d = device(Object.assign({ docs: new Map() }, cloud), opts); await d.run('initFirebaseCloud()'); if (before) await before(d); await d.el('#lockGoogle').onclick(); await sleep(5); return [!d.locked.has('locked'), d.el('#lockMsg').textContent, d]; };
    let [ok, msg, d] = await open({}); eq(ok, true, 'the owner');
    [ok, msg, d] = await open({}, { uid: 'stranger' }); eq(ok, false, 'a stranger'); assert.ok(/can’t open these meetings/.test(msg), msg); eq(d.signedIn, null, 'and signed back out');
    d.pick = 'owner'; await d.el('#lockGoogle').onclick(); eq(d.locked.has('locked'), false, 'then the owner tries');
    [ok, msg] = await open({ mode: 'unavailable' }); eq(ok, false, 'no signal'); assert.ok(/Couldn’t reach Google/.test(msg), msg);
    [ok, msg] = await open({ popup: 'auth/network-request-failed' }); eq(ok, false); assert.ok(/Couldn’t reach Google/.test(msg), msg);
    [ok, msg] = await open({ popup: 'auth/popup-closed-by-user' }); eq(ok, false); assert.ok(/didn’t finish/.test(msg), msg);
    const wasOk = async d => { await d.window.firebase.auth().signInWithPopup(); await d.run('Cloud.chain'); await sleep(5); eq(d.run('Cloud.state'), 'ok'); };
    [ok] = await open({}, {}, async d => { await wasOk(d); d.pick = 'stranger'; }); eq(ok, false, 'a stranger on a device where the owner had synced');
    const cloud = { docs: new Map() }; let x = device(cloud); await x.run('initFirebaseCloud()'); await wasOk(x); cloud.mode = 'unavailable'; await x.el('#lockGoogle').onclick(); eq(x.locked.has('locked'), true, 'an old good sync is not enough');
    cloud.mode = ''; await x.el('#lockGoogle').onclick(); eq(x.locked.has('locked'), false, 'the owner, signed in already');
  });
  await test('secretary: sign out and remove clears the device only after every meeting is in the account', async () => {
    const cloud = { docs: new Map() }, d = device(cloud); await d.DB.put('meetings', meeting('m1')); await d.start();
    await d.DB.put('meetings', meeting('m1', { updated: '2026-12-02T00:00:00Z', type: 'Edited' })); await d.DB.put('audio', { meetingId: 'm1', seq: 1 }); await d.DB.put('kv', { minutesBridgeKey: 'x' }, 'settings');
    cloud.mode = 'unavailable'; await d.run('wipePressed()'); assert.ok(/audio for 1 meeting is only on this laptop and will be gone for good/.test(d.run('modal')), d.run('modal'));
    await d.run('yes()'); assert.ok(/Nothing was removed.*1 meeting has changes saved only on this laptop/s.test(d.run('modal')), d.run('modal')); eq(await has(d, 'm1'), true); eq(d.stores.audio.size, 1); eq(d.signedIn, 'owner', 'still signed in');
    cloud.mode = ''; await d.run('yes()'); eq(d.stores.meetings.size + d.stores.audio.size + d.stores.kv.size, 0, 'nothing left'); eq(d.signedIn, null); eq(d.run('Cloud.on'), false);
    eq(cloud.docs.get('ms_users/owner/items/m_m1').type, 'Edited', 'the last change reached the account first'); eq(cloud.docs.get('ms_users/owner/items/m_m1').deleted, false, 'and nothing was deleted there');
    const again = device(cloud); await again.start(); eq((await again.DB.get('meetings', 'm1')).type, 'Edited', 'signing in brings it back');
  });
  await test('secretary: a deleted meeting still goes from every device and can be brought back for 30 days', async () => {
    const cloud = { docs: new Map() }, a = device(cloud), b = device(cloud, { name: 'phone' });
    await a.DB.put('meetings', meeting('m1')); await a.DB.put('audio', { meetingId: 'm1', seq: 1, part: 7 }); await a.start(); await b.start(); eq(await has(b, 'm1'), true, 'synced');
    await remove(a, 'm1'); eq(await has(a, 'm1'), false); eq([...cloud.docs.keys()].filter(k => /c_m1_/.test(k)).length, 0, 'its text leaves the account');
    await a.run('cloudSyncAll()'); eq(await has(a, 'm1'), false, 'stays deleted'); await b.run('cloudSyncAll()'); eq(await has(b, 'm1'), false, 'gone on the phone');
    assert.ok(/Recently deleted \(1\)/.test(await a.run('trashList().then(trashHTML)')));
    await a.run("trashRestore('m1')"); await a.run('cloudFlush()'); let back = (await a.DB.all('meetings'))[0];
    assert.ok(back && back.id !== 'm1' && back.segments[0].text.length === 200000, 'back, whole, under a new id'); eq((await a.DB.audioFor(back.id))[0].part, 7, 'with its audio'); eq((await a.DB.audioFor('m1')).length, 0); eq((await a.run('trashList()')).length, 0);
    await b.run('cloudSyncAll()'); eq(await has(b, back.id), true, 'and on the phone again'); await a.run('cloudSyncAll()'); eq(await has(a, back.id), true);
    await remove(a, back.id); await a.DB.put('audio', { meetingId: back.id, seq: 1 }); await a.DB.put('kv', (await a.DB.get('kv', 'trash')).map(t => ({ ...t, at: new Date(Date.now() - 31 * 864e5).toISOString() })), 'trash');
    eq((await a.run('trashList()')).length, 0, 'after 30 days it goes'); eq(a.stores.audio.size, 0, 'with its audio');
    eq(await a.run("trashHTML([{ m: { id: '\"><img src=x onerror=1>', type: '<b>', date: '<i>' }, at: '' }])").includes('<img'), false);
  });

  /* ---------- the same check elsewhere ---------- */
  await test('situations, picks and toolbox: a play file, a game id and an app picture stay data', async () => {
    const sit = read('situations/index.html'), d = { situations: [{ ball_x: '1"/><image href=x onerror=alert(1)>', ball_y: '200.5' }] }; let drawn = null, el;
    const env = { SRC: '', host: {}, fail: () => { throw new Error('failed'); }, window: { Situations: { ensureLoaded: async () => d, render: () => { drawn = d.situations[0]; } } }, document: { createElement: () => (el = {}), head: { appendChild() {} } } };
    vm.runInNewContext(cut(sit, 'function startTrainer() {', '\n  Org.resolve(') + '\nstartTrainer();', env); el.onload(); await sleep(5);
    eq(drawn.ball_x, 0); eq(drawn.ball_y, 200.5);
    assert.ok(read('picks/index.html').includes('data-g="${esc(id)}"'));
    const env2 = {}; vm.runInNewContext(cut(read('toolbox/index.html'), 'function safeAppImg(', '\n') + ';this.f = safeAppImg', env2); for (const b of BAD) eq(env2.f(b), null); eq(env2.f(PIC), PIC);
  });

  const failed = results.filter(r => !r[1]).length;
  console.log(failed ? failed + ' failed' : results.length + ' passed');
  process.exit(failed ? 1 : 0);
})();
