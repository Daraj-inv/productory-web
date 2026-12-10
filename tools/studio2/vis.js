const {chromium}=require('playwright');
// Visual check per product: fabric+colour, all area frames, each method preview, back view, packaging, sizes, order.
// usage: node vis.js lang width pid1 pid2 ...
(async()=>{const lang=process.argv[2]||'en',W=+(process.argv[3]||1440),ids=process.argv.slice(4);
const b=await chromium.launch();const fs=require('fs'),path=require('path');const MT={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',jpg:'image/jpeg',png:'image/png',json:'application/json',svg:'image/svg+xml'};
const out={};
for(const pid of ids){const p=await b.newPage({viewport:{width:W,height:W<600?844:900}});
await p.route('http://site.test/**',r=>{const u=new URL(r.request().url());const f=path.join('/home/user/productory-web',decodeURIComponent(u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:'nf'});r.fulfill({status:200,contentType:MT[f.split('.').pop()]||'application/octet-stream',body:fs.readFileSync(f)})});
await p.route(/fonts\.(googleapis|gstatic)\.com|er-api/,r=>r.fulfill({status:200,contentType:'text/css',body:''}));
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/proxy|TUNNEL|er-api/.test(m.text()))errs.push('CE '+m.text())});p.on('response',r=>{if(r.status()===404)errs.push('404 '+r.url())});
const R={pid};const sh=async n=>{await p.waitForTimeout(400);await p.screenshot({path:`/tmp/qa/vis-${lang}-${W}-${pid}-${n}.png`})};
const stage=async n=>{await p.waitForTimeout(500);const el=await p.$('#sv-stage');if(el)await el.screenshot({path:`/tmp/qa/vis-${lang}-${W}-${pid}-${n}.png`})};
await p.goto('http://site.test/studio.html?p='+pid+(lang==='ar'?'&lang=ar':''));await p.evaluate(()=>localStorage.clear());await p.goto('http://site.test/studio.html?p='+pid+(lang==='ar'?'&lang=ar':''));await p.waitForTimeout(1500);
R.cardViews=await p.$$eval('.sv-pviews figcaption',a=>a.map(x=>x.textContent));R.nob=await p.$$eval('.sv-nob',a=>a.length);await sh('a-pick');
// step 2 fabric/colour
await p.click('.sv-foot [data-act=next]');await p.waitForTimeout(1500);
const mats=await p.$$('.sv-mat');R.mats=mats.length;
const fab=[];for(let i=0;i<Math.min(3,mats.length);i++){await mats[i].click().catch(()=>{});await p.waitForTimeout(900);const c=await p.$('#sv-fc');if(c){await c.screenshot({path:`/tmp/qa/vis-${lang}-${W}-${pid}-b-fab${i}.png`});fab.push(await p.evaluate(()=>{const c=document.getElementById('sv-fc');return c.toDataURL().length}))}}
R.fabricDiffers=new Set(fab).size===fab.length;
const cols=await p.$$('.sv-col');R.cols=cols.length;if(cols.length){await p.click('.sv-col >> nth=5');await p.waitForTimeout(900);const c=await p.$('#sv-fc');await c.screenshot({path:`/tmp/qa/vis-${lang}-${W}-${pid}-c-navy.png`})}
// step 3 design
await p.click('.sv-foot [data-act=next]');await p.waitForTimeout(2500);
R.tabs=await p.$$eval('.sv-vtabs [data-view]',a=>a.map(x=>x.dataset.view+(x.classList.contains('nob')?'(no photo)':'')));
const areas=await p.$$eval('[data-area]',a=>a.map(x=>x.dataset.area));R.areas=areas;
for(const a of areas){await p.click(`[data-area="${a}"]`);await p.waitForTimeout(300);await p.click('[data-tool=text]');await p.fill('#sv-tx',a.toUpperCase());await p.click('[data-act=addtext]');await p.waitForTimeout(300)}
await p.evaluate(()=>{const c=document.querySelector('.upper-canvas');});
await p.click('[data-area="'+areas[0]+'"]');await p.waitForTimeout(300);
const meths=await p.$$eval('.sv-meth',a=>a.map(x=>x.dataset.meth));R.meths=meths;
for(const m of meths){await p.click(`.sv-meth[data-meth="${m}"]`);await p.waitForTimeout(250);await p.evaluate(()=>{});}
// screenshot each method on first area
for(const m of meths){await p.click(`.sv-meth[data-meth="${m}"]`);await p.waitForTimeout(200);await p.mouse.click(5,5);await stage('d-m-'+m)}
await p.click(`.sv-meth[data-meth="${meths[0]}"]`);
R.views={};for(const v of R.tabs.map(t=>t.replace('(no photo)',''))){await p.click(`.sv-vtabs [data-view="${v}"]`);await p.waitForTimeout(900);await stage('e-view-'+v);R.views[v]=await p.evaluate(()=>{const n=document.getElementById('sv-pvnote');return n&&!n.hidden?n.textContent:''})}
// labels & packaging
await p.click('.sv-foot [data-act=next]');await p.waitForTimeout(1200);R.packs=await p.$$eval('.sv-pack b',a=>a.map(x=>x.textContent));await sh('f-labels');
// sizes
await p.click('.sv-foot [data-act=next]');await p.waitForTimeout(800);const plus=await p.$$('[data-qu]');R.sizes=plus.length;if(plus[1]){await plus[1].click();await plus[1].click();}await sh('g-sizes');R.total=await p.textContent('.sv-tq');
// order: full order with quantities
await p.click('.sv-foot [data-act=next]');await p.waitForTimeout(2000);await sh('h-sample');await p.click('[data-ok=order]');await p.waitForTimeout(600);R.orderQtyInputs=await p.$$eval('.sv-obox [data-size]',a=>a.length);const q=await p.$('.sv-obox [data-size]');if(q){await q.fill('25')}await p.waitForTimeout(300);R.orderTotal=await p.textContent('.sv-obox .sv-tq').catch(()=>'');await sh('i-order');
// back button chain
const back=[];for(let i=0;i<9;i++){const bb=await p.$('.sv-foot [data-act=back]:not([hidden])');if(!bb)break;await bb.click();await p.waitForTimeout(500);back.push(await p.evaluate(()=>{const s=SV2_TEST.S();return s.step+':'+s.nav.c+'/'+s.nav.s}))}R.backChain=back.join(' > ');R.stillStudio=p.url().includes('studio');
// browser back from the product step
await p.click('.sv-cat >> nth=0').catch(()=>{});await p.waitForTimeout(500);await p.click('.sv-sub >> nth=0').catch(()=>{});await p.waitForTimeout(500);
const hb=[];for(let i=0;i<2;i++){await p.goBack();await p.waitForTimeout(500);hb.push(p.url().includes('studio')?(await p.evaluate(()=>{const s=SV2_TEST.S();return s.step+':'+s.nav.c+'/'+s.nav.s})):'LEFT')}R.browserBack=hb.join(' > ');
R.errors=errs;out[pid]=R;console.log(JSON.stringify(R));await p.close()}
fs.writeFileSync(`/tmp/qa/vis-${lang}-${W}.json`,JSON.stringify(out,null,1));await b.close()})();
