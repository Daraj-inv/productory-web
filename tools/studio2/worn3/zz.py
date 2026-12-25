import sys,cv2,numpy as np
sys.path.insert(0,'/tmp/t2')
from wm import base
o=[]
for a in sys.argv[2:]:
    n,x0,y0,x1,y1=a.split(',');x0,y0,x1,y1=map(int,(x0,y0,x1,y1));im=base(n)[0].copy()[y0:y1,x0:x1];s=380/im.shape[1];im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    for y in range((y0//20+1)*20,y1,20):cv2.line(im,(0,int((y-y0)*s)),(6 if y%100 else 14,int((y-y0)*s)),(0,0,255),1);(y%40==0)and cv2.putText(im,str(y),(8,int((y-y0)*s)+4),0,.35,(0,0,255),1)
    for x in range((x0//20+1)*20,x1,20):cv2.line(im,(int((x-x0)*s),0),(int((x-x0)*s),6),(255,0,0),1);(x%40==0)and cv2.putText(im,str(x),(int((x-x0)*s)-8,16),0,.35,(255,0,0),1)
    cv2.putText(im,n,(290,12),0,.45,(0,120,0),1);o.append(im)
R=[];h=5
for i in range(0,len(o),h):
    r=o[i:i+h];H=max(q.shape[0] for q in r);r=[np.pad(q,((0,H-q.shape[0]),(0,3),(0,0))) for q in r]
    while len(r)<h:r.append(r[0]*0)
    m=max(q.shape[1] for q in r);R.append(np.hstack([q if q.shape[1]==383 else np.pad(q,((0,0),(0,383-q.shape[1]),(0,0))) for q in r]))
cv2.imwrite(sys.argv[1],np.vstack(R))
