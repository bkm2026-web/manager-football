import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pwaAssets, buildPwaWorkerBlock } from '../scripts/pwa-release.mjs';
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
const page = read('privacy.html');
const sha = p => createHash('sha256').update(readFileSync(new URL('../'+p, import.meta.url))).digest('hex');
test('PRIV-01 policy is a standalone Romanian page without executable code or external embeds', () => {
  assert.match(page, /<html lang="ro">/);
  assert.match(page, /<h1>Politica de confidențialitate<\/h1>/);
  assert.doesNotMatch(page, /<(?:script|iframe|img|object|embed|form)\b/i);
  assert.match(page, /default-src 'none'/);
  assert.match(page, /href="\.\/index\.html"/);
  assert.match(page, /Document pentru testare, nu versiune juridică finală/);
});
test('PRIV-01 disclosures cover observed storage, Google scope, analytics, public reports and data control', () => {
  for (const fragment of ['IndexedDB','localStorage','Cache Storage','drive.appdata','permissionId','e-mailul','Limited Use','Cloudflare Web Analytics','GitHub Pages','ultimele 60','Sloturile 4–6','Fără plăți reale','ANSPDCP','revocarea accesului']) assert.ok(page.includes(fragment),fragment);
  assert.match(page,/\[adresa de e-mail gestionată de operator\]/);
  assert.match(page,/nu oferă încă un comutator de analitice/);
});
test('PRIV-01 entry and contextual links are present and use separate browsing context', () => {
  for (const f of ['index.html','start.html','js/launch-hq.js','js/cloud-save.js']) assert.match(read(f),/data-mf-privacy href="\.\/privacy\.html" target="_blank" rel="noopener noreferrer"/,f);
  assert.equal(read('js/launch-hq.js').match(/data-mf-privacy/g).length,2);
});
test('PRIV-01 policy is part of the verified offline cache and navigation map', () => {
  assert.equal(pwaAssets.filter(f=>f==='privacy.html').length,1);
  assert.ok(read('sw.js').includes(buildPwaWorkerBlock(new URL('../', import.meta.url).pathname)));
  assert.match(read('sw.js'),/\[url\('privacy\.html'\), url\('privacy\.html'\)\]/);
});
test('PRIV-01 preserves engine and protected Drive configuration; analytics and Drive scope remain active as disclosed', () => {
  assert.equal(sha('js/engine.js'),'d6dcafdd14467c4731b1af35e2b233b3181858551a8dd8943ed47ff5d1c9834c');
  assert.equal(sha('js/drive-config.js'),'70c6c806f00fce626162215e3d5f8ed788aac8de5e4b12225574dacf1bb43684');
  assert.match(read('js/cloud-save.js'),/SCOPE='https:\/\/www\.googleapis\.com\/auth\/drive\.appdata'/);
  for(const f of ['index.html','start.html']) assert.match(read(f),/beacon\.src='https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js'/);
});
