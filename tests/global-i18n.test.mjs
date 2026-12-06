import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createEngineContext} from '../scripts/engine-harness.mjs';
const source=readFileSync(new URL('../js/mf-i18n.js',import.meta.url),'utf8');
function load(stored,language){const values=new Map([['mf.global.language.v1',stored],['career','unchanged']]);const c=vm.createContext({navigator:{language},localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}});vm.runInContext(source,c);return [c.MFI18n,values];}
test('locale preference and browser defaults',()=>{assert.equal(load(null,'ro-RO')[0].getLanguage(),'ro');assert.equal(load(null,'en-GB')[0].getLanguage(),'en');assert.equal(load('ro','en-GB')[0].getLanguage(),'ro');assert.equal(load('invalid','fr-FR')[0].getLanguage(),'en');});
test('language changes are separate from save storage',()=>{const [a,v]=load('ro','ro');assert.equal(a.translate('Carieră nouă'),'Carieră nouă');a.setLanguage('en');assert.equal(a.translate('Carieră nouă'),'New career');assert.equal(a.translate('79 asociații'),'79 associations');assert.equal(a.translate('FC Example'),'FC Example');assert.equal(v.get('career'),'unchanged');assert.equal(v.get(a.key),'en');a.setLanguage('ro');assert.equal(a.translate('Carieră nouă'),'Carieră nouă');});
test('catalog labels available without changing country identifiers',()=>{const [a]=load('en','en');const c=createEngineContext(readFileSync(new URL('../js/engine.js',import.meta.url),'utf8'));const names=vm.runInContext('wizardWorld2917().map(x=>x[0])',c);assert.equal(names.length,79);for(const n of names)assert.ok(a.translate(n).length);assert.equal(a.translate('România'),'Romania');assert.equal(a.translate('SUA'),'United States');});
test('Beta 2 static gameplay and editor labels translate without modifying unknown names',()=>{
 const [a]=load('en','en');
 for(const [ro,en] of [['Piața de transferuri','Transfer market'],['Fluier de start','Kick-off'],['Finanțe detaliate','Detailed finances'],['Reguli competiții Sandbox','Sandbox competition rules'],['Joacă liber. Alege ce îți trebuie.','Play freely. Choose what you need.']]){assert.equal(a.translate(ro),en);assert.equal(a.translate(ro,'ro'),ro);}
 assert.equal(a.translate('FC Example United'),'FC Example United');
});
test('Beta 2 marks only literal text, not dynamic club or player names',()=>{
 for(const file of ['engine.js','ui.js','club-hq.js','mf-store.js','world-editor.js','launch-hq.js']){
  const source=readFileSync(new URL('../js/'+file,import.meta.url),'utf8');
  for(const match of source.matchAll(/<([a-z0-9]+)\b[^<>]*\bdata-mf-static\b[^<>]*>([^<]*)<\/\1>/g))assert.ok(!match[2].includes('${'));
 }
});
test('legacy match commentary localizes known event patterns without changing names or scores',()=>{
 const [a]=load('en','en');const raw='12′ GOL! Émile Laurent marchează pentru FC Viscri, după pasa lui Finn Weber. 1–0';
 assert.equal(a.commentary(raw),'12′ GOAL! Émile Laurent scores for FC Viscri, assisted by Finn Weber. 1–0');
 assert.equal(a.commentary(raw,'ro'),raw);assert.equal(a.commentary('Unknown legacy text'),'Unknown legacy text');
 assert.equal(a.commentary('45′ Pauză. 1–0'),'45′ Half-time. 1–0');
});
test('Beta 2B translates all 20 challenge descriptions and goals without mutating their definitions',()=>{
 const [a]=load('en','en');const c=vm.createContext({});vm.runInContext(readFileSync(new URL('../js/mf-challenges.js',import.meta.url),'utf8'),c);const defs=c.MFChallenges.definitions();assert.equal(defs.length,20);
 for(const x of defs){for(const key of ['desc','goal']){assert.notEqual(a.translate(x[key],'en'),x[key]);assert.equal(a.translate(x[key],'ro'),x[key]);}assert.equal(a.translate(x.goal+' · 0/1','en'),a.translate(x.goal,'en')+' · 0/1');}
 assert.equal(a.translate('Minute U23: 50% · 8 meciuri urmărite'),'U23 minutes: 50% · 8 matches tracked');assert.equal(a.translate('Recrutări nepermise: 2'),'Prohibited recruitment: 2');assert.equal(JSON.stringify(c.MFChallenges.definitions()),JSON.stringify(defs));
});
test('Beta 2C static audit has no remaining diacritic candidates in scanned elements',()=>{
 const [a]=load('en','en');
 for(const file of ['engine.js','ui.js','club-hq.js','mf-store.js','world-editor.js','launch-hq.js']){
  const s=readFileSync(new URL('../js/'+file,import.meta.url),'utf8');
  for(const m of s.matchAll(/<(h[234]|th|summary|dt|button|p|label)\b([^<>]*?)>([^<>{}$]+)<\/\1>/g)){
   const t=m[3].trim();if(!/[ăâîșțĂÂÎȘȚ]/u.test(t))continue;
   assert.notEqual(a.translate(t,'en'),t,file+': '+t);assert.equal(a.translate(t,'ro'),t);
  }
 }
});
test('RC2 live events and knockout summaries preserve names and Romanian originals',()=>{
 const [a]=load('en','en');
 for(const [ro,en] of [
 ['12′ 🟨 Galben: Émile Laurent.','12′ 🟨 Yellow card: Émile Laurent.'],
 ['14′ 🟥 Eliminare: Finn Weber.','14′ 🟥 Red card: Finn Weber.'],
 ['16′ Accidentare: Finn Weber părăsește terenul.','16′ Injury: Finn Weber leaves the pitch.'],
 ['22′ Fault · lovitură liberă: Finn Weber.','22′ Foul · free kick: Finn Weber.'],
 ['60′ Schimbare: Finn Weber → Émile Laurent.','60′ Substitution: Finn Weber → Émile Laurent.'],
 ['45′ Discurs: calmează echipa.','45′ Team talk: calm the team.'],
 ['45′ Discurs: motivează echipa.','45′ Team talk: motivate the team.'],
 ['Scor general: FC Viscri 2–1 FC Example.','Aggregate score: FC Viscri 2–1 FC Example.'],
 ['Penalty-uri: se califică FC Viscri.','Penalties: FC Viscri advances.'],
 ['Se califică FC Viscri.','FC Viscri advances.']]){assert.equal(a.commentary(ro),en);assert.equal(a.commentary(ro,'ro'),ro);}
});
test('RC6 actual live shot and opposition decisions preserve names and Romanian source',()=>{
 const [a]=load('en','en');
 const cases=[['23′ Ocazie: Ștefan Pop șutează pe poartă, fără gol.','23′ Chance: Ștefan Pop shoots on target, no goal.'],['31′ Atac advers: João Silva trimite pe lângă poartă.','31′ Opposition attack: João Silva shoots wide.'],['65′ Minutul 65. 1–0. Ultima ocazie pentru schimbări.','65′ Minute 65. 1–0. Last chance for substitutions.'],['58′ Adversar: Ștefan Pop → João Silva: Energie și eficiență.','58′ Opponent: Ștefan Pop → João Silva: Energy and efficiency.'],['61′ Adversar: Avantaj pe tabelă: protejează rezultatul.','61′ Opponent: Ahead: protect the lead.'],['Mingea este în joc','Ball in play'],['Fluier final','Final whistle']];
 for(const [ro,en] of cases){assert.equal(a.commentary(ro),en);assert.equal(a.commentary(ro,'ro'),ro);}
 assert.equal(a.commentary('61′ Adversar: Unknown reason.'),'61′ Adversar: Unknown reason.');
 assert.match(source,/details\.comm li, #keyLive/);
});

test('Final Build save transfer messages preserve slots, filenames and club names',()=>{
 const [a]=load('en','en');
 const cases=[['Se verifică salvarea…','Checking the save…'],['Pregătit: FC_Viscri.json.gz · 42 KiB.','Ready: FC_Viscri.json.gz · 42 KiB.'],['Destinație: slot 2 · FC Viscri · S4. Exportă cariera existentă înainte de înlocuire.','Destination: slot 2 · FC Viscri · S4. Export the existing career before replacing it.'],['Import reușit. Cariera a fost salvată în slotul 2 și este deschisă. Închide acest dialog pentru a continua.','Import successful. The career is saved in slot 2 and is open. Close this dialog to continue.']];
 for(const [ro,en] of cases){assert.equal(a.translate(ro),en);assert.equal(a.translate(ro,'ro'),ro);}
});
