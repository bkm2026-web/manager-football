// Manager Fotbal 2.9.9 - offline app resources, never career storage.
const PREFIX='mf-cache-'+encodeURIComponent(self.registration.scope)+'-', CACHE=PREFIX+'2.9.9';
const SHELL=['./','./index.html','./style.css'];const ASSETS=['./audio.js'];
const url=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL);try{await c.addAll(ASSETS);}catch(_){}await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const entry=[url('./'),url('./index.html')],path=u.origin+u.pathname,known=[url('./style.css'),url('./audio.js')];if(!entry.includes(path)&&!known.includes(path))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);if(entry.includes(path)){try{const v=await fetch(r);if(v.ok)await c.put(path,v.clone());return v;}catch(_){return (await c.match(path))||(await c.match(url('./index.html')))||Response.error();}}
 const cached=await c.match(path);if(cached)return cached;const v=await fetch(r);if(v.ok)await c.put(path,v.clone());return v;})());});
