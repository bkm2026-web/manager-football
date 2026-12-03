/* MF 2.9.16 R2 Rural Football World. Browser UI only, no payment or remote service.
   Club/competition aliases never replace simulation keys. Real rural place names, fictional club identities. */
(() => {
'use strict';
const NS='worldEditor2913', VERSION=1;
// Real rural place names; club identities and simulation remain fictional.
// This catalog is presentation-only; the array order is tied to the existing WORLD/RO_LISTS keys.
const catalog={
 ROU:["FC Biertan","FC Viscri","FC Săpânța","FC Ciocănești","FC Rimetea","FC Câlnic","FC Breb","FC Botiza","FC Prislop","FC Densuș","FC Măldărești","FC Cucuteni","FC Corbi","FC Lerești","FC Fundata","FC Jurilovca","FC Alma","FC Giacăș","FC Șmig","FC Alțina","FC Benești","FC Ghijasa de Sus","FC Apoldu de Jos","FC Sângătin","FC Arpașu de Jos","FC Arpașu de Sus","FC Noul Român","FC Ațel","FC Dupuș","FC Axente Sever","FC Agârbiciu","FC Șoala","FC Bazna","FC Boian","FC Velț","FC Bârghiș","FC Apoș","FC Ighișu Vechi","FC Pelișor","FC Vecerd","FC Zlagna","FC Dârlos","FC Curciu","FC Gura Râului","FC Hoghilag","FC Prod","FC Valchid","FC Iacobeni","FC Movile","FC Netuș","FC Noiștat","FC Stejărișu","FC Jina","FC Laslea","FC Mălâncrav","FC Nou Săsesc","FC Roandola","FC Loamneș","FC Alămor","FC Armeni","FC Hașag","FC Sădinca"],
 ENG:["Bibury FC","Castle Combe FC","Adlestrop FC","Aldsworth FC","Amberley FC","Ampney Crucis FC","Ascott-under-Wychwood FC","Asthall FC","Bledington FC","Blockley FC","Bourton-on-the-Hill FC","Broad Campden FC","Chadlington FC","Chalford FC","Chedworth FC","Churchill FC","Clanfield FC","Colesbourne FC","Coln St Aldwyns FC","Combe FC","Compton Abdale FC","Daglingworth FC","Donnington FC","Dumbleton FC","Duntisbourne Abbots FC","Duntisbourne Leer FC","Duntisbourne Rouse FC","Eastleach FC","Ebrington FC","Filkins FC","Frampton on Severn FC","Great Rissington FC","Great Tew FC","Guiting Power FC","Ilmington FC","Kelmscott FC","Kemble FC","Little Rissington FC","Longborough FC","Lower Slaughter FC"],
 ESP:["Patones CF","Abejar CF","Adradas CF","Alconaba CF","Alcubilla de Avellaneda CF","Alcubilla de las Peñas CF","Aldealafuente CF","Aldealices CF","Aldealpozo CF","Aldealseñor CF","Aldehuela de Periáñez CF","Las Aldehuelas CF","Alentisque CF","Aliud CF","Almajano CF","Almaluez CF","Almarza CF","Almazul CF","Almenar de Soria CF","Alpanseque CF","Arancón CF","Arenillas CF","Arévalo de la Sierra CF","Ausejo de la Sierra CF","Baraona CF","Barca CF","Barcones CF","Bayubas de Abajo CF","Bayubas de Arriba CF","Beratón CF","Blacos CF","Bliecos CF","Borjabad CF","Borobia CF","Buberos CF","Buitrago CF","Cabrejas del Campo CF","Cabrejas del Pinar CF","Calatañazor CF","Caltojar CF"],
 ITA:["AC Castelmezzano","AC Calascio","AC Canistro","AC Accettura","AC Ginestra","AC Pietrapertosa","AC Rapone","AC Caccuri","AC Castelsilano","AC Cerisano","AC Crucoli","AC Ferruzzano","AC Fiumefreddo Bruzio","AC Gerace","AC Monasterace","AC Morano Calabro","AC Pazzano","AC Riace","AC Roghudi","AC Roseto Capo Spulico","AC San Demetrio Corone","AC Santa Severina","AC Scilla","AC Sellia","AC Stilo","AC Atena Lucana","AC Caselle in Pittari","AC Castello del Matese","AC Castelpoto","AC Chiusano di San Domenico","AC Circello","AC Conca della Campania","AC Letino","AC Montefusco","AC Pietraroja","AC Pisciotta","AC Pollica","AC Ruviano","AC San Mauro Cilento","AC Sant'Arcangelo Trimonte"],
 GER:["FC Ramsau bei Berchtesgaden","FC Ainring","FC Anger","FC Bayerisch Gmain","FC Schneizlreuth","FC Thundorf","FC Feldkirchen","FC Perach","FC Straß","FC Ulrichshögl","FC Adelstetten","FC Bicheln","FC Bruch","FC Gessenhart","FC Hammerau","FC Hausmoning","FC Heidenpoint","FC Thundorfer Mühle","FC Wenig","FC Wiesbach","FC Winkeln","FC Aufham","FC Höglwörth","FC Steinhögl","FC Vachenlueg","FC Hadermarkt","FC Hainham","FC Högl","FC Holzhausen","FC Irlberg","FC Jechling","FC Moosbacherau","FC Prasting","FC Reitberg","FC Stockham","FC Stoißberg"],
 FRA:["FC Gordes","FC Aiguèze","FC Ainhoa","FC Angles-sur-l'Anglin","FC Ansouis","FC Apremont-sur-Allier","FC Arlempdes","FC Ars-en-Ré","FC Aubeterre-sur-Dronne","FC Autoire","FC Auvillar","FC Balazuc","FC Barfleur","FC Bargème","FC Baume-les-Messieurs","FC Belcastel","FC Bergheim","FC Beuvron-en-Auge","FC Beynac-et-Cazenac","FC Blangy-le-Château","FC Blesle","FC Bonneval-sur-Arc","FC Brousse-le-Château","FC Bruniquel","FC Camon","FC Candes-Saint-Martin","FC Capdenac-le-Haut","FC Cardaillac","FC Carennac","FC Castelnau-de-Montmiral","FC Castelnaud-la-Chapelle","FC Castelnou","FC Charroux","FC Château-Chalon","FC Châteauneuf","FC Coaraze"],
 BRA:["Amarantina FC","Antônio Pereira FC","Cachoeira do Campo FC","Engenheiro Correia FC","Glaura FC","Lavras Novas FC","Miguel Burnier FC","Rodrigo Silva FC","Santa Rita de Ouro Preto FC","Santo Antônio do Leite FC","São Bartolomeu FC","Santo Antônio do Salto FC","Três Barras da Estrada Real FC","Milho Verde FC","São Gonçalo do Rio das Pedras FC","Vila Deputado Augusto Clementino FC","Pedro Lessa FC","Capivari FC","Bandeirantes FC","Cachoeira do Brumado FC","Camargos FC","Cláudio Manoel FC","Furquim FC","Monsenhor Horta FC"],
 ARG:["CA Villa Traful","CA Altamira","CA Bahía San Blas","CA Los Pocitos","CA Beruti","CA Copetonas","CA Barker","CA Carlos Keen","CA Crotto","CA Azcuénaga","CA Dufaur","CA Gouin","CA Purmamarca","CA San Francisco de Alfarcito","CA Camarones","CA Moisés Ville","CA La Carolina","CA Isla Martín García","CA La Angelita","CA Concepción del Yaguareté Corá","CA Villa Tulumba","CA Mar de las Pampas","CA Puerto Pirámides","CA Zenón Pereyra"],
 MEX:["Real de Catorce CF","Suytunchén CF","Yaxché Casares CF","Cheumán CF","Chalmuch CF","Dzibilchaltún CF","Dzidzilché CF","Dzoyaxché CF","Hunxectamán CF","Kikteil CF","Noc Ac CF","Petac CF","Sac-Nicté CF","San Antonio Hool CF","San Ignacio Tesip CF","Santa María Chi CF"],
 USA:["Peacham SC","Burke Hollow SC","East Hardwick SC","East Lyndon SC","East Ryegate SC","East St. Johnsbury SC","Lower Waterford SC","Lyndon Corner SC","Mackville SC","McIndoe Falls SC","Passumpsic SC","Ryegate Corner SC","South Kirby SC","South Ryegate SC","St. Johnsbury Center SC","Upper Waterford SC"],
 JPN:["FC Shirakawa","FC Shinshinotsu","FC Shimamaki","FC Makkari","FC Rusutsu","FC Kamoenai","FC Akaigawa","FC Shimukappu","FC Otoineppu","FC Shosanbetsu","FC Sarufutsu","FC Nishiokoppe","FC Nakasatsunai","FC Sarabetsu","FC Tsurui","FC Yomogita"],
 KOR:["Hahoe FC","Yangdong FC","Hajang FC","Nogok FC","Miro FC","Gagok FC","Singi FC","Hwachon FC","Duchon FC","Naechon FC","Seoseok FC","Bukbang FC","Gangnim FC","Mitan FC","Bangnim FC","Bongpyeong FC"],
 MAR:["AS Imlil","AS Abadou","AS Aghbar","AS Aït Aadel","AS Aït Faska","AS Aït Hkim Aït Yzid","AS Aït Sidi Daoud","AS Amghras","AS Anougal","AS Asni","AS Azgour","AS Dar Jamaa","AS Ghmate","AS Ighil","AS Iguerferouane","AS Ijoukak"],
 EGY:["Tunis SC","Abhit SC","Abjij SC","Abu Dinqash SC","Abu Jandir SC","Abu Junshu SC","Abu Kisah SC","Abu Salih SC","Abu Sir Difinnu SC","Al Ajamiyin SC","Al Alam SC","Al Amiriyah SC","Aslan SC","Al Aziziyah SC","Fidimin SC","Qasr Qarun SC"],
 RSA:["Nieu-Bethesda FC","Hogsback FC","Rhodes FC","Thornhill FC","Leipoldtville FC","Elands Bay FC","Graafwater FC","Coffee Bay FC","Chintsa FC","Qolora Mouth FC","Haga-Haga FC","Rietbron FC","Klipplaat FC","Wupperthal FC","Salem FC","Krakeelrivier FC"],
 AUS:["Gundaroo FC","Binalong FC","Bookham FC","Bowning FC","Sutton FC","Wee Jasper FC","Burrinjuck FC","Wallaroo FC","Murrumbateman FC","Bredbo FC","Dalgety FC","Delegate FC","Numeralla FC","Bibbenluke FC","Cathcart FC","Jerangle FC"],
 NZL:["Ōkārito AFC","Ōtira AFC","Ikamatua AFC","Tōtara Flat AFC","Ahaura AFC","Ngahere AFC","Jacksons AFC","Whataroa AFC","Harihari AFC","Punakaiki AFC","Moana AFC","Ruatapu AFC","Kaniere AFC","Bruce Bay AFC","Haast AFC","Fox Glacier AFC"]
};
// Keep the previous fictional labels of non-playable countries; use a neutral FC prefix.
const neutral=['FC ',['Alder','Fern','Hazel','Willow','Clover','Birch','Ash','Heather'],[' Hollow',' Glen',' Brook',' Farm',' Meadow',' Ridge',' Vale',' Hamlet'],''];
const rural=new Map(), codes=new Map(), collisions=[];
for(const l of LEGACY_WORLD_2917){
 const code=l[1], list=catalog[code];
 const rows=code==='ROU'?LEGACY_RO_2917.flat().map(x=>x[0]):[...l[4],...(l[5]?.[2]||[])];
 const unique=[...new Set(rows)];
 if(list&&list.length!==unique.length)throw Error('Catalog rural nealiniat: '+code);
 unique.forEach((original,i)=>{const [prefix,a,b,sep]=neutral;const local=list?list[i]:prefix+a[i%a.length]+sep+b[Math.floor(i/a.length)%b.length]+(i>=a.length*b.length?' '+(Math.floor(i/(a.length*b.length))+1):'')+' '+code;if(rural.has(original)){collisions.push(original);return;}rural.set(original,local);codes.set(original,code);});
}
const competitions=['Liga 1','Liga 2','Liga 3','Liga 4','Cupa națională','Supercupa','Liga de Elită','Cupa Federațiilor','Cupa Orizont'];
const safeName=v=>typeof v==='string'&&v.trim().length>=2&&v.trim().length<=48&&!/[\x00-\x1f\x7f<>"`\u202a-\u202e\u2066-\u2069]/u.test(v);
const cleanName=v=>{if(!safeName(v))throw Error('Introdu un nume de 2–48 caractere, fără caractere de control sau marcaje HTML.');return v.trim().normalize('NFC');};
const own=(o,k)=>o&&Object.hasOwn(o,k);
const keyValid=k=>typeof k==='string'&&k.length<=120&&!['__proto__','constructor','prototype'].includes(k);
function editorData(s,create=false){if(!s)return null;if(!s[NS]&&create)s[NS]={v:VERSION,rural:false,clubs:{},competitions:{},custom:false,simulation:false};return s[NS]||null;}
function validEditor(s){const x=editorData(s);if(!x)return;if(x.v!==VERSION||typeof x.rural!=='boolean'||typeof x.custom!=='boolean'||typeof x.simulation!=='boolean')throw Error('Metadate World Editor invalide');for(const [field,limit] of [['clubs',3400],['competitions',competitions.length]]){const o=x[field];if(!o||typeof o!=='object'||Array.isArray(o)||Object.keys(o).length>limit)throw Error('Editor: listă invalidă');for(const [k,v] of Object.entries(o)){if(!keyValid(k)||!safeName(v)||(field==='competitions'&&!competitions.includes(k)))throw Error('Editor: denumire invalidă');}}}
const baseValidate=validateSave;validateSave=function(s){baseValidate(s);validEditor(s);};
function displayClub(s,n){const x=editorData(s);return (own(x?.clubs,n)?x.clubs[n]:null)||(x?.rural?rural.get(n):null)||n;}
// Presentation-only abbreviations; don't modify hashes, keys or team records.
const baseCrest=crest;crest=function(id,size){const name=teamName(id),label=displayClub(state,name),html=baseCrest(id,size);return label===name?html:html.replace('>'+esc(initials(name))+'</text>','>'+esc(initials(label))+'</text>');};
const baseBadge=clubBadge174;clubBadge174=function(name,unknown){const label=displayClub(state,name),html=baseBadge(name,unknown);return label===name?html:html.replace('>'+esc(initials(name))+'</span>','>'+esc(initials(label))+'</span>').replace('title="'+esc(name)+'"','title="'+esc(label)+'"').replace('aria-label="'+esc(name)+'"','aria-label="'+esc(label)+'"');};
// Editor metadata is stored inside career, never in the purchase flag.
const baseNew=newGame;newGame=function(...args){baseNew(...args);editorData(state,true).rural=state.world2917!==1;save();};
let pro=false; // demo entitlement, in memory only. Do not ship this test switch to the store.
function allowed(){if(!pro)throw Error('Editorul este disponibil numai în modul PRO demo.');if(!state)throw Error('Deschide mai întâi o carieră.');if(state.live||seasonWorker176||diagWorker29)throw Error('Încheie meciul sau simularea înainte de editare.');if(noSave)throw Error('Salvarea nu este disponibilă în acest mod.');assertWriter2915();}
function aliases(s,wizard=false){const x=editorData(s),m=new Map((x?.rural||wizard)?rural:[]);if(x){for(const [k,v] of Object.entries(x.clubs))m.set(k,v);for(const [k,v] of Object.entries(x.competitions))m.set(k,v);}return m;}
const rxEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function makeMapper(s,wizard=false){const m=aliases(s,wizard);if(!m.size)return null;const terms=[...m.keys()].filter(k=>k&&keyValid(k)&&m.get(k)!==k).sort((a,b)=>b.length-a.length);if(!terms.length)return null;const rx=new RegExp('(?<![\\p{L}\\p{N}])(?:'+terms.map(rxEscape).join('|')+')(?![\\p{L}\\p{N}])','gu');return text=>text.replace(rx,k=>m.get(k));}
let mapper=null;
const seen=new WeakMap();
function applyTree(root,map=mapper){if(!root||!map)return;const change=n=>{const el=n.parentElement;if(!el||el.closest('script,style,textarea,input,[contenteditable], [data-mf-editor]'))return;const prev=seen.get(n);const source=prev&&prev.last===n.data?prev.source:n.data;const next=map(source);if(next!==n.data){if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.value=el.value;n.data=next;}seen.set(n,{source,last:next});};if(root.nodeType===3){change(root);return;}const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())change(walker.currentNode);}
const roots=()=>['view','top','playbar'].map(id=>document.getElementById(id)).filter(Boolean);
const observer=new MutationObserver(records=>{if(!mapper)return;observer.disconnect();try{for(const r of records){if(r.type==='characterData')applyTree(r.target);else for(const node of r.addedNodes)applyTree(node);}}finally{observe();}});
function observe(){if(!mapper)return;for(const root of roots())observer.observe(root,{childList:true,subtree:true,characterData:true});}
function refreshMapper(){observer.disconnect();mapper=makeMapper(state,!state&&!!setup171);for(const root of roots())applyTree(root);observe();}
// Preserve home slot labels per career, including old careers, instead of mapping all home text.
globalThis.mfSlotName2913=(s,n)=>editorData(s)?displayClub(s,n):!s.fictional&&s.takeover?(LEGACY_BRANDS[hashHue(n)]||n):n;
const baseSummary=transferSummary2912;transferSummary2912=function(s){const tpl=document.createElement('template');tpl.innerHTML=baseSummary(s);const m=makeMapper(s);if(m)applyTree(tpl.content,m);return tpl.innerHTML;};
function panel(){const x=editorData(state),b=document.createElement('section');b.className='panel mfwe-entry';b.dataset.mfEditor='1';b.innerHTML=`<div class="row"><div><div class="eyebrow">EDITOR DE CARIERĂ</div><h3>${pro?'PRO demo activ':'Ediția FREE'}</h3></div><span class="divtag">${x?.simulation?'Simulare personalizată':x?.custom?'Identitate personalizată':pro?'PRO DEMO':'FREE'}</span></div><p class="note">${state?'Personalizează cluburi, competiții și jucători.':'Carieră completă gratuită.'} PRO poate fi testat gratuit.</p><button class="btn ghost big" type="button" data-mf-open>${state&&pro?'Deschide editorul':'Editor FREE / PRO'}</button>`;return b;}
const baseRender=render;render=function(){observer.disconnect();baseRender();refreshMapper();if(!state&&!setup171){document.querySelector('.w171home')?.append(panel());}else if(state&&tab==='club'&&typeof current173==='function'&&current173('club')===HOME173){document.getElementById('view')?.prepend(panel());}if(state){const badge=document.getElementById('mfweBadge');if(badge)badge.remove();const x=editorData(state);if(x?.custom){const b=document.createElement('small');b.id='mfweBadge';b.className='mfwe-badge';b.textContent=x.simulation?'CARIERĂ PERSONALIZATĂ · SIMULARE':'CARIERĂ PERSONALIZATĂ · IDENTITATE';document.getElementById('subline')?.after(b);}}};
function clubList(){return [...state.teams,...state.foreign].sort((a,b)=>(a.country||state.country).localeCompare(b.country||state.country,'ro')||a.div-b.div||displayClub(state,a.name).localeCompare(displayClub(state,b.name),'ro'));}
function players(t){return t.id===0?[...state.squad,...(state.youth||[])]:t.sq||[];}
function findClub(id){return clubList().find(t=>String(t.id)===String(id));}
function occupied(p){return !!(p.loanIn||(state.loans||[]).some(l=>l.p?.id===p.id)||(state.market||[]).some(q=>q.id===p.id)||(state.offers||[]).some(q=>q.pid===p.id||q.player===p.id||q.playerId===p.id)||(delegation241().pending||[]).some(q=>JSON.stringify(q).includes('"'+p.id+'"')));}
function renameClub(id,value){allowed();const t=findClub(id);if(!t||!keyValid(t.name))throw Error('Club indisponibil.');const n=cleanName(value);if(clubList().filter(c=>c.name===t.name).length!==1)throw Error('Acest club nu poate fi redenumit în siguranță.');if(clubList().some(c=>c!==t&&displayClub(state,c.name).toLocaleLowerCase()===n.toLocaleLowerCase()))throw Error('Există deja un club cu acest nume.');const x=editorData(state,true);if(n===displayClub(state,t.name))return false;x.clubs[t.name]=n;x.custom=true;return true;}
function renameCompetition(k,value){allowed();if(!competitions.includes(k))throw Error('Competiție invalidă.');const n=cleanName(value),x=editorData(state,true);if(n===(x.competitions[k]||k))return false;x.competitions[k]=n;x.custom=true;return true;}
function editPlayer(id,pid,name,ovr,pot){allowed();const t=findClub(id),p=t&&players(t).find(q=>q.id===pid);if(!p)throw Error('Jucător indisponibil.');const n=cleanName(name),rating=Number(ovr),potential=Number(pot),min=t.id===0?20:40,max=t.id===0?99:94;
 if(String(ovr).trim()===''||String(pot).trim()==='')throw Error('Completează ratingul și potențialul.');
 if(occupied(p))throw Error('Jucător implicat în piață, împrumut sau decizie staff. Încheie operațiunea înainte de editare.');
 if(!Number.isInteger(rating)||rating<min||rating>max||!Number.isInteger(potential)||potential<rating||potential>99)throw Error(`Rating ${min}–${max}; potențial între rating și 99.`);
 if(rural.has(n)||competitions.includes(n))throw Error('Acest nume este rezervat. Alege alt nume.');
 const simulation=p.ovr!==rating||p.pot!==potential;if(!simulation&&p.name===n)return false;
 p.name=n;if(simulation){p.ovr=rating;p.pot=potential;reprice(p);if(t.id!==0){p.rel=rating-t.base;syncAISquad(t);}}
 const x=editorData(state,true);x.custom=true;if(simulation)x.simulation=true;return true;}
function resetNames(){allowed();const x=editorData(state);if(!x||!Object.keys(x.clubs).length&&!Object.keys(x.competitions).length)return false;x.clubs={};x.competitions={};return true;}
let dialog=null;
// The editor changes the in-memory career first, then waits for a successful local write.
// A failed write never gets a success message. Retry uses the same slot and current values.
function open(){
 if(dialog?.open)return;
 if(seasonWorker176||diagWorker29){alert('Oprește simularea înainte de a deschide editorul.');return;}
 pauseAuto23();stopReplay();
 const d=document.createElement('dialog');dialog=d;d.className='mfwe-dialog';d.dataset.mfEditor='1';d.setAttribute('aria-labelledby','mfweTitle');document.body.append(d);
 let mode='club',teamId='0',qtext='',playerId='',compKey=competitions[0],busy=false,needsRetry=false,retryVerify=null,retrySummary='';
 const status=(m,bad=false)=>{const el=d.querySelector('[data-mf-status]');if(el){el.textContent=m;el.classList.toggle('neg-v',bad);el.classList.toggle('mfwe-success',!bad&&m.startsWith('Salvat'));}};
 const option=(value,label)=>`<option value="${esc(value)}">${esc(label)}</option>`;
 function paint(msg=''){
  const enabled=pro&&state,blocked=!!state?.live;
  d.innerHTML=`<header class="mfwe-head"><h2 id="mfweTitle">Editor PRO</h2><button class="btn ghost small" type="button" data-mf-close aria-label="Închide">✕</button></header><div class="mfwe-content"><div class="mfwe-switch"><button class="btn ${pro?'ghost':''}" type="button" data-mf-mode="free">FREE</button><button class="btn ${pro?'':'ghost'}" type="button" data-mf-mode="pro">${pro?'PRO demo activ':'Activează PRO demo'}</button></div>${!state?'<p class="note">Deschide o carieră pentru a folosi editorul.</p>':!enabled?'<p class="note">Testează gratuit editorul PRO.</p>':blocked?'<p class="warn">Încheie meciul înainte de editare.</p>':`<div class="mfwe-switch mfwe-tabs">${[['club','Cluburi'],['competition','Competiții'],['player','Jucători']].map(([k,v])=>`<button class="btn ${mode===k?'':'ghost'}" type="button" data-mf-tab="${k}">${v}</button>`).join('')}</div><div id="mfweFields"></div>${mode!=='player'?'<button class="btn ghost small" type="button" data-mf-reset>Resetează denumirile</button>':''}`}</div><footer class="mfwe-footer"><p data-mf-status role="status" aria-live="polite"></p><button class="btn ghost small" type="button" data-mf-retry hidden>Reîncearcă salvarea</button></footer>`;
  if(enabled&&!blocked)fields();status(msg||'');if(needsRetry)d.querySelector('[data-mf-retry]').hidden=false;
 }
 function fields(){
  const host=d.querySelector('#mfweFields');if(!host)return;
  if(mode==='competition'){
   host.innerHTML=`<label>Competiție<select id="mfweComp">${competitions.map(k=>option(k,k)).join('')}</select></label><p class="note">Denumirea diviziei se aplică în toate țările.</p><label>Denumire nouă<input id="mfweName" maxlength="48"></label><button class="btn big" type="button" data-mf-save>Aplică denumirea</button>`;
   const c=host.querySelector('#mfweComp');c.value=compKey;const load=()=>{compKey=c.value;host.querySelector('#mfweName').value=editorData(state)?.competitions[c.value]||c.value;};c.onchange=load;load();return;
  }
  const options=clubList().filter(t=>!qtext||`${displayClub(state,t.name)} ${t.country||state.country} ${t.name}`.toLocaleLowerCase().includes(qtext.toLocaleLowerCase()));
  if(!options.some(t=>String(t.id)===teamId)){teamId=String(options[0]?.id??'');playerId='';}
  host.innerHTML=`<label>Caută club sau țară<input id="mfweSearch" value="${esc(qtext)}" placeholder="Ex. România"></label><label>Club<select id="mfweClub">${options.map(t=>option(t.id,`${displayClub(state,t.name)} · ${t.country||state.country} · L${t.div}`)).join('')}</select></label><div id="mfweDetails"></div>`;
  const search=host.querySelector('#mfweSearch'),sel=host.querySelector('#mfweClub');sel.value=teamId;
  search.oninput=()=>{qtext=search.value;fields();const inp=d.querySelector('#mfweSearch');inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);};
  sel.onchange=()=>{teamId=sel.value;playerId='';details();};details();
 }
 function details(){
  const target=d.querySelector('#mfweDetails'),t=findClub(teamId);if(!target)return;
  if(!t){target.textContent='Niciun club găsit.';return;}
  if(mode==='club'){target.innerHTML=`<label>Denumire nouă<input id="mfweName" maxlength="48" value="${esc(displayClub(state,t.name))}"></label><button class="btn big" type="button" data-mf-save>Aplică denumirea</button>`;return;}
  const ps=players(t);target.innerHTML=ps.length?`<label>Jucător<select id="mfwePlayer">${ps.map(p=>option(p.id,`${p.name} · ${p.pos} · OVR ${p.ovr}`)).join('')}</select></label><div id="mfweCurrent" class="mfwe-current"></div><label>Nume<input id="mfweName" maxlength="48"></label><div class="mfwe-grid"><label>Rating actual<input id="mfweRating" type="number" inputmode="numeric" step="1" min="${t.id===0?20:40}" max="${t.id===0?99:94}"></label><label>Potențial<input id="mfwePot" type="number" inputmode="numeric" step="1" min="20" max="99"></label></div><p class="note" id="mfwePlayerNote"></p><button class="btn big" type="button" data-mf-save>Aplică modificările</button>`:'<p class="note">Acest club nu are lot disponibil.</p>';
  if(!ps.length)return;
  const select=target.querySelector('#mfwePlayer');if(ps.some(p=>p.id===playerId))select.value=playerId;
  const load=()=>{const p=ps.find(x=>x.id===select.value);if(!p)return;playerId=p.id;target.querySelector('#mfweName').value=p.name;target.querySelector('#mfweRating').value=p.ovr;target.querySelector('#mfwePot').value=p.pot;
   target.querySelector('#mfweCurrent').textContent=`${p.age} ani · OVR ${p.ovr} · POT ${p.pot} · ${money(p.value)}`;
   const blocked=occupied(p);target.querySelector('#mfwePlayerNote').textContent=blocked?'Jucător implicat într-o tranzacție.':p.age>24?'Ratingul se schimbă imediat. Potențialul nu mărește ratingul; la această vârstă, dezvoltarea este limitată.':'Ratingul se schimbă imediat. Potențialul influențează dezvoltarea în timp.';target.querySelector('[data-mf-save]').disabled=blocked;
  };select.onchange=load;load();
 }
 const controls=()=>[...d.querySelectorAll('button,input,select')];
 async function persist(changed,verify,summary){
  if(!changed&&!needsRetry&&!saveFailures176.has(slot)){status('Nicio modificare. Valorile sunt deja actuale.');return;}
  const ref=state,n=slot;busy=true;needsRetry=true;retryVerify=verify;retrySummary=summary;const disabled=controls().map(el=>[el,el.disabled]);for(const [el] of disabled)el.disabled=true;
  let message='',bad=false,confirmed=false;
  status('Se salvează modificările…');
  try{
   allowed();save();await window.mfAwaitLocal2915(false);
   if(state!==ref||slot!==n||saveFailures176.has(n)||savePending176.has(n)||saveSnapshots177.has(n)||saveQueues176.has(n))throw Error('Salvarea nu s-a confirmat.');
   const raw=cacheSlots.get(n);if(!raw)throw Error('Copia locală nu este disponibilă.');const saved=parseCareer177(raw);
   if(verify&&!verify(saved))throw Error('Copia salvată nu conține modificările.');
   confirmed=true;needsRetry=false;retryVerify=null;retrySummary='';message=summary||'Salvat local.';
  }catch(err){bad=true;message='Modificarea nu este confirmată în salvarea locală. Reîncearcă salvarea.';}
  finally{busy=false;for(const [el,wasDisabled] of disabled)el.disabled=wasDisabled;}
  if(!d.open)return;
  try{render();if(confirmed)fields();}catch(err){if(confirmed)message+=' Redeschide editorul pentru actualizarea afișării.';}
  const retry=d.querySelector('[data-mf-retry]');if(retry)retry.hidden=!needsRetry;status(message,bad);
 }
 d.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
 d.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b||busy)return;
  try{
   if(b.hasAttribute('data-mf-close')){d.close();return;}
   if(needsRetry&&!b.hasAttribute('data-mf-retry')&&!b.hasAttribute('data-mf-save')){status('Reîncearcă salvarea înainte de a schimba secțiunea.',true);return;}
   if(b.dataset.mfMode){pro=b.dataset.mfMode==='pro';paint(pro?'PRO demo activat.':'Mod FREE activ.');render();return;}
   if(b.dataset.mfTab){mode=b.dataset.mfTab;qtext='';paint();d.querySelector('.mfwe-content').scrollTop=0;return;}
   if(b.hasAttribute('data-mf-retry')){await persist(false,retryVerify,retrySummary||'Salvat local. Modificările sunt păstrate.');return;}
   if(b.hasAttribute('data-mf-reset')){
    if(confirm('Resetezi denumirile cluburilor și competițiilor? Jucătorii editați rămân neschimbați.')){const changed=resetNames();await persist(changed,s=>!Object.keys(editorData(s)?.clubs||{}).length&&!Object.keys(editorData(s)?.competitions||{}).length,'Salvat local. Denumirile au fost resetate.');}return;
   }
   if(b.hasAttribute('data-mf-save')){
    const val=id=>d.querySelector('#'+id)?.value;let changed,verify,summary;
    if(mode==='club'){
     const t=findClub(teamId);const name=cleanName(val('mfweName'));changed=renameClub(teamId,name);verify=s=>displayClub(s,t.name)===name;summary='Salvat local. Club: '+name+'.';
    }else if(mode==='competition'){
     const k=val('mfweComp'),name=cleanName(val('mfweName'));changed=renameCompetition(k,name);verify=s=>(editorData(s)?.competitions[k]||k)===name;summary='Salvat local. Competiție: '+name+'.';
    }else{
     const pid=val('mfwePlayer'),t=findClub(teamId);if(!t)throw Error('Club indisponibil.');const p=players(t).find(x=>x.id===pid);if(!p)throw Error('Jucător indisponibil.');const before={rating:p.ovr,pot:p.pot};
     changed=editPlayer(teamId,pid,val('mfweName'),val('mfweRating'),val('mfwePot'));const expected={id:p.id,name:p.name,ovr:p.ovr,pot:p.pot,value:p.value};
     verify=s=>{const roster=t.id===0?[...s.squad,...(s.youth||[])]:[...s.teams,...s.foreign].find(x=>x.id===t.id)?.sq||[];const q=roster.find(x=>x.id===expected.id);return !!q&&['name','ovr','pot','value'].every(k=>q[k]===expected[k]);};
     summary=`Salvat local: ${p.name} · OVR ${before.rating===p.ovr?p.ovr:before.rating+' → '+p.ovr} · POT ${before.pot===p.pot?p.pot:before.pot+' → '+p.pot}.`;
    }
    await persist(changed,verify,summary);return;
   }
  }catch(err){status(err.message,true);}
 });
 d.addEventListener('close',()=>{d.remove();dialog=null;});paint();d.showModal();d.querySelector('.mfwe-content').scrollTop=0;
}
 document.addEventListener('click',e=>{if(e.target.closest('[data-mf-open]')){e.preventDefault();open();}});
})();
