// Catalogue v3 click-through: node c3.js lang width
const {chromium}=require('playwright');
(async()=>{const [lang,w]=[process.argv[2]||'en',+(process.argv[3]||1440)];const b=await chromium.launch();
const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
const base='file:///home/user/productory-web/catalogue.html'+(lang==='ar'?'?lang=ar':'');const tag=`/tmp/qa/c3-${lang}-${w}`;const out={};
const ow=()=>p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
await p.goto(base);await p.waitForTimeout(900);
out.home=await p.evaluate(()=>({groups:[...document.querySelectorAll('.c3-group h2')].map(h=>h.textContent),inds:document.querySelectorAll('.c3-ind').length,dir:document.documentElement.dir}));out.homeOverflow=await ow();
await p.screenshot({path:tag+'-home.png'});await p.screenshot({path:tag+'-homefull.png',fullPage:true});
// search
await p.fill('#c3-q',lang==='ar'?'عسل':'honey');await p.click('#c3-sf button[type=submit]');await p.waitForTimeout(1500);
out.search=await p.evaluate(()=>[...document.querySelectorAll('.c3-card b')].slice(0,6).map(x=>x.textContent));
// each industry: subs count + images loaded
out.inds=[];const n=out.home.inds;
for(let i=0;i<n;i++){await p.goto(base+'#i='+i);await p.waitForTimeout(1300);
  out.inds.push(await p.evaluate(()=>({t:document.querySelector('.c3-head h1').textContent,subs:document.querySelectorAll('.c3-sub').length,noimg:[...document.querySelectorAll('.c3-sub img')].filter(im=>!im.getAttribute('src')).length})));
  if(i===0||i===9||i===16)await p.screenshot({path:tag+'-ind'+i+'.png'})}
// sub page + filter
await p.goto(base+'#i=0&s=1');await p.waitForTimeout(1300);out.sub=await p.evaluate(()=>({cards:document.querySelectorAll('.c3-card').length,filters:[...document.querySelectorAll('.c3-gf a')].map(a=>a.textContent),noimg:[...document.querySelectorAll('.c3-card img')].filter(im=>!im.getAttribute('src')).length}));
await p.screenshot({path:tag+'-sub.png'});
const fa=await p.$('.c3-gf a:nth-child(3)');if(fa){await fa.click();await p.waitForTimeout(500);out.subFiltered=await p.evaluate(()=>document.querySelectorAll('.c3-card').length)}
// products: by test API pick across kinds
const picks=await p.evaluate(()=>{const A=C3_TEST.ALL,want=['tee-m1'];const by=t=>A.find(x=>x.t===t&&!want.includes(x.id));
  ['APP_TOP','UNIFORM','HOME_TEX','BAGS','ACCESS','FURN','DECOR','KITCH','COSM','FRAG','CLEAN','CANDLE','AMENITY','FOOD','GIFT','PROMO','PKG_BOX','PKG_CONT','PKG_FLEX','TILE','ELEC','MED','FOOTWEAR'].forEach(t=>{const x=by(t);if(x)want.push(x.id)});
  const mk=A.find(x=>C3_TEST.D.cats[x.ci].subs[x.si].n==='Makeup');if(mk)want.push(mk.id);
  return want.map(id=>{const x=A.find(y=>y.id===id);return [x.ci,x.si,x.key,x.id,x.t]})});
out.products=[];
for(const [ci,si,key,id,t] of picks){await p.goto(base+`#p=${ci}.${si}&k=${encodeURIComponent(key)}`);await p.waitForTimeout(1400);
  const r={id,t};r.title=await p.evaluate(()=>document.querySelector('.c3-pl h1')&&document.querySelector('.c3-pl h1').textContent);
  r.steps=await p.evaluate(()=>[...document.querySelectorAll('.c3-step h3')].map(h=>h.textContent.replace(/^\d+/,'')));
  r.photoOpts=await p.evaluate(()=>{const a=[...document.querySelectorAll('.c3-opt .im img')];return {all:a.length,empty:a.filter(i=>!i.getAttribute('src')).map(i=>i.dataset.k)}});
  // click first choice in every option step
  const steps=await p.$$eval('.c3-step[data-step]',e=>e.map(x=>x.dataset.step));
  for(const s of steps){const btn=await p.$(`.c3-step[data-step="${s}"] [data-o], .c3-step[data-step="${s}"] [data-design], .c3-step[data-step="${s}"] [data-so]`);if(btn){await btn.click();await p.waitForTimeout(120)}}
  const up=await p.$('.c3-step[data-step="qty"] [data-qu]');if(up){await up.click();await up.click();await p.waitForTimeout(100)}
  r.total=await p.evaluate(()=>document.querySelector('#c3-tq').textContent);
  r.design=await p.evaluate(()=>{const d=document.querySelector('[data-step="design"]');return d?[...d.querySelectorAll('.c3-opt b')].map(b=>b.textContent):null});
  const fi=await p.$('input[data-up="u-design"]');if(fi){await fi.setInputFiles('/home/user/productory-web/img/studio/dtf.webp');await p.waitForTimeout(500);r.upload=await p.evaluate(()=>document.querySelectorAll('.c3-file img').length)}
  r.sum=await p.evaluate(()=>document.querySelectorAll('#c3-sum li').length);r.overflow=await ow();
  await p.screenshot({path:`${tag}-p-${id}.png`,fullPage:true});
  if(id==='tee-m1'){await p.click('#c3-send');await p.waitForTimeout(400);r.dialog=await p.evaluate(()=>document.querySelector('#c3-dlg').open);await p.screenshot({path:tag+'-sign.png'});await p.keyboard.press('Escape')}
  out.products.push(r)}
// browser back returns to previous product page, not out
await p.goBack();await p.waitForTimeout(600);out.backHash=await p.evaluate(()=>location.hash.slice(0,40));
out.cart=await p.evaluate(()=>C3_TEST.req().length);
out.errs=errs;console.log(JSON.stringify(out,null,1));await b.close()})();
