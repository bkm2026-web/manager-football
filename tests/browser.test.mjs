import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
};

let browser;
let server;
let origin;

before(async () => {
  server = createServer(async (request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const asset = pathname === '/' ? '/index.html' : pathname;
    const type = mimeTypes[path.extname(asset)];

    if (request.method !== 'GET' || !type || asset.split('/').some(part => part.startsWith('.'))) {
      response.writeHead(404).end();
      return;
    }

    try {
      const body = await readFile(path.join(projectRoot, asset));
      response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(body);
    } catch (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
    }
  });

  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
});

after(async () => {
  try {
    await browser?.close();
  } finally {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
  }
});

async function isolatedPage(testContext, viewport) {
  const context = await browser.newContext({ viewport, serviceWorkers: 'block' });
  testContext.after(() => context.close());
  await context.route('**/*', route =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  );
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  return { page, errors };
}

test('opens the current game through the legacy preview alias on mobile', { timeout: 30_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 390, height: 844 });
  await page.goto(`${origin}/start2917p1.html`);
  await page.waitForURL(`${origin}/index.html`);
  const slots = page.getByRole('button', { name: 'Carieră nouă' });
  await slots.first().waitFor();
  assert.equal(await slots.count(), 3);
  assert.equal(await page.title(), 'Manager Fotbal');
  assert.deepEqual(errors, []);
});

async function createCanadianCareer(page) {
  await page.goto(`${origin}/?error=isolated-test`);
  await page.locator('[data-action="w171open"][data-slot="2"]').click();
  for (let step = 1; step <= 5; step++) {
    await page.locator('.w171steps[aria-label="Pas ' + step + ' din 6"]').waitFor();
    if (step === 3) {
      const country = page.locator('#w171country');
      assert.equal(await country.locator('option').count(), 79);
      await country.selectOption('Canada');
    }
    await page.getByRole('button', { name: 'Continuă', exact: true }).click();
  }
  await page.getByRole('button', { name: 'Începe cariera', exact: true }).click();
  const club = page.locator('#clubName');
  await club.waitFor();
  const clubName = (await club.textContent()).trim();
  assert.ok(clubName);
  assert.equal(await page.evaluate(() => { validateSave(state); return state.country; }), 'Canada');

  await page.evaluate(() => window.mfAwaitLocal2915());
  return clubName;
}

test('creates a career in slot 2 and restores it from IndexedDB after a reload', { timeout: 90_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 1280, height: 800 });
  const clubName = await createCanadianCareer(page);
  const club = page.locator('#clubName');
  const occupiedSlots = await page.evaluate(async () => {
    const keys = await transaction176('readonly', store => store.getAllKeys());
    return keys.sort();
  });
  assert.deepEqual(occupiedSlots, [2]);

  await page.reload();
  try {
    await club.waitFor();
  } catch (error) {
    throw new Error(await page.locator('#view').innerText(), { cause: error });
  }
  assert.equal((await club.textContent()).trim(), clubName);
  assert.deepEqual(await page.evaluate(() => ({ country: state.country, slot })), { country: 'Canada', slot: 2 });
  await page.locator('.tabs [data-tab="lot"]').click();
  await page.locator('.tabs [data-tab="lot"][aria-current="page"]').waitFor();
  assert.deepEqual(errors, []);
});

test('keeps the previous durable save on interrupted writes and quota errors, then retries', { timeout: 90_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 1280, height: 800 });
  await createCanadianCareer(page);

  const observed = await page.evaluate(async () => {
    const readBudget = async key => parseCareer177(await rawCareer177(
      await transaction176('readonly', store => store.get(key)),
    )).club.budget;
    const before = await readBudget(2);
    const put = IDBObjectStore.prototype.put;
    const setItem = Storage.prototype.setItem;
    let interrupted = false;
    IDBObjectStore.prototype.put = function (value, key) {
      const request = put.call(this, value, key);
      if (key === 2) {
        this.transaction.abort();
        interrupted = true;
      }
      return request;
    };
    Storage.prototype.setItem = function (key, value) {
      if (key === slotKey(2)) throw new DOMException('Test quota', 'QuotaExceededError');
      return setItem.call(this, key, value);
    };
    try {
      state.club.budget += 1234;
      save();
      let rejected = false;
      try { await window.mfAwaitLocal2915(); } catch (_) { rejected = true; }
      return { before, after: await readBudget(2), interrupted, rejected };
    } finally {
      IDBObjectStore.prototype.put = put;
      Storage.prototype.setItem = setItem;
    }
  });
  assert.equal(observed.interrupted, true);
  assert.equal(observed.rejected, true);
  assert.equal(observed.after, observed.before);
  assert.match(await page.locator('.save176status').textContent(), /Salvare eșuată/);

  await page.evaluate(async () => {
    retrySave176(2);
    await window.mfAwaitLocal2915();
  });
  assert.equal(await page.locator('.save176status').textContent(), 'Salvat');
  const budgets = await page.evaluate(async () => {
    const readBudget = async key => parseCareer177(await rawCareer177(
      await transaction176('readonly', store => store.get(key)),
    )).club.budget;
    return [await readBudget(2), await readBudget(backupKey176(2))];
  });
  assert.deepEqual(budgets, [observed.before + 1234, observed.before]);

  const rejectedReadback = await page.evaluate(async () => {
    const get = IDBObjectStore.prototype.get;
    IDBObjectStore.prototype.get = function (key) {
      return get.call(this, key === 2 ? 'missing-readback-test' : key);
    };
    try {
      state.club.budget += 1;
      save();
      await window.mfAwaitLocal2915();
      return false;
    } catch (error) {
      return /salvare locală nu a reușit/i.test(error.message);
    } finally {
      IDBObjectStore.prototype.get = get;
    }
  });
  assert.equal(rejectedReadback, true);
  assert.match(await page.locator('.save176status').textContent(), /Salvare eșuată/);
  const lastConfirmed = await page.evaluate(async () => {
    const stored = await transaction176('readonly', store => store.get(2));
    return parseCareer177(await rawCareer177(stored)).club.budget;
  });
  assert.equal(lastConfirmed, observed.before + 1234);

  await page.evaluate(() => transaction176('readwrite', store => store.put('{"trunchiat":', 2)));
  await page.reload();
  await page.locator('#clubName').waitFor();
  assert.equal(await page.evaluate(() => state.club.budget), lastConfirmed);
  await page.evaluate(() => window.mfAwaitLocal2915());
  assert.equal(await page.locator('.save176status').textContent(), 'Copie anterioară recuperată');
  assert.deepEqual(errors, []);
});

test('rejects a truncated import and excludes a second writer in the same profile', { timeout: 90_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 1280, height: 800 });
  await createCanadianCareer(page);
  const rejected = await page.evaluate(async () => {
    const compressed = new Blob(['date prea lungi']).stream().pipeThrough(new CompressionStream('gzip'));
    const decompressed = compressed.pipeThrough(new DecompressionStream('gzip'));
    try {
      await bounded176(decompressed, 4);
      return false;
    } catch (error) {
      if (!/decomprimată prea mare/.test(error.message)) throw error;
    }
    try {
      await importCareer177(() => readTransferFile2912(new File(['{"trunchiat":'], 'invalid.json')), 2);
    } catch (error) {
      return error instanceof SyntaxError;
    }
    return false;
  });
  assert.equal(rejected, true);

  const second = await page.context().newPage();
  await second.goto(origin + '/?error=isolated-test');
  const blocked = second.getByRole('alert');
  await blocked.waitFor();
  assert.match(await blocked.textContent(), /deja deschis în altă filă/);
  const career = await page.evaluate(async () => {
    const stored = await transaction176('readonly', store => store.get(2));
    return parseCareer177(await rawCareer177(stored)).country;
  });
  assert.equal(career, 'Canada');
  assert.deepEqual(errors, []);
});

test('confirms import/export to a different slot from the exported gzip data', { timeout: 90_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 1280, height: 800 });
  await createCanadianCareer(page);
  const observed = await page.evaluate(async () => {
    const identity = career => ({
      country: career.country,
      team: career.teams[0].name,
      budget: career.club.budget,
      universe: career.world2917,
      players: career.squad.map(({ id }) => id),
    });
    const before = identity(state);
    const { packed } = await snapshot177(state);
    if (!(packed instanceof Blob)) throw Error('Expected gzip export');
    const blob = new File([packed], 'cariera.json.gz', { type: 'application/gzip' });
    const result = await importCareer177(() => readTransferFile2912(blob), 3);
    const fromSlot = async n => identity(parseCareer177(await rawCareer177(
      await transaction176('readonly', store => store.get(n)),
    )));
    return { before, result, source: await fromSlot(2), destination: await fromSlot(3) };
  });
  assert.deepEqual(observed.result, { slot: 3, storage: 'IndexedDB' });
  assert.deepEqual(observed.source, observed.before);
  assert.deepEqual(observed.destination, observed.before);
  assert.deepEqual(errors, []);
});

test('opens the game menu and display preferences before selecting a career on desktop', { timeout: 45_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 1280, height: 800 });
  await page.goto(origin + '/?error=isolated-test');
  await page.getByRole('button', { name: 'Meniu joc', exact: true }).click();
  await page.getByRole('heading', { name: 'Joc', exact: true }).waitFor();
  assert.equal(await page.locator('#gameMenuTitle:focus').count(), 1);
  await page.getByRole('button', { name: /Despre joc/ }).click();
  const release = await page.locator('meta[name="mf-release"]').getAttribute('content');
  await page.getByText(release, { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Raportează o problemă' }).click();
  const report = page.getByRole('dialog', { name: 'Raportează o problemă' });
  await report.waitFor();
  await report.getByRole('button', { name: 'Închide raportul' }).click();
  await page.getByRole('button', { name: /Meniu joc/ }).filter({ hasText: '‹' }).click();
  await page.getByRole('button', { name: /Afișare/ }).click();
  await page.getByRole('button', { name: 'Extinsă', exact: true }).click();
  assert.equal(await page.getByRole('button', { name: 'Extinsă', exact: true }).getAttribute('aria-pressed'), 'true');
  await page.getByRole('button', { name: 'Performanță', exact: true }).click();
  assert.equal(await page.locator('html').evaluate(node => node.classList.contains('perf29economy')), true);
  await page.getByRole('button', { name: /Meniu joc/ }).filter({ hasText: '‹' }).click();
  await page.getByRole('button', { name: /Înapoi la sloturi/ }).click();
  assert.equal(await page.getByRole('button', { name: 'Carieră nouă' }).count(), 3);
  assert.deepEqual(errors, []);
});

test('puts account, editor and saves in Joc and keeps team identity in Club on mobile', { timeout: 90_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 320, height: 568 });
  const clubName = await createCanadianCareer(page);
  await page.locator('.tabs [data-tab="club"]').click();
  const view = page.locator('#view');
  await view.getByRole('button', { name: /Identitatea clubului/ }).click();
  await view.getByRole('heading', { name: 'Culorile clubului' }).waitFor();
  assert.equal(await view.locator('[data-mf-cloud-open], [data-mf-open], [data-transfer2912], #save176').count(), 0);

  const game = page.locator('#top').getByRole('button', { name: 'Joc', exact: true });
  await game.click();
  await view.getByRole('button', { name: /Contul meu/ }).click();
  const account = page.getByRole('dialog', { name: 'Contul meu' });
  await account.waitFor();
  await account.getByRole('button', { name: 'Închide', exact: true }).click();

  await game.click();
  await view.getByRole('button', { name: /Editor carieră/ }).click();
  const editor = page.getByRole('dialog', { name: 'Editor PRO' });
  await editor.waitFor();
  await editor.getByRole('button', { name: 'Închide', exact: true }).click();

  await game.click();
  await view.getByRole('button', { name: /Salvări și sloturi/ }).click();
  await view.getByRole('heading', { name: 'Salvare și acces offline' }).waitFor();
  await view.getByRole('button', { name: 'Resetează cariera', exact: true }).click();
  await view.getByText('Sigur ștergi cariera curentă?').waitFor();
  await view.getByRole('button', { name: 'Renunță', exact: true }).click();
  await view.getByRole('button', { name: 'Importă cariera', exact: true }).click();
  const transfer = page.getByRole('dialog', { name: 'Importă de pe alt dispozitiv' });
  await transfer.waitFor();
  await transfer.getByRole('button', { name: 'Închide', exact: true }).click();
  await game.click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await view.getByRole('button', { name: /Înapoi la carieră/ }).click();
  await view.getByRole('heading', { name: 'Culorile clubului' }).waitFor();
  assert.equal((await page.locator('#clubName').textContent()).trim(), clubName);
  assert.equal(await page.evaluate(() => slot), 2);

  await game.click();
  await view.getByRole('button', { name: /Salvări și sloturi/ }).click();
  await view.getByRole('button', { name: /Schimbă cariera/ }).click();
  await view.locator('[data-action="slotplay"][data-slot="2"]').waitFor();
  assert.deepEqual(errors, []);
});
