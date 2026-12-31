"""Placed designs for the cards of Design Your Own: one design per product, drawn for its place on the garment (hem, side, shoulder, front bands), never a repeated pattern.
Every function draws in the box of the garment: height 1000, width W (its real proportion). c = colours, the first one is the cloth."""
import math
def petal(cx,cy,L,W,a,st,fill='none',w=2.4,n=7,o=.7):
    d=f'M0 0 C{W} {-L*.3} {W*.75} {-L*.82} {W*.05} {-L} C{-W*.75} {-L*.82} {-W} {-L*.3} 0 0Z'
    v=''.join(f'<path d="M0 {-L*.05} C{W*k} {-L*.35} {W*k*.72} {-L*.76} {W*k*.18} {-L*(.94-abs(k)*.14)}" fill="none" stroke="{st}" stroke-width="{w*.5}" opacity="{o}"/>' for k in[(i-(n-1)/2)/(n/2+.4) for i in range(n)])
    return f'<g transform="translate({cx:.1f},{cy:.1f}) rotate({a})"><path d="{d}" fill="{fill}" stroke="{st}" stroke-width="{w}"/>{v}</g>'
def curve(pts,n=24):
    P=[pts[0]]+list(pts)+[pts[-1]];C=[]
    for i in range(1,len(P)-2):
        for j in range(n):
            t=j/n;C.append(tuple(.5*(2*P[i][k]+(P[i+1][k]-P[i-1][k])*t+(2*P[i-1][k]-5*P[i][k]+4*P[i+1][k]-P[i+2][k])*t*t+(3*P[i][k]-P[i-1][k]-3*P[i+1][k]+P[i+2][k])*t**3) for k in(0,1)))
    return C+[pts[-1]]
def ribbon(pts,w,c,o=0):
    C=curve(pts);A=[];B=[];N=len(C)
    for i,(x,y) in enumerate(C):
        a=C[max(0,i-1)];b=C[min(N-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy) or 1;nx,ny=-dy/l,dx/l
        f=.45+.75*math.sin(math.pi*i/N);A.append((x+nx*(o*f+w*f/2),y+ny*(o*f+w*f/2)));B.append((x+nx*(o*f-w*f/2),y+ny*(o*f-w*f/2)))
    return '<path d="M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in A+B[::-1])+f'Z" fill="{c}"/>'
def flower(x,y,k,st,fill,w=2.4):
    return ''.join(petal(x,y,L*k,Wd*k,a,st,fill,w) for a,L,Wd in[(-95,92,24),(88,90,24),(-52,120,30),(48,116,30),(-6,130,32)])+''.join(f'<path d="M{x} {y} q{4*i} {-30*k} {9*i*k} {-62*k}" stroke="{st}" stroke-width="{w*.7}" fill="none"/><circle cx="{x+9*i*k}" cy="{y-63*k}" r="{w*1.8}" fill="{st}"/>' for i in(-2,-1,0,1,2))
# small blossoms: a closed tulip and a round daisy (never pointed leaves in a fan: they read as a hemp leaf)
def tulip(x,y,k,st,fill,w=2.4):
    p=lambda a,L,W:f'<path transform="translate({x:.1f},{y:.1f}) rotate({a})" d="M0 0 C{W*k} {-L*k*.1} {W*k} {-L*k*.7} 0 {-L*k} C{-W*k} {-L*k*.7} {-W*k} {-L*k*.1} 0 0Z" fill="{fill}" stroke="{st}" stroke-width="{w}"/>'
    return p(-24,112,44)+p(24,112,44)+p(0,118,42)
def daisy(x,y,r,st,fill,w=2,n=10):
    return ''.join(f'<ellipse cx="{x:.1f}" cy="{y-r*.62:.1f}" rx="{r*.17:.1f}" ry="{r*.36:.1f}" transform="rotate({i*360/n} {x:.1f} {y:.1f})" fill="{fill}" stroke="{st}" stroke-width="{w}"/>' for i in range(n))+f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*.2:.1f}" fill="{st}"/>'
def ground(W,c,d=''): return f'<defs>{d}</defs><rect x="-50" y="-50" width="{W+100}" height="1100" fill="{c}"/>'
# one tall line flower that grows from the hem
def lily(W,c,k=2.0,x=.42,y=.42,hx=.62):
    x*=W;hx*=W;y*=1000
    s=f'<path d="M{hx} 1010 C{hx} 820 {x+30} {y+240} {x} {y}" stroke="{c[1]}" stroke-width="3.4" fill="none"/>'
    m=(y+1000)/2
    return ground(W,c[0])+s+petal((hx+x)/2+20,m+30,120*k,22*k,58,c[1],c[2] if len(c)>2 else c[0])+petal((hx+x)/2+30,m+130,130*k,22*k,-50,c[1],c[2] if len(c)>2 else c[0])+flower(x,y,k,c[1],c[2] if len(c)>2 else c[0])
# garden at the hem: stems of different heights
def garden(W,c,top=.52,n=5):
    o=ground(W,c[0]);H=[.0,.55,.2,.75,.35,.6,.1]
    for i in range(n):
        x=W*(i+.5)/n;y=1000*(top+(1-top)*.62*H[i%7]);t=c[1+i%(len(c)-1)]
        o+=f'<path d="M{x+(14 if i%2 else -14)} 1010 Q{x+(30 if i%2 else -30)} {(y+1000)/2} {x} {y}" stroke="{c[1]}" stroke-width="3" fill="none"/>'
        o+=petal(x,(y+1010)/2+30,110,20,52 if i%2 else -52,c[1],c[0])+(tulip(x,y+30,W/n/125,c[1],t if len(c)>2 else c[0],2) if i%2 else daisy(x,y,W/n*.42,c[1],t if len(c)>2 else c[0]))
    return o
def ombre(W,c,top=.3):
    s=''.join(f'<stop offset="{top+(1-top)*i/(len(c)-1) if i else top*.6:.2f}" stop-color="{k}"/>' for i,k in enumerate(c))
    return ground(W,'url(#g)',f'<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">{s}</linearGradient>')
# broad bands that sweep over the body
def sweep(W,c,w=.13,flip=0,y=0):
    P=[(-.1,.98),(.25,.86),(.48,.62),(.62,.36),(1.1,.1)];P=[((1-a if flip else a)*W,(b+y)*1000) for a,b in P];w*=min(W,900)
    n=len(c)-1;return ground(W,c[0])+''.join(ribbon(P,w*(1 if i==0 else .42),k,0 if i==0 else (-1 if flip else 1)*w*(.45+.52*i)) for i,k in enumerate(c[1:]))
def fan(W,c,flip=0,n=20):
    o=ground(W,c[0]);X=lambda v:(W-v) if flip else v
    for i in range(n):
        t=i/(n-1);o+=f'<path d="M{X(W*(.30+t*.10))} 1010 C{X(W*(.32+t*.2))} 760 {X(W*(.45+t*.35))} 480 {X(W*(.5+t*.6))} -10" stroke="{c[1+(i%3==0 and len(c)>2)]}" stroke-width="{2 if i%3 else 4}" fill="none"/>'
    return o
# border at the hem: arches, diamonds or steps between fine lines
def border(W,c,h=.17,kind='arch',up=0,n=None):
    y0=1000*(1-h);H=1000*h;o=ground(W,c[0]);n=n or max(4,round(W/(H*.62)));s=W/n
    if up=='band': o+=f'<rect x="-50" y="{y0}" width="{W+100}" height="{H+60}" fill="{c[2]}"/>'
    for i in range(-1,n+1):
        x=i*s
        if kind=='arch':
            for r,k in((1,c[1]),(.72,c[-1]),(.44,c[1])): o+=f'<path d="M{x+s/2-s/2*r} 1010 V{y0+H*.62} A{s/2*r} {H*.5*r} 0 0 1 {x+s/2+s/2*r} {y0+H*.62} V1010" fill="none" stroke="{k}" stroke-width="3.4"/>'
        elif kind=='dia':
            for r,k in((1,c[1]),(.62,c[-1]),(.26,c[1])): o+=f'<path d="M{x+s/2} {y0+H*.5-H*.42*r} L{x+s/2+s/2*r} {y0+H*.5} L{x+s/2} {y0+H*.5+H*.42*r} L{x+s/2-s/2*r} {y0+H*.5}Z" fill="{k if r<.3 else "none"}" stroke="{k}" stroke-width="3.4"/>'
        else:
            o+=daisy(x+s/2,y0+H*.46,min(s*.46,H*.44),c[1],c[2] if len(c)>2 else 'none',2.4)+f'<circle cx="{x+s}" cy="{y0+H*.46}" r="4" fill="{c[1]}"/>'
    for y,w in((y0-H*.12,5),(y0-H*.2,2)): o+=f'<path d="M-50 {y} H{W+50}" stroke="{c[1]}" stroke-width="{w}"/>'
    return o
# two bands of stitching along the front opening, with a pointed end
def placket(W,c,y0=.1,y1=.62,x=.05,cx=.5,s=1):
    o=ground(W,c[0]);C=W*cx;a=1000*y0;b=1000*y1;p=20*s
    for sg in(-1,1):
        for col in(0,1):
            X=C+sg*(W*x+p*(.9+1.9*col));i=0;y=a+p
            while y<b-p*(1+2*col):
                o+=f'<path d="M{X} {y-p*.72} L{X+p*.72} {y} L{X} {y+p*.72} L{X-p*.72} {y}Z" fill="{c[1] if (i+col)%2 else "none"}" stroke="{c[1]}" stroke-width="2"/>';y+=p*1.7;i+=1
        A=C+sg*W*x;B=A+sg*p*3.7
        o+=f'<path d="M{A} {a} V{b} L{B} {b-p*2.4} V{a}" fill="none" stroke="{c[-1]}" stroke-width="3.4" stroke-dasharray="9 3"/>'
    return o
# clean blocks of colour with one fine line
def block(W,c,kind='diag',y=.5):
    if kind=='diag': p=f'M-50 {1000*(y+.18)} L{W+50} {1000*(y-.18)} V1050 H-50Z';l=f'M-50 {1000*(y+.18)-16} L{W+50} {1000*(y-.18)-16}'
    elif kind=='wave': p=f'M-50 {1000*(y+.1)} C{W*.3} {1000*(y-.16)} {W*.6} {1000*(y+.24)} {W+50} {1000*(y-.06)} V1050 H-50Z';l=f'M-50 {1000*(y+.1)-18} C{W*.3} {1000*(y-.16)-18} {W*.6} {1000*(y+.24)-18} {W+50} {1000*(y-.06)-18}'
    else: p=f'M-50 {1000*y} H{W+50} V1050 H-50Z';l=f'M-50 {1000*y-14} H{W+50}'
    return ground(W,c[0])+f'<path d="{p}" fill="{c[1]}"/><path d="{l}" stroke="{c[2]}" stroke-width="7" fill="none"/>'+(f'<path d="{p}" fill="{c[3]}" transform="translate(0,{1000*(1-y)*.45})"/>' if len(c)>3 else '')
# big painted flowers at one shoulder and the opposite hem
def paint(W,c,pos=((.2,.2,1.0),(.85,.86,1.25))):
    o=ground(W,c[0],'<filter id="b" x="-.3" y="-.3" width="1.6" height="1.6"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter>')
    for i,(x,y,k) in enumerate(pos):
        x*=W;y*=1000;R=150*k*min(1.3,W/480);o+='<g filter="url(#b)">'
        for a,f in((200,.95),(320,.9),(95,1),(20,.9),(150,.92),(265,1)):
            dx,dy=math.cos(math.radians(a))*R*.5,math.sin(math.radians(a))*R*.5
            o+=f'<ellipse cx="{x+dx:.0f}" cy="{y+dy:.0f}" rx="{R*.62*f:.0f}" ry="{R*.46*f:.0f}" transform="rotate({a} {x+dx:.0f} {y+dy:.0f})" fill="{c[1+(a//5)%2]}" opacity=".88"/>'
        o+=f'<circle cx="{x}" cy="{y}" r="{R*.2:.0f}" fill="{c[3]}"/></g>'
        for a in range(0,360,24): o+=f'<circle cx="{x+math.cos(math.radians(a))*R*.31:.0f}" cy="{y+math.sin(math.radians(a))*R*.31:.0f}" r="{R*.028:.1f}" fill="{c[3]}"/>'
        o+=''.join(petal(x+(1 if x<W/2 else -1)*R*.55,y+(.6 if y<500 else -.6)*R,R*1.35,R*.2,a,c[4],c[4],2,5) for a in((115,150) if y<500 else (-35,-68)))
    return o
# side bands for leggings and trousers
def side(W,c,w=.09,wave=0):
    o=ground(W,c[0])
    for sg in(0,1):
        X=lambda v:W-v if sg else v
        for i,k in enumerate(c[1:]):
            a=W*w*(1.25+1.15*i) if i else W*w*1.0;b=W*w*(.95+1.15*i) if i else -60
            if wave: o+=f'<path d="M{X(a)} -10 C{X(a+W*wave)} 260 {X(a-W*wave*.4)} 520 {X(a+W*wave*.8)} 1010 L{X(b+(W*wave*.8 if i else 0))} 1010 C{X(b-(W*wave*.4 if i else 0))} 520 {X(b+(W*wave if i else 0))} 260 {X(b)} -10Z" fill="{k}"/>'
            else: o+=f'<path d="M{X(b)} -10 H{X(a)} V1010 H{X(b)}Z" fill="{k}"/>'
    return o
# scarves: frame lines and flowers in opposite corners
def frame(W,c,m=36,k=1.5):
    o=ground(W,c[0])
    for d,w,s in((m,9,c[1]),(m+18,2.5,c[1]),(m+34,2.5,c[-1])): o+=f'<rect x="{d}" y="{d}" width="{W-2*d}" height="{1000-2*d}" fill="none" stroke="{s}" stroke-width="{w}"/>'
    for t in('',f'rotate(180 {W/2} 500)'):
        o+=f'<g transform="{t}"><path d="M{W-m-34} 520 Q{W*.6} 700 {W*.42} {1000-m-34}" stroke="{c[1]}" stroke-width="3" fill="none"/>{petal(W*.62,760,130*k,24*k,-60,c[1],c[0])}{petal(W*.72,660,120*k,22*k,-20,c[1],c[0])}{petal(W*.66,720,110*k,20*k,100,c[1],c[0])}{flower(W*.52,860,k*.95,c[1],c[2] if len(c)>2 else c[0])}</g>'
    return o
# veins: one big leaf over the whole piece
def leaf(W,c,a=-24):
    return ground(W,c[0])+petal(W*.62,1120,1150,W*.42,a,c[1],c[2] if len(c)>2 else c[0],3,13,.85)
def sun(W,c,y=.62,r=.3,x=.5):
    R=r*min(W,900);X=x*W;Y=y*1000;o=ground(W,c[0])
    o+=f'<circle cx="{X}" cy="{Y}" r="{R}" fill="{c[1]}"/>'
    for i,k in enumerate(c[2:]): o+=f'<path d="M-50 {Y+R*(.25+.42*i)} C{W*.3} {Y+R*(-.12+.42*i)} {W*.62} {Y+R*(.62+.42*i)} {W+50} {Y+R*(.12+.42*i)} V{Y+R*(.72+.42*i)} C{W*.62} {Y+R*(1.1+.42*i)} {W*.3} {Y+R*(.4+.42*i)} -50 {Y+R*(.75+.42*i)}Z" fill="{k}"/>'
    return o
# small line emblem for uniforms and one word-free chest mark
def mark(W,c,x=.64,y=.25,k=.42,trim=None):
    o=ground(W,c[0])
    if trim: o+=f'<rect x="-50" y="{1000*trim[0]}" width="{W+100}" height="{1000*trim[1]}" fill="{c[-1]}"/>'
    return o+f'<circle cx="{x*W}" cy="{y*1000}" r="{88*k}" fill="none" stroke="{c[1]}" stroke-width="4"/>'+tulip(x*W,y*1000+48*k,k*.8,c[1],'none',2.4)
# one colour over a whole object, with small emblems where they sit well: pts = (x, y, size)
def marks(W,c,pts=()):
    return ground(W,c[0])+''.join(f'<circle cx="{x*W}" cy="{y*1000}" r="{88*k}" fill="none" stroke="{c[1]}" stroke-width="{max(4,9*k)}"/>'+tulip(x*W,y*1000+48*k,k*.8,c[1],'none',max(2.4,5*k)) for x,y,k in pts)
