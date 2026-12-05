import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createEngineContext} from '../scripts/engine-harness.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx=createEngineContext(read('js/engine.js'));
const run=s=>vm.runInContext(s,ctx,{timeout:60_000});
const ui=read('js/ui.js'),start=ui.indexOf('// BEGIN LW32 DECISION SUPPORT'),end=ui.indexOf('// END LW32 DECISION SUPPORT');
assert.ok(start>=0&&end>start);
run(ui.slice(start,end));
run(`render=()=>{};noSave=true;selectedChallenge='zero';chosenOwner178='business';uidCounter=1700000000000;let lw32seed=2917;Math.random=()=>{lw32seed=(Math.imul(lw32seed,1664525)+1013904223)>>>0;return lw32seed/4294967296};newGame('FC Orizont',false,'România','expert',4);`);
const snapshot=()=>run(`JSON.stringify({budget:state.club.budget,players:state.squad,staff:state.club.staff,board:state.board,tactic:state.club.tactic,formation:state.club.formation,mandate:state.club.deleg241,season:state.season,week:state.week,market:state.market,youth:state.youth,projects:state.projects})`);
test('all contextual screens show advice without changing club or market',()=>{
 const before=snapshot();
 for(const [t,r] of [['meci','home'],['meci','tactica'],['club','finante'],['club','staff'],['club','responsabilitati'],['club','conducere'],['club','facilitati'],['piata','home'],['piata','oferte'],['lot','academie'],['lot','antrenament']]){
  const html=run(`lw32Panel(${JSON.stringify(t)},${JSON.stringify(r)})`);assert.match(html,/lw32decision/,`${t}/${r}`);assert.doesNotMatch(html,/NaN|undefined|Infinity/,`${t}/${r}`);
 }
 assert.equal(snapshot(),before);
});
test('transfer estimate includes transfer fee, rounded commission and 52 weekly wages',()=>{
 assert.equal(run('lw32TransferEstimate({price:1000,wage:100}).year'),6240);
 assert.equal(run('lw32TransferEstimate({price:0,wage:100,est:{lo:1}}).year'),5200);
 assert.equal(run('lw32TransferEstimate({price:1000,wage:100,est:{lo:1}}).known'),false);
});
test('actual market row shows cost, and unscouted players stay estimated',()=>{
 const before=snapshot();const html=run(`(()=>{const p=state.market.find(p=>p.est&&!p.scouted)||state.market[0];return marketRow(p,weakestStarters())})()`);assert.match(html,/lw32offer/);assert.match(html,/52 săpt\./);assert.match(html,/Rating estimat|Rating cunoscut/);assert.equal(snapshot(),before);
});
test('owner protection and scenario reputation appear in user advice',()=>{
 assert.match(run("lw32Panel('club','conducere')"),/Nu poți fi demis/);assert.match(run("lw32Panel('club','conducere')"),/reputație 0\/100/);
});
test('manual mandate and effective strength explained, no new action is executed',()=>{
 const before=snapshot();const h=run("lw32Panel('meci','tactica')");assert.match(h,/Manual/);assert.match(h,/Puterea estimată/);assert.match(h,/nu execută tactica/);assert.equal(snapshot(),before);
});
test('inserts a visible panel after existing navigation and preserves original controls',()=>{
 assert.equal(run(`lw32Insert('<header>H</header><button>OK</button>','<section>A</section>')`),'<header>H</header><section>A</section><button>OK</button>');
});
