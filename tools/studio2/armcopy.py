"""Back photos whose sleeve outline is missing or wrong take the outline of the front photo (same garment, same side of the picture). Run after geo/backs3."""
import json
P='/home/user/productory-web/sv2-geo.js'
t=open(P).read();i=t.index('window.SVG2=')+12;G,e=json.JSONDecoder().raw_decode(t[i:]);V=G['v']
for p in 'blank-dress-pro-dr-16 blank-dress-pro-dr-39 modest-swimwear-bk-04 modest-swimwear-bk-16 sportswear-prod-b3 moroccan-modest-k10 modest-fashion-w13'.split():
    f,b=V[p+'-front']['ge'],V[p+'-back']['ge'];r=b['k']/f['k']
    X=lambda x:round(b['cx']+(x-f['cx'])*r,4);Y=lambda y:round(b['s']+(y-f['s'])*r,4)
    for K in 'LR':b[K]=[X(v) if j%2==0 else Y(v) for j,v in enumerate(f[K])]
    for q in('lc','rc'):b[q]=[X(f[q][0]),Y(f[q][1])]
    for q in('la','lw','ll','ra','rw','rl'):b[q]=f[q]
open(P,'w').write(t[:i]+json.dumps(G,separators=(',',':'),ensure_ascii=False)+t[i+e:])
