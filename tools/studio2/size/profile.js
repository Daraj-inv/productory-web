/* ---------- what the advisor needs to know about a product ----------
   grp: who can wear it. sex: fixed by the product, or null = we ask. cut: whose size table it follows.
   gar: how it is cut (logic.js, G). top: index of the last size, 6 = 3XL, 9 = 6XL. */
const MAIN=/^(T-shirts & polos|Shirts & blouses|Sweatshirts & hoodies|Abayas)$/;
const TEENS=/^(T-shirts & polos|Shirts & blouses|Sweatshirts & hoodies|Jackets & coats|Jeans & denim|Sportswear)$/;
const STRETCH=/^(Sportswear|Yoga, gym & fitness|Swimwear & burkinis)$/; /* stretchy, so a tight size is fine */
const FAMILY=["tee-m1","tee-m8","apparel-photogr-m1","apparel-photogr-m4"],WITHBABY=["tee-m1","tee-u1","tee-k1"];
const isKids=(n,g)=>g==="Kids"||/\b(kids?|girls?|boys?|school)\b/.test(n),isBaby=n=>/\b(baby|toddler|sleepsuit|bodysuit|romper)\b/.test(n);
/* x = {id, n, g, t, cat, sub}. Null for pieces that are not worn as a garment. */
function profile(x){const n=x.n.toLowerCase(),wear=x.sub==="Kids & baby wear";
 if(/^swim (hijab|turban)|headband|^sheer shayla$/.test(n))return null;
 const baby=isBaby(n),kids=!baby&&(wear||isKids(n,x.g));
 const uni=x.g==="Unisex",girl=/\bgirls?\b/.test(n),boy=/\bboys?\b/.test(n);
 if(baby)return {id:x.id,grp:["baby"],sex:null,cut:"m",gar:"tee_m",top:6,baby:true,tops:false};
 if(kids)return {id:x.id,grp:["teen","child"].concat(WITHBABY.includes(x.id)?["baby"]:[]),sex:girl?"w":boy?"m":null,cut:"m",gar:"tee_m",top:6,kid:true,baby:WITHBABY.includes(x.id),team:true};
 const men=x.g==="Men"||/\b(men's|men|thobe|kandura|dishdasha|galabeya|jabador|burnous|swim trunks)\b|egyptian jalabiya|moroccan djellaba|kurta/.test(n)&&!/women/.test(n)&&x.g!=="Women";
 const women=!men&&(x.g==="Women"||/women|dress|abaya|kaftan|caftan|takchita|burkini|bikini|tankini|skirt|swimsuit|swim skirt|halter|jalabiya|djellaba|gandoura|daraa|modest|maternity|tunic|moroccan lounge|maxi|midi|\bmini\b|gown|bra\b/.test(n)&&!/patient gown|tunic unisex/.test(n)||x.sub==="Dresses");
 const base=x.sub==="T-shirts & polos"||x.sub==="Sweatshirts & hoodies",ab=x.sub==="Abayas"&&!/inner dress/.test(n)||/^gulf abaya/.test(n);
 const modest=x.cat==="Modest & Gulf wear"||/burkini/.test(n);
 const cut=women?"w":"m",bot=x.t==="bottom"||/^(men's swim|.*skirt$)/.test(n)&&!/set|suit|with/.test(n);
 const main=MAIN.test(x.sub)&&!/inner dress/.test(n)||x.cat==="Uniforms & workwear"||ab||/(t-shirt|polo|hoodie)(?! dress| blanket)/.test(n)&&x.sub!=="Dresses"&&!/set\b/.test(n);
 const fam=base&&(uni||FAMILY.includes(x.id));
 /* men's and unisex T-shirts, polos and hoodies are worn by everybody, so we ask who it is for */
 const sex=women?"w":uni||base||!men?null:"m";
 return {id:x.id,grp:["adult"].concat(TEENS.test(x.sub)&&!/bra\b/.test(n)?["teen"]:[],fam?["child"]:[],WITHBABY.includes(x.id)?["baby"]:[]),sex,cut,uni:!women&&!men,
  gar:ab?"abaya":bot?"bot_"+cut:modest&&!/burkini|swim/.test(n)?(cut==="w"?"abaya":"loose_m"):x.id==="tee-m1"?"tee_reg":"tee_"+cut,tee:x.sub==="T-shirts & polos",stiff:!base&&!modest&&!STRETCH.test(x.sub),
  top:main?9:6,adult:true,kid:fam,baby:WITHBABY.includes(x.id),ab,ph:modest&&cut==="w"?"a":"",tops:!modest&&!bot&&x.t==="top",team:!ab}}
/* the number printed next to the letter. Men's trousers in America and the UK carry the waist in inches. */
const numOf=(p,reg,i)=>G[p.gar].own?G[p.gar].own.body_chest[i].map(c=>Math.round(reg==="eu"?c/2:c/2.54)).join("–"):p.gar==="bot_m"&&reg!=="eu"?TABLE[reg].m.waist[i].map(c=>Math.round(c/2.54)).join("–"):NUM[reg][p.cut][i];
/* the sizes a client can order, by group */
function lists(p){return [p.adult&&["adult",SIZES.slice(0,p.top+1)],p.kid&&["kid",KIDS.map(k=>kidKey(k[0]))],p.baby&&["baby",BABY.map(k=>babyKey(k[0]))]].filter(Boolean)}
