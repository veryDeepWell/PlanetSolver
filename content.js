/* Original Russian editorial content. Research date is not a claim of an in-game playtest. */
const CONTENT_CHECKED = '2026-12-09';
const ARTICLE_SOURCES = {
 beginnerOfficial:['HoYoLAB · Planet Nurturing 101','https://www.hoyolab.com/article/47658758','Официальный материал'],
 beginnerText:['Petit Planet Guide · разбор официального гайда','https://petitplanetwiki.net/news/planet-nurturing-101/','Транскрипция официального материала'],
 woodGuide:['Gameta · древесина, смола и бамбук','https://gameta.gg/petit-planet/guides/how-to-get-tree-sap/','Справочник сообщества'],
 giftsGuide:['Gameta · подарки и Bond','https://gameta.gg/petit-planet/guides/neighbor-gift-guide/','Справочник сообщества'],
 cookingReference:['Petit Planet Guide · кулинария','https://petitplanetwiki.net/cooking/','Справочник сообщества'],
 cookingMastery:['Petit Planet HQ · Cooking Level 4 и мастерство','https://petitplanethq.com/cooking/','Разбор записи игрового процесса'],
 resetGuide:['Gameta · ежедневное обновление','https://gameta.gg/petit-planet/guides/daily-reset-time/','Справочник сообщества'],
 moneyGuide:['Petit Planet Guide · заработок Dough','https://petitplanetwiki.net/make-dough/','Наблюдения сообщества'],
 currenciesGuide:['Petit Planet Guide · валюты','https://petitplanetwiki.net/currencies/','Справочник сообщества'],
 shopsGuide:['Petit Planet Guide · магазины','https://petitplanetwiki.net/shops/','Справочник сообщества'],
 farmingGuide:['Petit Planet Guide · земледелие','https://petitplanetwiki.net/farming/','Справочник сообщества'],
 specialCrops:['Gameta · Plump, Strange и Dreamcrown','https://gameta.gg/petit-planet/guides/how-to-grow-special-crops/','Справочник сообщества'],
 fertilizerGuide:['Gameta · удобрения','https://gameta.gg/petit-planet/guides/how-to-use-fertilizer/','Справочник сообщества'],
 flowersGuide:['Gameta · скрещивание и возврат цвета','https://gameta.gg/petit-planet/guides/how-to-breed-flowers/','Справочник сообщества'],
 flowerPairs:['Petit Planet Guide · комбинации цветов','https://petitplanetwiki.net/flower-breeding/','Справочник сообщества'],
 hairDye:['Gameta · смешивание цветочной краски','https://gameta.gg/petit-planet/flowers/hair-dye/','Справочник сообщества'],
 fishingGuide:['Gameta · техника рыбалки','https://gameta.gg/petit-planet/guides/how-to-fish/','Игровая справка в публикации сообщества'],
 beachGuide:['Gameta · сбор на побережье','https://gameta.gg/petit-planet/guides/how-to-go-beachcombing/','Игровая справка в публикации сообщества'],
 bugsGuide:['Gameta · сачок и экосистемы','https://gameta.gg/petit-planet/guides/how-to-catch-insects/','Игровая справка в публикации сообщества'],
 voyageText:['Petit Planet Guide · официальный Starsea Voyage','https://petitplanetwiki.net/news/starsea-voyage-guide/','Транскрипция официального материала'],
 anchorGuide:['Gameta · Star Anchors','https://gameta.gg/petit-planet/guides/how-to-get-star-anchors/','Справочник сообщества'],
 isletHealth:['Gameta · Eco Health и Islet Index','https://gameta.gg/petit-planet/guides/islet-health-and-depleted-islets/','Справочник сообщества'],
 isletPuzzles:['Gameta · загадки островов','https://gameta.gg/petit-planet/guides/how-to-solve-islet-puzzles/','Справочник сообщества'],
 inviteGuide:['Gameta · заселение соседей','https://gameta.gg/petit-planet/guides/how-to-invite-neighbors-to-your-planet/','Игровая справка в публикации сообщества'],
 socialOfficial:['HoYoLAB · Meeting New Friends in the Starsea','https://www.hoyolab.com/article/47698802','Официальный материал'],
 socialText:['Petit Planet Guide · официальный социальный гайд','https://petitplanetwiki.net/news/social-guide-meeting-new-friends/','Транскрипция официального материала'],
 tradingGuide:['Gameta · Trading Rack и подарки друзьям','https://gameta.gg/petit-planet/guides/can-you-trade-or-gift-items/','Справочник сообщества'],
 housingGuide:['Petit Planet Guide · улучшение домов','https://petitplanetwiki.net/house/','Часть таблиц основана на бета-версии'],
 landscapingGuide:['Gameta · Landscaping и перемещение зданий','https://gameta.gg/petit-planet/guides/how-to-unlock-terraforming/','Справочник сообщества'],
 blueprintsGuide:['Gameta · Blueprints','https://gameta.gg/petit-planet/guides/how-to-use-blueprints/','Игровая справка в публикации сообщества'],
 inspoGuide:['Gameta · Inspo Card и InspoBox','https://gameta.gg/petit-planet/guides/how-to-use-an-inspo-card/','Игровая справка в публикации сообщества'],
 buildingOfficial:['HoYoLAB · Planet Building Guide','https://www.hoyolab.com/article/47712948','Официальный материал'],
 buildingText:['Petit Planet Guide · разбор гайда по строительству','https://petitplanetwiki.net/news/planet-building-guide/','Транскрипция официального материала'],
 weatherGuide:['Gameta · погода и снег','https://gameta.gg/petit-planet/guides/weather-and-snow/','Справочник сообщества'],
 galleryGuide:['Gameta · пожертвования в Omni-Gallery','https://gameta.gg/petit-planet/guides/omni-gallery-donations/','Справочник сообщества'],
 redemptionCodes:['Gameta · коды и сроки','https://gameta.gg/petit-planet/codes/','Список сообщества; активация в игре не проверялась'],
 launchChanges:['Petit Planet Guide · Launch Update Overview','https://petitplanetwiki.net/news/launch-update-overview/','Разбор официального анонса от 28.11.2026'],
 marketOfficial:['HoYoLAB · Starmigo Market','https://www.hoyolab.com/article/47694070','Официальный материал'],
 galaxiesGuide:['Petit Planet Guide · Hexia и Taffeh','https://petitplanetwiki.net/galaxies/','Справочник сообщества'],
 platformsGuide:['Petit Planet Guide · платформы и серверы','https://petitplanetwiki.net/cross-platform/','Есть неподтверждённые пункты; они не перенесены в статьи'],
 photoGuide:['Gameta · камера и совместные фото','https://gameta.gg/petit-planet/guides/how-to-take-photos/','Игровая справка в публикации сообщества'],
 starseaCall:['Gameta · Starsea Call','https://gameta.gg/petit-planet/guides/gacha/','Правила текущих баннеров по данным сообщества']
};
Object.assign(SOURCES, ARTICLE_SOURCES);

function publishArticle(article) {
  const full = { type:'Гайд', checked:CONTENT_CHECKED, tags:[], links:[], related:[], ...article };
  const previous = GUIDES.findIndex(g=>g.id===article.id);
  if(previous===-1) GUIDES.push(full); else GUIDES[previous]=full;
}

publishArticle({
 id:'first-days',title:'Первые дни: что делать и почему задания просят подождать',label:'Начало игры',icon:'leaf',art:'tika',
 text:'Memo, просьбы соседей и ежедневные цели: понятный маршрут без попыток открыть все системы за один вечер.',
 sources:['beginnerOfficial','beginnerText'],tags:['новичку','Memo','Daily Footprints'],links:['luca','neighbors','voyage'],related:['daily-reset','galaxy-choice','omni-gallery'],
 sections:[
  {title:'Начните с двух списков дел',paragraphs:['Откройте Memo и посмотрите текущую задачу развития. Затем переключитесь на Neighbor Memo: там собраны просьбы и новости соседей. Официальный стартовый гайд предлагает сначала разобраться с лагерем у Mobai, познакомиться с Elsasani и Glenn и выполнять цели по очереди.']},
  {title:'Один полезный круг по планете',steps:['Проверьте Memo и Neighbor Memo.','Займитесь урожаем, рыбалкой или побережьем и загляните в Loomix Footprints за выполненными целями.','Перед путешествием проверьте якоря в Loomix Mart.','Отмечайте новые находки в Omnidex, а существ сохраняйте для пожертвования.']},
  {title:'Когда больше нечего открывать',paragraphs:['Ожидание следующего дня бывает частью продвижения. Сам официальный гайд предупреждает: пауза после сегодняшних целей не означает, что вы пропустили обязательное действие. Пока можно собирать материалы, зарабатывать Dough, украшать лагерь или посетить Galactic Bazaar.'],note:'Этот порядок — удобный план сессии, а не обязательное расписание открытия функций по дням.'}
 ]
});

publishArticle({
 id:'find-resources',title:'Древесина, смола и бамбук: что рубить, а что трясти',label:'Ресурсы',icon:'box',art:'tree-sap',
 text:'Два способа добыть Tree Sap, разница между Bamboo Log и Bamboo Shoot и причина, по которой не растёт саженец.',
 sources:['woodGuide'],tags:['Tree Sap','Bamboo','древесина','саженцы'],links:['materials','voyage','plants'],related:['voyage-preparation','islet-health','inspo-cards'],
 sections:[
  {title:'Смола бывает не только в сундуках',paragraphs:['Tree Sap может выпасть при рубке древесных деревьев. Ещё один источник — Travel Surprise Boxes на островах и Starsea Voyage Surprise Chests. Бамбук и кактус для этой цели не подходят: они дают собственные материалы. Точный шанс выпадения здесь не фиксируем.']},
  {title:'Бамбук: два разных действия',steps:['Рубите бамбук, если нужен Bamboo Log для изготовления мебели.','Трясите бамбук, если нужен Bamboo Shoot для блюда.','Ищите бамбук на Night Bamboo Islet в Hexia; семена встречаются в соответствующих сундуках путешествий.']},
  {title:'Дерево не выросло — проверьте расстояние',paragraphs:['Между саженцами должна оставаться хотя бы одна свободная клетка. Слишком плотная посадка останавливает рост. Плодовое дерево трясут ради плодов, а рубят ради древесины; это разные источники ресурсов с одного растения.'],note:'Сначала определите нужный материал в рецепте, затем выбирайте дерево. Любая древесина не заменяет конкретный её вид.'}
 ]
});

publishArticle({
 id:'gift-guide',title:'Подарки и Bond: как подружиться с соседями',label:'Соседи',icon:'users',art:'yunguo',
 text:'Что проверять перед подарком, как помогают разговоры и почему полный уровень Bond иногда требует сюжетного задания.',
 sources:['giftsGuide'],tags:['Bond','подарки','Gravity Day','Starcove'],links:['neighbors'],related:['invite-neighbor','photo-mode','friends-and-starlight'],
 sections:[
  {title:'Один разговор и один подходящий подарок',paragraphs:['Первый ежедневный разговор даёт Bond. Подарок передают через Give Gift; по данным справочника каждый сосед принимает один в день. Его предпочтения смотрите в Starcove. Выполнение просьб тоже помогает отношениям.']},
  {title:'Выбирайте по предпочтениям',paragraphs:['Тике подходит Avocado, Ребелле — Goldflux Ore, а Юньго в списке любимого указаны Apple и Bamboo Log. Это удобные варианты, когда не хочется тратить редкое блюдо или мебель. Учитывайте также нелюбимые категории: высокая цена предмета не делает его хорошим подарком.']},
  {title:'Если отношения перестали расти',steps:['Проверьте уровень Bond в Starcove.','Посмотрите задания истории соседа в Memo: некоторые переходы требуют их завершения.','На Gravity Day подарки дают удвоенный Bond, согласно таблице сообщества.']},
  {title:'Не путайте разные отношения',paragraphs:['Bond относится к игровому соседу. Дружба с другим игроком развивается через отдельные социальные механики и Starlight.']}
 ]
});

publishArticle({
 id:'cooking-guide',title:'Кулинария: рецепт, прибор, ингредиенты и результат',label:'Кулинария',icon:'bowl',art:'tomato-lobster-bisque',
 text:'Как читать рецепты и разделять сытость, эффекты блюда, мастерство рецепта и общий прогресс кулинарии.',
 sources:['cookingReference'],tags:['Cooking Pot','Oven','Blender','Strength','Premium','Prime'],links:['recipes','plants','creatures'],related:['cooking-mastery','make-dough','fertilizers'],
 sections:[
  {title:'Ингредиент бывает категорией',paragraphs:['Fish, Vegetable и Grain обозначают группы ингредиентов. Название конкретного продукта и требование качества — уже дополнительные ограничения. Прочитайте каждый слот рецепта, прежде чем заменять дорогой ингредиент дешёвым.']},
  {title:'Проверьте кухонный прибор',paragraphs:['Рецепты распределены между Cooking Pot, Oven и Blender. Совпадения ингредиентов недостаточно, если выбран другой прибор. В справочниках встречаются разные порядки открытия приборов; надёжнее ориентироваться на своё задание и экран изготовления.']},
  {title:'Три вида прогресса',steps:['Общий Cooking Skill отражает развитие навыка.','Мастерство конкретного блюда растёт от его приготовления и может влиять на цену продажи.','Chef Rank открывается при выполнении условий; один заполненный счётчик опыта не заменяет остальные требования.']},
  {title:'Съесть, подарить или продать',paragraphs:['Strength на карточке блюда связан с восстановлением сил; особые эффекты проверяйте отдельно. Улучшение мастерства повышает цену продажи, но прибыль всё равно сравнивайте со стоимостью потраченных ингредиентов.'],note:'Универсальный порядок открытия приборов по дням не подтверждён официальным текстом, поэтому здесь его нет.'}
 ]
});

publishArticle({
 id:'daily-reset',title:'Обновление дня, сон и серверное время',label:'Начало игры',icon:'calendar',art:'calendar',
 text:'Почему кровать не переводит время, когда обновляются ежедневные цели и чем вечерняя смена существ отличается от нового дня.',
 sources:['resetGuide'],tags:['reset','06:00','сон','время','Europe'],links:['guides','creatures'],related:['first-days','weather-and-snow','fishing-basics'],
 sections:[
  {title:'Главный ориентир — часы сервера',paragraphs:['Gameta указывает ежедневное обновление в 06:00 серверного времени. К этому времени привязаны ежедневные задачи и награды входа. Для серверов приведены смещения: Europe UTC+1, America UTC−5, Asia и TW/HK/MO UTC+8.']},
  {title:'Сколько это по Москве',table:{headers:['Сервер','06:00 сервера по Москве'],rows:[['Europe','08:00'],['America','14:00'],['Asia / TW/HK/MO','01:00']]},paragraphs:['Пересчёт сделан для указанных фиксированных смещений и московского UTC+3. Таймер конкретного события в игре важнее общего расписания.']},
  {title:'Кровать не пропускает день',paragraphs:['Действия Lie Down и Get Up не запускают новый игровой день. Strength восстанавливают едой. Weather Clock меняет освещение, а не календарь. Для рыб, насекомых и береговых существ в справочнике отдельно отмечена смена доступных списков в 18:00.'],note:'Не приравнивайте любое ежедневное обновление магазина к подтверждённому точному часу: для части витрин источник говорит только «ежедневно».'}
 ]
});

publishArticle({
 id:'make-dough',title:'Как зарабатывать Dough и не продавать нужные материалы',label:'Экономика',icon:'box',art:'glenn',
 text:'Прибрежный маршрут, дешёвые ингредиенты для восстановления сил и проверка выгоды перед массовой готовкой.',
 sources:['moneyGuide'],tags:['деньги','Dough','заработок','продажа'],links:['creatures','recipes','materials'],related:['greenmarket-prices','currencies','shops'],
 sections:[
  {title:'Разделяйте еду и товар',paragraphs:['В наблюдениях сообщества выгодный ранний цикл строится вокруг побережья: сбор береговых существ, морская рыбалка и повторный обход. Для еды используют недорогие обычные ингредиенты, а более ценные уловы оставляют для продажи.']},
  {title:'Смотрите на весь расход рецепта',steps:['Узнайте текущую цену всех ингредиентов одной порции.','Сравните её с ценой полного выхода блюда, а не одного случайного ингредиента.','Если прокачиваете мастерство, считайте это отдельной целью: опыт и прибыль не обязаны совпадать.']},
  {title:'Что не стоит распродавать первым',paragraphs:['Древесина, руда и смола нужны для мебели и улучшений домов. Сначала отложите запас под ближайший рецепт. Первый экземпляр нового существа лучше проверить на пожертвование; лишние экземпляры проще отправлять на продажу.'],note:'Это маршрут по наблюдениям игроков, а не обещание фиксированного дохода в час. Качество, звёзды и текущая цена меняют результат.'}
 ]
});

publishArticle({
 id:'currencies',title:'Luca, Dough и Lucasprouts: памятка по валютам',label:'Экономика',icon:'planet',art:'tree',
 text:'Похожие названия скрывают разные кошельки. Разберитесь, чем оплачивать дерево, покупки, путешествия и косметические призывы.',
 sources:['currenciesGuide','galleryGuide'],tags:['валюты','Footprints','Lucasprouts','Omni-Voucher'],links:['luca','voyage'],related:['shops','starsea-call','omni-gallery'],
 sections:[
  {title:'Основные кошельки',table:{headers:['Название','Основное назначение'],rows:[['Luca','Развитие Luca Arbor'],['Dough','Покупки и улучшения дома'],['Footprints','Loomix Mart, в том числе Star Anchors'],['Lucasprouts','Обмен на свистки для Starsea Call'],['Bazaar Jelly','Prize Kiosk в Galactic Bazaar'],['Omni-Voucher','Сувениры в Giftarium']]}},
  {title:'Свистки тоже различаются',paragraphs:['Sea Whistle и Curio Sea Whistle используются в разных ветках Starsea Call. В источнике указаны обмены по 60 Lucasprouts за Sea Whistle и 80 за Curio Sea Whistle. Перед обменом прочитайте название жетона на выбранном баннере.']},
  {title:'Что проверить при нехватке валюты',paragraphs:['Посмотрите точное название и значок в цене. Продажа урожая приносит Dough и не заменяет Footprints. Luca, заработанная повседневными занятиями, нужна дереву, а не витринам с одеждой. Сначала определите нужный кошелёк, затем ищите его источник.'],note:'В таблице показаны основные назначения, а не полный перечень всех событийных жетонов.'}
 ]
});

publishArticle({
 id:'shops',title:'Магазины: куда идти за семенами, якорями и сувенирами',label:'Экономика',icon:'chair',art:'shop',
 text:'Короткий маршрут по Glenn’s Goods, Loomix Mart, Giftarium и магазинам Galactic Bazaar.',
 sources:['shopsGuide'],tags:['Glenn','Loomix Mart','Giftarium','магазины'],links:['plants','clothing','furniture','voyage'],related:['currencies','greenmarket-prices','omni-gallery'],
 sections:[
  {title:'Пять полезных остановок',table:{headers:['Место','Что искать','Оплата'],rows:[['Glenn’s Goods','Семена, одежду, мебель, ингредиенты','Dough'],['Loomix Mart','Якоря и товары Loomix','Footprints'],['Prize Kiosk','Призы и товары Bazaar','Bazaar Jelly'],['Curio Emporium','Сезонную одежду и декор','Валюта соответствующей витрины'],['Giftarium','Сувениры Omni-Gallery','Omni-Voucher']]}},
  {title:'Посещение с конкретной целью',paragraphs:['Перед поездкой проверьте Loomix Mart, перед новой посадкой — семена у Glenn. Улучшения дома находятся в Loomix Homes у Mobai: это отдельная услуга, а не раздел мебельной витрины Glenn.']},
  {title:'Не всё обновляется одинаково',paragraphs:['В справочнике описаны ежедневные вращающиеся предложения и постоянные товары. Число покупок и состав витрины зависят от магазина и товара. Поэтому «у друга другой ассортимент» само по себе не означает ошибку.'],note:'Сверяйте лимит на экране покупки. Общая фраза о ежедневном обновлении не гарантирует, что каждый предмет снова доступен на следующий день.'}
 ]
});

publishArticle({
 id:'farming-basics',title:'Земледелие: грядки, GreenNote и ежедневный уход',label:'Земледелие',icon:'leaf',art:'corn',
 text:'Как открыть выращивание культур, проверить предел грядок и сделать полив удобнее.',
 sources:['farmingGuide'],tags:['Farming','GreenNote','полив','грядки'],links:['plants','luca'],related:['special-crops','fertilizers','flower-breeding'],
 sections:[
  {title:'Открытие и свободное место',paragraphs:['Земледелие открывается на втором уровне Luca Arbor. Приложение GreenNote в игровом телефоне показывает посадки и текущий предел. Часть расширений даёт дерево; в релизном справочнике указан общий предел 90 грядок. Это максимум развития, а не стартовое количество.']},
  {title:'Уход одним проходом',steps:['Проверьте GreenNote и задания Farming, прежде чем занимать весь участок одной культурой.','Поливайте посадки; за погодой следите отдельно.','При удержании действия и движении можно продолжать уход за соседними клетками.','Откладывайте необычные урожаи для рецептов и последующих экспериментов с качеством.']},
  {title:'Навык и дерево — разные шкалы',paragraphs:['Уровень Farming определяет доступные приёмы и задачи земледелия. Уровень Luca Arbor определяет развитие планеты. Если нужный способ выращивания не появился, проверьте именно навык, а не только рост дерева.'],note:'Цветочные гибриды требуют свободных клеток рядом с родителями. Плотная грядка для Plump — другая схема, её не стоит переносить на цветы.'}
 ]
});

publishArticle({
 id:'special-crops',title:'Plump, Strange и Dreamcrown: как подготовить посадку',label:'Земледелие',icon:'leaf',art:'tomato',
 text:'Чем групповая посадка отличается от смешанной и какие растения нужны рядом с будущим Dreamcrown.',
 sources:['specialCrops'],tags:['Plump','Strange','Dreamcrown','Radiant Crown','мутации'],links:['plants'],related:['farming-basics','fertilizers','flower-breeding'],
 sections:[
  {title:'Два базовых приёма',paragraphs:['Группа одинаковых культур повышает шанс Plump. Соседство разных культур — смешанная посадка — помогает получать Strange. В обоих случаях нужен ежедневный уход: это повышение вероятности, а не гарантированное превращение каждого урожая.']},
  {title:'Подготовка Dreamcrown',steps:['Сохраните выросшие Plump и Strange одной культуры.','Разместите их рядом в группе из четырёх соседних клеток.','Выращивайте соседние культуры и проверяйте результат после созревания.','Перед сбором прочитайте свойства особого растения: Dreamcrown использует питательные вещества окружающих клеток.']},
  {title:'Что дальше',paragraphs:['На максимальном навыке Farming появляется возможность Radiant Crown. Окружение и растения определённого цвета рядом могут влиять на вариант. Не считайте один неудачный урожай доказательством неправильной схемы.'],note:'В разных справочниках встречаются названия Radiant Crown и Radiant Dreamcrown. Сверяйте текущую подсказку в игре; точные проценты выпадения не опубликованы в использованной справке.'}
 ]
});

publishArticle({
 id:'fertilizers',title:'Какое удобрение выбрать и когда оно не сработает',label:'Земледелие',icon:'leaf',art:'wheat',
 text:'YieldBoost, QualityPro и FastGro решают разные задачи. У каждого растения есть ограничение на внесение удобрений.',
 sources:['fertilizerGuide'],tags:['YieldBoost','QualityPro','FastGro','Composter'],links:['plants'],related:['farming-basics','special-crops','cooking-mastery'],
 sections:[
  {title:'Подбирайте эффект под задачу',table:{headers:['Удобрение','Эффект','Ограничение'],rows:[['YieldBoost','Шанс большего урожая','Не действует на Plump и Dreamcrown'],['QualityPro','Шанс более высокого качества','Результат остаётся вероятностным'],['FastGro','Сокращение роста','Не помогает культурам, созревающим за один день']]}},
  {title:'Как внести',steps:['В Backpack выберите удобрение и действие Use.','Оно добавится в Watering Bucket.','Теперь полив одновременно вносит удобрение. Выбор доступен и в Precision Farming.']},
  {title:'Не смешивайте эффекты на одном растении',paragraphs:['Одновременно на культуре может быть один вид удобрения. Внести его можно один раз на сбор урожая. Если меняете цель с количества на качество, планируйте это перед следующим внесением, а не пытайтесь наслоить все три эффекта. Удобрения готовятся в Composter из подходящих материалов.'],note:'Не тратьте FastGro на однодневную культуру: отсутствие ускорения в таком случае соответствует описанному ограничению.'}
 ]
});

publishArticle({
 id:'flower-breeding',title:'Скрещивание цветов: свободные клетки важнее плотной клумбы',label:'Земледелие',icon:'leaf',art:'mauve-lily',
 text:'Как оставить место для нового ростка, зачем звать помощника на полив и почему редкий цвет может вернуться к обычному.',
 sources:['flowersGuide','flowerPairs'],tags:['гибриды','цветы','Lily','скрещивание'],links:['plants'],related:['flower-hair-dye','special-crops','friends-and-starlight'],
 sections:[
  {title:'Базовая посадка',paragraphs:['Рядом должны расти цветы одного вида подходящих родительских цветов. Оставляйте свободную землю рядом с ними: новый цветок появляется на пустой клетке при смене дня. Поливайте клумбу ежедневно. По игровой справке помощь посетителей или соседей повышает шанс нового цвета.']},
  {title:'Примеры комбинаций из таблицы сообщества',table:{headers:['Родители','Возможный результат'],rows:[['White Lily + Yellow Lily','Golden Yellow Lily'],['Teal Lily + Teal Lily','Mauve Lily'],['Pink Mooncycle Rose + Blue Mooncycle Rose','Mauve Mooncycle Rose']]},source:'flowerPairs'},
  {title:'Не собирайте редкую клумбу без плана',paragraphs:['После нескольких сборов цветы редкой окраски могут вернуться к обычной окраске того же вида. Если они нужны как родители или для краски, оставьте запас и не собирайте всё автоматически. Освобождайте места, занятые ненужными повторными ростками.'],note:'Комбинация даёт шанс, а не обещание нужного ростка на следующий день. Срок и вероятность зависят от механики скрещивания.'}
 ]
});

publishArticle({
 id:'flower-hair-dye',title:'Цветочная краска для волос: смешивание в Spellbound Salon',label:'Стиль и декор',icon:'shirt',art:'white-lily',
 text:'Как две группы цветов превращаются в оттенок волос и почему название цветка не всегда совпадает с его красителем.',
 sources:['hairDye'],tags:['Flower Dye','Spellbound Salon','Nimue','волосы','краска'],links:['plants','clothing'],related:['flower-breeding','photo-mode'],
 sections:[
  {title:'Где смешивать',paragraphs:['В Spellbound Salon у Nimue используется Flower Dye. В смесь добавляют до двух типов цветов. Их цвета задают семейство оттенка волос; внутри результата можно выбрать оттенок.']},
  {title:'Несколько ориентиров',table:{headers:['Цвета цветов','Цвет волос'],rows:[['Красный + бирюзовый','Белый'],['Красный + фиолетовый','Чёрный'],['Синий + бирюзовый','Зелёный'],['Белый + красный','Розовый']]}},
  {title:'Проверьте цвет и количество',paragraphs:['Для окрашивания используется цветовая категория предмета, а не только слово в его названии. Например, источник отдельно предупреждает о Pink Stock: его категория красителя — Purple. Требуемое число цветов зависит от качества; редкие цветы могут требоваться в меньшем количестве. Перед подтверждением посмотрите расход и предпросмотр.'],note:'Таблица содержит примеры из опубликованной схемы. Не нужно заготавливать одинаковое число обычных и редких цветов: расход у них различается.'}
 ]
});

publishArticle({
 id:'fishing-basics',title:'Рыбалка: поклёвка, вываживание и красная леска',label:'Сбор и коллекции',icon:'fish',art:'calico-koi',
 text:'Что делать после погружения поплавка и почему некоторых морских рыб нельзя вытянуть одним непрерывным удержанием.',
 sources:['fishingGuide'],tags:['Fishing Rod','рыбалка','леска','поплавок'],links:['creatures'],related:['beachcombing','omni-gallery','daily-reset'],
 sections:[
  {title:'Заброс',steps:['Выберите Fishing Rod в Tool Wheel.','Найдите тень рыбы.','Удерживайте действие удочки и настройте положение поплавка. На ПК это движение мышью, на телефоне — перетаскивание.','Дождитесь, когда рыба утопит поплавок; затем удерживайте действие, чтобы вываживать.']},
  {title:'Если леска покраснела',paragraphs:['Некоторые морские рыбы требуют нескольких подходов к натяжению. Как только леска краснеет, отпустите кнопку, чтобы ослабить её. Затем продолжайте вываживание, следя за состоянием лески. Постоянное удержание — не универсальная стратегия.']},
  {title:'Проверяйте место',paragraphs:['Если ищете конкретный вид, начните с его водоёма и времени, а не с количества забросов. Реки, низинные и горные озёра и море относятся к разным местам обитания. Новые виды отмечайте для коллекции, прежде чем расходовать весь улов на суп.'],note:'Расположение кнопок зависит от устройства и настроек управления. Ориентируйтесь на действие удочки и визуальное состояние лески.'}
 ]
});

publishArticle({
 id:'beachcombing',title:'Побережье: щипцы, подкрадывание и звёзды на берегу',label:'Сбор и коллекции',icon:'fish',art:'broken-seashell',
 text:'Как ловить осторожных береговых существ и каким инструментом собирать Shooting Stars.',
 sources:['beachGuide'],tags:['Shellfish Tongs','берег','Shooting Stars','Drifting Stars'],links:['creatures','materials'],related:['fishing-basics','omni-gallery','make-dough'],
 sections:[
  {title:'Обычный захват',paragraphs:['Выберите Shellfish Tongs в Tool Wheel. Найдите береговое существо, подойдите, наведитесь и выполните захват. Щипцы предназначены для береговых обитателей; не заменяйте ими удочку или сачок для других целей.']},
  {title:'Осторожное существо',steps:['Удерживайте действие щипцов, чтобы подкрадываться.','Приближайтесь без резкого захвата издалека.','Наведитесь на цель.','Отпустите действие, чтобы поймать её.']},
  {title:'Две находки со звёздными именами',paragraphs:['Shooting Stars ловятся сачком. Drifting Stars подбирают на побережье. Открывайте такие находки в Backpack: внутри могут быть сообщения и подарки. Название со словом Star само по себе не означает, что предмет относится к наградам островной загадки.'],note:'Здесь описана базовая техника из игровой справки. Для отдельных видов поведение может требовать дополнительных остановок или ожидания.'}
 ]
});

publishArticle({
 id:'catching-bugs',title:'Сачок и экосистемы: где искать недостающих существ',label:'Сбор и коллекции',icon:'leaf',art:'isaki',
 text:'Базовый захват насекомого и три проверки, которые полезнее случайного обхода всей планеты.',
 sources:['bugsGuide'],tags:['Insect Net','насекомые','сезон','место обитания'],links:['creatures','voyage'],related:['weather-and-snow','omni-gallery','fishing-basics'],
 sections:[
  {title:'Как пользоваться сачком',steps:['Выберите Insect Net в Tool Wheel.','Подойдите к насекомому.','Наведитесь и выполните взмах. На телефоне используется кнопка инструмента, на ПК — действие захвата.']},
  {title:'Почему вид не попадается',paragraphs:['Существа зависят от сезона, погоды и времени суток. Кроме того, разные части планеты образуют отдельные экосистемы: низинное озеро, горное озеро и водоём под водопадом не стоит считать одной и той же локацией. Сначала проверьте условия нужного вида.']},
  {title:'Сохраните новую находку',paragraphs:['Новых существ принимают у Mors через Donate Creatures. В справке описано пожертвование сразу нескольких новых видов из Backpack. Поэтому перед большой продажей загляните к нему: повторный экземпляр легче продать после того, как вид уже отмечен.'],note:'Каталог на этом сайте пока содержит подборку рыб. Эта статья расширяет справку по механике сачка, но не заявляет о полном списке насекомых в нашей базе.'}
 ]
});

publishArticle({
 id:'voyage-preparation',title:'Starsea Voyage: подготовка и план одного путешествия',label:'Путешествия',icon:'compass',art:'voyage',
 text:'Starboat, якоря, спутники и список проверок перед возвращением домой.',
 sources:['voyage','voyageText','anchorGuide'],tags:['Starsea Voyage','Star Anchor','Elsasani','Starboat'],links:['voyage','neighbors','materials'],related:['islet-health','islet-puzzles','find-resources'],
 sections:[
  {title:'Перед отправлением',steps:['Откройте путешествия по заданиям Memo.','Загляните в Loomix Mart за Star Anchors: один нужен для высадки на остров.','Проверьте запас в Backpack: официальный гайд указывает предел 10 якорей.','Подготовьте Starboat у Elsasani и пригласите соседей, чьи умения пригодятся в сборе.']},
  {title:'Плывите с целью',paragraphs:['Откройте Starsea Map и выберите направление. Для руды, растений и разных существ полезны разные острова. На нашем списке H83 можно найти остров по ресурсу, а не просматривать все карточки подряд. Проход через Star Gate может открыть другую область.']},
  {title:'Перед возвращением',paragraphs:['Осмотрите интересные объекты и подсказки взаимодействия. Материалы, сундуки и звёздные находки — разные части исследования. После поездки проверьте новые записи Omnidex и возможные пожертвования в Omni-Gallery.'],note:'Старые материалы упоминают батареи и другие версии транспорта. В этой инструкции маршрут опирается на официальный гайд декабря с Starboat и Star Anchors; спорные таблицы улучшений сюда не перенесены.'}
 ]
});

publishArticle({
 id:'islet-health',title:'Islet Depleted: почему на острове нельзя больше собирать',label:'Путешествия',icon:'leaf',art:'ginkgo',
 text:'Что означает Eco Health, как выкапывание растений влияет на Islet Index и что можно вернуть на место.',
 sources:['isletHealth'],tags:['Eco Health','Islet Index','Depleted','экология'],links:['voyage','plants'],related:['voyage-preparation','islet-puzzles'],
 sections:[
  {title:'Проверьте состояние рядом с названием',paragraphs:['Islet Index описывает экологическое состояние острова. Выкапывание растений снижает его. В справочнике перечислены состояния Flourishing, Growing, Recovering и Depleted. Это не счётчик прочности инструмента и не количество оставшихся якорей.']},
  {title:'Что делать при истощении',steps:['Посмотрите состояние в верхней части экрана.','Прекратите выкапывать оставшуюся растительность.','Посадите обратно то, что выкопали на этом острове: именно этот способ восстановления указан в справке.','Проверьте состояние перед следующей попыткой сбора.']},
  {title:'Похожее название — другая механика',paragraphs:['Eco Vitality на планете друга относится к сбору во время визита. Islet Depleted относится к острову в Starsea. Не переносите правила одного ограничения на другое.'],note:'Источник также упоминает необходимость времени на восстановление. Подтверждённого универсального таймера для каждого острова здесь нет; обещать восстановление ровно через N часов было бы неточно.'}
 ]
});

publishArticle({
 id:'islet-puzzles',title:'Загадки островов: где взять подсказку и как проверить находки',label:'Путешествия',icon:'compass',art:'voyage',
 text:'En Root Sign, Puzzle Recording и типовые действия: растения, передвижение фигур, раскопки и музыкальные плитки.',
 sources:['isletPuzzles'],tags:['En Root Sign','Puzzle Recording','Wandering Star','головоломки'],links:['voyage'],related:['islet-health','voyage-preparation'],
 sections:[
  {title:'Начните с записи путешественника',paragraphs:['Ищите En Root Sign — объект, похожий на морковку-граммофон. Действие Puzzle Recording проигрывает подсказку. Она описывает задачу именно этого острова: не нужно угадывать решение только по похожему виду площадки.']},
  {title:'Что может требоваться',steps:['Досадить нужные растения в пустые места узора.','Передвинуть фигуры на клетки подходящего цвета.','Проследить цепочку предметов и выкопать находку в конце.','Взаимодействовать с музыкальными плитками, огнём или указанным существом.']},
  {title:'Как не уйти раньше времени',paragraphs:['Перед уходом откройте Leave и проверьте Voyage Finds: там показаны звёзды и сундуки острова. При необходимости выберите Not Yet и продолжите поиски. Некоторые звёзды лежат без отдельной головоломки.'],note:'Источник одновременно содержит старые сведения об улучшениях за звёзды. Здесь используются только описанные действия загадок и проверка находок; спорные цены и батарейные улучшения исключены.'}
 ]
});

publishArticle({
 id:'invite-neighbor',title:'Как пригласить соседа в гости и поселить на планете',label:'Соседи',icon:'users',art:'manna',
 text:'Временный визит, согласие на переезд и Building Kit — три разных шага.',
 sources:['inviteGuide'],tags:['Bond 2','Bond 3','Building Kit','Mobai','заселение'],links:['neighbors','luca'],related:['gift-guide','house-upgrades','photo-mode'],
 sections:[
  {title:'Приглашение в гости',paragraphs:['По игровой справке на Bond 2 соседа можно позвать на планету через Starcove. Для приглашений существует дневной предел. Такой визит не равен постоянному заселению и не означает, что дом уже построен.']},
  {title:'Переезд',steps:['Развивайте отношения до Bond 3 и завершайте связанные задания, если они доступны.','Поговорите с соседом и выберите приглашение жить на вашей планете.','После согласия заберите его Building Kit у Mobai.','Разместите набор на подходящей площадке и дождитесь завершения строительства.']},
  {title:'Если нужного пункта нет',paragraphs:['Сначала проверьте уровень отношений и статус задания. Затем убедитесь, что вы приглашаете именно будущего жителя, а не персонажа с постоянной служебной ролью. Развитие планеты и доступные места для жителей тоже стоит проверять перед новым переездом.'],note:'Номер дня не заменяет условия Bond и строительства. Эта инструкция не обещает заселение любого персонажа сразу после первой встречи.'}
 ]
});

publishArticle({
 id:'friends-and-starlight',title:'Знакомые, друзья и Best Friends: отношения с игроками',label:'Общение',icon:'users',art:'tika',
 text:'Как устроена социальная лестница, зачем нужен Starlight и что можно делать вместе без постоянного совместного приключения.',
 sources:['socialOfficial','socialText'],tags:['Starlight','Acquaintances','Best Friends','Yoohoo','Star Notes'],links:['planets'],related:['trading-and-gifts','photo-mode','servers-and-platforms'],
 sections:[
  {title:'От знакомства к дружбе',paragraphs:['Официальный социальный гайд описывает знакомство через сканирование кодов в Galactic Bazaar. Совместное общение и взаимодействия усиливают общий Starlight, после чего отношения переходят к Friends. Для Best Friends предусмотрена отдельная церемония в Bazaar и Best Friends’ Memories.']},
  {title:'Что делать вместе',steps:['Навещать планеты и рассматривать оформление.','Поливать цветы и общаться.','Посещать Greenmarket и Trading Rack.','Собираться для фотографий или игр в Galactic Bazaar.']},
  {title:'Когда не получается встретиться одновременно',paragraphs:['Для общения существуют Yoohoo, Star Notes, реакции на MiniCorner и сообщения через Vibe Beacon. Сбор и ловля на чужой планете требуют соответствующих разрешений: сам факт знакомства не заменяет их.'],note:'Starlight между игроками и Bond с игровым соседом — разные системы. Подарок Тике не увеличивает дружбу с вашим другом-игроком.'}
 ]
});

publishArticle({
 id:'trading-and-gifts',title:'Обмен с игроками: Trading Rack и подарки на Gift Table',label:'Общение',icon:'box',art:'shop',
 text:'Что можно выставить на продажу, чем случайный подарок отличается от передачи выбранной вещи и как получить первую стойку.',
 sources:['tradingGuide'],tags:['Trading Rack','Gift Table','Friendship Surprise Box','Fella','торговля'],links:['planets','materials'],related:['friends-and-starlight','greenmarket-prices','inspo-cards'],
 sections:[
  {title:'Прямого окна обмена нет',paragraphs:['В использованной справке торговля между игроками идёт через Trading Rack. Первую стойку получают у Fella в Galactic Bazaar, затем размещают на планете. Посетители покупают выставленные материалы, культуры и существ; одежда и мебель на такую стойку не выставляются.']},
  {title:'Как работает слот',paragraphs:['В течение дня слот предназначен для одного типа предмета. Непроданный товар можно снять и вернуть, но после распродажи слот остаётся пустым до обновления. В источнике указан предел три покупки для посетителя; несколько предметов одной покупкой считаются одним действием.']},
  {title:'Подарить — не всегда выбрать содержимое',paragraphs:['Friendship Surprise Box изготавливают по изученной Inspo Card и оставляют на Gift Table у друга. Содержимое полученного Visitor’s Gift случайное. Цветы можно передавать лично. Выбранную одежду или мебель такой коробкой напрямую не пересылают.'],note:'Стойка, Greenmarket и ассортимент Glenn — разные способы покупки. Их ограничения не следует складывать в один общий лимит.'}
 ]
});

publishArticle({
 id:'house-upgrades',title:'Улучшение дома: Mobai, Dough и House Rating',label:'Стиль и декор',icon:'chair',art:'fresh-start-floral-bed',
 text:'Как спланировать бюджет дома и понять, почему следующая ступень не открывается при достаточном количестве денег.',
 sources:['housingGuide'],tags:['Loomix Homes','House Rating','дом','Mobai'],links:['furniture','materials'],related:['make-dough','planetmaker-landscaping','inspo-cards'],
 sections:[
  {title:'Где заказывать',paragraphs:['Loomix Homes открывается через разговор с Mobai. Собственный дом улучшают за Dough, а дома соседей требуют соответствующих чертежей и материалов. Это отдельные заказы.']},
  {title:'Ориентиры стоимости из справочника',table:{headers:['Дом','Dough','Указанный порог рейтинга'],rows:[['Small Cottage','1 200','Не указан'],['Charming Cottage','5 000','350'],['Bright Cottage','50 000','600'],['Cozy Villa','150 000','Не подтверждён']]}},
  {title:'Деньги есть, улучшения нет',steps:['Проверьте, что предыдущая ступень уже построена.','Прочитайте House Rating и условия заказа.','Для дома соседа проверьте наличие именно его Blueprint и требуемой древесины или смолы.']},
  {title:'Как пользоваться таблицей',paragraphs:['Это ориентир для накопления, а не замена экрану заказа. Часть исходных страниц домов всё ещё помечена как Final Beta. Формула House Rating и порог последней виллы в использованном источнике не подтверждены.'],note:'Если релизный экран отличается, используйте его цену и условия. Не покупайте лишние материалы только по старой бета-таблице.'}
 ]
});

publishArticle({
 id:'planetmaker-landscaping',title:'Перемещение домов и терраформирование: разные возможности Planetmaker',label:'Стиль и декор',icon:'planet',art:'ginkgo',
 text:'Как переставить дом, где искать убранные растения и когда открываются Cliff и Water.',
 sources:['landscapingGuide'],tags:['Planetmaker','Landscaping','Cliff','Water','перенести дом'],links:['luca','furniture'],related:['blueprints','house-upgrades','building-inspiration'],
 sections:[
  {title:'Перенести постройку',steps:['Откройте Planetmaker на телефоне и выберите Items.','Выделите дом или другую постройку.','Перетащите её на подходящее место: допустимая площадка подсвечивается зелёным.','При необходимости поверните объект и подтвердите расположение.']},
  {title:'Растения и предел нагрузки',paragraphs:['Убранные деревья, кусты и цветы ищите во вкладке Plants режима Items. Если новые объекты не размещаются, проверьте Area Load: каждая область имеет свой предел. Красное предупреждение может означать заполненную область, а не отсутствие предмета.']},
  {title:'Как открыть изменение рельефа',paragraphs:['По справочнику Landscaping открывается после Luca Arbor 23, задания о метеорном дожде, установки Stargazing Campsite и дальнейшего разговора с Mobai в Planet Landscaping Galore. После этого в Planetmaker появляются Cliff и Water.'],note:'Само наличие Items и возможности двигать дом не означает, что изменение скал и рек уже открыто.'}
 ]
});

publishArticle({
 id:'blueprints',title:'Blueprints: сохранить свою композицию и повторить чужую',label:'Стиль и декор',icon:'book',art:'furniture',
 text:'Template, Custom и Saved: как устроены чертежи оформления и почему сохранённый дизайн не выдаёт бесплатную мебель.',
 sources:['blueprintsGuide'],tags:['Blueprint','MiniCorner','Multi-Select','чертежи'],links:['furniture'],related:['planetmaker-landscaping','inspo-cards','building-inspiration'],
 sections:[
  {title:'Три вида чертежей',paragraphs:['Template — готовый шаблон. Custom — композиция, созданная игроком. Saved — сохранённые чужие чертежи. До размещения соберите предметы из Item List: чертёж описывает оформление и не заменяет необходимые вещи.']},
  {title:'Создать свою композицию',steps:['Разместите предметы в Planetmaker.','Включите Multi-Select Mode и выделите нужную группу.','Выберите Save, чтобы создать Custom Blueprint.','Поделитесь уникальным кодом или публикацией в MiniCorner.']},
  {title:'Повторить чужую',paragraphs:['Откройте детали публикации в MiniCorner и сохраните Blueprint. Найдите его во вкладке Saved; там же есть Import Blueprint для полученного кода. Размещение выполняется в Planetmaker. Открытие системы связано с развитием Decorating Skill через Vignettes.'],note:'Код Blueprint, Star Code планеты и промокод награды — разные коды. Вставлять один вместо другого бессмысленно.'}
 ]
});

publishArticle({
 id:'inspo-cards',title:'Inspo Card и InspoBox: от карточки к готовой мебели',label:'Стиль и декор',icon:'book',art:'fresh-start-cherry-bed',
 text:'Где изучить рецепт мебели, как посмотреть материалы и зачем нужен Theme Mode.',
 sources:['inspoGuide'],tags:['Inspo Card','InspoBox','DIY Bench','Theme Mode','крафт'],links:['furniture','materials'],related:['find-resources','blueprints','building-inspiration'],
 sections:[
  {title:'Карточка ещё не мебель',paragraphs:['Inspo Card содержит рецепт конкретной вещи. Откройте Backpack и изучите вдохновение с карточки. После этого можно посмотреть необходимые материалы и изготовить мебель на DIY Bench. Само получение карточки не означает получение готового предмета.']},
  {title:'Где искать изученное',steps:['Откройте InspoBox в телефоне либо Craft у DIY Bench.','Найдите предмет или набор.','Посмотрите внешний вид и условия получения.','Сверьте материалы с запасами, затем переходите к изготовлению.']},
  {title:'Собрать комнату в одном стиле',paragraphs:['Theme Mode в InspoBox помогает просматривать наборы по теме. Сначала посмотрите состав набора и выберите нужные вещи: это удобнее, чем делать все доступные предметы по очереди. Для повторного размещения целой композиции используется уже Blueprint, а не отдельная Inspo Card.'],note:'Рецепт предмета и чертёж сцены решают разные задачи: первый учит изготовлению, второй помогает расставить имеющиеся вещи.'}
 ]
});

publishArticle({
 id:'weather-and-snow',title:'Погода и снег: прогноз, полив и зимние находки',label:'Мир и события',icon:'planet',art:'drowsy-cloudlet',
 text:'Когда появляется погода, зачем проверять Weather Clock и что меняется после снегопада.',
 sources:['weatherGuide'],tags:['Weather Clock','снег','дождь','Snow Crystal','снеговики'],links:['luca','plants'],related:['daily-reset','snowfall-season','catching-bugs'],
 sections:[
  {title:'Открытие и прогноз',paragraphs:['Погодная система появляется на Luca Arbor 5. Прогноз смотрят у Weather Clock. Дождь и снег поддерживают влажность грядок, поэтому дополнительный полив в такую погоду не требуется.']},
  {title:'Снег нельзя вызвать одной кнопкой',paragraphs:['В справочнике снег описан как часть прогноза: дождитесь ожидаемого снегопада. После снежного дня покров сохраняется ещё два дня. Появляются Snow Mounds, снежки и возможность строить снеговиков. Зимние находки включают Snow Crystal и Pure Snowflake.']},
  {title:'Новые условия для коллекции',steps:['Проверьте прогноз перед поиском существа, которому нужен снег.','После снегопада осмотрите новые объекты на земле.','Для выращивания следите за фактической влажностью, а не только за временем последнего ручного полива.']},
  {title:'Освещение и погода',paragraphs:['Настройка часов рассвета и заката не равна изменению погодного прогноза. Не используйте её как обещанный способ заставить выпасть снег.'],note:'Варианты погоды и ограничения снеговиков сверяйте с текущей подсказкой. Снег на планете и дата запуска Season of Snowfall — разные условия.'}
 ]
});

publishArticle({
 id:'cooking-mastery',title:'Кулинария застряла на уровне 3: опыт, Mastery и дневной предел',label:'Кулинария',icon:'bowl',art:'grain-porridge',
 text:'Что проверить при 90/90 EXP и почему три изученных рецепта не равны трём освоенным блюдам.',
 sources:['cookingMastery'],tags:['90/90','Cooking Level 4','Mastery','Daily Proficiency limit'],links:['recipes'],related:['cooking-guide','fertilizers','make-dough'],
 sections:[
  {title:'Прочитайте все условия перехода',paragraphs:['В разобранной записи игрового процесса на Cooking 3 заполнен опыт 90/90, но условие Dishes at Mastery ещё не выполнено. На панели требуется 3/3 освоенных блюда. Просто изучить три рецепта недостаточно.']},
  {title:'Порядок проверки',steps:['Откройте требования следующего уровня.','Найдите рецепт, который ещё не достиг Mastery и для которого есть недорогие ингредиенты.','Готовьте и проверяйте именно мастерство этого блюда.','После достижения Mastery вернитесь к общему счётчику. Если нужно, выберите другое неосвоенное блюдо.']},
  {title:'Дневное ограничение',paragraphs:['При сообщении Daily Proficiency limit reached дальнейшее приготовление может не давать нужного прогресса. Продолжайте только ради другой цели: еды, задания или выгодной продажи. Появление готового блюда в рюкзаке не доказывает, что мастерство выросло.'],note:'Источник — разбор сторонней видеозаписи, а не наша проверка в игре. Если ваша панель требует другое, следуйте её условиям. Единое число приготовлений и обход дневного ограничения не подтверждены.'}
 ]
});

publishArticle({
 id:'omni-gallery',title:'Omnidex и Omni-Gallery: что сохранять для Mors',label:'Сбор и коллекции',icon:'book',art:'mors',
 text:'Как отличить запись в энциклопедии от пожертвования и где тратить полученные Omni-Vouchers.',
 sources:['galleryGuide'],tags:['Mors','Omnidex','Omni-Gallery','Giftarium','пожертвования'],links:['creatures','neighbors'],related:['catching-bugs','fishing-basics','currencies'],
 sections:[
  {title:'Найдено — не всегда пожертвовано',paragraphs:['Omnidex хранит записи коллекции. Omni-Gallery принимает существ для экспозиций. Поговорите с Mors, откройте Donate Creatures и проверьте отметки Donated и Not Donated. Обычно нужен один экземпляр каждого вида.']},
  {title:'Что приносить',steps:['Новую рыбу.','Новое насекомое.','Нового берегового обитателя.','Перед продажей или готовкой проверьте, не является ли экземпляр вашим первым для пожертвования.']},
  {title:'Награда и дальнейшее развитие',paragraphs:['За пожертвования дают Omni-Vouchers, которые расходуются в Giftarium. Часть наград связана и с этапами коллекции Omnidex. Сама галерея развивается по истории Mors; аквариум и зал насекомых не обязаны быть открыты одновременно.']},
  {title:'Предупреждение не блокирует продажу',paragraphs:['Игра может предупредить о продаже или готовке ещё не пожертвованного существа, но предупреждение не запрещает действие. Если всё-таки потратили экземпляр, вид можно поймать заново.'],note:'Подарочный стол Gift Table уже относится к Planet Station. Не ищите его среди продающихся сувениров Giftarium.'}
 ]
});

const REDEMPTION_CODES = [
 {code:'PTPL1204',reward:'Curio Sea Whistle ×10',expires:'2027-01-03T02:00:00Z',deadline:'03.01.2027, 10:00 (UTC+8)'},
 {code:'CUPTPL1204',reward:'Quartz ×1, Stone ×10, Dough ×100',expires:'2027-02-24T15:59:00Z',deadline:'24.02.2027, 23:59 (UTC+8)'},
 {code:'EB6BZW2FK4YV',reward:'Sea Whistle ×1, Lucasprout ×60',expires:'2027-02-24T15:59:00Z',deadline:'24.02.2027, 23:59 (UTC+8)'},
 {code:'PTPL1204SMURFS',reward:'Flamewood ×10, Dough ×100',expires:'2027-02-24T15:59:00Z',deadline:'24.02.2027, 23:59 (UTC+8)'},
 {code:'PTPL1204CHIITAN',reward:'Quartz ×2, Dough ×100',expires:null,deadline:'Срок не опубликован'},
 {code:'PTPL1204MUFFIN',reward:'Dough ×100, Broken Wood ×10',expires:null,deadline:'Срок не опубликован'},
 {code:'PTPL1204COZY',reward:'Quartz ×3, Lucasprout ×60',expires:'2027-02-24T15:59:00Z',deadline:'24.02.2027, 23:59 (UTC+8)'},
 {code:'PTPL1204GA',reward:'Dough ×100, Broken Wood ×10, Stone ×8',expires:null,deadline:'Срок не опубликован'}
];
publishArticle({
 id:'redemption-codes',title:'Промокоды: куда вводить и где забирать награды',label:'Мир и события',icon:'star',art:'shop',
 text:'Восемь кодов из опубликованного списка, сроки и порядок получения награды через PuffPost Box.',
 sources:['redemptionCodes'],tags:['коды','промокоды','PTPL1204','награды'],links:['materials'],related:['first-days','starsea-call'],
 sections:[
  {title:'Как активировать',steps:['Откройте Settings → Account → Redemption Code.','Введите код без лишних пробелов и подтвердите.','После сообщения об успехе откройте PuffPost Box и заберите письмо.']},
  {title:'Найденные коды',widget:'codes',paragraphs:['Список сверён с публикацией 9 декабря 2026 года. Активация на игровом аккаунте нами не проверялась. Если срок прошёл, запись ниже будет отмечена как истёкшая.']},
  {title:'Если код не приняли',paragraphs:['Проверьте написание, пробелы, срок и то, не использовали ли вы его раньше. Отсутствие опубликованной даты окончания не означает бессрочное действие. Окончательный статус сообщает игра.'],note:'Это коды наград. Они не подходят для посещения планет или импорта Blueprint.'}
 ]
});

publishArticle({
 id:'greenmarket-prices',title:'Starmigo Market: как сравнивать цены урожая',label:'Экономика',icon:'leaf',art:'corn',
 text:'Официальный инструмент для сравнения Greenmarket и посещения подходящей планеты по Star Code.',
 sources:['marketOfficial'],tags:['Starmigo Market','Greenmarket','цены','урожай','Star Code'],links:['plants','planets'],related:['make-dough','trading-and-gifts','friends-and-starlight'],
 sections:[
  {title:'Что умеет официальный инструмент',paragraphs:['В объявлении Starmigo Market перечислены текущие цены и тенденции своего Greenmarket, просмотр предложений других игроков и быстрый переход к посещению по скопированному Star Code. Это помогает выбирать место продажи урожая.']},
  {title:'Практический порядок',steps:['Проверьте, какой урожай собираетесь продавать.','Сравните свою цену с предложениями других планет.','Скопируйте Star Code подходящего игрока и перейдите к посещению.','Перед продажей ещё раз проверьте цену и доступность в игре.']},
  {title:'Если делитесь хорошей ценой',paragraphs:['В официальном сообщении отдельно просят включить доступ по Star Code, чтобы посетители могли попасть на планету. В объявлении будущие функции магазина Glenn’s Goods названы планом, поэтому наличие такого раздела в текущем инструменте здесь не обещается.'],note:'Planet Solver не получает живые рыночные котировки. Наши карточки планет содержат текст, введённый владельцем, и дату его сохранения. Ссылка ниже ведёт к официальному анонсу инструмента.'}
 ]
});

publishArticle({
 id:'snowfall-season',title:'Season of Snowfall: дата старта и подготовка к Travel Pass',label:'Мир и события',icon:'calendar',art:'drowsy-cloudlet',type:'Статья',
 text:'Что объявлено для сезона 11 декабря и почему обычный снег на планете не означает, что Travel Pass уже открыт.',
 sources:['launchChanges'],tags:['Season of Snowfall','Travel Pass','11 декабря','Snowspring Archiboo'],links:['voyage','neighbors','luca'],related:['weather-and-snow','voyage-preparation','first-days'],
 sections:[
  {title:'Когда начинается',paragraphs:['В Launch Update Overview указано 11 декабря 2026 года, 06:00 UTC+8. По Москве это 11 декабря, 01:00. На момент проверки материала, 9 декабря, сезон ещё не начался. Официального времени завершения в использованном анонсе нет.']},
  {title:'Что нужно для Travel Pass',paragraphs:['После начала сезона требуется завершить First Starsea Voyage. Формулировка анонса допускает это задание уже на втором дне, но не обещает, что оно автоматически откроется у любого игрока строго тогда. Продвигайтесь по своему Memo.']},
  {title:'Что подготовить',steps:['Пройти вступительные задания путешествий.','Сохранить якоря для планируемых высадок.','Проверить Daily Footprints и знакомство с соседями.','После старта посмотреть отдельные наградные дорожки и условия обмена в игре.']},
  {title:'Изменения сезона',paragraphs:['Объявлены три новые сюжетные главы и отдельные дорожки наград для трёх соседей. Предел обменов keepsakes повышен с 9 до 12; в награды добавлены Dough и Sea Whistles.'],note:'После наступления даты материал остаётся обзором анонса, а не отчётом об уже проверенном прохождении сезона.'}
 ]
});

publishArticle({
 id:'galaxy-choice',title:'Hexia или Taffeh: что меняется при выборе стартовой галактики',label:'Начало игры',icon:'planet',art:'ginkgo',type:'Разбор',
 text:'Ландшафт, местные растения и материалы отличаются; чужие находки не требуют начинать новый аккаунт.',
 sources:['galaxiesGuide'],tags:['Hexia','Taffeh','галактика','старт'],links:['voyage','plants','materials'],related:['first-days','servers-and-platforms','find-resources'],
 sections:[
  {title:'Два характера окружения',paragraphs:['Hexia описывается как зелёные равнины и более влажное окружение, Taffeh — как золотистые прерии и более сухой пейзаж. Различаются ранние растения, деревья и материалы. Это влияет на то, что будет удобно добывать в начале.']},
  {title:'Выбор по занятию',steps:['Для оформления посмотрите, какой ландшафт вам ближе.','Для ресурсов учитывайте местные деревья: древесина привязана к их виду.','Для коллекции планируйте путешествия и посещения других игроков, а не только обход своей планеты.']},
  {title:'Не путайте галактику и сервер',paragraphs:['Галактика — часть игрового мира. Europe, Asia и другие серверы — отдельный выбор для аккаунта и совместной игры. «Друг выбрал Taffeh» не равнозначно «друг играет на другом сервере».'],note:'Norvan и Pashah встречаются в названиях регионов и происхождении персонажей, но в использованном справочнике не указаны как два дополнительных стартовых варианта.'}
 ]
});

publishArticle({
 id:'servers-and-platforms',title:'Игра с друзьями: сервер, Star Code и устройства',label:'Общение',icon:'planet',art:'voyage',type:'Разбор',
 text:'Что договориться выбрать вместе с друзьями и какие возможности нельзя выводить только из общего HoYoverse-аккаунта.',
 sources:['platformsGuide'],tags:['Europe','Asia','America','сервер','cross-save','PC','Android','iOS'],links:['planets'],related:['friends-and-starlight','galaxy-choice','daily-reset'],
 sections:[
  {title:'Сначала договоритесь о сервере',paragraphs:['В справочнике приведены America, Asia, Europe и TW/HK/MO. Данные разделены, перенос персонажа между серверами не поддерживается. Для посещений и торговли с друзьями выбирайте один сервер заранее.']},
  {title:'Посещение по коду',paragraphs:['Star Code позволяет приглашать игроков на планету, в том числе когда владелец не в сети. Доступ зависит от настроек посещения. Если код не приводит на ожидаемую планету, сверяйте сервер и разрешения, а не только название планеты.']},
  {title:'Платформа и сохранение — отдельные вопросы',paragraphs:['Релизные платформы — PC, iOS и Android. Общий HoYoverse-аккаунт сам по себе не доказывает каждую возможную схему переноса прогресса. Использованный источник не подтверждает cross-save достаточно однозначно; здесь не даём инструкцию, основанную на предположении.'],note:'Перед сменой устройства проверьте привязку и фактический выбор персонажа в клиенте. Бета-прогресс не следует считать релизным сохранением.'}
 ]
});

publishArticle({
 id:'photo-mode',title:'Фото с соседями: камера, реакции и приглашения в кадр',label:'Соседи',icon:'users',art:'medowlyn',
 text:'Как собрать до шести соседей для снимка и где проверить доступность совместной фотографии.',
 sources:['photoGuide'],tags:['Camera','Album','фото','Bond 4','Reactions'],links:['neighbors'],related:['gift-guide','building-inspiration','friends-and-starlight'],
 sections:[
  {title:'Подготовьте кадр',paragraphs:['Откройте Camera, выберите Lens Mode и удобный угол, затем используйте Shutter. В справке фотографии сохраняются на устройство и доступны через Album. Для поз и эмоций используется список Reactions.']},
  {title:'Пригласить соседа',steps:['Развивайте Bond до уровня 4.','Откройте камеру рядом со свободным соседом.','Используйте кнопку приглашения в фото.','Через «+» выбирайте подходящие реакции; меняйте угол, пока композиция не устроит.']},
  {title:'Групповой снимок',paragraphs:['В справке указан предел до шести соседей. Значок «−» убирает выбранного персонажа из кадра. Если приглашение недоступно, проверьте отношения и то, не занят ли сосед другим действием.'],note:'Речь о совместных фото с игровыми соседями. Для встречи с другими игроками используются социальные функции и посещения.'}
 ]
});

publishArticle({
 id:'starsea-call',title:'Starsea Call: два вида свистков и смысл гарантии',label:'Стиль и декор',icon:'star',art:'realm-of-stars-ballgown',type:'Разбор',
 text:'New Curios и Seasonal Picks используют разные жетоны, а гарантированный предмет набора не равен полному набору.',
 sources:['starseaCall'],tags:['New Curios','Seasonal Picks','Curio Sea Whistle','Sea Whistle','баннеры'],links:['clothing','furniture'],related:['currencies','redemption-codes','shops'],
 sections:[
  {title:'Открытие системы',paragraphs:['Starsea Call появляется вместе с Curio Emporium в задании Miracle Parade Broadcast, связанном с первым выпуском Trixie и Kookoo. Проверьте это задание, если интерфейс призывов ещё недоступен.']},
  {title:'Что расходуется',table:{headers:['Ветка','Жетон'],rows:[['New Curios','Curio Sea Whistle'],['Seasonal Picks','Sea Whistle']]}},
  {title:'Как читать гарантию',paragraphs:['В опубликованных правилах New Curios гарантируется предмет выделенного набора в пределах десяти призывов. Это не гарантия любой конкретной вещи и не обещание полного набора за десять попыток. Для каждого баннера открывайте Curio List, Rules и History.']},
  {title:'Повторные вещи',paragraphs:['Дубликаты превращаются в валюту соответствующего обмена, например Curio Cloth или Curio Blocks. Проверяйте Redeem и стоимость недостающих вещей до следующей серии призывов.'],note:'Правила и сроки могут отличаться между баннерами. Здесь объясняется структура системы; актуальные вероятности и условия берите из Rules выбранного предложения.'}
 ]
});

publishArticle({
 id:'building-inspiration',title:'Оформление планеты: от одной комнаты к целой сцене',label:'Стиль и декор',icon:'chair',art:'fresh-start-floral-bed',type:'Статья',
 text:'Сочетайте Inspo Cards, тематические наборы и Blueprints, чтобы собирать оформление постепенно.',
 sources:['buildingOfficial','buildingText'],tags:['оформление','декор','Luca Fruits','дизайн','сцены'],links:['furniture','luca'],related:['inspo-cards','blueprints','planetmaker-landscaping'],
 sections:[
  {title:'Начните с назначения пространства',paragraphs:['Официальный строительный гайд предлагает разделить интерьер на зоны отдыха, еды, хранения и показа любимых вещей. Снаружи ту же идею можно перенести на двор, сад, пикник или место для чаепития. Это помогает выбрать предметы под занятие, а не под свободную клетку.']},
  {title:'От источника к сцене',steps:['Найдите понравившуюся вещь или набор в InspoBox.','Изучите Inspo Cards и соберите материалы для DIY Bench.','Расставьте основные предметы и добавьте дорожки, растения и небольшие детали.','Удачную композицию сохраните как Blueprint для повторного использования.']},
  {title:'Целый мир меняется отдельно',paragraphs:['Luca Fruits позволяют переоформлять элементы окружения планеты. Это другой масштаб, чем замена кресла или пола. Сначала выберите характер сцены, затем попробуйте подходящие варианты окружения.'],note:'Порядок выше — практическая редакционная рекомендация по мотивам официального гайда. Он не даёт скрытых бонусов к рейтингу и не является обязательным условием задания.'}
 ]
});

// Correct an incomplete earlier entry using the dedicated resource guide.
Object.assign(ENTRIES.find(e=>e.id==='tree-sap'), {
 where:'Рубка древесных деревьев; Travel Surprise Boxes и Starsea Voyage Surprise Chests.',
 extra:'Бамбук и кактус смолу не дают. Подробности — в гайде по древесине и смоле.',
 source:'woodGuide'
});

const QUICK_TIPS = [
 ['Красная леска — сигнал отпустить','Не удерживайте действие удочки непрерывно, когда леска становится красной.','fishing-basics'],
 ['Рубить и трясти — разные действия','Бамбук даёт Bamboo Log при рубке и Bamboo Shoot при встряхивании.','find-resources'],
 ['Смола не только из сундуков','Tree Sap встречается и при рубке древесных деревьев. Бамбук и кактус не подходят.','find-resources'],
 ['Проверьте расстояние между деревьями','Саженцам нужна хотя бы одна свободная клетка между ними.','find-resources'],
 ['Пустая клетка — место для гибрида','Сплошная клумба не оставляет места для нового цветочного ростка.','flower-breeding'],
 ['Редкий цвет может вернуться к обычному','Сохраните родителей и запас цветов перед повторными сборами.','flower-breeding'],
 ['FastGro подходит не каждому урожаю','Ускоритель не действует на культуры, созревающие за один день.','fertilizers'],
 ['Три удобрения не складываются','На растении одновременно один тип, внесение — один раз на сбор.','fertilizers'],
 ['Не собирайте всех будущих родителей','Сохраните Plump и Strange одной культуры для попытки Dreamcrown.','special-crops'],
 ['Полный EXP — ещё не новый уровень','Проверьте Dishes at Mastery и прочие условия перехода Cooking.','cooking-mastery'],
 ['Есть дневной предел мастерства','При предупреждении о лимите не тратьте продукты только ради Proficiency.','cooking-mastery'],
 ['Цена блюда не равна прибыли','Сравнивайте весь выход рецепта со стоимостью всех ингредиентов.','make-dough'],
 ['Первую находку проверьте у Mors','Предупреждение о непожертвованном существе не запрещает его продажу.','omni-gallery'],
 ['Почта — часть получения награды','Успешная активация промокода ещё требует забрать письмо в PuffPost Box.','redemption-codes'],
 ['Кровать не переводит время','Lie Down не запускает следующий игровой день.','daily-reset'],
 ['Состояние острова видно рядом с названием','При Depleted остановите выкапывание и посадите растения обратно.','islet-health'],
 ['Подсказка загадки записана на острове','Ищите En Root Sign и действие Puzzle Recording.','islet-puzzles'],
 ['Перед уходом проверьте Voyage Finds','Экран Leave помогает заметить пропущенную звезду или сундук.','islet-puzzles'],
 ['Чертёж не выдаёт готовую мебель','Для размещения Blueprint нужны предметы из Item List.','blueprints'],
 ['Inspo Card сначала нужно изучить','Получить карточку и изготовить вещь — разные этапы.','inspo-cards'],
 ['Общий аккаунт не заменяет выбор сервера','Для посещений с друзьями заранее договоритесь об одном сервере.','servers-and-platforms'],
 ['Хорошей цене нужен открытый доступ','Делясь ценой Greenmarket, включите посещение по Star Code.','greenmarket-prices'],
 ['Набор и конкретная вещь — разные гарантии','Прочитайте Rules баннера, прежде чем ожидать нужный предмет за десять призывов.','starsea-call'],
 ['Краска смотрит на цветовую категорию','Название цветка не всегда совпадает с цветом его красителя.','flower-hair-dye']
].map(([title,text,article],index)=>({id:`tip-${index+1}`,title,text,article,label:GUIDES.find(g=>g.id===article).label}));

const GUIDE_TOPICS = [...new Set(GUIDES.map(g=>g.label))];
function articleSearchText(g) {
 return [g.title,g.text,g.label,...g.tags,...g.sections.flatMap(s=>[s.title,...(s.paragraphs||[]),...(s.steps||[]),s.note||'',...(s.table?.rows.flat()||[]),...(s.widget==='codes'?REDEMPTION_CODES.flatMap(c=>[c.code,c.reward]):[])])].join(' ');
}
function articleMinutes(g) { return Math.max(1,Math.ceil(articleSearchText(g).split(/\s+/).length/160)); }
