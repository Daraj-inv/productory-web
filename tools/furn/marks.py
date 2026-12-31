"""Marks the materials on a furniture photo. Writes img/furn/<code>.webp: red = wood, green = fabric or leather, blue = metal; and furn-parts.js."""
import sys,json,os,cv2,numpy as np
sys.path.insert(0,'/mnt/project-files/photos/prompts/tools');sys.path.insert(0,os.path.dirname(__file__))
from parts import masks,paint,P
from seeds import SEEDS
OUT=sys.argv[1];ids=[int(x) for x in sys.argv[2:]] or list(SEEDS)
DARK={12,30,59,47,53,191,192,169,120,125,137,90}
os.makedirs(OUT,exist_ok=True);R={}
for i in ids:
    im=cv2.imread('/tmp/t2/fu/'+P[i].replace('/','_')+'.png');s={k:[(int(x/.715),int(y/.715+70)) for x,y in v] for k,v in SEEDS[i].items()}
    M=masks(im,s,3 if '_' in s else 14)
    z=np.zeros(im.shape[:2],np.float32);w=M.get('wood',z);f=M.get('fabric',M.get('leather',z));m=M.get('metal',z);t=np.maximum(1,w+f+m)
    if 'leather' in M and 'fabric' in M:raise SystemExit(i)
    cv2.imwrite(f"{OUT}/{P[i].replace('/','_')}.png",np.dstack([m/t,f/t,w/t])*255)
    R[P[i]]=[k for k in ('wood','fabric','leather','metal') if k in M];print(i,P[i],R[P[i]],{k:round(float((M[k]>.5).mean())*100,1) for k in R[P[i]]},flush=True)
json.dump(R,open(OUT+'/parts.json','w'))
