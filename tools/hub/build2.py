"""Build hub-app.html from the outside-AI Hub redesign (part 1), adapted to Productory rules:
local chart libs, no invented persona, shared language setting, demo banner, links back to the site."""
R = '/home/user/productory-web/'
s = open(R + 'tools/hub/hub-outside-part1.html', encoding='utf8').read()
def rep(a, b, cnt=1):
    global s
    assert a in s, a[:90]
    s = s.replace(a, b) if cnt == 0 else s.replace(a, b, cnt)

rep('<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"', '<script src="lib/chart.umd.min.js"')
import re
s = re.sub(r'<script src="https://cdn\.jsdelivr\.net/npm/d3@7\.9\.0/dist/d3\.min\.js"[^>]*></script>',
           '<script src="lib/d3-array.min.js"></script><script src="lib/d3-geo.min.js"></script><script src="lib/d3-lite.js"></script>', s)
assert 'cdn.jsdelivr' not in s
# no invented persona
rep("userName: 'Karim Mansour'", "userName: 'Demo account'")
rep("userName: 'كريم منصور'", "userName: 'حساب تجريبي'")
rep('<span class="avatar-circle">KM</span>', '<span class="avatar-circle">D</span>')
rep('<span class="avatar-name" id="avatar-name">Karim Mansour</span>', '<span class="avatar-name" id="avatar-name">Demo account</span>')
s = s.replace("Good morning, Karim — ", "Good morning — ").replace("صباح الخير يا كريم — ", "صباح الخير — ")
assert 'Karim' not in s and 'كريم' not in s, 'persona left'
# brand bar links back to the Hub page
rep('<div class="brand-bar">', '<a class="brand-bar" href="hub.html" aria-label="Productory Intelligence Hub" style="text-decoration:none;color:inherit">')
rep('''          <span class="brand-sub" id="brand-sub">Intelligence Hub</span>
        </div>
      </div>''', '''          <span class="brand-sub" id="brand-sub">Intelligence Hub</span>
        </div>
      </a>''')
# demo banner above the top bar
rep('      <header class="topbar">', '      <div class="demo-bar" id="demo-bar" role="note"></div>\n      <header class="topbar">')
rep('    .topbar {', '''    @media (max-width:640px){.filter-bar{flex-direction:column;align-items:stretch}.filter-group{width:100%;min-width:0}.filter-select{flex:1 1 0;min-width:0;width:100%}.pill{white-space:normal;max-width:100%}}
    .demo-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 24px;background:#EFF6FF;color:#1E3A8A;font-size:13px;border-bottom:1px solid #DBEAFE}
    .demo-bar a{color:#1D4ED8;font-weight:600}
    .demo-bar .dl{display:flex;gap:16px}
    .topbar {''')
# shared language setting with the website
rep("        lang: 'en',", "        lang: (function(){try{if(/[?&]lang=ar/.test(location.search))return 'ar';return localStorage.getItem('productory-lang')==='ar'?'ar':'en'}catch(e){return 'en'}})(),")
rep('''        state.lang = state.lang === 'en' ? 'ar' : 'en';
        renderCurrentScreen(false);''', '''        state.lang = state.lang === 'en' ? 'ar' : 'en';
        try{localStorage.setItem('productory-lang',state.lang)}catch(e){}
        renderCurrentScreen(false);demoBar();''')
rep('''      // Initial render
      renderCurrentScreen(true);''', '''      function demoBar(){const ar=state.lang==='ar';document.getElementById('demo-bar').innerHTML=ar
        ?'<span>أنت تشاهد نسخة تجريبية ببيانات نموذجية. يفتح مركزك الخاص بعد تسجيل الدخول.</span><span class="dl"><a href="hub.html">ما هو مركز المعلومات؟</a><a href="index.html">العودة إلى Productory</a></span>'
        :'<span>You are viewing a demo with sample data. Your own Hub opens after you sign in.</span><span class="dl"><a href="hub.html">What is the Intelligence Hub?</a><a href="index.html">Back to Productory</a></span>'}
      // Initial render
      renderCurrentScreen(true);demoBar();''')
s = s.replace('برودكتوري', 'Productory')
s = s.replace('<section class="designer-notes" aria-label="Designer notes">', '<section class="designer-notes" aria-label="Designer notes" hidden style="display:none">')
open(R + 'hub-app.html', 'w', encoding='utf8').write(s)
print('ok', len(s))
