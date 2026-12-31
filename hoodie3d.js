/* The pullover hoodie in 3D: tee3d.js of the Studio with the hoodie's own places, ribs, pocket, lining and cords.
   Every line that differs from tee3d.js is marked  // H   */
window.HOODIE3D=(function(){
"use strict";
const CUTS={regular:{cm:186,file:"lib/hoodie-model.js"},oversized:{cm:211,file:"lib/hoodie-oversized-model.js"}}; // H one uv unit in cm: chest 59 cm (men M), oversized chest 67 cm
let cut="regular",CM=CUTS.regular.cm; // H
const Z={front:{x:.1692,box:[.0105,.0105,.3277,.3465],yaw:0},back:{x:.4999,box:[.3413,.0105,.6585,.3475],yaw:Math.PI}, // H
  left:{x:.8129,box:[.672,.3308,.9543,.637],yaw:-1.25},right:{x:.8127,box:[.672,.0105,.9536,.3176],yaw:1.25}, // H the wearer's left and right
  hoodl:{x:.2493,box:[.1733,.3675,.3253,.6243],yaw:-2.6},hoodr:{x:.0866,box:[.0105,.3675,.1626,.6243],yaw:2.6}, // H
  pocket:{x:.4295,box:[.3413,.3675,.5176,.5054],yaw:0}},KEYS=Object.keys(Z), // H
 POCKET_TO_FRONT=[-.2604,-.1557]; // H pocket place + this = the place on the front piece that lies under it
let D0,none,T,R,S,cam,G,mat,U,geo,ready,cv,raf=0,ro,last=0,dirty=true,base=2,H=1,W=1;
const h0={v:0,to:0,mode:"auto",now:-1,f:0}; // H hood: 0 hangs down, 1 raised; mode "auto" raises it whenever the back is seen
const st={yaw:-.35,pitch:.04,zoom:1,ty:-.35,tp:.04,tz:1,spin:false};
const script=s=>new Promise((a,b)=>{const e=document.createElement("script");e.src=s;e.onload=a;e.onerror=()=>b(Error(s));document.head.append(e)});
const img=s=>new Promise((a,b)=>{const i=new Image;i.onload=()=>a(i);i.onerror=()=>b(Error("picture"));i.src=s});
const files=()=>Promise.all([import(new URL("lib/three-tee.min.js",document.baseURI).href),window.HOODIE_MODEL?0:script(CUTS[cut].file)]);
async function build(){
  const c=cv=document.createElement("canvas");c.tabIndex=0;c.setAttribute("role","img");c.width=c.height=64;
  const [t]=await files();T=t;
  R=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;S=new T.Scene();cam=new T.PerspectiveCamera(24,1,.1,20);
  {const e=new T.Scene();e.background=new T.Color(.42,.43,.44);const box=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};box(-5,3,4,5,6,3.4);box(5,1,3,3,6,1.5);box(0,6,0,7,7,1.7);box(4,2,-5,3,6,2.2);box(-4,2,-5,3,6,1.6);const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture;S.environmentIntensity=.56;g.dispose()}
  const key=new T.DirectionalLight(0xffffff,1.35);key.position.set(-2.4,2.2,2.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-.75,right:.75,top:.75,bottom:-.75,near:1,far:7});key.shadow.radius=6;key.shadow.bias=-.0006;key.shadow.normalBias=.006;S.add(key);const rim=new T.DirectionalLight(0xffffff,.5);rim.position.set(3,1.5,-2);S.add(rim);
  const D=window.HOODIE_MODEL,M=D0=D.m,u8=Uint8Array.from(atob(D.z),q=>q.charCodeAt(0)),raw=new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let off=0;
  const planes=(n,dim,by)=>{const N=n*dim,o=new Uint32Array(N);for(let b=0;b<by;b++)for(let i=0;i<N;i++)o[i]|=raw[off+b*N+i]<<(8*b);off+=N*by;const r=new Uint32Array(N),k=by===4?0xffffffff:(1<<8*by)-1;for(let d=0;d<dim;d++){let a=0;for(let i=0;i<n;i++){a=(a+o[d*n+i])&k;r[i*dim+d]=a>>>0}}return r};
  const q=planes(M.v,3,2),uq=planes(M.v,2,2),nq=planes(M.v,3,1),idx=planes(M.i,1,4),mv=raw.subarray(off,off+=M.v),q2=planes(M.up,3,2),n2=planes(M.up,3,1),pos=new Float32Array(M.v*3),nor=new Float32Array(M.v*3),uv=new Float32Array(M.v*2);
  for(let i=0;i<M.v;i++){const x=M.lo[0]+q[i*3]/65535*M.s,y=M.lo[1]+q[i*3+1]/65535*M.s,z=M.lo[2]+q[i*3+2]/65535*M.s,s=k=>(nq[i*3+k]<<24>>24)/127;pos[i*3]=x;pos[i*3+1]=-z;pos[i*3+2]=y;nor[i*3]=s(0);nor[i*3+1]=-s(2);nor[i*3+2]=s(1);uv[i*2]=M.ulo[0]+uq[i*2]/65535*M.us[0];uv[i*2+1]=M.ulo[1]+uq[i*2+1]/65535*M.us[1]}
  const up=[];{let j=0;for(let i=0;i<M.v;i++)if(mv[i]){const c=k=>M.lo[k]+q2[j*3+k]/65535*M.s,s=k=>(n2[j*3+k]<<24>>24)/127;up.push([i,c(0),-c(2),c(1),s(0),-s(2),s(1)]);j++}} // H
  geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3));geo.setAttribute("normal",new T.BufferAttribute(nor,3));geo.setAttribute("uv",new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(idx,1));{const a=pos[1],b=pos[0],c=pos[2];geo.center();hoodSet(up,pos,nor,[pos[0]-b,pos[1]-a,pos[2]-c])} // H
  geo.computeBoundingBox();H=geo.boundingBox.max.y-geo.boundingBox.min.y;W=geo.boundingBox.max.x-geo.boundingBox.min.x;
  const tex=(i,rep)=>{const t=new T.Texture(i);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(rep)t.repeat.set(rep,rep);t.needsUpdate=true;return t},[ni,ai,ai2]=await Promise.all([img(D.n),img(D.ao),img(D.ao2)]);h0.ao=[tex(ai),tex(ai2)];const _=0;
  const blank=new T.DataTexture(new Uint8Array(4),1,1);blank.needsUpdate=true;none=blank;U={};KEYS.forEach((k,i)=>{U["t"+i]={value:blank};U["b"+i]={value:new T.Vector4(...Z[k].box)};U["x"+i]={value:Z[k].x}});U.tr={value:blank};U.rs={value:0};U.pk={value:0};U.cRib={value:new T.Color};U.cCord={value:new T.Color};U.cLin={value:new T.Color};U.cMet={value:new T.Color("#b9bbbe")}; // H
  
  mat=new T.MeshPhysicalMaterial({color:"#fff",roughness:.92,normalMap:tex(ni,14),normalScale:new T.Vector2(.9,-.9),aoMap:h0.ao[0],aoMapIntensity:1,side:T.DoubleSide,sheen:.35,sheenRoughness:.6});
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vPat;").replace("#include <uv_vertex>","#include <uv_vertex>\nvPat=uv;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPat;uniform sampler2D tr;uniform float rs,pk;uniform vec3 cRib,cCord,cLin,cMet;${KEYS.map((k,i)=>`uniform sampler2D t${i};uniform vec4 b${i};uniform float x${i};`).join("")}
vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
vec2 vPocket;void put2(sampler2D t,vec4 b,float cx,vec2 q,inout vec3 col,inout float ink){vec2 p=vec2((q.x-cx)/(b.z-b.x)+.5,(q.y-b.y)/(b.w-b.y));p.y=min(p.y,.998);vec4 c=texture2D(t,p);float a=c.a*step(0.,p.y)*step(0.,p.x)*step(p.x,1.);col=mix(col,lin(clamp(c.rgb/max(c.a,.004),0.,1.)),a);ink=max(ink,a);}
void put(sampler2D t,vec4 b,float cx,inout vec3 col,inout float ink){float w=b.z-b.x;vec2 p=vec2((vPat.x-cx)/w+.5,(vPat.y-b.y)/(b.w-b.y));vec4 c=texture2D(t,p);
 float a=c.a*step(b.x,vPat.x)*step(vPat.x,b.z)*step(0.,p.y)*step(p.y,1.)*step(0.,p.x)*step(p.x,1.);col=mix(col,lin(clamp(c.rgb/max(c.a,.004),0.,1.)),a);ink=max(ink,a);}`)
    .replace("#include <map_fragment>",`float ink=0.;vec2 q=vPat; // H from here to the end of this block
 bool rib=(q.x>.336&&q.x<.61&&q.y>.63&&q.y<.72)||(q.x>.336&&q.x<.50&&q.y>.7205),cord=q.x>.60&&q.x<.68&&q.y>.7205,met=q.x>.685&&q.y>.7205,lining=q.x<.336&&q.y>.63,band=q.x>.336&&q.x<.50&&q.y>.7205,edge=q.x>.336&&q.x<.56&&q.y>.5095&&q.y<.625;rib=rib&&!band;
 if(cord)diffuseColor.rgb=cCord;else if(met)diffuseColor.rgb=cMet;else if(lining)diffuseColor.rgb=cLin;else if(rib)diffuseColor.rgb=rs>0.?lin(texture2D(tr,q*rs).rgb):cRib;
 else if(gl_FrontFacing){if(rs>0.&&(band||edge)){diffuseColor.rgb=lin(texture2D(tr,q*rs).rgb);ink=1.;}
 ${KEYS.map((k,i)=>`put(t${i},b${i},x${i},diffuseColor.rgb,ink);`).join("")}
 if(pk>0.&&q.x>.336&&q.x<.525&&q.y>.3675&&q.y<.5095){vPocket=q+vec2(${POCKET_TO_FRONT});put2(t0,b0,x0,vPocket,diffuseColor.rgb,ink);}}
 else if(q.y>.3675&&q.y<.625&&q.x<.336)diffuseColor.rgb=cLin*.8;else diffuseColor.rgb=(rs>0.?lin(texture2D(tr,q*rs).rgb)*.7:diffuseColor.rgb*.8);`)
    .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 if(rib){float f=vPat.x*2300.,w=fwidth(f),s=cos(f)*(1.-smoothstep(1.2,3.,w));vec3 tx=normalize(dFdx(-vViewPosition)*dFdx(vPat.x)+dFdy(-vViewPosition)*dFdy(vPat.x));normal=normalize(normal-tx*s*.55);}`) // H knitted ribs of the hem and cuffs
    .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.72,ink);")};
  const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;G=new T.Group();G.add(m);S.add(G);hands();
  /* the drawing program is prepared here, not at the first look */cam.position.z=3;try{await R.compileAsync(S,cam)}catch(e){}R.setSize(64,64,false);R.render(S,cam)}
/* H the raised hood: every moved point travels on an arc round the neck, not in a straight line through the body */
function hoodSet(up,pos,nor,d){const cy=1.40+d[1],cz=-.06+d[2];let top=-9;h0.P=up.map(u=>{const i=u[0]*3,x0=pos[i],y0=pos[i+1]-cy,z0=pos[i+2]-cz,x1=u[1]+d[0],y1=u[2]+d[1]-cy,z1=u[3]+d[2]-cz;top=Math.max(top,y1+cy);const an=(y,z)=>{let a=Math.atan2(y,z);return a<-.9?a+2*Math.PI:a};
  return{i,x0,x1,r0:Math.hypot(y0,z0),r1:Math.hypot(y1,z1),a0:an(y0,z0),a1:an(y1,z1),y0:pos[i+1],z0:pos[i+2],y1:y1+cy,z1:z1+cz,n:[nor[i],nor[i+1],nor[i+2],u[4],u[5],u[6]]}});h0.cy=cy;h0.cz=cz;h0.top=top;h0.now=0}
function hood(v){if(v===h0.now)return;h0.now=v;const p=geo.attributes.position,n=geo.attributes.normal,a=p.array,b=n.array,w=1-v;for(const m of h0.P){const i=m.i;a[i]=m.x0*w+m.x1*v;if(v===0||v===1||Math.abs(m.a1-m.a0)>4){a[i+1]=m.y0*w+m.y1*v;a[i+2]=m.z0*w+m.z1*v}else{const r=m.r0*w+m.r1*v,q=m.a0*w+m.a1*v;a[i+1]=h0.cy+r*Math.sin(q);a[i+2]=h0.cz+r*Math.cos(q)}
  const x=m.n[0]*w+m.n[3]*v,y=m.n[1]*w+m.n[4]*v,z=m.n[2]*w+m.n[5]*v,l=Math.hypot(x,y,z)||1;b[i]=x/l;b[i+1]=y/l;b[i+2]=z/l}
  p.needsUpdate=n.needsUpdate=true;geo.boundingSphere=null;mat.aoMap=h0.ao[v>.5?1:0];fit()}
function hoodAim(){if(h0.mode!=="auto"){h0.to=h0.mode==="up"?1:0;return}const a=Math.abs(st.ty-Math.round(st.ty/(2*Math.PI))*2*Math.PI);if(a>1.85)h0.to=1;else if(a<1.5)h0.to=0}
const prep=()=>ready||(ready=build().catch(e=>{ready=null;throw e}));
/* a computer with no fast graphics: lighter picture, no waiting */
let lev=0,tries=0;const PR=()=>[Math.min(devicePixelRatio||1,2),1,.8][lev];
function draw(){const t=performance.now();R.render(S,cam);if(tries>3||lev>1)return;const g=R.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));const ms=performance.now()-t;tries++;if(tries>1&&ms>60){lev=ms>200?2:lev+1;tries=1;S.traverse(o=>{if(o.isDirectionalLight&&o.castShadow){if(lev>1)o.castShadow=false;else{o.shadow.mapSize.set(512,512);if(o.shadow.map){o.shadow.map.dispose();o.shadow.map=null}}}});if(lev>1){mat.sheen=0;mat.needsUpdate=true}fit()}}
function fit(){const e=cv.parentNode,w=e.clientWidth,h=e.clientHeight;if(!w||!h)return;R.setPixelRatio(PR());R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const t=Math.tan(cam.fov*Math.PI/360);h0.lift=Math.max(0,h0.top-H/2)/2*h0.now;base=Math.max((H+2*h0.lift)*1.08/2/t,W*1.1/2/t/cam.aspect)+.12; // H
  dirty=true}
const near=(a,b)=>b+Math.round((a-b)/(2*Math.PI))*2*Math.PI,zoom=f=>{st.tz=Math.min(3.2,Math.max(.8,st.tz*f))};
function hands(){const pts=new Map();let d=null,pin=0,vel=0;
  cv.onpointerdown=e=>{if(e.button)return;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);st.spin=false;st.ty=st.yaw;st.tp=st.pitch;vel=0;if(pts.size===2){const [a,b]=[...pts.values()];pin=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);d=null}else d=[e.clientX,e.clientY]};
  cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);if(pts.size===2){const [a,b]=[...pts.values()],n=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pin)zoom(n/pin);pin=n;return}if(!d)return;vel=(e.clientX-d[0])*.0085/Math.sqrt(st.zoom);st.ty+=vel;st.tp=Math.max(-.6,Math.min(.6,st.tp+(e.clientY-d[1])*.005));d=[e.clientX,e.clientY]};
  cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);pin=0;if(d&&!matchMedia("(prefers-reduced-motion:reduce)").matches)st.ty+=vel*6;d=null};
  cv.addEventListener("wheel",e=>{e.preventDefault();zoom(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.003))},{passive:false});
  cv.onkeydown=e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(!k)return;e.preventDefault();st.spin=false;st.ty+=k[0];st.tp=Math.max(-.6,Math.min(.6,st.tp+k[1]))}}
function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(lev?.4:.05,(now-last)/1000);last=now;if(st.spin)st.ty+=dt*.75;const k=1-Math.exp(-dt*11),mv=(a,b)=>Math.abs(b-a)<1e-4?b:a+(b-a)*k,y=mv(st.yaw,st.ty),p=mv(st.pitch,st.tp),z=mv(st.zoom,st.tz);if(y!==st.yaw||p!==st.pitch||z!==st.zoom){st.yaw=y;st.pitch=p;st.zoom=z;dirty=true}hoodAim();if(h0.v!==h0.to){const s=matchMedia("(prefers-reduced-motion:reduce)").matches?1:dt/.6;h0.v=h0.v<h0.to?Math.min(h0.to,h0.v+s):Math.max(h0.to,h0.v-s);const e=h0.v;hood(e*e*(3-2*e))} // H
  if(!dirty)return;dirty=false;G.rotation.set(p,y,0,"XYZ");const d=base/z;cam.position.set(0,(z>1?(1-1/z)*.07:0)+h0.lift/z,d); // H
  cam.lookAt(0,cam.position.y,0);draw()}
async function start(box,o){stop();tries=0;await prep();box.append(cv);cv.setAttribute("aria-label",o.label||"");
  const drop=u=>{if(u.value.isCanvasTexture)u.value.dispose()};KEYS.forEach((k,i)=>{drop(U["t"+i]);if(!o.art[k]){U["t"+i].value=none;return}const t=new T.CanvasTexture(o.art[k]);t.flipY=false;t.premultiplyAlpha=true;t.anisotropy=R.capabilities.getMaxAnisotropy();t.needsUpdate=true;U["t"+i].value=t});
  drop(U.tr);U.rs.value=0;if(o.rest){const t=new T.CanvasTexture(o.rest);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;U.tr.value=t;U.rs.value=CM/o.restCm}mat.color.set(o.col);U.cRib.value.set(o.rib||o.col);U.cCord.value.set(o.cord||o.col);U.cLin.value.set(o.lining||o.col);U.cMet.value.set(o.metal||"#b9bbbe");U.pk.value=o.pocketGoesOn?1:0;geo.setDrawRange(0,o.cords===false?D0.cord:Infinity); // H
  mat.sheen=lev>1?0:.35+o.sheen;mat.roughness=.92-o.sheen*.45;const v=Z[o.view]||Z.front;Object.assign(st,{ty:v.yaw-(o.view==="front"||o.view==="back"?.22:0),pitch:.04,tp:.04,zoom:1,tz:1,spin:false});ro=new ResizeObserver(fit);ro.observe(box);h0.mode=o.hood||"auto";hoodAim();h0.v=h0.to;hood(h0.v);fit();st.yaw=st.ty; // H
  last=performance.now();dirty=true;frame(last);cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
function stop(){cancelAnimationFrame(raf);raf=0;if(ro)ro.disconnect();ro=null}
function act(k){if(!R)return;if(k==="spin"){st.spin=!st.spin;if(!st.spin)st.ty=st.yaw}else if(k==="in")zoom(1.25);else if(k==="out")zoom(.8);else if(k==="hood")h0.mode=h0.to?"down":"up";else if(Z[k]){h0.mode="auto";st.spin=false;st.ty=near(st.yaw,Z[k].yaw);st.tp=.04}}
/* choose the cut before prep() or start(): "regular" or "oversized" */const use=k=>{if(k===cut||!CUTS[k])return;stop();cut=k;CM=CUTS[k].cm;window.HOODIE_MODEL=null;ready=null;if(R)R.dispose();if(cv)cv.remove()}; // H
return {get CM(){return CM},Z,use,files,prep,start,stop,act,hoodUp:()=>h0.to===1,spinning:()=>st.spin,test:st}})();
