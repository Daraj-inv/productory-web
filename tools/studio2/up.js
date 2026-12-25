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
    let gone=0;while(st.length){const q=st.pop();if(far(q)>110)continue;p[q*4+3]=0;gone++;const x=q%w;for(const z of [x?q-1:-1,x<w-1?q+1:-1,q>=w?q-w:-1,q<w*(h-1)?q+w:-1])if(z>=0&&!seen[z]&&gap(q,z)<16){seen[z]=1;st.push(z)}}
    if(gone>w*h*.97)return c;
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
  /* a frame on the picture: the client puts it round the design. Gives the cut picture, or null */
  function crop(src,T){return new Promise(async done=>{const im=await load(src).catch(()=>null);if(!im)return done(null);
    const d=document.createElement("dialog"),box={x:.25,y:.25,w:.5,h:.5};d.className="sv-lib up-c";
    d.innerHTML=`<div class="sv-libin"><h2></h2><p class="sv-note"></p><div class="up-i" dir="ltr"><img alt=""><div class="up-f" tabindex="0">${["nw","ne","sw","se"].map(k=>`<i data-k="${k}"></i>`).join("")}</div></div><div class="sv-row"><button type="button" class="sv-btn ghost"></button><button type="button" class="sv-btn"></button></div></div>`;
    const q=s=>d.querySelector(s),f=q(".up-f"),[no,yes]=d.querySelectorAll(".sv-btn");q("h2").textContent=T("Cut the design out of the picture");q(".sv-note").textContent=T("Move the frame so it sits around the design only.");f.setAttribute("aria-label",T("Frame around the design"));no.textContent=T("Cancel");yes.textContent=T("Put it on my product");q("img").src=src;
    const put=()=>{f.style.cssText=`left:${box.x*100}%;top:${box.y*100}%;width:${box.w*100}%;height:${box.h*100}%`};put();
    const lim=(v,a,b)=>Math.max(a,Math.min(b,v));let g=null;
    f.addEventListener("pointerdown",e=>{e.preventDefault();f.focus();f.setPointerCapture(e.pointerId);g={k:e.target.dataset.k||"",x:e.clientX,y:e.clientY,b:Object.assign({},box)}});
    f.addEventListener("pointermove",e=>{if(!g)return;const r=q(".up-i").getBoundingClientRect(),dx=(e.clientX-g.x)/r.width,dy=(e.clientY-g.y)/r.height,b=g.b,m=.04;
      if(!g.k){box.x=lim(b.x+dx,0,1-b.w);box.y=lim(b.y+dy,0,1-b.h)}
      else{let l=b.x,t=b.y,R=b.x+b.w,B=b.y+b.h;if(g.k[1]==="w")l=lim(l+dx,0,R-m);else R=lim(R+dx,l+m,1);if(g.k[0]==="n")t=lim(t+dy,0,B-m);else B=lim(B+dy,t+m,1);Object.assign(box,{x:l,y:t,w:R-l,h:B-t})}put()});
    ["pointerup","pointercancel"].forEach(n=>f.addEventListener(n,()=>{g=null}));
    f.addEventListener("keydown",e=>{const s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!s)return;e.preventDefault();if(e.shiftKey){box.w=lim(box.w+s[0]*.02,.04,1-box.x);box.h=lim(box.h+s[1]*.02,.04,1-box.y)}else{box.x=lim(box.x+s[0]*.02,0,1-box.w);box.y=lim(box.y+s[1]*.02,0,1-box.h)}put()});
    const end=v=>{d.close();d.remove();done(v)};no.onclick=()=>end(null);d.addEventListener("cancel",e=>{e.preventDefault();end(null)});
    yes.onclick=()=>{const w=im.naturalWidth,h=im.naturalHeight,c=canvas(box.w*w,box.h*h);c.getContext("2d").drawImage(im,-box.x*w,-box.y*h);const o=trim(lift(c));end(o?{src:o.toDataURL("image/webp",.95),w:o.width}:null)};
    document.body.append(d);d.showModal();f.focus()})}
  return {read,crop,ACCEPT}
})();
