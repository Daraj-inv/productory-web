"""Build studio.html and sv2.js (Design Studio): sv2-config.js + mock.js + box.js + sv2.js, sv2.css inlined."""
import re
R = '/home/user/productory-web/'
css = open(R + 'tools/studio2/sv2.css', encoding='utf8').read()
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
<script src="i18n.js" data-ar="ar.js studio-ar.js"></script>
<script src="photos.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Cairo:wght@500;600;700;800&family=Bebas+Neue&family=Playfair+Display:wght@500;700&family=Pacifico&family=Permanent+Marker&family=Space+Mono:wght@400;700&family=Amiri:wght@400;700&family=Reem+Kufi:wght@500;700&family=Lalezar&family=Aref+Ruqaa:wght@400;700&family=Rakkas&family=El+Messiri:wght@500;700&family=Lemonada:wght@500;700&display=swap">
<style>
{css}
</style>
</head>
<body class="sv">
<a class="skip" href="#sv-main">Skip to the studio</a>
<header class="sv-top">
  <button type="button" id="sv-back" data-act="back" hidden>Back</button>
  <a class="sv-logo" href="index.html" aria-label="Productory home">Productory</a>
  <b class="sv-hd" id="sv-hd"></b>
  <nav class="sv-steps" id="sv-steps" aria-label="Studio steps"></nav>
  <div class="sv-tools"><button type="button" id="sv-undo" data-act="undo" hidden>Undo</button><button type="button" id="sv-redo" data-act="redo" hidden>Redo</button><button type="button" id="sv-share" data-act="share" hidden>Share it</button><button type="button" id="sv-save" data-act="keep" hidden>Save</button><button type="button" class="sv-new" id="sv-new">New design</button><button type="button" class="sv-mine" id="sv-mine">My Designs</button><button type="button" class="lang" aria-label="Switch language">العربية</button></div>
  <button type="button" id="sv-next" data-act="next" hidden>Preview</button>
</header>
<main id="sv-main">
  <section class="sv-view" data-v="0" id="sv-v0"></section>
  <section class="sv-view" data-v="1" id="sv-v1" hidden></section>
  <section class="sv-view" data-v="2" id="sv-v2" hidden></section>
  <section class="sv-view" data-v="3" id="sv-v3" hidden></section>
</main>
<div class="sv-foot" id="sv-foot"></div>
<div class="sv-toast" id="sv-toast" role="status" aria-live="polite"></div>
<dialog class="sv-lib" id="sv-lib" aria-label="My Designs"></dialog>
{sign}
<script src="currency.js"></script>
<script src="prices.js"></script>
<script src="lib/fabric.min.js"></script>
<script src="sv2-data.js"></script>
<script src="sv2-geo.js"></script>
<script src="sv2-worn.js"></script>
<script src="sv-blobs.js"></script>
<script src="sv-packs.js"></script>
<script src="sv-designs.js"></script>
<script src="sv2-fit.js"></script>
<script src="sv2.js"></script>
</body>
</html>
'''
open(R + 'studio.html', 'w', encoding='utf8').write(html)
js = '\n'.join(open(R + 'tools/studio2/' + f, encoding='utf8').read() for f in ('sv2-config.js', 'print-parts.js', 'finished.js', 'mock.js', 'box.js', 'stitch.js', 'motifs.js', 'acc.js', 'up.js', 'sv2.js'))
rows = [[c.strip() for c in l.rstrip('\n').split('|')] for l in open(R + 'tools/studio2/fabrics.txt', encoding='utf8') if l.strip() and l[0] != '#']
import json
FAT = json.load(open(R + 'tools/studio2/fabrics-at.json'))
FB = {r[0]: {k: v for k, v in dict(n=r[2], d=r[4], c=r[6], a=float(r[8]), s=float(r[9]), w=float(r[10]), o=r[11] if len(r) > 11 else '', p=r[1], u=r[12] if len(r) > 12 else '', k=FAT[(r[12] if len(r) > 12 else '') or r[1]]).items() if v not in ('', None)} for r in rows}
js = js.replace('/*BAGS2*/', open(R + 'tools/studio2/bags2.json').read())
js = js.replace('/*TEE*/\n', ''.join(open(R + 'tools/studio2/' + f, encoding='utf8').read() + '\n' for f in ('tee-first.js', 'tee.js', 'fabrics.js', 'matglass.js', 'teetext.js', 'teeshelf.js', 'tee-packs.js', 'teebox.js', 'examples-pk.js', 'examples.js')))
js = js.replace('/*FABRICS*/{}', json.dumps(FB, ensure_ascii=False, separators=(',', ':')))
open(R + 'sv2.js', 'w', encoding='utf8').write(js)
print('ok', len(html), len(js))

import json
a, q = (json.load(open(R + 'tools/studio2/' + f, encoding='utf8')) for f in ('ar.json', 'ar-search.json'))
open(R + 'studio-ar.js', 'w', encoding='utf8').write('/* Arabic for the Design Studio (tools/studio2/ar.json) and Arabic search words */\nObject.assign(window.PT_AR=window.PT_AR||{},' + json.dumps(a, ensure_ascii=False, separators=(',', ':')) + ');\nwindow.PT_ARQ=' + json.dumps(q, ensure_ascii=False, separators=(',', ':')) + ';\n')

# size advisor: "Find my size", team orders and size chart (tools/studio2/size)
rd = lambda f: open(R + 'tools/studio2/size/' + f, encoding='utf8').read()
fit = ('/* Productory size advisor, built from tools/studio2/size */\nwindow.SVF=(function(){\n"use strict";\n'
       + 'const TEE_REG=' + json.dumps(json.loads(rd('tee-reg.json')), separators=(',', ':')) + ';\n' + '\n'.join(rd(f) for f in ('logic.js', 'people.js', 'ar.js', 'profile.js')) + '\nconst CSS_TEXT=' + json.dumps(rd('style.css'), ensure_ascii=False) + ';\n' + rd('ui.js')
       + '\nreturn {open,profile,lists,T,F,fill,numOf,SIZES,ALEN,test:{S,get root(){return R},logic:{advise,estimate,G,KIDS,BABY,kidSize,babySize,split}}};\n})();\n')
open(R + 'sv2-fit.js', 'w', encoding='utf8').write(fit)
