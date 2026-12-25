import json,sys,base64,cv2,numpy as np
o=sys.argv[1];c=int(sys.argv[2]);r=int(sys.argv[3]);I=[cv2.imdecode(np.frombuffer(base64.b64decode(x.split(',')[1]),np.uint8),1) for q in json.load(open(o+'.json')) for x in q['out']]
print(len(I))
for k in range(0,len(I),c*r):
    B=I[k:k+c*r];B+=[np.full_like(I[0],255)]*(c*r-len(B));cv2.imwrite(f'{o}_{k//(c*r)}.png',np.vstack([np.hstack(B[i:i+c]) for i in range(0,c*r,c)]))
