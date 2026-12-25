import sys;sys.path.insert(0,'/tmp/t2')
import cv2,numpy as np
from wm import base
def c(n,x0,y0,x1,y1,h=330):
    o=base(n)[0].astype(np.float32);M=cv2.imread(f'/tmp/w2/m/{n}.png');a=o.copy()
    for k,col in((0,(60,60,255)),(1,(255,140,0))):a[M[...,k]>0]=a[M[...,k]>0]*.5+np.array(col)*.5
    q=np.hstack([o[y0:y1,x0:x1],a[y0:y1,x0:x1]]).astype(np.uint8);f=h/(y1-y0);q=cv2.resize(q,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
    for y in range((y0//20+1)*20,y1,20):cv2.putText(q,str(y),(0,int((y-y0)*f)),0,.35,(0,0,255),1)
    for x in range((x0//20+1)*20,x1,20):cv2.putText(q,str(x),(int((x-x0)*f),9),0,.33,(0,0,255),1)
    cv2.putText(q,n,(20,30),0,.6,(0,200,0),2);return q
def sheet(out,L,W=1900,h=330):
    rows=[[]];w=0
    for a in L:
        q=c(*a,h=h)
        if w+q.shape[1]>W and rows[-1]:rows.append([]);w=0
        rows[-1].append(q);w+=q.shape[1]
    r=[np.hstack(q)for q in rows];w=max(q.shape[1]for q in r);cv2.imwrite(out,np.vstack([np.pad(q,((0,0),(0,w-q.shape[1]),(0,0)))for q in r]))
if __name__=='__main__':
    L=[]
    for a in sys.argv[2:]:
        n,*b=a.split(',');L.append((n,*map(int,b)))
    sheet(sys.argv[1],L)
