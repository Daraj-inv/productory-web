"""Where the person stands in every full photo: top of the head, soles, middle, hem of the T-shirt (0..1). Writes GEO into people.js for the live picture."""
import base64,io,json,sys
import numpy as np
from PIL import Image
P={}
for l in open('photos/fit.txt'):
    k,u=l.rstrip('\n').split('\t')
    if not k.endswith('_c'): P[k]=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
G={}
for k,i in P.items():
    a=np.asarray(i).astype(int);H,W=a.shape[:2];wall=(a[:,300:340].mean(1)+a[:,W-340:W-300].mean(1))/2
    d=np.abs(a-wall[:,None]).sum(2)>75;d[:,:330]=0;d[:,W-330:]=0;n=d.sum(1);ys=np.where(n>12)[0]
    top=ys[0]
    while d[top:top+12].sum()<12*14: top+=1
    bot=ys[-1];c=np.where(d[int(H*.25):int(H*.5)].sum(0)>20)[0];cx=(c[0]+c[-1])/2/W
    mid=a[:,int(cx*W)-60:int(cx*W)+60].mean(1);l=mid.mean(1);wh=l>205;hem=0
    for y in range(int(H*.45),int(H*.97)):
        if wh[y-6] and l[y+6]<150: hem=y;break
    G[k]=[round(float(v),4) for v in (top/H-.004,(bot+1)/H,cx,hem/H)];print(k,i.size,G[k])
f='tools/studio2/size/people.js';s=open(f).read().split('/* made by geo.py')[0]
open(f,'w').write(s+'/* made by geo.py: top of the head, soles, middle, hem, as parts of the photo */\nconst GEO='+json.dumps(G,separators=(',',':'))+';\n')
