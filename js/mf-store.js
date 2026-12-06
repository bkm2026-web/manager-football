/* MON-02: session-only demo grants. No checkout, payment or production licence. */
(function(){
 'use strict';
 const editions=[
  {id:'free',name:'FREE',price:0,tag:'Carieră completă',desc:'Motorul integral, toate dificultățile, toate țările și funcțiile normale.',features:['Sezoane nelimitate','Staff 1–5 și ajutor contextual','Salvări și export de bază']},
  {id:'pro',name:'PRO',price:4999,tag:'Libertate creativă',desc:'World Studio PRO și instrumente de analiză și simulare.',features:['Editor avansat, transferuri și configurare ligi Sandbox, jurnal','Analiză istorică, export CSV și șabloane Sandbox','Simulare până la 3 sezoane, cu oprire la decizii','3 sloturi locale suplimentare (6 în total; Drive rămâne 1–3)']},
  {id:'ultimate',name:'ULTIMATE',price:8999,tag:'Ediție extinsă',desc:'PRO plus cele patru provocări și toate colecțiile vizuale disponibile.',features:['Toate funcțiile PRO demo','4 provocări Sandbox cu obiective urmărite','4 colecții vizuale · echipamente, embleme, teme, stadion']}
 ];
 const packs=[
  {id:'road',name:'Road to Glory',price:999,tag:'Provocare',desc:'Ascensiune de la nivel regional la vârf. Șablon de start și obiectiv: câștigă prima ligă.'},
  {id:'giants',name:'Fallen Giants',price:999,tag:'Reconstrucție',desc:'Reconstruiește clubul ales și câștigă un trofeu intern.'},
  {id:'world',name:'World Tour',price:999,tag:'Carieră internațională',desc:'Provocare de carieră în cel puțin două țări jucabile existente. Nu adaugă ligi noi.'},
  {id:'academy',name:'Academy Challenge',price:999,tag:'Dezvoltare',desc:'Academie dezvoltată și obiectiv: cinci absolvenți în lotul de seniori.'}
 ];
 const cosmetics=[
  {id:'kits',name:'Echipamente',price:499,tag:'Identitate',desc:'Trei modele de tricouri originale, vizibile în identitatea clubului.'},
  {id:'badges',name:'Embleme premium',price:499,tag:'Identitate',desc:'Trei forme de emblemă originale, afișate pentru clubul propriu.'},
  {id:'themes',name:'Teme vizuale',price:999,tag:'Afișare',desc:'Trei accente cromatice alternative pentru Club HQ.'},
  {id:'stadiums',name:'Designuri stadion',price:999,tag:'Infrastructură',desc:'Trei modele vizuale pentru planul stadionului, fără bonus sportiv.'}
 ];
 const moneyRO=cents=>cents===0?'Gratuit':(cents/100).toLocaleString('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2})+' lei';
 const knownEdition=id=>editions.some(x=>x.id===id);
 const capital=[[500000,499,'Investitor local'],[2000000,999,'Investitor regional'],[10000000,1999,'Investitor național'],[50000000,3999,'Magnat']].map(([amount,price,name],i)=>({id:'capital'+i,amount,price,name,tag:'Capital Sandbox',desc:'Adaugă '+amount.toLocaleString('ro-RO')+' € în club, prin registrul financiar.'}));
 const editor={id:'editor',name:'World Studio PRO',price:2999,tag:'Licență individuală demo',desc:'Editor, jurnal, șabloane și simularea unui sezon.'};
 const catalog=[editor,...packs,...cosmetics,...capital];
 const grants=new Set();
 const hasProduct=id=>catalog.some(x=>x.id===id)&&(grants.has(id)||id==='editor'&&selected!=='free'||selected==='ultimate'&&[...packs,...cosmetics].some(x=>x.id===id));
 function grant(id){if(!catalog.some(x=>x.id===id))throw Error('Produs necunoscut.');grants.add(id);return id;}
 const hasAdvanced=()=>selected==='pro'||selected==='ultimate';
 const product=id=>{const x=catalog.find(x=>x.id===id);return x?{...x}:null;};
 const styleOptions={kits:[['classic','Clasic'],['stripes','Dungi verticale'],['sash','Diagonală'],['halves','Două culori']],badges:[['classic','Implicit'],['shield','Scut'],['round','Circular'],['diamond','Romb']],themes:[['classic','Club HQ'],['ocean','Ocean'],['amber','Chihlimbar'],['violet','Amethyst']],stadiums:[['classic','Implicit'],['arena','Arena'],['heritage','Tradițional'],['modern','Modern']]};
 const choices=k=>(Object.hasOwn(styleOptions,k)?styleOptions[k]:[]).map(x=>x.slice());
 const validChoice=(k,v)=>choices(k).some(x=>x[0]===v);
 const clubKey=s=>s?.teams?.[0]?.clubKey176||((s?.teams?.[0]?.cc||s?.country||'')+'|'+(s?.teams?.[0]?.name||''));
 function appearance(s){const x=s?.mfStudioProducts?.style||{};return {themes:x.themes||'classic',...Object.fromEntries(['kits','badges','stadiums'].map(k=>[k,x.club===clubKey(s)?x[k]||'classic':'classic']))};}
 function productMetadataValid(s){const x=s?.mfStudioProducts;if(x===undefined)return;if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).some(k=>!['style','challenge'].includes(k)))throw Error('Metadate produse invalide.');if(x.style!==undefined){const t=x.style;if(!t||typeof t!=='object'||Array.isArray(t)||typeof t.club!=='string'||t.club.length>200||Object.keys(t).some(k=>k!=='club'&&!validChoice(k,t[k])))throw Error('Identitate vizuală invalidă.');}if(x.challenge!==undefined&&(!x.challenge||!packs.some(p=>p.id===x.challenge.id)||Object.keys(x.challenge).some(k=>k!=='id')))throw Error('Provocare invalidă.');}
 function challengeProgress(s,id=s?.mfStudioProducts?.challenge?.id){const h=s?.history||[],m=s?.managerCareer||{};if(id==='road')return {goal:'Titlu în prima ligă',value:h.some(x=>x.div===1&&x.pos===1)?1:0,target:1};if(id==='giants')return {goal:'Titlu sau cupă națională',value:h.some(x=>x.div===1&&x.pos===1||x.cupW)?1:0,target:1};if(id==='academy')return {goal:'Absolvenți ai academiei în lot',value:(s?.squad||[]).filter(p=>p.aca).length,target:5};if(id==='world')return {goal:'Țări diferite antrenate',value:new Set((m.clubs||[]).map(x=>x.country).filter(Boolean)).size,target:2};return null;}
 let selected='free',dialog=null;
 function setDemo(id){if(!knownEdition(id))throw Error('Ediție necunoscută.');selected=id;if(id==='free')grants.clear();return selected;}
 const hasPro=()=>hasProduct('editor');
 function careerType(s){return s?.worldEditor2913?.simulation?'sandbox':s?.worldEditor2913?.custom?'identity':'authentic';}
 function safeInt(v,min,max,label){if(v===null||v===undefined||typeof v==='boolean'||String(v).trim()==='')throw Error('Completează '+label+'.');const n=Number(v);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(`${label}: număr întreg între ${min} și ${max}.`);return n;}
 function historyValid(s){productMetadataValid(s);const h=s?.mfStudioHistory;if(h===undefined)return; if(!Array.isArray(h)||h.length>50)throw Error('Jurnal Studio invalid.');for(const e of h){if(!e||!Number.isSafeInteger(e.season)||e.season<1||!Number.isSafeInteger(e.step)||e.step<0||typeof e.subject!=='string'||e.subject.length>200||!Array.isArray(e.changes)||e.changes.length>40||e.changes.some(c=>!Array.isArray(c)||c.length!==3||c.some(v=>typeof v!=='string'||v.length>300)))throw Error('Înregistrare Studio invalidă.');}}
 function appendHistory(s,subject,changes){const entry={season:s.season,step:Math.max(0,Number(s.stepN)||0),subject:String(subject).slice(0,200),changes:changes.slice(0,40).map(c=>c.map(v=>String(v??'—').slice(0,300)))};s.mfStudioHistory=[entry,...(s.mfStudioHistory||[])].slice(0,50);return entry;}
 // Scenario blueprints are intentionally limited to safe starting parameters.
 const scenarioKeys=['name','budget','owner','training','academy','scouting','reputation','confidence'];
 const presetRows=[
  {name:'Road to Glory · Sandbox',budget:126000,owner:'business',training:1,academy:1,scouting:1,reputation:0,confidence:50},
  {name:'Fallen Giants · Sandbox',budget:100000,owner:'ambitious',training:2,academy:2,scouting:2,reputation:15,confidence:35},
  {name:'Academy Challenge · Sandbox',budget:250000,owner:'investor',training:3,academy:4,scouting:2,reputation:5,confidence:55}
 ];
 function scenario(v){
  if(!v||typeof v!=='object'||Array.isArray(v)||v.format!=='MF-STUDIO-SCENARIO-1'||Object.keys(v).some(k=>k!=='format'&&!scenarioKeys.includes(k)))throw Error('Format scenariu necunoscut.');
  if(typeof v.name!=='string'||v.name.trim().length<2||v.name.length>80||/[<>\x00-\x1f]/u.test(v.name))throw Error('Denumire scenariu invalidă.');
  if(!['business','investor','ambitious'].includes(v.owner))throw Error('Proprietar invalid.');
  return {format:'MF-STUDIO-SCENARIO-1',name:v.name.trim(),budget:safeInt(v.budget,0,10000000000,'Sold'),owner:v.owner,training:safeInt(v.training,1,5,'Antrenamente'),academy:safeInt(v.academy,1,5,'Academie'),scouting:safeInt(v.scouting,1,5,'Scouting'),reputation:safeInt(v.reputation,0,30,'Reputație inițială'),confidence:safeInt(v.confidence,0,100,'Încredere')};
 }
 function parseScenario(text){if(typeof text!=='string'||text.length>8192)throw Error('Fișierul scenariu este prea mare.');let v;try{v=JSON.parse(text);}catch(_){throw Error('JSON de scenariu invalid.');}return scenario(v);}
 const presets=()=>presetRows.map(v=>scenario({format:'MF-STUDIO-SCENARIO-1',...v}));
 function productScenario(id){const index={road:0,giants:1,academy:2}[id];if(index!==undefined)return presets()[index];if(id==='world')return scenario({format:'MF-STUDIO-SCENARIO-1',name:'World Tour · Sandbox',budget:200000,owner:'business',training:2,academy:1,scouting:3,reputation:10,confidence:50});throw Error('Provocare necunoscută.');}
 function graphic(kind,value,label='MF'){
  const name=String(label).replace(/[^\p{L}\p{N}]/gu,'').slice(0,4)||'MF';
  if(kind==='kits'){const pattern=value==='stripes'?'<path d="M35 23v63M50 23v63M65 23v63" stroke="#d9f36b" stroke-width="6"/>':value==='sash'?'<path d="M28 34 71 80" stroke="#d9f36b" stroke-width="13"/>':value==='halves'?'<path d="M50 25v62h20V30z" fill="#d9f36b"/>':'';return `<svg viewBox="0 0 100 100" role="img" aria-label="Model echipament"><path d="M29 12 41 8Q50 22 59 8L71 12 93 29 80 46 72 39V90H28V39L20 46 7 29Z" fill="#285d45" stroke="#a2b5a9" stroke-width="2"/><g>${pattern}</g><path d="M41 8Q50 26 59 8" fill="none" stroke="#eef4ee" stroke-width="3"/><text x="50" y="60" text-anchor="middle" fill="#fff" stroke="#183328" stroke-width=".45" paint-order="stroke" font-size="14" font-weight="800">${name}</text></svg>`;}
  if(kind==='badges'){const shape=value==='round'?'M50 5A45 45 0 1 1 49.9 5Z':value==='diamond'?'M50 4 94 42 50 96 6 42Z':'M8 8H92V48Q92 80 50 96Q8 80 8 48Z';return `<svg viewBox="0 0 100 100" role="img" aria-label="Emblemă personalizată"><path d="${shape}" fill="#285d45" stroke="#d9f36b" stroke-width="4"/><path d="M50 18 55 31 69 32 58 41 61 54 50 46 39 54 42 41 31 32 45 31Z" fill="#d9f36b"/><text x="50" y="72" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${name}</text></svg>`;}
  if(kind==='stadiums'){const seat={classic:'#16523b',arena:'#366f80',heritage:'#9b794b',modern:'#7565a2'}[value]||'#16523b';return `<svg viewBox="0 0 160 100" role="img" aria-label="Design stadion"><rect x="5" y="5" width="150" height="90" rx="25" fill="#14251e" stroke="#a2b5a9"/><rect x="12" y="12" width="136" height="76" rx="20" fill="${seat}"/><rect x="35" y="22" width="90" height="56" rx="4" fill="#28744a" stroke="#eef4ee"/><path d="M80 22v56M35 38h15v24H35m90-24h-15v24h15" stroke="#eef4ee" fill="none"/><circle cx="80" cy="50" r="10" stroke="#eef4ee" fill="none"/></svg>`;}
  const accent={classic:'#d9f36b',ocean:'#73dbed',amber:'#ffc46c',violet:'#d0b1ff'}[value]||'#d9f36b';return `<svg viewBox="0 0 160 100" role="img" aria-label="Temă vizuală"><rect width="160" height="100" rx="8" fill="#101a16"/><rect x="8" y="8" width="144" height="15" rx="4" fill="#1a2821"/><rect x="96" y="11" width="52" height="9" rx="3" fill="${accent}"/><rect x="8" y="30" width="86" height="34" rx="4" fill="#1a2821"/><rect x="102" y="30" width="50" height="34" rx="4" fill="#1a2821"/><rect x="8" y="72" width="144" height="20" rx="4" fill="#1a2821"/><path d="M16 40h46M16 48h30M110 40h32M16 82h120" stroke="${accent}" stroke-width="3"/></svg>`;
 }
 function simulationSpec(v){const type=v?.type;if(!['matches','seasons','promotion','trophy'].includes(type))throw Error('Obiectiv de simulare invalid.');return {type,count:safeInt(v.count,1,type==='matches'?100:3,'Limită de simulare'),rollover:v.rollover===true};}
 // This function is serialized into the engine worker, never called in the page.
 function planWorker(event){try{const data=event.data;state=JSON.parse(data.raw);uidCounter=data.uid;configureCountry(state.country);const p=data.plan;let steps=0,completed=0,reason='Limită de siguranță';const firstSeason=state.season;const blocked=()=>state.offers?.length?'Oferte de transfer de rezolvat':delegation241().pending.length?'Decizii staff de aprobat':null;const goals=()=>{const h=state.history?.[0];return p.type==='promotion'&&h?.season===state.season&&h.move==='up'||p.type==='trophy'&&state.lastSeason?.won?.length;};
  while(steps<300){if(state.fired){reason='Manager demis';break;}if(state.live)throw Error('Meci activ.');const wait=blocked();if(wait){reason=wait;break;}if(p.type==='matches'&&steps>=p.count){reason='Numărul de meciuri atins';break;}
   if(state.seasonOver){completed=state.season-firstSeason+1;if(goals()){reason='Obiectiv atins';break;}if(p.type!=='matches'&&completed>=p.count){reason='Limita de sezoane atinsă';break;}if(!p.rollover){reason='Sezon încheiat · confirmă sezonul următor';break;}const old=state.season;newSeason();if(state.season<=old||state.seasonOver)throw Error('Trecere de sezon fără progres.');const pending=blocked();if(pending){reason=pending;break;}continue;}
   const step=state.stepN;runStep();if(state.stepN===step)throw Error('Simulare fără progres.');steps++;if(steps===1||steps%3===0)self.postMessage({progress:Math.min(99,Math.round(p.type==='matches'?100*steps/p.count:100*((state.season-firstSeason)+Math.min(1,state.week/Math.max(1,seasonLen())))/p.count)),steps,season:state.season,week:state.week});
  }
  self.postMessage({raw:JSON.stringify(state),uid:uidCounter,steps,reason,completed:state.season-firstSeason+(state.seasonOver?1:0)});
 }catch(err){self.postMessage({error:String(err.stack||err)});}}
 const workerSource=()=>"\nself.onmessage="+planWorker.toString()+";";
 const api=Object.freeze({graphic,simulationSpec,workerSource,product,hasProduct,grant,hasAdvanced,choices,validChoice,appearance,clubKey,productMetadataValid,challengeProgress,productScenario,capital:()=>capital.map(x=>({...x})),individual:()=>Array.from(grants),editions:()=>JSON.parse(JSON.stringify(editions)),packs:()=>JSON.parse(JSON.stringify(packs)),cosmetics:()=>JSON.parse(JSON.stringify(cosmetics)),price:moneyRO,edition:()=>selected,setDemo,hasPro,careerType,safeInt,historyValid,appendHistory,scenario,parseScenario,presets});
 globalThis.MFStudio=api;
 if(typeof document==='undefined'||typeof nav173==='undefined')return;
 nav173.joc.items.push(['magazin','Magazin MF','▣','Ediții, World Studio și extensii']);
 const baseMenu=menuTarget173;menuTarget173=function(t,v){return t==='joc'&&v==='magazin'?'data-mf-store-open':baseMenu(t,v);};
 const baseRoute=infoRoute;infoRoute=function(t,v){return t==='joc'&&v==='magazin'?null:baseRoute(t,v);};
 function openStore(first='editions'){
  if(dialog?.open)return;
  if(typeof seasonWorker176!=='undefined'&&seasonWorker176){alert('Oprește simularea înainte de a deschide magazinul.');return;}
  const d=document.createElement('dialog');dialog=d;d.className='mfstore-dialog';d.setAttribute('aria-labelledby','mfStoreTitle');d.dataset.mfEditor='1';
  let section=['editions','editor','packs','club','sandbox'].includes(first)?first:'editions';
  const tabs=[['editions','Ediții'],['editor','Editor'],['packs','Extensii'],['club','Club'],['sandbox','Sandbox']];
  const productButton=x=>`<button type="button" class="btn hq-primary" data-mf-product="${x.id}">${hasProduct(x.id)?'Deschide produsul':'Activează demo și deschide'}</button>`;
  const card=(x,body,button)=>`<article class="mfstore-card ${x.id==='pro'?'mfstore-pro':''}"><span class="mfstore-tag">${esc(x.tag)}</span><h3>${esc(x.name)}</h3>${choices(x.id).length?`<div class="mfproduct-art">${graphic(x.id,choices(x.id)[1][0])}</div>`:''}<p>${esc(x.desc)}</p>${body||''}<div class="mfstore-price"><strong>${esc(moneyRO(x.price))}</strong><small>Preț propus · fără plată</small></div>${button||productButton(x)}</article>`;
  function paint(){
   let body='';
   if(section==='editions')body=`<div class="mfstore-grid mfstore-editions">${editions.map(x=>card(x,`<ul>${x.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`,`<button type="button" class="btn ${selected===x.id?'ghost':'hq-primary'}" data-mf-edition="${x.id}" ${selected===x.id&&!(x.id==='free'&&grants.size)?'disabled':''}>${selected===x.id&&!(x.id==='free'&&grants.size)?'Activ în sesiune':x.id==='free'?'Revino la FREE / resetează demo':'Testează '+x.name}</button>`)).join('')}</div>`;
   if(section==='editor')body=`<div class="mfstore-grid mfstore-editor"><article class="mfstore-card mfstore-pro"><span class="mfstore-tag">WORLD STUDIO</span><h3>Editor PRO</h3><p>Personalizează jucătorii, clubul, stafful, facilitățile și profilul managerului. Verifică fiecare modificare înainte de salvare.</p><div class="mfstore-price"><strong>${moneyRO(2999)}</strong><small>Licență individuală propusă</small></div><button class="btn hq-primary" type="button" data-mf-studio>Deschide editorul demo</button></article><article class="mfstore-card"><span class="mfstore-tag">CONTROL</span><h3>Carieră autentică / Sandbox</h3><p>Denumirile rămân cosmetice. Modificările sportive sau economice marchează salvarea ca Sandbox. Fără resetarea progresului.</p><p>Exportă o copie înainte de editare. Jurnalul se păstrează în carieră.</p></article></div>`;
   if(section==='packs')body=`<p class="note">Patru provocări funcționale, aplicabile la începutul carierei. World Tour folosește țările existente. ULTIMATE include toate cele patru; poți activa fiecare separat.</p><div class="mfstore-grid">${packs.map(x=>card(x,'',productButton(x))).join('')}</div>`;
   if(section==='club')body=`<p class="note">Colecții vizuale funcționale, fără efect sportiv. ULTIMATE include toate colecțiile.</p><div class="mfstore-grid">${cosmetics.map(x=>card(x,'',productButton(x))).join('')}</div>`;
   if(section==='sandbox')body=`<p class="note">Pachete demo reutilizabile, individuale. Fiecare adăugare cere confirmare, intră în registru și marchează cariera Sandbox. PRO are și editor de capital; aceste pachete sunt o alternativă, nu un beneficiu necesar.</p><div class="mfstore-grid">${capital.map(x=>card(x,'',productButton(x))).join('')}</div>`;
   d.innerHTML=`<header class="mfstore-head"><div><span class="mfstore-tag">MANAGER FOTBAL / CLUB HQ</span><h2 id="mfStoreTitle">MF STORE</h2></div><button class="btn ghost" type="button" data-mf-store-close aria-label="Închide magazinul">✕</button></header><div class="mfstore-body"><section class="mfstore-hero"><span class="mfstore-tag">EDIȚIA TA · ${esc(selected.toUpperCase())} DEMO</span><h3>Joacă liber. Personalizează în ritmul tău.</h3><p>Magazin demonstrativ. Nu se solicită date de plată și nu există achiziții reale. Ediția și activările individuale se resetează la reîncărcare; personalizările salvate rămân.</p></section><nav class="mfstore-tabs" aria-label="Categorii magazin">${tabs.map(([k,label])=>`<button type="button" class="btn ghost" data-mf-store-tab="${k}" aria-pressed="${section===k}">${label}</button>`).join('')}</nav>${body}</div><footer class="mfstore-foot">Motorul și funcțiile normale ale carierei rămân gratuite.</footer>`;
  }
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-mf-store-close'))d.close();else if(b.dataset.mfStoreTab){section=b.dataset.mfStoreTab;paint();d.querySelector(`[data-mf-store-tab="${section}"]`)?.focus();}else if(b.dataset.mfEdition){setDemo(b.dataset.mfEdition);paint();d.querySelector('.mfstore-tabs button[aria-pressed="true"]')?.focus();}else if(b.dataset.mfProduct){const id=b.dataset.mfProduct;grant(id);d.close();globalThis.mfOpenWorldStudio?.('product',id);}else if(b.hasAttribute('data-mf-studio')){grant('editor');d.close();globalThis.mfOpenWorldStudio?.(b.dataset.mfStudio||'club');}});
  d.addEventListener('close',()=>{d.remove();dialog=null;if(!state&&!setup171)render();},{once:true});document.body.append(d);paint();d.showModal();
 }
 globalThis.mfOpenStore=openStore;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-mf-store-open]');if(!b)return;e.preventDefault();openStore();});
})();
