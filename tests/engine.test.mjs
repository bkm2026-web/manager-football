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

test('schedules both legs for an odd number of clubs without fake fixtures', () => {
  const fixtures = JSON.parse(evaluate('JSON.stringify(makeFixtures([0,1,2,3,4]))'));
  assert.equal(fixtures.length, 10);
  const pairs = new Set();
  for (const round of fixtures) {
    assert.equal(round.length, 2);
    const clubs = round.flat();
    assert.equal(new Set(clubs).size, 4);
    assert.ok(clubs.every(id => id >= 0 && id < 5));
    for (const match of round) pairs.add(match.join('-'));
  }
  assert.equal(pairs.size, 20);
  assert.equal(fixtures.filter(round => round.some(match => match.includes(0))).length, 8);
});

test('sets up both Romanian splits, preserving point and match rules for each tier', () => {
  const actual = JSON.parse(evaluate(`JSON.stringify((()=>{
    const top=divIds(1),second=divIds(2);
    const table=Object.fromEntries([...top,...second].map((id,i)=>[id,{...emptyRow(),pts:100-i}]));
    const one=leagueSchedule006(top,1),two=leagueSchedule006(second,2);
    const split=beginSplit006(one,top,table,1);
    const split2=beginSplit006(two,second,table,2);
    return {
      opening:[one.length,two.length], groups:[split.top.length,split.bottom.length,split2.top.length,split2.bottom.length,split2.groupB.length],
      points:[table[top[0]].pts,table[top[1]].pts,table[second[0]].pts], rounded:split.rounded.includes(top[1]),
      tieOrder:splitTable(split,table).slice(0,2).map(t=>t.id),
      expectedOrder:top.slice(0,2),
      firstGroupA:split2.bottom[0],expectedFirstA:second[6],
      matches:[one.slice(30).flat().length,two.slice(21).flat().length],
      version:state.release,
    };
  })())`));
  assert.deepEqual(actual.opening, [40, 31]);
  assert.deepEqual(actual.groups, [6, 10, 6, 8, 8]);
  assert.deepEqual(actual.points, [50, 50, 84]);
  assert.equal(actual.rounded, true);
  assert.deepEqual(actual.tieOrder, actual.expectedOrder);
  assert.equal(actual.firstGroupA, actual.expectedFirstA);
  assert.deepEqual(actual.matches, [75, 86]);
  assert.equal(actual.version, '2.9.17.1');
});

test('keeps exchanges closed and applies both Romanian promotion ties', () => {
  const actual = JSON.parse(evaluate(`JSON.stringify((()=>{
    const top=divIds(1).map(id=>({id})),second=divIds(2).map(id=>({id}));
    const original=simMatch;
    simMatch=()=>[1,0];
    try{
      const result=promotionPlan25('ROU',top,second);
      return {
        closed:['USA','MEX','AUS'].map(code=>promotionPlan25(code,top,second)),
        single:promotionPlan25('CAN',top,[]),
        pairings:result.playoff.ties.map(t=>t.games.map(g=>[g.h,g.a])),
        expected:[[second[2].id,top.at(-3).id],[second[3].id,top.at(-4).id]],
        count:[result.up.length,result.down.length],
        swiss:swissRouteEligible006({id:1,cc:'SUI',name:'FC Triesenberg'}),
      };
    }finally{simMatch=original;}
  })())`));
  for (const closed of [...actual.closed, actual.single]) assert.deepEqual(closed, { up: [], down: [], playoff: null });
  assert.deepEqual(actual.pairings, actual.expected.map(pair => [pair, pair.toReversed()]));
  assert.equal(actual.count[0], actual.count[1]);
  assert.equal(actual.swiss, false);
});
