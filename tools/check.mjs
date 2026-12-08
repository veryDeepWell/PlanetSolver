import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const mockElement = { innerHTML:'', textContent:'', classList:{add(){},remove(){}}, addEventListener(){}, setAttribute(){}, removeAttribute(){}, style:{} };
const sandbox = vm.createContext({
  console, URL, URLSearchParams, Date, Set, JSON, Blob, setTimeout, clearTimeout,
  document: { querySelector:()=>({...mockElement}), querySelectorAll:()=>[], addEventListener(){} },
  window: { addEventListener(){} },
  localStorage: { getItem:()=>null },
  location: {hash:''}
});
vm.runInContext(fs.readFileSync(path.join(root,'data.js'),'utf8'), sandbox);
// Render functions are exercised independently; the live browser checks cover DOM events.
vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8').replace('hydrateIcons();render();',''), sandbox);
const run = code => vm.runInContext(code, sandbox);
const entries = run('ENTRIES');
assert.equal(new Set(entries.map(e=>e.id)).size, entries.length, 'Duplicate entry IDs');
for (const e of entries) {
  assert.ok(run(`!!SOURCES[${JSON.stringify(e.source)}]`), `Missing source: ${e.id}`);
  assert.ok(fs.existsSync(path.join(root,run(`imagePath(${JSON.stringify(e.id)},${JSON.stringify(e.category)})`))), `Missing image: ${e.id}`);
}
const valid = {name:'Mint Moon',code:'TEST1234',server:'Europe',shop:'Iron Ore',created:Date.now()};
assert.ok(run(`validPlanet(${JSON.stringify(valid)})`));
for (const patch of [{code:'<script>'},{server:'Unknown'},{name:' '},{shop:'x'.repeat(1001)},{created:-1},{created:Date.now()+86400000},{code:1234}]) {
  assert.ok(!run(`validPlanet(${JSON.stringify({...valid,...patch})})`), `Accepted invalid planet: ${JSON.stringify(patch).slice(0,100)}`);
}
assert.equal(run(`esc('<img src=x onerror="alert(1)">')`),'&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
for (const code of ['home()','voyage()','luca()','guides()','sources()','planetPage(new URLSearchParams())',...run('SECTIONS').filter(s=>s.id!=='luca').map(s=>`catalog('${s.id}')`)]) {
  const html = run(code);
  assert.ok(html.includes('<h1>'), `Missing page title: ${code}`);
  for (const match of html.matchAll(/src="(assets\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root,match[1])), `Missing asset ${match[1]}`);
}
const untrusted = {...valid,name:'<b>planet</b>',shop:'<img src=x onerror=alert(1)>'};
const rendered = run(`planetCard(${JSON.stringify(untrusted)},0)`);
assert.ok(!rendered.includes('<b>planet</b>') && !rendered.includes('<img src=x'), 'Untrusted card HTML was not escaped');
assert.ok(run(`planetPage(new URLSearchParams('card=invalid'))`).includes('некорректную карточку'));
console.log(`Checked ${entries.length} entries, images, page rendering, import validation and HTML escaping.`);
