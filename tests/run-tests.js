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
ok(A.CARDS.length >= 96, 'at least 96 cards, got ' + A.CARDS.length);
eq(A.APP_VERSION, '1.1.0', 'version 1.1.0');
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
for (const cat of ['clinic','pickup','festival','repair']) {
  ok((cats[cat] || 0) >= 6, 'scene pack ' + cat + ' >=6 cards, got ' + (cats[cat] || 0));
  const sc = A.CARDS.filter(c => c.cat === cat);
  ok(sc.filter(c => c.dir === 'helper').length * 3 >= sc.length, 'scene ' + cat + ' helper >=1/3');
  ok(sc.some(c => c.dir === 'employer') && sc.some(c => c.dir === 'both'), 'scene ' + cat + ' direction balance');
}
ok(A.CATS.length === 14, '14 category chips (all+8+4 scenes+custom), got ' + A.CATS.length);
const dirCount = d => A.CARDS.filter(c => c.dir === d).length;
ok(dirCount('helper') >= 30, 'helper-direction total >=30, got ' + dirCount('helper'));
ok(dirCount('helper') + dirCount('both') > dirCount('employer'), 'helper+both outweigh employer-only');
ok(A.CARDS.filter(c => c.verify).length >= 1, 'uncertain translations marked verify');
ok(A.CARDS.every(c => !c.verify || c.verify === true), 'verify flag boolean');
ok(A.CARDS.filter(c => c.dir === 'helper' || c.dir === 'both').length >= 30, 'helper can say >=30 cards');
ok(A.CARDS.filter(c => c.dir === 'helper').length >= 18, 'helper-direction cards >=18');
for (const id of ['emg-999','emg-sick','emg-rest']) ok(ids.has(id), 'emergency quick card ' + id);
const banned = /糧單|考勤|監控|扣分|罰錢|payroll|attendance/i;
ok(!A.CARDS.some(c => banned.test(c.yue + c.en)), 'no payroll/attendance/monitoring wording');

console.log('== quick replies ==');
ok(A.QUICK.length >= 8, 'at least 8 quick replies, got ' + A.QUICK.length);
const qids = new Set();
for (const q of A.QUICK) {
  ok(!qids.has(q.id) && !ids.has(q.id), 'quick unique id ' + q.id); qids.add(q.id);
  ok(q.yue && q.tl && q.idn && q.en && q.icon, 'quick ' + q.id + ' four languages + icon complete');
}
for (const id of ['q-yes','q-no','q-understand','q-notunderstand','q-wait','q-repeat','q-write','q-slowly','q-thanks','q-sorry'])
  ok(qids.has(id), 'quick reply present ' + id);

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

console.log('== sentence strip / combos / reports ==');
eq(A.stripAdd(['a'], 'b'), ['a','b'], 'stripAdd appends in order');
eq(A.stripAdd([], ''), [], 'stripAdd ignores empty id');
const full = Array.from({length: A.STRIP_MAX}, (_, i) => 'c' + i);
eq(A.stripAdd(full, 'x').length, A.STRIP_MAX, 'stripAdd caps at STRIP_MAX');
eq(A.stripRemove(['a','b','c'], 1), ['a','c'], 'stripRemove middle keeps order');
eq(A.stripRemove(['a'], 5), ['a'], 'stripRemove out of range no-op');
const combo = A.sanitizeCombo({name:' 朝早 ', cardIds:['d08','f08', 42, ''], apiKey:'SECRET'}, () => 'combo-test-1');
eq(combo.cardIds, ['d08','f08'], 'combo keeps valid card ids only');
ok(!('apiKey' in combo), 'combo drops unknown fields');
const report = A.sanitizeReport({cardId:'fe01', cardYue:'新年快樂', suggestion:' 更好講法 ', token:'SECRET'}, () => 'report-test-1');
eq(report.suggestion, '更好講法', 'report trims suggestion');
ok(!('token' in report), 'report drops unknown fields');
const reportsJson = A.buildReportsExport([report]);
ok(!/SECRET/.test(reportsJson) && JSON.parse(reportsJson).reports.length === 1, 'reports export clean');
const state2 = { customCards:[], favs:[], combos:[combo], reports:[report],
  settings:{showLang:'both', bigFont:false, contrast:false, reduceMotion:false, rate:1} };
const imported2 = A.parseImport(A.buildExport(state2), makeId);
eq(imported2.combos.length, 1, 'export/import roundtrip combos');
eq(imported2.reports.length, 1, 'export/import roundtrip reports');
const legacy = A.parseImport(JSON.stringify({app:'homehelper-talk-cards-hk', customCards:[], favs:[]}), makeId);
eq(legacy.combos, [], 'legacy backup without combos imports');
eq(legacy.reports, [], 'legacy backup without reports imports');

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
for (const marker of ['faceWrap','rotate(180deg)','data-speak-slow','0.6','quickScroll','stripBar','reportCardSel','clm.html'])
  ok(html.includes(marker), 'page contains feature marker ' + marker);
ok(!/https?:\/\/(?!www\.fdh\.labour|www\.labour|www\.immd|github\.com|matthewksc1219\.github\.io)/.test(html.replace(/<!--[\s\S]*?-->/g,'')), 'no third-party requests in page');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
