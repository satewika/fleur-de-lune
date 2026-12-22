import json,urllib.request,urllib.parse,re,sys,time
UA={'User-Agent':'FleurDeLuneConcept/1.0 (design concept; local)'}
OK=('cc0','public domain','cc by','cc by-sa','pd')
def api(**p):
    p.update(format='json',action='query');u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p)
    for t in range(6):
        try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40))
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('Retry-After','0') or 0) or 30*(t+1);print('429 wait',w,flush=True);time.sleep(w)
    raise SystemExit('gave up')
def subcats(c):
    r=api(list='categorymembers',cmtitle='Category:'+c,cmtype='subcat',cmlimit=40);return [m['title'][9:] for m in r.get('query',{}).get('categorymembers',[])]
def files(c,n=30):
    r=api(generator='categorymembers',gcmtitle='Category:'+c,gcmtype='file',gcmlimit=n,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=900)
    out=[]
    for pg in r.get('query',{}).get('pages',{}).values():
        ii=pg['imageinfo'][0];m=ii['extmetadata'];lic=m.get('LicenseShortName',{}).get('value','').lower()
        if not lic or 'nc' in lic or 'nd' in lic or not any(lic.startswith(o) for o in OK):continue
        if ii['width']<1000 or not pg['title'].lower().endswith(('.jpg','.jpeg')):continue
        au=re.sub('<[^>]+>','',m.get('Artist',{}).get('value','unknown')).strip()
        out.append(dict(title=pg['title'][5:],thumb=ii['thumburl'],source=ii['descriptionurl'],license=m['LicenseShortName']['value'],author=au))
    return out
if __name__=='__main__':
    if sys.argv[1]=='sub':
        for c in sys.argv[2:]:print(c,subcats(c));time.sleep(4)
    else:
        tag=sys.argv[1];res=[]
        for c in sys.argv[2:]:res+=files(c);time.sleep(5)
        seen=set();res=[r for r in res if not(r['title'] in seen or seen.add(r['title']))][:30]
        for i,r in enumerate(res):
            p=f'assets/cand/{tag}-c{i}.jpg'
            for t in range(4):
                try:open(p,'wb').write(urllib.request.urlopen(urllib.request.Request(r['thumb'],headers=UA),timeout=40).read());break
                except Exception:time.sleep(20*(t+1))
            r['cand']=p;print(i,r['title'][:70],r['license']);time.sleep(3)
        json.dump(res,open(f'assets/cand/{tag}.json','w'),indent=1,ensure_ascii=False)
