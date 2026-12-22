import json,urllib.request,urllib.parse,re,time,os
UA={'User-Agent':'FleurDeLuneConcept/1.0 (design concept; local)'}
OK=('cc0','public domain','cc by','cc by-sa','pd')
C={'dahlia':['Dahlia (flowers)','Dahlia','Dahlia cultivars'],'calla-lily':['Zantedeschia aethiopica','Zantedeschia','Zantedeschia (flowers)'],'anthurium':['Anthurium andraeanum','Anthurium'],
'aster':['Callistephus chinensis','Callistephus'],'snapdragon':['Antirrhinum majus','Antirrhinum majus (flowers)'],'delphinium':['Delphinium (flowers)','Delphinium elatum','Delphinium'],
'stock':['Matthiola incana','Matthiola incana (flowers)'],'waxflower':['Chamelaucium uncinatum','Chamelaucium'],'solidago':['Solidago canadensis','Solidago','Solidago gigantea'],
'lavender':['Lavandula angustifolia','Lavandula','Lavandula angustifolia (flowers)'],'bunny-tail':['Lagurus ovatus','Lagurus ovatus (inflorescences)'],
'silver-dollar':['Eucalyptus cinerea','Eucalyptus cinerea (leaves)'],'baby-blue':['Eucalyptus pulverulenta','Eucalyptus pulverulenta (leaves)'],
'leather-fern':['Rumohra adiantiformis'],'pittosporum':['Pittosporum tobira','Pittosporum tobira (leaves)'],'olive':['Olea europaea (leaves)','Olea europaea','Olea europaea (branches)']}
def api(**p):
    p.update(format='json',action='query');u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p)
    for t in range(5):
        try:
            j=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40))
            if 'error' in j:raise Exception(j['error'].get('code','err'))
            return j
        except Exception as e:time.sleep(20*(t+1))
    return {}
meta=json.load(open('assets/new/meta.json'))
for fid,cats in C.items():
    if meta.get(fid):continue
    out=[]
    for c in cats:
        r=api(generator='categorymembers',gcmtitle='Category:'+c,gcmtype='file',gcmlimit=40,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=900)
        for pg in sorted(r.get('query',{}).get('pages',{}).values(),key=lambda p:p['title']):
            ii=pg['imageinfo'][0];m=ii['extmetadata'];lic=m.get('LicenseShortName',{}).get('value','').lower()
            if not lic or 'nc' in lic or 'nd' in lic or not any(lic.startswith(o) for o in OK):continue
            if ii['width']<900 or not pg['title'].lower().endswith(('.jpg','.jpeg')):continue
            au=re.sub('<[^>]+>','',m.get('Artist',{}).get('value','unknown')).strip()
            out.append(dict(title=pg['title'][5:],thumb=ii['thumburl'],source=ii['descriptionurl'],license=m['LicenseShortName']['value'],author=au))
        time.sleep(3)
        if len(out)>=6:break
    step=max(1,len(out)//4);out=out[::step][:4]
    for n,o in enumerate(out,1):
        p=f'assets/new/original/{fid}-{n}.jpg';o['file']=f'{fid}-{n}'
        for t in range(4):
            try:open(p,'wb').write(urllib.request.urlopen(urllib.request.Request(o['thumb'],headers=UA),timeout=40).read());break
            except Exception:time.sleep(15*(t+1))
        time.sleep(2)
    meta[fid]=out;json.dump(meta,open('assets/new/meta.json','w'),indent=1,ensure_ascii=False);print(fid,len(out),flush=True)
print('DONE',flush=True)
