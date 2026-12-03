import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { before, test } from 'node:test';
import vm from 'node:vm';
import { createEngineContext } from '../scripts/engine-harness.mjs';

let engine;
const evaluate = expression => vm.runInContext(expression, engine, { timeout: 30_000 });

before(async () => {
  const source = await readFile(new URL('../js/engine.js', import.meta.url), 'utf8');
  engine = createEngineContext(source);
  evaluate(`
    startSyntheticCareer({
      name: RO_DRAFT_2917[0][0][0],
      country: 'România',
      difficulty: 'accesibil',
      seed: 2917,
    });
  `);
});

test('accepts a valid synthetic career', () => {
  assert.doesNotThrow(() => evaluate('validateSave(state)'));
});

test('rejects duplicate player identifiers', () => {
  assert.throws(() => evaluate(`
    validateSave({ ...state, squad: [state.squad[0], ...state.squad.slice(0, -1)] });
  `), /identificator jucător invalid sau duplicat/i);
});

test('rejects an invalid age and allows a points deduction', () => {
  assert.throws(() => evaluate(`
    const [player, ...roster] = state.squad;
    validateSave({ ...state, squad: [{ ...player, age: -1 }, ...roster] });
  `), /vârst/i);

  assert.doesNotThrow(() => evaluate(`
    const clubId = Object.keys(state.table)[0];
    const table = { ...state.table, [clubId]: { ...state.table[clubId], pts: -3 } };
    validateSave({ ...state, table });
  `));
});
