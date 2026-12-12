/* Cooking model: typed ingredients, constrained allocation and pantry validation. */
const COOKING_TAGS={fruit:'Фрукты',vegetable:'Овощи',grain:'Злаки',flower:'Цветы',mushroom:'Грибы',fish:'Рыба','freshwater-fish':'Пресноводная рыба','saltwater-fish':'Морская рыба',seafood:'Морепродукты',crab:'Краб',shellfish:'Моллюски','shrimp-lobster':'Креветки и раки',lobster:'Лобстер','sea-urchin':'Морской ёж',animal:'Животный ингредиент',meat:'Мясо',egg:'Яйцо',milk:'Молоко',red:'Красный',green:'Зелёный',yellow:'Жёлтый',blue:'Синий'};
const COOKING_EFFECTS={
 'Mighty Strike':{name:'Мощный удар',text:'Позволяет за один удар собрать доступные ресурсы дерева или рудного месторождения.'},
 'Power Spread':{name:'Большой размах',text:'Расширяет область полива и внесения удобрений: за одно действие обрабатывается несколько грядок.'},
 'Quick Tilling':{name:'Быстрое рыхление',text:'Ускоряет вспахивание грядок и пересадку растений.'},
 "Angler's Strength":{name:'Рыбацкая сноровка',text:'Помогает со сложной рыбой: улучшает поклёвку в пресной воде и облегчает вываживание в море.'},
 'Lightfoot':{name:'Бесшумная поступь',text:'Помогает незаметно подбираться к насекомым и береговым существам.'},
 'Spreading Joy':{name:'Радость в подарок',text:'Позволяет поделиться эффектами еды при дарении блюда.'}
};
const COOKING_QUALITY={1:'Обычное · серое',2:'Необычное · синее',3:'Редкое · фиолетовое',4:'Звёздное · золотое',5:'Чудесное'};
const COOKING_APPLIANCES={pot:'Кастрюля',oven:'Духовка',blender:'Блендер'};
const COOKING_GROUPS={'simple-dishes':'Простые блюда','signature-dishes':'Фирменные блюда','banquet-dishes':'Банкеты','secret-recipes':'Секретные рецепты','miracle-feasts':'Чудесные пиры','mysterious-dishes':'Необычные результаты'};
Object.assign(SOURCES,{cookingSlots:['Группы ингредиентов и ограничения','https://petitplanet101.com/guides/cooking-ingredients/','Сведения беты, сверяйте текущую версию'],cookingColors:['Цветовые требования рецептов','https://petitplanet.tools/recipes/vibrant-veggie-juice','Цвет продукта может отличаться у особых форм'],cookingSnapshot:['Рецепты и параметры готовки · 12.12.2026','https://gameta.gg/petit-planet/recipes/','Снимок справочника сообщества']});
SOURCES.cookingEligibility=['Допустимые ингредиенты · конфигурация 1.0.0','https://petitplanetdex.com/guides/recipes','Точные списки замен; без проверки в игровом клиенте'];
const cookingNameKey=name=>String(name).toLowerCase().replace(/[^a-z0-9]/g,'');
const COOKING_INGREDIENTS=COOKING_DATA.ingredients.map(raw=>{
 let entry=itemByName(raw.en)||itemById(raw.itemId)||ENTRIES.find(e=>cookingNameKey(e.en)===cookingNameKey(raw.en));
 if(!entry){
  const id=raw.en.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  entry={id,en:raw.en,name:raw.en==='Oyster Mushroom'?'Вешенка':raw.en,category:'plants',group:'Грибы',where:'Место добычи пока не подтверждено.',extra:'Ингредиент присутствует в конфигурации рецептов 1.0.0.',source:'cookingEligibility',sourceUrl:raw.sourceUrl,checked:COOKING_DATA.checked,image:'assets/item-placeholder.svg',facts:[]};
  ENTRIES.push(entry);ITEM_BY_ID.set(id,entry);ITEM_BY_NAME.set(raw.en.toLowerCase(),entry);
 }
 if(Number.isFinite(raw.sell))entry.sell=raw.sell;
 return {...raw,id:entry.id,entry};
});
for(const ingredient of COOKING_INGREDIENTS)for(const tag of ingredient.tags){const entry=itemById(tag);if(!COOKING_TAGS[tag]&&entry)COOKING_TAGS[tag]=entry.name;}
const cookingSection=SECTIONS.find(s=>s.id==='recipes');if(cookingSection){cookingSection.description='Рецепты, теги и онлайн-кухня';cookingSection.tags=['Подбор блюд','Ингредиенты'];}
const COOKING_INGREDIENT_BY_ID=new Map(COOKING_INGREDIENTS.map(i=>[i.id,i]));
const COOKING_POOLS=COOKING_DATA.pools.map(names=>new Set(names.map(en=>COOKING_INGREDIENTS.find(i=>i.en===en)?.id).filter(Boolean)));
const COOKING_RECIPES=COOKING_DATA.recipes.map(raw=>{
 const entry=itemById(raw.id);if(!entry)return null;
 const recipe={...raw,id:entry.id,entry};
 entry.name=raw.name;ITEM_BY_NAME.set(raw.name.toLowerCase(),entry);entry.needs=raw.slots.map(s=>({name:s.label,en:s.en,count:s.count}));entry.where=entry.needs.map(s=>s.name+' ×'+s.count).join(' + ');entry.method=raw.applianceName||'Прибор не указан';entry.sell=raw.sell;entry.checked=raw.checked;entry.acquisition=raw.acquisition;
 entry.facts=[['Прибор',raw.applianceName||'Не указан'],['Уровень Chef',raw.chef||'Особое получение'],['Восстановление Strength',raw.energy],['Приготовление, секунд',raw.seconds],['Продажа, Dough',raw.sell],['Срок хранения, дней',raw.keeps],['Вкус',raw.taste],['Как открыть рецепт',raw.acquisition.join('; ')]].filter(([,v])=>v!==null&&v!==undefined&&v!=='');
 return recipe;
}).filter(Boolean);
const COOKING_RECIPE_BY_ID=new Map(COOKING_RECIPES.map(r=>[r.id,r]));
for(const i of COOKING_INGREDIENTS)i.entry.cookingTags=i.tags;
function cookingLoad(key,fallback){try{return JSON.parse(localStorage.getItem('ps-cooking-'+key))??fallback;}catch{return fallback;}}
function cookingSave(key,value){try{localStorage.setItem('ps-cooking-'+key,JSON.stringify(value));return true;}catch{return false;}}
function cleanCookingStock(value){
 if(!value||typeof value!=='object'||Array.isArray(value))return {};
 const stock={};for(const [id,count] of Object.entries(value)){if(COOKING_INGREDIENT_BY_ID.has(id)&&typeof count==='number'&&Number.isFinite(count)&&count>0){const n=Math.min(999,Math.floor(count));if(n>=1)stock[id]=n;}}return stock;
}
function cookingIngredientMatches(ingredient,slot){if(!ingredient)return false;if(Number.isInteger(slot.allowedPool))return COOKING_POOLS[slot.allowedPool]?.has(ingredient.id)||false;return !!ingredient&&ingredient.rank>=slot.minRank&&slot.anyOf.some(tag=>ingredient.tags.includes(tag))&&(!slot.color||ingredient.color===slot.color);}
function cookingCandidates(slot){return COOKING_INGREDIENTS.filter(i=>cookingIngredientMatches(i,slot)).sort((a,b)=>(a.entry.sell??Infinity)-(b.entry.sell??Infinity)||a.entry.name.localeCompare(b.entry.name,'ru'));}
/* A max flow avoids counting the same apple in both a generic Fruit slot and an Apple slot. */
function allocateCooking(recipe,rawStock,portions=1){
 const stock=cleanCookingStock(rawStock);const pantry=Object.keys(stock).map(id=>COOKING_INGREDIENT_BY_ID.get(id));
 const portionsSafe=Math.min(999,Math.max(1,Math.floor(Number(portions))||1));
 const source=0,ingredientStart=1,slotStart=pantry.length+1,sink=slotStart+recipe.slots.length;
 const graph=Array.from({length:sink+1},()=>[]);
 function edge(from,to,cap){const f={to,cap,original:cap,reverse:graph[to].length};const b={to:from,cap:0,original:0,reverse:graph[from].length};graph[from].push(f);graph[to].push(b);return f;}
 const links=[];
 pantry.forEach((ingredient,i)=>{edge(source,ingredientStart+i,stock[ingredient.id]);recipe.slots.forEach((slot,s)=>{if(cookingIngredientMatches(ingredient,slot))links.push({id:ingredient.id,slot:s,edge:edge(ingredientStart+i,slotStart+s,999999)});});});
 const demandEdges=recipe.slots.map((slot,s)=>edge(slotStart+s,sink,slot.count*portionsSafe));
 let matched=0;
 while(true){
  const previous=Array(graph.length).fill(null),queue=[source];previous[source]=[-1,-1];
  for(let q=0;q<queue.length&&!previous[sink];q++){const v=queue[q];graph[v].forEach((e,n)=>{if(e.cap>0&&!previous[e.to]){previous[e.to]=[v,n];queue.push(e.to);}});}
  if(!previous[sink])break;
  let flow=Infinity;for(let v=sink;v!==source;v=previous[v][0]){const [p,n]=previous[v];flow=Math.min(flow,graph[p][n].cap);}
  for(let v=sink;v!==source;v=previous[v][0]){const [p,n]=previous[v],e=graph[p][n];e.cap-=flow;graph[v][e.reverse].cap+=flow;}
  matched+=flow;
 }
 const required=recipe.slots.reduce((sum,s)=>sum+s.count,0)*portionsSafe;
 const allocation=links.filter(x=>x.edge.original>x.edge.cap).map(x=>({id:x.id,slot:x.slot,count:x.edge.original-x.edge.cap}));
 return {matched,required,missing:required-matched,complete:required>0&&matched===required,allocation,shortages:demandEdges.map((e,slot)=>({slot,count:e.cap})).filter(s=>s.count>0)};
}
function cookingMaxPortions(recipe,rawStock){
 if(!recipe.slots.length)return 0;const stock=cleanCookingStock(rawStock),units=recipe.slots.reduce((n,s)=>n+s.count,0);
 let lo=0,hi=Math.min(999,Math.floor(Object.values(stock).reduce((a,b)=>a+b,0)/units));
 while(lo<hi){const middle=Math.ceil((lo+hi)/2);if(allocateCooking(recipe,stock,middle).complete)lo=middle;else hi=middle-1;}return lo;
}
function cookingRecipeState(recipe,stock,options={}){
 const allocation=allocateCooking(recipe,stock,options.portions||1);
 const units=Object.values(cleanCookingStock(stock)).reduce((a,b)=>a+b,0);
 const extra=options.mode==='experiment'?Math.max(0,units-allocation.required):0;
 const stationOk=!options.appliance||options.appliance===recipe.appliance;
 const levelOk=!options.chef||!recipe.chef||recipe.chef<=options.chef;
 const supported=!!recipe.eligibilitySource&&!!recipe.appliance&&recipe.slots.length>0&&recipe.slots.every(s=>s.anyOf.length&&s.count>0);
 const learned=options.learned?.has(recipe.id)||false;
 return {...allocation,extra,stationOk,levelOk,supported,learned,ready:supported&&(options.mode!=='experiment'||(units>=2&&units<=4))&&allocation.complete&&!extra&&stationOk&&levelOk&&(!options.learnedOnly||learned)};
}
function cookingFindRecipes(stock,options={}){
 return COOKING_RECIPES.map(recipe=>({recipe,state:cookingRecipeState(recipe,stock,options)})).filter(({recipe,state})=>state.supported&&(!options.appliance||state.stationOk)&&(!options.chef||state.levelOk)&&(!options.learnedOnly||state.learned)).sort((a,b)=>Number(b.state.ready)-Number(a.state.ready)||a.state.missing+a.state.extra-b.state.missing-b.state.extra||(a.recipe.chef||99)-(b.recipe.chef||99)||a.recipe.entry.name.localeCompare(b.recipe.entry.name,'ru'));
}
function cookingCost(allocation){let known=true,cost=0;for(const x of allocation){const price=COOKING_INGREDIENT_BY_ID.get(x.id)?.entry.sell;if(!Number.isFinite(price)){known=false;continue;}cost+=price*x.count;}return {known,cost};}
