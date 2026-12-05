/* Manager Fotbal — cache of verified, complete PWA releases. */
// BEGIN GENERATED PWA RELEASE
const RELEASE = "2.9.5-mon02-products-rc1";
const SIGNATURE = "a8d7f50044ea45882101aa065ba1823b4eafd0c5549305ad615a3df8ffa2c0cb";
const ASSET_HASHES = {
  "index.html": "35ea85097f4408d01df0e535ed433910ae7c3ee7a4dc838036bc17d6ca813f33",
  "start.html": "35ea85097f4408d01df0e535ed433910ae7c3ee7a4dc838036bc17d6ca813f33",
  "css/game.css": "984c884b5fca24cca01eb5b6d5851cbce62e30bd5fb06a0d4c595048ad2d5f38",
  "js/engine.js": "bf9cd391ebcfd43196d3ca709a854ec29e112c9c3057b64760e0cd8750aba010",
  "js/ui.js": "95e3bcfcb6c405ababbb500cce2edcd77d4ce0832ecc487b418f79b0e339b8ed",
  "js/world-editor.js": "12ffd4df77916852aa12a802f34f61be9f886bbf75dd72ab0906ce4df1f45832",
  "js/drive-config.js": "70c6c806f00fce626162215e3d5f8ed788aac8de5e4b12225574dacf1bb43684",
  "js/stability.js": "e83f126f6f7ec705e1803987fdf0656d6688e2077a59ed9c7da985a9983e341a",
  "js/cloud-save.js": "1b081a1d0e8ac8d5f189a6dec8a3d83a36137e1d511ad409d2951dbc733b387e",
  "manifest.webmanifest": "580c998cecc0d6d363807629e94b3c75acebd961473d7b8f07865baf002a6e17",
  "icon-192.png": "6200b2ed28b344ae89cfb5947538f60b14b130236a3055212020e75f07411946",
  "icon-512.png": "08fac2acc4cc0a439bf0c72748dd2b29aa8dc91b77303a22bca71df2d76b0343",
  "icon-maskable-512.png": "42315fc9a1d00a970e68944c3d944a89e4e0755efd22e0654b0d55253383fe2f",
  "apple-touch-icon.png": "b11c7a91bc3843022da64cfafead771818475cbc9a3e1d8500a323c3dece1b65",
  "fonts/BigShoulders/BigShoulders.ttf": "4b4b24aa6f799aa73cdcd5b6fa840cbcbbb38b81fa9fa82c25126a4530c1ba44",
  "fonts/Barlow/Barlow-Regular.ttf": "95aa02c7c43096e0dd44d787ba6216864a67157e402adab59b35572e0c1577ea",
  "fonts/Barlow/Barlow-Medium.ttf": "f8906f762cb73dca441da034bc363b2d8e2e68bc10d5c05e58717646c20cc4b4",
  "fonts/Barlow/Barlow-SemiBold.ttf": "86577cb32f8abe3673db53ca0f4221e6856751a4f6730c867e00f720f8bb1fc5",
  "fonts/Barlow/Barlow-Bold.ttf": "84e6a4d61e7c3e21f3c50ea6a4f7e5303a3467864c038be6ea3759bab8d547f9",
  "css/club-hq.css": "8aae131c33e77a45aa2d9791f6a9f4107e027cad4218659950a3a3facfa1c8dd",
  "js/club-hq.js": "0368e022ddf75303a4d764df66f4f4e7a815d518a3a0b2c0354273e6cba8ca35",
  "css/mf-store.css": "9d57deb7b782b8f082d9885527f593bb28cecda96c49d7d289bbecc030d7f55d",
  "js/mf-store.js": "8bce97ed0558b5639e6576cb724f2c5a0c643e3da43a115661726a97000f38cd"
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
