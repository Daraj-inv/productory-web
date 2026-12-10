import re
R = '/home/user/productory-web/'
M = R + 'tools/map/'
src = open(R + 'branded-supplies.html', encoding='utf8').read().split('\n')
L = lambda a, b: '\n'.join(src[a-1:b])
head = L(1, 430).replace('<title>Branded Supplies for Hotels &amp; Businesses</title>', '<title>Egypt Manufacturing Map | Productory</title>')
head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Interactive map of Egypt\'s factories by sector and governorate, industrial zones, ports, main roads and routes to market.">', head)
hdr = L(434, 463).replace('<a href="branded-supplies.html" class="cur" aria-current="page">', '<a href="branded-supplies.html">')
hdr = hdr.replace('<div class="dd"><button type="button" class="ddb cur"', '<div class="dd"><button type="button" class="ddb"', 1)
hdr = hdr.replace('<a class="tl" href="egypt-map.html">Egypt Manufacturing Map</a>', '<a class="tl cur" href="egypt-map.html" aria-current="page">Egypt Manufacturing Map</a>')
s = src.index('/* ---------- 3 logo preview ---------- */') + 1
nav = '\n'.join(src[668:s-1])
html = (head + '\n' + open(M + 'atlas.css').read() + '</style>\n</head>\n<body class="atlas-page">\n' + hdr + '\n'
        + open(M + 'atlas.html').read() + '\n<script src="ar.js"></script>\n<script src="map-data.js"></script>\n'
        + nav + '\n' + open(M + 'atlas.js').read() + '</script>\n<script src="i18n.js"></script>\n</body>\n</html>\n')
open(R + 'egypt-map.html', 'w', encoding='utf8').write(html)
print(len(html))
