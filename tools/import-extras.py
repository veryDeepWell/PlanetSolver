"""Supplement currency, tool and wild-plant facts with explicit provenance."""
import importlib.util
import json
import html
import re

spec=importlib.util.spec_from_file_location('catalog_import',__file__.replace('import-extras.py','import-catalog.py'))
core=importlib.util.module_from_spec(spec);spec.loader.exec_module(core)
M='https://mypetitplanet.com'
source=core.get(M+'/items/').decode()
cards={}
for part in re.split(r'<div class="collect-item"',source)[1:]:
    attrs=part.split('>',1)[0]
    name=re.search(r'<h2[^>]*>(.*?)</h2>',part,re.S)
    link=re.search(r'href="(/items/[^\"]+)"',part)
    if not name or not link:continue
    name=html.unescape(name[1]);image=re.search(r'<img[^>]+src="([^"]+)"',part.split('</a>',1)[0])
    cards[name]={'name':name,'url':M+link[1],'image':M+image[1] if image else '',**{k:html.unescape(v) for k,v in re.findall(r'data-([\w-]+)="([^"]*)"',attrs)}}

def item(en,ru,category,group,earn,spend='',status='По данным сообщества'):
    card=cards.get(en,{})
    e={'id':core.slug(en),'name':ru,'en':en,'category':category,'group':group,'where':earn,'extra':'','method':group,'source':'catalogCurrencies' if category=='currencies' and status!='Дорелизный источник' else 'catalogOther','sourceUrl':card.get('url',M+'/items/'),'checked':core.CHECKED,'image':core.image_path(card.get('image','')),'quality':{'Common':'Обычное','Rare':'Редкое','Uncommon':'Необычное','Epic':'Особое','Stellar':'Звёздное'}.get(card.get('quality'),card.get('quality','Не указано')),'colors':[],'facts':[['Статус сведений',status]],'needs':[],'uses':[]}
    if spend:e['facts'].append(['Применение',spend])
    core.ROWS.append(e)
    return e

# Concise factual acquisition/purpose pairs, with current references for active wallets.
currencies=[
 ('Dough','Монетки · Dough','Основные валюты','Продажа, Greenmarket и заказы StarDash.','Покупки у Glenn и улучшения домов.'),
 ('Footprint','Следы · Footprints','Основные валюты','Daily Footprints и цели Footprints Journal.','Товары Loomix Mart и Star Anchors.'),
 ('Lucasprout','Ростки · Lucasprouts','Основные валюты','Награды развития, коллекции, ежедневные цели и события.','Обмен на свистки Starsea Call.'),
 ('Starberry','Звёздные ягоды · Starberries','Основные валюты','Покупка за реальные деньги.','Curio Emporium и обмен на Lucasprouts.'),
 ('Bazaar Jelly','Желе базара · Bazaar Jelly','Магазинные жетоны','Активности Galactic Bazaar.','Призы в Prize Kiosk.'),
 ('Omni-Voucher','Омни-ваучер','Магазинные жетоны','Пожертвования новых существ Mors и этапы коллекции.','Мебель и одежда в Giftarium.'),
 ('Sea Whistle','Морской свисток','Starsea Call','Награды и обмен Lucasprouts.','Seasonal Picks.'),
 ('Curio Sea Whistle','Свисток диковинок','Starsea Call','Промокоды, награды и обмен Lucasprouts.','New Curios.'),
 ('Curio Cloth','Ткань диковинок','Обмен дубликатов','Повторные вещи на соответствующих баннерах New Curios.','Выбор недостающих вещей в Redeem.'),
 ('Curio Block','Блок диковинок','Обмен дубликатов','Повторные предметы мебели на соответствующих баннерах New Curios.','Обмен мебели в Redeem.'),
 ('Yarn','Пряжа','Starsea Call','Результаты призывов в соответствующей сезонной линии одежды.','Обмен на предметы сезонного набора.'),
 ('Block','Блок','Starsea Call','Результаты соответствующей сезонной линии мебели.','Обмен на мебель предложения.'),
 ('Hat-Trick Magic Ticket','Билет магического трюка','Магазинные жетоны','Получение в Prize Kiosk.','Раунд Hat-Trick Magic Wheel.'),
 ('Snowspring Archiboo','Снежный арчибу','Сезонные жетоны','Сезонные Daily Footprints в Season of Snowfall.','Keepsakes соседей в Travel Pass.')
]
for row in currencies:
    e=item(*row[:2],'currencies',*row[2:])
    e['sourceUrl']='https://gameta.gg/petit-planet/guides/gacha/' if row[2] in ('Обмен дубликатов','Starsea Call') else 'https://gameta.gg/petit-planet/guides/petit-planet-currencies/'
for en,ru in [('Miraprint','Мирапринт'),('Mirabell','Мирабелл'),('Kudos Jelly','Желе признания'),('Wandering Star','Странствующая звезда')]:
    item(en,ru,'currencies','Требует сверки версии','Название присутствует в дорелизном каталоге. Условия получения в актуальной версии здесь не подтверждены.','Назначение и доступность сверяйте по текущему клиенту.','Дорелизный источник')
e=item('Luca','Luca','currencies','Развитие планеты','Повседневные занятия на планете.','Развитие Luca Arbor.');e['image']='assets/tree.webp';e['sourceUrl']='https://petitplanetwiki.net/luca-arbor/'
e=item('Neighbor Outfit Tokens','Жетоны нарядов соседей','currencies','Магазинные жетоны','Обмен ненужной одежды и Dough.','Наряды в Neighbor Wardrobe.');e['sourceUrl']='https://gameta.gg/petit-planet/guides/petit-planet-currencies/'

tools=[
 ('Fishing Rod','Удочка','Рыбалка','Заброс к тени рыбы и вываживание; при красной леске ослабьте натяжение.'),
 ('Insect Net','Сачок','Ловля существ','Насекомые и Shooting Stars.'),
 ('Shellfish Tongs','Щипцы для моллюсков','Сбор на берегу','Захват береговых обитателей и подкрадывание.'),
 ('Mattock','Кирка-мотыга','Добыча','Деревья и месторождения: древесина, камень и руда.'),
 ('Shovel','Лопата','Пересадка и раскопки','Выкапывание и пересадка растений, земляные холмики.'),
 ('Watering Bucket','Лейка','Земледелие','Полив; выбранное удобрение можно вносить одновременно.'),
 ('Paint Roller','Малярный валик','Оформление','Работа с окрашиванием и оформлением.'),
 ('Pogo Stick','Пого-стик','Перемещение','Прыжки; точные условия получения проверьте в Memo.'),
 ('Extendable Plank','Выдвижная доска','Перемещение','Преодоление небольших разрывов; условия открытия сверяйте в игре.')
]
for en,ru,group,purpose in tools:
    e=item(en,ru,'tools',group,'Использование: '+purpose,status='Назначение из каталога инструментов');e['facts'].append(['Получение','Точный этап выдачи не подтверждён в этой подборке'])

names={
 'Frostpine Wood':'Древесина снежной сосны','Meteorite Ore':'Метеоритная руда','Wildgrass':'Дикая трава',
 'Apple Tree':'Яблоня','Avocado Tree':'Дерево авокадо','Baobab Tree':'Баобаб','Cactus':'Кактус','Dragon Blood Tree':'Драконово дерево','Fir':'Пихта','Ginkgo':'Гинкго','Mango Tree':'Манговое дерево','Plum Tree':'Сливовое дерево','Hexian Flower Tree':'Цветущее дерево Hexia','Taffean Flower Tree':'Цветущее дерево Taffeh','Welcoming Pine':'Приветственная сосна',
 'Agave Plant':'Агава','Azalea Bush':'Азалия','Bird of Paradise Bush':'Стрелиция','Desert Rose Shrub':'Пустынная роза','Gardenia Bush':'Гардения','Heavenly Bamboo Shrub':'Нандина','Shrub':'Куст',
 'Enoki Mushroom':'Эноки','King Oyster Mushroom':'Королевская вешенка','Shiitake Mushroom':'Шиитаке','Bamboo Shoot':'Побег бамбука',
 'Bamboo Brooks':'Бамбуковые ручьи','Cherry Blossom Beaches':'Пляж цветущей вишни','Crimsoncloud Cliffs':'Скалы багряных облаков','Dragonstone Reef':'Риф драконьего камня','Drowsy Cloudlet':'Сонные облака','Echoing Star Sigil':'Эхо звёздного знака','Hexia Meadows':'Луга Hexia','Iridescent Cliffs':'Радужные скалы','Luminescent Waves':'Светящиеся волны','Morning Glory Meadows':'Луга утренней славы','Mossy Reef':'Мшистый риф','Pawprint Sigil':'Знак лапки','Pinecone Constellations':'Созвездия шишек','Skywoven Plume':'Небесное перо','Snowspring Waters':'Воды снежной весны','Soaring Cranes':'Парящие журавли','Starbloom Meadows':'Звёздноцветные луга','Starlined Meadows':'Луга звёздных линий','Taffeh Meadows':'Луга Taffeh','Wing Chun Flow':'Поток вин-чун'
}
existing={'Bamboo','Broken Wood','Bamboo Log','Baobab Wood','Cactus Fiber','Dracaena Wood','Fir Wood','Flamewood','Ginkgo','Ginkgo Wood','Goldflux Ore','Iron Ore','Quartz','Raw Timber','Stone'}
for en,card in cards.items():
    if card.get('section')!='foraging' or en in existing:continue
    kind=card.get('type','');category='materials' if kind in ('Wood','Ore') or en=='Wildgrass' else 'plants'
    group='Деревья' if kind in ('Tree','Fruit Tree') else 'Кустарники' if kind=='Shrub (Type)' else 'Грибы' if kind=='Mushroom' else 'Плоды Luca' if any(k in kind for k in ('Color','Pattern','Appearance','Decoration')) else 'Дикие растения'
    if category=='materials':group='Древесина' if kind=='Wood' else 'Руда и камень' if kind=='Ore' else 'Растительные материалы'
    where='Точное место получения не указано в использованном каталоге.'
    if en=='Meteorite Ore':where='Раскопки земляных холмиков; случайная находка.'
    if en=='Frostpine Wood':where='Рубка Welcoming Pine; сверяйте доступность зимних островов.'
    if en=='Bamboo Shoot':where='Встряхивание бамбука.'
    if kind=='Mushroom':where='Дикий сбор под деревьями; вид зависит от планеты.'
    e=item(en,names.get(en,en),category,group,where,status='Дополнительная запись; источник содержит дорелизные сведения')
    if group=='Плоды Luca':e['facts'].append(['Применение',{'River Color':'Оформление рек','Beach Color':'Оформление пляжа','Cliff Appearance':'Оформление скал','Reef Color':'Оформление рифов','Cloud Decoration':'Облака','Celestial Decoration':'Звёздные украшения','Grass Color':'Цвет лугов','Grass Pattern':'Узор лугов','Wave Appearance':'Волны','Constellation Decoration':'Созвездия'}.get(kind,kind)])

for en,ru,where in [('Snow Crystal','Снежный кристалл','Сбор Snow Mounds и уборка снега.'),('Pure Snowflake','Чистая снежинка','Награды за снеговиков в снежную погоду.')]:
    e=item(en,ru,'materials','Зимние материалы',where,'Зимняя мебель и сезонное изготовление.');e['sourceUrl']='https://gameta.gg/petit-planet/guides/weather-and-snow/'
for en,ru in [('Apple','Яблоко'),('Plum','Слива'),('Mango','Манго'),('Avocado','Авокадо'),('Cactus Fruit','Плод кактуса')]:
    e=item(en,ru,'plants','Плоды деревьев','Встряхивание соответствующего плодового дерева.','Готовка и подарки.');e['sourceUrl']='https://gameta.gg/petit-planet/guides/how-to-get-tree-sap/'
for en,ru in [('Milk','Молоко'),('Egg','Яйцо'),('Meat','Мясо')]:
    e=item(en,ru,'plants','Ингредиенты','Покупка ингредиентов в Glenn’s Goods.','Готовка; запас и цену смотрите в магазине.');e['sourceUrl']='https://petitplanetwiki.net/shops/'

for en,ru,group,where,use,url in [
 ('Star Anchor','Звёздный якорь','Путешествия','Loomix Mart за Footprints.','Одна высадка Starsea Voyage расходует один якорь.','https://gameta.gg/petit-planet/guides/starsea-voyage/'),
 ('Lumia Battery','Батарея Lumia','Расходники','Точное место получения не подтверждено.','Расходник; присутствует в дорелизной базе.','https://mypetitplanet.com/items/lumia-battery/'),
 ("Neighbor's Luca",'Luca соседа','Расходники','Точное условие получения не подтверждено.','Название и доступность сверяйте по версии игры.','https://mypetitplanet.com/items/neighbors-luca/'),
 ('Color Can','Банка краски','Оформление','Точное место получения не подтверждено.','Предмет оформления; наличие в текущей версии требует проверки.','https://mypetitplanet.com/items/color-can/'),
 ('Broken Seashell','Обломок ракушки','Побережье','Сбор на берегу.','Материалы изготовления.','https://mypetitplanet.com/items/broken-seashell/'),
 ('Coral Branch','Ветка коралла','Побережье','Сбор на берегу.','Материалы изготовления.','https://mypetitplanet.com/items/coral-branch/')
]:
    if any(e['en']==en for e in core.ROWS):continue
    e=item(en,ru,'materials',group,where,use,status='Дополнительная запись; источник указан отдельно');e['sourceUrl']='https://petitplanetwiki.net/starsea-voyage/' if en=='Star Anchor' else e['sourceUrl']

core.download_images(write=False)
path=core.ROOT/'catalog-extra.js'
path.write_text('/* Supplemental factual records; generated by tools/import-extras.py. */\nconst CATALOG_EXTRA = '+json.dumps(core.ROWS,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print('Supplemental records:',len(core.ROWS),flush=True)
