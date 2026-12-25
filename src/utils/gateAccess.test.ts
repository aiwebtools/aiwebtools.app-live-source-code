// @ts-ignore Bun test runtime
import { expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { GATE_PASS_KEY, clearPass, parsePass, readPass, storePass, verifyPass } from './gateAccess';

const store = () => { const values = new Map<string, string>(); return { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); }, removeItem: (key: string) => { values.delete(key); } }; };
const future = Date.now() + 3600_000;
const forged = `${future}.${'A'.repeat(86)}`;

test('browser state alone never opens the gate', async () => {
  expect(parsePass('1')).toBeNull();
  expect(parsePass(null)).toBeNull();
  expect(await verifyPass('1')).toBe(false);
  expect(await verifyPass(forged)).toBe(false);
});
test('an expired pass is refused', () => {
  expect(parsePass(forged, future - 1)).not.toBeNull();
  expect(parsePass(forged, future + 1)).toBeNull();
});
test('a pass is kept in both stores, survives a blocked one and is removed by re-lock', () => {
  const blocked = { getItem: () => { throw Error('blocked'); }, setItem: () => { throw Error('blocked'); }, removeItem: () => { throw Error('blocked'); } };
  const session = store();
  storePass(forged, [blocked, session]);
  expect(readPass([blocked, session])).toBe(forged);
  clearPass([blocked, session]);
  expect(session.getItem(GATE_PASS_KEY)).toBeNull();
});
test('the access code is never written in the website code', () => {
  const files = ['src/utils/gateAccess.ts', ...readdirSync('src/components/access-gate').map(name => `src/components/access-gate/${name}`), 'supabase/functions/access-gate/index.ts'];
  const code = ['77', '45'].join('');
  for (const file of files) expect(readFileSync(file, 'utf8').includes(code)).toBe(false);
});
