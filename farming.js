/* Farming uses stable item IDs; translated display fields never enter calculations. */
const FARMING_CROPS = FARMING_DATA.crops.map(raw=>({...raw,entry:itemByName(raw.en),
 variants:raw.variants.map(v=>({...v,entry:itemByName(v.en)})),
 crowns:raw.crowns.map(v=>({...v,entry:itemByName(v.en)}))}));
const FARMING_BY_ID = new Map(FARMING_CROPS.map(c=>[c.id,c]));
const FARMING_BY_ITEM = new Map();
for(const crop of FARMING_CROPS){
 for(const variant of [...crop.variants,...crop.crowns])if(variant.entry)FARMING_BY_ITEM.set(variant.entry.id,crop);
 const seed=itemByName(crop.en+' Seeds');if(seed)FARMING_BY_ITEM.set(seed.id,crop);
}
function farmingIngredients(cropId){const c=FARMING_BY_ID.get(cropId);return c?[...c.variants,...c.crowns].map(v=>COOKING_INGREDIENT_BY_ID.get(v.entry?.id)).filter(Boolean):[];}
function recipePlantFilter(params){
 const id=params.get('ingredient'),crop=params.get('crop');
 if(id)return {value:'ingredient:'+id,ingredients:[COOKING_INGREDIENT_BY_ID.get(id)].filter(Boolean),entry:itemById(id),exact:true};
 if(crop)return {value:'crop:'+crop,ingredients:farmingIngredients(crop),entry:FARMING_BY_ID.get(crop)?.entry,exact:false};
 return {value:'',ingredients:[],entry:null,exact:false};
}
function recipeAcceptsPlant(recipe,filter){return !filter.value||recipe.slots.some(slot=>filter.ingredients.some(i=>cookingIngredientMatches(i,slot)));}
function farmingProfit(crop,options={}){
 const plots=Number(options.plots??1),yieldEach=Number(options.yieldEach??1),seed=options.seed??crop.seedPrice,
  price=options.price??crop.variants.find(v=>v.kind==='normal').sell,first=options.first??crop.firstDays,
  regrow=Number(options.regrow??1),extra=Number(options.extra??0);
 const valid=seed!==null&&seed!==''&&price!==''&&first!==null&&first!==''&&[plots,yieldEach,Number(seed),Number(price),Number(first),regrow,extra].every(Number.isFinite)
  &&Number.isInteger(plots)&&plots>=1&&plots<=90&&Number.isInteger(yieldEach)&&yieldEach>=1&&yieldEach<=crop.maxYield
  &&Number(seed)>=0&&Number(price)>=0&&Number(first)>0&&regrow>=0&&extra>=0;
 if(!valid)return null;
 const units=plots*yieldEach*crop.harvests,gross=units*Number(price),cost=plots*Number(seed)+extra,days=Number(first)+(crop.harvests-1)*regrow;
 return {plots,units,gross,cost,net:gross-cost,days,perPlotDay:(gross-cost)/plots/days,
  harvestDays:Array.from({length:crop.harvests},(_,i)=>Number(first)+i*regrow)};
}
Object.assign(SOURCES,{
 farmingPatterns:['HoYoLAB · Plump & Strange crops','https://www.hoyolab.com/article/47705131','Community planting examples'],
 farmingTimes:['Petit PlanetWiki · crop timing','https://petitplanetwiki.co/crops','Final Beta timing; launch mutation notes'],
 farmingDex:['Petit PlanetDex · crops & Dreamcrowns','https://petitplanetdex.com/guides/crops','Game configuration 1.0.0; growth stages are not days'],
 farmingVideo:['Rice + Pepper · planting demonstration','https://www.youtube.com/watch?v=O9mcug6V4cg','Community video · 06.12.2026'],
 farmingLayout:['Dreamcrown · visual planting guide','https://www.reddit.com/r/PetitPlanet/comments/1yhvnds/visual_guide_for_dreamcrown_crops/','Community observations · 11.12.2026']
});
const FARMING_GUIDE_EN={
 title:'Farming: Strange, Plump, Dreamcrown, growth and profit',
 text:'Planting diagrams, all 17 crops, harvest values and recipes that accept your produce.',
 sections:[
  {title:'Strange: mix crops, keep the target species',paragraphs:['Interplant different crops in neighboring plots and water daily. Wheat beside Rice is a published example for Strange Wheat; Rice and Pepper are also demonstrated in a planting video. These are examples rather than exclusive breeding recipes. Strange Carrot remains a Carrot: interplanting does not create a new species.','All 17 crops in the catalogue have Strange and Plump forms. Use the planner to choose a target and a different companion. The checkerboard is an illustrative layout that keeps different crops next to one another; no confirmed success rate or ranking of pairs is available.'],source:'farmingPatterns'},
  {title:'Plump: group one crop',paragraphs:['Grow a block of the same crop and water daily. A 3×3 single-crop bed is a convenient example. Group planting improves the opportunity for Plump crops; it does not guarantee that every plant will mutate.','Plump and Strange are purple-quality ingredients. Keep spare mature plants unpicked for Dreamcrown attempts; harvest other specimens for Farming tasks, recipes and the collection. Move the whole plant with the Shovel when you need to rearrange it.'],source:'specialCrops'},
  {title:'Dreamcrown: 1 Plump + 1 Strange + 2 ordinary plantings',steps:['Unlock Dreamcrown through Farming level 6 in GreenNote.','Prepare a mature, unharvested Plump plant and Strange plant of the same crop. Place them side by side in a 2×2 block.','Plant two ordinary seeds of that same crop in the other two plots. Water the bed daily as the new plants grow.','A qualifying bed can produce one giant Dreamcrown and consume its component plants. On a failed attempt, keep the parent pair; harvest and renew the ordinary plantings.'],note:'The 2×2 diagram shows the basic arrangement, not a guaranteed result. A 2×3 bed extends the pair with ordinary crops on both sides. No verified mutation percentage or fixed number of days to a Dreamcrown is available.',source:'farmingLayout'},
  {title:'Growth times and money',paragraphs:['The timing table labels its final-beta observations: Wheat, Rice, Pepper, Garlic and Dragon Fruit take about one day to the first harvest; most other crops about two. Passion Fruit has no confirmed day count here. A growth-stage count from the 1.0.0 configuration cannot establish a duration in days.','One planting has either one harvest round or three; each round can give up to three items. The profit table shows a scenario with one ordinary item per round and subtracts a known seed price. The calculator also lets you enter yield, the interval between later harvests, your actual sale price and additional costs.','Dreamcrown and Radiant Crown sale prices are per item, not profit per plot or per day. Their occupied plots, parent plants and unsuccessful attempts have a cost. A mutation is not preserved automatically through all later harvests.'],source:'farmingTimes'},
  {title:'Radiant Crown, fertilizer and recipes',paragraphs:['At Farming level 12, colored plants nearby can influence which Radiant Crown variant you get. Choose a crop in the planner to see its four named crowns and their recorded nearby colors. This is separate from the food color used by cooking.','QualityPro supports higher quality, YieldBoost supports harvest quantity, and FastGro is intended for crops taking more than one day. Fertilizers have different jobs; none establishes a guaranteed Dreamcrown harvest.','View recipes opens a saved ingredient filter. A crop filter includes its edible harvest variants; an exact-ingredient filter includes only that item. Eligibility is checked against each recipe slot, including its quality requirements. You still need the other ingredients and the required appliance.'],widget:'farm-link',source:'farmingDex'}
 ]
};
Object.assign(GUIDES.find(g=>g.id==='special-crops'),{
 title:'Земледелие: Strange, Plump, Dreamcrown, рост и прибыль',
 text:'Схемы посадки, все 17 культур, стоимость урожая и рецепты, принимающие ваши продукты.',
 checked:'15.12.2026',sources:['farmingPatterns','specialCrops','farmingTimes','farmingDex','farmingVideo','farmingLayout'],
 tags:['Strange','Plump','Dreamcrown','Radiant Crown','сельхоз','ферма','прибыль','сроки роста','посадка'],
 links:['farming','plants','recipes'],
 sections:[
  {title:'Strange: смешиваем культуры, сохраняем вид',paragraphs:['Посадите разные культуры на соседних клетках и поливайте каждый день. Wheat рядом с Rice — опубликованный пример для Strange Wheat; Rice и Pepper также показаны в видео. Это примеры, а не единственные рецепты скрещивания. Strange Carrot остаётся морковью: смешанная посадка не создаёт новый вид.','У всех 17 культур каталога есть формы Strange и Plump. В планировщике можно выбрать цель и другую культуру-соседа. Шахматная схема — наглядный способ чередовать разные растения; подтверждённого процента успеха и рейтинга пар нет.'],source:'farmingPatterns'},
  {title:'Plump: собираем одну культуру в группу',paragraphs:['Выращивайте рядом одинаковые культуры и поливайте их ежедневно. Удобный пример — сплошная грядка 3×3. Групповая посадка помогает получить Plump, но не гарантирует мутацию каждого растения.','Plump и Strange — ингредиенты фиолетового качества. Оставьте запас зрелых растений несобранным для Dreamcrown; остальные можно собрать для заданий Farming, рецептов и коллекции. Для перестановки выкопайте целое растение Shovel.'],source:'specialCrops'},
  {title:'Dreamcrown: 1 Plump + 1 Strange + 2 обычные посадки',steps:['Откройте Dreamcrown через Farming уровня 6 в GreenNote.','Подготовьте зрелые, несобранные Plump и Strange одной культуры. Разместите их рядом в блоке 2×2.','В двух оставшихся клетках посадите обычные семена этой же культуры. Поливайте грядку ежедневно, пока новые растения растут.','Подходящая грядка может дать один гигантский Dreamcrown, поглотив растения блока. При неудаче сохраните родительскую пару, соберите обычный урожай и обновите посадки.'],note:'Схема 2×2 показывает базовую расстановку, а не гарантированный результат. Грядка 2×3 расширяет пару обычными посадками с обеих сторон. Подтверждённого процента мутации и фиксированного срока получения Dreamcrown нет.',source:'farmingLayout'},
  {title:'Сроки роста и деньги',paragraphs:['В таблице отмечены наблюдения финальной беты: Wheat, Rice, Pepper, Garlic и Dragon Fruit — около суток до первого урожая, большинство остальных культур — около двух. Для Passion Fruit надёжного срока в днях здесь нет. Число стадий в конфигурации 1.0.0 не доказывает длительность в днях.','Одна посадка даёт один или три сбора; за каждый можно получить до трёх предметов. Таблица прибыли показывает сценарий с одним обычным предметом за сбор и вычитает известную цену семени. В калькуляторе можно задать урожайность, интервал повторных сборов, свою цену продажи и дополнительные затраты.','Цена Dreamcrown и Radiant Crown указана за предмет, а не за клетку или день. Занятые грядки, родительские растения и неудачные попытки тоже имеют стоимость. Мутация не сохраняется автоматически на всех следующих сборах.'],source:'farmingTimes'},
  {title:'Radiant Crown, удобрения и рецепты',paragraphs:['На Farming уровня 12 цветные растения рядом могут повлиять на вариант Radiant Crown. Выберите культуру в планировщике: он покажет четыре именованных Crown и записанные для них цвета окружения. Это отдельная механика от цвета ингредиента в готовке.','QualityPro помогает качеству, YieldBoost — количеству урожая, FastGro предназначен для культур дольше одного дня. У удобрений разные задачи; ни одно не гарантирует Dreamcrown.','Кнопка «Посмотреть рецепты» открывает сохранённый фильтр по продукту. Фильтр культуры включает её съедобные варианты урожая; фильтр конкретного ингредиента — только этот предмет. Допустимость проверяется по каждому слоту рецепта с учётом качества. Остальные продукты и нужный прибор всё равно потребуются.'],widget:'farm-link',source:'farmingDex'}
 ]
});
