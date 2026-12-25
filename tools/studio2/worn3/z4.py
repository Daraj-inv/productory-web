import sys,cv2,numpy as np
sys.path.insert(0,'/tmp/t2')
from wm import base
o=[]
for a in sys.argv[2:]:
    n,x0,y0,x1,y1=a.split(',');x0,y0,x1,y1=map(int,(x0,y0,x1,y1));im=base(n)[0].copy();m=cv2.imread(f'/tmp/w2/m/{n}.png')
    c=im.astype(float);c[m[...,0]>0]=c[m[...,0]>0]*.5+np.array([60,60,255])*.5;c[m[...,1]>0]=c[m[...,1]>0]*.5+np.array([255,140,0])*.5
    c=c[y0:y1,x0:x1].astype(np.uint8);s=300/c.shape[0];c=cv2.resize(c,None,fx=s,fy=s);cv2.putText(c,n,(5,15),0,.5,(0,120,0),1);o.append(c)
R=[];r=[];w=0
for c in o:
    if w+c.shape[1]>1900:R.append(np.hstack(r));r=[];w=0
    r.append(c);w+=c.shape[1]
R.append(np.hstack(r));W=max(q.shape[1]for q in R);cv2.imwrite(sys.argv[1],np.vstack([np.pad(q,((0,0),(0,W-q.shape[1]),(0,0)))for q in R]))
