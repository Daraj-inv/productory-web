const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.addInitScript(()=>{window.__miss=new Set();let real;Object.defineProperty(window,'PT',{configurable:true,get(){return real&&((s)=>{const r=real(s);if(r===s&&/[A-Za-z]{2}/.test(s))window.__miss.add(s);return r})},set(v){real=v}})});
const base='file:///home/user/productory-web/catalogue.html?lang=ar';await p.goto(base);await p.waitForTimeout(800);
const routes=await p.evaluate(()=>{const D=C3_TEST.D,r=['#'];D.cats.forEach((c,i)=>{r.push('#i='+i);c.subs.forEach((s,j)=>r.push(`#i=${i}&s=${j}`))});
 const seen=new Set();C3_TEST.ALL.forEach(x=>{const sig=x.t+'|'+D.cats[x.ci].subs[x.si].n;if(!seen.has(sig)){seen.add(sig);r.push(`#p=${x.ci}.${x.si}&k=${encodeURIComponent(x.key)}`)}});return r});
for(const h of routes){await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(60);
 if(h.startsWith('#p=')){await p.evaluate(()=>{document.querySelectorAll('[data-step] button').forEach(b=>{if(b.dataset.design||b.dataset.dl==='ab'||(b.dataset.v&&/recipe|drawing/.test(b.dataset.v)))b.click()})});await p.waitForTimeout(60)}}
await p.evaluate(()=>{document.querySelector('#cartbtn').click()});await p.waitForTimeout(100);
const m=await p.evaluate(()=>[...window.__miss]);require('fs').writeFileSync('/tmp/qa/c3miss.json',JSON.stringify(m,null,0));console.log(m.length);await b.close()})();
