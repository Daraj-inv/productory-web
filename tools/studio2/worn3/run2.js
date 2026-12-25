// run.js shard shards [ids] : every product through the real buttons; log /tmp/w/run/<shard>.jsonl, tiles /tmp/w/run/<n>.jpg
const {chromium}=require('playwright');const fs=require('fs');
global.window={};require('/home/user/productory-web/sv2-data.js');
const all=[...new Set(window.SV2.cats.flatMap(c=>c.subs).flatMap(s=>s.items).map(i=>i.id))];fs.mkdirSync('/tmp/w/run',{recursive:true});
const [,,M,K,only]=process.argv;const ids=only?only.split(','):all.filter((x,i)=>i%K==M);const log='/tmp/w/run/'+(only?(process.env.RE||'re'):'s'+M)+'.jsonl';
const done=new Set(only||!fs.existsSync(log)?[]:fs.readFileSync(log,'utf8').trim().split('\n').filter(Boolean).map(l=>JSON.parse(l).id));if(only&&fs.existsSync(log))fs.truncateSync(log);
(async()=>{let b,p,js=[],n=0;
const open=async()=>{if(b)await b.close();b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>(js.push(e.message),0));
await p.route('**/sv-blobs.js',r=>r.fulfill({contentType:'text/javascript',body:''}));await p.goto('http://localhost:8123/studio.html?p=tee-m1');await p.waitForTimeout(1500)};
await open();
for(const id of ids){if(done.has(id))continue;if(++n%60===0)await open();js=[];let r;
try{r=await Promise.race([p.evaluate(async id=>{const T=SV2_TEST,w=n=>new Promise(r=>setTimeout(r,n)),$=q=>document.querySelector(q),bad=[],t0=performance.now();
 const until=async(f,ms)=>{const e=performance.now()+ms;while(performance.now()<e){try{if(f())return true}catch(x){}await w(40)}return false};
 T.reset(Object.assign(T.blank(),{pid:id,step:1}));
 if(!await until(()=>T.spec()&&T.spec().pid===id&&T.fc(),9000))return {bad:['did not open']};await w(150);
 const S=T.S,arr=()=>Object.values(T.live()).filter(Array.isArray).flat(),areas=T.areas();if(!areas.length)bad.push('no print place');
 const tool=async k=>{const e=$('.ds-rail [data-tool='+k+']');if(!e)return false;e.click();await w(60);return true};
 // typing, letter by letter
 await tool('text');for(const v of ['M','MY','MY B','MY BR','MY BRA','MY BRAND']){const e=$('#sv-tx');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));await w(45)}
 if(!await until(()=>arr().length===1&&arr()[0].text==='MY BRAND',3500))bad.push('text: '+JSON.stringify(arr().map(o=>o.text)));
 // every print place
 const got=[];for(const a of [...areas].reverse()){const e=$(`[data-area="${a}"]`);if(!e)continue;if(arr()[0]&&!T.sel()){T.fc().setActiveObject(arr()[0])}e.click();
  if(!await until(()=>arr()[0]&&arr()[0].area===a,2500)){bad.push('place '+a);continue}
  await w(30);const o=arr()[0],F=T.frame(a),sp=T.spec();if(!o)continue;got.push(a);
  if(!(F.w>0&&F.h>0))bad.push('frame '+a);if(o.getScaledWidth()<6||!isFinite(o.left))bad.push('size '+a);
  if(sp.img){const c=document.createElement('canvas'),W=200,H=Math.round(W*sp.h/sp.w);c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(sp.mask||sp.img,0,0,W,H);const d=g.getImageData(0,0,W,H).data,k=W/T.LW,q=(F.ang||0)*Math.PI/180;let on=0,m=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const x=i/4*.47*F.w*F.u,y=j/4*.47*F.h*F.u,X=Math.round((F.x+x*Math.cos(q)-y*Math.sin(q))*k),Y=Math.round((F.y+x*Math.sin(q)+y*Math.cos(q))*k);m++;if(X>=0&&Y>=0&&X<W&&Y<H&&d[(Y*W+X)*4+3]>60)on++}if(on/m<(/^b?(wl|lf|rf)$/.test(a)?.5:.7))bad.push('off product '+a+' '+Math.round(on/m*100)+'%')}}
 // leave the text on the first place, add a design, embroidery, accessory
 const main=areas.find(a=>/^t?ff$/.test(a))||areas[0];if(arr()[0]&&main){const e=$(`[data-area="${main}"]`);if(e){T.fc().setActiveObject(arr()[0]);e.click();await until(()=>arr()[0]&&arr()[0].area===main,2500)}}
 const add=async(name,btn,ms)=>{const c=arr().length;const e=$(btn);if(!e){bad.push(name+': no button');return}e.click();if(!await until(()=>arr().length>c,ms||5000))bad.push(name+': nothing added');await w(80)};
 await tool('des');await add('design','#sv-panel [data-des]',8000);
 let emb=0,acc=0;if(await tool('emb')){emb=1;await add('embroidery','[data-mot]',7000)}if(await tool('acc')){acc=1;await add('accessory','[data-acc]',7000)}
 await w(500);T.fc()&&T.fc().discardActiveObject();const z=$('[data-z="0"]');z&&z.click();await w(350);
 const tile=document.createElement('canvas');tile.width=520;tile.height=260;const g=tile.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,520,260);const put=(c,x)=>{if(!c||!c.width)return bad.push('no picture '+x);const k=Math.min(258/c.width,258/c.height);g.drawImage(c,x+(258-c.width*k)/2,(258-c.height*k)/2,c.width*k,c.height*k)};put($('#sv-pc'),0);
 const shots=T.shotsOf();T.go(2);if(!await until(()=>$('#pv-c')&&$('#pv-load')&&$('#pv-load').hidden,9000))bad.push('preview did not finish');await w(500);put($('#pv-c'),261);
 return {bad,emb,acc,areas:got.length,shots:shots.length,model:shots.some(s=>s.w),tile:tile.toDataURL('image/jpeg',.8),ms:Math.round(performance.now()-t0)}},id),new Promise(r=>setTimeout(()=>r({bad:['stuck']}),75000))])}catch(e){r={bad:['crash '+e.message.slice(0,160)]}}
 if(js.length)r.bad.push(...[...new Set(js)].map(e=>'JS '+e));if(r.tile){fs.writeFileSync('/tmp/w/run/'+all.indexOf(id)+'.jpg',Buffer.from(r.tile.split(',')[1],'base64'));delete r.tile}
 fs.appendFileSync(log,JSON.stringify(Object.assign({id,i:all.indexOf(id)},r))+'\n');if(/stuck|crash/.test(r.bad.join()))await open()}
await b.close()})()
