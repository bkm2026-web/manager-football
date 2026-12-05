/* MON-01/02: local demonstration only. No checkout, payment or production licence. */
(function(){
 'use strict';
 const editions=[
  {id:'free',name:'FREE',price:0,tag:'Carieră completă',desc:'Motorul integral, toate dificultățile, toate țările și funcțiile normale.',features:['Sezoane nelimitate','Staff 1–5 și ajutor contextual','Salvări și export de bază']},
  {id:'pro',name:'PRO',price:4999,tag:'Libertate creativă',desc:'World Studio PRO și instrumente de analiză și simulare.',features:['Editor avansat și jurnal','Analiză istorică și șabloane Sandbox','Simulare până la finalul sezonului']},
  {id:'ultimate',name:'ULTIMATE',price:8999,tag:'Ediție extinsă · concept',desc:'PRO plus extensii și personalizare. Beneficiile suplimentare sunt încă în proiectare.',features:['Toate funcțiile PRO demo','Previzualizarea catalogului de extensii','Personalizări premium în proiectare']}
 ];
 const packs=[
  {id:'road',name:'Road to Glory',price:999,tag:'Provocare',desc:'Ascensiune de la nivel regional la vârf. Șablon demo disponibil în Studio.'},
  {id:'giants',name:'Fallen Giants',price:999,tag:'Reconstrucție',desc:'Șablon de reconstrucție demo; clubul ales rămâne același.'},
  {id:'world',name:'World Expansion',price:1999,tag:'Univers',desc:'Universuri și competiții alternative. Conținut propus; țările deja jucabile rămân gratuite.'},
  {id:'academy',name:'Academy Challenge',price:999,tag:'Dezvoltare',desc:'Șablon demo cu academie dezvoltată. Regulile de carieră rămân cele existente.'}
 ];
 const cosmetics=[
  {id:'kits',name:'Echipamente',price:499,tag:'Identitate',desc:'Modele suplimentare de tricouri. Concept.'},
  {id:'badges',name:'Embleme premium',price:499,tag:'Identitate',desc:'Colecții grafice suplimentare. Concept.'},
  {id:'themes',name:'Teme vizuale',price:999,tag:'Afișare',desc:'Palete alternative pentru Club HQ. Concept.'},
  {id:'stadiums',name:'Designuri stadion',price:999,tag:'Infrastructură',desc:'Aspecte vizuale, fără bonus sportiv. Concept.'}
 ];
 const moneyRO=cents=>cents===0?'Gratuit':(cents/100).toLocaleString('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2})+' lei';
 const knownEdition=id=>editions.some(x=>x.id===id);
 let selected='free',dialog=null;
 function setDemo(id){if(!knownEdition(id))throw Error('Ediție necunoscută.');selected=id;return selected;}
 const hasPro=()=>selected==='pro'||selected==='ultimate';
 function careerType(s){return s?.worldEditor2913?.simulation?'sandbox':s?.worldEditor2913?.custom?'identity':'authentic';}
 function safeInt(v,min,max,label){if(v===null||v===undefined||typeof v==='boolean'||String(v).trim()==='')throw Error('Completează '+label+'.');const n=Number(v);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(`${label}: număr întreg între ${min} și ${max}.`);return n;}
 function historyValid(s){const h=s?.mfStudioHistory;if(h===undefined)return; if(!Array.isArray(h)||h.length>50)throw Error('Jurnal Studio invalid.');for(const e of h){if(!e||!Number.isSafeInteger(e.season)||e.season<1||!Number.isSafeInteger(e.step)||e.step<0||typeof e.subject!=='string'||e.subject.length>200||!Array.isArray(e.changes)||e.changes.length>40||e.changes.some(c=>!Array.isArray(c)||c.length!==3||c.some(v=>typeof v!=='string'||v.length>300)))throw Error('Înregistrare Studio invalidă.');}}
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
 const api=Object.freeze({editions:()=>JSON.parse(JSON.stringify(editions)),packs:()=>JSON.parse(JSON.stringify(packs)),cosmetics:()=>JSON.parse(JSON.stringify(cosmetics)),price:moneyRO,edition:()=>selected,setDemo,hasPro,careerType,safeInt,historyValid,appendHistory,scenario,parseScenario,presets});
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
  const card=(x,body,button)=>`<article class="mfstore-card ${x.id==='pro'?'mfstore-pro':''}"><span class="mfstore-tag">${esc(x.tag)}</span><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p>${body||''}<div class="mfstore-price"><strong>${esc(moneyRO(x.price))}</strong><small>Preț propus · fără plată</small></div>${button||'<span class="mfstore-planned">În proiectare</span>'}</article>`;
  function paint(){
   let body='';
   if(section==='editions')body=`<div class="mfstore-grid mfstore-editions">${editions.map(x=>card(x,`<ul>${x.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`,`<button type="button" class="btn ${selected===x.id?'ghost':'hq-primary'}" data-mf-edition="${x.id}" ${selected===x.id?'disabled':''}>${selected===x.id?'Activ în sesiune':x.id==='free'?'Revino la FREE':'Testează '+x.name}</button>`)).join('')}</div>`;
   if(section==='editor')body=`<div class="mfstore-grid mfstore-editor"><article class="mfstore-card mfstore-pro"><span class="mfstore-tag">WORLD STUDIO</span><h3>Editor PRO</h3><p>Personalizează jucătorii, clubul, stafful, facilitățile și profilul managerului. Verifică fiecare modificare înainte de salvare.</p><div class="mfstore-price"><strong>${moneyRO(2999)}</strong><small>Licență individuală propusă</small></div><button class="btn hq-primary" type="button" data-mf-studio>Deschide editorul demo</button></article><article class="mfstore-card"><span class="mfstore-tag">CONTROL</span><h3>Carieră autentică / Sandbox</h3><p>Denumirile rămân cosmetice. Modificările sportive sau economice marchează salvarea ca Sandbox. Fără resetarea progresului.</p><p>Exportă o copie înainte de editare. Jurnalul se păstrează în carieră.</p></article></div>`;
   if(section==='packs')body=`<p class="note">Prețuri propuse, fără cumpărare. Trei șabloane Sandbox sunt disponibile gratuit în demo-ul Studio. World Expansion este în proiectare. Toate asociațiile existente rămân FREE.</p><div class="mfstore-grid">${packs.map(x=>card(x,'',x.id==='world'?'':'<button type="button" class="btn ghost" data-mf-studio="scenario">Vezi șabloanele în Studio</button>')).join('')}</div>`;
   if(section==='club')body=`<p class="note">Personalizare vizuală propusă, fără efecte asupra performanței. Club HQ rămâne gratuit.</p><div class="mfstore-grid">${cosmetics.map(x=>card(x)).join('')}</div>`;
   if(section==='sandbox')body=`<p class="note">Pachetele sunt idei de produs, nu achiziții. În demo, poți edita bugetul direct în World Studio PRO. Niciun avantaj nu este necesar în cariera autentică.</p><div class="mfstore-grid">${[[500000,499,'Investitor local'],[2000000,999,'Investitor regional'],[10000000,1999,'Investitor național'],[50000000,3999,'Magnat']].map(([amount,price,name])=>card({name,price,tag:'Capital Sandbox',desc:amount.toLocaleString('ro-RO')+' € · scenariu ipotetic'})).join('')}</div><button type="button" class="btn ghost" data-mf-studio="finance">Editează bugetul în demo</button>`;
   d.innerHTML=`<header class="mfstore-head"><div><span class="mfstore-tag">MANAGER FOTBAL / CLUB HQ</span><h2 id="mfStoreTitle">MF STORE</h2></div><button class="btn ghost" type="button" data-mf-store-close aria-label="Închide magazinul">✕</button></header><div class="mfstore-body"><section class="mfstore-hero"><span class="mfstore-tag">EDIȚIA TA · ${esc(selected.toUpperCase())} DEMO</span><h3>Joacă liber. Personalizează în ritmul tău.</h3><p>Magazin demonstrativ. Nu se solicită date de plată și nu există achiziții reale. Ediția demo se resetează la reîncărcare.</p></section><nav class="mfstore-tabs" aria-label="Categorii magazin">${tabs.map(([k,label])=>`<button type="button" class="btn ghost" data-mf-store-tab="${k}" aria-pressed="${section===k}">${label}</button>`).join('')}</nav>${body}</div><footer class="mfstore-foot">Motorul și funcțiile normale ale carierei rămân gratuite.</footer>`;
  }
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-mf-store-close'))d.close();else if(b.dataset.mfStoreTab){section=b.dataset.mfStoreTab;paint();d.querySelector(`[data-mf-store-tab="${section}"]`)?.focus();}else if(b.dataset.mfEdition){setDemo(b.dataset.mfEdition);paint();d.querySelector('.mfstore-tabs button[aria-pressed="true"]')?.focus();}else if(b.hasAttribute('data-mf-studio')){if(!hasPro())setDemo('pro');d.close();globalThis.mfOpenWorldStudio?.(b.dataset.mfStudio||'club');}});
  d.addEventListener('close',()=>{d.remove();dialog=null;},{once:true});document.body.append(d);paint();d.showModal();
 }
 globalThis.mfOpenStore=openStore;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-mf-store-open]');if(!b)return;e.preventDefault();openStore();});
})();
