import math
def sv(n,b): open(f'/tmp/w/tiles/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">{b}</svg>')
R=lambda x,y,w,h,c:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'
for n,c in dict(cream='#F1EADC',navy='#1C2742',green='#1E4534',wine='#5E1A2A',sky='#A9C7DD',teal='#175E63',rust='#B4512F').items(): sv('s_'+n,R(0,0,1200,1200,c))
sv('grid',R(0,0,1200,1200,'#fff')+''.join(R(i*100,0,8,1200,'#c00')+R(0,i*100,1200,8,'#00c') for i in range(12))+R(0,0,60,60,'#000'))
sv('pin',R(0,0,1200,1200,'#1E4534')+''.join(R(i*100,0,50,1200,'#265441') for i in range(12)))
sv('hoops',R(0,0,1200,1200,'#1C2742')+R(0,0,1200,300,'#A9C7DD')+R(0,300,1200,24,'#F1EADC')+R(0,576,1200,24,'#F1EADC')+R(0,600,1200,300,'#A9C7DD')+R(0,900,1200,24,'#F1EADC')+R(0,1176,1200,24,'#F1EADC'))
w=''
cols=['#175E63','#1C6C70','#237A7C','#2C8987','#3A9994']
for i in range(24):
    y=i*50;d=f'M0 {y}'+''.join(f' L{x} {y+46*math.sin(x/1200*2*math.pi+i*2*math.pi/24)+18*math.sin(x/600*2*math.pi+1):.1f}' for x in range(0,1201,20));w+=f'<path d="{d}" fill="none" stroke="{cols[4] if i%4==0 else cols[2]}" stroke-width="{9 if i%4==0 else 4}"/>'
sv('waves',R(0,0,1200,1200,cols[0])+w)
f='';import random;random.seed(4);n=8;s=1200/n;c=['#B4512F','#BC5A35','#AB4929','#C4643D','#A24325']
for i in range(n):
    for j in range(n):
        x,y=i*s,j*s
        for t in ([(x,y),(x+s,y),(x,y+s)],[(x+s,y+s),(x+s,y),(x,y+s)]) if (i+j)%2 else ([(x,y),(x+s,y),(x+s,y+s)],[(x,y),(x,y+s),(x+s,y+s)]):
            k=random.choice(c);f+=f'<polygon points="{" ".join(f"{a:.0f},{b:.0f}" for a,b in t)}" fill="{k}" stroke="{k}"/>'
sv('facet',f)
sv('sash',R(0,0,1200,1200,'#F1EADC')+''.join(f'<path d="M{a-600} 1800 L{a+1800} -600" stroke="{c}" stroke-width="{w}"/>' for q in(0,-1200,1200) for a,c,w in[(q,'#C9A35B',330),(q,'#5E1A2A',290)]))
