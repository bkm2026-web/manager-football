import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const src=readFileSync(new URL('../js/club-hq.js',import.meta.url),'utf8');
function load(value,fail=false){
  const win={};const c={window:win,document:{documentElement:{classList:{add(){}}}},render(){},infoRoute:(tab,section)=>({tab,section}),localStorage:{getItem(){if(fail)throw Error('blocked');return value;}}};
  runInNewContext(src,c);return win.mfClubHQ;
}
const plain=x=>JSON.parse(JSON.stringify(x));
const api=load(null);
test('safe defaults for missing, corrupt and unavailable storage',()=>{
 for(const a of [api,load('{'),load('[]'),load(null,true)])assert.deepEqual(plain(a.favorites()),plain(api.defaults()));
 assert.equal(api.defaults().length,5);
});
test('preferences deduplicate and ignore unknown routes',()=>assert.deepEqual(plain(load('["club/staff","club/staff","unknown","lot/home"]').favorites()),['club/staff','lot/home']));
test('limits favorites to five valid entries',()=>assert.equal(api.normalize([...api.defaults(),'club/staff','meci/tactica']).length,5));
test('allows one favorite and rejects an empty selection',()=>{assert.deepEqual(plain(api.normalize(['club/staff'])),['club/staff']);assert.equal(api.normalize([]).length,5);});
test('order changes only adjacent items, with no mutation',()=>{
 const a=['meci/home','lot/home','club/staff'];assert.deepEqual(plain(api.move(a,'club/staff',-1)),['meci/home','club/staff','lot/home']);assert.deepEqual(a,['meci/home','lot/home','club/staff']);assert.deepEqual(plain(api.move(a,'meci/home',-1)),a);assert.deepEqual(plain(api.move(a,'club/staff',2)),a);
});
test('read-only priority calculation uses actual budget, contracts, squad and sponsor',()=>{
 const s={club:{budget:-1,sponsor:null},squad:[{cy:1,inj:1},{cy:2,ban:1},{cy:1,loanIn:true}],offers:[{}],youth:[{age:17}],press:{}};const before=JSON.stringify(s);const p=api.priorities(s);assert.equal(p[0].title,'Buget negativ');assert.ok(p.some(x=>x.title==='Alege sponsorul'));assert.ok(p.some(x=>x.title==='1 contract la termen'));assert.ok(p.some(x=>x.title==='Disponibilitatea lotului'));assert.ok(p.some(x=>x.title==='1 oferte primite'));assert.equal(JSON.stringify(s),before);
});
test('financial constraint and seasonal priority handling',()=>{const s={club:{budget:100,sponsor:true},seasonOver:true,squad:[]};assert.equal(api.priorities(s,{blocked:true})[0].title,'Limita salarială');assert.equal(api.priorities(s).length,0);});
test('meter values stay finite and bounded',()=>{assert.equal(api.percent(-4),0);assert.equal(api.percent(120),100);assert.equal(api.percent(undefined),0);assert.equal(api.percent(72),72);});
