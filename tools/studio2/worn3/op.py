import json,sys,base64,io
from PIL import Image,ImageDraw
out,per=sys.argv[1],int(sys.argv[2]);T=[]
for r in json.load(open(out+'.json')):
    for u in r['out']:T.append((r['id']+' '+str(r.get('def')),Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])))))
    if not r['out']:print('none',r['id'])
for n in range(0,len(T),per):
    q=T[n:n+per];rows=[];W=0;row=[];
    for t in q:
        if W+t[1].width+6>1960:rows.append(row);row=[];W=0
        row.append(t);W+=t[1].width+6
    rows.append(row);h=q[0][1].height+16;o=Image.new('RGB',(1960,h*len(rows)));d=ImageDraw.Draw(o)
    for i,rw in enumerate(rows):
        x=0
        for l,m in rw:o.paste(m,(x,i*h+14));d.text((x,i*h+1),l);x+=m.width+6
    o.save(f'{out}{n//per}.png');print(f'{out}{n//per}.png',o.size)
