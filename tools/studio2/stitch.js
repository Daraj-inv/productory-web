/* ---------- embroidery made of real stitches ----------
   Takes what is drawn in a print area, matches every colour to a thread, finds the direction of each shape
   and lays the threads one by one. o: {st, n: most threads, map: {thread: other thread}, mood, cm: pixels in one cm} */
const Stitch=(function(){
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  let TH=[],TR=[],lut=null;
  const dist=(a,b)=>{const m=(a[0]+b[0])/2,r=a[0]-b[0],g=a[1]-b[1],l=a[2]-b[2];return (2+m/256)*r*r+4*g*g+(2+(255-m)/256)*l*l};
  function setThreads(l,metal){TH=l;TR=l.map(rgb);lut=new Uint8Array(32768).fill(255);metalOn=metal.map(m=>l.indexOf(m));const flat=l.map((h,i)=>!metal.includes(h));
    const ex=new Map(TR.map((c,i)=>[c[0]<<16|c[1]<<8|c[2],i]));near=(r,g,b)=>{const e=ex.get(r<<16|g<<8|b);if(e!=null)return e;const k=(r>>3)<<10|(g>>3)<<5|b>>3;if(lut[k]<255)return lut[k];let m=1e9,at=0;for(let i=0;i<TR.length;i++){if(!flat[i])continue;const d=dist([r,g,b],TR[i]);if(d<m){m=d;at=i}}return lut[k]=at}}
  let near=()=>0,metalOn=[];
  const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
  const MOODS={gold:["#7D5A1C","#C9A24A","#F1E6D2"],silver:["#7D8287","#C4C8CD","#FFFFFF"],rose:["#7A2433","#D39A86","#F1E6D2"],earth:["#4A2F1E","#8A5A34","#A9B98C","#D8BE94","#F1E6D2"],jewel:["#26345E","#7A2433","#1E8C8C","#C92A0F","#C9A24A"],soft:["#A9B98C","#F3B7C0","#8EC3E6","#F6D9A8","#F1E6D2"],sadu:["#1C1B1A","#7A2433","#C92A0F","#F2C230","#FFFFFF"],night:["#26345E","#2F57B8","#1E8C8C","#8EC3E6","#FFFFFF"]};
  const rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  /* running mean over a square, three channels of a small grid */
  function blur(A,w,h,r){const B=new Float32Array(A.length);for(let p=0;p<2;p++){for(let y=0;y<h;y++){let s=0;for(let x=-r;x<w;x++){if(x+r<w)s+=A[y*w+x+r];if(x-r-1>=0)s-=A[y*w+x-r-1];if(x>=0)B[y*w+x]=s}}for(let x=0;x<w;x++){let s=0;for(let y=-r;y<h;y++){if(y+r<h)s+=B[(y+r)*w+x];if(y-r-1>=0)s-=B[(y-r-1)*w+x];if(y>=0)A[y*w+x]=s}}}return A}
  function run(src,x0,y0,w,h,o){
    const D=src.getContext("2d").getImageData(x0,y0,w,h).data,N=w*h,L=new Uint8Array(N).fill(255),cnt=new Float64Array(TH.length);
    for(let i=0;i<N;i++)if(D[i*4+3]>110){const k=near(D[i*4],D[i*4+1],D[i*4+2]);L[i]=k;cnt[k]++}
    /* gold, silver and rose gold: pixels almost the same colour belong to them too */
    metalOn.forEach(m=>{if(cnt[m]>N*.0008)for(let i=0;i<N;i++)if(L[i]<255&&L[i]!==m&&dist([D[i*4],D[i*4+1],D[i*4+2]],TR[m])<2600){cnt[L[i]]--;L[i]=m;cnt[m]++}});
    /* keep the threads that matter; the rest go to the nearest one kept */
    const tot=cnt.reduce((a,b)=>a+b,0);if(!tot)return null;
    const keep=[...cnt.keys()].filter(k=>cnt[k]>tot*.006).sort((a,b)=>cnt[b]-cnt[a]).slice(0,o.n||9);if(!keep.length)keep.push([...cnt.keys()].sort((a,b)=>cnt[b]-cnt[a])[0]);
    const to=TH.map((_,k)=>{if(keep.includes(k))return k;let m=1e9,at=keep[0];keep.forEach(q=>{const d=dist(TR[k],TR[q]);if(d<m){m=d;at=q}});return at});
    for(let i=0;i<N;i++)if(L[i]<255)L[i]=to[L[i]];
    /* single stray pixels join their neighbours: thread cannot draw a dot that small */
    const px=o.cm,tw=Math.max(1.9,Math.min(5,.055*px)),M=new Uint8Array(N);
    for(let p=0;p<(px>14?2:1);p++){M.set(L);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,c=M[i];let same=0;const q=[M[i-1],M[i+1],M[i-w],M[i+w],M[i-w-1],M[i-w+1],M[i+w-1],M[i+w+1]];for(const v of q)if(v===c)same++;if(same<3){let b=c,n=0;for(const v of q){let k=0;for(const u of q)if(u===v)k++;if(k>n){n=k;b=v}}L[i]=b}}}
    /* thread colours after the client's choices */
    const col={},order=keep.slice().sort((a,b)=>lum(TR[a])-lum(TR[b])),ramp=MOODS[o.mood]||(o.mood==="tone"&&o.cloth?tones(o.cloth):null);
    order.forEach((k,i)=>{let c=TH[k];if(ramp)c=ramp[order.length<2?(ramp.length>>1):Math.round(i*(ramp.length-1)/(order.length-1))];if(o.one)c=o.one;if(o.map&&o.map[TH[k]])c=o.map[TH[k]];col[k]=c});
    /* direction of the shapes, on a small grid */
    const G=Math.max(2,Math.round(tw*1.2)),gw=Math.ceil(w/G)+1,gh=Math.ceil(h/G)+1,V=new Float32Array(gw*gh);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=Math.min(h-1,y*G)*w+Math.min(w-1,x*G),k=L[i];V[y*gw+x]=k===255?330:lum(TR[k])*.7+k*2.3}
    const A=new Float32Array(gw*gh),B=new Float32Array(gw*gh),C=new Float32Array(gw*gh);
    for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const i=y*gw+x,gx=V[i+1]-V[i-1]+.5*(V[i+1+gw]-V[i-1+gw]+V[i+1-gw]-V[i-1-gw]),gy=V[i+gw]-V[i-gw]+.5*(V[i+gw+1]-V[i-gw+1]+V[i+gw-1]-V[i-gw-1]);A[i]=gx*gx;B[i]=gy*gy;C[i]=gx*gy}
    const r=Math.max(1,Math.round(.16*px/G));[A,B,C].forEach(q=>blur(q,gw,gh,r));
    const base=k=>(-.62+(keep.indexOf(k)%5)*.52),sat=o.st!=="fill";
    const ang=(x,y,k)=>{if(!sat)return base(k);const i=Math.min(gh-1,Math.round(y/G))*gw+Math.min(gw-1,Math.round(x/G)),a=A[i],b=B[i],c=C[i],e=a+b;if(e<1)return base(k);const co=Math.hypot(a-b,2*c)/e;return co<.18?base(k):.5*Math.atan2(2*c,a-b)};
    const cv=document.createElement("canvas");cv.width=w;cv.height=h;const g=cv.getContext("2d"),R=rnd(w*31+h);
    const at=(x,y)=>x<0||y<0||x>=w||y>=h?255:L[(y|0)*w+(x|0)];
    const css=(c,f,al)=>{const q=typeof c==="string"?rgb(c):c;return "rgba("+q.map(v=>Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f))|0)+","+(al==null?1:al)+")"};
    const under=f=>{const I=g.createImageData(w,h),c={};keep.forEach(k=>c[k]=rgb(col[k]).map(v=>v*f));for(let i=0;i<N;i++)if(L[i]<255){const q=c[L[i]];I.data[i*4]=q[0];I.data[i*4+1]=q[1];I.data[i*4+2]=q[2];I.data[i*4+3]=255}g.putImageData(I,0,0)};
    const metal=c=>o.metal.includes(c);g.lineCap="round";g.lineJoin="round";
    const cell=(s,fn)=>{let n=0;for(let y=s*.5;y<h+s*.4;y+=s*fn.dy,n++)for(let x=s*(fn.hex&&n%2?1:.5);x<w+s*.4;x+=s){const k=at(x,y);if(k!==255)fn(x,y,col[k],k)}};
    if(o.st==="cross"){const s=Math.max(5,.2*px),f=(x,y,c)=>{const d=s*.36,v=.92+R()*.12;g.lineWidth=s*.3;[[1,.62],[-1,1]].forEach(([q,l])=>{g.strokeStyle=css(c,.45,.75);g.beginPath();g.moveTo(x-d*q+s*.06,y-d+s*.08);g.lineTo(x+d*q+s*.06,y+d+s*.08);g.stroke();g.strokeStyle=css(c,(q>0?.84:1.02)*v);g.beginPath();g.moveTo(x-d*q,y-d);g.lineTo(x+d*q,y+d);g.stroke();g.lineWidth=s*.09;g.strokeStyle=css(c,1.4,.6);g.beginPath();g.moveTo(x-d*q*.8-s*.04,y-d*.8-s*.04);g.lineTo(x+d*q*.8-s*.04,y+d*.8-s*.04);g.stroke();g.lineWidth=s*.3})};f.dy=1;cell(s,f)}
    else if(o.st==="knot"||o.st==="bead"){const s=Math.max(4.5,(o.st==="bead"?.24:.19)*px),f=(x,y,c)=>{x+=(R()-.5)*s*.14;y+=(R()-.5)*s*.14;const r=s*.5;g.fillStyle=css(c,.35,.6);g.beginPath();g.arc(x+r*.16,y+r*.22,r,0,7);g.fill();const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);if(o.st==="bead"){q.addColorStop(0,"#fff");q.addColorStop(.25,css(c,1.5));q.addColorStop(.7,css(c,.98));q.addColorStop(1,css(c,.55))}else{q.addColorStop(0,css(c,1.35));q.addColorStop(.6,css(c,1));q.addColorStop(1,css(c,.6))}g.fillStyle=q;g.beginPath();g.arc(x,y,r*.94,0,7);g.fill();if(o.st==="knot"&&s>5){g.strokeStyle=css(c,.55,.7);g.lineWidth=s*.08;g.beginPath();g.arc(x,y,r*.5,R()*6,R()*6+4);g.stroke()}};f.dy=.87;f.hex=1;cell(s,f)}
    else if(o.st==="sequin"){under(.5);const s=Math.max(6,.3*px),f=(x,y,c)=>{const r=s*.66,a=R()*6.28,l=.75+R()*.55;g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.arc(x+r*.1,y+r*.16,r,0,7);g.fill();const q=g.createLinearGradient(x-Math.cos(a)*r,y-Math.sin(a)*r,x+Math.cos(a)*r,y+Math.sin(a)*r);q.addColorStop(0,css(c,l*.7));q.addColorStop(.42,css(c,l));q.addColorStop(.52,css(c,1.75));q.addColorStop(.62,css(c,l));q.addColorStop(1,css(c,l*.8));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=css(c,1.6,.5);g.lineWidth=.7;g.stroke();g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.arc(x,y-r*.3,Math.max(.6,r*.12),0,7);g.fill()};f.dy=.72;f.hex=1;cell(s,f)}
    else if(o.st==="chain"){const s=Math.max(4,.17*px),occ=new Uint8Array(N),ln=s*1.7,free=(x,y,k)=>at(x,y)===k&&!occ[(y|0)*w+(x|0)],mark=(x,y)=>{const q=s*.46|0;for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++){const X=x+i|0,Y=y+j|0;if(X>=0&&Y>=0&&X<w&&Y<h)occ[Y*w+X]=1}};
      under(.42);for(let y=s*.4;y<h;y+=s*.5)for(let x=s*.4;x<w;x+=s*.5){const k=at(x,y);if(k===255||!free(x,y,k))continue;let X=x,Y=y,pr=null;const P=[[x,y]];for(let n=0;n<26;n++){let a=ang(X,Y,k)+Math.PI/2;if(pr!=null&&Math.cos(a-pr)<0)a+=Math.PI;pr=a;const nx=X+Math.cos(a)*ln*.8,ny=Y+Math.sin(a)*ln*.8;if(!free(nx,ny,k))break;X=nx;Y=ny;P.push([X,Y])}
        P.forEach(([a,b])=>mark(a,b));for(let i=0;i<Math.max(1,P.length-1);i++){const p=P[i],q=P[i+1]||[p[0]+ln*.5,p[1]],a=Math.atan2(q[1]-p[1],q[0]-p[0]);g.save();g.translate((p[0]+q[0])/2,(p[1]+q[1])/2);g.rotate(a);g.lineWidth=s*.34;g.strokeStyle=css(col[k],.5,.8);g.beginPath();g.ellipse(s*.04,s*.08,ln*.52,s*.34,0,0,7);g.stroke();g.lineWidth=s*.26;g.strokeStyle=css(col[k],1);g.beginPath();g.ellipse(0,0,ln*.52,s*.32,0,0,7);g.stroke();g.lineWidth=s*.08;g.strokeStyle=css(col[k],1.55,.7);g.beginPath();g.ellipse(0,-s*.03,ln*.52,s*.32,0,3.4,6);g.stroke();g.restore()}}}
    else{/* satin follows the shape; full fill lies in flat rows */
      under(.66);const ln=sat?Math.max(12,.62*px):Math.max(10,.34*px),step=tw*.8,light=-.9,by={};keep.forEach(k=>by[k]=[]);
      if(sat){const f=step*1.7;for(let y=f*.5;y<h;y+=f)for(let x=f*.5;x<w;x+=f)for(let q=0;q<1;q++){const X=x+(R()-.5)*f,Y=y+(R()-.5)*f,k=at(X,Y);if(k===255)continue;by[k].push(X,Y)}}
      else keep.forEach(k=>{const a=base(k),c=Math.cos(a),s=Math.sin(a),R0=Math.hypot(w,h)/2;let n=0;for(let v=-R0;v<R0;v+=step,n++)for(let u=-R0+(n%4)*ln*.25;u<R0;u+=ln){const X=w/2+u*c-v*s,Y=h/2+u*s+v*c;if(at(X,Y)===k||at(X+c*ln*.4,Y+s*ln*.4)===k||at(X-c*ln*.4,Y-s*ln*.4)===k)by[k].push(X,Y)}});
      const trace=(X,Y,a,k,m)=>{const c=Math.cos(a),s=Math.sin(a);let d=0;while(d<m&&at(X+c*(d+1.5),Y+s*(d+1.5))===k)d+=1.5;return d};
      keep.slice().sort((a,b)=>cnt[b]-cnt[a]).forEach(k=>{const P=by[k],c=col[k],mt=metal(c);for(let i=0;i<P.length;i+=2){let X=P[i],Y=P[i+1];const a=ang(X,Y,k);if(!sat&&at(X,Y)!==k){const cc=Math.cos(a)*ln*.4,ss=Math.sin(a)*ln*.4;if(at(X+cc,Y+ss)===k){X+=cc;Y+=ss}else{X-=cc;Y-=ss}}
        const f=trace(X,Y,a,k,ln*.5),b=trace(X,Y,a+Math.PI,k,ln*.5);const ca=Math.cos(a),sa=Math.sin(a),x1=X-ca*b,y1=Y-sa*b,x2=X+ca*f,y2=Y+sa*f,sh=Math.pow(Math.abs(Math.cos(a-light)),1.5),v=(mt?.72:.84)+(mt?.62:.3)*sh+(R()-.5)*(mt?.3:.1);
        g.lineWidth=tw*1.05;g.strokeStyle=css(c,.52*v,.5);g.beginPath();g.moveTo(x1-sa*tw*.34,y1+ca*tw*.34);g.lineTo(x2-sa*tw*.34,y2+ca*tw*.34);g.stroke();
        g.lineWidth=tw*.82;g.strokeStyle=css(c,v);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
        if(R()<(mt?.6:.42)){const m=.2+R()*.2;g.lineWidth=Math.max(.6,tw*.3);g.strokeStyle=css(c,mt?1.75:1.38,mt?.75:.5);g.beginPath();g.moveTo(X-ca*b*m*2+sa*tw*.15,Y-sa*b*m*2-ca*tw*.15);g.lineTo(X+ca*f*m*2+sa*tw*.15,Y+sa*f*m*2-ca*tw*.15);g.stroke()}}})}
    return {cv,pal:keep.map(k=>[TH[k],col[k],cnt[k]/tot])}}
  const tones=h=>{const c=rgb(h),d=lum(c)<110,f=d?[1.18,1.34,1.52]:[.62,.76,.88];return f.map(v=>"#"+c.map(q=>Math.max(0,Math.min(255,v>1?q+(255-q)*(v-1):q*v))|0).map(q=>q.toString(16).padStart(2,"0")).join("").toUpperCase())};
  return {run,setThreads,MOODS,tones:h=>tones(h)}})();
