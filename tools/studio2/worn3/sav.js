// sav.js : design with colour by part, text, border, accessories; save, reload, open from My Designs, compare the pictures
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>console.log('JS',e.message));await p.route('**/sv-blobs.js',r=>r.fulfill({contentType:'text/javascript',body:''}));
const ids=process.argv.slice(2);let k=0;
for(const id of ids){await p.goto('http://localhost:8123/studio.html?p='+id);await p.waitForFunction(i=>window.SV2_TEST&&SV2_TEST.spec()&&SV2_TEST.spec().pid===i&&SV2_TEST.fc(),id,{timeout:20000}).catch(()=>console.log('no canvas',id));await p.waitForTimeout(600);
const cb=await p.$('[data-tool=col]');if(cb){await cb.click();await p.waitForTimeout(600);const s=await p.$$('#sv-panel [data-combo]');console.log(id,'combos',s.length);if(s[1]){await s[1].click();await p.waitForTimeout(700)}await p.screenshot({path:`/tmp/w2/sv${k}c.png`})}
await p.evaluate(async()=>{const T=SV2_TEST;await T.addText('MY BRAND',{fill:'#C9302C',fontWeight:'bold'});T.commit&&T.commit()});await p.waitForTimeout(500);
const ac=await p.$('[data-tool=acc]');if(ac){await ac.click();await p.waitForTimeout(500);const a=await p.$('#sv-panel [data-acc]');if(a){await a.click();await p.waitForTimeout(900)}}
await p.screenshot({path:`/tmp/w2/sv${k}a.png`});
const before=await p.evaluate(()=>JSON.stringify([SV2_TEST.S().col,SV2_TEST.S().parts||SV2_TEST.S().pc,SV2_TEST.S().design]).length);
await p.evaluate(()=>[...document.querySelectorAll('button')].find(e=>e.offsetParent&&e.textContent.trim()==='Save').click());await p.waitForTimeout(700);
await p.goto('http://localhost:8123/studio.html');await p.waitForTimeout(1500);await p.evaluate(()=>[...document.querySelectorAll('button')].find(e=>e.offsetParent&&e.textContent.trim()==='My Designs').click());await p.waitForTimeout(900);await p.screenshot({path:`/tmp/w2/sv${k}l.png`});
await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&/^(Open|Edit)/.test(e.textContent.trim()));console.log(x.length);x[0]&&x[0].click()});await p.waitForTimeout(2500);await p.screenshot({path:`/tmp/w2/sv${k}o.png`});
const after=await p.evaluate(()=>[SV2_TEST.S().pid,JSON.stringify([SV2_TEST.S().col,SV2_TEST.S().parts||SV2_TEST.S().pc,SV2_TEST.S().design]).length]);console.log(id,before,after.join());k++}
await b.close()})()
