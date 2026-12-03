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
  assert.equal(actual.version, '2.9.17.2');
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

test('starting budgets retain affordable wages and charge surplus only above reserves', () => {
  const values = JSON.parse(evaluate(`JSON.stringify((()=>{
    const affordable=[{wage:100},{wage:100}];
    const expensive=[{wage:2000},{wage:2000}];
    return {
      affordable:openingPayroll007(affordable,50000,5000,.50),wages:affordable.map(p=>p.wage),
      expensive:openingPayroll007(expensive,50000,20000,.50),revised:expensive.map(p=>p.wage),
      dividends:[surplusDistribution007(290000,80000,100000,100000),
        surplusDistribution007(350000,40000,100000,100000),
        surplusDistribution007(1000000,80000,100000,100000),
        surplusDistribution007(1000000,-5000,100000,100000)],
    };
  })())`));
  assert.equal(values.affordable, 1);
  assert.deepEqual(values.wages, [100, 100]);
  assert.ok(values.expensive < 1 && 52 * values.revised.reduce((a, b) => a + b, 0) <= 25_000);
  assert.deepEqual(values.dividends, [0, 26_400, 80_000, 0]);
});

test('old and new confederations are versioned and World Cup places cover all regions', () => {
  const actual = JSON.parse(evaluate(`JSON.stringify((()=>{
    const revised=['Australia','Israel','Kazahstan'].map(c=>[regionOf(c),competitionRegion008(c)]);
    const all=Object.keys(WORLD_NATION_SLOTS008).flatMap((region,i)=>Array.from({length:18},(_,j)=>({
      region,name:region+j,str:100-i*5-j/10,
    })));
    const participants=worldNationEntrants008([...all,all[0]]);
    const counts=Object.fromEntries(Object.keys(WORLD_NATION_SLOTS008)
      .map(region=>[region,participants.filter(n=>n.region===region).length]));
    const flag=state.expansionRulesVersion;
    try{
      delete state.expansionRulesVersion;
      return { revised,old:competitionRegion008('Australia'),counts,expected:WORLD_NATION_SLOTS008,
        unique:new Set(participants.map(n=>n.name)).size };
    }finally{state.expansionRulesVersion=flag;}
  })())`));
  assert.deepEqual(actual.revised, [['Oceania', 'Asia'], ['Asia', 'Europa'], ['Asia', 'Europa']]);
  assert.equal(actual.old, 'Oceania');
  assert.deepEqual(actual.counts, actual.expected);
  assert.equal(actual.unique, 32);
});

test('attempting to close a completed season again cannot pay prize money again', () => {
  const unchanged = evaluate(`(()=>{
    const snapshot=()=>JSON.stringify([state.club.budget,state.financeYears,state.globalHistory,state.history]);
    const old=state.seasonOver;
    state.seasonOver=true;
    const before=snapshot();
    try{endSeason();return snapshot()===before;}finally{state.seasonOver=old;}
  })()`);
  assert.equal(unchanged, true);
});

test('season tickets are charged once and retain the sold seats', () => {
  const values = JSON.parse(evaluate(`JSON.stringify((()=>{
    const c=state.club;
    const previous={...c,financeYear:{...account176()}};
    const log=state.finLog.slice(),journal=state.cashJournal,loanNet=state.loanNet;
    try{
      c.seasonTix=true;
      const before=c.budget;
      sellSeasonTickets();
      const sale=c.budget,sold=c.stN;
      sellSeasonTickets();
      return {charged:sale>before,unchanged:c.budget===sale&&c.stN===sold,sold};
    }finally{
      state.club=previous;
      state.finLog=log;
      state.cashJournal=journal;
      state.loanNet=loanNet;
    }
  })())`));
  assert.equal(values.charged, true);
  assert.equal(values.unchanged, true);
  assert.ok(values.sold > 0);
});

test('over-indebted AI clubs restructure once without receiving cash', () => {
  const values = JSON.parse(evaluate(`JSON.stringify((()=>{
    const club={money:300,recovery27:{active:true,principal:3500,interestDue:800}};
    restructureAI007(club,1000);
    restructureAI007(club,1000);
    return {cash:club.money,debt:recoveryDebt27(club),writedown:club.restructuring007.total,
      count:club.restructuring007.count,penalty:club.pointsPenalty178};
  })())`));
  assert.deepEqual(values, { cash: 300, debt: 2000, writedown: 2300, count: 1, penalty: 3 });
});
