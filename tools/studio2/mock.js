/* Productory mockup renderer: puts a colour, an all-over pattern and the client's artwork on a photo of a garment.
   The print follows the folds, takes the light of the photo, turns with each sleeve and keeps its real size in cm.
   WebGL; without WebGL the Studio falls back to flat colour on the photo. */
var SVK=(function(){
"use strict";
const VS="attribute vec2 p;varying vec2 o;void main(){o=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS=`precision highp float;varying vec2 o;
uniform sampler2D uP,uM,uL,uS,uD,uT,uF;
uniform vec4 uV;uniform vec2 uPx,uO,uR,uTc,uDsp;uniform vec3 uC;uniform float uW,uMode,uK,uFlat,uSl,uAs,uFs,uFa,uDark,uHas,uOnly;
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
 vec3 c=ph.rgb;
 if(uMode>.5){
  float k=mix(1.15,2.1,uDark);vec3 col=uC*clamp(1.-(1.-r)*k,.1,1.03)*f+smoothstep(.92,1.02,r)*.05*uDark;
  if(uMode>1.5){
   vec2 p=(uv+dsp-uO)*vec2(1.,uAs)/uK;vec2 w=texture2D(uS,uv).rg;
   vec3 t=tile(p,0.),tl=tile(p+vec2(13.,5.),uR.x),tr=tile(p-vec2(13.,-5.),uR.y);
   if(uSl<.5){tl=uC;tr=uC;}
   t=mix(mix(t,tl,w.r),tr,w.g);
   float sd=max(w.r*(1.-w.r),w.g*(1.-w.g))*4.;
   t=(t*.95+.03)*sh*f*(1.-sd*.22);col=t;}
  c=col;}
 if(uFa>0.){vec2 q=texture2D(uF,uv*vec2(1.,uAs)*uFs).rg;c*=1.-q.r*uFa;c+=q.g*uFa*.6*(1.-c);}
 if(uHas>.5){vec2 q=s+dsp*.8/uV.zw;vec4 d=texture2D(uD,q);c=c*(1.-d.a)+d.rgb*mix(1.,clamp(sh,.4,1.02),.6)*f;}
 c=clamp(c,0.,1.);
 if(uFlat>.5||uOnly>.5)gl_FragColor=vec4(c*m,m);else gl_FragColor=vec4(mix(ph.rgb,c,m),1.);
}`;
let gl=null,cv=null,U={},bad=false,TX={};
function init(){if(gl||bad)return !!gl;try{cv=document.createElement("canvas");gl=cv.getContext("webgl",{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!gl)throw 0;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const at=gl.getAttribLocation(p,"p");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  "uP uM uL uS uD uT uF uV uPx uO uR uTc uDsp uC uW uMode uK uFlat uSl uAs uFs uFa uDark uHas uOnly".split(" ").forEach(n=>U[n]=gl.getUniformLocation(p,n));
  "uP uM uL uS uD uT uF".split(" ").forEach((n,i)=>gl.uniform1i(U[n],i));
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
  const s=mk(1024,Math.round(1024*v.h/v.w)),sg=s.getContext("2d");sg.fillStyle="#000";sg.fillRect(0,0,s.width,s.height);sg.globalCompositeOperation="lighter";
  [["L","#f00"],["R","#0f0"]].forEach(([K,co])=>{const P=v.ge&&v.ge[K];if(!P)return;sg.fillStyle=co;sg.beginPath();for(let i=0;i<P.length;i+=2)sg[i?"lineTo":"moveTo"](P[i]*s.width,P[i+1]*s.height);sg.closePath();sg.fill()});
  const o={white,disp:c,pan:s};stats.set(v.key,o);if(stats.size>14)stats.delete(stats.keys().next().value);return o}
const pot=im=>{const k=im.__pot;if(k)return k;const c=mk(1024,1024),g=c.getContext("2d");g.imageSmoothingQuality="high";g.fillStyle="#fff";g.fillRect(0,0,1024,1024);g.drawImage(im,0,0,1024,1024);im.__pot=c;return c};
let blank=null;
const hex=h=>{const m=String(h).match(/[0-9a-f]{2}/gi)||["ff","ff","ff"];return m.slice(0,3).map(x=>parseInt(x,16)/255)};
/* v: {key,img,mask,w,h,flat,ge}; o: {w,h,view:[x,y,w,h] fractions,col,aop:{key,img,cm,ar,sleeves},layer,fab:{key,img,a,sc}} -> canvas (valid until the next call) */
/* o.only: just the garment, see-through around it (second piece of a set) */
function draw(v,o){if(!init())return flat(v,o);if(!blank)blank=mk(1,1);const st=analyse(v),ge=v.ge||{};
  if(cv.width!==o.w||cv.height!==o.h){cv.width=o.w;cv.height=o.h}gl.viewport(0,0,o.w,o.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  tex(0,v.img,{key:"p:"+v.key,mip:false});tex(1,v.mask||blank,{key:v.mask?"m:"+v.key:"one"});tex(2,st.disp,{key:"l:"+v.key});tex(3,st.pan,{key:"s:"+v.key});
  tex(4,o.layer||blank,{key:"live:d",live:true,pre:true});if(o.aop)tex(5,pot(o.aop.img),{key:"t:"+o.aop.key,rep:true,mip:true});else tex(5,blank,{key:"one"});
  if(o.fab)tex(6,o.fab.img,{key:"f:"+o.fab.key,rep:true,mip:true});else tex(6,blank,{key:"one"});
  const V=o.view||[0,0,1,1],c=hex(o.col||"#FFFFFF"),lum=c[0]*.299+c[1]*.587+c[2]*.114,rd=Math.PI/180,k=ge.k||1/70;
  gl.uniform4f(U.uV,V[0],V[1],V[2],V[3]);gl.uniform2f(U.uPx,1/v.w,1/v.h);gl.uniform2f(U.uO,ge.cx==null?.5:ge.cx,ge.s==null?.1:ge.s);gl.uniform2f(U.uR,(ge.la||0)*rd,(ge.ra||0)*rd);
  gl.uniform3f(U.uC,c[0],c[1],c[2]);gl.uniform1f(U.uW,st.white);gl.uniform1f(U.uMode,o.aop?2:(o.col&&o.col.toUpperCase()!=="#FFFFFF"?1:0));gl.uniform1f(U.uK,k);gl.uniform1f(U.uFlat,v.flat?1:0);gl.uniform1f(U.uAs,v.h/v.w);
  gl.uniform1f(U.uSl,o.aop&&o.aop.sleeves===false?0:1);gl.uniform2f(U.uTc,o.aop?o.aop.cm:1,o.aop?o.aop.cm*(o.aop.ar||1):1);gl.uniform2f(U.uDsp,v.bend==null?.0052:v.bend,(v.bend==null?.0052:v.bend)*v.w/v.h);
  gl.uniform1f(U.uFs,o.fab?1/(k*o.fab.sc):1);gl.uniform1f(U.uFa,o.fab?o.fab.a:0);gl.uniform1f(U.uDark,1-lum);gl.uniform1f(U.uHas,o.layer?1:0);gl.uniform1f(U.uOnly,o.only?1:0);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return cv}
let fcv=null;
function flat(v,o){const c=fcv||(fcv=mk(1,1));c.width=o.w;c.height=o.h;const g=c.getContext("2d"),V=o.view||[0,0,1,1];const put=(x,im)=>x.drawImage(im,-V[0]/V[2]*o.w,-V[1]/V[3]*o.h,o.w/V[2],o.h/V[3]);if(!o.only)put(g,v.img);
  if(v.flat&&(o.aop||o.col)){const t=mk(o.w,o.h),q=t.getContext("2d");if(o.aop){const s=o.aop.cm*((v.ge||{}).k||1/70)*o.w/V[2],z=mk(Math.max(8,s),Math.max(8,s*(o.aop.ar||1)));z.getContext("2d").drawImage(o.aop.img,0,0,z.width,z.height);q.fillStyle=q.createPattern(z,"repeat")}else q.fillStyle=o.col;q.fillRect(0,0,o.w,o.h);q.globalCompositeOperation="destination-in";put(q,v.img);g.globalCompositeOperation="multiply";g.drawImage(t,0,0);g.globalCompositeOperation="source-over"}
  if(o.layer)g.drawImage(o.layer,0,0,o.w,o.h);return c}
return {draw,ok:init};
})();
