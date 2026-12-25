/* Card photos for Design Your Own: the Studio itself draws a design of our library on the real product, on a model where there is one.
   Needs a local server on the repository root (python3 -m http.server 8124).
   node tools/dyo/render.js <out folder> [part/parts] [id,id,...]   Without ids: every product that has no finished photo (tools/dyo/build.py lists them). */
const fs=require("fs"),path=require("path"),{chromium}=require("playwright");
const [out,part="0/1",only=""]=process.argv.slice(2),[pi,pn]=part.split("/").map(Number),{R}=require("./recipes.js");
const jobs=JSON.parse(fs.readFileSync(path.join(__dirname,"jobs.json"),"utf8"));
(async()=>{
 const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"]}),p=await b.newPage({viewport:{width:1300,height:860}});
 const open=async()=>{await p.goto("http://localhost:8124/studio.html?p=tee-m1");await p.waitForFunction(()=>window.SV2_TEST&&SV2_TEST.spec(),0,{timeout:60000})};await open();
 const count={};let done=0;
 for(let i=0;i<jobs.length;i++){const j=jobs[i],key=R[j.cat+" > "+j.type]?j.cat+" > "+j.type:j.cat,r=R[key]||{},n=count[key]=(count[key]||0)+1;
  if(only?!only.split(",").includes(j.id):i%pn!==pi)continue;
  const pick=(l,o)=>l&&l.length?l[(n-1+(o||0))%l.length]:"",job={id:j.id,p:j.none?"":j.p||(j.g?"":pick(r.p)),g:j.none?"":j.g||pick(r.g),a:"a" in j?j.a:r.a,c:j.none?"":j.c||pick(r.c),cm:j.cm||r.cm,shot:j.shot||"",bg:["#EDF1F3","#E9EFEA","#F2EAE7","#E8EDF4"][n%4]};
  let res;try{res=await Promise.race([p.evaluate(async q=>{
    const T=SV2_TEST,wait=ms=>new Promise(r=>setTimeout(r,ms)),D=T.DES,full=k=>D.list.find(d=>d.key===k||d.key.startsWith(k+"_"));
    const S=T.blank();S.pid=q.id;S.step=1;T.reset(S);
    for(let i=0;i<150&&!(T.spec()&&T.spec().pid===q.id&&T.fc());i++)await wait(60);if(!T.spec()||T.spec().pid!==q.id)return {err:"no photo"};
    const s=T.S(),first=T.areas()[0];if(q.c)s.col=q.c;
    let did="";
    if(q.p){const d=full(q.p);if(!d)return {err:"no design "+q.p};if(q.cm)s.aop=null;await T.pick(d.key);if(T.S().aop){if(q.cm){T.S().aop.cm=q.cm}await D.full(d.key);await wait(120);did="aop"}else did=(Object.values(T.live()).some(l=>Array.isArray(l)&&l.length))?"patch":""}
    if(!did&&q.g){const d=full(q.g);if(!d)return {err:"no design "+q.g};const A=T.areas(),a=(q.a&&A.find(x=>x===q.a||x.endsWith(q.a)))||first;if(a&&a!==s.area){T.setArea(a);await wait(200)}
      await T.pick(d.key);for(let i=0;i<60&&!Object.values(T.live()).some(l=>Array.isArray(l)&&l.length);i++)await wait(50);did="gfx"}
    T.commit();await wait(60);
    const shots=T.shotsOf(),worn=shots.filter(x=>x.w&&x.w.side!=="back"),sh=q.shot?shots.find(x=>x.id===q.shot):worn[0];let sp=null,v;const W=560,H=700;
    if(sh&&sh.w){sp=await T.wornSpec(sh.w);if(sp){const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
      if(sh.w.r){const R=W*sp.h/(H*sp.w),lo=Math.min(sp.box[1],sh.w.hd==null?1:sh.w.hd),hi=sp.box[3],h=Math.min(1,Math.max(1/R,hi-lo+.08)),w=h*R,cx=(sp.box[0]+sp.box[2])/2;v=[w>=1?.5-w/2:cl(cx-w/2,0,1-w),cl((lo+hi-h)/2,0,1-h),w,h]}
      else{const w=W*sp.h/(H*sp.w);v=[w>=1?.5-w/2:cl((sp.ge.cx||.5)-w/2,0,1-w),0,w,1]}}}
    if(!sp){sp=T.spec();const b=sp.box||[0,0,1,1],A=sp.w/sp.h,k=1.16*Math.max((b[2]-b[0])/W,(b[3]-b[1])/A/H),w=k*W,h=k*H*A;v=[(b[0]+b[2])/2-w/2,(b[1]+b[3])/2-h/2,w,h]}
    const c=document.createElement("canvas");T.paintOn(c,sp,W,H,v,{bg:q.bg});await wait(40);T.paintOn(c,sp,W,H,v,{bg:q.bg});
    return {u:c.toDataURL("image/jpeg",.93),did,worn:!!(sh&&sh.w)}},job),new Promise((_,x)=>setTimeout(()=>x(new Error("slow")),40000))])}catch(e){res={err:e.message.split("\n")[0]};await open()}
  if(res.u)fs.writeFileSync(path.join(out,j.id+".json"),JSON.stringify({d:res.did==="gfx"?job.g:job.p,did:res.did,c:job.c}));if(res.u)fs.writeFileSync(path.join(out,j.id+".jpg"),Buffer.from(res.u.split(",")[1],"base64"));
  if(!res.u||!res.did)console.log(j.id,j.n,JSON.stringify({p:job.p,g:job.g}),res.err||"plain");done++}
 console.log("done",done);await b.close()})();
