import json,re,os
R=os.path.abspath(os.path.join(os.path.dirname(__file__),"../.."))+"/";H=open(R+"home-kitchen.html").read();L=H.split("\n")
B=R+"tools/corporate-gifts/"
rd=lambda f:open(B+f).read()
i1=[i for i,l in enumerate(L) if l.strip()=="<style>"];i2=[i for i,l in enumerate(L) if l.strip()=="</style>"]
blk=["\n".join(L[a+1:b]) for a,b in zip(i1,i2)]
hk=blk[4].replace(".hk-",".cg-")
hk="\n".join(l for l in hk.split("\n") if not re.match(r"\.cg-(hero|strip|who|exp|dress|clean|calc|cph|hint|macros|fnote\b.*zz)",l) and "/* calculator" not in l)
css=blk[0]+"\n"+blk[1]+"\n"+blk[2]+"\n"+blk[3]
# keep only rules of shared blocks that this page uses is not worth the risk; the page's own rules come last
head=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Corporate Gifts Manufacturer in Egypt | Productory</title>
<meta name="description" content="Branded corporate gifts and gift boxes for clients, staff and events, made or branded in Egypt with your logo. You see the sample before production.">
<script src="i18n.js" data-ar="ar.js"></script>
<script src="photos.js" data-pack="photos/corporate-gifts.txt"></script>
<script src="product-zoom.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Cairo:wght@500;600;700;800&display=swap">
<style>
{css}
</style>
<style>
{hk}
{rd("cg.css")}</style>
</head>
<body>
'''
hdr=H[H.index("<header data-nocur>"):H.index("<main>")]
hdr=hdr.replace('class="ddb cur"','class="ddb"').replace(' class="cur">Home','>Home').replace('class="ddb" aria-expanded="false">Services','class="ddb cur" aria-expanded="false">Services')
M='          <a href="corporate-gifts.html"><b>Corporate Gifts</b><small>Gift boxes and branded gifts for teams and clients</small></a>\n'
if 'corporate-gifts.html' in hdr: hdr=hdr.replace('<a href="corporate-gifts.html">','<a href="corporate-gifts.html" class="cur">')
else: hdr=re.sub(r'( *<a href="set-up-your-factory\.html"><b>)',lambda m:M.replace('html"><b>','html" class="cur"><b>')+m[1],hdr,1)
tail=H[H.index('</main>')+7:H.index("<!--HKAR-START-->")]
nav=H[H.index("<script>\n(()=>{const nav="):H.index('<script src="lib/d3-array')]
ar=json.load(open(B+"ar.json")) if os.path.exists(B+"ar.json") else {}
out=head+hdr+rd("main.html").rstrip()+tail+"<script>Object.assign(window.PT_AR=window.PT_AR||{},"+json.dumps(ar,ensure_ascii=False,indent=0)+")</script>\n"+nav+"<script>\n"+rd("page.js")+"</script>\n</body>\n</html>\n"
open(R+"corporate-gifts.html","w").write(out)
p=json.load(open(R+"tools/photos/packs.json"))
t=re.findall(r'img:"(\w+)",st|img:"(\w+)",a',rd("page.js"))
fam=re.findall(r'\{n:"[^"]+",img:"(\w+)"(?:,stc?:"[^"]*")?,a:"[^"]*",p:"[^"]*",i:',rd("page.js"))
assert len(fam)==18,len(fam)
files=["way_studio","way_set","way_team"]+["t_"+f for f in fam]+["family_"+f for f in fam]
rest=sorted(f[:-5] for f in os.listdir(R+"img/cg") if f!="hero.webp" and f[:-5] not in files)
order=["occasion","set","box","brand","method","yearly","closing","x"]
files+=sorted(rest,key=lambda x:(order.index(x.split("_")[0]),x))
p["corporate-gifts"]=[f"img/cg/{f}.webp" for f in files]+["img/fd/macro_medjool.webp","img/rp/84.webp","img/rp/89.webp"]
open(R+"tools/photos/packs.json","w").write(json.dumps(p,indent=1,ensure_ascii=False)+"\n")
print(len(files))
