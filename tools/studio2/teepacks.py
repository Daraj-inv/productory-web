# 31 Dec: gift-three (box with mugs) and ex-gift-box were taken out, and the tube faces moved below the rim, by hand in tee-packs.js / tee-packs.txt. Do the same after another run.
# STUDIO 41 (packaging) and 42 (hang tags): blank photos the client designs on, and finished examples -> photos/tee-packs.txt + tee-packs.js
# cloth = takes the colour of the T-shirt, only = takes the colour of the pack. Points are thousandths of the photo.
import cv2,numpy as np,json,base64,glob,sys
A='/tmp/w2/z41/X_';B='/tmp/w2/z42/X_';R='/home/user/productory-web/';N=800
r=lambda a,b,c,d:[a,b,c,b,c,d,a,d]
circ=lambda x,y,w,h=None:[round(v) for t in np.linspace(0,2*np.pi,41)[:-1] for v in(x+w*np.cos(t),y+(h or w)*np.sin(t))]
F=lambda q,w,h,logo,**k:dict(q=q,w=w,h=h,logo=logo,**k)
BOW=[385,440,430,425,500,480,570,425,615,440,622,475,602,515,640,575,570,595,502,530,400,612,390,560,420,520,383,480]
I={ # key:(file, cloth polygons, pack polygons, faces, extra)
 'zip-clear':(A+'03',[[252,256,300,240,343,228,372,215,402,240,498,246,600,240,626,214,660,230,706,246,754,254,755,862,256,864,253,600]],0,[F(r(260,580,750,850),26,14,[.1,.08,.9,.92])],{'hard':1}),
 'zip-black':(A+'01',[[252,246,300,230,345,220,371,210,395,236,470,237,600,232,627,210,660,222,700,234,751,243,750,850,256,852,252,500]],0,[F(r(230,570,770,850),30,15.5,[.1,.08,.9,.92])],{'dark':1,'hard':1}),
 'zip-grey':(A+'02',[[287,263,340,250,392,233,416,250,500,262,590,250,607,232,640,243,716,265,714,803,290,805]],0,[F(r(285,545,725,790),26,14.5,[.1,.08,.9,.92])],{'veil':[r(250,533,750,838),.42],'hard':1}),
 'zip-white':(A+'05',[r(262,70,735,238)],[r(222,232,778,912)],[F([230,240,768,240,772,900,232,900],30,37,[.14,.28,.86,.72])],{}),
 'zip-white-2':(A+'04',[],[r(225,140,775,870)],[F([235,200,768,200,768,858,235,858],30,37,[.14,.25,.86,.75])],{}),
 'kraft-window':(A+'11',[r(296,130,704,322),circ(503,637,107)],0,[F(r(288,328,712,880),28,36,[.14,.05,.86,.33])],{}),
 'kraft-window-2':(A+'10',[circ(501,532,185,188)],0,[F(r(235,200,768,880),28,36,[.18,.79,.82,.96])],{}),
 'drawer':(A+'14',[[331,520,390,505,410,498,430,512,500,519,575,510,586,496,605,504,663,514,664,795,655,798,342,802,338,700]],[r(250,100,750,494)],[F(r(255,105,746,493),28,22,[.16,.2,.84,.8])],{'hard':1}),
 'drawer-2':(A+'13',[],[r(218,140,785,770)],[F(r(222,145,781,745),28,30,[.16,.25,.84,.75])],{}),
 'kraft-mailer':(A+'17',[[285,260,303,248,345,245,393,229,402,240,430,246,490,246,492,256,508,256,512,247,595,246,607,229,620,238,650,246,708,248,720,262,716,408,287,408]],0,[F(r(224,412,776,780),40,27,[.16,.2,.84,.84])],{'hard':1}),
 'kraft-mailer-2':(A+'16',[],0,[F([145,312,857,312,860,775,148,780],40,26,[.18,.16,.82,.84])],{}),
 'card-env':(A+'20',[r(276,262,668,745)],[r(120,100,900,900)],[F([752,757,752,247,860,247,860,757],35,7.4,[.08,.1,.92,.9])],{}),
 'card-env-2':(A+'19',[],[r(130,215,875,780)],[F(r(140,428,864,566),38,7.2,[.14,.1,.86,.9])],{}),
 'paper-wrap':(A+'23',[r(310,312,690,748)],[r(150,140,850,840)],[F([162,740,162,318,298,324,298,745],24,8,[.08,.16,.92,.84])],{}),
 'paper-wrap-2':(A+'22',[],[r(230,120,770,885)],[F(r(242,215,756,870),26,33,[.14,.26,.86,.74])],{}),
 'tube-tee':(A+'26',[[385,115,500,105,612,125,612,273,500,277,385,273],r(444,425,558,822)],[r(190,275,615,940)],[F(r(392,288,608,418),17,10.2,[.16,.1,.84,.9],cyl=.03)],{}),
 'tube-tee-2':(A+'25',[r(441,394,561,834)],[r(350,125,645,930)],[F(r(356,175,640,318),17,8.6,[.16,.1,.84,.92],cyl=.03)],{'hard':1}),
 'gift-three':(A+'29',[[96,332,145,320,167,310,180,322,240,332,305,326,331,310,350,320,394,330,396,690,390,693,99,692]],[r(596,292,922,704)],[F(r(603,298,917,698),30,38,[.14,.28,.86,.72])],{'hard':1}),
 'gift-three-2':(A+'28',[],[r(176,250,824,745)],[F(r(182,254,819,738),40,30,[.18,.2,.82,.8])],{}),
 'silver':(A+'32',[[316,205,327,192,365,192,390,181,410,190,590,191,600,180,625,190,675,190,676,200,686,207,685,349,317,349]],0,[F(r(328,356,672,850),28,40,[.12,.28,.88,.68])],{'hard':1}),
 'silver-2':(A+'31',[],0,[F(r(255,265,745,840),29,34,[.12,.24,.88,.72])],{}),
 'poly-tee':(A+'34',[[317,163,355,152,398,142,420,157,580,157,600,142,640,150,684,165,685,311,317,311]],[r(275,120,725,880)],[F(r(286,315,716,868),30,38,[.12,.28,.88,.7])],{'hard':1,'keep':[r(275,120,312,311),r(695,120,725,311)]}),
 'bag-tee':(A+'35',[[300,228,340,222,410,214,430,238,570,238,590,214,660,222,703,235,700,290,300,290]],[r(250,289,748,900)],[F(r(255,292,744,895),32,39,[.16,.3,.84,.74])],{}),
 'tis-white':(A+'37',[[501,262,590,260,632,243,650,243,700,262,760,270,779,277,781,350,776,735,772,743,501,746]],0,[],{'hard':1}),'tis-thin':(A+'38',[[231,252,300,235,360,212,385,232,440,246,560,246,615,232,630,212,690,235,762,252,761,825,745,828,245,828,230,815]],0,[],{'hard':1,'veil':[r(228,205,772,835),.5]}),'tis-black':(A+'39',[[501,268,590,266,630,252,640,243,680,250,760,270,789,276,790,300,786,740,780,742,501,741]],0,[],{'hard':1}),
 'msg':(A+'40',[r(230,125,770,850)],[[316,415,686,418,690,696,318,694]],[F([318,418,684,420,687,694,322,692],14.8,10.5,[.08,.1,.92,.9])],{'cut':1}),
 'st-round':(A+'42',[],[circ(499,499,291)],[F(r(208,208,790,790),5,5,[.17,.24,.83,.76])],{'noseg':1}),
 'st-square':(A+'43',[],[r(235,234,764,764)],[F(r(235,234,764,764),5,5,[.12,.14,.88,.86])],{'noseg':1}),
 'st-oval':(A+'44',[],[circ(500,500,327,224)],[F(r(172,276,828,724),6,4.1,[.18,.2,.82,.8])],{'noseg':1}),
 'ribbon':(A+'48',[],[r(170,470,832,528),BOW],[F(r(172,474,384,524),12,2.7,[.06,.12,.94,.88]),F(r(618,474,830,524),12,2.7,[.06,.12,.94,.88])],{}),
 'tag-classic':(B+'01',[],[r(370,385,622,862)],[F(r(376,390,618,857),5,9,[.1,.26,.9,.8])],{}),
 'tag-natural':(B+'03',[],0,[F(r(348,312,653,902),5,9,[.1,.26,.9,.84])],{}),
 'tag-elegant':(B+'05',[],0,[F([426,912,426,374,577,374,577,912],14,3.9,[.06,.12,.82,.88])],{'dark':1}),
 'tag-soft':(B+'07',[],[r(295,455,705,875)],[F(r(305,470,697,866),7,7,[.16,.28,.84,.76])],{}),
 'tag-street':(B+'09',[],[r(330,272,640,858)],[F(r(336,278,634,850),4.5,9,[.1,.22,.9,.82])],{}),
 'tag-denim':(B+'11',[],0,[F(r(322,335,680,862),6,8.8,[.13,.22,.87,.86])],{}),
 'tag-luxury':(B+'13',[],[circ(502,648,181,262)],[F(r(320,390,684,910),5,7.1,[.16,.28,.84,.76])],{}),
 'tag-sport':(B+'15',[],[r(368,332,630,874)],[F(r(374,336,627,868),5,10.5,[.1,.16,.9,.4])],{})}
EX=[('ex-zip-black',A+'06'),('ex-zip-grey',A+'07'),('ex-zip-clear',A+'08'),('ex-zip-white',A+'09'),('ex-kraft-window',A+'12'),('ex-drawer',A+'15'),('ex-kraft-mailer',A+'18'),('ex-card-env',A+'21'),('ex-paper-wrap',A+'24'),('ex-tube-tee',A+'27'),('ex-gift-three',A+'30'),('ex-silver',A+'33'),('ex-gift-box',A+'36'),
 ('ex-msg',A+'41'),('ex-st-matte',A+'45'),('ex-st-clear',A+'46'),('ex-st-gold',A+'47'),('ex-ribbon',A+'49'),('ex-tag-classic',B+'02'),('ex-tag-natural',B+'04'),('ex-tag-elegant',B+'06'),('ex-tag-soft',B+'08'),('ex-tag-street',B+'10'),('ex-tag-denim',B+'12'),('ex-tag-luxury',B+'14'),('ex-tag-sport',B+'16')]
P=lambda p:np.array([v*N/1000 for v in p],np.float32).round().astype(np.int32).reshape(-1,1,2)
def cont(m,big=60):return [[round(v*1000/N) for v in cv2.approxPolyDP(q,.9,True).reshape(-1).tolist()] for q in cv2.findContours(m,cv2.RETR_CCOMP,1)[0] if cv2.contourArea(q)>big]
out={};lines=[];T=[];off=0;at={}
def add(k,im,q):
    global off
    l=k+'\tdata:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])[1]).decode()+'\n';at[k]=[off,len(l)];off+=len(l);lines.append(l)
for k,(f,cl,pk,fc,o) in I.items():
    x=cv2.resize(cv2.imread(glob.glob(f+'_*')[0]),(N,N),interpolation=cv2.INTER_AREA);b=cv2.GaussianBlur(x,(0,0),1).astype(int);L=b.mean(2);obj=((b[...,0]-b[...,2]<17)*255).astype(np.uint8)
    if k in('zip-black','tag-elegant'):obj|=((L<120)*255).astype(np.uint8)
    obj=cv2.morphologyEx(cv2.morphologyEx(obj,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    if o.get('noseg'):obj[:]=255
    e={'src':'tp:'+k,'shot':1,'faces':fc}
    def area(ps,lo=0):
        m=np.zeros((N,N),np.uint8);[cv2.fillPoly(m,[P(p)],255) for p in ps];m=cv2.bitwise_and(m,obj)
        if lo:m[L<lo]=0;m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((11,11),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
        return m
    def hard(ps):
        m=np.zeros((N,N),np.uint8);[cv2.fillPoly(m,[P(p)],255) for p in ps];return m
    c=hard(cl) if o.get('hard') else area(cl,o.get('lo',0)) if cl else None;p=area(pk) if pk else None
    if o.get('cut'):cv2.fillPoly(c,[P(pk[0])],0)
    if p is not None and c is not None and not o.get('cut'):p[c>0]=0
    grow=lambda m:cv2.dilate(m,np.ones((3,3),np.uint8)) if not o.get('noseg') else m
    if p is not None:e['only']=cont(grow(p))
    else:e['col']=0
    if c is not None:e['cloth']=cont(c if o.get('cut') or o.get('hard') and p is None else grow(c),300)
    if o.get('dark'):e['dark']=1
    if o.get('veil'):e['veil']=o['veil']
    y,w=np.where(obj>0) if not o.get('noseg') else (np.array([60,740]),np.array([60,740]));x0,x1,y0,y1=[np.percentile(w,.3)/N*1000,np.percentile(w,99.7)/N*1000,np.percentile(y,.3)/N*1000,np.percentile(y,99.7)/N*1000];s=min(980,max(x1-x0,y1-y0)*1.16);cx=min(max((x0+x1)/2,s/2),1000-s/2);cy=min(max((y0+y1)/2,s/2),1000-s/2);e['view']=[round(cx-s/2),round(cy-s/2),round(s),round(s)]
    e['bd']='#%02X%02X%02X'%tuple(int(v) for v in np.concatenate([x[:,:8].reshape(-1,3),x[:,-8:].reshape(-1,3)]).mean(0)[::-1]);out[k]=e;add(k,x,72)
    t=x.copy()
    for q,cc in((c,(60,60,210)),(p,(60,190,60))):
        if q is not None:t[q>0]=(t[q>0]*.45+np.array(cc)*.55).astype(np.uint8)
    for q in fc:cv2.polylines(t,[P(q['q'])],True,(255,0,255),2)
    T.append(cv2.resize(t,(300,300)))
for k,f in EX:
    x=cv2.imread(glob.glob(f+'_*')[0]);add(k,cv2.resize(x,(640,round(640*x.shape[0]/x.shape[1])),interpolation=cv2.INTER_AREA),66)
open(R+'photos/tee-packs.txt','w').write(''.join(lines))
open(R+'tools/studio2/tee-packs.js','w').write('const TP='+json.dumps(out,separators=(',',':'))+',TPA='+json.dumps(at,separators=(',',':'))+';\n')
while len(T)%7:T.append(T[0]*0)
cv2.imwrite('/tmp/w2/tp.png',np.vstack([np.hstack(T[i:i+7]) for i in range(0,len(T),7)]));print(off,len(json.dumps(out)))
