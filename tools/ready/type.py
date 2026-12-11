import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from common import css_base,hdr,navjs,foot,FONTS
css=css_base+open(os.path.join(os.path.dirname(__file__),'rp.css')).read()
page=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Ready Products | Productory</title>
<meta name="description" content="Every option of this ready product, from our partner factories in Egypt. Pick yours, add your brand and send one request.">
{FONTS}
<style>
{css}
</style>
</head>
<body>
{hdr}
<main id="top">
<section class="thero"><div class="wrap">
 <figure id="tfig"></figure>
 <div>
  <p class="crumb" id="crumb"></p>
  <h1 id="th"></h1>
  <p class="lead" id="tlead"></p>
  <ul class="ticks"><li>Your own account manager</li><li>Fixed quote</li><li>WhatsApp reply in 24h</li><li>Sample before production</li></ul>
 </div>
</div></section>
<section style="padding-top:clamp(32px,4vw,56px)"><div class="wrap" id="body"></div></section>
</main>
{foot}
{navjs}
<script src="currency.js"></script>
<script src="prices.js"></script>
<script src="catalogue-data.js"></script>
<script src="rp-data.js"></script>
<script src="rp-img.js"></script>
<script src="rp-tray.js"></script>
<script src="rp-type.js"></script>
</body>
</html>
'''
open('ready-type.html','w').write(page);print(len(page))
