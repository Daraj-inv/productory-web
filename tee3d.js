/* The T-shirt in 3D for the Design Studio (trial). Its files come while the client designs (prep), and the scene is made once and kept.
   Model (made lighter with meshoptimizer): t-shirt-configurator example by Poimandres, MIT licence, (c) 2024 Poimandres. three.js r170, MIT licence. */
window.TEE3D=(function(){
"use strict";
const CM=108,Z={front:{x:.256,box:[0,.015,.5,.722],yaw:0},back:{x:.7475,box:[.5,.015,1,.722],yaw:Math.PI},left:{x:.571,box:[.386,.722,.76,.94],yaw:-Math.PI/2},right:{x:.199,box:[.01,.722,.386,.94],yaw:Math.PI/2}},KEYS=Object.keys(Z);
let T,R,S,cam,G,mat,U,geo,ready,cv,raf=0,ro,last=0,dirty=true,base=2,H=1,W=1;
const st={yaw:-.35,pitch:.04,zoom:1,ty:-.35,tp:.04,tz:1,spin:false};
const script=s=>new Promise((a,b)=>{const e=document.createElement("script");e.src=s;e.onload=a;e.onerror=()=>b(Error(s));document.head.append(e)});
const img=s=>new Promise((a,b)=>{const i=new Image;i.onload=()=>a(i);i.onerror=()=>b(Error("picture"));i.src=s});
const files=()=>Promise.all([import(new URL("lib/three-tee.min.js",document.baseURI).href),window.TEE_MODEL?0:script("lib/tee-model.js")]);
async function build(){
  const c=cv=document.createElement("canvas");c.tabIndex=0;c.setAttribute("role","img");c.width=c.height=64;
  const [t]=await files();T=t;
  R=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;S=new T.Scene();cam=new T.PerspectiveCamera(24,1,.1,20);
  {const e=new T.Scene();e.background=new T.Color(.42,.43,.44);const box=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};box(-5,3,4,5,6,3.4);box(5,1,3,3,6,1.5);box(0,6,0,7,7,1.7);box(4,2,-5,3,6,2.2);box(-4,2,-5,3,6,1.6);const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture;S.environmentIntensity=.56;g.dispose()}
  const key=new T.DirectionalLight(0xffffff,1.35);key.position.set(-2.4,2.2,2.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-.75,right:.75,top:.75,bottom:-.75,near:1,far:7});key.shadow.radius=6;key.shadow.bias=-.0006;key.shadow.normalBias=.006;S.add(key);const rim=new T.DirectionalLight(0xffffff,.5);rim.position.set(3,1.5,-2);S.add(rim);
  const D=window.TEE_MODEL,M=D.m,u8=Uint8Array.from(atob(D.z),q=>q.charCodeAt(0)),raw=new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let off=0;
  const planes=(n,dim,by)=>{const N=n*dim,o=new Uint32Array(N);for(let b=0;b<by;b++)for(let i=0;i<N;i++)o[i]|=raw[off+b*N+i]<<(8*b);off+=N*by;const r=new Uint32Array(N),k=by===4?0xffffffff:(1<<8*by)-1;for(let d=0;d<dim;d++){let a=0;for(let i=0;i<n;i++){a=(a+o[d*n+i])&k;r[i*dim+d]=a>>>0}}return r};
  const q=planes(M.v,3,2),uq=planes(M.v,2,2),nq=planes(M.v,3,1),idx=planes(M.i,1,4),pos=new Float32Array(M.v*3),nor=new Float32Array(M.v*3),uv=new Float32Array(M.v*2);
  for(let i=0;i<M.v;i++){const x=M.lo[0]+q[i*3]/65535*M.s,y=M.lo[1]+q[i*3+1]/65535*M.s,z=M.lo[2]+q[i*3+2]/65535*M.s,s=k=>(nq[i*3+k]<<24>>24)/127;pos[i*3]=x;pos[i*3+1]=-z;pos[i*3+2]=y;nor[i*3]=s(0);nor[i*3+1]=-s(2);nor[i*3+2]=s(1);uv[i*2]=M.ulo[0]+uq[i*2]/65535*M.us[0];uv[i*2+1]=M.ulo[1]+uq[i*2+1]/65535*M.us[1]}
  geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3));geo.setAttribute("normal",new T.BufferAttribute(nor,3));geo.setAttribute("uv",new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(idx,1));geo.center();geo.computeBoundingBox();H=geo.boundingBox.max.y-geo.boundingBox.min.y;W=geo.boundingBox.max.x-geo.boundingBox.min.x;
  const tex=(i,rep)=>{const t=new T.Texture(i);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(rep)t.repeat.set(rep,rep);t.needsUpdate=true;return t},[ni,ai]=await Promise.all([img(D.n),img(D.ao)]);
  const blank=new T.DataTexture(new Uint8Array(4),1,1);blank.needsUpdate=true;U={};KEYS.forEach((k,i)=>{U["t"+i]={value:blank};U["b"+i]={value:new T.Vector4(...Z[k].box)};U["x"+i]={value:Z[k].x}});U.tr={value:blank};U.rs={value:0};U.tk={value:blank};U.rk={value:0};
  mat=new T.MeshPhysicalMaterial({color:"#fff",roughness:.92,normalMap:tex(ni,8),normalScale:new T.Vector2(.9,-.9),aoMap:tex(ai),aoMapIntensity:1,side:T.DoubleSide,sheen:.35,sheenRoughness:.6});
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vPat;varying float vPz;").replace("#include <uv_vertex>","#include <uv_vertex>\nvPat=uv;vPz=position.z;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPat;varying float vPz;uniform sampler2D tr,tk;uniform float rs,rk;${KEYS.map((k,i)=>`uniform sampler2D t${i};uniform vec4 b${i};uniform float x${i};`).join("")}
vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
void put(sampler2D t,vec4 b,float cx,float dir,inout vec3 col,inout float ink){float w=b.z-b.x;vec2 p=vec2(dir*(vPat.x-cx)/w+.5,(vPat.y-b.y)/(b.w-b.y));vec4 c=texture2D(t,p);
 float a=c.a*step(b.x,vPat.x)*step(vPat.x,b.z)*step(0.,p.y)*step(p.y,1.)*step(0.,p.x)*step(p.x,1.);col=mix(col,lin(clamp(c.rgb/max(c.a,.004),0.,1.)),a);ink=max(ink,a);}`)
    .replace("#include <map_fragment>",`float ink=0.;if(gl_FrontFacing){${KEYS.map((k,i)=>`put(t${i},b${i},x${i},${k==="right"?"-1.":"1."},diffuseColor.rgb,ink);`).join("")}if(vPat.y>.94){bool bk=vPz<-.034;/* the neckband takes the pattern of the side it is on, from shoulder seam to shoulder seam */if((bk?rk:rs)>0.){diffuseColor.rgb=lin((bk?texture2D(tk,vPat*rk):texture2D(tr,vPat*rs)).rgb);ink=1.;}}}else{diffuseColor.rgb*=.8;}`)
    .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.72,ink);")};
  const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;G=new T.Group();G.add(m);S.add(G);hands();
  /* the drawing program is prepared here, not at the first look */cam.position.z=3;try{await R.compileAsync(S,cam)}catch(e){}R.setSize(64,64,false);R.render(S,cam)}
const prep=()=>ready||(ready=build().catch(e=>{ready=null;throw e}));
/* a computer with no fast graphics: lighter picture, no waiting */
let lev=0,tries=0;const PR=()=>[Math.min(devicePixelRatio||1,2),1,.8][lev];
function draw(){const t=performance.now();R.render(S,cam);if(tries>3||lev>1)return;const g=R.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));const ms=performance.now()-t;tries++;if(tries>1&&ms>60){lev=ms>200?2:lev+1;tries=1;S.traverse(o=>{if(o.isDirectionalLight&&o.castShadow){if(lev>1)o.castShadow=false;else{o.shadow.mapSize.set(512,512);if(o.shadow.map){o.shadow.map.dispose();o.shadow.map=null}}}});if(lev>1){mat.sheen=0;mat.needsUpdate=true}fit()}}
function fit(){const e=cv.parentNode,w=e.clientWidth,h=e.clientHeight;if(!w||!h)return;R.setPixelRatio(PR());R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const t=Math.tan(cam.fov*Math.PI/360);base=Math.max(H*1.08/2/t,W*1.1/2/t/cam.aspect)+.12;dirty=true}
const near=(a,b)=>b+Math.round((a-b)/(2*Math.PI))*2*Math.PI,zoom=f=>{st.tz=Math.min(3.2,Math.max(.8,st.tz*f))};
function hands(){const pts=new Map();let d=null,pin=0,vel=0;
  cv.onpointerdown=e=>{if(e.button)return;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);st.spin=false;st.ty=st.yaw;st.tp=st.pitch;vel=0;if(pts.size===2){const [a,b]=[...pts.values()];pin=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);d=null}else d=[e.clientX,e.clientY]};
  cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);if(pts.size===2){const [a,b]=[...pts.values()],n=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pin)zoom(n/pin);pin=n;return}if(!d)return;vel=(e.clientX-d[0])*.0085/Math.sqrt(st.zoom);st.ty+=vel;st.tp=Math.max(-.6,Math.min(.6,st.tp+(e.clientY-d[1])*.005));d=[e.clientX,e.clientY]};
  cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);pin=0;if(d&&!matchMedia("(prefers-reduced-motion:reduce)").matches)st.ty+=vel*6;d=null};
  cv.addEventListener("wheel",e=>{e.preventDefault();zoom(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.003))},{passive:false});
  cv.onkeydown=e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(!k)return;e.preventDefault();st.spin=false;st.ty+=k[0];st.tp=Math.max(-.6,Math.min(.6,st.tp+k[1]))}}
function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(lev?.4:.05,(now-last)/1000);last=now;if(st.spin)st.ty+=dt*.75;const k=1-Math.exp(-dt*11),mv=(a,b)=>Math.abs(b-a)<1e-4?b:a+(b-a)*k,y=mv(st.yaw,st.ty),p=mv(st.pitch,st.tp),z=mv(st.zoom,st.tz);if(y!==st.yaw||p!==st.pitch||z!==st.zoom){st.yaw=y;st.pitch=p;st.zoom=z;dirty=true}if(!dirty)return;dirty=false;G.rotation.set(p,y,0,"XYZ");const d=base/z;cam.position.set(0,z>1?(1-1/z)*.07:0,d);cam.lookAt(0,cam.position.y,0);draw()}
async function start(box,o){stop();tries=0;await prep();box.append(cv);cv.setAttribute("aria-label",o.label||"");
  const drop=u=>{if(u.value.isCanvasTexture)u.value.dispose()};KEYS.forEach((k,i)=>{drop(U["t"+i]);const t=new T.CanvasTexture(o.art[k]);t.flipY=false;t.premultiplyAlpha=true;t.anisotropy=R.capabilities.getMaxAnisotropy();t.needsUpdate=true;U["t"+i].value=t});
  [["tr","rs",o.rest],["tk","rk",o.restB]].forEach(([a,b,c])=>{drop(U[a]);U[b].value=0;if(c){const t=new T.CanvasTexture(c);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;U[a].value=t;U[b].value=CM/o.restCm}});mat.color.set(o.col);mat.sheen=lev>1?0:.35+o.sheen;mat.roughness=.92-o.sheen*.45;const v=Z[o.view]||Z.front;Object.assign(st,{ty:v.yaw-(o.view==="front"||o.view==="back"?.22:0),pitch:.04,tp:.04,zoom:1,tz:1,spin:false});ro=new ResizeObserver(fit);ro.observe(box);fit();st.yaw=st.ty;last=performance.now();dirty=true;frame(last);cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
function stop(){cancelAnimationFrame(raf);raf=0;if(ro)ro.disconnect();ro=null}
function act(k){if(!R)return;if(k==="spin"){st.spin=!st.spin;if(!st.spin)st.ty=st.yaw}else if(k==="in")zoom(1.25);else if(k==="out")zoom(.8);else if(Z[k]){st.spin=false;st.ty=near(st.yaw,Z[k].yaw);st.tp=.04}}
return {CM,Z,files,prep,start,stop,act,spinning:()=>st.spin,test:st}})();
