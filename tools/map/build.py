src=open('/home/user/productory-web/branded-supplies.html',encoding='utf8').read().split('\n')
L=lambda a,b:'\n'.join(src[a-1:b])
head=L(1,430).replace('<title>Branded Supplies for Hotels &amp; Businesses</title>','<title>Egypt Manufacturing Map | Productory</title>')
import re
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="See where Egypt\'s factories are, sector by sector, how close each area is to a port, and the best places to make your product.">',head)
hdr=L(434,463).replace('<a href="branded-supplies.html" class="cur" aria-current="page">','<a href="branded-supplies.html">')
hdr=hdr.replace('<a class="tl soon" href="#" aria-disabled="true" title="Page coming soon">Egypt Manufacturing Map<em class="soonb">Soon</em></a>','<a class="tl cur" href="egypt-map.html" aria-current="page">Egypt Manufacturing Map</a>')
foot=L(664,665).replace('href="#start">Contact','href="index.html#quote">Contact').replace('href="#start"','href="index.html#quote"')
# nav script: from line 669 up to helper consts
s=src.index('/* ---------- 3 logo preview ---------- */')+1
nav='\n'.join(src[668:s-1])
html=head+'\n'+open('/tmp/map/map.css').read()+'</style>\n</head>\n<body>\n'+hdr+'\n'+open('/tmp/map/body.html').read()+foot+'\n\n<script src="ar.js"></script>\n<script src="map-data.js"></script>\n'+nav+'\n'+open('/tmp/map/map.js').read()+'</script>\n<script src="i18n.js"></script>\n</body>\n</html>\n'
open('/home/user/productory-web/egypt-map.html','w',encoding='utf8').write(html)
