"""Import cooking facts, not articles, site code or narrative descriptions."""
import concurrent.futures
import hashlib
import html
import importlib.util
import json
import pathlib
import re

ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('catalog_import',ROOT/'tools/import-catalog.py')
core=importlib.util.module_from_spec(spec);spec.loader.exec_module(core)
CACHE=ROOT/'.catalog-cache';CHECKED='2026-12-12'

def cards(kind):
    url='https://mypetitplanet.com/'+('items/' if kind=='items' else 'creatures/')
    file=CACHE/('cooking-'+kind+'.html')
    if not file.exists():file.write_text(core.get(url).decode(),'utf-8')
    result=[]
    for part in re.split(r'<div class="collect-item"',file.read_text('utf-8'))[1:]:
        attrs={k:html.unescape(v) for k,v in re.findall(r'data-([\w-]+)="([^"]*)"',part.split('>',1)[0])}
        name=re.search(r'<h2[^>]*>(.*?)</h2>',part,re.S)
        if not name:continue
        attrs['name']=html.unescape(name[1])
        eye=re.search(r'<div class="entity-card__eyebrow">(.*?)</div>',part,re.S)
        attrs['typeLabel']=html.unescape(re.sub('<[^>]+>','',eye[1])).strip().split(' · ')[-1] if eye else ''
        link=re.search(r'href="([^"]+)"',part);attrs['url']='https://mypetitplanet.com'+link[1]
        result.append(attrs)
    return result

def load_recipes(lang):
    file=CACHE/('cooking-recipes-'+lang+'.json')
    if file.exists():return json.loads(file.read_text('utf-8'))
    mods=core.discover_modules();key=('ru/' if lang=='ru' else '')+'recipes.json'
    data=core.decode_module(core.get(core.BASE+'/petit-planet/_nuxt/'+mods[key]).decode())
    file.write_text(json.dumps(data,ensure_ascii=False),'utf-8');return data

RANK={'grey':1,'blue':2,'purple':3,'gold':4,'prismatic':5,'Common':1,'Uncommon':2,'Rare':3,'Stellar':4}
master=json.loads((CACHE/'master.json').read_text('utf-8'))
item_meta={x['name']:x for x in cards('items')}
ingredients={}
def add(en,tags,rank,color=None,url='',note=''):
    ingredients[en]={'en':en,'tags':list(dict.fromkeys(tags)),'rank':rank,'color':color,'sourceUrl':url,'note':note}

# Crop identity and rarity come from harvest records, never from their appearance.
for group in master['crops']['en']['groups']:
    for crop in group['list']:
        url=core.BASE+'/petit-planet/crops/'+crop['slug']+'/'
        rawurl=core.BASE+'/petit-planet/data/crop/'+crop['slug']+'.json'
        d=core.cached_json(rawurl)
        kind={'grain':'grain','veg':'vegetable','fruit':'fruit'}[crop['gk']]
        for variant in d['harvest']+d.get('crowns',[]):
            name=variant['name'];meta=item_meta.get(name,{})
            color=next((x.lower() for x in ['Red','Green','Yellow','Blue'] if x+' '+kind.title() in meta.get('q','')),None)
            # Only ordinary produce gets independently documented colour tags.
            ordinary={'Tomato':'red','Pepper':'red','Cabbage':'green','Cucumber':'green','Carrot':'yellow','Potato':'yellow','Strawberry':'red','Dragon Fruit':'red','Blueberry':'blue','Melon':'yellow','Pineapple':'yellow','Passion Fruit':'yellow'}
            if name==crop['name']:color=color or ordinary.get(name)
            add(name,[kind,crop['slug']],RANK.get(variant.get('tag')),color,url,'Цвет необычных форм не наследуется от базовой культуры.')

for group in master['flowers']['en']['groups']:
    for row in group['list']:
        add(row['name'],['flower'],RANK.get(row.get('tag')),None,core.BASE+'/petit-planet/flowers/'+group['key']+'/')

for row in cards('creatures'):
    if row.get('kind')=='land':continue
    typ=row['typeLabel'];name=row['name'];tags=[]
    if row.get('kind')=='aquatic':
        tags=['fish','animal']
        if typ=='Freshwater Fish':tags.append('freshwater-fish')
        elif typ in ('Saltwater Fish','Coral Fish'):tags.append('saltwater-fish')
    elif row.get('kind')=='shore':
        tags=['seafood','animal']
        if typ in ('Crab','Hermit Crab') or re.search(r'\bCrab\b',name):tags.append('crab')
        if typ in ('Shellfish','Mollusk'):tags.append('shellfish')
        if typ in ('Shrimp','Crayfish','Lobster') or re.search(r'\b(Lobster|Prawn|Shrimp|Crayfish)\b',name):tags.append('shrimp-lobster')
        if typ in ('Crayfish','Lobster') or 'Lobster' in name:tags.append('lobster')
        if typ=='Sea Urchin':tags.append('sea-urchin')
    if tags:
        add(name,tags,RANK.get(row.get('quality')),None,row['url'],'Группы по классификации существ сообщества; сверяйте слот в текущей версии.')
        ingredients[name]['itemId']=row.get('slug')

for name,color in [('Apple','red'),('Plum','blue'),('Mango','yellow'),('Avocado','green'),('Cactus Fruit','yellow')]:
    add(name,['fruit',core.slug(name)],1,color,item_meta.get(name,{}).get('url','https://mypetitplanet.com/items/'))
for name in ['Enoki Mushroom','King Oyster Mushroom','Shiitake Mushroom']:
    add(name,['mushroom'],RANK.get(item_meta.get(name,{}).get('quality'),1),None,item_meta.get(name,{}).get('url','https://mypetitplanet.com/items/'))
add('Bamboo Shoot',['vegetable','bamboo-shoot'],1,'green','https://gameta.gg/petit-planet/guides/how-to-get-tree-sap/')
for name in ['Meat','Egg','Milk']:
    add(name,[name.lower(),'animal'],1,None,'https://petitplanetwiki.net/shops/','Базовый магазинный ингредиент. Более высокое качество не предполагается автоматически.')

TYPES={'Fruit':'fruit','Flower':'flower','Vegetable':'vegetable','Grain':'grain','Fish':'fish','Freshwater Fish':'freshwater-fish','Saltwater Fish':'saltwater-fish','Seafood':'seafood','Crab':'crab','Shellfish':'shellfish','Shrimp & Lobster':'shrimp-lobster','Lobster':'lobster','Sea Urchin':'sea-urchin','Mushroom':'mushroom','Produce or Meat':'animal'}
def rule(name):
    minimum=4 if name.startswith('Prime ') else 3 if name.startswith('Premium ') else 1
    plain=re.sub(r'\b(?:Premium|Prime)\s+','',name)
    color=None
    if plain=='Fruit or Flower':return {'anyOf':['fruit','flower'],'minRank':minimum,'color':None}
    match=re.match(r'(Red|Green|Blue|Yellow) (Fruit|Vegetable)$',plain)
    if match:color=match[1].lower();plain=match[2]
    tag=TYPES.get(plain,core.slug(plain))
    return {'anyOf':[tag],'minRank':minimum,'color':color}

en=load_recipes('en');ru={r['slug']:r for r in load_recipes('ru')['cards']}
detail_dir=CACHE/('cooking-'+CHECKED);detail_dir.mkdir(exist_ok=True)
def fetch(row):
    file=detail_dir/(row['slug']+'.json')
    if file.exists():return row,json.loads(file.read_text('utf-8'))
    d=json.loads(core.get(core.BASE+'/petit-planet/data/ru/recipe/'+row['slug']+'.json'))
    file.write_text(json.dumps(d,ensure_ascii=False),'utf-8');return row,d
recipes=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    for index,(row,d) in enumerate(pool.map(fetch,en['cards']),1):
        translated=ru[row['slug']];facts=d.get('facts',{})
        slots=[{'label':translated['ings'][i]['name'],'en':x['name'],'count':x.get('n',1),**rule(x['name'])} for i,x in enumerate(row['ings'])]
        recipes.append({'id':row['slug'],'name':translated['name'],'group':row['group'],'groupName':d.get('groupName',''),'chef':int(row['chef']) if str(row['chef']).isdigit() and int(row['chef'])>0 else None,'freeCooking':'free' in str(row['chef']).lower(),'appliance':{'Cooking Pot':'pot','Oven':'oven','Blender':'blender'}.get(row['cookware']),'applianceName':translated['cookware'],'slots':slots,'energy':facts.get('energy'),'seconds':facts.get('seconds'),'sell':facts.get('sell'),'keeps':facts.get('keeps'),'taste':facts.get('taste'),'effects':[{'name':x['name'],'chance':x.get('chance')} for x in d.get('effects',[])],'mastery':[{k:x.get(k) for k in ['level','name','from','star1','star2','extra_price']} for x in d.get('levels',[])],'proficiency':d.get('prof',{}),'acquisition':[x['head'] for x in d.get('ways',[]) if x.get('head')],'sourceUrl':core.BASE+'/petit-planet/recipes/'+row['slug']+'/','checked':CHECKED})
        if index%40==0:print('Recipe details',index,flush=True)

# Exact ingredient pools from the public 1.0.0 configuration reference.
# Read JSON facts only; neither its prose nor its interface code is imported.
def load_eligibility():
    file=CACHE/'cooking-dex-data.json'
    if file.exists():return json.loads(file.read_text('utf-8'))
    index=core.get('https://petitplanetdex.com/guides/recipes').decode()
    url=re.search(r'<script id="recipe-dataset"[^>]+data-src="([^"]+)"',index)[1]
    request=core.urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0','Referer':'https://petitplanetdex.com/'})
    with core.urllib.request.urlopen(request,timeout=25) as response:data=json.loads(response.read())
    file.write_text(json.dumps(data,ensure_ascii=False),'utf-8');return data

dex=load_eligibility()
norm=lambda text:re.sub('[^a-z0-9]','',text.lower())
existing={norm(i['en']):i for i in ingredients.values()}
exact={}
for key,item in dex['ingredients'].items():
    prior=existing.get(norm(item['name']),{})
    exact[key]={**prior,'en':prior.get('en',item['name']),'tags':[],'color':None,'rank':{'Purple':3,'Gold':4}.get(item.get('quality'),prior.get('rank',1)),'sell':item.get('price'),'sourceUrl':'https://petitplanetdex.com/guides/recipes','note':'Теги и допустимые замены по опубликованной конфигурации 1.0.0; не проверено в игровом клиенте.'}

pool_names=[[exact[key]['en'] for key in pool if key in exact] for pool in dex['pools']]
type_map={norm(key):value for key,value in TYPES.items()}
type_map.update({'shrimp':'shrimp-lobster','chili':'pepper','animalingredient':'animal'})
ru_types={'fruit':'Фрукты','flower':'Цветы','vegetable':'Овощи','grain':'Злаки','fish':'Рыба','freshwater-fish':'Пресноводная рыба','saltwater-fish':'Морская рыба','seafood':'Морепродукты','crab':'Краб','shellfish':'Моллюски','shrimp-lobster':'Креветки и раки','lobster':'Лобстер','sea-urchin':'Морской ёж','mushroom':'Грибы','animal':'Животный ингредиент','apple':'Яблоко','plum':'Слива','mango':'Манго','avocado':'Авокадо','cactus-fruit':'Плод кактуса','bamboo-shoot':'Побег бамбука','rice':'Рис','wheat':'Пшеница','corn':'Кукуруза','meat':'Мясо','egg':'Яйцо','milk':'Молоко','tomato':'Помидор','carrot':'Морковь','potato':'Картофель','cabbage':'Капуста','cucumber':'Огурец','eggplant':'Баклажан','pepper':'Перец','garlic':'Чеснок','melon':'Дыня','pineapple':'Ананас','strawberry':'Клубника','dragon-fruit':'Питайя','blueberry':'Черника','passion-fruit':'Маракуйя'}
def exact_rule(slot):
    name=slot['name'];match=re.match('(Red|Green|Blue|Yellow) (fruit|vegetable)$',name,re.I)
    color=match[1].lower() if match else None
    name=match[2] if match else name
    tag=type_map.get(norm(name),core.slug(name))
    tags=['fruit','flower'] if name=='Fruit or Flower' else ['plant','animal'] if name=='Plant ingredient or Animal ingredient' else [tag]
    if len(tags)==1:
        for key in dex['pools'][slot['pool']]:
            if key in exact:
                exact[key]['tags'].append(tag)
                if color:exact[key]['color']=color
    label='Фрукты или цветы' if name=='Fruit or Flower' else 'Растительный или животный ингредиент' if len(tags)>1 else ru_types.get(tag,name)
    if color:label={'red':'Красный','green':'Зелёный','blue':'Синий','yellow':'Жёлтый'}[color]+' · '+label.lower()
    quality=slot.get('quality')
    if quality:label+=' · '+{'Purple':'фиолетовое качество','Gold':'золотое качество'}.get(quality,quality)
    return {'en':slot['name'],'label':label,'count':1,'anyOf':tags,'color':color,'minRank':{'Purple':3,'Gold':4}.get(quality,1),'exactRank':{'Purple':3,'Gold':4}.get(quality),'allowedPool':slot['pool']}

# Accumulate category/colour membership from every pool, including rare forms.
for row in dex['recipes']:
    for slot in row['slots']:exact_rule(slot)
dex_recipes={norm(r['name']):r for r in dex['recipes']}
for recipe in recipes:
    # Match the English record, because translated names are editorial.
    en_row=next(r for r in en['cards'] if r['slug']==recipe['id'])
    source=dex_recipes.get(norm(en_row['name']))
    if not source:continue
    slots=[]
    for raw in source['slots']:
        slot=exact_rule(raw)
        prior=next((s for s in slots if s['allowedPool']==slot['allowedPool'] and s['en']==slot['en'] and s.get('exactRank')==slot.get('exactRank')),None)
        if prior:prior['count']+=1
        else:slots.append(slot)
    recipe.update(slots=slots,energy=source.get('energy',recipe['energy']),sell=source.get('price',recipe['sell']),chef=int(source['level']) if str(source.get('level')).isdigit() and int(source['level'])>0 else recipe['chef'],eligibilitySource='https://petitplanetdex.com/guides/recipes',eligibilityVersion='1.0.0',effectInfo={k:source.get(k) for k in ['effectFamily','effectTier','effectSeconds','effectUses']})

for item in exact.values():item['tags']=list(dict.fromkeys(item['tags']))
data={'checked':CHECKED,'ingredients':list(exact.values()),'recipes':recipes,'pools':pool_names}
(ROOT/'cooking-data.js').write_text('/* Factual cooking snapshot. Sources and generation: tools/import-cooking.py. */\nconst COOKING_DATA = '+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n','utf-8')
print('Cooking:',len(exact),'ingredients,',len(recipes),'recipes;',sum('eligibilitySource' in r for r in recipes),'with exact 1.0.0 pools',flush=True)

