/* Manager Fotbal — cache of verified, complete PWA releases. */
// BEGIN GENERATED PWA RELEASE
const RELEASE = "3.0-global-pro-simulation-test1";
const SIGNATURE = "3e45a91ac23a2298aca2e67e1ec243fef6a4de0ce322bc95ebccd2381fed8ae5";
const ASSET_HASHES = {
  "index.html": "22d5c646c562c621dcb20b374f3814c45b652acbabfabe97f9a7415a8c21c21e",
  "start.html": "22d5c646c562c621dcb20b374f3814c45b652acbabfabe97f9a7415a8c21c21e",
  "privacy.html": "450a289968f8ee6c81580342cfa23ebbecbebfb3d29d634f69b3cf7a89d1885d",
  "css/game.css": "48b7077a6cdf721ca1dc81823a19750d4ca07e4cd57d116784c8f028151a7253",
  "js/mf-i18n.js": "2a2ead68e743d429e7230ef2796519055afc596211be2e7294f00e316f9101ed",
  "js/mf-money.js": "90f38c1a09a4047ac9ab74911fe533c7d23ec991c41df192b36e887fe35122d5",
  "js/mf-challenges.js": "d8a9db5e1ab30da0c34ed6b4f7966db6bcf2649bc367489a9e91e16568b2d49c",
  "js/engine.js": "81476dc34af5bf303668824ab2388f5552c45fdc1b8aba2f800056e22f7e703a",
  "js/ui.js": "71fc6740f5d83b68f7aa431a72aba4e511a8016ef6770d814cb63a8a82a2d298",
  "js/world-editor.js": "002b249aba9f282cb8cdd1d08a0ef213b5f8eca5dab758e50d7ec45fdd3117aa",
  "js/drive-config.js": "70c6c806f00fce626162215e3d5f8ed788aac8de5e4b12225574dacf1bb43684",
  "js/stability.js": "e83f126f6f7ec705e1803987fdf0656d6688e2077a59ed9c7da985a9983e341a",
  "js/cloud-save.js": "20f7b695605c787bb03ff0889709179a4612b2f2c3533d9524a77d2f61e0ad66",
  "manifest.webmanifest": "d50784f8f71d4117820c45b7f2d24d444a7adad2205132cb8665aa66ee33b825",
  "icon-192.png": "c0bda29287eb6557cdb1263edae92837f0f6944dc1ba7027b04e7b15cb603706",
  "icon-512.png": "1d26ce93e994da8a0fc277ea7e3efa0432ac97117c92002d27994d590e7967ac",
  "icon-maskable-512.png": "87b358d8ccc076bab9ae3aa34d5f4e7806c8d291effcd2170fc7b60e40954bb3",
  "apple-touch-icon.png": "fd6cbae8bf4d9074c4542742ce91749347e765fe3f36a6a651dbfb9cfd6a1d09",
  "fonts/BigShoulders/BigShoulders.ttf": "4b4b24aa6f799aa73cdcd5b6fa840cbcbbb38b81fa9fa82c25126a4530c1ba44",
  "fonts/Barlow/Barlow-Regular.ttf": "95aa02c7c43096e0dd44d787ba6216864a67157e402adab59b35572e0c1577ea",
  "fonts/Barlow/Barlow-Medium.ttf": "f8906f762cb73dca441da034bc363b2d8e2e68bc10d5c05e58717646c20cc4b4",
  "fonts/Barlow/Barlow-SemiBold.ttf": "86577cb32f8abe3673db53ca0f4221e6856751a4f6730c867e00f720f8bb1fc5",
  "fonts/Barlow/Barlow-Bold.ttf": "84e6a4d61e7c3e21f3c50ea6a4f7e5303a3467864c038be6ea3759bab8d547f9",
  "css/club-hq.css": "9458e9ef4b8557b00f6bf6aa2cd357b0f1948f7d834e45894bdcb4096ab14de2",
  "js/club-hq.js": "a7a508960fd86e15d65c9babc2f950d5a3c518f018607dfc5a3e6fe0117a2fd2",
  "css/mf-store.css": "5afb5516cbe475be64bd8594e2ed26414603e4bcc23bfeec951c487c77caa005",
  "js/mf-store.js": "7d202a6fef8ad6e10a5861f1333e981d75dcd49324c7659864035bce2abd2dac",
  "css/launch-hq.css": "0bf79ca31b3ea1b1ef1207827381b02acf3af392e8864b272f3e3778343f8fe1",
  "js/launch-hq.js": "dc3f4e0f55c8fb256590d8f9ba92af9948ea062c9a29e7c79feb74f74622b5c8",
  "js/mf-profile.js": "0a58214de7ee6a5089193c041e66023c67748e3739625cbb8e99c41ebd5ec8fe",
  "js/mf-community.js": "4ee08b522d66a4238fee9e33067ccdb59cf4f8e1b24fab9c45b74b4a40cf7f98"
};
// END GENERATED PWA RELEASE

const scope = self.registration.scope;
const url = path => new URL(path, scope).href;
const PREFIX = 'mf-cache-' + encodeURIComponent(scope) + '-';
const CACHE = PREFIX + RELEASE;
const marker = url('./.mf-release-cache');
const inventoryMarker = url('./.mf-release-inventory');
const fallbackMarker = url('./.mf-previous-cache');
const assets = new Map(Object.entries(ASSET_HASHES).map(([file, hash]) => [url(file), hash]));
// Workers released before inventory metadata stored these entries.
const legacyAssets = [
  'index.html', 'start.html', 'css/game.css', 'js/engine.js', 'js/ui.js',
  'js/world-editor.js', 'js/drive-config.js', 'js/stability.js', 'js/cloud-save.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png',
  'apple-touch-icon.png',
].map(url);
const entry = url('index.html');
const fallbackClients = new Set();
const navigations = new Map([
  [scope, entry],
  [entry, entry],
  [url('start.html'), url('start.html')],
  [url('privacy.html'), url('privacy.html')],
  [url('start2917p1.html'), entry],
]);

async function verifiedFetch(asset) {
  const request = new URL(asset);
  request.searchParams.set('v', RELEASE);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(request, { cache: 'no-store', signal: controller.signal });
    if (!response.ok || response.redirected) throw Error('Resursă indisponibilă: ' + asset);
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer()));
    const hex = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
    if (hex !== assets.get(asset)) throw Error('Versiune diferită: ' + asset);
    return response;
  } finally {
    clearTimeout(timer);
  }
}

async function complete(name) {
  if (!await caches.has(name)) return false;
  const cache = await caches.open(name);
  let required = [...assets.keys()];
  if (name !== CACHE) {
    const inventory = await cache.match(inventoryMarker);
    try {
      required = inventory ? await inventory.json() : legacyAssets;
    } catch (_) {
      return false;
    }
    if (!Array.isArray(required) || !required.includes(entry)) return false;
  }
  const responses = await Promise.all(required.map(asset => cache.match(asset)));
  return responses.every(Boolean);
}

async function recordRelease(cache) {
  await cache.put(inventoryMarker, new Response(JSON.stringify([...assets.keys()])));
  await cache.put(marker, new Response(SIGNATURE));
}

let repairTask;
function repairRelease() {
  if (repairTask) return repairTask;
  repairTask = (async () => {
    const cache = await caches.open(CACHE);
    const missing = await Promise.all([...assets.keys()].map(async asset =>
      await cache.match(asset) ? null : asset,
    ));
    // Repair one verified resource at a time to bound memory on mobile.
    for (const asset of missing.filter(Boolean)) await cache.put(asset, await verifiedFetch(asset));
    await recordRelease(cache);
    return cache;
  })().finally(() => { repairTask = null; });
  return repairTask;
}

async function installRelease() {
  const installed = await caches.match(marker, { cacheName: CACHE });
  if (installed) {
    if (await installed.text() !== SIGNATURE) throw Error('Identificator de versiune reutilizat');
    if (await complete(CACHE)) {
      await recordRelease(await caches.open(CACHE));
      return;
    }
    // A worker using this version may still control tabs. Repair only via verified responses.
    await repairRelease();
    return;
  }

  // Stage verified files sequentially; the marker is written only after all succeed.
  // The new worker cannot activate until installation succeeds.
  const cache = await caches.open(CACHE);
  try {
    for (const asset of assets.keys()) await cache.put(asset, await verifiedFetch(asset));
    await recordRelease(cache);
  } catch (error) {
    await caches.delete(CACHE);
    throw error;
  }
}

async function previousComplete() {
  const names = (await caches.keys()).filter(name => name.startsWith(PREFIX) && name !== CACHE).reverse();
  for (const name of names) {
    if (await complete(name)) return name;
  }
  return null;
}

self.addEventListener('install', event => event.waitUntil(installRelease()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const previous = await previousComplete();
  if (previous) {
    const current = await caches.open(CACHE);
    await current.put(fallbackMarker, new Response(previous));
  }
  const obsolete = (await caches.keys()).filter(name =>
    name.startsWith(PREFIX) && name !== CACHE && name !== previous,
  );
  await Promise.all(obsolete.map(name => caches.delete(name)));
  await self.clients.claim();
})()));

self.addEventListener('message', event => {
  if (!event.source?.url?.startsWith(scope)) return;
  if (event.data?.type === 'MF_CACHE_STATUS' && event.ports[0]) {
    event.waitUntil(complete(CACHE).then(ready => event.ports[0].postMessage({ release: RELEASE, ready })));
  }
  // Accept the original activation message from the preceding production build.
  if (event.data?.type === 'MF_ACTIVATE_UPDATE') {
    event.waitUntil((async () => {
      if (await complete(CACHE)) await self.skipWaiting();
    })());
  }
});

async function previousForActiveRelease() {
  const pointer = await caches.match(fallbackMarker, { cacheName: CACHE });
  const previous = await pointer?.text();
  return previous?.startsWith(PREFIX) && previous !== CACHE ? previous : null;
}

async function navigate(key, event) {
  if (await complete(CACHE)) {
    const current = await caches.match(key, { cacheName: CACHE });
    if (current) return current;
  }
  const previous = await previousForActiveRelease();
  if (previous && await complete(previous)) {
    const fallback = await caches.match(key, { cacheName: previous });
    if (fallback) {
      if (event.resultingClientId) fallbackClients.add(event.resultingClientId);
      event.waitUntil(repairRelease().catch(() => {}));
      return fallback;
    }
  }
  try {
    const cache = await repairRelease();
    const repaired = await cache.match(key);
    if (repaired) return repaired;
  } catch (_) {}
  return new Response('Manager Fotbal: conectează-te la internet și redeschide jocul. Nu șterge datele site-ului.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

async function assetResponse(asset, version, clientId) {
  const needsPrevious = version ? version !== RELEASE : fallbackClients.has(clientId);
  let cacheName = CACHE;
  if (needsPrevious) {
    const previous = await previousForActiveRelease();
    if (!previous || version && PREFIX + version !== previous) return Response.error();
    cacheName = previous;
  }
  const cached = await caches.match(asset, { cacheName });
  if (cached) return cached;
  // A tab with older HTML must never receive this release's script or stylesheet.
  if (cacheName !== CACHE) return Response.error();
  try {
    const response = await verifiedFetch(asset);
    const cache = await caches.open(CACHE);
    await cache.put(asset, response.clone());
    return response;
  } catch (_) {
    return Response.error();
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const requestURL = new URL(request.url);
  const asset = requestURL.origin + requestURL.pathname;
  if (request.mode === 'navigate' && navigations.has(asset)) {
    event.respondWith(navigate(navigations.get(asset), event));
  } else if (assets.has(asset)) {
    event.respondWith(assetResponse(asset, requestURL.searchParams.get('v'), event.clientId));
  }
});
