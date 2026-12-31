/* Furniture on white photos: gives the fabric and the wood a new colour in the browser, the same way as the approved pictures.
   FW.load(base) -> data; FW.piece(name) -> Promise (one file for each piece, tools/furn-white/pack.py); FW.paint(canvas, piece, {fabric:"#1F2D4A", wood:"walnut"|"oak", bg:"#EFEEEC"|null})
   bg:null = see-through picture, floor shadow kept as soft black. wood "oak" = the photo's own wood. fabric takes any colour; "#F6F6F4" is close to the white of the photo. */
(function(){
  var B="",D=null,C={};
  var un=function(c){c=c<0?0:c>1?1:c;return 255*(c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055)},li=function(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
  var hex=function(h){return [1,3,5].map(function(i){return li(parseInt(h.substr(i,2),16))})},lum=function(c){return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  var OUT=new Uint8ClampedArray(4097);for(var i=0;i<4097;i++)OUT[i]=Math.round(un(Math.pow(i/4096,2)));   /* square-root table: fine steps in the dark */
  var o8=function(v){return OUT[v<=0?0:v>=1?4096:(Math.sqrt(v)*4096+.5)|0]};
  function px(u){return new Promise(function(ok,no){var i=new Image();i.crossOrigin="anonymous";i.onload=function(){var c=document.createElement("canvas");c.width=i.naturalWidth;c.height=i.naturalHeight;var x=c.getContext("2d",{willReadFrequently:true,colorSpace:"srgb"});x.drawImage(i,0,0);ok(x.getImageData(0,0,c.width,c.height).data)};i.onerror=no;i.src=u})}
  function load(base){B=base||"";return fetch(B+"furniture.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){return D=d})}
  function piece(n){var d=D.pieces[n],f=["mask","wood","oak"].concat(d.parts.indexOf("fabric")<0?[]:["fabric"]);
    return C[n]||(C[n]=fetch(B+n+".json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(q){return Promise.all(f.map(function(k){return px(q[k])}))}).then(function(a){var p={n:n,w:d.w,h:d.h,oakScale:d.oakScale};f.forEach(function(k,i){p[k]=a[i]});return p}).catch(function(e){delete C[n];throw e}))}
  function paint(cv,p,o){
    var N=p.w*p.h,im=new ImageData(p.w,p.h),out=im.data,M=p.mask,WM=p.wood,FM=p.fabric,OK=p.oak,i,j,k;
    var fc=p.fabric?hex(o.fabric||"#F6F6F4"):null,dark=fc?1-Math.pow(lum(fc),.45):0,FA=new Float32Array(256),FB=new Float32Array(256),WA=new Float32Array(256),WB=new Float32Array(256);
    var T=o.wood&&o.wood!=="oak"?D.woods[o.wood]:null,L=T?Math.max(0,Math.min(1,(lum(T.mid)-.12)/.3)):0;
    var OL=new Float32Array(256);
    for(i=0;i<256;i++){var e=i/255;FA[i]=Math.pow(e*e*1.08,1+.75*dark);FB[i]=Math.pow(.6+.8*e,1+.6*dark);
      var lo=Math.max(.02,e*e*3),de=.2+2*e;if(T){lo=Math.min(lo,1.8);de=Math.max(.4,Math.min(1.8,de))}WA[i]=T?(1-.35*L)*Math.log(lo):lo;WB[i]=T?(1.25+.5*(1-L)-.35*L)*Math.log(de):de;OL[i]=li(i)*p.oakScale}
    /* wood tone for every step of light, -5 to +1.2 */
    var S=2048,TW=[0,1,2].map(function(c){var a=new Float32Array(S+1);if(T)for(var q=0;q<=S;q++)a[q]=T.mid[c]*Math.exp((q/S*6.2-5)*T.grain[c]);return a});
    var bg=o.bg===null?null:hex(o.bg||"#EFEEEC"),SH=new Float32Array(256);for(i=0;i<256;i++)SH[i]=Math.pow(i/255,2.4);
    var P=[0,0,0];
    for(i=0,j=0;i<N;i++,j+=4){var a=M[j]/255,s=SH[M[j+2]];
      if(a>0){var w=fc?M[j+1]/255:1;P[0]=P[1]=P[2]=0;
        if(w>0){if(T){var t=WA[WM[j]]+WB[WM[j+1]];if(t>.12)t=.12+(t-.12)*(1-.5*L);var q=((t+5)/6.2*S+.5)|0;q=q<0?0:q>S?S:q;for(k=0;k<3;k++)P[k]=w*TW[k][q]}
          else{var y=WA[WM[j]]*WB[WM[j+1]];for(k=0;k<3;k++)P[k]=w*OL[OK[j+k]]*y}}
        if(w<1){var h=FA[FM[j]]*FB[FM[j+1]];for(k=0;k<3;k++)P[k]+=(1-w)*(fc[k]+.006*dark)*h}}
      if(bg){for(k=0;k<3;k++)out[j+k]=o8((a>0?P[k]*a:0)+(a<1?bg[k]*s*(1-a):0));out[j+3]=255}
      else{var sa=(1-Math.pow(s,1/2.4))*(1-a),A=a+sa;out[j+3]=Math.round(A*255);if(a>0)for(k=0;k<3;k++)out[j+k]=o8(P[k])*a/A}}
    cv.width=p.w;cv.height=p.h;cv.getContext("2d").putImageData(im,0,0)}
  window.FW={load:load,piece:piece,paint:paint,data:function(){return D}};
})();
