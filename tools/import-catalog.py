"""Import factual catalogue fields from publicly served, bilingual game-data modules.

No remote JavaScript is executed. Descriptions, articles, layouts and UI code are
not copied. The literal parser accepts data only and rejects executable syntax.
"""
import concurrent.futures
import hashlib
import html
import json
import pathlib
import re
import time
import urllib.request
import urllib.error
import argparse

ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = 'https://gameta.gg'
CHECKED = '2026-12-09'
HEADERS = {'User-Agent': 'Mozilla/5.0 (PlanetSolver catalogue research)'}


def get(url):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=25) as response:
                return response.read()
        except Exception as error:
            if isinstance(error,urllib.error.HTTPError) and error.code in (400,403,404):raise
            if attempt==2: raise
            time.sleep(1+attempt)


def cached_json(url):
    cache=ROOT/'.catalog-cache'
    cache.mkdir(exist_ok=True)
    file=cache/(hashlib.sha256(url.encode()).hexdigest()+'.json')
    if file.exists(): return json.loads(file.read_text(encoding='utf-8'))
    data=json.loads(get(url))
    file.write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
    return data


class LiteralParser:
    def __init__(self, source):
        self.source, self.pos = source, 0

    def space(self):
        while self.pos < len(self.source) and self.source[self.pos].isspace():
            self.pos += 1

    def take(self, expected):
        self.space()
        if not self.source.startswith(expected, self.pos):
            raise ValueError(f'Expected {expected!r} at {self.pos}')
        self.pos += len(expected)

    def string(self):
        quote = self.source[self.pos]
        self.pos += 1
        out = []
        while self.pos < len(self.source):
            c = self.source[self.pos]
            self.pos += 1
            if c == quote:
                return ''.join(out)
            if quote == '`' and c == '$' and self.source[self.pos:self.pos+1] == '{':
                raise ValueError('Template interpolation is not data')
            if c == '\\':
                c = self.source[self.pos]
                self.pos += 1
                if c in ('u', 'x'):
                    n = 4 if c == 'u' else 2
                    out.append(chr(int(self.source[self.pos:self.pos+n], 16)))
                    self.pos += n
                elif c == '\n':
                    continue
                else:
                    out.append({'n':'\n','r':'\r','t':'\t','b':'\b','f':'\f','v':'\v','0':'\0'}.get(c,c))
            else:
                out.append(c)
        raise ValueError('Unterminated string')

    def value(self):
        self.space()
        c = self.source[self.pos]
        if c in ('"', "'", '`'):
            return self.string()
        if self.source.startswith('JSON.parse(', self.pos):
            self.take('JSON.parse(')
            value = self.value()
            self.take(')')
            return json.loads(value)
        if c in '{[':
            self.pos += 1
            result = {} if c == '{' else []
            end = '}' if c == '{' else ']'
            self.space()
            while not self.source.startswith(end, self.pos):
                if c == '{':
                    self.space()
                    if self.source[self.pos] in ('"', "'", '`'):
                        key = self.string()
                    else:
                        match = re.match(r'[A-Za-z_$][\w$]*', self.source[self.pos:])
                        if not match:
                            raise ValueError('Invalid data key')
                        key = match[0]
                        self.pos += len(key)
                    self.take(':')
                    result[key] = self.value()
                else:
                    result.append(self.value())
                self.space()
                if self.source.startswith(end, self.pos):
                    break
                self.take(',')
                self.space()
            self.take(end)
            return result
        for token, value in [('null',None),('true',True),('false',False),('!0',True),('!1',False)]:
            if self.source.startswith(token, self.pos):
                self.pos += len(token)
                return value
        match = re.match(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?', self.source[self.pos:])
        if not match:
            raise ValueError(f'Non-data syntax at {self.pos}: {self.source[self.pos:self.pos+35]}')
        self.pos += len(match[0])
        return json.loads(match[0])


def decode_module(source):
    match = re.match(r'(?:var|const|let)\s+(\w+)\s*=', source)
    if not match:
        raise ValueError('Not a standalone data module')
    parser = LiteralParser(source[match.end():])
    data = parser.value()
    remainder = parser.source[parser.pos:]
    if not re.fullmatch(r';export\{\w+ as default\};?\s*', remainder):
        raise ValueError('Unexpected executable module content')
    return data


def discover_modules():
    page = get(BASE+'/petit-planet/clothes/').decode()
    paths = list(dict.fromkeys(re.findall(r'(?:src|href)="([^"]+\.js)"', page)))
    for path in paths:
        source = get(BASE+path).decode()
        if '../data/flowers.json' in source:
            return dict(re.findall(r'"\.\./data/([^"]+\.json)".*?import\(`\./([^`]+)`\)', source))
    raise ValueError('Public catalogue module index not found')


def load_datasets():
    cache=ROOT/'.catalog-cache'/'master.json'
    if cache.exists(): return json.loads(cache.read_text(encoding='utf-8'))
    modules = discover_modules()
    names = ['flowers','clothes','fauna','furniture','crops','recipes','materials','breeding','neighbors','outfits']
    jobs = [(name,lang,modules[lang+name+'.json']) for name in names for lang in ('','ru/')]
    def load(job):
        name,lang,module = job
        return name,lang,decode_module(get(BASE+'/petit-planet/_nuxt/'+module).decode())
    result = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        for name,lang,data in pool.map(load,jobs):
            result.setdefault(name,{})['ru' if lang else 'en'] = data
    cache.parent.mkdir(exist_ok=True)
    cache.write_text(json.dumps(result,ensure_ascii=False),encoding='utf-8')
    return result


QUALITY={'grey':'Обычное','blue':'Необычное','purple':'Редкое','gold':'Особое','prismatic':'Чудесное'}
KIND={'fish':'Рыбы','bug':'Насекомые','shore':'Береговые существа'}
ROWS=[]
IMAGES={}
DETAIL_FAILURES=[]


def slug(name):return re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
def clean(value):return re.sub(r'<[^>]+>','',str(value or '')).strip().rstrip('.')
def image_path(remote):
    if not remote:return 'assets/item-placeholder.svg'
    if remote.startswith('/'):
        remote=BASE+'/petit-planet/_ipx/q_80&fit_inside&s_180x180'+remote
    name=hashlib.sha256(remote.encode()).hexdigest()[:20]+'.webp'
    local='assets/catalog/'+name
    IMAGES[local]=remote
    return local


def base(category,en,ru,group,url,source):
    return {'id':en.get('slug') or slug(en['name']),'category':category,'name':clean(ru.get('name') or en['name']),'en':en['name'],'group':group,'where':'Источник получения уточняется.','extra':'','source':source,'sourceUrl':url,'checked':CHECKED,'image':image_path(en.get('icon') or en.get('pic') or en.get('art') or en.get('head')),'quality':QUALITY.get(en.get('tag'),'Не указано'),'colors':[],'facts':[],'needs':[],'uses':[]}


def grouped(data,key='groups'):
    return [(g,row) for g in data.get(key,[]) for row in g.get('list',[])]


def detail_jobs(data):
    jobs=[]
    for _,row in grouped(data['furniture']['en'],'kinds'):jobs.append(('furn',row['slug']))
    for k,g in data['fauna']['en']['kinds'].items():
        for _,row in grouped(g):jobs.append((k,row['slug']))
    for _,row in grouped(data['crops']['en']):jobs.extend([('crop',row['slug']),('crop-en',row['slug'])])
    for row in data['recipes']['en']['cards']:jobs.append(('recipe',row['slug']))
    jobs=list(dict.fromkeys(jobs)); result={}
    def fetch(job):
        kind,key=job
        dataset='crop' if kind=='crop-en' else kind
        lang='' if kind=='crop-en' else 'ru/'
        try:return job,cached_json(BASE+f'/petit-planet/data/{lang}{dataset}/{key}.json')
        except Exception as error:return job,{'_error':str(error)}
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        for i,(job,value) in enumerate(pool.map(fetch,jobs),1):
            result[job]=value
            if '_error' in value:DETAIL_FAILURES.append({'kind':job[0],'slug':job[1],'error':value['_error']})
            if i%100==0:print(f'Details {i}/{len(jobs)}',flush=True)
    return result


def transform(data,details):
    # Flowers: identity, colour, dye consumption and possible breeding parents.
    ruFlowers={g['key']:g for g in data['flowers']['ru']['groups']}
    parents={}
    for sp in data['breeding']['en']['species']:
        for tree in sp['trees']:
            for child in tree['nodes']:
                if child['y']==0:continue
                for x1,y1,x2,y2 in tree['lines']:
                    if y1!=y2 or y1!=child['y']-16:continue
                    nodes=[n for n in tree['nodes'] if n['y']==child['y']-122 and min(x1,x2)<=n['x']<=max(x1,x2)]
                    if len(nodes)==2:parents.setdefault(child['name'],[]).append([n['name'] for n in nodes])
    starter={'lily':'Hexia','daisy':'Hexia','mooncycle-rose':'Hexia','king-protea':'Taffeh','amaryllis':'Taffeh','sunflower':'Taffeh'}
    for group in data['flowers']['en']['groups']:
        translated=ruFlowers[group['key']]
        for i,row in enumerate(group['list']):
            ru=translated['list'][i];e=base('flowers',row,ru,translated['head'],BASE+'/petit-planet/flowers/'+row['sp']+'/','catalogFlowers')
            e.update(sell=row['sell'],colors=[x['name'] for x in ru['dye']],dyeNeed=row['need'],species=translated['head'],parents=[list(p) for p in dict.fromkeys(tuple(sorted(pair)) for pair in parents.get(row['name'],[]))])
            e['facts']=[['Вид',translated['head']],['Цвет для окрашивания',', '.join(e['colors'])],['Расход для Flower Dye',str(row['need'])],['Продажа, Dough',str(row['sell'])]]
            if e['parents']:e['where']='Скрещивание цветов этого вида; комбинации родителей указаны в карточке.';e['method']='Скрещивание'
            elif row['tag']=='grey' and group['key'] in starter:e['where']=f'Базовая окраска. Семена у Glenn в галактике {starter[group["key"]]}.';e['method']='Семена'
            else:e['where']='Растения и скрещивание этого вида; точная комбинация или место семян не указаны в опубликованной таблице.';e['method']='Уточняется'
            if ru.get('crown'):e['facts'].append(['Цвет для Crown',ru['crown']['name']])
            ROWS.append(e)
    # Clothing: use per-piece shop currency, not the global Dough assumption.
    ruCards={r['slug']:r for r in data['clothes']['ru']['cards']}
    for row in data['clothes']['en']['cards']:
        ru=ruCards[row['slug']];w=ru['where'];e=base('clothing',row,ru,ru['tab'],BASE+'/petit-planet/clothes/'+row['slug']+'/','catalogClothing')
        e.update(method=w.get('text') or 'Уточняется',quality=ru['q'],colors=[x.strip() for x in ru['look'].split(' · ')[:-1]],price=float(re.sub('[^0-9.]','',str(w['price']))) if re.sub('[^0-9.]','',str(w['price'])) else None,currency=row['where'].get('cur') or '',set=ru.get('set') or '')
        e['where']=w.get('text') or 'Способ получения не указан в каталоге.'
        e['facts']=[['Тип',ru['tab']],['Редкость',ru['q']],['Стиль',ru['style']],['Цвет / материал',ru['look']]]
        if e['price'] is not None:e['facts'].append(['Цена покупки',str(w['price'])+' '+e['currency']])
        if e['set']:e['facts'].append(['Набор',e['set']])
        ROWS.append(e)
    # Furniture: enrich every piece with factual crafting/shop fields.
    ruRows={r['slug']:r for _,r in grouped(data['furniture']['ru'],'kinds')}
    for _,row in grouped(data['furniture']['en'],'kinds'):
        ru=ruRows[row['slug']];d=details.get(('furn',row['slug']),{});e=base('furniture',row,ru,ru['kind'],BASE+'/petit-planet/furniture/'+row['slug']+'/','catalogFurniture')
        e.update(colors=ru['colors'],method={'craft':'Изготовление','buy':'Покупка','other':'Другой источник'}[row['how']],price=d.get('buy',{}).get('price') if isinstance(d.get('buy'),dict) else row['price'],sell=d.get('sell'),set=d.get('set',''),size=d.get('size') or row['size'])
        ways=[]
        for way in d.get('ways',[]):
            if way['k']=='craft':e['needs']=[{'name':clean(x['name']),'count':x['n']} for x in way['mats']];ways.append('Изготовление на DIY Bench')
            elif way['k']=='source':ways.append(('Чертёж: ' if d.get('craftRecipe') else '')+clean(way.get('text','')))
            elif way['k']=='buy':ways.append(clean(way.get('shop') or way.get('text') or 'Покупка'))
        e['where']='; '.join(dict.fromkeys(filter(None,ways))) or {'craft':'Изготовление на DIY Bench. Состав рецепта пока не указан.','buy':'Покупка; конкретную витрину проверьте на странице предмета.','other':'Источник получения не указан в каталоге.'}[row['how']]
        e['facts']=[['Тип',ru['kind']],['Редкость',e['quality']],['Цвета',', '.join(e['colors'])]]
        if e['set']:e['facts'].append(['Набор',e['set']])
        if e['size']:e['facts'].append(['Размер',' × '.join(map(str,e['size'])) if isinstance(e['size'],list) else str(e['size'])])
        if d.get('materials'):e['facts'].append(['Материалы',', '.join(d['materials'])])
        if e['price'] is not None:e['facts'].append(['Цена покупки, Dough',str(e['price'])])
        if e['sell'] is not None:e['facts'].append(['Продажа, Dough',str(e['sell'])])
        e['facts'].append(['Можно перекрасить','Да' if d.get('dyeable') else 'Нет / не отмечено'])
        ROWS.append(e)
    # Creatures: keep time, seasons, weather and region as independent facts.
    for kind,kindData in data['fauna']['en']['kinds'].items():
        ruRows={r['slug']:r for _,r in grouped(data['fauna']['ru']['kinds'][kind])}
        for group,row in grouped(kindData):
            ru=ruRows[row['slug']];route={'fish':'fish','bug':'bugs','shore':'shore-creatures'}[kind];d=details.get((kind,row['slug']),{});e=base('creatures',row,ru,KIND[kind],BASE+f'/petit-planet/{route}/{row["slug"]}/','catalogCreatures')
            e.update(method={'fish':'Рыбалка','bug':'Сачок','shore':'Сбор на побережье'}[kind],sell=row['price'],time=ru['time'],season=['Весна','Лето','Осень','Зима'] if all(row['sea']) else [n for n,v in zip(['Весна','Лето','Осень','Зима'],row['sea']) if v])
            e['facts']=[[f['label'],clean(f['v'])] for f in d.get('facts',[]) if clean(f.get('v'))]
            e['season']=[n for n,v in zip(['Весна','Лето','Осень','Зима'],d.get('sea',row['sea'])) if v]
            e['time']=d.get('time') or ru['time']
            facts=dict(e['facts']);e['region']=facts.get('Регион','Не указан');e['weather']=facts.get('Погода','Не указана')
            if not e['facts']:e['facts']=[['Время',ru['time']],['Сезоны',', '.join(e['season'])],['Продажа, Dough',str(row['price'])]]
            e['where']=e['method']+' · '+facts.get('Место обитания',data['fauna']['ru']['kinds'][kind]['groups'][kindData['groups'].index(group)]['head'])+'. '+e['time']+'. '+e['region']+'.'
            ROWS.append(e)
    # Crops and seeds, including grade variants and crowns.
    ruCrops={r['slug']:r for _,r in grouped(data['crops']['ru'])}
    for group,row in grouped(data['crops']['en']):
        ru=ruCrops[row['slug']];d=details.get(('crop',row['slug']),{});den=details.get(('crop-en',row['slug']),{});url=BASE+'/petit-planet/crops/'+row['slug']+'/'
        e=base('plants',row,ru,{'grain':'Злаки','veg':'Овощи','fruit':'Фрукты'}[row['gk']],url,'catalogPlants');e.update(method='Выращивание',sell=row['plain'],quality='Базовый урожай')
        e['where']='Выращивание на грядках. '+('Семена: Farming '+str(row['level'])+'.' if row['level'] else 'Уровень открытия семян не указан.')
        e['facts']=[[f['label'],clean(f['v'])+(' '+f['coin'] if f.get('coin') else '')] for f in d.get('facts',[])]
        ROWS.append(e)
        if d.get('seed'):
            seed=base('plants',{'name':den.get('seed',{}).get('name',row['name']+' Seeds'),'icon':d['seed']['icon']},d['seed'],'Семена',url,'catalogPlants');seed['method']='Семена';seed['where']='Семена культуры: условия покупки приведены в характеристиках.';seed['facts']=e['facts'];ROWS.append(seed)
        for field in ('harvest','crowns'):
            for i,variant in enumerate(d.get(field,[])):
                ev=den.get(field,[])[i] if i<len(den.get(field,[])) else None
                if not ev or variant.get('kk')=='normal':continue
                v=base('plants',ev,variant,'Варианты урожая' if field=='harvest' else 'Королевский урожай',url,'catalogPlants');v.update(method='Выращивание',sell=variant.get('sell'),crop=ru['name'])
                v['where']='Выращивание '+ru['name']+'. '+{'stunted':'Ослабленный урожай.','strange':'Смешанная посадка повышает шанс Strange.','plump':'Групповая посадка одинаковой культуры повышает шанс Plump.','dreamcrown':'Соседство созревших Plump и Strange одной культуры.'}.get(variant.get('kk'),'Условия Crown зависят от окружения.')
                v['facts']=[['Культура',ru['name']],['Продажа, Dough',str(variant.get('sell','—'))]]
                if variant.get('market'):v['facts'].append(['Диапазон Greenmarket из каталога',' – '.join(map(str,variant['market']))+' Dough'])
                if variant.get('need'):v['facts'].append(['Соседних объектов нужного цвета',str(variant['need'])])
                if variant.get('cols'):v['colors']=[x['name'] for x in variant['cols']];v['facts'].append(['Цвета окружения',', '.join(v['colors'])])
                if variant.get('ex'):v['facts'].append(['Примеры окружения',', '.join(x['name'] for x in variant['ex'])])
                ROWS.append(v)
    # Dishes: ingredient facts only; no imported lore or descriptive paragraphs.
    ruRecipes={r['slug']:r for r in data['recipes']['ru']['cards']}
    for row in data['recipes']['en']['cards']:
        ru=ruRecipes[row['slug']];d=details.get(('recipe',row['slug']),{});e=base('recipes',row,ru,ru['type'],BASE+'/petit-planet/recipes/'+row['slug']+'/','catalogRecipes')
        e['needs']=[{'name':x['name'],'en':row['ings'][i]['name'],'count':x.get('n',1)} for i,x in enumerate(ru['ings'])];e['method']=ru['cookware'] or 'Прибор уточняется';e['where']=' + '.join(x['name']+' ×'+str(x['count']) for x in e['needs'])
        e['facts']=[['Прибор',ru['cookware'] or 'Не указан'],['Уровень Chef',str(ru['chef']) if ru['chef'] else 'Не указан'],['Эффект',ru['fx']['name'] if ru.get('fx') else 'Не указан']]
        facts=d.get('facts',{})
        if isinstance(facts,dict):
            for key,label in [('energy','Восстановление Strength'),('seconds','Приготовление, секунд'),('taste','Вкус'),('sell','Продажа, Dough'),('keeps','Срок хранения, дней')]:
                if facts.get(key) is not None:e['facts'].append([label,str(facts[key])])
            e['sell']=facts.get('sell')
        e['acquisition']=[clean(x['head']) for x in d.get('ways',[]) if x.get('head')]
        if e['acquisition']:e['facts'].append(['Как открыть рецепт','; '.join(e['acquisition'])])
        for effect in d.get('effects',[]):
            if effect.get('chance') is not None:e['facts'].append(['Вероятность эффекта '+effect['name'],str(effect['chance'])+'%'])
        ROWS.append(e)
    # Materials retain only acquisition facts, sell prices and crafting links.
    ruMaterials={r['slug']:r for _,r in grouped(data['materials']['ru'])}
    for group,row in grouped(data['materials']['en']):
        ru=ruMaterials[row['slug']];e=base('materials',row,ru,{'Logging':'Древесина','Mining':'Руда и камень','Beach Foraging':'Побережье','Travel Surprise Boxes':'Путешествия'}.get(group['head'],group['head']),BASE+'/petit-planet/materials/','catalogMaterials');e['method']=e['group'];e['where']='; '.join(ru['where']);e['sell']=row['sell'];e['facts']=[['Продажа, Dough',str(row['sell'])],['Рецептов мебели',str(len(row.get('furn',[])))]];e['uses']=[{'name':x['name'],'en':row['furn'][i]['name']} for i,x in enumerate(ru.get('furn',[]))];ROWS.append(e)
    # All published outfit sets, with real links to their component items.
    ruSets={r['slug']:r for g in data['outfits']['ru']['groups'] for r in g['sets']}
    for group in data['outfits']['en']['groups']:
        for row in group['sets']:
            ru=ruSets[row['slug']];e=base('clothing',row,ru,'Наборы одежды',BASE+'/petit-planet/outfits/'+row['slug']+'/','catalogOutfits');e['id']='outfit-'+row['slug'];e['method']=ru['where']['text'];e['where']=ru['where']['text'];e['facts']=[['Предметов в наборе',str(row['n'])],['Редкость',ru['q']]];e['parts']=[{'name':n,'en':row['find'][i]} for i,n in enumerate(ru['find'])]
            if row.get('ends'):e['facts'].append(['Конец предложения по источнику',row['ends']]);e['eventEnds']=row['ends']
            ROWS.append(e)
    # Neighbors: keep stable IDs already used by the site.
    ruN={r['slug']:r for r in data['neighbors']['ru']['list']}
    for row in data['neighbors']['en']['list']:
        ru=ruN[row['slug']];e=base('neighbors',row,ru,row.get('galaxy') or 'Другие регионы',BASE+'/petit-planet/neighbors/'+row['slug']+'/','catalogNeighbors');e['where']='Любимые подарки: '+', '.join(x['name'] for x in ru.get('loves',[]));e['facts']=[['День рождения',ru['bday']['long']],['Планета',ru.get('planet','')],['Прозвище',ru.get('nick','')]];e['parts']=[{'name':x['name'],'en':row.get('loves',[])[i]['name']} for i,x in enumerate(ru.get('loves',[]))];ROWS.append(e)
    roles={'glenn':'Glenn’s Goods: семена, мебель и одежда.','mors':'Omni-Gallery: пожертвования существ и коллекция.','mobai':'Развитие лагеря и жилищные услуги Loomix Homes.','elsasani':'Подготовка Starboat и путешествия Starsea Voyage.','trixie':'Передачи и открытие сервисов Curio Emporium.'}
    ruTown={r['slug']:r for r in data['neighbors']['ru']['town']}
    for row in data['neighbors']['en']['town']:
        ru=ruTown[row['slug']];e=base('neighbors',row,ru,'Персонажи',BASE+'/petit-planet/neighbors/'+row['slug']+'/','catalogNeighbors');e['where']=roles.get(row['slug'],'Сюжетный персонаж.');e['facts']=[['День рождения',ru['bday']['long']],['Роль','Постоянный персонаж; не приглашается как обычный житель']];ROWS.append(e)


def write_catalog():
    ids=set()
    for row in ROWS:
        if row['id'] in ids:raise ValueError('Duplicate ID '+row['id'])
        ids.add(row['id'])
    manifest={'checked':CHECKED,'entries':len(ROWS),'counts':{k:sum(r['category']==k for r in ROWS) for k in sorted({r['category'] for r in ROWS})},'images':len(IMAGES),'detailFailures':DETAIL_FAILURES}
    (ROOT/'catalog-data.js').write_text('/* Factual catalogue snapshot; provenance and import method: tools/import-catalog.py. */\nconst CATALOG_SNAPSHOT = '+json.dumps(ROWS,ensure_ascii=False,separators=(',',':'))+';\nconst CATALOG_MANIFEST = '+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
    (ROOT/'catalog-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(manifest,ensure_ascii=False),flush=True)


def download_images(write=True):
    target=ROOT/'assets'/'catalog';target.mkdir(exist_ok=True)
    def download(job):
        local,remote=job;file=ROOT/local
        if file.exists() and file.stat().st_size>100:return None
        try:
            data=get(remote)
            if not(data[:4]==b'RIFF' or data[:3]==b'\xff\xd8\xff' or data[:8]==b'\x89PNG\r\n\x1a\n'):raise ValueError('Not an image')
            file.write_bytes(data);return None
        except Exception as error:return {'image':local,'error':str(error)}
    failures=[]
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        for i,result in enumerate(pool.map(download,IMAGES.items()),1):
            if result:failures.append(result)
            if i%150==0:print(f'Images {i}/{len(IMAGES)}',flush=True)
    for row in ROWS:
        if row['image'] in {f['image'] for f in failures}:row['image']='assets/item-placeholder.svg'
    if write:write_catalog()
    print('Image failures: '+json.dumps(failures,ensure_ascii=False),flush=True)


if __name__ == '__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--no-images',action='store_true');args=parser.parse_args()
    datasets=load_datasets();print('Loaded factual datasets',flush=True)
    detail=detail_jobs(datasets);transform(datasets,detail);write_catalog()
    if not args.no_images:download_images()
