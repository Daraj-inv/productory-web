import re,json,os
R='/home/user/productory-web/'
s=open(R+'packaging.html').read()
head,rest=s.split('<main>',1)
tail=rest.split('</main>',1)[1]
head=head.replace('Custom Packaging Made in Egypt | Productory','Building Materials &amp; Finishes Made in Egypt | Productory')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Tiles, marble, sanitaryware, mixers and paints made in Egypt for your brand or project. Real sample first, fixed price, QC photos and duty-free access to the Gulf.">',head)
assert 'Finishes Made' in head
head=head.replace('photos/packaging.txt','photos/building.txt')
assert 'photos/building.txt' in head
head=head.replace('<a href="packaging.html" class="cur">','<a href="packaging.html">').replace('<a href="building-materials.html">Building Materials &amp; Finishes</a>','<a href="building-materials.html" class="cur">Building Materials &amp; Finishes</a>')
assert 'building-materials.html" class="cur"' in head
head=head.replace('</head>','<style>\n'+open('extra.css').read()+'</style>\n</head>')
m=re.search(r'<!--PKAR-START--><script>Object\.assign\(window\.PT_AR=window\.PT_AR\|\|\{\},(\{.*?\})\);?</script>(<!--PKAR-END-->)?',tail,re.S)
pk=json.loads(m.group(1))
ar=json.load(open('ar.json')) if os.path.exists('ar.json') else {}
used=json.load(open('used.json')) if os.path.exists('used.json') else list(pk)
d={k:pk[k] for k in used if k in pk};d.update(ar)
tail=tail.replace(m.group(0),'<!--BMAR-START--><script>Object.assign(window.PT_AR=window.PT_AR||{},'+json.dumps(d,ensure_ascii=False)+')</script><!--BMAR-END-->')
form=re.search(r'/\* start form \*/.*?(?=\}\)\(\);\n</script>)',tail,re.S).group(0)
i=tail.index('<script>\n',tail.index('lib/topojson-client.min.js'))
j=tail.index('</script>',tail.index('/* start form */'))+9
tail=tail[:i]+'<script>\n'+open('main.js').read().replace('/*FORM*/',form)+'</script>'+tail[j:]
out=head+open('main.html').read()+tail.lstrip('\n')
assert 'packaging-options' not in out and 'pk-img' not in out and 'pk-spec' not in out, 'pk refs'
open(R+'building-materials.html','w').write(out)
print(len(out),[x for x in re.findall(r'packaging|Packaging',out)].__len__())
