/* ---------- Files that clients bring: reads them, cleans them, cuts a design out of a picture ---------- */
const UPL=(function(){
  const MAX=3000,ACCEPT="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf,.pdf,.ai,.svg";
  const text=f=>new Promise((a,b)=>{const r=new FileReader();r.onload=()=>a(r.result);r.onerror=b;r.readAsDataURL(f)});
  const load=s=>new Promise((a,b)=>{const i=new Image();i.onload=()=>a(i);i.onerror=b;i.src=s});
  const canvas=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
  /* the PDF reader is big, so it is loaded only when somebody brings a PDF */
  let lib;const pdf=()=>lib||(lib=new Promise((a,b)=>{const s=document.createElement("script");s.src="lib/pdfjs.min.js";s.onload=()=>window.pdfjsLib?a(window.pdfjsLib):b(new Error("pdf"));s.onerror=()=>{lib=null;b(new Error("pdf"))};document.head.append(s)}));
  async function pages(file){const L=await pdf(),d=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise,out=[];
    for(let n=1;n<=Math.min(2,d.numPages);n++){const p=await d.getPage(n),b=p.getViewport({scale:1}),v=p.getViewport({scale:Math.min(12,MAX/Math.max(b.width,b.height))}),c=canvas(v.width,v.height);
      await p.render({canvasContext:c.getContext("2d"),viewport:v,background:"rgba(0,0,0,0)"}).promise;out.push(c)}
    return out}
  /* the four corners have the same colour: it is a plain background, not a photo */
  function plain(d){const p=d.data,w=d.width,h=d.height,at=(x,y)=>{const i=(y*w+x)*4;return [p[i],p[i+1],p[i+2],p[i+3]]},c=[at(0,0),at(w-1,0),at(0,h-1),at(w-1,h-1)];
    return c.every(q=>q[3]>250&&Math.abs(q[0]-c[0][0])+Math.abs(q[1]-c[0][1])+Math.abs(q[2]-c[0][2])<40)?c[0]:null}
  /* "all" takes the colour away everywhere (a logo); "edge" only from the outside in, so white inside the art stays */
  function clean(c,how){const g=c.getContext("2d"),d=g.getImageData(0,0,c.width,c.height),p=d.data,w=c.width,h=c.height,k=plain(d);if(!k)return c;
    const df=i=>Math.abs(p[i]-k[0])+Math.abs(p[i+1]-k[1])+Math.abs(p[i+2]-k[2]),cut=(i,v)=>{p[i+3]=v<36?0:Math.min(p[i+3],Math.round(255*(v-36)/34))};
    if(how==="all"){for(let i=0;i<p.length;i+=4){const v=df(i);if(v<70)cut(i,v)}}
    else{const seen=new Uint8Array(w*h),st=new Int32Array(w*h);let n=0;const push=q=>{if(!seen[q]){seen[q]=1;st[n++]=q}};
      for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
      while(n){const q=st[--n],v=df(q*4);if(v>=70)continue;cut(q*4,v);if(v>=36)continue;const x=q%w;if(x)push(q-1);if(x<w-1)push(q+1);if(q>=w)push(q-w);if(q<w*(h-1))push(q+w)}}
    g.putImageData(d,0,0);return c}
  /* a piece cut out of a photo: the cloth round the design has light and shade, so walk in from the edge as long as the colour changes slowly */
  function lift(c){const g=c.getContext("2d"),d=g.getImageData(0,0,c.width,c.height),p=d.data,w=c.width,h=c.height,o=p.slice(),seen=new Uint8Array(w*h),st=[];let R=0,G=0,B=0,n=0;
    const rim=q=>{const i=q*4;R+=o[i];G+=o[i+1];B+=o[i+2];n++;st.push(q);seen[q]=1};for(let x=0;x<w;x++){rim(x);rim((h-1)*w+x)}for(let y=1;y<h-1;y++){rim(y*w);rim(y*w+w-1)}R/=n;G/=n;B/=n;
    const far=q=>{const i=q*4;return Math.abs(o[i]-R)+Math.abs(o[i+1]-G)+Math.abs(o[i+2]-B)},gap=(a,b)=>{a*=4;b*=4;return Math.abs(o[a]-o[b])+Math.abs(o[a+1]-o[b+1])+Math.abs(o[a+2]-o[b+2])};
    let gone=0;while(st.length){const q=st.pop();if(far(q)>110)continue;p[q*4+3]=0;gone++;const x=q%w;for(const z of [x?q-1:-1,x<w-1?q+1:-1,q>=w?q-w:-1,q<w*(h-1)?q+w:-1])if(z>=0&&!seen[z]&&gap(q,z)<(far(z)<48?40:16)){seen[z]=1;st.push(z)}}
    if(gone>w*h*.97)return c;
    /* crumbs of cloth, and bits of table or arm that enter from the side, are not part of the design */
    const id=new Int32Array(w*h),sz=[0],rimOf=[0];for(let q0=0;q0<w*h;q0++){if(id[q0]||!p[q0*4+3])continue;const k=sz.length;let m=0,e=0;st.push(q0);id[q0]=k;while(st.length){const q=st.pop(),x=q%w;m++;if(!x||x===w-1||q<w||q>=w*(h-1))e++;for(const z of [x?q-1:-1,x<w-1?q+1:-1,q>=w?q-w:-1,q<w*(h-1)?q+w:-1])if(z>=0&&!id[z]&&p[z*4+3]){id[z]=k;st.push(z)}}sz.push(m);rimOf.push(e)}
    const top=Math.max(...sz);for(let q=0;q<w*h;q++){const k=id[q];if(k&&sz[k]<top&&(sz[k]<w*h*.0004||rimOf[k]>3&&sz[k]<top*.35))p[q*4+3]=0}
    /* a soft edge where the cloth ends */
    for(let q=0;q<w*h;q++)if(p[q*4+3]){const x=q%w;let m=0;if(x&&!p[q*4-1])m++;if(x<w-1&&!p[q*4+7])m++;if(q>=w&&!p[(q-w)*4+3])m++;if(q<w*(h-1)&&!p[(q+w)*4+3])m++;if(m)o[q*4+3]=255-m*55}
    for(let q=0;q<w*h;q++)if(p[q*4+3])p[q*4+3]=Math.min(p[q*4+3],o[q*4+3]);
    g.putImageData(d,0,0);return c}
  /* take the empty edge away, so the size we show is the size of the design itself */
  function trim(c){const w=c.width,h=c.height,p=c.getContext("2d").getImageData(0,0,w,h).data;let l=w,r=-1,t=h,b=-1;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(p[(y*w+x)*4+3]>12){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;b=y}
    if(r<0)return null;if(l<3&&t<3&&r>w-4&&b>h-4)return c;const o=canvas(r-l+1,b-t+1);o.getContext("2d").drawImage(c,-l,-t);return o}
  /* gives [{src,w}], one for each page. how: "all", "edge" or "" (leave the picture as it is) */
  async function read(file,how){let cs;
    if(/pdf|postscript|illustrator/.test(file.type)||/\.(pdf|ai)$/i.test(file.name))cs=await pages(file);
    else{const src=await text(file),i=await load(src),w=i.naturalWidth||1200,h=i.naturalHeight||1200,svg=/svg/.test(file.type)||/\.svg$/i.test(file.name),q=(svg?MAX:Math.min(MAX,Math.max(w,h)))/Math.max(w,h),c=canvas(w*q,h*q);c.getContext("2d").drawImage(i,0,0,c.width,c.height);cs=[c]}
    if(how)cs=cs.map(c=>trim(clean(c,how))).filter(Boolean);
    return cs.map(c=>({src:c.toDataURL("image/webp",how?.95:.88),w:c.width}))}
  /* four corners on a tilted design -> a straight rectangle (the usual perspective transform) */
  function flat(im,Q){const W=im.naturalWidth,H=im.naturalHeight,q=Q.map(p=>[p[0]*W,p[1]*H]),D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let w=Math.max(D(q[0],q[1]),D(q[3],q[2])),h=Math.max(D(q[0],q[3]),D(q[1],q[2]));const up=Math.min(2,1400/Math.max(w,h));w=Math.max(8,Math.round(w*up));h=Math.max(8,Math.round(h*up));
    const [a,b,c,d]=q,dx1=b[0]-c[0],dx2=d[0]-c[0],dx3=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],dy3=a[1]-b[1]+c[1]-d[1],de=dx1*dy2-dx2*dy1||1e-9,g=(dx3*dy2-dx2*dy3)/de,k=(dx1*dy3-dx3*dy1)/de,m=[b[0]-a[0]+g*b[0],d[0]-a[0]+k*d[0],a[0],b[1]-a[1]+g*b[1],d[1]-a[1]+k*d[1],a[1]];
    const sc=Math.min(1,2400/Math.max(W,H)),s=canvas(W*sc,H*sc),sg=s.getContext("2d",{willReadFrequently:true});sg.drawImage(im,0,0,s.width,s.height);const S=sg.getImageData(0,0,s.width,s.height).data,o=canvas(w,h),og=o.getContext("2d"),O=og.createImageData(w,h),P=O.data,sw=s.width,sh=s.height;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const U=(x+.5)/w,V=(y+.5)/h,z=g*U+k*V+1,X=Math.max(0,Math.min(sw-1.001,(m[0]*U+m[1]*V+m[2])/z*sc-.5)),Y=Math.max(0,Math.min(sh-1.001,(m[3]*U+m[4]*V+m[5])/z*sc-.5)),x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,i=(y0*sw+x0)*4,r=i+4,t=i+sw*4,n=(y*w+x)*4;
      for(let e=0;e<3;e++)P[n+e]=(S[i+e]*(1-fx)+S[r+e]*fx)*(1-fy)+(S[t+e]*(1-fx)+S[t+4+e]*fx)*fy;P[n+3]=255}
    og.putImageData(O,0,0);return o}
  /* light and shade of the folds: divide by the soft brightness of the cloth round the design */
  function calm(c){const w=c.width,h=c.height,g=c.getContext("2d"),d=g.getImageData(0,0,w,h),p=d.data,lum=(x,y)=>{const i=(Math.min(h-1,Math.max(0,Math.round(y)))*w+Math.min(w-1,Math.max(0,Math.round(x))))*4;return (p[i]+p[i+1]+p[i+2])/3},med=l=>l.sort((a,b)=>a-b)[l.length>>1],N=9;
    const edge=(f)=>Array.from({length:N},(_,i)=>{const l=[];for(let a=-4;a<=4;a++)for(let b=0;b<5;b++)l.push(f((i+.5)/N+a/200,b/200));return med(l)}),T=edge((t,b)=>lum(t*w,b*h)),B=edge((t,b)=>lum(t*w,h-1-b*h)),L=edge((t,b)=>lum(b*w,t*h)),R=edge((t,b)=>lum(w-1-b*w,t*h)),all=T.concat(B,L,R),mx=Math.max(...all),mn=Math.min(...all);
    if(mn<40||mx/mn>2.6||mx/mn<1.04)return c;const at=(A,t)=>{const q=Math.max(0,Math.min(N-1.001,t*N-.5)),i=q|0;return A[i]+(A[i+1]-A[i])*(q-i)},ref=med(all.slice());
    for(let y=0;y<h;y++){const v=(y+.5)/h,l=at(L,v),r=at(R,v);for(let x=0;x<w;x++){const u=(x+.5)/w,a=[u,1-u,v,1-v].map(z=>1/(z+.03)),e=(l*a[0]+r*a[1]+at(T,u)*a[2]+at(B,u)*a[3])/(a[0]+a[1]+a[2]+a[3]),k=ref/e,i=(y*w+x)*4;p[i]*=k;p[i+1]*=k;p[i+2]*=k}}
    g.putImageData(d,0,0);return c}
  const cutOut=(im,Q)=>{const c=calm(flat(im,Q)),keep=canvas(c.width,c.height);keep.getContext("2d").drawImage(c,0,0);return trim(lift(c))||keep};
  /* four points on the picture: the client puts them on the corners of the design. Gives the straight, clean picture, or null */
  function crop(src,T){return new Promise(async done=>{const im=await load(src).catch(()=>null);if(!im)return done(null);
    const d=document.createElement("dialog"),Q=[[.3,.3],[.7,.3],[.7,.7],[.3,.7]],N=["Top left corner","Top right corner","Bottom right corner","Bottom left corner"];d.className="sv-lib up-c";
    d.innerHTML=`<div class="sv-libin"><h2></h2><p class="sv-note"></p><div class="up-w"><div class="up-i" dir="ltr"><img alt=""><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd"/><polygon/></svg>${N.map((n,i)=>`<button type="button" data-k="${i}"></button>`).join("")}</div><figure class="up-v"><canvas width="220" height="220"></canvas><figcaption></figcaption></figure></div><div class="sv-row"><button type="button" class="sv-btn ghost" data-no></button><button type="button" class="sv-btn" data-yes></button></div></div>`;
    const q=s=>d.querySelector(s),box=q(".up-i"),dots=[...d.querySelectorAll("[data-k]")],no=q("[data-no]"),yes=q("[data-yes]"),pv=q(".up-v canvas");q("h2").textContent=T("Cut the design out of the picture");q(".sv-note").textContent=T("Put the four points on the corners of the design. If the picture is tilted, we make it straight.");q("figcaption").textContent=T("Your design");dots.forEach((b,i)=>b.setAttribute("aria-label",T(N[i])));no.textContent=T("Cancel");yes.textContent=T("Put it on my product");q("img").src=src;
    const lim=v=>Math.max(0,Math.min(1,v));let g=null,t=0;
    const show=()=>{const c=cutOut(im,Q),x=pv.getContext("2d");x.clearRect(0,0,220,220);const k=Math.min(212/c.width,212/c.height);x.drawImage(c,(220-c.width*k)/2,(220-c.height*k)/2,c.width*k,c.height*k)};
    const put=()=>{dots.forEach((b,i)=>{b.style.left=Q[i][0]*100+"%";b.style.top=Q[i][1]*100+"%"});const s=Q.map(p=>p[0]*100+" "+p[1]*100);q("path").setAttribute("d","M0 0H100V100H0Z M"+s.join("L")+"Z");q("polygon").setAttribute("points",s.join(" "));clearTimeout(t);t=setTimeout(show,g?250:60)};put();
    box.addEventListener("pointerdown",e=>{e.preventDefault();const k=e.target.dataset.k;box.setPointerCapture(e.pointerId);if(k!=null)e.target.focus();g={k:k==null?-1:+k,x:e.clientX,y:e.clientY,q:Q.map(p=>p.slice())}});
    box.addEventListener("pointermove",e=>{if(!g)return;const r=box.getBoundingClientRect(),dx=(e.clientX-g.x)/r.width,dy=(e.clientY-g.y)/r.height;(g.k<0?[0,1,2,3]:[g.k]).forEach(i=>{Q[i]=[lim(g.q[i][0]+dx),lim(g.q[i][1]+dy)]});put()});
    ["pointerup","pointercancel"].forEach(n=>box.addEventListener(n,()=>{g=null}));
    box.addEventListener("keydown",e=>{const s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],k=e.target.dataset.k;if(!s||k==null)return;e.preventDefault();Q[k]=[lim(Q[k][0]+s[0]*.01),lim(Q[k][1]+s[1]*.01)];put()});
    const end=v=>{clearTimeout(t);d.close();d.remove();done(v)};no.onclick=()=>end(null);d.addEventListener("cancel",e=>{e.preventDefault();end(null)});
    yes.onclick=()=>{const o=cutOut(im,Q);end(o?{src:o.toDataURL("image/webp",.95),w:o.width}:null)};
    document.body.append(d);d.showModal();dots[0].focus()})}
  return {read,crop,cutOut,ACCEPT}
})();
