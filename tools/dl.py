import json,re,time,urllib.request,sys,os
d=json.load(open('flower-photos.json'))
cnt={}
for i,x in enumerate(d):
    c=re.sub(r'[^a-z0-9]+','-',x['category'].lower()).strip('-')
    cnt[c]=cnt.get(c,0)+1
    x['file']=f"{c}-{cnt[c]}.jpg"
    p='assets/original/'+x['file']
    if os.path.exists(p) and os.path.getsize(p)>2000: continue
    ok=False
    for t in range(4):
        try:
            r=urllib.request.Request(x['image'],headers={'User-Agent':'ABCFloristConcept/1.0 (design concept; local)'})
            b=urllib.request.urlopen(r,timeout=40).read();open(p,'wb').write(b);ok=True;break
        except Exception as e:
            err=str(e);time.sleep(3+t*4)
    print(('ok  ' if ok else 'FAIL'),x['file'],'' if ok else err,flush=True)
    time.sleep(1.2)
json.dump(d,open('flower-photos.json','w'),indent=1,ensure_ascii=False)
