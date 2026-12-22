import json,urllib.request,urllib.parse,re,time,os,sys
UA={'User-Agent':'FleurDeLuneConcept/1.0 (design concept; local)'}
OK=('cc0','public domain','cc by','cc by-sa','pd')
Q=[('dahlia','Dahlia flower bloom','dahlia'),('anemone','Anemone coronaria flower','anemone'),('calla-lily','Zantedeschia calla lily flower','calla|zantedeschia'),
('protea','Protea cynaroides king protea flower','protea'),('anthurium','Anthurium andraeanum flower','anthurium'),('alstroemeria','Alstroemeria flower','alstroemeria'),
('freesia','Freesia flower','freesia'),('iris','Iris flower bloom','iris'),('aster','Callistephus chinensis China aster flower','aster|callistephus'),
('snapdragon','Antirrhinum majus snapdragon flower','antirrhinum|snapdragon'),('delphinium','Delphinium flower spike','delphinium'),
('stock','Matthiola incana stock flower','matthiola|stock'),('sweet-pea','Lathyrus odoratus sweet pea flower','lathyrus|sweet pea|sweetpea'),
('waxflower','Chamelaucium waxflower','chamelaucium|wax'),('solidago','Solidago goldenrod flowers','solidago|goldenrod'),('lavender','Lavandula angustifolia lavender flowers','lavandula|lavender'),
('pampas','Cortaderia selloana pampas grass plume','cortaderia|pampas'),('bunny-tail','Lagurus ovatus bunny tail grass','lagurus|bunny|hare'),
('silver-dollar','Eucalyptus cinerea silver dollar leaves','eucalyptus'),('baby-blue','Eucalyptus pulverulenta baby blue leaves','eucalyptus'),
('leather-fern','Rumohra adiantiformis leatherleaf fern','rumohra|leather|fern'),('pittosporum','Pittosporum tobira foliage','pittosporum'),('olive','Olea europaea olive branch leaves','olea|olive')]
only=sys.argv[1:]
def api(**p):
    p.update(format='json',action='query');u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p)
    for t in range(6):
        try:
            j=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40))
            if 'error' in j:raise Exception(j['error'].get('code','err'))
            return j
        except Exception as e:
            w=30*(t+1);print('retry',w,str(e)[:40],flush=True);time.sleep(w)
    return {}
meta=json.load(open('assets/new/meta.json')) if os.path.exists('assets/new/meta.json') else {}
for fid,q,kw in Q:
    if only and fid not in only:continue
    if fid in meta and meta[fid]:continue
    r=api(generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=40,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=900)
    pages=sorted(r.get('query',{}).get('pages',{}).values(),key=lambda p:p.get('index',0));out=[]
    for pg in pages:
        ii=pg['imageinfo'][0];m=ii['extmetadata'];lic=m.get('LicenseShortName',{}).get('value','').lower()
        if not lic or 'nc' in lic or 'nd' in lic or not any(lic.startswith(o) for o in OK):continue
        if ii['width']<900 or not pg['title'].lower().endswith(('.jpg','.jpeg')):continue
        if not re.search(kw,pg['title'].lower()):continue
        au=re.sub('<[^>]+>','',m.get('Artist',{}).get('value','unknown')).strip()
        out.append(dict(title=pg['title'][5:],thumb=ii['thumburl'],source=ii['descriptionurl'],license=m['LicenseShortName']['value'],author=au))
        if len(out)>=4:break
    for n,o in enumerate(out,1):
        p=f'assets/new/original/{fid}-{n}.jpg';o['file']=f'{fid}-{n}'
        for t in range(4):
            try:open(p,'wb').write(urllib.request.urlopen(urllib.request.Request(o['thumb'],headers=UA),timeout=40).read());break
            except Exception:time.sleep(15*(t+1))
        time.sleep(2)
    meta[fid]=out;json.dump(meta,open('assets/new/meta.json','w'),indent=1,ensure_ascii=False);print(fid,len(out),flush=True);time.sleep(2.5)
print('DONE',flush=True)
