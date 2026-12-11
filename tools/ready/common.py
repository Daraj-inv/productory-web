import re
T=open('textiles-apparel.html').read()
css_base=T[T.index('<style>')+7:T.index('/* 1 HERO */')]+'\n'+'\n'.join(T.split('\n')[278:283])+'\n'
hdr=T[T.index('<header data-nocur>'):T.index('</header>')+9]
hdr=hdr.replace('<header data-nocur>','<header>').replace('class="ddb cur"','class="ddb"').replace(' class="cur"','')
hdr=hdr.replace('<a href="catalogue.html"><b>Browse the catalogue</b>','<a href="ready-products.html" class="cur"><b>Browse the catalogue</b>')
hdr=hdr.replace('class="ddb" aria-expanded="false">Ready Catalogue','class="ddb cur" aria-expanded="false">Ready Catalogue')
hdr=hdr.replace('<button type="button" class="lang" aria-label="التبديل إلى العربية">عربي</button>','<button type="button" class="lang" hidden aria-hidden="true">عربي</button>')
s=T.index('<script>\n(()=>{const nav=');navjs=T[s:T.index('</script>',s)+9]
foot=T[T.index('<footer>'):T.index('</footer>')+9].replace('href="catalogue.html">Ready Catalogue','href="ready-products.html">Ready Catalogue')
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Cairo:wght@500;600;700;800&display=swap">'
