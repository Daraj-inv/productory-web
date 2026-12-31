from rec import *
F=dict(cream='#E6DAC3',sage='#96A387',terracotta='#B4603F',blue='#7690A8',navy='#1F2D4A',forest='#24402F',charcoal='#3B3B3E',mustard='#C9973F')
P={n:Piece(n) for n in('sofa','chair','table')}
sets=dict(sofa=[('cream','oak'),('sage','honey'),('terracotta','walnut'),('blue','white'),('navy','walnut'),('forest','oak'),('charcoal','black')],
 chair=[('cream','walnut'),('sage','oak'),('terracotta','walnut'),('mustard','black'),('navy','honey'),('forest','wenge'),('charcoal','white')],
 table=[(None,w) for w in('white','honey','grey','walnut','wenge')])
crop=dict(sofa=(100,230,1000,550),chair=(290,60,640,790),table=(70,215,1060,535)); cols=dict(sofa=2,chair=4,table=2)
for n,L in sets.items():
    x,y,w,h=crop[n]; ims=[P[n].im.astype(np.uint8)]
    for f,wd in L:
        o=P[n].out(F[f] if f else None,wd); save(f'full/{n}-{f+"-" if f else ""}{wd}.png',o); ims.append(o)
    c=[i[y:y+h,x:x+w] for i in ims]; k=cols[n]; g=16
    R=[np.hstack(sum([[a,np.full((h,g,3),255,np.uint8)] for a in c[i:i+k]],[])[:-1]) for i in range(0,len(c),k)]
    save(n+'_sheet.png',np.vstack(sum([[r,np.full((g,r.shape[1],3),255,np.uint8)] for r in R],[])[:-1]))
R=lambda n,f,w:P[n].out(F[f] if f else None,w)
Z=lambda x,a,b,w=300,h=200: cv2.resize(x[b:b+h,a:a+w],None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC)
v=np.full((600,16,3),255,np.uint8); q=np.full((16,1816,3),255,np.uint8)
save('close_sheet.png',np.vstack([np.hstack([Z(R('sofa','terracotta','walnut'),130,540),v,Z(R('sofa','forest','oak'),780,440)]),q,np.hstack([Z(R('chair','sage','oak'),580,150),v,Z(R('chair','navy','honey'),350,370)]),q,np.hstack([Z(R('table',None,'walnut'),560,360),v,Z(R('table',None,'white'),90,250)])]))
