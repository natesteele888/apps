// Read 20 short reader codes, end to end against the Auth and Firestore emulators with the real rules and the app's own cloud.js.
// Run: cd toolbox && npm install && npm run test:join
// A parent's phone makes a code; an iPhone home-screen app types it, is sent to "Google" and back (the emulator stands in for
// Google's sign-in), and must end up linked to that one reader. A used code, a made-up code and a forged trip back must fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'r20join-'));
const run = (env, name, ...args) => JSON.parse(execFileSync(process.execPath, [new URL('./read20-phone.cjs', import.meta.url).pathname, join(dir, name + '.json'), ...args], { encoding: 'utf8', env: { ...process.env, ...env } }).trim().split('\n').pop());
const phone = (name, ...args) => run({}, name, ...args);

test('read20 join: a code from the parent puts that one reader on an iPhone home-screen app', () => {
  const dad = phone('dad', 'parent');
  assert.match(dad.code, /^[A-HJKMNP-Z2-9]{6}$/); assert.match(dad.readerKey, /^[a-z2-7]{20}$/);
  const start = phone('mom', 'ios-start', dad.code);
  const q = new URL(start.assigned);
  assert.equal(q.origin + q.pathname, 'https://accounts.google.com/o/oauth2/v2/auth', 'the iPhone goes to Google itself, not to Firebase\'s pop-up or redirect');
  assert.equal(start.q.redirect_uri, 'https://natesteele888.github.io/apps/read20/', 'and Google sends it back to the app');
  assert.equal(start.q.response_type, 'id_token'); assert.ok(start.q.nonce.length >= 32 && start.q.state.length >= 32);
  assert.equal(start.pending, dad.code, 'the code waits for the trip back');
  const back = phone('mom', 'ios-back');
  assert.equal(back.user, 'google.com', 'signed in with Google');
  assert.deepEqual(back.kid, { id: dad.gid, key: dad.readerKey }, 'linked to the one reader');
  assert.deepEqual(back.names, ['ReaderG'], 'only that reader, none of the others'); assert.equal(back.sec, 1200, 'with the reading the parent\'s phone has');
  assert.equal(back.hashLeft, '', 'the sign-in is taken off the address');
  const again = phone('other', 'android-join', 'stranger1', dad.code);
  assert.equal(again.ok, false); assert.equal(again.status, 'badcode', 'a used code does nothing'); assert.equal(again.kid, null);
  const fake = phone('other2', 'android-join', 'stranger2', 'ZZZZZZ');
  assert.equal(fake.status, 'badcode', 'a made-up code does nothing'); assert.equal(fake.kid, null);
});
test('read20 join: a trip back from Google with a state this phone did not make signs nothing in', () => {
  const dad = phone('dad2', 'parent');
  run({ BADSTATE: '1' }, 'mom2', 'ios-start', dad.code);
  const back = phone('mom2', 'ios-back');
  assert.equal(back.user, null, 'not signed in'); assert.equal(back.kid, null, 'not linked'); assert.equal(back.hashLeft, '', 'the address is cleaned anyway');
});
