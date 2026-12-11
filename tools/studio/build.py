"""Build studio.html (Design Studio v1) from sv1.css + sv1.js + catalogue tee data."""
import json, re
R = '/home/user/productory-web/'
cat = open(R + 'catalogue-data.js', encoding='utf8').read()
data = json.loads(cat[cat.index('{'):cat.rindex('}') + 1])
rich = None
for c in data['cats']:
    for s in c['subs']:
        if s['n'] == 'T-shirts & polos':
            rich = s['rich']
prod = [{k: p[k] for k in ('c', 'n', 'g', 'w', 'fb', 'sz', 'nk', 'sl', 'fit', 'pq', 'bb')} for p in rich]
css = open(R + 'tools/studio/sv1.css', encoding='utf8').read()
js = open(R + 'tools/studio/sv1.js', encoding='utf8').read()
sign = open(R + 'manufacture-your-product.html', encoding='utf8').read()
sign = sign[sign.index('<dialog class="sign" id="sign"'):]
sign = sign[:sign.index('</dialog>') + 9]
sign = sign.replace('Last step: save your project', 'Last step: send your design').replace('Send my request', 'Send my order')
# reuse the sign dialog CSS from the manufacture page
mp = open(R + 'manufacture-your-product.html', encoding='utf8').read()
sg_css = '\n'.join(l for l in mp.split('\n') if re.match(r'^\s*(\.sign|dialog\.sign|\.sign-in|\.done)', l))

html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Design Studio | Productory</title>
<meta name="description" content="Design your own clothes from 1 piece, or brand ready products with your labels and packaging. Live preview, sizes, sample or full order.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Cairo:wght@500;600;700;800&display=swap">
<link rel="stylesheet" href="designer.css">
<style>
{sg_css}
{css}
</style>
</head>
<body class="sv">
<a class="skip" href="#sv-main">Skip to the studio</a>
<header class="sv-top">
  <a class="sv-logo" href="index.html" aria-label="Productory home"><b>Productory</b><small>Design Studio</small></a>
  <div class="sv-prod" id="sv-prod"></div>
  <nav class="sv-steps" id="sv-steps" aria-label="Studio steps"></nav>
  <div class="sv-price" id="sv-price" aria-live="polite"></div>
  <div class="sv-tools"><span class="sv-saved" id="sv-saved" aria-live="polite"></span><button type="button" class="sv-mine" id="sv-mine">My Designs</button><button type="button" class="lang" aria-label="Switch language">العربية</button></div>
</header>
<main id="sv-main">
  <section id="sv-start" class="sv-start"></section>
  <section class="sv-view" data-v="1" hidden></section>
  <section class="sv-view" data-v="2" hidden><div class="sv-meth" id="sv-meth"></div><div id="ds" class="ds"></div></section>
  <section class="sv-view" data-v="3" hidden></section>
  <section class="sv-view" data-v="4" hidden></section>
  <section class="sv-view" data-v="5" hidden></section>
</main>
<div class="sv-foot" id="sv-foot"></div>
<div class="sv-toast" id="sv-toast" role="status" aria-live="polite"></div>
<dialog class="sv-lib" id="sv-lib" aria-label="My Designs"></dialog>
{sign}
<script src="ar.js"></script>
<script src="currency.js"></script>
<script src="prices.js"></script>
<script>window.SV_PROD={json.dumps(prod, ensure_ascii=False, separators=(',', ':'))};</script>
<script src="ts-back.js" defer></script>
<script src="ts-views.js" defer></script>
<script src="sv1-editor.js" defer></script>
<script src="i18n.js" defer></script>
<script>
document.addEventListener("DOMContentLoaded",function(){{
{js}
}});
</script>
</body>
</html>
'''
open(R + 'studio.html', 'w', encoding='utf8').write(html)
print(len(html), len(prod), 'sign css lines', sg_css.count('\n') + 1)
