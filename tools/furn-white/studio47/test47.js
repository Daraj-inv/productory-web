const {chromium}=require('playwright'),http=require('http'),fs=require('fs');
(async()=>{const s=http.createServer((q,r)=>{const u=q.url.slice(1);if(!u){r.setHeader('content-type','text/html');return r.end('<script src="furn-white.js"></script>')}try{r.setHeader('content-type',u.endsWith('webp')?'image/webp':u.endsWith('js')?'text/javascript':'application/json');r.end(fs.readFileSync('/tmp/w47/pack/'+u))}catch(e){r.statusCode=404;r.end()}}).listen(8911);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8911/');
fs.mkdirSync('/tmp/w47/js',{recursive:true});
await p.evaluate(()=>FW.load(''));
for(const f of fs.readdirSync('/tmp/w47/full')){const [n,...r]=f.replace('.png','').split('-');const o=r.length<2?{wood:r[0]}:{fabric:r[0],wood:r[1]};
const [d,t]=await p.evaluate(async([n,o])=>{if(o.fabric)o.fabric=FW.data().fabrics[o.fabric];const q=await FW.piece(n),c=document.createElement('canvas');const t=performance.now();FW.paint(c,q,o);return [c.toDataURL('image/png'),performance.now()-t]},[n,o]);
fs.writeFileSync('/tmp/w47/js/'+f,Buffer.from(d.split(',')[1],'base64'));console.log(f,Math.round(t)+'ms')}
const d=await p.evaluate(async()=>{const q=await FW.piece('sofa'),c=document.createElement('canvas');FW.paint(c,q,{fabric:'#B4603F',wood:'walnut',bg:null});return c.toDataURL()});fs.writeFileSync('/tmp/w47/js_clear.png',Buffer.from(d.split(',')[1],'base64'));
await b.close();s.close()})()
