import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createEngineContext} from '../scripts/engine-harness.mjs';
const ctx=createEngineContext(readFileSync(new URL('../js/engine.js',import.meta.url),'utf8'));
const run=s=>vm.runInContext(s,ctx);
test('new career has no preselected nation; country list covers all six regions',()=>{
 assert.equal(run('newDraft171(1).country'),'');
 const html=run("globalCountryOptions171('')");
 assert.equal((html.match(/<optgroup /g)||[]).length,6);
 assert.equal((html.match(/<option /g)||[]).length,79);
 assert.ok(!html.includes(" selected>"));
});
test('country selection preserves legacy Romania challenge and Canadian leagues',()=>{
 assert.equal(run("(()=>{const d=newDraft171(1);d.path='zero';normalizeDraft171(d);return d.country+'|'+d.division})()"),'România|4');
 assert.equal(run("(()=>{const d=newDraft171(1);d.country='Canada';normalizeDraft171(d);return leagues171(d).length})()"),1);
});
