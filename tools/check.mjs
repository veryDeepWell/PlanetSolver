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
for(const file of ['content.js','catalog-data.js','catalog-extra.js','catalog.js','cooking-data.js','cooking.js','farming-data.js','farming.js','farming-ui.js','catalog-ui.js','cooking-ui.js','locale-data.js','locale-ui.js','locale-guides.js','locale-core.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'), sandbox);
// Render functions are exercised independently; the live browser checks cover DOM events.
vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8').replace('hydrateIcons();render();',''), sandbox);
const run = code => vm.runInContext(code, sandbox);
const entries = run('ENTRIES');
assert.equal(new Set(entries.map(e=>e.id)).size, entries.length, 'Duplicate entry IDs');
assert.ok(entries.length>=2700,'Catalogue snapshot was not integrated');
const count=category=>entries.filter(e=>e.category===category).length;
assert.equal(count('flowers'),93);
assert.ok(count('clothing')>=806 && count('furniture')>=1042 && count('creatures')>=317);
assert.equal(count('recipes'),166,'Distinct recipes with identical names must remain separate');
assert.ok(entries.some(e=>e.id==='outfit-polystar-nightgown')&&entries.some(e=>e.id==='polystar-nightgown'),'Outfit sets must not overwrite individual clothes');
assert.ok(count('currencies')>=20 && count('tools')>=9 && count('plants')>=200);
assert.equal(run("itemById('blissful-floral-and-fruit-tea').id"),'blissful-floral-fruit-tea','Existing saved links must survive catalogue updates');
assert.equal(run("itemById('harvestsong-bamboo-bed').needs.reduce((n,x)=>n+x.count,0)"),20);
assert.ok(run("itemById('harvestsong-bamboo-bed').where").includes('Юньго'));
assert.ok(run("itemById('blissful-floral-fruit-tea').facts").some(([label,value])=>label==='Восстановление Strength' && Number(value)===30));
assert.deepEqual(Array.from(run("itemById('pea-pebble-crab').season")),['Весна','Лето']);
assert.ok(run("catalogEntries('flowers',{search:'mauve lily'})").some(e=>e.en==='Mauve Lily'));
assert.equal(run("catalogEntries('flowers',{group:'Лилия'}).length"),6);
assert.ok(!run("catalogEntries('creatures',{season:'Зима',search:'Pea Pebble Crab'})").length);
assert.equal(run("catalogEntries('creatures',{season:'Лето',search:'Pea Pebble Crab'}).length"),1);
assert.ok(run("catalogEntries('materials',{search:'ЖЕЛЕЗНАЯ руда'})").length);
assert.equal(run("catalogPage(catalogEntries('furniture'),2).entries.length"),36);
assert.equal(run("catalogPage(catalogEntries('flowers'),999).page"),3);
assert.equal(run("catalogPage([],0).page"),1);
assert.equal(run("catalogPage(catalogEntries('flowers'),1.8).page"),1);
for(const direction of ['price-asc','price-desc']){
 const sorted=run(`catalogEntries('clothing',{sort:'${direction}'})`);
 const priced=sorted.filter(e=>e.price!==null&&e.price!==undefined&&e.price!=='');
 assert.ok(priced.every((e,i)=>!i||(direction==='price-asc'?e.price>=priced[i-1].price:e.price<=priced[i-1].price)));
 assert.equal(sorted.at(-1).price??null,null,'Unknown prices should remain last');
}
for (const e of entries) {
  assert.match(e.id,/^[a-z0-9][a-z0-9-]*$/,'Unsafe item route');
  assert.ok(run(`!!SOURCES[${JSON.stringify(e.source)}]`), `Missing source: ${e.id}`);
  assert.ok(fs.existsSync(path.join(root,run(`imagePath(${JSON.stringify(e.id)},${JSON.stringify(e.category)})`))), `Missing image: ${e.id}`);
}
const testBed=run("detailHtml(itemById('harvestsong-bamboo-bed'))");
assert.ok(testBed.includes('#item/bamboo-log') && testBed.includes('#item/broken-wood'),'Crafting materials must link to their acquisition records');
assert.ok(run("detailHtml(itemById('mauve-lily'))").includes('Известные родители'));
assert.ok(run("detailHtml(itemById('iron-ore'))").includes('Используется в изготовлении'));
assert.ok(run("detailHtml(itemById('blissful-floral-fruit-tea'))").includes('href="#item/white-lily"'));
// Farming: complete families, explicit unknowns, whole-plant economics and true recipe eligibility.
assert.equal(run('FARMING_CROPS.length'),17);
assert.ok(run('FARMING_CROPS.every(c=>c.entry&&c.variants.length===5&&c.crowns.length===4&&[...c.variants,...c.crowns].every(v=>v.entry))'));
assert.equal(run("FARMING_BY_ID.get('passion-fruit').firstDays"),null,'Unknown timing must not be inferred from stages');
assert.equal(run("farmingProfit(FARMING_BY_ID.get('garlic'))"),null,'Unknown seed costs must not be free');
assert.equal(run("farmingProfit(FARMING_BY_ID.get('passion-fruit'),{seed:0})"),null);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('carrot')).net"),70);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('carrot')).days"),4);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('carrot'),{yieldEach:3}).net"),214);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('wheat'),{plots:35}).net"),350);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('carrot'),{plots:2,yieldEach:2,seed:2,price:30,first:2,regrow:2,extra:10}).net"),346);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('carrot'),{regrow:2}).days"),6);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('wheat'),{plots:91})"),null);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('wheat'),{yieldEach:4})"),null);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('wheat'),{seed:-1})"),null);
assert.equal(run("farmingProfit(FARMING_BY_ID.get('wheat'),{first:0})"),null);
assert.equal(run("recipePlantFilter(new URLSearchParams('ingredient=not-an-item')).ingredients.length"),0);
assert.ok(run("recipePlantFilterControl(new URLSearchParams('ingredient=iron-ore'))").includes('value="ingredient:iron-ore" selected'), 'Invalid ingredient must not silently clear the filter');
assert.equal(run("COOKING_RECIPES.filter(r=>recipeAcceptsPlant(r,recipePlantFilter(new URLSearchParams('crop=not-a-crop')))).length"),0);
for(const crop of run('FARMING_CROPS')){
 const matches=run(`COOKING_RECIPES.filter(r=>recipeAcceptsPlant(r,recipePlantFilter(new URLSearchParams('crop=${crop.id}'))))`);
 assert.ok(matches.length,`No recipe links for ${crop.id}`);
 for(const variant of [...crop.variants,...crop.crowns]){
  const expected=run(`COOKING_RECIPES.filter(r=>r.slots.some(s=>cookingIngredientMatches(COOKING_INGREDIENT_BY_ID.get('${variant.entry.id}'),s))).map(r=>r.id)`);
  const actual=run(`COOKING_RECIPES.filter(r=>recipeAcceptsPlant(r,recipePlantFilter(new URLSearchParams('ingredient=${variant.entry.id}')))).map(r=>r.id)`);
  assert.deepEqual(actual,expected,`Ingredient filter ${variant.en}`);
  assert.ok(actual.every(id=>matches.some(r=>r.id===id)),`Crop filter lost variant ${variant.en}`);
 }
}
assert.equal(run("farmCropRows('', '', 'unknown').length"),1);
assert.equal(run("farmCropRows('carrot').length"),1);
assert.ok(run("farmingPage(new URLSearchParams('crop=carrot'))").includes('#recipes?crop=carrot'));
assert.ok(run("detailHtml(itemById('strange-carrot'))").includes('#recipes?ingredient=strange-carrot'));
assert.ok(run("detailHtml(itemById('carrot'))").includes('#farming?crop=carrot'));
// The same page is authored in English without depending on DOM translation guesses.
run("document.documentElement={lang:'en'}");
assert.ok(!/[А-Яа-яЁё]/.test(run("makeEnglishTranslator(EN_CATALOG_TERMS,EN_UI)(farmingPage(new URLSearchParams('crop=carrot')))")), 'Untranslated farming editorial text');
run("document.documentElement={lang:'ru'}");
// Cooking: real ingredient membership, overlapping requirements, quantities and version scope.
assert.equal(run('COOKING_INGREDIENTS.length'),463);
assert.equal(run('new Set(COOKING_INGREDIENTS.map(i=>i.id)).size'),463);
assert.equal(run('COOKING_RECIPES.filter(r=>r.eligibilitySource).length'),154);
assert.ok(run('COOKING_POOLS.every((pool,i)=>pool.size===COOKING_DATA.pools[i].length)'),'Unresolved ingredient in exact eligibility pool');
assert.ok(run('COOKING_RECIPES.filter(r=>r.eligibilitySource).every(r=>r.slots.every(s=>cookingCandidates(s).length))'));
assert.equal(run("cookingIngredientMatches(COOKING_INGREDIENTS.find(i=>i.en==='Apple'),COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea').slots[0])"),true);
assert.equal(run("allocateCooking(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:1}).complete"),false,'One apple cannot fill two slots');
assert.equal(run("allocateCooking(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:2}).complete"),true);
assert.equal(run("cookingMaxPortions(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:7})"),3);
assert.equal(run("cookingRecipeState(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:3},{mode:'experiment',appliance:'pot'}).ready"),false,'Extra products cannot be silently ignored in experiment mode');
assert.equal(run("cookingRecipeState(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:3},{mode:'pantry',appliance:'pot'}).ready"),true);
assert.equal(run("cookingRecipeState(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:2},{mode:'experiment',appliance:'blender'}).ready"),false);
assert.equal(run("cookingRecipeState(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:2},{learnedOnly:true,learned:new Set()}).ready"),false);
assert.equal(run("cookingRecipeState(COOKING_RECIPE_BY_ID.get('aromatic-fruit-tea'),{apple:2},{learnedOnly:true,learned:new Set(['aromatic-fruit-tea'])}).ready"),true);
run("var overlapRecipe={slots:[{anyOf:['fruit'],minRank:1,count:1},{anyOf:['apple'],minRank:1,count:1}]};");
assert.equal(run('allocateCooking(overlapRecipe,{apple:1,mango:1}).complete'),true,'Allocator must move an apple from the broad slot into the Apple slot');
assert.equal(run('cookingMaxPortions(overlapRecipe,{apple:10,mango:8})'),9);
assert.equal(run('allocateCooking(overlapRecipe,{apple:1,mango:1},2).missing'),2);
assert.equal(run("COOKING_INGREDIENTS.find(i=>i.en==='Strange Potato').color"),'red');
assert.equal(run("COOKING_INGREDIENTS.find(i=>i.en==='Potato').color"),'yellow');
assert.equal(run("COOKING_INGREDIENTS.find(i=>i.en==='Dreamcrown Blueberry').color"),'red');
assert.equal(run("COOKING_INGREDIENTS.find(i=>i.en==='Plum').color"),null,'No colour should be guessed from appearance');
run("var rareFishSlot=COOKING_RECIPE_BY_ID.get('fruit-infused-fish-stew').slots.find(s=>s.exactRank===3);");
assert.equal(run("cookingIngredientMatches(COOKING_INGREDIENTS.find(i=>i.en==='Calico Koi'),rareFishSlot)"),true);
assert.equal(run("cookingIngredientMatches(COOKING_INGREDIENTS.find(i=>i.tags.includes('fish')&&i.rank===4),rareFishSlot)"),false,'Gold is not an automatic substitute for a purple requirement');
assert.equal(run("cookingIngredientMatches(COOKING_INGREDIENTS.find(i=>i.tags.includes('saltwater-fish')),COOKING_RECIPE_BY_ID.get('steamed-seafood').slots[0])"),false,'Saltwater fish are not shore seafood');
assert.equal(run("cookingRecipeState(COOKING_RECIPE_BY_ID.get('mysterious-dish'),{apple:2}).supported"),false);
assert.equal(run('Object.keys(cleanCookingStock({apple:0.5,mango:NaN,bad:2,plum:"2"})).length'),0);
assert.equal(run('cleanCookingStock({apple:5000}).apple'),999);
for(const r of run('COOKING_RECIPES')){
 assert.ok(run(`recipeCookingDetails(COOKING_RECIPE_BY_ID.get(${JSON.stringify(r.id)}))`).includes('Подходящие ингредиенты'));
 for(const s of r.slots)assert.ok(Number.isInteger(s.count)&&s.count>0);
}
for(const page of ['ingredientsPage()','recipeLibraryPage()','kitchenPage()'])assert.ok(run(page).includes('<h1>'));
assert.ok(run("detailHtml({...itemById('iron-ore'),name:'<script>bad</script>',facts:[['<img>','<b>bad</b>']],needs:[{name:'<img src=x>',count:1}]})").includes('&lt;script&gt;bad&lt;/script&gt;'));
const valid = {name:'Mint Moon',code:'TEST1234',server:'Europe',shop:'Iron Ore',created:Date.now()};
assert.ok(run(`validPlanet(${JSON.stringify(valid)})`));
for (const patch of [{code:'<script>'},{server:'Unknown'},{name:' '},{shop:'x'.repeat(1001)},{created:-1},{created:Date.now()+86400000},{code:1234}]) {
  assert.ok(!run(`validPlanet(${JSON.stringify({...valid,...patch})})`), `Accepted invalid planet: ${JSON.stringify(patch).slice(0,100)}`);
}
assert.equal(run(`esc('<img src=x onerror="alert(1)">')`),'&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
for (const code of ['home()','voyage()','luca()','guides()','tipsPage()','sources()','planetPage(new URLSearchParams())',...run('SECTIONS').filter(s=>s.id!=='luca').map(s=>`catalog('${s.id}')`)]) {
  const html = run(code);
  assert.ok(html.includes('<h1>'), `Missing page title: ${code}`);
  for (const match of html.matchAll(/src="(assets\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root,match[1])), `Missing asset ${match[1]}`);
}
const untrusted = {...valid,name:'<b>planet</b>',shop:'<img src=x onerror=alert(1)>'};
const rendered = run(`planetCard(${JSON.stringify(untrusted)},0)`);
assert.ok(!rendered.includes('<b>planet</b>') && !rendered.includes('<img src=x'), 'Untrusted card HTML was not escaped');
assert.ok(run(`planetPage(new URLSearchParams('card=invalid'))`).includes('некорректную карточку'));
const articles=run('GUIDES');
const topics=run('GUIDE_TOPICS');
assert.equal(new Set(articles.map(g=>g.id)).size,articles.length,'Duplicate article IDs');
for(const g of articles){
  assert.ok(g.sections.length>=3,`Incomplete article ${g.id}`);
  assert.ok(g.sources.length,`Missing article sources ${g.id}`);
  for(const key of g.sources)assert.ok(run(`!!SOURCES[${JSON.stringify(key)}]`),`Unknown source ${key}`);
  for(const id of g.related)assert.ok(articles.some(a=>a.id===id),`Broken related article ${g.id} -> ${id}`);
  for(const id of g.links)assert.ok(['guides','voyage','planets','farming',...run('SECTIONS.map(s=>s.id)')].includes(id),`Broken catalog link ${g.id}`);
  const html=run(`guides(${JSON.stringify(g.id)})`);
  assert.ok(html.includes(`<h1>${g.title.replace(/&/g,'&amp;')}</h1>`),`Article detail did not render ${g.id}`);
  assert.ok(html.includes('Источники и проверка'),`No source section ${g.id}`);
  for(let i=0;i<g.sections.length;i++)assert.ok(html.includes(`id="article-section-${i}"`),`Broken contents anchor ${g.id}`);
}
for(const topic of topics){const found=run(`getGuideResults('',${JSON.stringify(topic)})`);assert.ok(found.length);assert.ok(found.every(g=>g.label===topic));}
assert.ok(run(`getGuideResults('красная леска')`).some(g=>g.id==='fishing-basics'));
assert.ok(run(`getGuideResults('Dishes at Mastery')`).some(g=>g.id==='cooking-mastery'));
assert.ok(run(`getGuideResults('PTPL1204GA')`).some(g=>g.id==='redemption-codes'));
assert.equal(run(`getGuideResults('zz-no-such-topic')`).length,0);
assert.ok(run(`guides('unknown-id')`).includes('Статья не найдена'));
assert.ok(run(`renderCodeTable(Date.parse('2027-01-03T02:00:00Z'))`).includes('Срок истёк'));
for(const tip of run('QUICK_TIPS'))assert.ok(articles.some(g=>g.id===tip.article),`Broken tip link ${tip.id}`);
assert.ok(run(`getTipResults('FastGro')`).length);
console.log(`Checked ${entries.length} entries, ${articles.length} articles, ${run('QUICK_TIPS.length')} tips, 463 cooking ingredients, 154 exact recipe mappings, allocation, portions, filters, contents anchors, code expiry and import validation.`);

// Localisation must not change recipe IDs, accepted pools or stored form values.
const english=run('makeEnglishTranslator(EN_CATALOG_TERMS,EN_UI)');
assert.equal(english('Пресноводная рыба'),'Freshwater Fish');
assert.equal(english('Количество: Яблоко'),'Quantity: Apple');
assert.equal(english('Рецептов: 25 · изучено 3'),'Recipes: 25 · learned: 3');
assert.equal(english('Premium Fish'),'Premium Fish');
assert.equal(english('Найдено: 463'),'Found: 463');
assert.equal(english('Скрещивание цветов этого вида; комбинации родителей указаны в карточке.'),'Breed this flower species; known parent pairs are listed in the card.');
for(const entry of entries)for(const text of [entry.where,entry.extra,...(entry.facts||[]).flat().filter(x=>typeof x==='string')])assert.ok(!/[А-Яа-яЁё]/.test(english(text)), 'Untranslated catalogue field: '+text);
assert.equal(run('Object.keys(EN_GUIDES).length'),articles.length);
assert.equal(run('EN_TIPS.length'),run('QUICK_TIPS.length'));
for(const article of articles){const en=run('EN_GUIDES['+JSON.stringify(article.id)+']');assert.ok(en?.sections.length>=3);assert.ok(!/[А-Яа-яЁё]/.test(JSON.stringify(en)));}
assert.equal(run('EN_GUIDES["redemption-codes"].sections[1].widget'),'codes');
new vm.Script(fs.readFileSync(path.join(root,'locale.js'),'utf8'),{filename:'locale.js'});
console.log('Checked English catalogue coverage, 37 guide editions, 24 tips, control labels, recipe identifiers, 17 farming families, profit scenarios and ingredient deep links.');
