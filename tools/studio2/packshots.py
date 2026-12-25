# STUDIO 21: photos of products in their packaging -> img/studio/ps-*.webp, and their outlines -> box.js (between the S21 marks)
# cloth = the part that takes the colour of the product, only = the paper or box that takes the colour of the pack
import cv2,numpy as np,json,re,sys,glob
S='/mnt/project-files/photos/studio-sets/21/';D='/home/user/productory-web/img/studio/';N=1000
c=lambda *p:[round(v/.66) for v in p]          # points read on a 660 px sheet
F={ # key: file, neutral (coloured cloth made white), kind of mask
 'bag-trousers':('01_bag_trousers',0),'bag-jeans':('02_bag_jeans',None),'bag-hoodie':('03_bag_hoodie',0),'bag-shirt':('04_bag_shirt',0),'bag-polo':('05_bag_polo',0),'bag-jacket':('06_bag_jacket',0),
 'bag-scrubs':('07_bag_scrubs',0),'bag-leggings':('08_bag_leggings',1),'bag-round':('09_bag_dress',0),'bag-baby':('10_bag_babysuit',0),'bag-burkini':('11_bag_burkini',1),'bag-hijab':('12_bag_hijab',1),
 'scarf-box':('13_box_hijab',1),'sock-band':('14_band_socks',0),'sock-card':('15_card_socks',0),'towel-band':('16_band_towel',0),'towel-ribbon':('17_ribbon_towels',0),'blanket-band':('18_band_blanket',1),
 'umbrella-sleeve':('19_sleeve_umbrella',None),'cap-box':('20_box_cap',0),'lipstick-card':('21_card_lipstick',None),'mascara-card':('22_card_mascara',None)}
CUT={'bag-trousers':[[255,200,345,200,345,223,342,244,323,246,324,308,319,381,312,499,298,650,273,685,255,667]],'bag-shirt':[c(140,60,234,60,234,108,228,122,163,134,140,136)],'bag-polo':[c(145,90,240,90,220,140,158,152,145,152)],'bag-jacket':[c(145,120,232,120,226,190,168,196,145,196)]}
CUT={k:v for k,v in CUT.items()}
PAPER={'sock-band':[c(228,258,427,258,427,397,228,397)],'sock-card':[c(242,59,417,59,417,251,242,251)],'towel-band':[c(142,246,518,246,518,417,142,417)],'blanket-band':[c(168,265,486,265,486,427,168,427)],
 'towel-ribbon':[c(332,212,387,190,453,254,393,286)],'scarf-box':[c(153,126,504,126,498,330,160,330),c(138,469,524,469,523,536,140,536)],
 'umbrella-sleeve':[c(274,168,387,168,386,300,384,570,372,590,288,590,276,575,277,300)],'lipstick-card':[c(208,83,451,83,451,572,208,572)],'mascara-card':[c(196,80,463,80,463,589,196,589)]}
CAP=[483, 344, 486, 338, 499, 336, 513, 339, 514, 346, 529, 349, 558, 357, 582, 364, 617, 381, 638, 401, 652, 423, 660, 436, 677, 467, 689, 500, 696, 534, 705, 575, 705, 586, 680, 586, 681, 640, 582, 640, 567, 633, 535, 626, 499, 625, 461, 627, 441, 632, 423, 639, 320, 640, 319, 589, 296, 586, 293, 575, 301, 536, 308, 504, 321, 471, 338, 436, 349, 416, 363, 398, 380, 381, 402, 370, 438, 356, 461, 350, 483, 348]
pts=lambda p:np.array(p,np.int32).reshape(-1,1,2)
HAND={'bag-leggings':c(214,151,445,151,447,172,477,174,477,549,183,550,181,440,188,360,195,250,200,186,207,180),
 'bag-burkini':c(265,145,285,160,333,168,385,160,402,145,412,165,428,178,470,180,473,240,472,505,466,506,466,550,200,550,198,507,185,505,184,400,178,250,180,185,245,170,250,158)}
def ring(x,y,r):return c(*[v for a in np.linspace(0,2*np.pi,17)[:-1] for v in(x+r*np.cos(a),y+r*np.sin(a))])
PAPER['sock-card'].append(ring(329,84,12));PAPER['lipstick-card']+=[ring(329,125,17),c(258,180,400,180,409,190,409,552,400,561,258,561,250,552,250,190)];PAPER['mascara-card']+=[ring(329,114,15),c(280,151,381,151,390,161,390,570,380,581,280,581,271,570,271,161)]
def contours(m,eps=1.1,big=350):return [cv2.approxPolyDP(q,eps,True).reshape(-1).tolist() for q in cv2.findContours(m,cv2.RETR_CCOMP,1)[0] if cv2.contourArea(q)>big]
def main():
    out={};T=[]
    for k,(f,neu) in F.items():
        x=cv2.resize(cv2.imread(S+f+'.jpg'),(N,N),interpolation=cv2.INTER_AREA);b=x.astype(int);L=cv2.cvtColor(x,cv2.COLOR_BGR2LAB)[...,0].astype(int);m=None
        if neu is not None:
            if k=='bag-burkini':m=(L<105)&(b[...,0]-b[...,2]>10)
            elif k=='bag-leggings':m=L<90
            elif neu:m=b[...,2]-b[...,0]>12
            elif k in('towel-ribbon','towel-band'):m=(b[...,0]-b[...,2]<24)&(L>150)
            else:m=(b[...,0]-b[...,2]<13)&(L>170)
            m=(m*255).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((13,13),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(15,15)))
            cs=[q for q in cv2.findContours(m,0,1)[0] if cv2.contourArea(q)>15000];m[:]=0;cv2.fillPoly(m,cs,255)
            for q in CUT.get(k,[]):cv2.fillPoly(m,[pts(q)],0)
            if k in HAND:m[:]=0;cv2.fillPoly(m,[pts(HAND[k])],255)
        if m is not None and k!='cap-box':  # over the light rim of the cloth, so that no white line is left around a colour
            r=9 if k in('blanket-band','sock-band','sock-card') else 5;soft=m;m=cv2.dilate(m,np.ones((r,r),np.uint8))
        e={}
        if k=='cap-box':
            cap=m*0;cv2.fillPoly(cap,[pts(CAP)],255);e['only']=contours(cv2.subtract(m,cap));m=cap
        elif k in PAPER:
            e['only']=PAPER[k]
            if m is not None:
                for q in PAPER[k]:cv2.fillPoly(m,[pts(q)],0)
                if k=='sock-card':m[:245,340:660]=0
        if m is not None:
            e['cloth']=contours(m)
            if neu:
                m0=cv2.bitwise_and(soft,m);a=cv2.GaussianBlur(m0,(0,0),1.2)/255.;g=L/255.;w=cv2.GaussianBlur(a,(0,0),28);bl=cv2.GaussianBlur(g*a,(0,0),28)/np.maximum(w,.03);det=np.clip(g/np.maximum(bl,.05),.3,1.6);big=np.clip(bl/np.percentile(bl[m0>0],80),.4,1.1)
                n=np.clip(.90*det**(.35 if k in('bag-leggings','bag-burkini') else .8)*big**.22,0,1)*255
                x=(x*(1-a[...,None])+np.dstack([n,n,n])*a[...,None]).astype(np.uint8)
        if k in HAND: # dark cloth seen again through the edge of the bag
            r=((cv2.cvtColor(x,cv2.COLOR_BGR2LAB)[...,0]<125)*255).astype(np.uint8);w=cv2.GaussianBlur(cv2.dilate(r,np.ones((5,5),np.uint8)),(0,0),1.5)[...,None]/255.;x=(x*(1-w)+(np.array([178,170,160])*.85+x*.15)*w).astype(np.uint8)
        # the plain backdrop has soft blotches: smooth it, only where there is no pack
        lo=cv2.GaussianBlur(x,(0,0),3).astype(np.float32);bk=cv2.GaussianBlur(x,(0,0),60).astype(np.float32);cor=np.array([x[:60,:60].mean((0,1)),x[:60,-60:].mean((0,1)),x[-60:,:60].mean((0,1)),x[-60:,-60:].mean((0,1))]);u=np.linspace(0,1,N)[None,:,None];v=np.linspace(0,1,N)[:,None,None]
        pl=(cor[0]*(1-u)+cor[1]*u)*(1-v)+(cor[2]*(1-u)+cor[3]*u)*v;far=(np.abs(lo-pl).max(2)<9).astype(np.uint8)*255;far=cv2.morphologyEx(far,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
        nl,lb=cv2.connectedComponents(far);far=((lb==lb[4,4])*255).astype(np.uint8);far=cv2.erode(far,np.ones((45,45),np.uint8));w=cv2.GaussianBlur(far,(0,0),16)[...,None]/255.;x=(x*(1-w)+pl*w+.5).astype(np.uint8)
        cv2.imwrite(D+f'ps-{k}.webp',x,[cv2.IMWRITE_WEBP_QUALITY,80])
        ed=np.concatenate([x[:8].reshape(-1,3),x[-8:].reshape(-1,3)]).mean(0);e['bd']='#%02X%02X%02X'%tuple(int(v) for v in ed[::-1]);out[k]=e
        o=x.copy()
        for q in e.get('cloth',[]):cv2.fillPoly(o,[pts(q)],(60,60,210))
        if e.get('only'):cv2.fillPoly(o,[pts(q) for q in e['only']],(60,190,60))
        T.append(cv2.resize(np.hstack([x[60:940,130:870],cv2.addWeighted(x,.5,o,.5,0)[60:940,130:870]]),(640,380),interpolation=3))
    while len(T)%3:T.append(T[0]*0)
    cv2.imwrite('/tmp/w2/s21/n.jpg',np.vstack([np.hstack(T[i:i+3]) for i in range(0,len(T),3)]))
    s=open('box.js').read();j='/*S21*/'+json.dumps(out,separators=(',',':'))+'/*S21*/'
    if '/*S21*/' in s:open('box.js','w').write(re.sub(r'/\*S21\*/.*?/\*S21\*/',lambda _:j,s,flags=re.S))
    print(len(j))
main()
