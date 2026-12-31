/* Productory mockup renderer: puts a colour, an all-over pattern and the client's artwork on a photo of a garment.
   The print follows the folds, takes the light of the photo, turns with each sleeve and keeps its real size in cm.
   WebGL; without WebGL the Studio falls back to flat colour on the photo. */
var SVK=(function(){
"use strict";
const VS="attribute vec2 p;varying vec2 o;void main(){o=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS=`precision highp float;varying vec2 o;
uniform sampler2D uP,uM,uL,uS,uD,uT,uF,uQ;
uniform vec4 uV;uniform vec2 uPx,uO,uR,uTc,uDsp;uniform vec3 uC,uC1,uC2,uC3,uC4,uC5;uniform float uW,uMode,uK,uFlat,uAs,uFs,uFa,uHas,uOnly,uPt,uPs,uSn;uniform vec4 uA;uniform vec3 uB;
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 tile(vec2 p,float a){vec2 q=vec2(p.x*cos(a)+p.y*sin(a),-p.x*sin(a)+p.y*cos(a));return texture2D(uT,q/uTc).rgb;}
void main(){
 vec2 s=vec2(o.x,1.-o.y),uv=uV.xy+s*uV.zw;
 if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){gl_FragColor=vec4(0.);return;}
 vec4 ph=texture2D(uP,uv);float m=uFlat>.5?ph.a:texture2D(uM,uv).r;
 vec4 L=texture2D(uL,uv);vec2 dsp=(L.rg*255.-128.)/127.*uDsp;
 float l=lu(ph.rgb),a1=0.;vec2 e=uPx*2.;
 a1+=lu(texture2D(uP,uv+vec2(e.x,0.)).rgb)+lu(texture2D(uP,uv-vec2(e.x,0.)).rgb)+lu(texture2D(uP,uv+vec2(0.,e.y)).rgb)+lu(texture2D(uP,uv-vec2(0.,e.y)).rgb);
 float sm=mix((a1+l)*.2,l,step(m,.9)),r=clamp(sm/uW,0.,1.03);
 float f=clamp(1.+(l-sm)*2.2,.82,1.18);
 float sh=clamp(1.-(1.-r)*1.75,.12,1.02);
 vec3 w=texture2D(uS,uv).rgb,q3=texture2D(uQ,uv).rgb,C=uC;float sl=max(w.r,w.g);
 if(uPt>.5)C=mix(mix(mix(mix(mix(uC,uC1,sl),uC4,q3.b),uC2,q3.r),uC3,q3.g),uC5,w.b);
 float dk=1.-lu(C);
 /* which panels carry this pattern: uA = left sleeve, right sleeve, left half, right half of the body; uB = hood, pocket, cuffs and band */
 float hf=smoothstep(uO.x-uPx.x*.8,uO.x+uPx.x*.8,uv.x);
 float on=mix(mix(mix(mix(mix(uA.z,uA.w,hf),mix(uA.x,uA.y,step(w.r,w.g)),sl),uB.z,q3.b),uB.x,q3.r),uB.y,q3.g)*(1.-w.b*uPt);
 if(uPs>.5&&uPs<1.5){gl_FragColor=vec4(on);return;}
 vec3 c=ph.rgb;
 if(uMode>.5){
  float k=mix(1.15,2.1,dk);vec3 col=C*clamp(1.-(1.-r)*k,.1,1.03)*f+smoothstep(.92,1.02,r)*.05*dk;col=mix(col,ph.rgb,smoothstep(.975,.99,1.-dk));
  if(uMode>1.5){
   vec2 p=(uv+dsp-uO)*vec2(1.,uAs)/uK;   vec3 t=tile(p,0.),tl=tile(p+vec2(13.,5.),uR.x),tr=tile(p-vec2(13.,-5.),uR.y);
   t=mix(mix(t,tl,w.r),tr,w.g);
   float sd=max(w.r*(1.-w.r),w.g*(1.-w.g))*4.;
   t=(t*.95+.03)*sh*f*(1.-sd*.22);col=uPs>1.5?t:mix(col,t,on);}
  c=col;}
 if(uFa>0.){vec2 q=texture2D(uF,uv*vec2(1.,uAs)*uFs).rg;c*=1.-q.r*uFa;c+=q.g*uFa*.6*(1.-c);}
 if(uSn>0.){float hl=smoothstep(.8,1.01,r);c*=1.-(1.-hl)*uSn*.34;c+=hl*hl*uSn*.3*(1.-c);}
 if(uHas>.5){vec2 q=s+dsp*.8/uV.zw;vec4 d=texture2D(uD,q);float br=smoothstep(.45,.75,uW);c=c*(1.-d.a)+d.rgb*mix(1.,clamp(sh,.4,1.02),mix(.35,.6,br))*mix(1.,f,mix(.55,1.,br));}
 c=clamp(c,0.,1.);
 if(uFlat>.5||uOnly>.5)gl_FragColor=vec4(c*m,m);else gl_FragColor=vec4(mix(ph.rgb,c,m),1.);
 if(uPs>1.5)gl_FragColor*=on;
}`;
let gl=null,cv=null,U={},bad=false,TX={};
function init(){if(gl||bad)return !!gl;try{cv=document.createElement("canvas");gl=cv.getContext("webgl",{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!gl)throw 0;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const at=gl.getAttribLocation(p,"p");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  "uP uM uL uS uD uT uF uQ uV uPx uO uR uTc uDsp uC uW uMode uK uFlat uAs uFs uFa uHas uOnly uPt uPs uSn uA uB uC1 uC2 uC3 uC4 uC5".split(" ").forEach(n=>U[n]=gl.getUniformLocation(p,n));
  "uP uM uL uS uD uT uF uQ".split(" ").forEach((n,i)=>gl.uniform1i(U[n],i));
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();gl=null;U={};TX={};stats.clear()});
 }catch(e){bad=true;gl=null;if(window.console)console.warn("mockup: no WebGL",e&&e.message)}return !!gl}
function tex(unit,src,o){o=o||{};let t=o.key&&TX[o.key];gl.activeTexture(gl.TEXTURE0+unit);
  if(t){gl.bindTexture(gl.TEXTURE_2D,t);if(!o.live)return}
  else{t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(o.key){TX[o.key]=t;keep(o.key)}
   const w=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   if(o.mip){const x=gl.getExtension("EXT_texture_filter_anisotropic");if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)}}
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.pre);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(o.mip)gl.generateMipmap(gl.TEXTURE_2D)}
const order=[];function keep(k){order.push(k);if(order.length>34){const x=order.shift();if(x==="live:d"||x==="one"){order.push(x);return}gl.deleteTexture(TX[x]);delete TX[x]}}
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const path=(g,P,w,h)=>{for(let i=0;i<P.length;i+=2)g[i?"lineTo":"moveTo"](P[i]*w,P[i+1]*h);g.closePath()};
/* light and folds of one photo: brightness of the white fabric and a small shift map */
const stats=new Map();
function analyse(v){if(stats.has(v.key))return stats.get(v.key);const W=160,H=Math.round(W*v.h/v.w),c=mk(W,H),g=c.getContext("2d",{willReadFrequently:true});g.imageSmoothingQuality="high";
  const rd=im=>{const big=mk(W*3,H*3),bg=big.getContext("2d");bg.imageSmoothingQuality="high";bg.drawImage(im,0,0,W*3,H*3);g.clearRect(0,0,W,H);g.drawImage(big,0,0,W,H);return g.getImageData(0,0,W,H).data};
  const p=rd(v.img).slice(),n=W*H,M=new Float32Array(n),Y=new Float32Array(n);const q=v.mask?rd(v.mask):null;const vals=[];
  for(let i=0;i<n;i++){M[i]=(q?q[i*4]:p[i*4+3])/255;Y[i]=(p[i*4]*.299+p[i*4+1]*.587+p[i*4+2]*.114)/255;if(M[i]>.95)vals.push(Y[i])}
  vals.sort((a,b)=>a-b);const white=vals.length?Math.max(.12,vals[Math.floor(vals.length*.93)]):1,mean=vals.length?vals[Math.floor(vals.length*.6)]:1;
  let A=new Float32Array(n),B=new Float32Array(n);for(let i=0;i<n;i++)A[i]=M[i]>.9?Y[i]:mean;
  for(let k=0;k<3;k++){const r=2;for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let d=-r;d<=r;d++)s+=A[y*W+Math.min(W-1,Math.max(0,x+d))];B[y*W+x]=s/5}for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let d=-r;d<=r;d++)s+=B[Math.min(H-1,Math.max(0,y+d))*W+x];A[y*W+x]=s/5}}
  const gx=new Float32Array(n),gy=new Float32Array(n),mg=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;gx[i]=(A[i+1]-A[i-1])/white;gy[i]=(A[i+W]-A[i-W])/white;if(M[i]>.95)mg.push(Math.hypot(gx[i],gy[i]))}
  mg.sort((a,b)=>a-b);const k=Math.max(.02,mg[Math.floor(mg.length*.985)]||1);const d=g.createImageData(W,H);
  for(let i=0;i<n;i++){d.data[i*4]=128+127*Math.max(-1,Math.min(1,gx[i]/k));d.data[i*4+1]=128+127*Math.max(-1,Math.min(1,gy[i]/k));d.data[i*4+2]=A[i]*255;d.data[i*4+3]=255}
  g.putImageData(d,0,0);
  const G=v.ge||{},Q=G.Q,map=l=>{const s=mk(1024,Math.round(1024*v.h/v.w)),sg=s.getContext("2d");sg.fillStyle="#000";sg.fillRect(0,0,s.width,s.height);sg.globalCompositeOperation="lighter";
   l.forEach(([Ps,co])=>{if(!Ps)return;sg.fillStyle=co;sg.beginPath();Ps.forEach(P=>path(sg,P,s.width,s.height));sg.fill()});return s};
  /* pan: left sleeve, right sleeve, drawstrings; prt: hood, front pocket, cuffs and bottom band (hoodies only) */
  const o={white,disp:c,pan:map([[G.L&&[G.L],"#f00"],[G.R&&[G.R],"#0f0"],[Q&&Q.s,"#00f"]]),prt:Q?map([[Q.h,"#f00"],[Q.p,"#0f0"],[Q.r,"#00f"]]):null};stats.set(v.key,o);if(stats.size>14)stats.delete(stats.keys().next().value);return o}
const pot=im=>{const k=im.__pot;if(k)return k;const c=mk(1024,1024),g=c.getContext("2d");g.imageSmoothingQuality="high";g.fillStyle="#fff";g.fillRect(0,0,1024,1024);g.drawImage(im,0,0,1024,1024);im.__pot=c;return c};
let blank=null;
const hex=h=>{const m=String(h).match(/[0-9a-f]{2}/gi)||["ff","ff","ff"];return m.slice(0,3).map(x=>parseInt(x,16)/255)};
/* v: {key,img,mask,w,h,flat,ge}; o: {w,h,view:[x,y,w,h] fractions,col,parts:{s,h,p,r,d} colours of sleeves, hood, pocket, bands, strings,aop:{cm,list:[{key,img,ar,on:{L,R,a,b,h,p,r}}]},layer,fab:{key,img,a,sc}} -> canvas (valid until the next call) */
/* o.only: just the garment, see-through around it (second piece of a set) */
function draw(v,o){if(!init())return flat(v,o);if(!blank)blank=mk(1,1);const st=analyse(v),ge=v.ge||{};
  if(cv.width!==o.w||cv.height!==o.h){cv.width=o.w;cv.height=o.h}gl.viewport(0,0,o.w,o.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  tex(0,v.img,{key:"p:"+v.key,mip:false});tex(1,v.mask||blank,{key:v.mask?"m:"+v.key:"one"});tex(2,st.disp,{key:"l:"+v.key});tex(3,st.pan,{key:"s:"+v.key});
  tex(4,o.layer||blank,{key:"live:d",live:true,pre:true});if(!o.aop)tex(5,blank,{key:"one"});
  if(o.fab)tex(6,o.fab.img,{key:"f:"+o.fab.key,rep:true,mip:true});else tex(6,blank,{key:"one"});tex(7,st.prt||blank,{key:st.prt?"q:"+v.key:"one"});
  const V=o.view||[0,0,1,1],c=hex(o.col||"#FFFFFF"),rd=Math.PI/180,k=ge.k||1/70;
  gl.uniform4f(U.uV,V[0],V[1],V[2],V[3]);gl.uniform2f(U.uPx,1/v.w,1/v.h);gl.uniform2f(U.uO,ge.cx==null?.5:ge.cx,ge.s==null?.1:ge.s);gl.uniform2f(U.uR,(ge.la||0)*rd,(ge.ra||0)*rd);
  gl.uniform3f(U.uC,c[0],c[1],c[2]);const pt=o.parts;gl.uniform1f(U.uPt,pt?1:0);if(pt)["s","h","p","r","d"].forEach((K,i)=>{const q=pt[K]?hex(pt[K]):c;gl.uniform3f(U["uC"+(i+1)],q[0],q[1],q[2])});gl.uniform1f(U.uW,st.white);gl.uniform1f(U.uMode,o.aop?2:pt||(o.col&&o.col.toUpperCase()!=="#FFFFFF")?1:0);gl.uniform1f(U.uK,k);gl.uniform1f(U.uFlat,v.flat?1:0);gl.uniform1f(U.uAs,v.h/v.w);
  gl.uniform2f(U.uDsp,v.bend==null?.0052:v.bend,(v.bend==null?.0052:v.bend)*v.w/v.h);
  gl.uniform1f(U.uFs,o.fab?1/(k*o.fab.sc):1);gl.uniform1f(U.uFa,o.fab?o.fab.a:0);gl.uniform1f(U.uSn,o.fab&&o.fab.sn||0);gl.uniform1f(U.uHas,o.layer?1:0);gl.uniform1f(U.uOnly,o.only?1:0);
  /* one pattern: one pass. Every further pattern first clears its own panels, then fills them */
  const run=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);gl.uniform1f(U.uPs,0);
  if(!o.aop)run();else{o.aop.list.forEach((q,i)=>{const n=q.on;tex(5,pot(q.img),{key:"t:"+q.key,rep:true,mip:true});gl.uniform2f(U.uTc,o.aop.cm,o.aop.cm*(q.ar||1));gl.uniform4f(U.uA,n.L?1:0,n.R?1:0,n.a?1:0,n.b?1:0);gl.uniform3f(U.uB,n.h?1:0,n.p?1:0,n.r?1:0);
   if(!i){run();return}gl.enable(gl.BLEND);gl.uniform1f(U.uPs,1);gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);run();gl.uniform1f(U.uPs,2);gl.blendFunc(gl.ONE,gl.ONE);run()});gl.disable(gl.BLEND)}
  return cv}
let fcv=null;
function flat(v,o){const c=fcv||(fcv=mk(1,1));c.width=o.w;c.height=o.h;const g=c.getContext("2d"),V=o.view||[0,0,1,1];const put=(x,im)=>x.drawImage(im,-V[0]/V[2]*o.w,-V[1]/V[3]*o.h,o.w/V[2],o.h/V[3]);if(!o.only)put(g,v.img);
  if(v.flat&&(o.aop||o.col)){const t=mk(o.w,o.h),q=t.getContext("2d");if(o.aop){const P0=o.aop.list[0],s=o.aop.cm*((v.ge||{}).k||1/70)*o.w/V[2],z=mk(Math.max(8,s),Math.max(8,s*(P0.ar||1)));z.getContext("2d").drawImage(P0.img,0,0,z.width,z.height);q.fillStyle=q.createPattern(z,"repeat")}else q.fillStyle=o.col;q.fillRect(0,0,o.w,o.h);if(o.parts&&!o.aop){const G=v.ge||{},Q=G.Q||{};[["s",[G.L,G.R]],["r",Q.r],["h",Q.h],["p",Q.p],["d",Q.s]].forEach(([K,Ps])=>{if(!o.parts[K]||!Ps)return;q.save();q.scale(o.w/V[2],o.h/V[3]);q.translate(-V[0],-V[1]);q.fillStyle=o.parts[K];q.beginPath();Ps.forEach(P=>P&&path(q,P,1,1));q.fill();q.restore()})}q.globalCompositeOperation="destination-in";put(q,v.img);g.globalCompositeOperation="multiply";g.drawImage(t,0,0);g.globalCompositeOperation="source-over"}
  if(o.layer)g.drawImage(o.layer,0,0,o.w,o.h);return c}
return {draw,ok:init};
})();
