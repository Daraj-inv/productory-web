import json,zipfile,io,base64
from PIL import Image
base="/mnt/user-data/uploads/Claude/Productory Photos/"
m=json.load(open('/tmp/ph/map.json'));out={};zs={}
for k,v in m.items():
    ci=k.split('|')[0]
    zf=zs.get(v['z']) or zipfile.ZipFile(base+v['z']);zs[v['z']]=zf
    im=Image.open(io.BytesIO(zf.read(v['p']))).convert('RGB')
    w,h=im.size;s=min(w,h);im=im.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s)).resize((420,420),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=64,method=6)
    out.setdefault(ci,{})[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
tot=0
for ci,d in out.items():
    js='window.PT_CIMG=Object.assign(window.PT_CIMG||{},'+json.dumps(d,ensure_ascii=False,separators=(',',':'))+');window.dispatchEvent(new Event("pt:cimg"));'
    open(f'/home/user/productory-web/catimg-{ci}.js','w').write(js);tot+=len(js);print(ci,len(d),len(js)//1024,'KB')
print('total KB',tot//1024)
