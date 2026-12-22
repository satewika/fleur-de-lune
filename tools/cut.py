import json,os,sys
from PIL import Image
from rembg import remove,new_session
d=json.load(open('flower-photos.json'))
skip={'bouquet','bridal-bouquet','flower-box','kraft-paper','ribbon'}
s=new_session('isnet-general-use')
for x in d:
    f=x['file'];c=f.rsplit('-',1)[0]
    if c in skip or 'rejected' in x: continue
    out='assets/cutout/'+f.replace('.jpg','.png')
    if os.path.exists(out): continue
    try:
        im=Image.open('assets/original/'+f).convert('RGB')
        r=remove(im,session=s,alpha_matting=False)
        bb=r.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
        if bb: r=r.crop(bb)
        r.save(out,optimize=True);print('ok',out,r.size,flush=True)
    except Exception as e: print('FAIL',f,e,flush=True)
