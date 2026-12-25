import math,json
# design in card pixels (394 x 493 frame); cal = px per cm, y of the pattern origin, tile cm
CAL=dict(blouse=(4.1,62,110),suit=(3.05,70,150),trunk=(5.86,95,110),bomber=(3.5,58,130),shirt=(4.1,62,110))
def sv(n,cal,bg,b,defs=''):
    p,cy,cm=CAL[cal];s=1200/(cm*p)
    g=f'<g transform="scale({s:.4f}) translate(-197,{-cy})">{b}</g>'
    c=''.join(f'<g transform="translate({x},0)">{g}</g>' for x in(0,1200))
    open(f'/tmp/w/tiles/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="3600" height="3600" viewBox="0 0 1200 1200"><defs>{defs}</defs><rect width="1200" height="1200" fill="{bg}"/>{c}</svg>')
def petal(cx,cy,L,W,a,st,fill='none',w=1.3,n=7,o=.7):
    d=f'M0 0 C{W} {-L*.3} {W*.75} {-L*.82} {W*.05} {-L} C{-W*.75} {-L*.82} {-W} {-L*.3} 0 0Z'
    v=''.join(f'<path d="M0 {-L*.05} C{W*k} {-L*.35} {W*k*.72} {-L*.76} {W*k*.18} {-L*(.94-abs(k)*.14)}" fill="none" stroke="{st}" stroke-width="{w*.5}" opacity="{o}"/>' for k in[(i-(n-1)/2)/(n/2+.4) for i in range(n)])
    return f'<g transform="translate({cx},{cy}) rotate({a})"><path d="{d}" fill="{fill}" stroke="{st}" stroke-width="{w}"/>{v}</g>'
def lily(x,y,k,st,bg,flip=1,hem=(250,470)):
    hx,hy=hem;t=f'<path d="M{hx} {hy} C{hx-10} {hy-110} {x+60*flip} {y+120} {x} {y}" stroke="{st}" stroke-width="2" fill="none"/>'
    lv=petal((hx+x)/2+18*flip,(hy+y)/2+25,95*k,17*k,60*flip,st,bg)+petal((hx+x)/2+22*flip,(hy+y)/2+60,105*k,17*k,-52*flip,st,bg)
    fl=''.join(petal(x,y,L*k,W*k,a*flip,st,bg) for a,L,W in[(-95,92,24),(88,90,24),(-52,120,30),(48,116,30),(-6,130,32)])
    sm=''.join(f'<path d="M{x} {y} q{4*i} {-30*k} {9*i*k} {-62*k}" stroke="{st}" stroke-width="1" fill="none"/><circle cx="{x+9*i*k}" cy="{y-63*k}" r="2.4" fill="{st}"/>' for i in(-2,-1,0,1,2))
    return t+lv+fl+sm
sv('q_b1','blouse','#143F33',lily(158,205,1.05,'#D9BC82','#143F33',1,(262,460)))
sv('q_b2','blouse','#F3EEE4',lily(158,205,1.05,'#1D2B45','#F3EEE4',1,(262,460)))
g='<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="450"><stop offset="0" stop-color="#F3EEE4"/><stop offset=".42" stop-color="#EFE6DA"/><stop offset=".68" stop-color="#C98F78"/><stop offset="1" stop-color="#5A1A2A"/></linearGradient>'
sv('q_b3','blouse','#F3EEE4','<rect x="-200" y="40" width="800" height="520" fill="url(#g)"/>',g)
def rib(pts,w,c,o=0):
    # catmull through points with width profile
    P=[pts[0]]+pts+[pts[-1]];C=[]
    for i in range(1,len(P)-2):
        for j in range(24):
            t=j/24;C.append(tuple(.5*(2*P[i][k]+(P[i+1][k]-P[i-1][k])*t+(2*P[i-1][k]-5*P[i][k]+4*P[i+1][k]-P[i+2][k])*t*t+(3*P[i][k]-P[i-1][k]-3*P[i+1][k]+P[i+2][k])*t**3) for k in(0,1)))
    A=[];B=[];N=len(C)
    for i,(x,y) in enumerate(C):
        a=C[max(0,i-1)];b=C[min(N-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy) or 1;nx,ny=-dy/l,dx/l
        f=.45+.75*math.sin(math.pi*i/N);A.append((x+nx*(o*f+w*f/2),y+ny*(o*f+w*f/2)));B.append((x+nx*(o*f-w*f/2),y+ny*(o*f-w*f/2)))
    return '<path d="M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in A+B[::-1])+f'Z" fill="{c}"/>'
S=[(60,150),(130,175),(225,235),(255,310),(170,365),(90,420)]
sv('q_s1','suit','#17181A',rib(S,46,'#F0E8D8')+rib(S,3.5,'#C79A4B',31)+rib(S,2,'#C79A4B',-31))
sv('q_s2','suit','#5C1B26',rib(S,46,'#EED9C4')+rib(S,14,'#C06A45',36))
sv('q_s3','suit','#0F3D44',lily(160,265,.95,'#E9D7AE','#0F3D44',1,(235,470)))
T=[(10,330),(110,300),(190,215),(290,170),(400,60)]
sv('q_w1','trunk','#123F47',rib(T,44,'#EFE6D4')+rib(T,18,'#C4633B',38)+rib(T,5,'#D9A35A',54))
sv('q_w2','trunk','#1B2540',''.join(rib(T,20,c,o) for c,o in[('#EFE6D4',-34),('#D9A35A',-10),('#C4633B',14),('#7E2F35',38)]))
g2='<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="95" x2="0" y2="395"><stop offset="0" stop-color="#E7A45E"/><stop offset=".3" stop-color="#D27743"/><stop offset=".6" stop-color="#6F2F3E"/><stop offset=".85" stop-color="#1B2540"/></linearGradient>'
sv('q_w3','trunk','#1B2540','<rect x="-200" y="80" width="800" height="400" fill="url(#g)"/>',g2)
fan=lambda c:''.join(f'<path d="M{110+i*2.2} 420 C{118+i*5} {330-i*2} {150+i*7} {230+i*3} {205+i*6.5} {70+i*6}" stroke="{c}" stroke-width="{1.1 if i%3 else 2}" fill="none"/>' for i in range(16))
sv('q_j1','bomber','#16233A',fan('#C9A05A'));sv('q_j2','bomber','#4C1524',fan('#E3BFA0'))
BR=[(120,430),(140,330),(175,250),(250,190),(300,110)]
sv('q_j3','bomber','#1C3B2F',rib(BR,30,'#E9DFCB')+rib(BR,10,'#B9824A',27))
# embroidered bib along the placket
def bib(c,c2,bg):
    o=''
    for sx in(-1,1):
        for col,x in enumerate((17,33)):
            for i in range(17):
                y=78+i*11.5;X=197+sx*x
                if y>255-(col*24): continue
                o+=f'<path d="M{X} {y-5} L{X+5} {y} L{X} {y+5} L{X-5} {y}Z" fill="{c if (i+col)%2 else "none"}" stroke="{c}" stroke-width="1"/>'
        for x,w in((8,1.6),(25,.9),(41,1.6)): o+=f'<path d="M{197+sx*x} 62 V{268 if x<30 else 240}" stroke="{c2}" stroke-width="{w}" stroke-dasharray="4 1.4"/>'
        o+=f'<path d="M{197+sx*8} 268 L{197+sx*41} 240" stroke="{c2}" stroke-width="1.6" stroke-dasharray="4 1.4"/>'
    return o
sv('q_g1','shirt','#22304A',bib('#EADFC9','#C99A5B',0));sv('q_g2','shirt','#EFE7D8',bib('#8E3B24','#22304A',0));sv('q_g3','shirt','#4A5038',bib('#EFE6D4','#D9A35A',0))
for n,c in dict(g1='#22304A',g2='#EFE7D8',g3='#4A5038',b1='#143F33',b2='#F3EEE4',j1='#16233A',j2='#4C1524',j3='#1C3B2F').items():
    open(f'/tmp/w/tiles/c_{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="{c}"/></svg>')
L=[]
for k,id,cal,n in[('b','shirts-w9','blouse',3),('g','shirts-m16','shirt',3),('w','prod-m2','trunk',3),('s','prod-w9','suit',3),('j','jackets-w1','bomber',3)]:
    for i in range(1,n+1):
        f=f'q_{k}{i}';sl=f if f=='q_b3' else f'c_{k}{i}'
        m={'f':f,'rs':sl,'ls':sl} if k=='b' else {'fr':f,'fl':f,'rs':sl,'ls':sl} if k in'gj' else {'f':f}
        L.append(dict(o=f,id=id,map=m,cm=CAL[cal][2]))
json.dump(L,open('/tmp/w/j5.json','w'))
