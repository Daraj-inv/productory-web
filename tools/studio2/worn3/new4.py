"""STUDIO 25-28 (31 Dec 2026): 167 photos on people. Settings for wm.py (masks) and pk.py (places); run: python3 new4.py masks | pack"""
import sys,os,json,glob,cv2,numpy as np
sys.path[:0]=[os.path.dirname(os.path.abspath(__file__)),'/home/user/productory-web/tools/studio2']
import use,tab,wm
MAP=json.load(open('/mnt/project-files/photos/prompts/studio/people-which-photo-for-which-product.json'))
KEY={}   # '25_01' -> file, products
for f in sorted(glob.glob('/tmp/ph/S2[5-8]_*.jpg')):
    b=os.path.basename(f)[1:-4];k=b[:5];n=b[6:];KEY[k]=(f,MAP.get(n,[]),n)
miss=[(k,v[2]) for k,v in KEY.items() if not v[1]]
use.E.clear();use.S.clear();wm.FILES.clear()
for k,(f,p,n) in KEY.items():
    use.E[k]=p;wm.FILES[k+'f']=(f,'s'+k+'_'+n)
C,B,D=tab.COLR,tab.BAND,tab.DARK
rng=lambda s,a,b:[f'{s}_{i:02d}' for i in range(a,b+1)]
C.update({'25_41':'black','27_04':'any','27_10':'any','27_13':'any','27_34':'any','27_12':'any','27_30':'any','27_31':'any','28_03':'any','28_20':'any','28_27':'any','28_35':'any','25_08':None,**{k:'any' for k in rng('26',4,10)}})
B.update({'25_41':(522,1160),'25_42':(530,1166),'25_44':(0,655),'25_47':(0,560),'25_48':(490,1000),'25_49':(0,668),'25_45':(0,1100),'25_43':(0,930),'25_11':(0,900),'25_18':(0,900),'25_46':(0,900),'26_02':(0,1140),'26_03':(0,1150),
 '27_11':(560,1140),'27_12':(560,1142),'27_13':(600,870),'27_14':(560,860),'27_15':(0,900),'27_16':(0,1150),'27_17':(0,1142),'27_18':(820,1145),'27_19':(620,860),'27_24':(0,860),'27_26':(0,1140),'27_33':(0,1150),'27_35':(0,900),'27_36':(0,1130),'27_37':(0,1135),'27_38':(0,880),'27_39':(0,900),'27_40':(0,930),'27_41':(800,1130),
 '27_04':(200,700),'27_10':(200,640),'27_34':(200,690),'27_30':(200,700),'27_31':(150,680),'28_01':(0,300),'28_02':(0,300),'28_03':(0,290),'28_10':(330,600),'28_22':(700,1050),'28_20':(690,1090),'28_33':(560,1264),'28_35':(740,1100),'28_16':(0,300),'28_09':(0,300),'28_05':(0,330),'28_06':(0,420),'27_45':(0,420),
 **{k:(0,1150) for k in rng('26',11,16)},**{k:(0,1175) for k in rng('26',4,10)}})
for k in ('26_01','26_02','26_03'):tab.HIJ[k]=330
q=lambda *p:[list(p)]
C.update({'26_17':'free','28_21':'free','28_22':'free'})
D.update({'26_22':150,'28_04':150,'28_08':150,'28_14':150,'28_26':150,'28_33':150,'28_34':150,'26_25':150,'26_28':203,'26_29':203,'26_31':203})
B.update({'28_27':(690,1130),'26_28':(0,300),'26_29':(0,300),'26_31':(0,300),'26_32':(318,1264),'26_03':(0,1095),'27_10':(200,690),'27_12':(612,1142),'27_26':(0,1152),'27_39':(0,915),'27_40':(0,900),'27_41':(785,1130),'27_45':(0,560),'28_15':(0,940),'28_22':(735,1020)})
tab.HEMS.update({'26_03f':[(0,668),(300,668),(302,642),(552,642),(554,668)],'27_37f':[(0,700),(325,700),(327,632),(545,632),(547,700)]})
tab.CUT.update({'27_44f':[[(170,870),(270,880),(355,935),(370,1000),(400,1120),(170,1120)],[(690,870),(590,890),(520,950),(470,1010),(430,1120),(690,1120)]]})
tab.ONLY.update({'28_39f':[[(136,349),(170,325),(237,322),(290,370),(345,520),(385,670),(300,715),(203,586),(140,440)],[(430,360),(475,325),(559,340),(575,451),(552,536),(600,630),(542,735),(441,715),(366,650),(385,519)]],
'28_30f':q((222,675),(634,675),(634,963),(222,963)),'28_20f':q((200,738),(400,738),(410,1100),(200,1100)),'28_21f':q((190,735),(385,735),(400,1100),(190,1100)),'28_22f':q((190,735),(385,735),(385,1020),(190,1020)),
'27_45f':q((240,480),(300,320),(350,270),(480,270),(550,320),(625,470),(625,540),(540,560),(535,430),(330,430),(320,560),(240,540))})
tab.ADD.update({'28_30f':tab.ONLY['28_30f']});tab.SM.update({'28_19':300});tab.ADD['26_17f']=q((468,690),(490,690),(490,1052),(449,1055))
# the lower part of a two piece set starts at this height (middle of the seam)
tab.SPL.update({'25_45':650,'26_02':880,'26_03':640,'26_11':680,'26_13':855,'26_14':795,'26_15':775,'26_16':790,'27_15':640,'27_16':660,'27_17':650,'27_24':620,'27_26':665,'27_35':695,'27_36':680,'27_37':615,'27_38':660,'27_39':735})
# the shape is drawn by hand; skin and dark parts inside it are left out
FORCE={'26_28':q((355,235),(360,190),(370,160),(385,135),(410,118),(432,115),(460,122),(480,140),(495,170),(503,210),(505,235)),'26_29':q((348,262),(337,230),(337,200),(342,160),(355,130),(380,105),(420,92),(460,98),(485,120),(497,150),(502,190),(500,232)),
'26_31':q((353,240),(358,205),(365,170),(380,140),(405,115),(425,107),(455,115),(475,135),(490,165),(500,200),(503,232)),'28_30':q((222,675),(634,675),(634,963),(222,963))}
tab.ADD.pop('28_30f');tab.ONLY.pop('28_30f')
tab.CUT.update({'27_30f':q((388,230),(465,230),(462,262),(448,280),(432,300),(415,280),(398,258)),'27_31f':q((395,215),(462,215),(460,240),(448,272),(434,292),(415,262),(398,238))});tab.ONLY['28_27f']=q((163,716),(706,716),(706,1106),(163,1106));D.pop('28_34');tab.CUT['28_34f']=q((0,0),(848,0),(848,330),(0,330))
_m=wm.mask
def forced(n):
    im,p=wm.base(n);lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(int);L,a,b=lab[...,0],lab[...,1]-128,lab[...,2]-128;m=wm.poly(p.shape,FORCE[n[:5]])&~((a>5)&(b>9))
    if n[:2]=='26':m&=L>150
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5)));return n,wm.comps(m,1200),None
def anyc(n):
    """a coloured garment: everything of the person that is not skin, hair, the charcoal clothes, the shoes"""
    im,p=wm.base(n);H,W=p.shape;k=n[:5];lab=cv2.cvtColor(cv2.medianBlur(im,5),cv2.COLOR_BGR2LAB).astype(int);L,a,b=lab[...,0],lab[...,1]-128,lab[...,2]-128;per=p>.5;yy=np.arange(H)[:,None]*np.ones(W,int)
    skin=(a>5)&(b>9)&(L<243);ch=np.hypot(a,b)
    if k in('27_04','27_10','27_13','27_34'):m=per&(b<-7)&~skin
    elif k=='27_12':m=per&(L<75)&~skin
    elif k in('27_30','27_31'):m=per&((b>25)&((L>165)|(a>30))|((ch<11)&(L>120)))
    elif k=='28_03':m=per&(b<-4)&~skin
    elif k=='28_20':m=per&(b>8)&(L>70)
    elif k=='28_27':m=per&(L>105)&(ch<12)
    elif k=='28_35':m=per&skin
    elif k in('26_17','28_21','28_22'):m=((b>-4)&(L>150)&(ch<9))|(L>196)|(per&(L>130)&~skin)
    else:m=per&~skin
    if k in('27_30','27_31'):m&=~(skin&((yy<230)|((k=='27_31')&(a>4)&(yy<330))))
    y0,y1=B.get(k,(0,H));m&=(yy>=y0)&(yy<y1);m=cv2.morphologyEx(cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((9,9)));m=wm.comps(m,1500)
    c,l,st,_=cv2.connectedComponentsWithStats(1-m)
    for i in range(1,c):
        if st[i,4]<1500 and k!='28_20':m[l==i]=1
    if n in tab.ONLY:m&=wm.poly(m.shape,tab.ONLY[n]).astype(np.uint8)
    if n in tab.CUT:m[wm.poly(m.shape,tab.CUT[n])]=0
    if n in tab.ADD:m[wm.poly(m.shape,tab.ADD[n])]=1
    return n,m,None
def mask(n):return forced(n) if n[:5] in FORCE else anyc(n) if C.get(n[:5]) in('any','free') else _m(n)
wm.mask=mask
if __name__=='__main__':
    print('no product:',miss)
    if sys.argv[1]=='masks':
        ns=[k+'f' for k in KEY if len(sys.argv)<3 or any(k.startswith(a) for a in sys.argv[2:])];os.makedirs('/tmp/w2/m',exist_ok=True)
        from multiprocessing import Pool
        with Pool(4) as P:R=P.map(mask,ns,2)
        T=[]
        for n,m,b in R:
            cv2.imwrite(f'/tmp/w2/m/{n}.png',np.dstack([m*255,(b if b is not None else m*0)*255,m*0]));o=wm.base(n)[0].astype(np.float32);o[m>0]=o[m>0]*.55+np.array([60,60,255])*.45
            if b is not None:o[b>0]=o[b>0]*.55+np.array([255,140,0])*.45
            o=o.astype(np.uint8)
            for y in range(100,1264,100):o[y,:12]=0;cv2.putText(o,str(y),(0,y-3),0,.8,(0,0,0),2)
            o=cv2.resize(o,(284,424),interpolation=3);cv2.putText(o,n[:5],(70,16),0,.6,(0,0,0),2);T.append(o)
        for j in range(0,len(T),24):
            q=T[j:j+24]
            while len(q)%8:q.append(q[0]*0+255)
            cv2.imwrite(f'/tmp/w3/pp/m_{j//24}.jpg',np.vstack([np.hstack(q[i:i+8])for i in range(0,len(q),8)]))
        print(len(T))

    else:
        sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import pk,re
        from multiprocessing import Pool
        pk.base=wm.base
        ARM={'w25':(.402,.608,.358,.00435),'w26':(.403,.607,.36,.00426),'g26':(.395,.615,.382,.0056),'m27':(.385,.62,.348,.00435),'w27':(.402,.606,.36,.0043),'b27':(.38,.62,.366,.0062),'g27':(.392,.613,.374,.0058)}
        def who(k):
            z,i=k[:2],int(k[3:])
            if z=='25':return'w'
            if z=='26':return'g'if i==16 else'w'
            if z=='27':return'm'if i<32 or i==33 else'w'if i==32 else'b'if i<40 else'g'if i<42 else'n'
            return'w'if i in(6,7,11,12,15,16,17,18,19,20,21,25,28,29,30,31,32)else'm'
        pk.ARM.update(ARM);pk.who=who
        pk.ARMY.update({**dict.fromkeys(['25_03','25_05','25_10','25_14','25_19'],.33),'25_06':.31,'25_31':.33})
        WHO={**pk.WHO,'n':'On a baby'}
        HJR={'26_17':(255,500,385,760),'26_18':(445,470,565,720),'26_19':(310,470,455,740),'26_20':(330,440,530,530),'26_21':(350,390,520,450),'26_22':(390,480,600,800),'26_23':(330,440,530,600),'26_24':(330,420,530,520),'26_25':(330,330,520,580),'26_26':(330,430,530,590),'26_27':(370,125,480,190),'26_28':(385,122,480,156),'26_29':(375,100,475,134),'26_30':(380,105,480,150),'26_31':(395,118,470,142),'26_32':(225,560,385,900),'26_33':(320,470,560,560)}
        RC={'28_01':q(380,130,480,130,380,180),'28_02':q(380,130,480,130,380,180),'28_03':q(380,148,474,148,380,198),'28_04':q(375,262,495,262,375,306),'28_05':q(375,160,480,160,375,212),'28_06':q(380,150,484,150,380,215),'28_07':q(380,120,470,120,380,160),'28_08':q(360,520,495,520,360,640),'28_09':q(375,180,490,180,375,235),'28_10':q(370,490,490,490,370,550),'28_11':q(245,850,405,850,245,1060),'28_12':q(455,590,525,590,455,660),'28_13':q(395,900,470,900,395,1050),'28_14':q(352,540,405,540,352,590),'28_15':q(372,600,395,595,392,740),'28_16':q(340,140,520,140,340,215),
        '28_17':q(305,545,390,535,305,660),'28_18':q(235,890,375,895,235,1010),'28_19':q(275,520,385,520,268,670),'28_20':q(240,860,345,870,238,990),'28_21':q(235,850,318,855,232,985),'28_22':q(222,830,330,838,222,940),'28_23':q(235,860,365,860,230,985),'28_24':q(352,478,408,445,378,525),'28_25':q(215,880,360,880,215,1010),'28_26':q(320,730,540,730,320,960),'28_27':q(290,800,580,800,290,1010),'28_28':q(330,830,535,830,330,920),'28_29':q(330,840,540,840,330,960),'28_30':q(310,750,550,750,310,900),'28_31':q(340,830,535,830,340,1010),'28_32':q(370,800,480,800,370,1000),'28_33':q(300,760,560,760,300,980),
        '28_34':q(215,480,365,480,250,680)+q(540,480,680,480,545,680),'28_35':q(290,810,372,810,285,900)+q(455,810,540,820,455,890),'28_36':q(325,670,445,665,330,790)+q(590,670,715,665,600,790),'28_37':q(200,650,335,640,215,780)+q(455,620,610,630,440,760),'28_38':q(225,740,340,735,215,810)+q(435,700,560,700,440,770),'28_39':q(165,380,265,350,215,480)+q(470,350,560,350,450,480),'28_40':q(180,900,300,890,170,960)+q(560,905,650,905,560,980),
        '27_42':q(365,640,500,640,365,790),'27_43':q(365,640,500,640,365,790),'27_44':q(365,640,500,640,365,790),'27_45':q(390,295,480,295,390,345),'27_33':q(200,380,345,380,200,560)+q(520,430,660,430,520,590)}
        def one(k):
            cv2.setNumThreads(1);n=k+'f';im=wm.base(n)[0];M=cv2.imread(f'/tmp/w2/m/{n}.png');m,b=(M[...,0]>0).astype(np.uint8),(M[...,1]>0).astype(np.uint8);b=b if b.any()else None;p=KEY[k][1]
            it,sub=pk.P[p[0]];H,W=m.shape;z=k[:2];w={'id':'x'+n,'p':p,'l':'On the feet'if k>='28_34'else WHO[who(k)]+(', full body'if z!='28'and k<'27_42'and not'26_16'<k<'27'else'')}
            w['side']='top'if b is not None and any('bottom'in pk.P[i][0]['v']for i in p)else'front';ge={}
            if k in HJR:x0,y0,x1,y1=HJR[k];ge={'r':[round(x0/W,3),round(y0/H,3),round(x1/W,3),round(y1/H,3)]}
            elif k in RC:
                w['r']=[[round(v/(H if j%2 else W),4)for j,v in enumerate(r)]for (r,) in [(x,) for x in RC[k]]];
                if k<'28_34'and k!='27_33':w['hd']=.05
            elif it['t']not in('bottom','apron'):
                t=m.copy()
                if '26_03'<k<'26_17':t[:300 if k!='26_16'else 330]=0
                g=pk.place(t*255,k,it,sub,False)
                if g:
                    ge={a:([round(v,3)for v in x]if a in'LR'else x)for a,x in g.items()}
                    if'L'in ge:
                        if re.search(pk.WINGS,it['n'],re.I)or k in('27_25',):ge.update(L=[],R=[],U=1)
                        else:
                            r=None if k in pk.ARMY else pk.refine(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),m*255,ge,it['n'],.6 if re.search(pk.LONG,it['n']+sub,re.I)else 1.)
                            if r:r.pop('q');ge.update(r);ge['U']=1
            w['ge']=ge;w['box']=pk.box(m);L=[('',pk.webp(im,78)),(':m',pk.webp(pk.soft(m,im),62))]
            if b is not None:w['bx']=pk.box(b);L.append((':b',pk.webp(pk.soft(b,im),62)))
            return w,L
        globals()['one']=one
        with Pool(4)as Z:res=Z.map(one,sorted(KEY),2)
        tot=0
        for j in range(0,len(res),6):
            f=f'photos/w-k{j//6+1:02d}.txt';o=0;T=''
            for w,L in res[j:j+6]:
                w['f']=f
                for s_,d in L:
                    line=w['id']+s_+'\t'+d+'\n';z={'':'',':m':'m',':b':'b'}[s_];w[z+'o']=o;w[z+'n']=len(line)-1;o+=len(line);T+=line
            open(pk.R+f,'w').write(T);tot+=len(T)
        t=open(pk.R+'sv2-worn.js').read();i=t.index('window.SVW=')+11;old=[x for x in json.loads(t[i:].rstrip().rstrip(';'))if x['id'][:3]not in('x25','x26','x27','x28')]
        open(pk.R+'sv2-worn.js','w').write(t[:i]+json.dumps(old+[w for w,_ in res],separators=(',',':'))+';\n');print(len(res),'photos',round(tot/2**20,2),'MB')
