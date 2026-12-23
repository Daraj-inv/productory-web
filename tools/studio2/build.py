"""Build studio.html (Design Studio v2)."""
import re
R = '/home/user/productory-web/'
css = open(R + 'tools/studio2/sv2.css', encoding='utf8').read()
sg_css = ''
sign = '''<dialog class="sv-sign" id="sign" aria-labelledby="sg-t">
  <form id="sg-form" method="dialog">
    <h2 id="sg-t">Last step: send your design</h2>
    <p>Sign in with your email to send your design and follow it in your dashboard.</p>
    <label class="sv-lab" for="sg-mail">Email</label>
    <input id="sg-mail" type="email" autocomplete="email" required>
    <div class="sv-row"><button type="button" class="sv-btn ghost" id="sg-x">Back</button><button type="submit" class="sv-btn">Send my design</button></div>
  </form>
  <div id="sg-done" hidden>
    <h2>Your design is with our team.</h2>
    <p>Your account manager will contact you within one working day with the final price and timeline.</p>
    <button type="button" class="sv-btn" id="sg-ok">Done</button>
  </div>
</dialog>'''
html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Design Studio | Productory</title>
<meta name="description" content="Design your own products: clothes, abayas, uniforms, bags, caps, mugs, packaging and more. Choose the product, fabric and colour, design every side, add labels and packaging, then order a sample or the full run.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Cairo:wght@500;600;700;800&family=Bebas+Neue&family=Playfair+Display:wght@500;700&family=Pacifico&family=Permanent+Marker&family=Space+Mono:wght@400;700&family=Amiri:wght@400;700&family=Reem+Kufi:wght@500;700&family=Lalezar&display=swap">
<style>
{sg_css}
{css}
</style>
</head>
<body class="sv">
<a class="skip" href="#sv-main">Skip to the studio</a>
<header class="sv-top">
  <a class="sv-logo" href="index.html" aria-label="Productory home"><b>Productory</b><small>Design Studio</small></a>
  <nav class="sv-steps" id="sv-steps" aria-label="Studio steps"></nav>
  <div class="sv-price" id="sv-price" aria-live="polite"></div>
  <div class="sv-tools"><span class="sv-saved" id="sv-saved" aria-live="polite"></span><button type="button" class="sv-mine" id="sv-mine">My Designs</button><button type="button" class="lang" aria-label="Switch language">العربية</button></div>
</header>
<main id="sv-main">
  <section class="sv-view" data-v="0" id="sv-v0"></section>
  <section class="sv-view" data-v="1" id="sv-v1" hidden></section>
  <section class="sv-view" data-v="2" id="sv-v2" hidden></section>
  <section class="sv-view" data-v="3" id="sv-v3" hidden></section>
  <section class="sv-view" data-v="4" id="sv-v4" hidden></section>
  <section class="sv-view" data-v="5" id="sv-v5" hidden></section>
</main>
<div class="sv-foot" id="sv-foot"></div>
<div class="sv-toast" id="sv-toast" role="status" aria-live="polite"></div>
<dialog class="sv-lib" id="sv-lib" aria-label="My Designs"></dialog>
{sign}
<script src="ar.js"></script>
<script src="currency.js"></script>
<script src="prices.js"></script>
<script src="lib/fabric.min.js"></script>
<script src="gfx-data.js"></script>
<script src="gfx/t.js"></script>
<script src="sv2-data.js"></script>
<script src="ts-views.js"></script>
<script src="sv-model.js"></script>
<script src="sv2.js"></script>
<script src="i18n.js"></script>
<script src="photos.js"></script>
</body>
</html>
'''
open(R + 'studio.html', 'w', encoding='utf8').write(html)
js = open(R + 'tools/studio2/sv2-config.js', encoding='utf8').read() + '\n' + open(R + 'tools/studio2/sv2.js', encoding='utf8').read()
open(R + 'sv2.js', 'w', encoding='utf8').write(js)
print('ok', len(html), len(js))
