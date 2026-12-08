import urllib.request,concurrent.futures,pathlib
root=pathlib.Path('assets')
base='https://gameta.gg/petit-planet/_ipx/q_80/ui/'
assets={k:base+v+'.webp' for k,v in {'creatures':'omni_creatures','plants':'omni_plants','recipes':'omni_dishes','furniture':'omni_furniture','clothing':'omni_clothing','materials':'omni_misc','neighbors':'neighbor','voyage':'ss-station','tree':'luca','book':'book','calendar':'ev_calendar','shop':'head_glenn','logo':'pp-logo-en'}.items()}
for n in ['tika','yunguo','manna','isaki','msafiri','harpeno','dorjelang','heyu','rebella','medowlyn','glenn','mors']:
 assets[n]='https://img.petitplanetwiki.net/petitplanet/entries/neighbor/'+n+'.webp'
assets['starsea-map']='https://petitplanetwiki.net/images/starsea-map/basemaps/hexia-h83.jpg'
assets['voyage-scene']='https://petitplanetwiki.net/images/guide/starsea-elsasani-star-anchor.webp'
assets['companions']='https://petitplanetwiki.net/images/guide/starsea-travel-companions.webp'
def dl(p):
 k,u=p
 try:
  r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=25)
  b=r.read(); suffix='.jpg' if k=='starsea-map' else '.webp'
  (root/(k+suffix)).write_bytes(b); return k,len(b)
 except Exception as e: return k,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
 for r in ex.map(dl,assets.items()):print(*r)
