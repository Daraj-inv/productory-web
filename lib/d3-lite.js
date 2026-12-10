/* d3-lite: the small part of d3 (selection, arc, scaleLinear) used by the Hub charts. d3-geo and d3-array come from lib/. */
(function(){
var d3=window.d3=window.d3||{};
var NS="http://www.w3.org/2000/svg";
function Sel(nodes,parent){this._n=nodes;this._p=parent||null}
function val(v,n,i){return typeof v==="function"?v.call(n,n.__data__,i):v}
Sel.prototype={
  append:function(tag){var out=[];this._n.forEach(function(n){var c=(tag==="svg"||n.namespaceURI===NS)?document.createElementNS(NS,tag):document.createElement(tag);c.__data__=n.__data__;n.appendChild(c);out.push(c)});return new Sel(out)},
  attr:function(k,v){if(arguments.length<2)return this._n[0]&&this._n[0].getAttribute(k);this._n.forEach(function(n,i){var x=val(v,n,i);if(x==null)n.removeAttribute(k);else n.setAttribute(k,x)});return this},
  style:function(k,v){this._n.forEach(function(n,i){n.style.setProperty(k,val(v,n,i))});return this},
  text:function(v){this._n.forEach(function(n,i){n.textContent=val(v,n,i)});return this},
  html:function(v){this._n.forEach(function(n,i){n.innerHTML=val(v,n,i)});return this},
  on:function(ev,fn){this._n.forEach(function(n){n.addEventListener(ev,function(e){fn.call(n,e,n.__data__)})});return this},
  selectAll:function(s){var out=[],p=this._n[0];this._n.forEach(function(n){out.push.apply(out,n.querySelectorAll(s))});return new Sel(out,p)},
  select:function(s){var out=[];this._n.forEach(function(n){var c=n.querySelector(s);if(c){c.__data__=n.__data__;out.push(c)}});return new Sel(out)},
  data:function(arr){var self=this,p=this._p;var upd=new Sel(this._n.slice(0,arr.length),p);this._n.forEach(function(n,i){if(i<arr.length)n.__data__=arr[i]});
    upd._enter=arr.slice(this._n.length);upd._exit=this._n.slice(arr.length);return upd},
  enter:function(){var p=this._p,d=this._enter||[];return {append:function(tag){var out=d.map(function(x){var c=(tag==="svg"||p.namespaceURI===NS)?document.createElementNS(NS,tag):document.createElement(tag);c.__data__=x;p.appendChild(c);return c});return new Sel(out)}}},
  join:function(tag){var e=this.enter().append(tag);(this._exit||[]).forEach(function(n){n.remove()});return new Sel(this._n.concat(e._n))},
  exit:function(){return new Sel(this._exit||[])},
  remove:function(){this._n.forEach(function(n){n.remove()});return this},
  filter:function(f){var out=this._n.filter(function(n,i){return typeof f==="function"?f.call(n,n.__data__,i):n.matches(f)});return new Sel(out,this._p)},
  each:function(f){this._n.forEach(function(n,i){f.call(n,n.__data__,i)});return this},
  classed:function(c,on){this._n.forEach(function(n,i){n.classList.toggle(c,!!val(on,n,i))});return this},
  raise:function(){this._n.forEach(function(n){n.parentNode&&n.parentNode.appendChild(n)});return this},
  node:function(){return this._n[0]||null},
  nodes:function(){return this._n.slice()},
  call:function(f){f(this);return this},
  transition:function(){return this},duration:function(){return this},delay:function(){return this}
};
d3.select=function(x){var n=typeof x==="string"?document.querySelector(x):x;return new Sel(n?[n]:[])};
d3.selectAll=function(s){return new Sel([].slice.call(document.querySelectorAll(s)))};
d3.arc=function(){var ir=0,or=1,sa=0,ea=Math.PI*2;
  function f(){var a0=sa-Math.PI/2,a1=ea-Math.PI/2,big=Math.abs(a1-a0)>Math.PI?1:0,sw=a1>a0?1:0;
    var p=function(r,a){return (r*Math.cos(a)).toFixed(2)+","+(r*Math.sin(a)).toFixed(2)};
    if(Math.abs(a1-a0)<1e-6)return "M0,0";
    return "M"+p(or,a0)+"A"+or+","+or+" 0 "+big+" "+sw+" "+p(or,a1)+"L"+p(ir,a1)+"A"+ir+","+ir+" 0 "+big+" "+(1-sw)+" "+p(ir,a0)+"Z"}
  f.innerRadius=function(v){ir=v;return f};f.outerRadius=function(v){or=v;return f};f.startAngle=function(v){sa=v;return f};f.endAngle=function(v){ea=v;return f};f.cornerRadius=function(){return f};f.padAngle=function(){return f};return f};
function hex(c){c=c.replace("#","");return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
d3.scaleLinear=function(){var D=[0,1],R=[0,1],cl=false;
  function s(x){var i=1;while(i<D.length-1&&x>D[i])i++;var t=(x-D[i-1])/(D[i]-D[i-1]||1);if(cl)t=Math.max(0,Math.min(1,t));var a=R[i-1],b=R[i];
    if(typeof a==="string"){var A=hex(a),B=hex(b);return "rgb("+A.map(function(v,k){return Math.round(v+(B[k]-v)*t)}).join(",")+")"}return a+(b-a)*t}
  s.domain=function(d){if(!d)return D;D=d;return s};s.range=function(r){if(!r)return R;R=r;return s};s.clamp=function(c){cl=c!==false;return s};return s};
})();
