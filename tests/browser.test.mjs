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

test('creates a career in slot 2 and restores it from IndexedDB after a reload', { timeout: 90_000 }, async t => {
  const { page, errors } = await isolatedPage(t, { width: 1280, height: 800 });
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
