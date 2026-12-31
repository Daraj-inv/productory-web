"""The back photo of a set has no sleeve outline: take it from the photo of the top piece, same place and scale. Run after geo/backs3."""
import json
P='/home/user/productory-web/sv2-geo.js'
t=open(P).read();i=t.index('window.SVG2=')+12;G,e=json.JSONDecoder().raw_decode(t[i:]);V=G['v']
D=json.load(open('/tmp/svd.json'));I={x['id']:x for c in D['cats'] for u in c['subs'] for x in u['items']}
o=[]
def low(p):
    m=max(p[1::2]);return [round(v+.035,4) if j%2 and v>m-.012 else v for j,v in enumerate(p)]
for k in list(V):
    p=k[:-5]
    if not(k.endswith('-back') and I.get(p) and I[p]['v'].get('top')):continue
    f=(V.get(p+'-top')or{}).get('ge',{});b=V[k].get('ge',{})
    if not f.get('L') or b.get('L') or not b.get('k'):continue
    r=b['k']/f['k'];X=lambda x:round(b['cx']+(x-f['cx'])*r,4);Y=lambda y:round(b['s']+(y-f['s'])*r,4)
    for K in 'LR':b[K]=low([X(v) if j%2==0 else Y(v) for j,v in enumerate(f[K])])
    for q in('lc','rc'):b[q]=[X(f[q][0]),Y(f[q][1])]
    for q in('la','lw','ll','ra','rw','rl'):b[q]=f[q]
    o.append(p)
print(len(o))
open(P,'w').write(t[:i]+json.dumps(G,separators=(',',':'),ensure_ascii=False)+t[i+e:])
