/* Run before every update of the site:  node tools/check/top.js [folder]
   Rule: every page and every view opens at its top. Only Back returns to the place the visitor left; only a link to a section (#name) opens lower.
   Opens pages, scrolls down, clicks, and measures: English and Arabic, desktop and phone, on its own and inside a frame (as the preview shows it),
   and once with a frame that calls every link "back".
   Every framed run also does what the preview's frame does: it remembers one scroll place per FILE (not per ?category) and puts it back on load. Ends with exit code 1 when one page opens lower. */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const DIR=path.resolve(process.argv[2]||path.join(__dirname,'../..')),MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.txt':'text/plain','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/_frame.html'){const s=new URL(q.url,'http://x').searchParams;r.setHeader('Content-Type','text/html');return r.end(`<body style="margin:0"><iframe src="${s.get('p')}" style="border:0;width:100vw;height:100vh;display:block"></iframe>`)}
  const f=path.join(DIR,u);if(!f.startsWith(DIR)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
/* one journey = start page, then what to click; "<" = Back, which must return to the place before the click */
const J=[['ready-products.html','.ctile a:nth-of-type(1)','.stile a','<','.stile:nth-child(3) a','<','<','.bcard','.grid .door','<','<','.bcard:nth-child(3)','.crumb a[href^=ready]','.ctile:nth-child(2) a'],
 ['ready-products.html?c=furniture&s=furniture-chairs','.mats a','[data-f=m]:not(.on):enabled','[data-f=t]:not(.on):enabled','.crumb bdi:nth-of-type(2) a','.stile:nth-child(4) a','.kinds a:nth-child(2)','<','.subs a:nth-child(3)','.cbar a:not(.on)'],
 ['ready-type.html?s=clothing-t-shirts','[data-f=t]:not(.on):enabled','[data-f=w]:not(.on):enabled','.crumb a','.ctile a'],
 ['design-your-own.html','#pick .ptile','#pick .ptile:nth-child(2)','#pick .pchips a:not(.on)','<','<','<','#pick .pgroup:nth-of-type(2) .ptile'],
 ['index.html','.ddp a[href^=ready-designs]','.ptop a','.rsub a:nth-child(3)','.dh .pchips a:nth-child(3)','<','<','<','#navdyo','#pick .ptile:nth-child(3)','<'],
 ['blog.html','main a[href^=blog-]','<','main a[href^=blog-]:last-of-type'],['index.html','.ddp a[href^=ready-products]','.ctile a','<','.ctile a']];
const PAGES=fs.readdirSync(DIR).filter(f=>/\.html$/.test(f)&&!/^(studio|catalogue|404|studio-)/.test(f));
(async()=>{await new Promise(r=>srv.listen(0,r));const B=`http://localhost:${srv.address().port}/`,b=await chromium.launch();let n=0;const bad=[],miss=[];
 const RUNS=[['en desktop',1280,'en',0],['ar desktop, frame',1280,'ar',1],['en phone, frame',390,'en',1],['ar phone',390,'ar',0],['en desktop, frame that says back',1280,'en',2]];
 const jobs=RUNS.flatMap(r=>[...J,...PAGES.map(p=>[p,'*'])].filter(j=>!process.env.ONLY||j[0].indexOf(process.env.ONLY)===0).map(j=>[r,j]));/* ONLY=ready-designs repeats one page */
 await Promise.all([...Array(8)].map(async()=>{
  for(let job;job=jobs.shift();){const [[name,w,lang,frame],[start,...steps]]=job;const c=await b.newContext({viewport:{width:w,height:800},hasTouch:w<500});
   await c.route(u=>!u.href.startsWith(B)&&/^http/.test(u.href),r=>r.abort());
   await c.addInitScript(([l,q])=>{try{localStorage.setItem('productory-lang',l);localStorage.setItem('pt-lang',l)}catch(e){}if(q===2){const g=performance.getEntriesByType.bind(performance);performance.getEntriesByType=t=>t==='navigation'?[{type:'back_forward'}]:g(t)}
    if(q&&window.top!==window){const K='frame-place';addEventListener('pagehide',()=>sessionStorage.setItem(K,JSON.stringify({p:location.pathname,y:scrollY})));
     const put=()=>{if(location.hash)return;try{const e=JSON.parse(sessionStorage.getItem(K));if(e&&e.p===location.pathname)scrollTo({top:e.y,behavior:'instant'})}catch(e){}};document.addEventListener('readystatechange',put);addEventListener('load',()=>setTimeout(put,30))}},[lang,frame]);
   const p=await c.newPage(),F=()=>frame?p.frames()[1]:p.mainFrame(),at=()=>F().evaluate(()=>Math.round(scrollY)),trail=[];
   const look=async(what,want,from)=>{const ys=[];for(const t of [150,250,500]){await p.waitForTimeout(t);ys.push(await at().catch(()=>-1))}n++;
     const wrong=want?Math.abs(ys[2]-want)>12:ys.some(y=>y>4);if(wrong)bad.push(`${name}: ${from} [${what}] -> ${F().url().replace(B,'')} opened at ${ys.join(', ')}${want?', should be '+want:''}`)};
   try{await p.goto(B+(frame?'_frame.html?p='+encodeURIComponent(start):start));await F().waitForLoadState('load');await look('open',0,start);
    let list=steps;
    if(steps[0]==='*'){/* any page: up to four different inner links, from half way down */
     list=await F().evaluate(()=>{const s=new Set(),o=[];document.querySelectorAll('main a[href]').forEach(a=>{const h=a.getAttribute('href');if(/^[\w-]+\.html(\?.*)?$/.test(h)&&!/^(studio|catalogue)/.test(h)&&h!==location.pathname.split('/').pop()+location.search&&!s.has(h)&&a.getBoundingClientRect().width){s.add(h);o.push(`main a[href="${h}"]`)}});return o.filter((x,i)=>i%Math.ceil(o.length/4)===0).slice(0,4)});
     list=list.flatMap(x=>[x,'<'])}
    for(const s of list){const f=F(),from=f.url().replace(B,'');
     if(s==='<'){await f.evaluate(()=>{dispatchEvent(new Event('wheel'));scrollTo(0,document.documentElement.scrollHeight/2)});const y=trail.pop();await f.locator('.pt-back').first().evaluate(e=>e.click()).catch(()=>f.evaluate(()=>history.back()));await p.waitForTimeout(500);await look('Back',y,from);continue}
     const l=f.locator(s).first();if(!await l.count()){miss.push(`${name}: ${from} has no ${s}`);break}
     await l.evaluate(e=>{dispatchEvent(new Event('wheel'));const r=e.getBoundingClientRect();scrollTo({top:Math.max(r.top+scrollY-300,260),behavior:'instant'})});await p.waitForTimeout(150);const y=await at(),u=f.url();
     await l.evaluate(e=>e.click());await p.waitForTimeout(250);await F().waitForLoadState('load').catch(()=>{});if(!/data-f/.test(s))trail.push(y);await look(s,0,from+' @'+y)}
   }catch(e){bad.push(`${name}: ${start} ${e.message.split('\n')[0]}`)}
   await c.close()}}));
 await b.close();srv.close();
 miss.forEach(m=>console.log('not found:',m));bad.forEach(m=>console.log('WRONG',m));console.log(`${n} views opened, ${bad.length} wrong, ${miss.length} steps not found`);process.exit(bad.length||miss.length?1:0)})();
