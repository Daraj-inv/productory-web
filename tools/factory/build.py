import json, re
R = '/home/user/productory-web/'
F = R + 'tools/factory/'
src = open(R + 'manufacture-your-product.html', encoding='utf8').read()
i0 = src.index('<main>'); i1 = src.index('</main>') + len('</main>')
html = src[:i0] + open(F + 'main.html', encoding='utf8').read().strip() + src[i1:]
html = html.replace('<title>', '<title>', 1)
html = re.sub(r'<title>[^<]*</title>', '<title>Set Up Your Factory in Egypt | Productory</title>', html, 1)
html = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Build your factory in Egypt with one team: site study with real factory data, company setup and licences, land, machines, hiring, local suppliers and first buyers.">', html, 1)
# menu current item
html = html.replace('<a href="manufacture-your-product.html" class="cur" aria-current="page">', '<a href="manufacture-your-product.html">')
html = html.replace('<a href="index.html#svc-4"><b>Set Up Your Factory in Egypt</b>', '<a href="set-up-your-factory.html" class="cur" aria-current="page"><b>Set Up Your Factory in Egypt</b>')
# page CSS
css = open(F + 'page.css', encoding='utf8').read()
html = html.replace('\n</style>', '\n' + css + '\n</style>', 1)
# page script
s = open(R + 'map-data.js').read(); D = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
small = {"sectors": D["sectors"], "zdata": D["zdata"], "gov": {g: {"port": v["port"], "km": v["km"]} for g, v in D["gov"].items()}}
j0 = html.index('const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];')
j1 = html.index('</script>\n<script src="i18n.js">')
html = html[:j0] + 'window.PT_MAP=' + json.dumps(small, separators=(',', ':'), ensure_ascii=False) + ';\n' + open(F + 'page.js', encoding='utf8').read() + html[j1:]
open(R + 'set-up-your-factory.html', 'w', encoding='utf8').write(html)
print(len(html))
