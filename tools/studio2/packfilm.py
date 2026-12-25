# makes img/studio/pack-white-carton.webp and pack-film.webp from two of our own photos (saved as PNG from the Studio photo packs: a_<id>.png)
import cv2,numpy as np,subprocess
from PIL import Image
D='/home/user/productory-web/img/studio/'
def look(k):return cv2.imread('/tmp/w2/a_'+k+'.png',-1)
b=look('blank-packaging-pk-01-look');a=b[...,3];g=cv2.cvtColor(cv2.bilateralFilter(b[...,:3],7,26,5),cv2.COLOR_BGR2GRAY).astype(np.float32)/255
bl=cv2.GaussianBlur(g,(0,0),40)/np.maximum(cv2.GaussianBlur((a/255.).astype(np.float32),(0,0),40),.05)
det=g/np.maximum(bl,.1)            # creases, flutes, edges
H=g.shape[0];yy=np.linspace(0,1,H)[:,None]
top=(yy<.30);base=np.where(top,.985,.955-.05*np.clip((yy-.3)/.55,0,1))
o=np.clip(base*np.clip(det,.45,1.03)**.45,0,1);o=(o*255).astype(np.uint8)
im=np.dstack([o,o,np.clip(o.astype(int)+1,0,255).astype(np.uint8),a])      # RGB, a touch cool
Image.fromarray(im,'RGBA').save(D+'pack-white-carton.webp',quality=82,method=6)
f=look('packaging-produ-pk-23-front');g=cv2.cvtColor(f[...,:3],cv2.COLOR_BGR2GRAY).astype(np.float32)/255;ys,xs=np.where(f[...,3]>200)
x0,x1,y0,y1=np.percentile(xs,1.5),np.percentile(xs,98),np.percentile(ys,1),np.percentile(ys,99);g=g[int(y0):int(y1),int(x0):int(x1)]
g=cv2.GaussianBlur(cv2.resize(g,(620,900)),(0,0),2.6);lo=cv2.GaussianBlur(g,(0,0),45);d=g-lo
w=np.clip(d/.10,0,1)*.85;k=np.clip(-d/.10,0,1)*.13
rgb=np.where((w>=k)[...,None],255,[70,84,104]).astype(np.uint8);al=(np.maximum(w,k)*255).astype(np.uint8)
Image.fromarray(np.dstack([rgb,al]),'RGBA').resize((434,630),Image.LANCZOS).save(D+'pack-film.webp',quality=60,alpha_quality=75,method=6)
