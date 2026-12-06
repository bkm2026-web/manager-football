/* Manager Fotbal — cache of verified, complete PWA releases. */
// BEGIN GENERATED PWA RELEASE
const RELEASE = "2.9.5-mon07-complete-rc1";
const SIGNATURE = "c8474b2106835e76e45c7456180937eb7be487a59df6d9a2b61e4c967cf49175";
const ASSET_HASHES = {
  "index.html": "82d6530e84c5bf52fd3965215b34a8663125ec6c7e220d102d3a70c5155526e6",
  "start.html": "82d6530e84c5bf52fd3965215b34a8663125ec6c7e220d102d3a70c5155526e6",
  "privacy.html": "450a289968f8ee6c81580342cfa23ebbecbebfb3d29d634f69b3cf7a89d1885d",
  "css/game.css": "984c884b5fca24cca01eb5b6d5851cbce62e30bd5fb06a0d4c595048ad2d5f38",
  "js/mf-challenges.js": "d8a9db5e1ab30da0c34ed6b4f7966db6bcf2649bc367489a9e91e16568b2d49c",
  "js/engine.js": "3347ddc730fcf6f264fee94656337757fe779461f6b132a0a3ae03aa1e3b2c28",
  "js/ui.js": "3c5969ad6a3d01cd0078d22f5a18b62056ebe6ec1de97d33f809e6fcd83f1d0a",
  "js/world-editor.js": "b0bbd44d2159958d5446e3f916a383116f17040a809591c364a49e08481eb070",
  "js/drive-config.js": "70c6c806f00fce626162215e3d5f8ed788aac8de5e4b12225574dacf1bb43684",
  "js/stability.js": "e83f126f6f7ec705e1803987fdf0656d6688e2077a59ed9c7da985a9983e341a",
  "js/cloud-save.js": "20f7b695605c787bb03ff0889709179a4612b2f2c3533d9524a77d2f61e0ad66",
  "manifest.webmanifest": "cfd5884412c22de6bb145cd23a6889b73832326883516e27c382094942b8e515",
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
  "js/club-hq.js": "090cf898e1d58ab73ba1f784f69ee12e2e631b906f7cede388048b8c225a355a",
  "css/mf-store.css": "d257731094d1d30e04faded7e2b778c44c7e154093254d4f87749d7e81290719",
  "js/mf-store.js": "3ace0de9353c6c894a5a5f7219e3ee9c2723c99d2b6501f13f540b7f025716e1",
  "css/launch-hq.css": "44af6ffd1492651fcf11f19ef4ff474e398feacdbd6d2d233433e0a79b950149",
  "js/launch-hq.js": "370ac1a37f7ba3b144084f771477d9afb19a434f04aa66af08dd8af60fe7495f",
  "js/mf-profile.js": "0a58214de7ee6a5089193c041e66023c67748e3739625cbb8e99c41ebd5ec8fe"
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
    const entries = await Promise.all(missing.filter(Boolean).map(async asset => [asset, await verifiedFetch(asset)]));
    await Promise.all(entries.map(([asset, response]) => cache.put(asset, response)));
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

  // Fetch and verify every file before populating the release cache. The marker is written last.
  const entries = await Promise.all([...assets.keys()].map(async asset => [asset, await verifiedFetch(asset)]));
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(entries.map(([asset, response]) => cache.put(asset, response)));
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
