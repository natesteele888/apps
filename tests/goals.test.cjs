// Season Goals tests: adding a sport, goals and milestones, checking them off, the progress bars, saving on the phone
// across a reload, damaged saves, backup and restore, the manifest and offline with the real service worker. Placeholder goals only.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { launch, startServer, newPage, ROOT } = require('./lib.cjs');
const results = [];
async function test(name, fn) {
  if (process.env.ONLY && !new RegExp(process.env.ONLY, 'i').test(name)) return;
  try { await fn(); results.push([name, true]); console.log('PASS  ' + name); }
  catch (e) { results.push([name, false]); console.log('FAIL  ' + name + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n      ')); }
}
const eq = (a, b, m) => assert.strictEqual(a, b, (m ? m + ': ' : '') + 'expected ' + JSON.stringify(b) + ' got ' + JSON.stringify(a));

(async () => {
  const srv = await startServer('goals');
  const br = await launch();
  const state = page => page.evaluate(() => window.__goals.state());

  await test('manifest installs standalone with 192, 512 and maskable icons that exist', async () => {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'apps', 'goals', 'manifest.json'), 'utf8'));
    eq(m.display, 'standalone'); eq(m.start_url, './'); assert.ok(m.name && m.short_name);
    const sizes = m.icons.map(i => i.sizes + ':' + i.purpose).sort();
    assert.deepStrictEqual(sizes, ['192x192:any', '512x512:any', '512x512:maskable']);
    for (const i of m.icons) assert.ok(fs.existsSync(path.join(ROOT, 'apps', i.src.replace('/apps/', ''))), i.src);
    const html = fs.readFileSync(path.join(ROOT, 'apps', 'goals', 'index.html'), 'utf8');
    assert.ok(html.includes('natesteele888.github.io/apps/install.js" defer'), 'loads the install pop-up');
  });

  await test('add a sport, goals with milestones, check off, and it all survives a reload', async () => {
    const { ctx, page, errors } = await newPage(br);
    await page.goto(srv.url);
    await page.click('text=Add your first sport');
    await page.click('.pick:has-text("Baseball")');
    eq(await page.inputValue('#spn'), 'Baseball');
    await page.fill('#sps', 'Spring 2027');
    await page.click('#spok');
    // adding a sport opens the new goal sheet right away
    await page.waitForSelector('#gtx');
    await page.click('.idea:has-text("Steal 10 bases")');
    eq(await page.inputValue('#gtx'), 'Steal 10 bases');
    await page.fill('#gms', '3 steals\n6 steals\n\n10 steals');
    await page.click('#gok');
    let s = await state(page);
    eq(s.sports.length, 1); eq(s.sports[0].name, 'Baseball'); eq(s.sports[0].season, 'Spring 2027');
    eq(s.sports[0].goals[0].ms.length, 3, 'blank milestone lines skipped');
    // a second goal with no milestones
    await page.click('#fab');
    await page.fill('#gtx', 'Hit a home run');
    await page.press('#gtx', 'Enter');
    eq((await state(page)).sports[0].goals.length, 2);
    // milestones fill the bar; the last one finishes the goal
    const g1 = '.goal:has-text("Steal 10 bases")';
    await page.click(g1 + ' .ms:has-text("3 steals") .chk');
    assert.match(await page.textContent(g1 + ' .sub'), /1 of 3 milestones/);
    assert.match(await page.getAttribute(g1 + ' .gb .bar i', 'style'), /width:33%/);
    await page.fill(g1 + ' .addms input', '8 steals');
    await page.click(g1 + ' .addms button');
    s = await state(page); eq(s.sports[0].goals[0].ms.length, 4, 'milestone added');
    for (const t of ['6 steals', '8 steals', '10 steals']) await page.click(g1 + ' .ms:has-text("' + t + '") .chk');
    s = await state(page); eq(s.sports[0].goals[0].done, true, 'all milestones done finishes the goal');
    await page.waitForSelector('.toast');
    assert.match(await page.textContent('.hero'), /1 of 2 goals done/);
    assert.match(await page.textContent('#trophy'), /🏆 1/);
    assert.match(await page.textContent('main'), /Crushed it/);
    // unchecking a milestone reopens the goal
    await page.click(g1 + ' .ms:has-text("10 steals") .chk');
    eq((await state(page)).sports[0].goals[0].done, false);
    await page.click(g1 + ' .ms:has-text("10 steals") .chk');
    // the plain goal checks off on its own big box
    await page.click('.goal:has-text("Hit a home run") .gh .chk');
    assert.match(await page.textContent('.hero'), /2 of 2 goals done/);
    // a second sport, any name
    await page.click('.tab.add');
    await page.click('.pick:has-text("Other")');
    await page.fill('#spn', 'Pickleball'); await page.fill('#spe', '🏓');
    await page.click('#spok');
    await page.fill('#gtx', 'Win a tournament'); await page.click('#gok');
    s = await state(page); eq(s.sports.length, 2); eq(s.active, s.sports[1].id);
    await page.reload();
    s = await state(page);
    eq(s.sports.length, 2, 'kept after reload');
    eq(s.sports[0].goals.filter(g => g.done).length, 2);
    assert.match(await page.textContent('#tabs'), /Baseball[\s\S]*Pickleball/);
    assert.match(await page.textContent('.hero'), /Pickleball/);
    await page.click('.tab:has-text("Baseball")');
    assert.match(await page.textContent('.hero'), /Spring 2027/);
    // nothing scrolls sideways on a phone
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    eq(wide, false, 'no sideways scroll');
    eq(errors.length, 0, errors.join('\n'));
    await ctx.close();
  });

  await test('rename, reorder and delete a goal; edit and delete a sport', async () => {
    const { ctx, page, errors } = await newPage(br);
    await page.addInitScript(() => { if (!localStorage.getItem('goals.v1')) localStorage.setItem('goals.v1', JSON.stringify({ v: 1, active: 's1', sports: [{ id: 's1', name: 'Football', emoji: '🏈', season: 'Fall 2026', goals: [{ id: 'a', text: 'Make 20 tackles', ms: [] }, { id: 'b', text: 'Score a touchdown', ms: [] }] }] })); });
    page.on('dialog', d => d.accept());
    await page.goto(srv.url);
    await page.click('.goal:has-text("Score a touchdown") .more');
    await page.click('#mUp');
    eq((await state(page)).sports[0].goals[0].id, 'b');
    await page.click('.goal:has-text("Make 20 tackles") .more');
    await page.click('#mEdit');
    await page.fill('#gtx', 'Make 25 tackles'); await page.click('#gok');
    eq((await state(page)).sports[0].goals[1].text, 'Make 25 tackles');
    await page.click('.goal:has-text("Make 25 tackles") .more');
    await page.click('#mDel');
    eq((await state(page)).sports[0].goals.length, 1);
    await page.click('[data-act=editsport]');
    await page.fill('#sps', 'Fall 2027'); await page.click('#spok');
    eq((await state(page)).sports[0].season, 'Fall 2027');
    await page.click('[data-act=editsport]');
    await page.click('#spdel');
    eq((await state(page)).sports.length, 0);
    await page.waitForSelector('text=Add your first sport');
    eq(errors.length, 0, errors.join('\n'));
    await ctx.close();
  });

  await test('typed text is shown as text, and a damaged save starts fresh', async () => {
    const { ctx, page, errors } = await newPage(br);
    // seed once per tab: the init script also runs on reload, and the reload below must see the damaged save
    await page.addInitScript(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('goals.v1', JSON.stringify({ v: 1, sports: [{ id: 's', name: '<img src=x onerror=window.__x=1>', goals: [{ id: 'g', text: '<b>bold</b>', ms: [null, { text: 'ok' }] }, 'junk'] }] })); });
    await page.goto(srv.url);
    assert.match(await page.textContent('.hero h1'), /<img/);
    assert.match(await page.textContent('.goal .name'), /<b>bold<\/b>/);
    eq(await page.evaluate(() => window.__x), undefined);
    eq((await state(page)).sports[0].goals[0].ms.length, 1);
    await page.evaluate(() => localStorage.setItem('goals.v1', '{not json'));
    await page.reload();
    await page.waitForSelector('text=Add your first sport');
    eq(errors.length, 0, errors.join('\n'));
    await ctx.close();
  });

  await test('backup file and restore bring the same goals back', async () => {
    const { ctx, page, errors } = await newPage(br);
    await page.addInitScript(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('goals.v1', JSON.stringify({ v: 1, active: 's1', sports: [{ id: 's1', name: 'Soccer', emoji: '⚽', season: '', goals: [{ id: 'a', text: 'Score 5 goals', done: true, ms: [{ id: 'm', text: '1 goal', done: true }] }] }] })); });
    page.on('dialog', d => d.accept());
    await page.goto(srv.url);
    await page.click('#gear');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#sBack')]);
    const file = await dl.path();
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    eq(saved.sports[0].goals[0].text, 'Score 5 goals');
    await page.evaluate(() => localStorage.removeItem('goals.v1'));
    await page.reload();
    await page.waitForSelector('text=Add your first sport');
    await page.click('#gear');
    await page.setInputFiles('#restore', file);
    await page.waitForSelector('.hero:has-text("Soccer")');
    eq((await state(page)).sports[0].goals[0].done, true);
    eq(errors.length, 0, errors.join('\n'));
    await ctx.close();
  });

  await test('a move link carries the goals to a new address: imports on an empty phone, asks first on a full one', async () => {
    const { ctx, page, errors } = await newPage(br);
    await page.addInitScript(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('goals.v1', JSON.stringify({ v: 1, active: 's1', sports: [{ id: 's1', name: 'Football', emoji: '🏈', season: 'Fall 2026', goals: [{ id: 'a', text: 'Make 20 tackles — ünïcode ✓', done: false, ms: [{ id: 'm', text: '10 tackles', done: true }] }] }] })); });
    await page.goto(srv.url);
    const link = await page.evaluate(u => window.__goals.moveLink(u), srv.url);
    eq(await page.locator('.moved').count(), 0, 'no move offer off github.io');
    // the "new address": a fresh phone with nothing saved
    const two = await newPage(br);
    await two.page.goto(link);
    let s = await two.page.evaluate(() => window.__goals.state());
    eq(s.sports[0].goals[0].text, 'Make 20 tackles — ünïcode ✓');
    eq(s.sports[0].goals[0].ms[0].done, true);
    eq(await two.page.evaluate(() => location.hash), '', 'the link part is cleared');
    await two.page.reload();
    eq((await two.page.evaluate(() => window.__goals.state())).sports.length, 1, 'kept after reload');
    // a phone that already has goals asks before replacing them
    await two.page.evaluate(() => { const d = window.__goals.state(); d.sports[0].name = 'Already here'; localStorage.setItem('goals.v1', JSON.stringify(d)); });
    two.page.once('dialog', d => d.dismiss());
    await two.page.goto(link.replace('#', '?again#'));
    eq((await two.page.evaluate(() => window.__goals.state())).sports[0].name, 'Already here', 'declined keeps what was there');
    eq(errors.length + two.errors.length, 0, errors.concat(two.errors).join('\n'));
    await ctx.close(); await two.ctx.close();
  });

  await test('opens offline after one visit (real service worker)', async () => {
    const { ctx, page, errors } = await newPage(br, { sw: true });
    await page.goto(srv.url);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload();
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.waitForTimeout(500);
    await ctx.setOffline(true);
    await page.reload();
    await page.waitForSelector('text=Season');
    assert.match(await page.textContent('.brand'), /Season/);
    await ctx.close();
  });

  await br.close(); srv.stop();
  const bad = results.filter(r => !r[1]).length;
  console.log(bad ? bad + ' failed' : 'all passed');
  process.exit(bad ? 1 : 0);
})();
