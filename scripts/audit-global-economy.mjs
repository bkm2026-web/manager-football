// Read-only synthetic career audit. No browser, real saves, network or gameplay tuning.
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {createEngineContext} from './engine-harness.mjs';
const args=process.argv.slice(2), options=new Map();
const allowed=['--country','--profile','--start','--difficulty','--seed','--seasons','--timeout-ms','--report'];
for(let i=0;i<args.length;i+=2){const [k,v]=args.slice(i,i+2);if(!allowed.includes(k)||!v||v.startsWith('--')||options.has(k))throw Error('Invalid option: '+k);options.set(k,v);}
const opt=(k,d)=>options.get(k)??d;
const config={country:opt('--country','CAN'),profile:opt('--profile','original'),start:opt('--start','lowest'),difficulty:opt('--difficulty','accesibil'),seed:Number(opt('--seed','2917')),seasons:Number(opt('--seasons','3')),timeoutMs:Number(opt('--timeout-ms','180000'))};
if(!['original','master'].includes(config.profile)||!['lowest','takeover'].includes(config.start)||!['accesibil','realist','expert'].includes(config.difficulty)||!Number.isInteger(config.seed)||config.seed<0||config.seed>0xffffffff||!Number.isInteger(config.seasons)||config.seasons<1||config.seasons>25||!Number.isInteger(config.timeoutMs)||config.timeoutMs<1000||config.timeoutMs>3600000)throw Error('Invalid audit configuration');
const source=fs.readFileSync(new URL('../js/engine.js',import.meta.url),'utf8'), c=createEngineContext(source);
c.config=config;
const run=code=>vm.runInContext(code,c,{timeout:config.timeoutMs});
const read=code=>JSON.parse(run('JSON.stringify('+code+')'));
const report={schema:1,environment:'Node VM synthetic career, engine only',node:process.version,engineSha256:createHash('sha256').update(source).digest('hex'),config,scope:null,seasons:[],status:'RUNNING',stop:null};
const dest=opt('--report',null);
function persist(){if(dest){fs.writeFileSync(dest+'.tmp',JSON.stringify(report,null,2)+'\n');fs.renameSync(dest+'.tmp',dest);}}
try{
 report.scope=read(`(()=>{
  const row=WORLD_DRAFT_2917.find(x=>x[1]===config.country||x[0]===config.country);if(!row)throw Error('Unknown association '+config.country);
  if(config.start==='lowest')selectedChallenge='zero';
  startSyntheticCareer({name:config.start==='lowest'?'FC Economy QA':row[4][0],country:row[0],difficulty:config.difficulty,seed:config.seed,takeover:config.start==='takeover'});
  if(activeCode()!==row[1])throw Error('Unexpected association');
  if(config.profile==='master'){state.club.deleg241.economyMF31='balanced';state.masterProfile21='master';}
  else state.masterProfile21='rc8';
  if(masterFullActive21()!==(config.profile==='master'))throw Error('Unexpected engine profile');
  const scope=marketScope161(),keys=scope.flatMap(x=>x.divisions.map(d=>x.code+'|'+d));
  if(scope.length!==79||keys.length!==174)throw Error('Unexpected world coverage');
  validateSave(state);return {associations:scope.length,divisions:keys.length,keys,clubs:state.teams.length+state.foreign.length,code:row[1],userDivision:myDiv()};
 })()`);
 persist();
 for(let i=0;i<config.seasons;i++){
  const result=read(`(()=>{
   if(state.seasonOver&&!state.fired)newSeason();
   if(state.fired)return {completed:false,fired:true,errors:{},warnings:{},stop:'Manager dismissed'};
   if(masterFullActive21()!==(config.profile==='master'))throw Error('Unexpected engine profile');
   const season=state.season,a=runAudit29(1),r=a.rows[0],h=state.marketHistory25?.at(-1);
   validateSave(state);
   if(!r?.completed)return {season,completed:false,fired:!!state.fired,errors:a.errors,warnings:a.warnings,stop:a.stop,elapsedMs:a.elapsedMs};
   if(h?.season!==season||h.partial)throw Error('Missing complete season snapshot');
   const keys=marketScope161().flatMap(x=>x.divisions.map(d=>x.code+'|'+d)),rows=h.rows;
   if(keys.length!==Object.keys(rows).length||keys.some(k=>!Object.hasOwn(rows,k)))throw Error('Missing or unexpected division rows');
   for(const [key,row] of Object.entries(rows)){
    if(row.transferPartial161||!Number.isInteger(row.n)||row.n<0||!Number.isInteger(row.clubCount161)||row.clubCount161<1)throw Error('Invalid row '+key);
    if(Object.values(row).some(v=>typeof v==='number'&&!Number.isFinite(v)))throw Error('Nonfinite row '+key);
    if(row.clubs>row.clubCount161||row.wageOK+row.wageOver>row.clubs||row.cashSample161>row.clubCount161||row.debtSample161>row.clubCount161||row.u21Count161>row.ageSample161)throw Error('Invalid samples '+key);
   }
   const values=Object.values(rows),sum=k=>values.reduce((n,r)=>n+(r[k]??0),0),clubs=state.teams.length+state.foreign.length;
   if(sum('clubCount161')!==clubs)throw Error('Club coverage mismatch');
   if(sum('cashSample161')!==clubs||sum('debtSample161')!==clubs)throw Error('Missing valid cash/debt');
   const bytes=new TextEncoder().encode(JSON.stringify(packState177(state,nationFor177(state)))).byteLength;
   return {season,completed:true,fired:!!state.fired,profile:state.masterProfile21,errors:a.errors,warnings:a.warnings,stop:a.stop,matches:a.total.matches,aiMatches:a.total.aiMatches,elapsedMs:a.elapsedMs,user:{division:r.division,position:r.position,startCash:r.startCash,endCash:r.endCash,realizedPayroll:r.realizedPayroll},coverage:{associations:new Set(keys.map(k=>k.split('|')[0])).size,divisions:keys.length,clubs,financeSample:sum('clubs'),wageOver:sum('wageOver'),debtClubs:sum('debtClubs161'),negativeCash:sum('negativeCash161'),rosterSample:sum('rosterCount298'),paidTransfers:sum('n'),paidFees:sum('nominal'),divisionsWithPaidSample:values.filter(r=>r.n>=3).length,compactBytes:bytes},rows};
  })()`);
  report.seasons.push(result);
  if(Object.keys(result.errors).length){report.status='FAIL';report.stop=result.stop;break;}
  if(!result.completed){report.status=result.fired?'STOPPED':'FAIL';report.stop=result.stop;break;}
  if(result.fired&&i+1<config.seasons){report.status='STOPPED';report.stop='Manager dismissed after completed season';break;}
  if(i+1===config.seasons)report.status='PASS';
  console.error('CHECKPOINT '+JSON.stringify({season:result.season,coverage:result.coverage,errors:result.errors,warnings:result.warnings,fired:result.fired}));persist();
 }
}catch(e){report.status=e.code==='ERR_SCRIPT_EXECUTION_TIMEOUT'?'BLOCKED':'FAIL';report.stop=String(e.message||e);}
if(report.status==='RUNNING')report.status='FAIL';
persist();
console.log(JSON.stringify(dest?{status:report.status,stop:report.stop,config,completed:report.seasons.filter(x=>x.completed).length,report:dest}:report,null,2));
process.exitCode=report.status==='PASS'?0:report.status==='STOPPED'||report.status==='BLOCKED'?2:1;
