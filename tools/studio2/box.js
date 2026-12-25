/* Packaging mockups: the client's colour, pattern, logo and brand name on the real photo of a box, bag, band or tag.
   Every pack has its faces as four corners (top left, top right, bottom right, bottom left, thousandths of the photo) and
   their size in cm, so a print turns with the side of the box. */
var SVX=(function(){
"use strict";
const B="blank-packaging-",L="luxury-packagin-";
const rigid={pid:L+"pl-31",faces:[
  {q:[72,352,520,458,522,905,85,770],w:21,h:17,logo:[.1,.14,.9,.84]},{q:[520,458,930,340,920,748,522,905],w:21,h:17},
  {q:[58,182,495,94,942,172,517,274],w:22,h:22},{q:[58,182,517,274,520,457,62,350],w:22,h:6},{q:[517,274,942,172,937,335,520,457],w:22,h:6}]};
/* pid: photo of a Studio product, or src: a photo with its own background. col 0 = the colour stays (kraft, clear). only = the part that takes colour. cut = never coloured */
const K={
 "mailer-box":{pid:B+"pk-02",faces:[{q:[255,108,902,95,900,887,257,940],w:26,h:30,logo:[.12,.2,.88,.8]},{q:[66,97,240,125,247,928,74,868],w:9,h:30},{q:[70,78,905,60,902,95,255,108],w:26,h:9}]},
 "rigid-box":rigid,"gift-box":rigid,
 "magnetic-box":{pid:L+"pl-30",faces:[{q:[275,108,809,75,800,880,275,943],w:24,h:34,logo:[.12,.24,.88,.76]},{q:[190,92,275,110,275,943,196,893],w:8,h:34}]},
 "white-box":{pid:B+"pk-03",faces:[{q:[293,62,604,62,607,943,298,922],w:9,h:25,logo:[.1,.24,.9,.78]},{q:[604,62,705,75,701,902,607,943],w:5,h:25}]},
 "window-box":{pid:B+"pk-04",cut:[[135,192,672,214,686,218,695,232,695,790,690,802,676,804,150,728,136,720,128,704,122,212,126,198]],faces:[{q:[58,88,792,104,783,925,70,812],w:26,h:28,logo:[.07,.875,.93,.985]},{q:[792,104,942,96,940,874,783,925],w:9,h:28}]},
 "belly-band":{pid:B+"pk-28",only:[260,147,640,130,700,132,757,152,764,240,764,500,757,822,395,858,403,740,408,560,405,380,398,240,390,166,350,156],faces:[{q:[390,166,760,152,757,822,395,858],w:15,h:25,logo:[.1,.25,.9,.75]},{q:[260,147,700,131,760,152,390,166],w:15,h:7}]},
 "carton":{pid:B+"pk-01",col:0,faces:[{q:[72,298,942,298,935,825,75,825],w:45,h:28,logo:[.2,.16,.8,.84]}]},
 "pillow-box":{pid:B+"pk-05",col:0,faces:[{q:[190,200,890,200,890,780,190,796],w:20,h:16,logo:[.12,.2,.88,.8]}]},
 "tube":{pid:L+"pl-34",faces:[{q:[330,72,668,72,667,922,332,922],w:22,h:40,cyl:.024,logo:[.24,.34,.76,.84]}]},
 "poly-mailer":{pid:B+"pk-16",faces:[{q:[190,55,808,55,808,943,190,943],w:30,h:43,logo:[.14,.26,.86,.76]}]},
 "garment-bag":{pid:"bags-catalogue-bags-24",faces:[{q:[343,50,655,50,655,940,343,940],w:60,h:150,logo:[.56,.2,.93,.32]}]},
 "drawstring":{pid:"bags-catalogue-bags-29",only:[290,112,350,70,470,82,600,64,690,68,704,130,742,250,758,420,772,600,792,800,810,945,150,945,168,760,184,480,200,300,240,200],faces:[{q:[170,60,795,60,805,940,155,940],w:25,h:35,logo:[.2,.42,.8,.86]}]},
 "hang-tag":{pid:B+"pk-24",view:[245,535,415,415],wipe:[[200,500,172,130],[200,700,60,260],[600,660,100,300]],only:[347,692,395,645,488,645,535,692,535,930,524,943,360,943,347,930],cut:[[428,618,452,618,456,672,446,686,434,686,424,672]],faces:[{q:[347,645,535,645,535,943,347,943],w:6,h:9.5,logo:[.1,.3,.9,.9]}]},
 "polybag":{src:"img/studio/pack-polybag.webp",view:[190,110,650,780],col:0,faces:[{q:[440,430,726,430,726,770,440,770],w:18,h:21,logo:[.04,.04,.96,.96]}]},
 "bottle-box":{pid:B+"pk-09",faces:[{q:[324,68,548,91,548,941,321,918],w:9,h:34,logo:[.12,.3,.88,.78]},{q:[548,91,675,65,672,896,548,941],w:6,h:34}]},
 "bubble-mailer":{pid:B+"pk-17",faces:[{q:[57,165,943,165,943,827,57,827],w:32,h:24,logo:[.16,.32,.84,.88]}]},
 "gift-bag":{pid:L+"pl-42",faces:[{q:[199,75,708,55,689,941,176,879],w:26,h:40,logo:[.14,.46,.86,.88]},{q:[708,55,796,62,825,912,689,941],w:8,h:40}]},
 "zip-bag":{pid:"packaging-produ-pk-22",col:0,faces:[{q:[289,58,740,84,750,908,243,921],w:45,h:70,logo:[.2,.34,.8,.76]}]},
 "art-box":{pid:L+"pl-30",faces:[{q:[275,108,809,75,800,880,275,943],w:50,h:70,logo:[.14,.28,.86,.72]},{q:[190,92,275,110,275,943,196,893],w:8,h:70}]},
 "crate":{pid:L+"pl-39",col:0,faces:[{q:[195,81,704,62,704,941,201,909],w:50,h:78,logo:[.16,.28,.84,.72]}]},
 "white-carton":{img:"img/studio/pack-white-carton.webp",col:0,white:1,faces:[{q:[72,298,942,298,935,825,75,825],w:45,h:28,logo:[.2,.16,.8,.84]}]},
 "shoe-box":{pid:L+"pl-43",faces:[{q:[68,472,806,520,802,730,76,674],w:33,h:10,logo:[.12,.1,.88,.9]},{q:[266,268,944,308,810,416,56,366],w:33,h:20},{q:[56,366,810,416,808,520,62,470],w:33,h:4},{q:[810,416,944,308,940,410,808,520],w:20,h:4},{q:[806,520,934,416,934,614,802,730],w:20,h:10}]},
 "perfume-box":{pid:L+"pl-37",faces:[{q:[406,114,754,94,744,910,408,944],w:8,h:18,logo:[.1,.2,.9,.8]},{q:[246,76,406,114,408,944,250,868],w:8,h:18}]},
 "display-box":{pid:B+"pk-10",faces:[{q:[372,56,876,76,866,514,368,468],w:24,h:20,logo:[.1,.14,.9,.86]},{q:[126,712,674,776,670,944,128,880],w:24,h:7,logo:[.12,.36,.88,.92]}]},
 "flat-box":{pid:L+"pl-44",faces:[{q:[56,152,884,180,874,858,66,782],w:20,h:17,logo:[.14,.2,.86,.8]},{q:[884,180,938,180,934,816,874,858],w:3,h:17},{q:[100,142,938,180,884,180,56,152],w:20,h:3}]},
 "cube-box":{pid:"packaging-produ-pk-24",faces:[{q:[60,184,666,240,666,934,70,840],w:11,h:11,logo:[.14,.52,.86,.92]},{q:[666,240,942,112,932,772,666,934],w:11,h:11},{q:[370,62,942,112,666,240,60,184],w:11,h:11}]},
 /* a clear bag around the product itself: the shine and the creases come from a photo of a real bag */
 "clear-bag":{img:"img/studio/pack-film.webp",col:0,bag:1,faces:[]},
 "tissue":{src:"img/studio/pack-tissue.webp",view:[190,150,620,700],disc:[500,500,79],faces:[{q:[256,207,743,207,743,795,257,795],w:27,h:33}]}};
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
/* square to four corners (projective) */
function homo(q){const [x0,y0,x1,y1,x2,y2,x3,y3]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/d,h=(dx1*sy-sx*dy1)/d;
  return (u,v)=>{const w=g*u+h*v+1;return [((x1-x0+g*x1)*u+(x3-x0+h*x3)*v+x0)/w,((y1-y0+g*y1)*u+(y3-y0+h*y3)*v+y0)/w]}}
function warp(g,src,f,s){const H=homo(f.q),N=f.cyl?18:12,W=src.width,Hh=src.height;
  const at=(u,v)=>{let x=u,y=v;if(f.cyl){const a=(u-.5)*2.7;x=.5+Math.sin(a)/Math.sin(1.35)*.5;y=v+f.cyl*Math.cos(a)}const p=H(x,y);return [p[0]*s,p[1]*s]};
  const tri=(a,b,c,A,B,C)=>{const d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(!d)return;const m=[((B[0]-A[0])*(c[1]-a[1])-(C[0]-A[0])*(b[1]-a[1]))/d,((B[1]-A[1])*(c[1]-a[1])-(C[1]-A[1])*(b[1]-a[1]))/d,((C[0]-A[0])*(b[0]-a[0])-(B[0]-A[0])*(c[0]-a[0]))/d,((C[1]-A[1])*(b[0]-a[0])-(B[1]-A[1])*(c[0]-a[0]))/d];
    const cx=(A[0]+B[0]+C[0])/3,cy=(A[1]+B[1]+C[1])/3,o=p=>{const x=p[0]-cx,y=p[1]-cy,l=Math.hypot(x,y)||1;return [p[0]+x/l*.9,p[1]+y/l*.9]},P=[o(A),o(B),o(C)];
    g.save();g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.lineTo(P[2][0],P[2][1]);g.closePath();g.clip();g.transform(m[0],m[1],m[2],m[3],A[0]-m[0]*a[0]-m[2]*a[1],A[1]-m[1]*a[0]-m[3]*a[1]);g.drawImage(src,0,0);g.restore()};
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const u=i/N,v=j/N,U=(i+1)/N,V=(j+1)/N,a=[u*W,v*Hh],b=[U*W,v*Hh],c=[U*W,V*Hh],d=[u*W,V*Hh],A=at(u,v),Bb=at(U,v),C=at(U,V),D=at(u,V);tri(a,b,c,A,Bb,C);tri(a,c,d,A,C,D)}}
const poly=(g,p,s)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?"lineTo":"moveTo"](p[i]*s,p[i+1]*s);g.closePath()};
/* logo above, brand name below, second line under it: as large as fits in x,y,w,h */
function art(g,d,x,y,w,h){const im=d.art,t=(d.text||"").trim(),l=(d.line||"").trim();if(!im&&!t&&!l)return;
  const F=n=>`${d.font==="Bebas Neue"||d.font==="Pacifico"?400:700} ${n}px "${d.font}"`,wide=w/h>3;const M=(s,n)=>{g.font=F(n);return g.measureText(s).width};
  g.save();g.textAlign="center";g.textBaseline="middle";g.fillStyle=d.fg;const cx=x+w/2;
  if(wide&&im&&t){/* a flat strip: the logo beside the name */
    let k=h,iw=k*im.width/im.height,ts=Math.min(h*.72,h*.72*(w*.94-iw)/Math.max(1,M(t,h*.72)));const tw=M(t,ts),X=cx-(iw+h*.3+tw)/2;g.drawImage(im,X,y,iw,k);g.font=F(ts);g.fillText(t,X+iw+h*.3+tw/2,y+h/2);g.restore();return}
  const ih=im?(t||l?h*.62:h):0;let ts=t?Math.min(h*(im?.26:.42),h*.42*w/Math.max(1,M(t,h*.42))):0;const ls=l&&!wide?Math.min(Math.max(ts*.36,h*.06),h*.1,h*.1*w*.9/Math.max(1,M(l,h*.1))):0;
  let IW=0,IH=0;if(im){const k=Math.min(w/im.width,ih/im.height);IW=im.width*k;IH=im.height*k}
  const g1=im&&(t||ls)?h*.05:0,g2=ls&&t?ts*.28:0,tot=IH+g1+ts+g2+ls;let Y=y+(h-tot)/2;
  if(im){g.drawImage(im,cx-IW/2,Y,IW,IH);Y+=IH+g1}if(t){g.font=F(ts);g.fillText(t,cx,Y+ts/2);Y+=ts+g2}if(ls){g.font=F(ls);g.fillText(l,cx,Y+ls/2)}g.restore()}
/* the clear bag, made to the size of what is in it (d.inside: a picture without background). Empty when we have no flat picture of the product */
function bag(g,d,W,H,bg){const n=d.inside,a=n?n.width/n.height:.74,M=Math.min(W,H)*.07;
  /* a rim all around, and a closed strip above the product */
  const rim=.07,strip=.13;let h=H-2*M,w=0;const inW=()=>h*(1-strip-rim)*a;w=inW()/(1-2*rim);if(w>W-2*M){w=W-2*M;h=w*(1-2*rim)/a/(1-strip-rim)}
  const x=(W-w)/2,y=(H-h)/2,R=Math.min(w,h)*.018,box=()=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,R):g.rect(x,y,w,h)};
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.globalAlpha=1;g.clearRect(0,0,W,H);if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
  g.save();g.shadowColor="rgba(28,40,48,.28)";g.shadowBlur=W*.03;g.shadowOffsetY=W*.012;g.fillStyle="#E3EAEE";box();g.fill();g.restore();
  g.save();box();g.clip();
  if(n){const iw=w*(1-2*rim),ih=iw/a,ix=x+w*rim,iy=y+h*strip+(h*(1-strip-rim)-ih)/2;g.save();g.shadowColor="rgba(28,40,48,.3)";g.shadowBlur=W*.02;g.shadowOffsetY=W*.006;g.drawImage(n,ix,iy,iw,ih);g.restore()}
  g.fillStyle="rgba(226,234,240,.16)";g.fillRect(x,y,w,h);g.globalAlpha=n?.8:1;g.drawImage(d.photo,x,y,w,h);g.globalAlpha=1;
  /* the closed strip and the welded edges */
  const t=y+h*.075;g.fillStyle="rgba(255,255,255,.3)";g.fillRect(x,y,w,h*.075);[[0,"rgba(110,130,145,.45)"],[h*.006,"rgba(255,255,255,.9)"],[h*.016,"rgba(110,130,145,.35)"]].forEach(([k,c])=>{g.fillStyle=c;g.fillRect(x,t+k,w,Math.max(1,h*.003))});
  g.strokeStyle="rgba(95,115,130,.55)";g.lineWidth=Math.max(1,W*.003);box();g.stroke();g.restore();
  if(n)art(g,d,x+w*.33,y+h*.83,w*.34,h*.11);else art(g,d,x+w*.18,y+h*.36,w*.64,h*.34)}
/* d: {photo,pack,col,pat:{img,ar}|null,size (share of the front),art,text,line,fg,font}. The whole pack centred in the canvas */
let ly=null;
function draw(cv,d,bg){const k=K[d.pack];if(!k||!d.photo)return;if(k.bag)return bag(cv.getContext("2d"),d,cv.width,cv.height,bg);const im=d.photo,v=k.view||[20,20,960,960],W=cv.width,H=cv.height,z=Math.min(W/v[2],H/v[3])*(k.src?1:.94),X=(W-v[2]*z)/2-v[0]*z,Y=(H-v[3]*z)/2-v[1]*z,g=cv.getContext("2d");
  const N=Math.round(1000*z);ly=ly||mk(1,1);if(ly.width!==N){ly.width=ly.height=N}const t=ly.getContext("2d");t.globalCompositeOperation="source-over";t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,N,N);const s=z;
  const px=Math.min(60,1100*z/Math.max(k.faces[0].w,k.faces[0].h)/1),tileW=k.faces[0].w*(d.size||.5);
  const tiles=(c,w,h)=>{const q=c.getContext("2d"),p=mk(tileW*px,tileW*px*(d.pat.ar||1));p.getContext("2d").drawImage(d.pat.img,0,0,p.width,p.height);q.fillStyle=q.createPattern(p,"repeat");q.fillRect(0,0,w,h)};
  const paper=k.disc?"#FFFFFF":d.col;
  if(k.col!==0){t.fillStyle=paper;t.fillRect(0,0,N,N);
    if(d.pat){tiles(ly,N,N);k.faces.forEach(f=>{const c=mk(f.w*px,f.h*px);tiles(c,c.width,c.height);warp(t,c,f,s)})}}
  k.faces.forEach(f=>{if(!f.logo)return;const c=mk(f.w*px,f.h*px),q=c.getContext("2d"),r=f.logo,x=r[0]*c.width,y=r[1]*c.height,w=(r[2]-r[0])*c.width,h=(r[3]-r[1])*c.height;
    if(d.pat&&(d.art||d.text)&&r[3]-r[1]>.2){/* a plain panel keeps the name readable on a pattern */
      const o=mk(c.width,c.height);art(o.getContext("2d"),d,x,y,w,h);const m=o.getContext("2d").getImageData(0,0,o.width,o.height).data;let a=o.width,b=o.height,e=0,n=0;for(let j=0;j<o.height;j+=2)for(let i=0;i<o.width;i+=2)if(m[(j*o.width+i)*4+3]>20){a=Math.min(a,i);e=Math.max(e,i);b=Math.min(b,j);n=Math.max(n,j)}
      if(e>a){const p=c.width*.05;q.fillStyle=d.col;q.fillRect(a-p,b-p,e-a+2*p,n-b+2*p)}}
    art(q,d,x,y,w,h);warp(t,c,f,s)});
  t.globalCompositeOperation="destination-in";if(k.only){t.fillStyle="#000";poly(t,k.only,s);t.fill()}
  if(k.src){if(k.col!==0){t.fillStyle="#000";poly(t,k.faces[0].q,s);t.fill()}}else t.drawImage(im,0,0,N,N);
  t.globalCompositeOperation="destination-out";(k.cut||[]).forEach(c=>{poly(t,c,s);t.fill()});t.globalCompositeOperation="source-over";
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.clearRect(0,0,W,H);
  if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
  if(k.src){/* the photo has its own backdrop: it goes on to the edges */const A=im.naturalWidth||im.width,Bh=im.naturalHeight||im.height;g.drawImage(im,0,0,A*.02,Bh,0,Y,Math.max(1,X+2),N);g.drawImage(im,A*.98,0,A*.02,Bh,X+N-2,Y,Math.max(1,W-X-N+2),N)}
  else{g.save();g.shadowColor="rgba(28,40,48,.22)";g.shadowBlur=26*z;g.shadowOffsetY=12*z;g.drawImage(im,X,Y,N,N);g.restore()}
  if(k.view&&!k.src){g.clearRect(0,0,W,H);if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}g.save();g.beginPath();g.rect(X+k.view[0]*z,Y+k.view[1]*z,k.view[2]*z,k.view[3]*z);g.clip();g.drawImage(im,X,Y,N,N);g.restore();g.fillStyle=bg||"#fff";(k.wipe||[]).forEach(r=>g.fillRect(X+r[0]*z,Y+r[1]*z,r[2]*z,r[3]*z))}
  else if(k.src)g.drawImage(im,X,Y,N,N);
  g.globalCompositeOperation="multiply";g.drawImage(ly,X,Y);
  /* light ink on a dark or kraft pack: multiply would lose it, so a part of it is laid on top */
  if(k.col===0){g.globalCompositeOperation="source-over";g.globalAlpha=.82;g.drawImage(ly,X,Y);g.globalAlpha=1}
  g.globalCompositeOperation="source-over";
  if(k.disc){const [cx,cy,r]=k.disc,x=X+cx*z,y=Y+cy*z,R=r*z;g.save();g.shadowColor="rgba(0,0,0,.25)";g.shadowBlur=5*z;g.shadowOffsetY=2*z;g.fillStyle=d.col;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.restore();g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();art(g,d,x-R*.72,y-R*.6,R*1.44,R*1.2);const l=g.createLinearGradient(x-R,y-R,x+R,y+R);l.addColorStop(0,"rgba(255,255,255,.16)");l.addColorStop(.5,"rgba(255,255,255,0)");l.addColorStop(1,"rgba(0,0,0,.08)");g.fillStyle=l;g.fillRect(x-R,y-R,2*R,2*R);g.restore()}}
return {K,draw};
})();
