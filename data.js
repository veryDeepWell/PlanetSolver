/* Curated facts, checked 2026-12-08. Editorial translations are not official localisation. */
const SOURCES = {
 materials:['Gameta · материалы','https://gameta.gg/petit-planet/materials/'],
 neighbors:['Gameta · соседи','https://gameta.gg/petit-planet/neighbors/'],
 creatures:['Gameta · рыбы','https://gameta.gg/petit-planet/fish/'],
 plants:['Gameta · растения','https://gameta.gg/petit-planet/crops/'],
 recipes:['Gameta · рецепты','https://gameta.gg/petit-planet/recipes/'],
 furniture:['Gameta · мебель','https://gameta.gg/petit-planet/furniture/'],
 clothing:['Gameta · одежда','https://gameta.gg/petit-planet/clothes/'],
 voyage:['HoYoLAB · Starsea Voyage','https://www.hoyolab.com/article/47681819'],
 islets:['Petit Planet Guide · острова','https://petitplanetwiki.net/starsea-map/'],
 luca:['Petit Planet Guide · Luca Arbor','https://petitplanetwiki.net/luca-arbor/']
};
const SECTIONS = [
 {id:'neighbors',name:'Соседи',description:'Знакомства, подарки и дружба',icon:'users',color:'peach',art:'tika',tags:['Дни рождения','Подарки']},
 {id:'materials',name:'Предметы и материалы',description:'Где найти и для чего нужны',icon:'box',color:'sand',art:'iron-ore',tags:['Добыча','Крафт']},
 {id:'creatures',name:'Живые существа',description:'Кого, где и когда ловить',icon:'fish',color:'blue',art:'calico-koi',tags:['Рыбы','Omnidex']},
 {id:'plants',name:'Растения и урожай',description:'От первого семечка до урожая',icon:'leaf',color:'green',art:'corn',tags:['Культуры','Выращивание']},
 {id:'recipes',name:'Кулинария',description:'Ингредиенты, блюда и эффекты',icon:'bowl',color:'pink',art:'tomato-lobster-bisque',tags:['Рецепты','Усиления']},
 {id:'furniture',name:'Мебель и декор',description:'Всё для уютного дома',icon:'chair',color:'lavender',art:'fresh-start-floral-bed',tags:['Мебель','Источники']},
 {id:'clothing',name:'Гардероб',description:'Одежда, стиль и аксессуары',icon:'shirt',color:'mint',art:'realm-of-stars-ballgown',tags:['Образы','Магазины']},
 {id:'luca',name:'Luca Arbor',description:'Развитие и облик планеты',icon:'tree',color:'yellow',art:'tree',tags:['Luca','Luca Fruits']}
];
const ENTRIES=[];
function add(category,rows){rows.forEach(([name,en,group,where,extra])=>ENTRIES.push({id:en.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),category,name,en,group,where,extra:extra||'',source:category}));}
add('materials',[
 ['Обломки дерева','Broken Wood','Древесина','Рубка деревьев.','Базовый материал для мебели.'],
 ['Древесина гинкго','Ginkgo Wood','Древесина','Рубка гинкго; выпадение случайное.','Гинкго встречается на Goldenfields Islet.'],
 ['Пихтовая древесина','Fir Wood','Древесина','Рубка пихт; выпадение случайное.'],
 ['Необработанная древесина','Raw Timber','Древесина','Яблони, сливы и цветущие деревья Hexia.'],
 ['Бамбуковое бревно','Bamboo Log','Древесина','Рубка бамбука.','Бамбук встречается на Night Bamboo Islet.'],
 ['Пламенная древесина','Flamewood','Древесина','Манго, авокадо и цветущие деревья Taffeh.'],
 ['Древесина баобаба','Baobab Wood','Древесина','Рубка баобабов; выпадение случайное.'],
 ['Древесина драцены','Dracaena Wood','Древесина','Рубка драконовых деревьев; выпадение случайное.'],
 ['Волокно кактуса','Cactus Fiber','Древесина','Рубка кактусов; выпадение случайное.'],
 ['Камень','Stone','Руда и камень','Разработка месторождений.'],
 ['Кварц','Quartz','Руда и камень','Кварцевые месторождения; выпадение случайное.','Можно искать на Ashen Ore Islet.'],
 ['Железная руда','Iron Ore','Руда и камень','Железные месторождения; выпадение случайное.','Можно искать на Ashen Ore Islet.'],
 ['Золотистая руда','Goldflux Ore','Руда и камень','Месторождения Goldflux; выпадение случайное.','Можно искать на Ashen Ore Islet.'],
 ['Обломок ракушки','Broken Seashell','Побережье','Сбор на побережье.'],
 ['Веточка коралла','Coral Branch','Побережье','Сбор на побережье.'],
 ['Древесная смола','Tree Sap','Путешествия','Travel Surprise Boxes на островах; случайная награда.','Отправляйтесь в Starsea Voyage.']
]);
add('neighbors',[
 ['Тика','Tika','Taffeh','Любимые подарки: Avocado и Chic Black Cat-Eye Sunglasses.','День рождения: 16 августа.'],
 ['Юньго','Yunguo','Hexia',"Любимые подарки: Granny’s Veggie Fried Rice и Bamboo Apple Slushie.",'День рождения: 19 сентября.'],
 ['Исаки','Isaki','Hexia','Любимые подарки: Kabuto Beetle и Rustic Dog House.','День рождения: 22 июля.'],
 ['Манна','Manna','Hexia','Любимые подарки: Peach Grove Master Wooden Dummy и Plum Blossom Poles.','День рождения: 22 февраля.'],
 ['Дорджеланг','Dorjelang','Hexia',"Любимые подарки: Caterpillar Fungus Herbal Remedy и Cloudherder’s Hatmaking Chest.",'День рождения: 2 мая.'],
 ['Хэю','Heyu','Hexia','Любимые подарки: Crane of Longevity Calligraphy Set и Di San Xian.','День рождения: 15 февраля.'],
 ['Мсафири','Msafiri','Taffeh',"Любимые подарки: Grainharvester’s Haystacks и Yellowbloom Potted Cactus.",'День рождения: 8 августа.'],
 ['Харпено','Harpeno','Taffeh','Любимые подарки: Harborlight Signal Mood Light и Carapulcra Stew.','День рождения: 7 декабря.'],
 ['Ребелла','Rebella','Norvan','Любимые подарки: Goldflux Ore и BBQ Meatshrooms.','День рождения: 9 февраля.'],
 ['Медоулин','Medowlyn','Norvan','Любимые подарки: Wildgrass и Sleepymoon Nightgown.','День рождения: 5 июля.'],
 ['Гленн','Glenn','Персонажи',"Владелец Glenn’s Goods.",'День рождения: 1 мая. Не переезжает на планету.'],
 ['Морс','Mors','Персонажи','Хранитель Omni-Gallery.','День рождения: 8 декабря. Не переезжает на планету.']
]);
add('creatures',[
 ['Карп кои','Calico Koi','Весь день','Реки. Все сезоны.','Также встречается на Braided Streams и Lakebend Luca.'],
 ['Белый амур','Grass Carp','Весь день','Реки. Все сезоны.'],
 ['Гамбузия','Mosquitofish','Весь день','Реки. Все сезоны.'],
 ['Солнечник','Bluegill','День','Реки. Все сезоны.'],
 ['Чёрный амур','Black Carp','Весь день','Реки. Все сезоны.'],
 ['Теневой окунь','Shadow Bass','Ночь','Реки. Все сезоны.','Встречается на Night Bamboo Islet.'],
 ['Барбус-феникс','Phoenix Barb','Весь день','Реки. Все сезоны.'],
 ['Аю','Sweetfish','Весь день','Реки. Все сезоны.'],
 ['Нерка','Sockeye Salmon','День','Реки. Все сезоны.'],
 ['Рыба-клоун','Clownfish','Весь день','Море. Все сезоны.']
]);
add('plants',[
 ['Пшеница','Wheat','Культуры','Выращивание на грядках.','Farming Lv. 2; один сбор урожая.'],
 ['Рис','Rice','Культуры','Выращивание на грядках.','Один сбор урожая.'],
 ['Кукуруза','Corn','Культуры','Выращивание на грядках.','Farming Lv. 4; три сбора урожая.'],
 ['Чеснок','Garlic','Острова','Garlic Islet, Hexia H83.','На острове также встречаются Strange Garlic и Plump Garlic.'],
 ['Гинкго','Ginkgo','Острова','Goldenfields Islet, Hexia H83.','Источник Ginkgo Wood.'],
 ['Бамбук','Bamboo','Острова','Night Bamboo Islet, Hexia H83.','Источник Bamboo Log.']
]);
ENTRIES.filter(e=>e.category==='plants'&&e.group==='Острова').forEach(e=>e.source='islets');
add('recipes',[
 ['Цветочно-фруктовый чай','Blissful Floral & Fruit Tea','Напитки','Фрукт или цветок + цветок.','Без дополнительного эффекта.'],
 ['Ароматный фруктовый чай','Aromatic Fruit Tea','Напитки','Фрукты ×2.','Без дополнительного эффекта.'],
 ['Рыбный суп дня','Catch of the Day Soup','Супы','Рыба ×2.','Без дополнительного эффекта.'],
 ['Морепродукты на пару','Steamed Seafood','Основные блюда','Морепродукты ×2.','Без дополнительного эффекта.'],
 ['Жареные овощи','Veggie Stir-Fry','Основные блюда','Овощи ×2.','Эффект: Power Spread I.'],
 ['Злаковая каша','Grain Porridge','Основные блюда','Злаки ×2.','Эффект: Mighty Strike I.'],
 ['Томатный биск с лобстером','Tomato Lobster Bisque','Супы','Томат + лобстер.','Эффект: Power Spread I.'],
 ['Деревенская каша','Country-Style Congee','Основные блюда','Овощ + злак.','Без дополнительного эффекта.']
]);
add('furniture',[
 ['Кровать «Цветочное начало»','Fresh Start Floral Bed','Кровати','Цена в каталоге: 400 Dough.','Точный источник покупки проверяйте на странице предмета.'],
 ['Зелёная кровать с ромбами','Fresh Start Green Diamond Bed','Кровати','Цена в каталоге: 400 Dough.'],
 ['Полосатый пляжный шезлонг','Striped Beach Lounger','Кровати','Цена в каталоге: 540 Dough.'],
 ['Тиковый садовый шезлонг','Teak Garden Lounger','Кровати','Цена в каталоге: 540 Dough.'],
 ['Кровать Wildwinds','Wildwinds Bed','Крафт','Изготовление по рецепту.','Состав рецепта ещё не внесён.'],
 ['Бамбуковая кровать Harvestsong','Harvestsong Bamboo Bed','Крафт','Изготовление по рецепту.','Состав рецепта ещё не внесён.']
]);
add('clothing',[
 ['Чёрные армейские ботинки','Black Combat Boots','Обувь',"Glenn’s Goods · 320 Dough.",'Стиль Cool; кожа; белый и чёрный.'],
 ['Платье «Царство звёзд»','Realm of Stars Ballgown','Платья','TV Shopping · 7 000 Dough.','Редкость Rare; стиль Romantic.'],
 ['Платье Wildbloom Promenade','Wildbloom Promenade Dress','Платья','Баннер.','Редкость Miracle; стиль Romantic.']
]);
const ISLETS=[
 {id:'ashen-ore',name:'Ashen Ore Islet',type:'Руда',items:'Iron Ore, Quartz, Goldflux Ore',desc:'Месторождения и колокольчики.'},
 {id:'braided-streams',name:'Braided Streams Islet',type:'Рыбалка',items:'Calico Koi, Bluegill, Rice Fish',desc:'Пресноводные и морские обитатели.'},
 {id:'campfire-tales',name:'Campfire Tales Islet',type:'Рыбалка',items:'Clownfish, Regal Tang, Fairy Basslet',desc:'Морская рыбалка и фиалки.'},
 {id:'garden-shrub',name:'Garden Shrub Islet',type:'Загадки',items:'Kabuto Beetle, Empress Butterfly',desc:'Загадка и наземные насекомые.'},
 {id:'garlic',name:'Garlic Islet',type:'Растения',items:'Garlic, Strange Garlic, Plump Garlic',desc:'Три вида чеснока и пресноводная рыба.'},
 {id:'goldenfields',name:'Goldenfields Islet',type:'Растения',items:'Ginkgo, Gardenia Bush',desc:'Гинкго, гардения и насекомые.'},
 {id:'heartsea',name:'Heartsea Islet',type:'Побережье',items:'True Lobster, Fire Urchin, Heart Cockle',desc:'Морские обитатели и карликовые георгины.'},
 {id:'lakebend-luca',name:'Lakebend Luca Islet',type:'Рыбалка',items:'Calico Koi, Sockeye Salmon, Dwarf Snakehead',desc:'Пресноводная рыба.'},
 {id:'night-bamboo',name:'Night Bamboo Islet',type:'Растения',items:'Bamboo, Azalea Bush, Shadow Bass',desc:'Бамбук, азалия и ночная рыбалка.'},
 {id:'sandy-haven',name:'Sandy Haven Islet',type:'Побережье',items:'True Lobster, Rainbow Mantis Shrimp',desc:'Береговые обитатели и фиалки.'},
 {id:'seaside',name:'Seaside Islet',type:'Насекомые',items:'Kabuto Beetle, Common Bluebottle',desc:'Наземные насекомые.'},
 {id:'wanderers-cabin',name:'Wanderer’s Cabin Islet',type:'Насекомые',items:'Violet, Pink Violet, Teal Violet',desc:'Фиалки и наземные насекомые.'}
];
const GUIDES=[
 {id:'first-days',title:'Первые дни на планете',label:'С чего начать',icon:'leaf',text:'Идите по заданиям Memo: они открывают системы постепенно. Собирайте материалы по пути и сохраняйте незнакомые находки для Omnidex. Для первой экспедиции подготовьте Star Anchor, когда задание откроет путешествия.',links:['materials','voyage','creatures']},
 {id:'find-resources',title:'Где добывать материалы',label:'Ресурсы',icon:'box',text:'Для древесины важен вид дерева. Например, гинкго даёт Ginkgo Wood, а бамбук — Bamboo Log. Руду ищите в месторождениях, обломки ракушек — на берегу. Древесная смола может попасться в Travel Surprise Boxes во время путешествий.',links:['materials','voyage']},
 {id:'gift-guide',title:'Как выбрать подарок соседу',label:'Дружба',icon:'users',text:'Откройте карточку соседа и найдите любимые подарки. Названия сохранены на английском, чтобы их было проще сверить в игре. Например, Тика любит Avocado, а Ребелла — Goldflux Ore. Встречи с будущими соседями происходят во время путешествий.',links:['neighbors','voyage']},
 {id:'cooking-guide',title:'Собрать ингредиенты для блюда',label:'Кулинария',icon:'bowl',text:'В рецептах встречаются и точные ингредиенты, и категории: Fish, Vegetable или Grain. Качество Premium и Prime имеет значение — используйте именно указанное в рецепте. В каталоге собраны первые простые блюда и их эффекты.',links:['recipes','plants','creatures']}
];

const ASSET_NAMES = ["abundant-harvest-bff-outfit", "amber-dinosaur-onesie", "aromatic-fruit-tea", "azure-grace-dinosaur-onesie", "bamboo-brooks", "bamboo-log", "bamboo", "baobab-wood", "black-carp", "black-combat-boots", "black-velvet-lily", "blissful-floral-fruit-tea", "blossoming-gardenia-hanfu", "blue-utility-jumpsuit", "bluegill", "blush-king-protea", "book", "boundless-deliverance-bff-outfit", "broken-seashell", "broken-wood", "cabbage", "cactus-fiber", "calendar", "calico-koi", "candyland-puffy-dress", "carrot", "catch-of-the-day-soup", "cherry-blossom-beaches", "clothing", "cloud-waltz-dress", "cloudborne-crane-bathrobe", "cloudherder-s-lounger", "clownfish", "companions", "coral-branch", "corn", "cosmic-traveler-spacesuit", "country-style-congee", "crab-clam-stir-fry", "creatures", "cucumber", "dorjelang", "dracaena-wood", "dragonstone-reef", "drowsy-cloudlet", "eggplant", "fir-wood", "flamewood", "fresh-start-butterfly-bed", "fresh-start-cherry-bed", "fresh-start-floral-bed", "fresh-start-green-diamond-bed", "fresh-start-mint-bed", "full-sail-shrimp-fish-soup", "furniture", "garlic", "ginkgo-wood", "ginkgo", "glenn", "golden-yellow-lily", "goldflux-ore", "grain-porridge", "grass-carp", "harpeno", "harvestsong-bamboo-bed", "heyu", "hooksnout-carp", "iron-ore", "isaki", "light-s-bitterling", "manna", "materials", "mauve-lily", "medowlyn", "mors", "mosquitofish", "mossy-reef", "msafiri", "neighbors", "pawprint-sigil", "pepper", "phoenix-barb", "plants", "potato", "purple-king-protea", "quartz", "raw-timber", "realm-of-stars-ballgown", "rebella", "recipes", "red-king-protea", "rice", "shadow-bass", "shop", "sockeye-salmon", "steamed-seafood", "stone", "striped-beach-lounger", "sweetfish", "teak-garden-lounger", "teal-lily", "tika", "tomato-lobster-bisque", "tomato", "tree-sap", "tree", "veggie-stir-fry", "voyage-scene", "voyage", "wheat", "white-king-protea", "white-lily", "wildbloom-promenade-dress", "wildwinds-bed", "yellow-lily", "yunguo"];
