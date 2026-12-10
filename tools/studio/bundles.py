import glob, os, io, base64, json
from PIL import Image
R='/home/user/productory-web/'
def du(im, q=80):
    b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
bk={}
for f in sorted(glob.glob(R+'tools/studio/backs/*-b.webp')):
    c=os.path.basename(f)[:-7]
    p=Image.open(f).convert('RGB'); m=Image.open(R+f'tools/studio/backs/{c}-b-m.webp')
    bk[c]={'p':du(p,82),'m':du(m,85)}
open(R+'ts-back.js','w').write('window.PT_BK='+json.dumps(bk,separators=(',',':'))+';')
vw={}
for d in sorted(glob.glob('/tmp/vw/*/*')):
    n=os.path.basename(d); c,k=n.split('_')[:2]
    im=Image.open(glob.glob(d+'/*')[0]).convert('RGB')
    im.thumbnail((640,860))
    vw.setdefault(c,{})[k]=du(im,78)
open(R+'ts-views.js','w').write('window.PT_VW='+json.dumps(vw,separators=(',',':'))+';')
print(len(bk), len(vw), os.path.getsize(R+'ts-back.js')//1024, os.path.getsize(R+'ts-views.js')//1024)
