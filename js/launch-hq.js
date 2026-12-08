/* MON-03 | Free onboarding, achievement overview, support and launch identity. Presentation only. */
(function(){
 'use strict';
 const key='mf-hq-first-steps-v1';
 const lessons=[
  ['start','Cariera ta','meci','home','Verifică obiectivul, bugetul și următoarea etapă. Alege ce vrei să rezolvi înainte de meci.'],
  ['tactic','Pregătirea tactică','meci','tactica','Compară primul 11, energia și sistemul de joc. Folosește „?” lângă alegerea tacticii pentru analiza staffului.'],
  ['match','Adversarul și meciul','meci','adversar','Studiază adversarul, apoi revino în centru pentru un meci live sau simulare rapidă. Nu trebuie să joci un meci pentru a încheia tutorialul.'],
  ['market','Transferuri','piata','oferte','Verifică postul necesar, ratingul estimat, comisionul și salariul. Nu trebuie să cumperi un jucător.'],
  ['finance','Finanțe','club','finante-detaliate','Compară soldul de azi cu prognoza pe 12 luni și rezerva. Numerarul nu este același lucru cu veniturile recurente.'],
  ['staff','Staff și autoritate','club','responsabilitati','Alege între control manual, aprobare și delegare. Stafful respectă mandatul tău.']
 ];
 function normalize(v){return {done:Array.isArray(v?.done)?[...new Set(v.done.filter(k=>lessons.some(x=>x[0]===k)))]:[],hidden:v?.hidden===true};}
 function metrics(s){const j=s?.journal171||{},n=j.count||{},b=j.best||{},value=v=>Number.isFinite(v)?v:s?.journal171&&!j.legacy?0:null;return {seasons:value(n.seasons),matches:value(n.matches),wins:value(n.wins),promotions:value(n.promotions),cash:value(b.cash),streak:value(b.winStreak),legacy:j.legacy===true};}
 globalThis.MFLaunchHQ=Object.freeze({normalize,lessons:()=>lessons.map(x=>x.slice()),metrics});
 if(typeof document==='undefined'||typeof render==='undefined')return;
 let guide=normalize(null);try{guide=normalize(JSON.parse(localStorage.getItem(key)));}catch(_){}
 function persist(){try{localStorage.setItem(key,JSON.stringify(guide));}catch(_){}}
 const release=()=>document.querySelector('meta[name="mf-release"]')?.content||GAME_VERSION;
 const legalLinks = `<nav class="launch-actions" data-mf-translate-aria-label aria-label="Informații legale"><a class="btn ghost small" href="./privacy.html" data-mf-static>Politica de confidențialitate</a><a class="btn ghost small" href="./terms.html" data-mf-static>Termeni și condiții</a></nav>`;
 const link=(t,v,label,cls='btn ghost small')=>{const r=infoRoute(t,v);return r?`<a class="${cls}" href="${esc(infoHref(r))}" data-info-route data-mf-text>${esc(label)}</a>`:'';};
 const btn=(act,text,cls='btn ghost small')=>`<button type="button" class="${cls}" data-mf-text data-launch-action="${esc(act)}">${esc(text)}</button>`;
 const info=(title,body,more='')=>`<section class="panel launch-panel"><h2>${esc(title)}</h2>${body}${more}</section>`;
 function guidePanel(){const n=guide.done.length;return `<section class="panel launch-guide"><div class="launch-head"><div><span class="eyebrow">PRIMII PAȘI · ${n}/${lessons.length}</span><h2>${n===lessons.length?'Ești pregătit de carieră':'Învață jocul în ritmul tău'}</h2></div>${btn('guide-open',n===lessons.length?'Reia ghidul':'Deschide ghidul','btn hq-primary small')}</div><progress max="${lessons.length}" value="${n}" data-mf-translate-aria-label aria-label="Progres ghid"></progress><p class="note">${n===lessons.length?'Ai parcurs toate cele șase capitole.':'Șase pași practici, direct în ecranele jocului.'}</p>${btn('guide-hide','Ascunde din centru')}</section>`;}
 function contextValue(id){if(!state)return '';const s=state;
  if(id==='start')return `Buget ${money(s.club.budget)} · ${s.board?.obj?.label||'Obiectiv în curs de stabilire'}`;
  if(id==='tactic')return `Sistem actual: ${s.club.formation} · ${TACTICS[s.club.tactic]?.label||s.club.tactic}`;
  if(id==='match'){const m=nextFixture();return m?`Adversar: ${teamName(m.opp)}`:'Nu există meci programat.';}
  if(id==='market')return `${s.squad.length}/24 jucători · ${s.market.length} oferte disponibile`;
  if(id==='finance')return `Sold curent: ${money(s.club.budget)}`;
  if(id==='staff')return `Nivel secund: ${s.club.staff?.secund||0}/5 · Mandat: ${MODES241[delegation241().modes.tactic]||'manual'}`;
  return '';
 }
 function guidePage(){return `<section class="panel launch-panel"><span class="eyebrow" data-mf-static>MANAGER FOTBAL / ACADEMIA MANAGERULUI</span><h2 data-mf-static>Primii pași</h2><p class="note" data-mf-static>Tutorial opțional, fără modificarea carierei. Progresul ghidului este salvat pe acest dispozitiv.</p><progress max="6" value="${guide.done.length}" data-mf-translate-aria-label aria-label="Progres tutorial"></progress><p>${guide.done.length}/6 capitole parcurse</p><div class="launch-lessons">${lessons.map(([id,label,t,v,desc],i)=>`<article><div><span class="launch-num">${i+1}</span><b>${esc(label)}</b><small>${guide.done.includes(id)?'Parcurs':'De parcurs'}</small></div><p>${esc(desc)}</p><p class="note">${esc(contextValue(id))}</p>${link(t,v,'Deschide secțiunea','btn ghost')}${btn('complete:'+id,guide.done.includes(id)?'Marchează neparcurs':'Am înțeles','btn small')}</article>`).join('')}</div>${btn('guide-reset','Reia de la început')}${link('ghid','reguli','Manual complet')}</section>`;}
 function recordPanel(){const m=metrics(state),sandbox=MFStudio.careerType(state)==='sandbox',fmt=(v,fn)=>v===null?'—':fn(v),num=x=>Math.round(x).toLocaleString('ro-RO');return `<section class="panel launch-panel"><div class="launch-head"><div><span class="eyebrow">${sandbox?'SANDBOX · PERSONALIZATĂ':'CARIERĂ AUTENTICĂ'}</span><h2 data-mf-static>Recordurile managerului</h2></div>${link('club','istoric','Palmares')}</div><div class="launch-metrics">${[['Sezoane încheiate',m.seasons,num],['Meciuri înregistrate',m.matches,num],['Victorii înregistrate',m.wins,num],['Promovări',m.promotions,num],['Record numerar',m.cash,money],['Serie de victorii',m.streak,num]].map(([l,v,f])=>`<div><small>${esc(l)}</small><b>${esc(fmt(v,f))}</b></div>`).join('')}</div><p class="note">${sandbox?'Recorduri personalizate, necomparabile cu o carieră autentică. ':''}${m.legacy?'Contoarele pot fi parțiale pentru salvările vechi; nu sunt inventate rezultate lipsă.':'Date calculate din jurnalul carierei.'}</p><p><b data-mf-static>Un secol de fotbal</b> · ${Math.min(100,m.seasons||0)}/100 sezoane</p><progress max="100" value="${Math.min(100,m.seasons||0)}" data-mf-translate-aria-label aria-label="Obiectiv 100 sezoane"></progress></section>`;}
 function supportPanel(){const have=CAREER_SLOTS_MON03.some(n=>!!slotInfo(n));return `<section class="panel launch-panel"><div class="launch-head"><div><span class="eyebrow" data-mf-static>MANAGER FOTBAL / SUPORT</span><h2 data-mf-static>Ajutor și diagnostic</h2></div><span class="launch-version">${GAME_DISPLAY_VERSION}</span></div><div class="launch-metrics"><div><small data-mf-static>Conexiune</small><b>${navigator.onLine?'Online':'Offline'}</b></div><div><small data-mf-static>Salvare</small><b>${esc(state?saveStatus176():'Alege o carieră')}</b></div><div><small data-mf-static>Ediție</small><b>${esc(MFStudio.edition().toUpperCase())} demo</b></div></div><p data-mf-static>Raportul tehnic conține doar datele pe care le aprobi. Nu atașăm și nu încărcăm automat salvarea completă.</p><div class="launch-actions"><button class="btn hq-primary" type="button" data-report-open data-mf-static>Raportează o problemă</button>${have||state?'<button class="btn ghost" type="button" data-transfer2912="export" data-mf-static>Exportă backup separat</button>':''}${state?link('ghid','primii-pasi','Tutorial'):''}</div><details><summary data-mf-static>Înainte să partajezi un backup</summary><p class="note" data-mf-static>Verifică fișierul. Poate conține nume și întregul progres. Trimite-l doar unei persoane de încredere, printr-un canal privat; un issue GitHub este public.</p></details>${legalLinks}</section>`;}
 nav173.ghid.items.unshift(['primii-pasi','Primii pași','✓','Tutorial practic în șase capitole']);
 const guideBefore=viewGuide;viewGuide=function(){return current173('ghid')==='primii-pasi'?page173('ghid','primii-pasi',guidePage()):guideBefore();};
 const gameBefore=viewGame173;viewGame173=function(){const html=gameBefore(),section=current173('joc');const content=section==='despre'?html.replace(/<section class="panel"><h2>Manager Fotbal<\/h2>[\s\S]*?<\/section>/,supportPanel()):html;return content;};
 function guideNavigate(){if(!state||state.live||seasonWorker176||diagWorker29)return;const route=infoRoute('ghid','primii-pasi');if(route){selectInfoRoute(route);render();window.scrollTo(0,0);}}
 const renderBefore=render;render=function(...args){const result=renderBefore.apply(this,args);const v=document.getElementById('view');if(!v)return result;
  // Every render starts with the existing game content. Add only owned panels.
  v.querySelectorAll('.launch-extra').forEach(x=>x.remove());
  const add=(html,at='append')=>{const e=document.createElement('div');e.className='launch-extra';e.innerHTML=html;const nav=at==='prepend'?v.querySelector(':scope > .ux173crumb, :scope > .ux173heading'):null;if(nav)nav.after(e);else v[at](e);return e;};
  if(!state&&!setup171&&tab!=='joc'){
   const start=v.querySelector('.w171home');if(start){const hero=start.querySelector('.hero-mark');if(hero){hero.innerHTML=`<img src="./icon-192.png?v=${esc(release())}" alt="MF – Football World" width="84" height="84">`;hero.classList.add('launch-logo');}
    const e=document.createElement('section');e.className='panel launch-extra launch-start-actions';e.innerHTML=`<span class="eyebrow">MF · FOOTBALL WORLD</span><p>${MFStudio.hasAdvanced()?'6 sloturi locale și cloud · PRO/ULTIMATE/COMPLETE demo':'3 sloturi gratuite · 3 sloturi locale și cloud suplimentare în PRO/ULTIMATE/COMPLETE'}. Carierele deja salvate rămân accesibile.</p><div class="launch-actions"><button type="button" class="btn hq-primary" data-mf-store-open data-mf-static>Magazin MF · demo</button><button type="button" class="btn ghost" data-launch-action="start-support" data-mf-static>Ajutor și backup</button><button type="button" class="btn ghost" data-profile06="open" data-mf-static>Profil global</button></div><small><span>${GAME_DISPLAY_VERSION}</span> · <span data-mf-static>Fără plăți reale</span></small>${legalLinks}`;start.querySelector('.w171slot')?.before(e);}
  }
  if(!state)return result;
  if(state.live||seasonWorker176||diagWorker29)return result;
  const section=current173(tab);
  if(tab==='meci'&&section==='home'){
   const club=v.querySelector('.hq-compact-grid .hq-club-summary');
   if(club){
    const challenge=v.querySelector(':scope > .mfproduct-challenge');if(challenge){challenge.classList.remove('panel');challenge.classList.add('hq-challenge-compact');club.append(challenge);}
    const identity=v.querySelector(':scope > .mfproduct-identity');if(identity){const details=document.createElement('details');details.className='hq-identity-compact hq-more-routes';details.innerHTML='<summary data-mf-static>Identitatea clubului</summary>';identity.querySelector('h2')?.remove();identity.classList.remove('panel');details.append(identity);club.append(details);}
   }
  }
  if(tab==='meci'&&section==='home'&&!guide.hidden){
   const hub=v.querySelector('.hq-compact-grid .hq-hub');
   if(hub){const line=document.createElement('div');line.className='launch-extra launch-guide-compact';line.innerHTML=`<span><b data-mf-static>Primii pași</b><small>${guide.done.length}/${lessons.length} capitole</small></span>${btn('guide-open',guide.done.length===lessons.length?'Reia ghidul':'Deschide ghidul','btn ghost small')}${btn('guide-hide','Ascunde','btn ghost small')}`;hub.append(line);}
   else add(guidePanel(),'prepend');
  }
  if(tab==='club'&&section==='realizari')add(recordPanel(),'prepend');
  if(tab==='ghid'&&section==='diagnostic')add(supportPanel(),'prepend');
  if(tab==='ghid'&&section==='reguli')add(`<section class="panel launch-panel"><h2 data-mf-static>Primii pași practici</h2>${link('ghid','primii-pasi','Deschide tutorialul','btn hq-primary')}</section>`,'prepend');
  // Contextual step card on the actual destination, not a second copy of the page.
  if(!guide.hidden&&guide.done.length<6){const row=lessons.find(([id,,t,s])=>!guide.done.includes(id)&&t===tab&&s===section);if(row&&row[0]!=='start'){add(`<section class="panel launch-context"><span class="eyebrow">GHID · ${lessons.indexOf(row)+1}/6</span><h2>${esc(row[1])}</h2><p>${esc(row[4])}</p><p class="note">${esc(contextValue(row[0]))}</p><div class="launch-actions">${btn('complete:'+row[0],'Am înțeles','btn hq-primary small')}${link('ghid','primii-pasi','Toți pașii')}${btn('guide-hide','Ascunde')}</div></section>`,'prepend');}}
  return result;
 };
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-launch-action]');if(!b)return;e.preventDefault();const a=b.dataset.launchAction;if(window.mfCanPlay2915&&!window.mfCanPlay2915())return;
  if(a==='guide-open'){guide.hidden=false;persist();guideNavigate();}
  else if(a==='guide-hide'){guide.hidden=true;persist();render();}
  else if(a==='guide-reset'){guide=normalize(null);persist();render();}
  else if(a.startsWith('complete:')){const id=a.slice(9);if(!lessons.some(x=>x[0]===id))return;guide.done=guide.done.includes(id)?guide.done.filter(k=>k!==id):[...guide.done,id];persist();render();}
  else if(a==='start-support'){tab='joc';route173('joc','despre');render();}
 });
 // The report itself offers a separate backup export. Nothing is sent to GitHub automatically.
 const report=document.getElementById('report221dialog');if(report){const b=document.createElement('button');b.type='button';b.className='btn ghost';b.textContent='Exportă backup separat';b.dataset.launchBackup='1';b.addEventListener('click',()=>{if(!state&&!CAREER_SLOTS_MON03.some(n=>!!slotInfo(n)))return;report.close();openTransfer2912('export');});report.querySelectorAll('.report221actions')[1]?.append(b);new MutationObserver(()=>{b.hidden=!state&&!CAREER_SLOTS_MON03.some(n=>!!slotInfo(n));}).observe(report,{attributes:true,attributeFilter:['open']});}
})();
