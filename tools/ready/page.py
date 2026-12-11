import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from common import css_base,hdr,navjs,foot,FONTS
css=css_base+open(os.path.join(os.path.dirname(__file__),'rp.css')).read()
SEARCH='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
page=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Ready Products: finished products ready for your brand | Productory</title>
<meta name="description" content="Finished, designed products ready to brand and order in volume: clothing, home textiles, furniture, beauty, food, packaging and more, made in Egypt.">
{FONTS}
<style>
{css}
</style>
</head>
<body>
{hdr}
<main>
<section class="hero" id="top">
 <div class="wrap hero-grid">
  <div>
   <p class="crumb"><a href="index.html">Home</a> / <a href="catalogue.html">Ready Catalogue</a> / Ready Products</p>
   <h1>Ready <span class="grad">Products</span></h1>
   <p class="lead">Finished, beautifully made products from our partner factories in Egypt. <b>Pick what you like, add your brand, and order in volume.</b></p>
   <div class="search"><label for="q">What are you looking for?</label>{SEARCH}<input id="q" type="search" autocomplete="off" placeholder="Try towels, abaya, coffee cups or sofa"></div>
   <ul class="ticks"><li>Your own account manager</li><li>Fixed quote</li><li>WhatsApp reply in 24h</li><li>Sample before production</li></ul>
  </div>
  <div class="mosaic" aria-hidden="true"><figure class="a"><img data-rp="11" alt=""></figure><figure class="b"><img data-rp="55" alt=""></figure><figure class="c"><img data-rp="4" alt=""></figure><figure class="d"><img data-rp="46" alt=""></figure><figure class="e"><img data-rp="39" alt=""></figure></div>
 </div>
</section>
<nav class="cbar" aria-label="Categories"><div class="wrap" id="cbar"></div></nav>
<section id="browse"><div class="wrap">
 <div class="shead"><div><span class="kicker">Browse by category</span><h2>Everything, at a glance</h2></div><p>14 categories. Open one to see every product type, then pick the exact version you want.</p></div>
 <div class="cindex" id="cindex"></div>
</div></section>
<section id="business" style="background:var(--mist)"><div class="wrap">
 <div class="shead"><div><span class="kicker">Shop by business</span><h2>Built for your kind of business</h2></div><p>Choose your business and we show only the products it orders again and again.</p></div>
 <div class="bgrid" id="bgrid"></div>
</div></section>
<div class="wrap" style="padding-top:40px"><div class="fbar" id="fbar" role="status"><span id="ftext"></span><button type="button" id="fclear">Show all products</button></div></div>
<div id="cats"></div>
<section id="kits" style="background:var(--mist)"><div class="wrap">
 <div class="shead"><div><span class="kicker">Starter kits</span><h2>Start with a full kit</h2></div><p>Ready combinations for common businesses. Add a whole kit to your request in one click, then change anything.</p></div>
 <div class="kgrid" id="kgrid"></div>
</div></section>
<section id="how"><div class="wrap">
 <div class="shead"><div><span class="kicker">How ordering works</span><h2>From pick to delivery</h2></div><p>You always see a sample before production, and your price is fixed before we start.</p></div>
 <ol class="steps"><li><b>Pick and brand</b><span>Choose products, colours, your logo and packaging.</span></li><li><b>Approve the sample</b><span>You receive a real sample in 5 to 14 days and a fixed price.</span></li><li><b>Track production</b><span>Follow every step in your dashboard, with QC photos before shipping.</span></li><li><b>Deliver and reorder</b><span>Door to door in Egypt, the Gulf and worldwide. Reorder in one click.</span></li></ol>
</div></section>
<section style="padding-top:0"><div class="wrap"><div class="close">
 <div><h2>Need something made to your design?</h2><p>Tell us your idea, a photo or a sample. We find the right factory and make it under your brand.</p></div>
 <div class="ctas"><a class="btn btn-primary" href="index.html#quote">Start Your Project</a><a class="btn btn-ghost" href="index.html#quote">Talk to Us</a></div>
</div></div></section>
</main>
{foot}
{navjs}
<script src="currency.js"></script>
<script src="rp-data.js"></script>
<script src="rp-img.js"></script>
<script src="rp-tray.js"></script>
<script src="rp-page.js"></script>
</body>
</html>
'''
open('ready-products.html','w').write(page)
print(len(page))
