/* node test.js: every kind of cut, every size range. A heavier body never gets a smaller size, no gaps, no lost pieces. */
const fs=require("fs"),vm=require("vm"),rd=f=>fs.readFileSync(__dirname+"/"+f,"utf8");
vm.runInThisContext(rd("logic.js")+rd("profile.js")+';const kidKey=l=>l.replace("–","-"),babyKey=l=>kidKey(l)+"m";globalThis.X={G,estimate,advise,setReg,kidSize,babySize,split,SIZES,profile,lists}');
let n=0,bad=0;const no=m=>{if(bad++<15)console.log("bad",m)};
for(const [k,g0] of Object.entries(X.G))for(const top of [6,9])for(const reg of ["eu","us","uk"])for(const sex of k.endsWith("_m")?["m","w"]:["w"])for(const wear of [-1,0,1])for(let h=145;h<=205;h+=5){X.setReg(reg);let last=-1;const g=Object.assign({},g0,{top});
  for(let w=40;w<=200;w+=2){n++;const a=X.advise(g,X.estimate({sex,h,w,shape:{chest:0,waist:0,hip:0}}),wear);if(!(a.best>=0&&a.best<=top))no([k,top,reg,h,w,a.best]);if(a.best<last)no(["smaller",k,top,reg,sex,wear,h,w,a.best,last]);last=a.best}}
for(const [k,s,h,w] of [["tee_m","m",180,84],["tee_m","w",165,64],["tee_w","w",165,64],["bot_m","m",180,84],["bot_m","w",165,64],["bot_w","w",165,64],["loose_m","m",180,84],["abaya","w",165,64],["bot_m","m",180,130]]){X.setReg("eu");const a=X.advise(Object.assign({},X.G[k],{top:9}),X.estimate({sex:s,h,w,shape:{chest:0,waist:0,hip:0}}),0);console.log(k,s,h,w,X.SIZES[a.best],a.why)}
console.log(n,"checks",bad,"bad");process.exit(bad?1:0);
