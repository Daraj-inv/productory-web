/* node test.js: every kind of cut, every size range. A heavier body never gets a smaller size, no gaps, no lost pieces. */
const fs=require("fs"),vm=require("vm"),rd=f=>fs.readFileSync(__dirname+"/"+f,"utf8");
vm.runInThisContext("const TEE_REG="+rd("tee-reg.json")+";"+rd("logic.js")+rd("profile.js")+';const kidKey=l=>l.replace("–","-"),babyKey=l=>kidKey(l)+"m";globalThis.X={G,estimate,advise,setReg,kidSize,babySize,split,SIZES,profile,lists}');
let n=0,bad=0;const no=m=>{if(bad++<15)console.log("bad",m)};
for(const [k,g0] of Object.entries(X.G))for(const top of [6,9])for(const reg of ["eu","us","uk"])for(const sex of /_m$|_reg$/.test(k)?["m","w"]:["w"])for(const wear of [-1,0,1])for(let h=145;h<=205;h+=5){X.setReg(reg);let last=-1;const g=Object.assign({},g0,{top,stiff:(h/5)%2===0});
  for(let w=40;w<=200;w+=2){n++;const a=X.advise(g,X.estimate({sex,h,w,shape:{chest:0,waist:0,hip:0}}),wear);if(!(a.best>=0&&a.best<=top))no([k,top,reg,h,w,a.best]);{const B=X.estimate({sex,h,w,shape:{chest:0,waist:0,hip:0}});if(wear===0&&!g.key&&(X.advise(g,B,-1).best>a.best||X.advise(g,B,1).best<a.best))no(["order",k,reg,h,w])}if(a.best<last&&!(wear<0&&g.stiff))no(["smaller",k,top,reg,sex,wear,h,w,a.best,last]);last=a.best}}
for(const [k,s,h,w] of [["tee_m","m",180,84],["tee_m","w",165,64],["tee_w","w",165,64],["bot_m","m",180,84],["bot_m","w",165,64],["bot_w","w",165,64],["loose_m","m",180,84],["abaya","w",165,64],["bot_m","m",180,130]]){X.setReg("eu");const a=X.advise(Object.assign({},X.G[k],{top:9}),X.estimate({sex:s,h,w,shape:{chest:0,waist:0,hip:0}}),0);console.log(k,s,h,w,X.SIZES[a.best],a.why)}
/* the approved chart: a tape number in the middle and at the edges of each range gives that size */
{const g=X.G.tee_reg;X.setReg("eu");g.own.body_chest.forEach(([a,b],i)=>[a+.5,(a+b)/2,b-.5].forEach(c=>{const r=X.advise(g,{chest:c,waist:c-14,hip:c-4},0).best;if(r!==i)no(["own chart",c,X.SIZES[i],X.SIZES[r]])}));
 for(const c of [84,90,95,100,102,110,120,130])console.log(c,[-1,0,1].map(w=>X.SIZES[X.advise(g,{chest:c,waist:c-14,hip:c-4},w).best]).join(" / "))}
console.log(n,"checks",bad,"bad");process.exit(bad?1:0);
