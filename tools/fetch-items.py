import urllib.request,re,html,json,concurrent.futures,pathlib
root=pathlib.Path('assets'); jobs=[]; mapping={}
for section in ['materials','fish','crops','recipes','furniture','clothes','flowers']:
 u='https://gameta.gg/petit-planet/'+section+'/'
 s=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read().decode()
 count=0
 for tag in re.findall(r'<img[^>]+>',s):
  a=re.search(r'alt="Petit Planet ([^"]+)"',tag); src=re.search(r'(?<!-)src="([^"]+)"',tag)
  if not a or not src:continue
  name=html.unescape(a[1]); slug=re.sub('[^a-z0-9]+','-',name.lower()).strip('-')
  if slug in mapping:continue
  mapping[slug]='assets/'+slug+'.webp';jobs.append((slug,'https://gameta.gg'+html.unescape(src[1])));count+=1
  if count>=(16 if section=='materials' else 10):break
 print(section,count,', '.join(k for k,u in jobs[-count:]))
def dl(p):
 k,u=p
 try:
  b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read();(root/(k+'.webp')).write_bytes(b)
 except Exception as e: print(k,e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:list(ex.map(dl,jobs))
pathlib.Path('assets/items.json').write_text(json.dumps(mapping),encoding='utf-8')
