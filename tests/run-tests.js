'use strict';
/* Unit tests: extract pure-logic script from index.html. No deps. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/<script id="app">([\s\S]*?)<\/script>/);
if (!m) { console.error('FAIL: app script not found'); process.exit(1); }
const sandbox = { module: { exports: {} }, console };
vm.createContext(sandbox);
vm.runInContext(m[1], sandbox);
const A = sandbox.module.exports;

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; console.log('  ok - ' + name); } else { fail++; console.log('  FAIL - ' + name); } }
function eq(a, b, name) { ok(JSON.stringify(a) === JSON.stringify(b), name + ' (got ' + JSON.stringify(a) + ')'); }

console.log('== content completeness ==');
ok(A.CARDS.length >= 64, 'at least 64 cards, got ' + A.CARDS.length);
const ids = new Set();
for (const c of A.CARDS) {
  ok(!ids.has(c.id), 'unique id ' + c.id); ids.add(c.id);
  ok(c.yue && c.tl && c.idn && c.en && c.icon, 'card ' + c.id + ' four languages + icon complete');
  ok(['both','employer','helper'].includes(c.dir), 'card ' + c.id + ' dir valid');
}
const cats = {};
for (const c of A.CARDS) cats[c.cat] = (cats[c.cat] || 0) + 1;
for (const cat of ['daily','food','cleaning','care','health','rest','polite','emergency'])
  ok((cats[cat] || 0) >= 8, 'category ' + cat + ' >=8 cards, got ' + (cats[cat] || 0));
ok(A.CARDS.filter(c => c.dir === 'helper' || c.dir === 'both').length >= 30, 'helper can say >=30 cards');
ok(A.CARDS.filter(c => c.dir === 'helper').length >= 18, 'helper-direction cards >=18');
for (const id of ['emg-999','emg-sick','emg-rest']) ok(ids.has(id), 'emergency quick card ' + id);
const banned = /糧單|考勤|監控|扣分|罰錢|payroll|attendance/i;
ok(!A.CARDS.some(c => banned.test(c.yue + c.en)), 'no payroll/attendance/monitoring wording');

console.log('== i18n completeness ==');
const langs = Object.keys(A.I18N);
eq(langs.sort(), ['en','zh-CN','zh-HK'], 'three UI languages');
const baseKeys = Object.keys(A.I18N['zh-HK']).sort();
for (const l of langs) {
  eq(Object.keys(A.I18N[l]).sort(), baseKeys, l + ' same keys as zh-HK');
  ok(Object.values(A.I18N[l]).every(v => typeof v === 'string' && v.trim()), l + ' no empty strings');
}
for (const c of A.CATS) for (const l of langs) ok(!!A.I18N[l]['cat_' + c.id], l + ' has cat_' + c.id);

console.log('== filtering / search ==');
eq(A.filterCards(A.CARDS, {}).length, A.CARDS.length, 'no filter returns all');
ok(A.filterCards(A.CARDS, {cat:'emergency'}).every(c => c.cat === 'emergency'), 'category filter');
ok(A.filterCards(A.CARDS, {dir:'helper'}).every(c => c.dir !== 'employer'), 'helper dir excludes employer-only');
ok(A.filterCards(A.CARDS, {dir:'employer'}).every(c => c.dir !== 'helper'), 'employer dir excludes helper-only');
ok(A.filterCards(A.CARDS, {query:'999'}).length >= 1, 'search 999');
ok(A.filterCards(A.CARDS, {query:'salamat'}).length >= 1, 'search Tagalog salamat');
ok(A.filterCards(A.CARDS, {query:'terima kasih'}).length >= 1, 'search Bahasa terima kasih');
eq(A.filterCards(A.CARDS, {query:'zzzzqqqq'}).length, 0, 'search no match');

console.log('== custom cards / export-import ==');
let n = 0; const makeId = () => 'custom-test-' + (++n);
ok(A.validateCustomCard({yue:'唔該', dir:'both'}) === '', 'valid custom card');
ok(A.validateCustomCard({yue:'', dir:'both'}) !== '', 'empty yue rejected');
ok(A.validateCustomCard({yue:'x', dir:'boss'}) !== '', 'bad dir rejected');
const sc = A.sanitizeCustom({icon:'🍵', yue:' 飲茶 ', tl:'Tsaa', idn:'Teh', en:'Tea', dir:'both', apiKey:'SECRET'}, makeId);
eq(sc.yue, '飲茶', 'sanitize trims');
ok(!('apiKey' in sc), 'sanitize drops unknown fields incl. keys');
const state = { customCards:[sc], favs:['emg-999'], settings:{showLang:'tl', bigFont:true, contrast:false, reduceMotion:true, rate:0.9} };
const exported = A.buildExport(state);
ok(!/SECRET|apiKey/i.test(exported), 'export contains no keys');
const imported = A.parseImport(exported, makeId);
eq(imported.customCards.length, 1, 'import roundtrip cards');
eq(imported.favs, ['emg-999'], 'import roundtrip favs');
let threw = false; try { A.parseImport('{"app":"other"}', makeId); } catch (e) { threw = true; }
ok(threw, 'import rejects foreign file');
threw = false; try { A.parseImport('not json', makeId); } catch (e) { threw = true; }
ok(threw, 'import rejects invalid json');

console.log('== version / update logic ==');
ok(A.compareVersion('1.0.1','1.0.0') > 0, 'newer version detected');
ok(A.compareVersion('1.0.0','1.0.0') === 0, 'same version');
ok(A.compareVersion('0.9.9','1.0.0') < 0, 'older version');
ok(A.shouldCheckUpdate(0, 1000), 'first update check');
ok(!A.shouldCheckUpdate(1000, 1000 + 3600e3), 'no recheck within a day');
ok(A.shouldCheckUpdate(1000, 1000 + 25*3600e3), 'recheck after a day');

console.log('== official links / no ads ==');
ok(A.OFFICIAL_LINKS.length >= 3, 'official links present');
ok(A.OFFICIAL_LINKS.every(l => /^https?:\/\/(www\.)?(fdh\.labour|labour|immd)\.gov\.hk\//.test(l.url)), 'official links are gov.hk https');
ok(!/adsbygoogle|googlesyndication|doubleclick/i.test(html), 'no ad network code');
ok(!/https?:\/\/(?!www\.fdh\.labour|www\.labour|www\.immd|github\.com|matthewksc1219\.github\.io)/.test(html.replace(/<!--[\s\S]*?-->/g,'')), 'no third-party requests in page');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
