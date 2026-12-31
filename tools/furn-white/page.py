"""design-furniture.html: the furniture part of Design Your Own. Header, footer and base styles come from design-your-own.html.  python3 tools/furn-white/page.py"""
import re, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')) + '/'
s = open(R + 'design-your-own.html', encoding='utf8').read()
tray = '\n'.join(l for l in open(R + 'ready-type.html', encoding='utf8').read().split('</style>')[0].split('\n') if re.match(r'\s*(@media[^{]*\{)?\s*\.(tray|tpanel)', l))
css = tray + '''
.fw{padding-block:clamp(20px,3vw,40px) 0}
.fw .crumb{margin-bottom:14px}
.fw h1{font-size:clamp(30px,3.6vw,46px);font-weight:800}
.fw .lead{color:var(--muted);font-size:17px;margin-top:8px;max-width:62ch}
.fwg{display:grid;grid-template-columns:minmax(0,7fr) minmax(320px,4fr);gap:clamp(20px,3vw,44px);margin-top:24px;align-items:start}
.fws{min-width:0;position:sticky;top:92px}
.fwp{position:relative;border-radius:22px;overflow:hidden;background:#EDF1F3}
.fwp canvas{display:block;width:100%;height:auto;aspect-ratio:1200/896}
.fwp .wait{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;color:var(--muted);background:#EDF1F3}
.fwp .wait[hidden]{display:none}
.fwt{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:10px;margin-top:22px}
.fwt button{border:1.5px solid var(--line);background:#fff;border-radius:16px;padding:6px 6px 10px;cursor:pointer;font-weight:700;font-size:14px;line-height:1.3}
.fwt img{display:block;width:100%;height:auto;border-radius:11px;margin-bottom:8px;background:#EDF1F3}
.fwt .on{border-color:var(--purple);box-shadow:0 0 0 1.5px var(--purple)}
.fwc h2{font-size:20px;font-weight:800;margin:0 0 4px}
.fwc section{padding:0 0 26px}
.fwc .fwnw{color:var(--muted);font-size:15px;margin-bottom:12px}
.fwo{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px 8px}
.fwo button,.fwo label{border:0;background:none;padding:4px 0;cursor:pointer;font-size:13px;font-weight:600;line-height:1.35;text-align:center;border-radius:12px;position:relative;min-height:44px}
.fwo i{display:block;width:46px;height:46px;border-radius:50%;margin:0 auto 6px;background:var(--c);box-shadow:inset 0 0 0 1px rgba(20,18,56,.18)}
.fwo .on i{box-shadow:0 0 0 3px #fff,0 0 0 5.5px var(--purple)}
.fwo input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.fwo .own i{background:conic-gradient(#E4572E,#F2C230,#4E9A51,#2F7BFF,#1F2D4A,#C2577E,#E4572E)}
@media (max-width:980px){.fw{padding-bottom:70px}}
.fwn{background:var(--mist);border-radius:16px;padding:14px 16px;font-size:15px;margin-bottom:18px}
.fwa{display:grid;gap:10px}
.fwa .btn{width:100%}
@media (max-width:980px){.fwg{grid-template-columns:minmax(0,1fr);gap:20px}.fws{position:sticky;top:66px;z-index:5;background:#fff;padding-bottom:10px}.fwt{display:flex;overflow-x:auto;gap:8px;margin-top:8px;padding:2px 2px 6px}.fwt button{flex:0 0 104px;font-size:13px;padding:4px 4px 7px}.fwt img{margin-bottom:4px}.fwp{border-radius:16px}.fwp canvas{max-height:38vh;width:auto;max-width:100%;margin-inline:auto}}
'''
main = '''<main>
<section class="fw"><div class="wrap">
  <p class="crumb"><bdi><a href="index.html">Home</a></bdi> / <bdi><a href="design-your-own.html">Design Your Own</a></bdi> / <bdi>Furniture</bdi></p>
  <h1>Furniture in your own colours</h1>
  <p class="lead">Choose a piece, then change the fabric and the wood. The picture changes at once.</p>
  <div class="fwt" id="fw-t" role="group" aria-label="Choose a piece"></div>
  <div class="fwg">
    <div class="fws">
      <div class="fwp"><canvas id="fw" width="1200" height="896" role="img" aria-label="Your piece in the colours you chose"></canvas><div class="wait" id="fw-w" role="status">Loading the picture</div></div>
    </div>
    <div class="fwc">
      <section id="fw-f"><h2>Fabric colour</h2><p class="fwnw" id="fw-fn"></p><div class="fwo" id="fw-fo"></div></section>
      <section id="fw-d"><h2>Wood colour</h2><p class="fwnw" id="fw-dn"></p><div class="fwo" id="fw-do"></div></section>
      <p class="fwn">The picture shows the colour only. We send you a real piece of the fabric and the wood to approve before production.</p>
      <div class="fwa"><button type="button" class="btn btn-primary" id="fw-add">Add to request</button><button type="button" class="btn btn-ghost" id="fw-save">Save the picture</button></div>
    </div>
  </div>
</div></section>
</main>
'''
s = re.sub(r'<title>.*?</title>', '<title>Furniture in your own colours | Productory</title>', s, count=1)
s = re.sub(r'(<meta name="description" content=")[^"]*', r'\1Choose a sofa, a chair, a table or a cabinet and see it in your own fabric and wood colours.', s, count=1)
s = s.replace(' data-pack="photos/dyo.txt"', '')
s = s.replace('</style>', css + '</style>', 1)
s = re.sub(r'<main>.*?</main>\n', lambda m: main, s, count=1, flags=re.S)
s = re.sub(r'<div class="mbar".*?</div>\n', '', s, count=1, flags=re.S)
s = s.replace(' aria-current="page"', '')
s = s.replace('<script src="sv2-data.js"></script>\n<script src="dyo.js"></script>', '<script src="rp-tray.js"></script>\n<script src="furn-white.js"></script>\n<script src="design-furniture.js"></script>')
s = re.sub(r'/\* old links to one ready design.*?\n.*?\n', '', s, count=1)
open(R + 'design-furniture.html', 'w', encoding='utf8').write(s)
print(len(s))
