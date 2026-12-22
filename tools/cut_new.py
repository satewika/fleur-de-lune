import os,glob
from PIL import Image
from rembg import remove,new_session
s=new_session('isnet-general-use')
lut=[0 if a<45 else min(255,int((a-45)*255/210)) for a in range(256)]
for f in sorted(glob.glob('assets/new/original/*.jpg')):
    out='assets/new/cutout/'+os.path.basename(f).replace('.jpg','.png')
    if os.path.exists(out):continue
    try:
        r=remove(Image.open(f).convert('RGB'),session=s)
        a=r.getchannel('A').point(lut);r.putalpha(a);bb=a.point(lambda v:255 if v>0 else 0).getbbox()
        if bb:r=r.crop(bb)
        r.save(out,optimize=True);print('ok',out,r.size,flush=True)
    except Exception as e:print('FAIL',f,e,flush=True)
print('DONE',flush=True)
