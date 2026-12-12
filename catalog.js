/* Integrate data snapshots without replacing established item links or saves. */
const CATALOG_SOURCES={
 catalogFlowers:['Gameta · каталог цветов','https://gameta.gg/petit-planet/flowers/','Игровые имена и характеристики; русская и английская версии'],
 catalogClothing:['Gameta · каталог гардероба','https://gameta.gg/petit-planet/clothes/','Игровые характеристики и источники покупки'],
 catalogFurniture:['Gameta · каталог мебели','https://gameta.gg/petit-planet/furniture/','Характеристики, получение и состав изготовления'],
 catalogCreatures:['Gameta · рыбы и другие существа','https://gameta.gg/petit-planet/fish/','Отдельные страницы рыб, насекомых и береговых существ'],
 catalogPlants:['Gameta · культуры и варианты урожая','https://gameta.gg/petit-planet/crops/','Посадки, семена, особые формы и цены'],
 catalogRecipes:['Gameta · рецепты блюд','https://gameta.gg/petit-planet/recipes/','Ингредиенты, приборы, эффекты и характеристики'],
 catalogMaterials:['Gameta · материалы','https://gameta.gg/petit-planet/materials/','Добыча и использование в изготовлении'],
 catalogOutfits:['Gameta · наборы одежды','https://gameta.gg/petit-planet/outfits/','Состав наборов и предложения; доступность зависит от события'],
 catalogNeighbors:['Gameta · соседи','https://gameta.gg/petit-planet/neighbors/','Подарки, происхождение и дни рождения'],
 catalogOther:['My Petit Planet · материалы и инструменты','https://mypetitplanet.com/items/','Часть записей основана на дорелизной информации'],
 catalogCurrencies:['Gameta · валюты','https://gameta.gg/petit-planet/guides/petit-planet-currencies/','Источники и назначение валют']
};
Object.assign(SOURCES,CATALOG_SOURCES);

const ITEM_ALIASES={};
const priorByName=new Map(ENTRIES.map(e=>[e.en.toLowerCase(),e]));
for(const imported of CATALOG_SNAPSHOT){
 const key=imported.en.toLowerCase();
 const prior=ENTRIES.find(e=>e.id===imported.id)||priorByName.get(key);
 const record={...imported};
 if(prior){
  if(prior.id!==record.id)ITEM_ALIASES[record.id]=prior.id;
  record.id=prior.id;
  record.aliases=[prior.name,...(record.aliases||[])].filter(n=>n!==record.name);
  Object.assign(prior,record);
  priorByName.delete(key);
 }else ENTRIES.push(record);
}
// Supplemental records never replace the more complete primary records.
for(const imported of CATALOG_EXTRA){
 if(!ENTRIES.some(e=>e.en.toLowerCase()===imported.en.toLowerCase()))ENTRIES.push({...imported});
}
// Prefer the dedicated acquisition research over the smaller material table.
const sap=ENTRIES.find(e=>e.id==='tree-sap');
if(sap){sap.where='Рубка древесных деревьев; Travel Surprise Boxes и Starsea Voyage Surprise Chests.';sap.extra='Бамбук и кактус смолу не дают.';sap.method='Древесина и путешествия';sap.source='woodGuide';sap.sourceUrl=SOURCES.woodGuide[1];}

SECTIONS.splice(SECTIONS.findIndex(s=>s.id==='plants')+1,0,{id:'flowers',name:'Цветы и гибриды',description:'Цвета, родители и окрашивание',icon:'leaf',color:'pink',art:'mauve-lily',tags:['Скрещивание','Flower Dye']});
SECTIONS.splice(SECTIONS.findIndex(s=>s.id==='luca'),0,
 {id:'currencies',name:'Валюты и жетоны',description:'Где получить и на что потратить',icon:'planet',color:'yellow',art:'dough',tags:['Кошельки','Обмен']},
 {id:'tools',name:'Инструменты',description:'Сбор, строительство и перемещение',icon:'box',color:'blue',art:'fishing-rod',tags:['Назначение','Применение']}
);
const ITEM_BY_ID=new Map(ENTRIES.map(e=>[e.id,e]));
const ITEM_BY_NAME=new Map();
for(const e of ENTRIES){
 if(!ITEM_BY_NAME.has(e.en.toLowerCase()))ITEM_BY_NAME.set(e.en.toLowerCase(),e);
 if(!ITEM_BY_NAME.has(e.name.toLowerCase()))ITEM_BY_NAME.set(e.name.toLowerCase(),e);
 for(const alias of e.aliases||[])if(!ITEM_BY_NAME.has(alias.toLowerCase()))ITEM_BY_NAME.set(alias.toLowerCase(),e);
}
function itemById(id){return ITEM_BY_ID.get(ITEM_ALIASES[id]||id);}
function itemByName(name){return ITEM_BY_NAME.get(String(name).toLowerCase());}
function entrySearchText(e){return [...(e.cookingTags||[]).map(t=>typeof COOKING_TAGS!=='undefined'?(COOKING_TAGS[t]||t):t),e.name,e.en,e.group,e.where,e.extra,e.method,e.quality,e.set,...(e.aliases||[]),...(e.colors||[]),...(e.facts||[]).flat(),...(e.needs||[]).flatMap(n=>[n.name,n.en||'']),...(e.parts||[]).flatMap(n=>[n.name,n.en||''])].join(' ');}
const CATALOG_PAGE_SIZE=36;
function catalogEntries(category,filters={},savedIds=new Set()){
 const terms=String(filters.search||'').toLocaleLowerCase('ru').replace(/ё/g,'е').trim().split(/\s+/).filter(Boolean);
 const found=ENTRIES.filter(e=>(category==='saved'?savedIds.has(e.id):e.category===category)&&(!filters.group||e.group===filters.group)&&(!filters.quality||e.quality===filters.quality)&&(!filters.method||e.method===filters.method)&&(!filters.color||(e.colors||[]).includes(filters.color))&&(!filters.season||(e.season||[]).includes(filters.season))&&(!filters.weather||e.weather===filters.weather)&&(!filters.region||e.region===filters.region)&&terms.every(term=>entrySearchText(e).toLocaleLowerCase('ru').replace(/ё/g,'е').includes(term)));
 const numeric=e=>Number.isFinite(Number(e.price))&&e.price!==null&&e.price!==''?Number(e.price):(Number.isFinite(e.sell)?e.sell:null);
 if(filters.sort==='name')found.sort((a,b)=>a.name.localeCompare(b.name,'ru'));
 if(filters.sort==='price-asc'||filters.sort==='price-desc')found.sort((a,b)=>{const av=numeric(a),bv=numeric(b);if(av===null)return bv===null?0:1;if(bv===null)return -1;return filters.sort==='price-desc'?bv-av:av-bv;});
 return found;
}
function catalogPage(entries,page=1){const totalPages=Math.max(1,Math.ceil(entries.length/CATALOG_PAGE_SIZE));const current=Math.min(totalPages,Math.max(1,Math.floor(Number(page))||1));return {entries:entries.slice((current-1)*CATALOG_PAGE_SIZE,current*CATALOG_PAGE_SIZE),page:current,totalPages,total:entries.length};}
