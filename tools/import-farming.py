"""Build structured farming facts from the public crop JSON used by the catalogue.

Run import-catalog.py first to populate .catalog-cache/master.json.
Use --refresh to recheck the 17 English crop records online.
Growth days are separately labelled final-beta observations, not growth stages.
"""
import concurrent.futures
import datetime
import hashlib
import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
CACHE = ROOT / '.catalog-cache'
master = json.loads((CACHE / 'master.json').read_text('utf-8'))['crops']['en']
short = {'wheat', 'rice', 'pepper', 'garlic', 'dragon-fruit'}
snapshot = ROOT / 'farming-data.js'
previous_date = '2026-12-09'
if snapshot.exists():
    previous_date = json.loads(snapshot.read_text('utf-8').split('const FARMING_DATA = ', 1)[1].strip().removesuffix(';'))['checked']
checked = datetime.date.today().isoformat() if '--refresh' in sys.argv else previous_date


def build(row):
    slug = row['slug']
    url = f'https://gameta.gg/petit-planet/data/crop/{slug}.json'
    cached = CACHE / (hashlib.sha256(url.encode()).hexdigest() + '.json')
    if '--refresh' in sys.argv:
        request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(request, timeout=30) as response:
            data = json.load(response)
        cached.write_text(json.dumps(data, ensure_ascii=False), 'utf-8')
    else:
        data = json.loads(cached.read_text('utf-8'))
    facts = {f['label']: f['v'] for f in data['facts']}
    return dict(id=slug, en=row['name'], group=row['gk'],
                firstDays=None if slug == 'passion-fruit' else 1 if slug in short else 2,
                harvests=int(facts['Harvests'].split(',')[0]),
                maxYield=int(re.search(r'\d+', facts['Crops a harvest'])[0]),
                seedPrice=int(facts['Seed price']) if 'Seed price' in facts else None,
                seedSource=facts['Where to get seeds'],
                dailySeeds=int(facts['Seeds a day']) if 'Seeds a day' in facts else None,
                farmingLevel=int(facts['Farming level']) if 'Farming level' in facts else None,
                variants=[dict(en=h['name'], kind=h['kk'], sell=h['sell']) for h in data['harvest']],
                crowns=[dict(en=c['name'], sell=c['sell'], colors=[x['name'] for x in c['cols']]) for c in data.get('crowns', [])],
                sourceUrl=f'https://gameta.gg/petit-planet/crops/{slug}/', checked=checked)


rows = [r for g in master['groups'] for r in g['list']]
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    crops = list(pool.map(build, rows))
dataset = dict(checked=checked, timingStatus='Final Beta',
               timingSource='https://petitplanetwiki.co/crops',
               crops=crops)
(ROOT / 'farming-data.js').write_text(
    '/* Structured crop facts. Regrowth intervals and mutation odds are not assumed game data. */\n'
    + 'const FARMING_DATA = ' + json.dumps(dataset, ensure_ascii=False, indent=1) + ';\n', 'utf-8')
print(f'Built {len(crops)} crop records; price/source check {checked}.')
