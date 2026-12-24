(function(){
const T=s=>window.PT?PT(s):s,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const I=k=>k?PTP.src("img/cg/"+k+".webp"):"";
const RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
/* swap a photo; the last press always wins */
function setImg(im,key,alt,fade){
 const src=I(key);im.dataset.key=key;im.alt=T(alt);clearTimeout(im._t);
 const set=()=>{im.src=I(key);im.classList.remove("fade")};
 if(fade&&!RM&&im.getAttribute("src")&&im.getAttribute("src")!==src){im.classList.add("fade");im._t=setTimeout(set,160)}else set();
}
/* arrow keys inside a group of options; options that are switched off are skipped */
function arrows(box,sel){box.addEventListener("keydown",e=>{const bs=[...box.querySelectorAll(sel)].filter(b=>!b.disabled),i=bs.indexOf(e.target.closest(sel));if(i<0)return;const rtl=document.dir==="rtl";let d=0;
 if(e.key==="ArrowDown"||e.key===(rtl?"ArrowLeft":"ArrowRight"))d=1;if(e.key==="ArrowUp"||e.key===(rtl?"ArrowRight":"ArrowLeft"))d=-1;if(!d)return;e.preventDefault();bs[(i+d+bs.length)%bs.length].click()})}
/* where a product is seen: in the photo of its own range, or in another photo of this page (o: occasion, m: method) */
const KEY=k=>k[0]==="r"&&k[1]===":"?k.slice(2):"img/cg/"+(k[1]===":"?{o:"occasion_",m:"method_"}[k[0]]+k.slice(2):"family_"+k)+".webp";
const spot=z=>z&&typeof z[0]==="string"?[KEY(z[0]),...z.slice(1)]:z;
const refocus=(box,sel)=>{const b=$(box).querySelector(sel);b&&b.focus({preventScroll:true})};

/* gift families: two ranges each, every range has its own photo. Items: [name, made in Egypt, where it is in the photo] */
const FAM=[
 {k:"desk",n:"Desk and stationery",r:[
  {n:"Notebooks and diaries",img:"desk_notebooks",st:"productory-drin-drink-19",a:"Six hardcover notebooks with cut-paper, marbled, foil and embossed covers on a colourful terrazzo floor",p:"The gift that sits on the desk all year. Choose the cover, the paper and the ribbon, and print the first pages with your own story.",i:[["Hardcover notebooks",1,[49,32,30,46]],["Dated diaries",1,["o:year_end",43,46,27,44]],["Softcover notebooks",1,["r:img/cg/x_softcover_notebooks.webp",50,50,100,100]],["Weekly planners",1,["r:img/cg/x_weekly_planner.webp",50,50,100,100]],["Leather diary covers",1,["o:national_day",33,44,27,40]],["Metal pens",0,["o:graduation",25,74,30,22]]]},
  {n:"Calendars and desk sets",img:"desk_calendars",st:"blank-product-c-pr-19",a:"A desk calendar with a painted beach, a wooden organiser, a note cube and a mouse pad with a wave print",p:"Twelve months in front of your client, in your colours, in Arabic, English or both.",i:[["Desk calendars",1,[32,45,48,62]],["Wall calendars",1,["o:year_end",32,77,64,42]],["Wooden desk organisers",1,[74,38,42,52]],["Note cubes",1,[92,56,18,26]],["Leather desk trays",1,["r:img/cg/x_leather_desk_tray.webp",50,50,100,100]],["Mouse pads",0,[66,83,84,34]]]}]},
 {k:"leather",n:"Leather and travel",r:[
  {n:"Wallets and card holders",img:"leather_wallets",st:"productory-blan-26",a:"A dark green leather wallet, a red card holder and a red key fob with embossed logos on green marble",p:"Small, personal and used every day. The logo can stay quiet, and the owner's name can go inside.",i:[["Bifold wallets",1,[61,36,54,54]],["Card holders",1,[38,69,54,40]],["Key fobs",1,[83,68,32,38]],["Coin pouches",1,["r:img/cg/x_coin_pouches.webp",50,50,100,100]],["Glasses cases",1,["r:img/cg/x_glasses_cases.webp",50,50,100,100]],["Gift boxes with foil",1,["m:foil",50,50,96,96]]]},
  {n:"Travel pieces",img:"leather_travel",st:"productory-blan-29",a:"Blue and orange leather passport cover, luggage tag, pouch and laptop sleeve on an airport lounge table",p:"For teams and clients who fly often. Every piece can carry initials.",i:[["Passport covers",1,[22,76,38,30]],["Luggage tags",1,[44,77,24,30]],["Laptop sleeves",1,[70,66,62,36]],["Zip travel pouches",1,[30,49,40,34]],["Document holders",1,["o:graduation",29,55,44,50]],["Wash bags",1,["r:img/cg/x_wash_bag.webp",50,50,100,100]]]}]},
 {k:"kits",n:"Welcome kits",r:[
  {n:"For new employees",img:"kits_employee",st:"productory-blan-39",a:"A cobalt blue welcome box with a printed T-shirt, notebook, mug, stickers and lanyard on an office desk",p:"Everything for the first day, in one box, with the new colleague's name on it.",i:[["Printed T-shirts",1,[28,50,40,60]],["Notebooks",1,[50,31,23,36]],["Handmade ceramic mugs",1,["drink_ceramic",47,53,26,34]],["Sticker sheets",1,[74,57,22,26]],["Welcome cards",1,["kits_client",76,58,28,32]],["Lanyards and pins",0,[54,78,40,22]]]},
  {n:"For clients and owners",img:"kits_client",st:"productory-blan-43",a:"A red drawer box with a leather key holder, a candle, a small ceramic dish and a welcome card in a sunny apartment",p:"For the day a client receives the keys, signs the contract or opens the account.",i:[["Leather key holders",1,[42,68,30,18]],["Scented candles",1,[56,60,14,24]],["Ceramic dishes",1,[69,72,22,14]],["Welcome cards",1,[76,58,28,32]],["Drawer boxes",1,[42,52,54,30]],["Metal pens",0,["o:graduation",25,74,30,22]]]}]},
 {k:"wear",n:"Clothing and bags",r:[
  {n:"Clothing",img:"wear_clothing",stc:"Clothing",a:"A folded stack of polo and T-shirts beside a cream hoodie with a large embroidered Runway 26 design on a yellow bench",p:"Clothes people wear at the weekend too, because the design is good and the cotton is soft.",i:[["T-shirts",1,["kits_employee",28,50,40,60]],["Polo shirts",1,[27,30,54,50]],["Hoodies",1,[70,62,60,66]],["Sweatshirts",1,["r:img/cg/x_sweatshirts.webp",50,50,100,100]],["Jackets and vests",1,["r:img/cg/x_jackets_vests.webp",50,50,100,100]],["Woven neck labels",1,[36,17,14,12]]]},
  {n:"Bags, caps and scarves",img:"wear_bags",st:"bags-catalogue-bags-15",a:"A canvas tote with fruit artwork, a green cap, a printed scarf and a folded umbrella on blue tiled steps",p:"Your artwork, carried around the city.",i:[["Canvas totes",1,[31,47,44,54]],["Embroidered caps",1,[65,34,24,24]],["Printed cotton scarves",1,[66,58,38,38]],["Handwoven scarves",1,["o:national_day",77,72,44,30]],["Drawstring bags",1,["r:img/cg/x_drawstring_bags.webp",50,50,100,100]],["Folding umbrellas",0,[82,58,18,42]]]}]},
 {k:"home",n:"Home and craft",r:[
  {n:"Egyptian craft",img:"home_craft",a:"A mother-of-pearl box, a copper tray, a turquoise glass bowl, an olive wood board and a yellow woven throw in palm shade",p:"Made by hand, and not found in a gift catalogue. The right choice for a client who has everything.",i:[["Mother-of-pearl boxes",1,[26,34,40,34]],["Hammered copper trays",1,[67,29,40,28]],["Blown glass",1,[52,46,24,24]],["Olive wood boards",1,[29,68,52,38]],["Woven cotton throws",1,[79,64,46,58]],["Handmade ceramics",1,["drink_ceramic",50,52,92,50]]]},
  {n:"Candles and scent",img:"home_scent",a:"Glowing candles in coloured glass, a reed diffuser and a ceramic incense burner on a stone shelf at dusk",p:"A scent chosen for your brand, in a vessel people use again.",i:[["Scented candles",1,[29,51,28,22]],["Reed diffusers",1,[47,40,14,38]],["Ceramic incense burners",1,[71,60,16,36]],["Bakhoor boxes",1,["r:img/cg/x_bakhoor_box.webp",50,50,100,100]],["Room sprays",1,["r:img/cg/x_room_spray.webp",50,50,100,100]],["Candle gift boxes",1,[32,71,26,26]]]}]},
 {k:"food",n:"Food and hospitality",r:[
  {n:"Dates and sweets",img:"food_dates",st:"productory-blan-42",a:"A round green and gold box of dates stuffed with pistachio, almond and orange peel on green tiles",p:"Generous, easy to share and right for Ramadan, Eid and every visit.",i:[["Stuffed dates",1,[33,49,44,60]],["Plain dates",1,["r:img/fd/macro_medjool.webp",50,50,100,100]],["Dried fruit",1,["r:img/rp/84.webp",50,56,100,60]],["Chocolate boxes",1,["o:eid",62,46,18,38]],["Eid biscuits",1,["o:eid",38,53,22,38]],["Printed tins and boxes",1,[70,51,46,62]]]},
  {n:"Tea, coffee and honey",img:"food_pantry",a:"Hibiscus tea and coffee tins, a honey jar and a small box with red flower artwork in a sunny garden",p:"A small taste of Egypt in packaging that stays on the shelf.",i:[["Hibiscus tea",1,[27,50,22,52]],["Mint and chamomile",1,["r:img/cg/x_mint_chamomile_tea.webp",50,50,100,100]],["Honey",1,[48,58,22,44]],["Date syrup",1,["r:img/cg/x_date_syrup.webp",50,50,100,100]],["Spice sets",1,["r:img/rp/89.webp",50,56,100,60]],["Coffee, imported beans",0,[69,50,22,50]]]}]},
 {k:"event",n:"Awards and events",r:[
  {n:"Awards and medals",img:"event_awards",a:"Coloured acrylic, carved wood and glass trophies with a medal on an orange ribbon, on dark stage steps",p:"A shape designed for your event, so nobody mistakes it for a standard cup.",i:[["Acrylic awards",1,[27,42,24,52]],["Wooden awards",1,[50,43,20,54]],["Glass awards",1,[75,49,26,46]],["Plaques",1,["r:img/cg/x_plaques.webp",50,50,100,100]],["Award boxes",1,["r:img/cg/x_award_box.webp",50,50,100,100]],["Metal medals",0,[44,80,16,22]]]},
  {n:"Event giveaways",img:"event_giveaways",st:"productory-blan-31",a:"A lanyard and badge, pins, stickers, a keychain, a notebook and a pouch with city drawings on a yellow background",p:"One strong illustration across everything your guests take home.",i:[["Printed badges",1,[19,75,17,30]],["Stickers and magnets",1,[42,60,30,62]],["Canvas pouches",1,[76,72,38,36]],["Acrylic keychains",1,[65,27,13,28]],["Small notebooks",1,[83,32,20,40]],["Lanyards and metal pins",0,[16,35,24,52]]]}]},
 {k:"drink",n:"Mugs and bottles",r:[
  {n:"Ceramic mugs",img:"drink_ceramic",st:"productory-drin-drink-01",a:"Six handmade ceramic mugs in blue, red, green, white, yellow and checked glazes on a garden wall",p:"Handmade shapes and real glazes, with your mark pressed into the clay.",i:[["Handmade mugs",1,[47,53,26,34]],["Espresso cups",1,["r:img/cg/x_espresso_cups.webp",50,50,100,100]],["Arabic coffee cups",1,["o:national_day",24,68,28,26]],["Mug gift boxes",1,["r:img/cg/x_mug_gift_box.webp",50,50,100,100]],["Blown glass cups",1,["o:ramadan",86,74,22,24]],["Plain mugs with print",0,["kits_employee",53,58,16,18]]]},
  {n:"Bottles and tumblers",img:"drink_bottles",st:"productory-drin-drink-07",a:"Two tumblers, a steel bottle and a glass bottle with orange, black and mint artwork beside a pool",p:"Artwork that wraps all the way round. The bottles are imported, then printed or engraved and packed in Egypt.",i:[["Insulated tumblers",0,[22,52,24,62]],["Steel bottles",0,[42,30,18,45]],["Glass bottles",0,[60,36,18,46]],["Sports bottles",0,["r:img/cg/x_sports_bottles.webp",50,50,100,100]],["Travel mugs",0,[80,56,22,54]],["Shaker bottles",0,["r:img/cg/x_shaker_bottles.webp",50,50,100,100]]]}]},
 {k:"tech",n:"Tech gifts",r:[
  {n:"Power and sound",img:"tech_power",st:"blank-product-c-pr-20",a:"A power bank, a wireless charger and a speaker with a yellow and white line pattern on clear blocks",p:"Useful every day. The electronics are imported, then printed and boxed in Egypt.",i:[["Power banks",0,[32,40,54,40]],["Wireless chargers",0,[51,70,36,32]],["Bluetooth speakers",0,[80,41,24,38]],["USB drives",0,["r:img/cg/x_usb_drives.webp",50,50,100,100]],["Charging cables",0,["tech_organisers",42,51,36,26]],["Travel adapters",0,["r:img/cg/x_travel_adapter.webp",50,50,100,100]]]},
  {n:"Cable organisers",img:"tech_organisers",st:"blank-product-c-pr-25",a:"A burgundy leather cable organiser with cables in loops and a small zip pouch on a train table",p:"The leather is made here. We add the cables if you want them.",i:[["Leather cable organisers",1,[36,52,60,44]],["Zip tech pouches",1,[77,55,36,32]],["Leather key fobs",1,["leather_wallets",83,68,32,38]],["Laptop sleeves",1,["leather_travel",70,66,62,36]],["Cable ties in leather",1,["r:img/cg/x_leather_cable_ties.webp",50,50,100,100]],["Cables and USB drives",0,[43,52,38,30]]]}]}
];
let F=0,R=0,EG=false;
const XZ=ProductZoom({img:"#x-img",list:"#x-items",src:k=>PTP.src(k),stage:".cg-stage"});
const made=r=>r.i.some(x=>x[1]);
function renderX(fade){
 const f=FAM[F],rs=f.r.map((r,i)=>i).filter(i=>!EG||made(f.r[i]));if(!rs.includes(R))R=rs[0];const r=f.r[R];
 const cover=x=>(EG&&!made(x.r[0])?x.r[1]:x.r[0]).img;
 $("#x-tabs").innerHTML=FAM.map((x,i)=>`<button type="button" role="tab" id="x-t${i}" aria-controls="x-panel" aria-selected="${i===F}" tabindex="${i===F?0:-1}" data-f="${i}"><span><img src="${I("t_"+cover(x))}" alt="" width="300" height="240"></span>${esc(T(x.n))}</button>`).join("");
 $("#x-panel").setAttribute("aria-labelledby","x-t"+F);
 $("#x-seg").classList.toggle("one",rs.length<2);
 $("#x-seg").innerHTML=rs.map(i=>`<button type="button" role="radio" aria-checked="${i===R}" tabindex="${i===R?0:-1}" data-r="${i}">${esc(T(f.r[i].n))}</button>`).join("");
 $("#x-h").textContent=T(f.n);$("#x-p").textContent=T(r.p);
 const it=r.i.filter(x=>!EG||x[1]),org=(el,x)=>{el.classList.add("cg-o",x[1]?"eg":"im");el.title=T(x[1]?"Made in Egypt":"Branded in Egypt")};
 XZ.show({key:"img/cg/family_"+r.img+".webp",alt:r.a,name:r.n,names:it.map(x=>x[0]),z:it.map(x=>spot(x[2]))},fade);
 $$("#x-items button").forEach(b=>org(b,it[+b.dataset.q]));
 const more=$("#x-items~.pz-more"),rest=it.filter(x=>!x[2]);more.textContent="";
 if(rest.length){more.append(T("Also available:")+" ");rest.forEach(x=>{const e=document.createElement("span");e.textContent=T(x[0]);org(e,x);more.append(e," ")})}
 const st=$("#x-st");st.hidden=!(r.st||r.stc);st.style.display=st.hidden?"none":"";st.href="studio.html?"+(r.st?"p="+r.st:"c="+encodeURIComponent(r.stc||""));
}
$("#x-tabs").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){F=+b.dataset.f;R=0;renderX(true);refocus("#x-tabs",`[data-f="${F}"]`)}});
$("#x-seg").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(b){R=+b.dataset.r;renderX(true);refocus("#x-seg",`[data-r="${R}"]`)}});
arrows($("#x-tabs"),"button");arrows($("#x-seg"),"button");
$("#x-eg").addEventListener("change",e=>{EG=e.target.checked;renderX(true)});
const ar=()=>document.documentElement.lang==="ar";
$("#x-go").addEventListener("click",()=>{const b=$("#x-items [aria-pressed=true]");note(T(FAM[F].n)+": "+T(FAM[F].r[R].n)+(b?(ar()?"، ":", ")+b.textContent:""))});

/* a simple group: one photo, options beside it */
function group(id,list,draw){let c=0;const box=$("#"+id+"-opts");
 const render=fade=>{const o=list[c];box.innerHTML=list.map((x,i)=>`<button type="button" role="radio" aria-checked="${i===c}" tabindex="${i===c?0:-1}" data-i="${i}">${x.c?`<i aria-hidden="true">${x.c.map(k=>`<u style="background:${k}"></u>`).join("")}</i>`:""}${esc(T(x.n))}</button>`).join("");
  if(!o.z)setImg($("#"+id+"-img"),o.img,o.a,fade);$("#"+id+"-h").textContent=T(o.h);$("#"+id+"-p").textContent=T(o.p);draw&&draw(o,fade)};
 box.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){c=+b.dataset.i;render(true);refocus("#"+id+"-opts",`[data-i="${c}"]`)}});arrows(box,"button");
 return{render,cur:()=>list[c]}}

const OCC=[
 {k:"ramadan",n:"Ramadan",img:"occasion_ramadan",a:"A deep teal box with a cut-paper crescent, dates, a glowing lantern and gold-rimmed tea glasses in the evening",h:"Calm, warm and made to share",p:"Boxes for the family table: dates, tea and a piece that stays in the house after the month ends.",l:["Stuffed dates","Lanterns","Tea glasses","Copper trays"],z:[[52,81,34,16],[67,62,16,36],[86,74,22,24],["home_craft",67,29,40,28]]},
 {k:"eid",n:"Eid",img:"occasion_eid",a:"A coral and yellow box of decorated biscuits and wrapped chocolates with envelopes and flowers on a striped cloth",h:"Bright colours and something sweet",p:"Joyful boxes for employees and their children, with envelopes for the Eid gift.",l:["Eid biscuits","Chocolate boxes","Gift envelopes","Candles"],z:[[38,53,22,38],[62,46,18,38],[21,72,28,34],["home_scent",29,51,28,22]]},
 {k:"national",n:"National Day",img:"occasion_national_day",a:"A green leather notebook, patterned coffee cups, a slim box and a green and white scarf on a terrace above a city",h:"Proud, modern and easy to wear",p:"Colours and patterns inspired by the country, on pieces people keep using after the day.",l:["Leather notebooks","Woven scarves","Arabic coffee cups","Polo shirts"],z:[[33,44,27,40],[77,72,44,30],[24,68,28,26],["wear_clothing",27,30,54,50]]},
 {k:"mother",n:"Mother's Day",img:"occasion_mothers_day",a:"A round pink box with a red ribbon, a poppy scarf, a candle, hand cream and a tea tin beside a vase of poppies",h:"Soft, personal and unhurried",p:"A thank-you to the mothers in your team or among your customers, in a box they will use again.",l:["Printed scarves","Candles","Hand cream","Tea tins"],z:[[49,41,20,24],["home_scent",29,51,28,22],[63,43,12,26],[69,54,16,20]]},
 {k:"graduation",n:"Graduation",img:"occasion_graduation",a:"A navy document holder, a pen in a case, a passport cover, a medal and a canvas tote for a university in a library",h:"A day worth marking",p:"For universities, schools and training programmes, with each graduate's own name.",l:["Document holders","Medals","Passport covers","Canvas totes"],z:[[29,55,44,50],[66,81,26,14],[50,65,17,28],[75,52,42,58]]},
 {k:"yearend",n:"Year end",img:"occasion_year_end",a:"A star-covered diary, a mountain wall calendar, a red knitted throw, a mug and a candle beside a frosted window",h:"Say thank you before the new year",p:"Diaries and calendars start the next year with your name. A warm throw or a candle makes it personal.",l:["Diaries","Wall calendars","Cotton throws","Ceramic mugs"],z:[[43,46,27,44],[32,77,64,42],[77,55,46,40],[69,75,20,24]]}
];
const OZ=ProductZoom({img:"#o-img",list:"#o-l",src:k=>PTP.src(k),stage:".cg-pick"});
const O=group("o",OCC,(o,fade)=>{OZ.show({key:"img/cg/"+o.img+".webp",alt:o.a,name:o.n,names:o.l,z:o.z.map(spot)},fade);$("#o-go").dataset.occ=o.k});
$("#o-go").addEventListener("click",()=>{const b=$("#o-l [aria-pressed=true]");note(T(O.cur().n)+(b?": "+b.textContent:""))});
const COMP=[
 {n:"A bank",c:["#12352A","#C9A24A"],img:"brand_bank",a:"A dark green notebook, mug, card holder and gift box with fine gold lines for Meridia Bank",h:"Quiet and confident",p:"One deep green and fine gold lines. The detail does the talking, and the logo stays small."},
 {n:"A start-up",c:["#1F2C6B","#FF5A1F"],img:"brand_startup",a:"A navy notebook, mug, card holder and gift box with orange, blue and white 3D shapes for Zoplo",h:"Playful and hard to ignore",p:"Big shapes and strong colour. A gift people photograph and post."},
 {n:"A clinic",c:["#A9DCC8","#F0806A"],img:"brand_clinic",a:"A mint notebook, white mug, card holder and gift box with watercolour flowers for Clarisa Clinics",h:"Gentle and clean",p:"Soft watercolour flowers on white and mint. Friendly, and still professional."},
 {n:"A festival",c:["#111111","#F6D10A"],img:"brand_festival",a:"A black notebook, mug, card holder and gift box with torn yellow and red paper shapes for Beat City",h:"Loud on purpose",p:"Torn paper, dots and heavy letters. The gift looks like the event itself."}
];
const C4=group("f",COMP);

/* gift box builder */
const SET=[
 {n:"Welcome Box",img:"set_welcome",occ:"new",a:"An open orange box with a notebook, a cotton tote, a leather tag, a ceramic mug and a welcome card on a blue desk",w:"Hardcover notebook, cotton tote bag, leather luggage tag, handmade ceramic mug and welcome card.",f:["foil","print","engraving","embossing","embroidery"]},
 {n:"Ramadan and Eid",img:"set_ramadan_eid",occ:"ramadan",a:"An open dark red box with a gold star pattern, stuffed dates, honey, tea, a ceramic dish and a card on a carved table",w:"Stuffed dates, honey, herbal tea, handmade ceramic dish and greeting card.",f:["foil","print","embossing"]},
 {n:"VIP Client",img:"set_vip",occ:"vip",a:"A wooden box lined in dark blue with a leather wallet, a glass paperweight, a copper tray and a card",w:"Leather wallet, blown glass paperweight, hammered copper tray and foil-printed card.",f:["foil","embossing","engraving","print"]},
 {n:"Event Pack",img:"set_event",occ:"event",a:"A canvas tote with green sound wave artwork, a notebook, a badge, a pin, a small award and a pouch in an exhibition hall",w:"Canvas tote, notebook, badge on a lanyard, enamel pin, small acrylic award and pouch. The lanyard and pin are usually imported.",f:["print","embroidery","engraving","foil","embossing"]}
];
const BOX=[
 {k:"magnetic",n:"Magnetic box",img:"box_magnetic",a:"A closed magnetic box with leaf artwork and a wide green ribbon on a white shelf",w:"A strong box with a magnet lid and a ribbon."},
 {k:"drawer",n:"Drawer box",img:"box_drawer",a:"A drawer box with leaf artwork, pulled a little open by a green fabric tab",w:"Slides open with a fabric tab."},
 {k:"wood",n:"Wooden box",img:"box_wood",a:"An olive wood box with coloured leaf artwork carved into the lid",w:"Engraved olive wood that stays in the house."},
 {k:"fabric",n:"Fabric wrap",img:"box_fabric",a:"A box wrapped in cotton printed with leaves and tied with a cloth knot and a name tag",w:"Printed cotton tied by hand, and used again as a scarf or cover."}
];
const FIN=[
 {k:"foil",n:"Foil",img:"method_foil",a:"Close-up of a gold foil sun and the name Aurinelle on a textured blue box",w:"Metallic foil on the box, the card and the notebook."},
 {k:"print",n:"Full-colour print",img:"method_print",a:"Close-up of a mug printed all round with clownfish and coral for a brand called Coraline Bay",w:"Your artwork in full colour on the box and the pieces inside."},
 {k:"engraving",n:"Engraving",img:"method_engraving",a:"Close-up of the name Solenne and a wave border engraved in olive wood",w:"A permanent mark in wood, leather, metal or acrylic."},
 {k:"embossing",n:"Embossing",img:"method_embossing",a:"Close-up of the name Harbour 9 pressed deep into stitched red leather",w:"Your logo pressed into leather or thick card, with no ink."},
 {k:"embroidery",n:"Embroidery",img:"method_embroidery",a:"Close-up of a colourful embroidered parrot and the name Tayra on a white cotton cap",w:"Your logo in thread on the cotton pieces."}
];
const B={s:0,b:0,f:0,v:"s"};
const fits=x=>SET[B.s].f.includes(x.k)||(x.k==="engraving"&&BOX[B.b].k==="wood")||(x.k==="embroidery"&&BOX[B.b].k==="fabric");
let NAMES=[];
const opt=(l,c,d)=>l.map((x,i)=>`<button type="button" role="radio" aria-checked="${i===c}" tabindex="${i===c?0:-1}" data-i="${i}"${d&&!d(x)?" disabled":""}>${esc(T(x.n))}</button>`).join("");
function rows(){return[[T("Gift set"),T(SET[B.s].n)],[T("Box"),T(BOX[B.b].n)],[T("Finish"),T(FIN[B.f].n)],[T("Names"),NAMES.length?String(NAMES.length):T("No names yet")]]}
function renderB(fade){
 if(!fits(FIN[B.f]))B.f=FIN.findIndex(fits);
 $("#b-set").innerHTML=opt(SET,B.s);$("#b-box").innerHTML=opt(BOX,B.b);$("#b-fin").innerHTML=opt(FIN,B.f,fits);
 $("#b-in").textContent=T(SET[B.s].w);
 $("#b-fn").textContent=T(FIN[B.f].w)+(FIN.every(fits)?"":" "+T("Finishes in grey do not suit the pieces in this set."));
 const cur={s:SET[B.s],b:BOX[B.b],f:FIN[B.f]},c=cur[B.v];
 setImg($("#b-img"),c.img,c.a,fade);
 $("#b-cap").innerHTML=`<b>${esc(T(c.n))}.</b> <span>${esc(T(c.w))}</span>`;
 $("#b-trio").innerHTML=["s","b","f"].map(k=>`<button type="button" data-v="${k}" aria-pressed="${k===B.v}"><span><img src="${I(cur[k].img)}" alt="" width="1200" height="960"></span>${esc(T(cur[k].n))}</button>`).join("");
 $("#b-sum").innerHTML=rows().map(r=>`<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("");
 $("#b-go").dataset.occ=SET[B.s].occ;$("#b-ok").textContent="";$("#b-txt").hidden=true;
}
[["#b-set","s"],["#b-box","b"],["#b-fin","f"]].forEach(([id,k])=>{$(id).addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b&&!b.disabled){B[k]=+b.dataset.i;B.v=k;renderB(true);refocus(id,`[data-i="${B[k]}"]`)}});arrows($(id),"button")});
$("#b-trio").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b){B.v=b.dataset.v;renderB(true);refocus("#b-trio",`[data-v="${B.v}"]`)}});
function names(){
 NAMES=$("#b-nm").value.split(/[\n,;،؛]+/).map(s=>s.trim()).filter(Boolean);
 const long=NAMES.reduce((a,b)=>[...b].length>[...a].length?b:a,""),n=[...long].length;
 $("#b-tr").hidden=!NAMES.length;$("#b-tag").textContent=long;$("#b-tag").style.fontSize=(n<=10?28:n<=16?23:n<=24?18:15)+"px";
 const dup=NAMES.length-new Set(NAMES).size;
 $("#b-nt").textContent=!NAMES.length?"":T("Longest name")+": "+n+" "+T("characters")+". "+(n>24?T("This one is long. We may suggest two lines or a smaller letter."):T("Fits on one line."))+(dup?" "+T("Some names appear more than once. Please check your list."):"");
}
$("#b-nm").addEventListener("input",()=>{names();renderB()});
const summary=()=>T("Your gift box")+"\n"+rows().map(r=>r[0]+": "+r[1]).join("\n")+"\n"+T(SET[B.s].w);
$("#b-copy").addEventListener("click",()=>{const t=summary(),x=$("#b-txt");
 const ok=()=>{$("#b-ok").textContent=T("Copied. Paste it into an email or WhatsApp message.")};
 const manual=()=>{x.value=t;x.hidden=false;x.focus();x.select();let c=false;try{c=document.execCommand("copy")}catch(e){}c?ok():$("#b-ok").textContent=T("Copy the text below and send it to your manager.")};
 navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(ok,manual):manual()});
$("#b-go").addEventListener("click",()=>{note(summary());kind(1)});

/* Egypt or abroad */
const WH={eg:{d:"1 to 2 days",s:"Usual delivery time after production, inside Egypt.",l:["To your office, warehouse or event","Mix Egyptian and imported gifts freely","Prices in Egyptian pounds"]},
 out:{d:"3 to 5 days",s:"Usual delivery time after production, outside Egypt.",l:["We prepare the export papers and the certificate of origin","We check food, battery and duty rules for your country first","0% duty in the Gulf, the EU and the UK when the origin rules are met"]}};
let W="eg";
function renderW(){$$("#w-seg button").forEach(b=>{const on=b.dataset.w===W;b.setAttribute("aria-checked",on);b.tabIndex=on?0:-1});$("#w-d").textContent=T(WH[W].d);$("#w-s").textContent=T(WH[W].s);$("#w-l").innerHTML=WH[W].l.map(x=>`<li>${esc(T(x))}</li>`).join("")}
$("#w-seg").addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(b){W=b.dataset.w;renderW();b.focus({preventScroll:true})}});arrows($("#w-seg"),"button");

/* form */
const OL=[["new","New employees"],["vip","VIP clients"],["event","Event or conference"],...OCC.map(o=>[o.k,o.n]),["year","A yearly plan"],["other","Other"]];
function renderSel(){const s=$("#f-occ"),v=s.value;s.innerHTML=OL.map(o=>`<option value="${o[0]}">${esc(T(o[1]))}</option>`).join("");if(v)s.value=v}
function note(t){$("#f-msg").value=t}
const kind=i=>$$(".mstart button").forEach((x,j)=>x.setAttribute("aria-checked",i===j));
$$(".mstart button").forEach((b,i)=>b.addEventListener("click",()=>kind(i)));
document.addEventListener("click",e=>{const a=e.target.closest("a[data-occ]");if(a)$("#f-occ").value=a.dataset.occ});

function all(){renderX();O.render();C4.render();names();renderB();renderW();renderSel()}
all();window.addEventListener("pt:lang",all);

const form=$("#form"),dlg=$("#sign");
form.addEventListener("submit",e=>{e.preventDefault();let ok=true;
 ["f-name","f-contact","f-co"].forEach(id=>{const el=$("#"+id),bad=!el.value.trim();el.closest(".fld").classList.toggle("bad",bad);if(bad&&ok){el.focus();ok=false}});
 if(!ok)return;const c=$("#f-contact").value;if(c.includes("@"))$("#sg-mail").value=c;
 $("#sg-form").style.display="";$("#sg-done").classList.remove("on");dlg.showModal()});
$("#sg-x").addEventListener("click",()=>dlg.close());
$("#sg-form").addEventListener("submit",e=>{const m=$("#sg-mail");e.preventDefault();if(!m.checkValidity()){m.focus();return}$("#sg-form").style.display="none";$("#sg-done").classList.add("on");form.reset();renderSel()});
$("#sg-ok").addEventListener("click",()=>dlg.close());
const mbar=$("#mbar");if(mbar)new IntersectionObserver(es=>es.forEach(en=>mbar.classList.toggle("hide",en.isIntersecting)),{threshold:.15}).observe($("#start"));
})();
