// Akasha — import Markdown (invers al exportului), șabloane (jurnal, lectură, proiect) și „Notița zilei".
// Rulare: node tests/markdown-sablon.test.mjs   (Playwright din /opt/node-tools; rețea blocată)
import {createRequire} from 'module';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
const require = createRequire(process.env.PW_ROOT || '/opt/node-tools/package.json');
const {chromium} = require('playwright');
const FILE = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? ' :: ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox']});
const issues = [];
async function open() {
  const ctx = await b.newContext({viewport: {width: 1100, height: 850}, acceptDownloads: true, locale: 'ro-RO', timezoneId: 'Europe/Bucharest'});
  await ctx.route(/^https?:/, (r) => { issues.push('REȚEA ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => issues.push('pageerror ' + e.message)); p.on('dialog', (d) => { issues.push('dialog ' + d.message()); d.dismiss(); });
  p.on('securitypolicyviolation', () => issues.push('csp'));
  await p.goto(FILE); await p.waitForTimeout(3600);
  await p.selectOption('#langSel', 'ro'); await p.waitForTimeout(200);
  return {ctx, p};
}
const recs = (p) => p.evaluate(() => window.__akasha.getState().records.map((r) => ({title: r.title, cat: r.cat, res: r.res, tags: r.tags, body: r.body, created: r.created})));
const menu = async (p, act) => { await p.click('#menuBtn'); await p.waitForTimeout(450); await p.click('#menu [data-act="' + act + '"]'); };
async function importMd(p, name, text) {
  await p.click('#menuBtn'); await p.waitForTimeout(450);
  const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('#menu [data-act="importMd"]')]);
  await fc.setFiles({name, mimeType: 'text/markdown', buffer: Buffer.from(text, 'utf8')}); await p.waitForTimeout(400);
}

{ // 1. dus-întors: export Markdown → golire → import Markdown
  const {ctx, p} = await open();
  await p.evaluate(() => { const A = window.__akasha; A.setState({version: 1, meta: {}, records: []});
    A.addRecord({title: 'Alfa', cat: 'viziune', res: 3, tags: ['x', 'y'], body: '# Titlu mare\n\nText **gros**\n\n## Sub\n- a\n- b', created: '2026-05-01T10:00:00Z'});
    A.addRecord({title: 'Beta', cat: 'intrebare', res: 0, tags: [], body: 'Doar text.\n\n```\ncod\n```', created: '2026-06-02T10:00:00Z'}); });
  const before = (await recs(p)).sort((a, c) => a.title.localeCompare(c.title));
  await p.click('#menuBtn'); await p.waitForTimeout(450);
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#menu [data-act="exportMd"]')]);
  const md = fs.readFileSync(await dl.path(), 'utf8');
  t('exportul Markdown conține cele două secțiuni', /## Alfa/.test(md) && /## Beta/.test(md));
  await p.evaluate(() => window.__akasha.setState({version: 1, meta: {}, records: []}));
  await importMd(p, 'akasha-records.md', md);
  const after = (await recs(p)).sort((a, c) => a.title.localeCompare(c.title));
  t('import: 2 înregistrări', after.length === 2, after.length);
  t('import: titlu/categorie/rezonanță/etichete păstrate', JSON.stringify(after.map((r) => [r.title, r.cat, r.res, r.tags])) === JSON.stringify(before.map((r) => [r.title, r.cat, r.res, r.tags])), after);
  t('import: corpul identic (inclusiv titluri și cod)', after.every((r, i) => r.body === before[i].body), after.map((r) => r.body));
  t('import: data creării din meta', after[0].created.startsWith('2026-05-01'), after[0].created);
  await importMd(p, 'akasha-records.md', md);
  t('reimport: duplicatele sunt sărite', (await recs(p)).length === 2);
  t('toast cu duplicate', /deja existente/.test(await p.textContent('#toasts')));
  await ctx.close();
}
{ // 2. Markdown generic + cazuri limită + conținut ostil
  const {ctx, p} = await open();
  await p.evaluate(() => window.__akasha.setState({version: 1, meta: {}, records: []}));
  await importMd(p, 'idei.md', '﻿# Idei de vară\r\n\r\n## Secțiune\r\nText <script>window.__pwn=1</script> <img src=x onerror="window.__pwn=1">\r\n');
  let r = await recs(p);
  t('generic: o singură înregistrare, titlul din „# …"', r.length === 1 && r[0].title === 'Idei de vară', r);
  t('generic: „## Secțiune" rămâne în corp (nu se sparge)', /## Secțiune/.test(r[0].body));
  await p.click('.card, .rec, [data-id], article'); await p.waitForTimeout(300);
  t('conținut ostil nu se execută', !(await p.evaluate(() => window.__pwn)));
  await p.keyboard.press('Escape');
  await importMd(p, 'fara-titlu.md', 'doar text, fără titlu');
  r = await recs(p); t('fără titlu: se folosește numele fișierului', r.some((x) => x.title === 'fara-titlu'), r.map((x) => x.title));
  const n = r.length; await importMd(p, 'gol.md', '   \n\n'); t('fișier gol: nimic adăugat + avertisment', (await recs(p)).length === n && /Niciun registru/.test(await p.textContent('#toasts')));
  const pm = await p.evaluate(() => window.__akasha.parseMarkdownRecords('# Akasha\n\n## T1\n\n_Gând · ★ 2 · #a #b · 2026-01-02_\n\ncorp\n\n---\n\n## T2\n\n_Necunoscut_\n\n###### adânc\n\n---\n', 'x.md'));
  t('parser: două secțiuni, ★ și etichete', pm.length === 2 && pm[0].res === 2 && pm[0].tags.join() === 'a,b' && pm[0].cat === 'gand' && pm[0].created === '2026-01-02', pm);
  t('parser: categorie necunoscută → gand; titlu demotat înapoi', pm[1].cat === 'gand' && /^### adânc$/m.test(pm[1].body), pm[1]);
  await ctx.close();
}
{ // 3. șabloane
  const {ctx, p} = await open();
  await p.evaluate(() => window.__akasha.setState({version: 1, meta: {}, records: []}));
  await p.keyboard.press('n'); await p.waitForTimeout(400);
  t('selector de șabloane în înregistrarea nouă', await p.locator('#ed-tpl').count() === 1);
  t('3 șabloane + gol', await p.locator('#ed-tpl option').count() === 4);
  await p.selectOption('#ed-tpl', 'journal'); await p.waitForTimeout(100);
  const body = await p.inputValue('#panel textarea');
  t('jurnal: corp cu secțiuni', /## Ce s-a întâmplat/.test(body) && /## Mâine/.test(body), body);
  t('jurnal: titlul = data de azi', /^\d{4}-\d{2}-\d{2}$/.test(await p.inputValue('#panel input[type=text]')));
  t('jurnal: etichetă „jurnal"', /jurnal/.test(await p.inputValue('#panel .field:has(label:text("Etichete")) input')));
  await p.selectOption('#ed-tpl', 'reading'); await p.waitForTimeout(100);
  t('schimbarea șablonului neatins înlocuiește corpul', /## Citate/.test(await p.inputValue('#panel textarea')));
  await p.fill('#panel textarea', 'textul meu'); await p.selectOption('#ed-tpl', 'project'); await p.waitForTimeout(150);
  t('corp scris de utilizator nu e suprascris', await p.inputValue('#panel textarea') === 'textul meu');
  t('avertisment afișat', /nu e gol/.test(await p.textContent('#toasts')));
  await p.fill('#panel input[type=text]', 'Test'); await p.click('#panel .btn.gold'); await p.waitForTimeout(300);
  t('salvare: înregistrarea există', (await recs(p)).length === 1);
  await p.selectOption('#langSel', 'de'); await p.waitForTimeout(200); await p.keyboard.press('n'); await p.waitForTimeout(300);
  await p.selectOption('#ed-tpl', 'project'); await p.waitForTimeout(100);
  t('șablon în germană', /## Ziel/.test(await p.inputValue('#panel textarea')));
  await ctx.close();
}
{ // 4. Notița zilei
  const {ctx, p} = await open();
  await p.evaluate(() => window.__akasha.setState({version: 1, meta: {}, records: []}));
  const day = await p.evaluate(() => { const d = new Date(), z = (n) => (n < 10 ? '0' : '') + n; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); });
  await menu(p, 'daily'); await p.waitForTimeout(400);
  t('editor precompletat cu data de azi', await p.inputValue('#panel input[type=text]') === day);
  t('corp-șablon "Azi"', /## Azi/.test(await p.inputValue('#panel textarea')));
  t('nu apare selectorul de șabloane', await p.locator('#ed-tpl').count() === 0);
  await p.click('#panel .btn.gold'); await p.waitForTimeout(300);
  let r = await recs(p); t('salvată cu eticheta notita-zilei', r.length === 1 && r[0].title === day && r[0].tags.includes('notita-zilei'), r);
  await menu(p, 'daily'); await p.waitForTimeout(400);
  t('a doua oară deschide nota existentă (fără duplicat)', (await recs(p)).length === 1 && await p.locator('#panel .rendered').count() === 1);
  await ctx.close();
}
t('fără erori de pagină, CSP sau rețea', issues.length === 0, issues);
await b.close();
console.log(`\n${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
