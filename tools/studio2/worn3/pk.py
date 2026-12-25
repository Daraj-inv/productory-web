import sys,json,re,cv2,numpy as np
from multiprocessing import Pool
sys.path[:0]=['/tmp/t2','/home/user/productory-web/tools/studio2']
from use import E,S;from tab import COLR
from geom import shape,SLEEVELESS
from worn import soft,box,webp
from seam import refine,WINGS
from wm import names,base,mask
from pk19 import AR,HOOD,LEG,CAPS,scale
R='/home/user/productory-web/'
D=json.load(open('/tmp/svd.json'));P={i['id']:(i,q['n'])for c in D['cats']for q in c['subs']for i in q['items']}
# the same people stand in the same place: underarms (left x, right x, y) and picture widths per cm
ARM={'m13':(.385,.62,.357,.00435),'w13':(.405,.601,.371,.0042),'b13':(.376,.62,.366,.0063),'g13':(.39,.612,.385,.0057),'w14':(.402,.608,.355,.0044),'m15':(.382,.63,.36,.0046),'w15':(.405,.606,.367,.0043),'b15':(.385,.627,.36,.0063),'g15':(.392,.613,.376,.0058),'w16':(.405,.6,.369,.0042),'m16':(.376,.631,.362,.0047),'g16':(.395,.615,.39,.0057)}
ARMY={**dict.fromkeys(['14_01','14_24','14_08','14_17','14_26'],.285),**dict.fromkeys(['15_06','15_09','15_20'],.305),'14_07':.33,'14_29':.33}   # short sleeves end above the usual underarm
ARM.update({'w18':ARM['w16'],'l18':ARM['w14'],'m18':ARM['m15']})
def who(k):
    s,i=k[:2],int(k[3:]);
    if s=='18':return 'm'if i==9 else 'w'if i<10 or i>36 else 'l'if i==10 or 26<i<37 else 'm'
    if s=='19':return 'b'if k in('19_23','19_24','19_26')else'w'if i<10 or 39<i<46 else'm'
    if s=='13':return 'w'if i<12 else 'm'if i<23 else 'b'if i<25 else 'g'
    if s=='14':return 'w'
    if s=='15':return 'w'if i in(2,4,6,9,15,17,19,20)else 'b'if 43<i<49 else 'g'if i>48 else 'm'
    if s=='16':return 'm'if 21<i<29 else 'g'if i>42 else 'w'
    return {6:'w',10:'w',12:'w',15:'w',16:'w',17:'w',19:'b',20:'w',21:'w',22:'w',23:'w',25:'w',26:'w',27:'w',28:'w'}.get(i,'m')
WHO={'l':'On a woman','m':'On a man','w':'On a woman','b':'On a boy','g':'On a girl'}
q=lambda *r:[list(r)]
RC={'17_01':q(383,112,473,112,383,160),'17_02':q(383,112,475,112,383,163),'17_03':q(378,115,482,115,378,170),'17_04':q(380,118,480,118,380,163),'17_05':q(380,118,480,118,380,165),'17_06':q(385,125,473,125,385,170),'17_07':q(380,115,480,115,380,165),'17_08':q(382,120,476,120,382,168),'17_09':q(385,146,485,146,385,180),'17_10':q(378,150,478,150,378,190),'17_11':q(385,132,475,132,385,182),'17_12':q(385,135,485,135,385,178),'17_13':q(390,94,480,94,390,142),'17_14':q(392,94,482,94,392,142),'17_15':q(385,128,480,128,385,183),'17_16':q(385,118,475,118,385,155),'17_17':q(385,140,475,140,385,178),'17_18':q(380,112,480,112,380,162),'17_19':q(375,115,470,115,375,165),
'17_20':q(500,920,622,905,504,1080),'17_21':q(533,860,625,850,543,1020),'17_22':q(524,835,612,825,539,1000),'17_23':q(520,890,615,878,526,1020),'17_25':q(313,595,405,592,312,662),'17_26':q(250,610,340,600,248,690),'17_27':q(533,786,602,781,537,817),'17_28':q(350,570,505,570,350,680),'17_29':q(365,455,428,400,395,490),'17_30':q(365,585,485,585,365,640),'17_31':q(522,810,620,806,524,915),'17_34':q(585,865,690,850,590,960),'17_35':q(648,500,758,500,648,640),'17_36':q(230,850,305,855,228,910),'17_37':q(370,500,490,500,370,580),
'17_39':q(290,885,345,885,290,950)+q(503,885,560,885,503,950),'17_40':q(268,730,345,730,275,850)+q(503,730,585,730,500,850),'17_41':q(262,740,345,740,270,880)+q(508,740,592,740,500,880),'17_42':q(270,680,360,680,280,830)+q(505,680,600,680,500,830),'17_43':q(255,640,345,640,275,800)+q(515,640,620,640,505,800),'17_44':q(265,1030,345,1030,255,1085)+q(510,1030,590,1030,520,1085),'17_45':q(258,825,335,825,262,920)+q(520,825,600,825,512,920),'17_46':q(275,740,358,740,285,870)+q(505,740,592,740,500,870),'17_47':q(290,775,375,775,305,900)+q(475,775,565,775,470,900)}
HJR={'16_39':(340,330,510,580),'16_42':(350,330,500,620),'16_44':(375,325,485,460),'16_40':(395,262,460,300),'16_41':(432,112,474,142)}
LONG='dress|gown|abaya|kaftan|jalabiya|thobe|kandura|dishdasha|djellaba|gandoura|takchita|burkini|robe|coat'
def place(m,k,it,sub,back):
    xl,xr,y,kk=ARM[who(k)+k[:2]];y=ARMY.get(k,y)
    if k in ARMY:   # below the sleeve only the body
        m=m.copy();H,W=m.shape;z=int(H*(.4 if ARMY[k]==.33 else ARMY[k]+.07));m[z:,:int(xl*W)-4]=0;m[z:,int(xr*W)+4:]=0
    n=it['n'];g=shape(m,n,sub,it.get('g'),back)
    if g is None:return None
    good='L'in g and'R'in g and max(g['lw'],g['rw'])<30 and abs(g['la']+g['ra'])<7 and abs(g['k']/kk-1)<.2 and abs(g['L'][15]-y)<.03 and abs(g['R'][15]-y)<.03 and abs(g['L'][14]-xl)<.03
    free=re.search(SLEEVELESS+'|racerback|dungaree|pinafore|apron|vest|waistcoat|basketball|slip|bib overall',n,re.I)
    if not good and free:   # no sleeves: only the scale and the middle
        for z in('L','R','la','ra','lw','rw','ll','rl','lc','rc'):g.pop(z,None)
    elif not good:g=shape(m,n,sub,it.get('g'),back,(xl,xr,y))
    if abs(g['cx']-(xl+xr)/2)>.012:g['cx']=round((xl+xr)/2,4)
    if k in ARMY and'lc'in g:   # both sleeves alike
        e=ARMY[k]==.33;c=(xl+xr)/2;d=(g['rc'][0]-g['lc'][0])/2;h=(g['rc'][1]+g['lc'][1])/2;g.update(la=16. if e else 22.,ra=-16. if e else -22.,lw=13. if e else 11.5,rw=13. if e else 11.5,ll=30. if e else 16.,rl=30. if e else 16.,lc=[round(c-d,4),round(h,4)],rc=[round(c+d,4),round(h,4)])
    g['k']=round(kk,5);return g
def white(im,m):
    """grey or beige cloth to white, so any colour can go on it"""
    e=cv2.erode(m,np.ones((9,9)));c=np.array([np.percentile(im[...,i][e>0],88)for i in range(3)]);o=np.clip(im*(246/c),0,255);a=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)[...,None];return (im*(1-a)+o*a).astype(np.uint8)
# sleeves seen from the side: the middle is the crease that runs down from the shoulder seam; width in cm; outline up to the back armhole
FIX={'19_21': (0.62, 11.5, None), '19_27': (0.5965, 13, None), '19_28': (0.557, 13, [0.575, 0.27, 0.55, 0.265, 0.525, 0.268, 0.502, 0.288, 0.493, 0.304, 0.499, 0.367, 0.498, 0.405, 0.556, 0.4035, 0.574, 0.412, 0.589, 0.4, 0.595, 0.377, 0.606, 0.336, 0.613, 0.3, 0.6, 0.281]), '19_26': (0.562, 7, [0.575, 0.292, 0.532, 0.31, 0.519, 0.352, 0.518, 0.395, 0.54, 0.39, 0.574, 0.385, 0.588, 0.398, 0.596, 0.37, 0.608, 0.336, 0.602, 0.312, 0.588, 0.298]), '19_41': (0.572, 10, [0.59, 0.253, 0.555, 0.267, 0.532, 0.308, 0.529, 0.372, 0.5366, 0.443, 0.519, 0.483, 0.507, 0.514, 0.495, 0.546, 0.545, 0.558, 0.562, 0.53, 0.579, 0.5, 0.593, 0.46, 0.602, 0.42, 0.61, 0.38, 0.627, 0.34, 0.622, 0.285, 0.61, 0.262]), '19_37': (0.565, None, None), '19_43': (0.562, None, None)}
def left(n):
    """a photo of the left side: the place of the sleeve and leg prints is set by hand (pk19.py)"""
    k=n[:5];im=base(n)[0];M=cv2.imread(f'/tmp/w2/m/{n}.png');m,b=(M[...,0]>0).astype(np.uint8),(M[...,1]>0).astype(np.uint8);b=b if b.any()else None
    if not E[k]+S.get(k,[]):return None
    H,W=m.shape;P2=lambda p:[round(v/(H if j%2 else W),4)for q in p for j,v in enumerate(q)];u=scale(k[3:]);z=k[3:];w={'id':'x'+n,'sd':1,'p':E[k],'l':'Left side','side':'top'if b is not None else'front'}
    if S.get(k):w['q']=S[k]
    ge={'k':round(u/W,5),'cx':.55,'s':.2};sa={}
    if z in AR:
        p,(x,y,a)=AR[z];fl=k in('19_28','19_37')
        if fl:p=[(W-1-q[0],q[1])for q in p];x=W-1-x;a=-a;im,m=im[:,::-1].copy(),m[:,::-1].copy()
        ge.update(R=P2(p),ra=a,cx=round(x/W,4),s=round(min(q[1]for q in p)/H,4));
        xs=np.where(cv2.fillPoly(np.zeros((H,W),np.uint8),[np.array(p,np.int32)],1)[int(y)])[0];sa['ls']=[round(x/W,4),round(y/H,4),a,60,round((xs[-1]-xs[0])/u*.97,1)]
    if z in HOOD:ge['Q']={'h':[P2(HOOD[z])]}
    if z in LEG:
        x0,y0,x1,y1=LEG[z];sa['lo']=[round((x0+x1)/2/W,4),round((y0+y1)/2/H,4),round(-float(np.degrees(np.arctan2(x1-x0,y1-y0))),1),round((y1-y0)/u,1)]
        if z not in AR:ge.update(cx=round((x0+x1)/2/W,4),s=round(y0/H,4))
    if z in CAPS:x,y,a=CAPS[z];sa['sd']=[round(x/W,4),round(y/H,4),a];ge.update(cx=round(x/W,4),s=.12)
    if k in FIX:
        x,c,R=FIX[k];sa['ls'][0]=ge['cx']=x
        if c:sa['ls'][4]=c
        if R:ge['R']=R
    w.update(sa=sa,ge=ge,box=box(m));L=[('',webp(im,Q)),(':m',webp(soft(m,im),62))]
    if b is not None:w['bx']=box(b);L.append((':b',webp(soft(b,im),62)))
    return w,L
def one(n):
    if n[:2]=='19':return left(n)
    cv2.setNumThreads(1);k,back=n[:5],n[5]=='b';im=base(n)[0];M=cv2.imread(f'/tmp/w2/m/{n}.png');m,b=(M[...,0]>0).astype(np.uint8),(M[...,1]>0).astype(np.uint8);b=b if b.any()else None
    ok=lambda i:not back or'back'in P[i][0]['v'];p=[i for i in E[k]if ok(i)];s=[i for i in S.get(k,[])if ok(i)]
    if not p+s:return None
    if k in('15_16','15_17','17_06'):
        im=white(im,m)
        if b is not None:im=white(im,b)
    it,sub=P[(p+s)[0]];H,W=m.shape;w={'id':'x'+n,'p':p,'l':WHO[who(k)]+(', full body'if k[:2]!='17'else'')+(', back'if back else'')}
    if s:w['q']=s
    if k[:2]=='17'and k>='17_39':w['l']='On the feet'
    set_=b is not None;w['side']='back'if back else'top'if set_ and any('bottom'in P[i][0]['v']for i in p+s)else'front'
    ge={}
    if k in HJR:x0,y0,x1,y1=HJR[k];ge={'r':[round(x0/W,3),round(y0/H,3),round(x1/W,3),round(y1/H,3)]}
    elif k in RC:
        w['r']=[[round(v/(H if j%2 else W),4)for j,v in enumerate(r)]for r in RC[k]]
        if k[:2]!='17'or k<'17_39':w['hd']=.05
    elif it['t']!='bottom'and it['t']!='apron':
        t=m.copy()
        if 30<=int(k[3:])<38 and k[:2]=='16'or k in('16_20','16_43'):t[:(300 if k!='16_43' else 345)]=0   # the hood of a burkini is not the shoulder
        g=place(t*255,k,it,sub,back)
        if g:
            ge={a:([round(v,3)for v in x]if a in'LR'else x)for a,x in g.items()}
            if'L'in ge:
                if re.search(WINGS,it['n'],re.I)or k in('16_02','16_13','16_35'):ge.update(L=[],R=[],U=1)
                else:
                    r=None if k in ARMY else refine(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),m*255,ge,it['n'],.6 if re.search(LONG,it['n']+sub,re.I)else 1.)
                    if r:r.pop('q');ge.update(r);ge['U']=1
    w['ge']=ge;w['box']=box(m);sm=soft(m,im);L=[('',webp(im,Q)),(':m',webp(sm,62))]
    if set_:w['bx']=box(b);L.append((':b',webp(soft(b,im),62)))
    return w,L
Q=78
if __name__=='__main__':
    ns=names() if len(sys.argv)<2 else sys.argv[1:]
    with Pool(4)as Z:res=[r for r in Z.map(one,ns,4)if r]
    F={};N=dict(zip(('13','14','15','16','17','18','19'),'abcdehj'))
    for w,L in res:
        f=N[w['id'][1:3]];a=F.setdefault(f,[]);w['f']=f'photos/w-{f}.txt'
        for s_,d in L:
            o=sum(map(len,a));line=w['id']+s_+'\t'+d+'\n';a.append(line);z={'':'',':m':'m',':b':'b'}[s_];w[z+'o']=o;w[z+'n']=len(line)-1
    tot=0
    for f,a in F.items():open(R+f'photos/w-{f}.txt','w').write(''.join(a));tot+=sum(map(len,a));print(f,sum(map(len,a))//1024,'KB')
    print(len(res),'photos',round(tot/2**20,2),'MB')
    t=open(R+'sv2-worn.js').read();i=t.index('window.SVW=')+11;old=[x for x in json.loads(t[i:].rstrip().rstrip(';'))if x['id'][0]!='x']
    open(R+'sv2-worn.js','w').write(t[:i]+json.dumps([w for w,_ in res]+old,separators=(',',':'))+';\n')
