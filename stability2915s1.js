/* MF 2.9.15: one writer per browser, safe save drain, explicit PWA updates. */
(() => {
'use strict';
const RELEASE='2.9.15-s1', CACHE_SUFFIX='2.9.15-stability1', LOCK='manager-fotbal-e12-writer', LEASE='mf-writer2915-lease';
const FILES=['index.html','start2915.html','style2913silent1.css','engine2915s1.js','interface2915s1.js','worldeditor2914drive1.js','drive-config2914g1.js','stability2915s1.js','drive2915s1.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
let writer=false, leaseToken=null, updating=false, booted=false, reg=null, banner=null, updateTimer=null;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function showBlocked(text){
  const node=document.createElement('section');node.className='panel';node.setAttribute('role','alert');
  const h=document.createElement('h2');h.textContent='Manager Fotbal';const msg=document.createElement('p');msg.textContent=text;
  const retry=document.createElement('button');retry.type='button';retry.className='btn big';retry.textContent='Reîncearcă';retry.onclick=()=>location.reload();node.append(h,msg,retry);
  if(booted&&state){const exportBtn=document.createElement('button');exportBtn.className='btn ghost big';exportBtn.textContent='Exportă progresul din această filă';exportBtn.onclick=()=>downloadCareer();node.append(exportBtn);}
  // Invalidate all old controls rather than letting an unlocked page mutate careers.
  document.getElementById('top').hidden=true;document.getElementById('dock').hidden=true;document.getElementById('view').replaceChildren(node);
  for(const d of document.querySelectorAll('dialog[open]'))try{d.close();}catch(_){}
}
function lose(){if(!writer)return;writer=false;try{pauseAuto23(false);stopReplay();}catch(_){}showBlocked('Jocul este deschis în altă filă. Pentru a proteja carierele, închide celelalte file și reîncearcă.');}
function lease(){try{return JSON.parse(localStorage.getItem(LEASE)||'null');}catch(_){return null;}}
function leaseOwn(){if(!leaseToken)return true;const l=lease();return l?.token===leaseToken&&l.until>Date.now();}
window.mfCanPlay2915=()=>writer&&!updating&&leaseOwn();
window.mfAssertWriter2915=()=>{if(!writer||!leaseOwn()){lose();throw Error('Salvarea este blocată în această filă.');}};
async function begin(){writer=true;try{await bootE12();booted=true;}catch(e){writer=false;showBlocked('Jocul nu a putut citi salvările. Nu șterge datele browserului. Reîncearcă.');throw e;}}
window.mfBoot2915=async()=>{
 if(navigator.locks?.request){try{await navigator.locks.request(LOCK,{mode:'exclusive',ifAvailable:true},async lock=>{if(!lock){showBlocked('Jocul este deja deschis în altă filă. Închide acea filă și reîncearcă.');return;}await begin();await new Promise(()=>{});});}catch(e){writer=false;showBlocked('Nu am putut obține acces exclusiv la salvări. Reîncearcă.');}return;}
 // Older browsers: advisory lease. Never silently take over a live lease.
 try{const old=lease();if(old&&old.until>Date.now()){showBlocked('Jocul este deja deschis în altă filă. Închide acea filă și reîncearcă.');return;}leaseToken=(crypto.randomUUID?.()||Date.now()+':'+Math.random());localStorage.setItem(LEASE,JSON.stringify({token:leaseToken,until:Date.now()+120000}));await wait(100);if(!leaseOwn()){showBlocked('Altă filă a deschis jocul. Reîncearcă.');return;}await begin();
 const refresh=()=>{if(!writer)return;if(!leaseOwn()){lose();return;}try{localStorage.setItem(LEASE,JSON.stringify({token:leaseToken,until:Date.now()+120000}));}catch(_){lose();}};
 setInterval(refresh,20000);window.addEventListener('storage',e=>{if(e.key===LEASE&&!leaseOwn())lose();});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh();});window.addEventListener('pagehide',e=>{if(!e.persisted&&!savePending176.size&&!saveSnapshots177.size&&!saveQueues176.size&&leaseOwn())try{localStorage.removeItem(LEASE);}catch(_){}});
 }catch(_){writer=false;showBlocked('Stocarea necesară protecției salvărilor nu este disponibilă. Reîncearcă într-un browser compatibil.');}
};
// Flush until quiescent, including new work queued during an earlier snapshot.
window.mfAwaitLocal2915=async(strict=true)=>{window.mfAssertWriter2915();for(let i=0;i<12;i++){flushCareer176();const q=[...saveQueues176.values()];if(q.length)await Promise.allSettled(q);await wait(0);if(!savePending176.size&&!saveSnapshots177.size&&!saveQueues176.size){if(strict&&saveFailures176.size)throw Error('O salvare locală nu a reușit.');window.mfAssertWriter2915();return;}}throw Error('Salvarea locală este încă în curs.');};
function paintUpdate(){if(!reg?.waiting)return;if(banner?.isConnected)return;banner=document.createElement('section');banner.className='panel';banner.style.cssText='margin:.5rem auto;max-width:65rem;position:relative;z-index:2';const text=document.createElement('p');text.setAttribute('role','status');text.textContent='Versiune nouă disponibilă.';const btn=document.createElement('button');btn.className='btn big';btn.type='button';btn.textContent='Actualizează';banner.append(text,btn);document.body.insertBefore(banner,document.getElementById('view'));btn.onclick=async()=>{
 if(updating)return;if(!writer){text.textContent='Închide celelalte file ale jocului și reîncearcă.';return;}if(seasonWorker176||diagWorker29||document.querySelector('dialog[open]')){text.textContent='Încheie simularea sau închide fereastra deschisă înainte de actualizare.';return;}if(!confirm('Închide celelalte file și ferestre Manager Fotbal înainte de actualizare. Progresul din această filă va fi salvat. Continui?'))return;
 pauseAuto23(false);stopReplay();updating=true;btn.disabled=true;text.textContent='Se verifică salvarea locală…';try{await window.mfAwaitLocal2915();if(!reg.waiting)throw Error('Actualizarea nu mai este disponibilă.');text.textContent='Se actualizează jocul…';reg.waiting.postMessage({type:'MF_ACTIVATE_UPDATE'});updateTimer=setTimeout(()=>{updating=false;btn.disabled=false;text.textContent='Actualizarea nu s-a confirmat. Închide celelalte file și redeschide jocul.';},12000);}catch(_){updating=false;btn.disabled=false;text.textContent='Actualizarea a fost oprită. Verifică salvările locale și reîncearcă.';}};}
async function inspect(){if(!reg)return;if(reg.waiting){paintUpdate();offlineState298='Actualizare disponibilă.';offlinePaint298();return;}if(banner){banner.remove();banner=null;}try{const name='mf-cache-'+encodeURIComponent(reg.scope)+'-'+CACHE_SUFFIX;if(!(await caches.keys()).includes(name))throw Error('Cache indisponibil');const c=await caches.open(name),hits=await Promise.all(FILES.map(f=>c.match(new URL(f,reg.scope).href)));offlineState298=hits.every(Boolean)?'Jocul este disponibil offline.':'Accesul offline se pregătește.';}catch(_){offlineState298='Accesul offline nu este încă pregătit.';}offlinePaint298();}
window.mfSetupOffline2915=async()=>{if(!('serviceWorker'in navigator)||!window.isSecureContext||location.protocol==='file:'){offlineState298='Instalarea offline nu este disponibilă în acest browser.';offlinePaint298();return;}try{
 reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
 const observe=()=>reg.installing?.addEventListener('statechange',()=>{inspect().catch(()=>{});});reg.addEventListener('updatefound',observe);observe();
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating){clearTimeout(updateTimer);location.replace(new URL('index.html',reg.scope).href);}else inspect().catch(()=>{});});
 const check=()=>{if(navigator.onLine)reg.update().catch(()=>{});inspect().catch(()=>{});};window.addEventListener('online',check);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check();});setInterval(()=>{if(document.visibilityState==='visible')check();},300000);check();await navigator.serviceWorker.ready;await inspect();
 }catch(_){offlineState298='Accesul offline nu este încă pregătit.';offlinePaint298();}};
})();
