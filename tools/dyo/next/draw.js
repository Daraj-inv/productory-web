const fs=require("fs"),{chromium}=require("playwright");
const jobs=require(process.argv[2]),only=(process.argv[3]||"").split(",").filter(Boolean);
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"]}),p=await b.newPage({viewport:{width:1300,height:860}});
await p.route(/sv-(blobs|packs).js|er-api/,r=>r.abort());
 const open=async()=>{await p.goto("http://localhost:8124/studio.html?p=tee-m1");await p.waitForFunction(()=>window.SV2_TEST&&SV2_TEST.spec(),0,{timeout:60000})};await open();
 for(const j of jobs){if(only.length&&!only.includes(j.o))continue;let r;
  const T64=n=>"data:image/svg+xml;base64,"+Buffer.from(fs.readFileSync("/tmp/w/tiles/"+n+".svg")).toString("base64");if(j.map)j.tiles=Object.fromEntries([...new Set(Object.values(j.map))].filter(n=>fs.existsSync("/tmp/w/tiles/"+n+".svg")).map(n=>[n,T64(n)]));if(j.svg)j.tile="data:image/svg+xml;base64,"+Buffer.from(fs.readFileSync("/tmp/w/tiles/"+j.svg+".svg")).toString("base64");
  try{r=await Promise.race([p.evaluate(async q=>{const T=SV2_TEST,wait=ms=>new Promise(r=>setTimeout(r,ms)),D=T.DES,full=k=>D.list.find(d=>d.key===k||d.key.startsWith(k+"_"));
   const id=Object.values(SV2.cats).flatMap(c=>c.subs.flatMap(s=>s.items)).map(x=>x.id).find(x=>x===q.id||x.endsWith(q.id));if(!id)return {err:"no id"};
   const S=T.blank();S.pid=id;S.step=1;T.reset(S);for(let i=0;i<150&&!(T.spec()&&T.spec().pid===id&&T.fc());i++)await wait(60);
   const s=T.S();if(q.c)s.col=q.c;if(q.parts){s.parts={};for(const k in q.parts)s.parts[k]=[q.parts[k],k]}
   const info={cuts:T.cutsOf(SV2.cats.flatMap(c=>c.subs.flatMap(s=>s.items)).find(x=>x.id===id)).map(x=>x[0]),areas:T.areas()};
   let key="";const reg=(n,t)=>{const k="zz_"+n;if(!D.by[k])D.by[k]=Object.assign({},full("r4_12"),{key:k,ar:1});const of=D.full,ot=D.thumb;if(!D._z){D._z={};D.full=k=>D._z[k]?Promise.resolve(D._z[k]):of(k);D.thumb=k=>D._z[k]?Promise.resolve(D._z[k]):ot(k)}D._z[k]=t;return k};
   if(q.map){const c={};for(const k in q.map){const n=q.map[k];c[k]=q.tiles[n]?reg(n,q.tiles[n]):full(n).key}await T.setCuts(c);T.S().aop.cm=q.cm;for(const k in c)await D.full(c[k]);await wait(900)}if(q.tile){key="zz_"+q.svg;if(!D.by[key]){const d=Object.assign({},full("r4_12"),{key,ar:1});D.by[key]=d}
     const of=D.full,ot=D.thumb;if(!D._z){D._z={};D.full=k=>D._z[k]?Promise.resolve(D._z[k]):of(k);D.thumb=k=>D._z[k]?Promise.resolve(D._z[k]):ot(k)}D._z[key]=q.tile}
   else if(q.p)key=full(q.p).key;
   if(key){if(q.cuts){const c={};q.cuts.forEach(k=>c[k]=key);await T.setCuts(c)}else if(q.tile){s.aop={key,cm:q.cm};await T.setAop(key)}else await T.pick(key);const s2=T.S();if(!s2.aop)info.noaop=1;else{s2.aop.cm=q.cm;await D.full(key);await wait(900)}}
   if(q.g){const a=q.a&&T.areas().find(x=>x===q.a||x.endsWith(q.a));if(a){T.setArea(a);await wait(200)}await T.pick(full(q.g).key);for(let i=0;i<60&&!Object.values(T.live()).some(l=>Array.isArray(l)&&l.length);i++)await wait(50);
     if(q.k){const f=T.fc(),o=f.getObjects().slice(-1)[0];if(o){const c=o.getCenterPoint();o.scale(o.scaleX*q.k);o.setPositionByOrigin(c,"center","center");if(q.dy)o.top+=q.dy*o.getScaledHeight();o.setCoords();f.fire("object:modified",{target:o});f.renderAll()}}}
   T.commit();await wait(80);if(q.v){T.openView&&await T.openView(q.v);await wait(400)}
   const sp=T.spec(),bb=sp.box||[0,0,1,1],A=sp.w/sp.h,W=1120,H=1400,k=1.22*Math.max((bb[2]-bb[0])/W,(bb[3]-bb[1])/A/H),w=k*W,h=k*H*A,v=[(bb[0]+bb[2])/2-w/2,(bb[1]+bb[3])/2-h/2,w,h];
   const c=document.createElement("canvas");T.paintOn(c,sp,W,H,v,{});await wait(200);T.paintOn(c,sp,W,H,v,{});return {u:c.toDataURL("image/png"),info}},j),new Promise((_,x)=>setTimeout(()=>x(new Error("slow")),40000))])}catch(e){r={err:e.message.split("\n")[0]};await open()}
  if(r.u)fs.writeFileSync("/tmp/w/s/"+j.o+".png",Buffer.from(r.u.split(",")[1],"base64"));console.log(j.o,r.err||JSON.stringify(r.info))}
 await b.close()})();
