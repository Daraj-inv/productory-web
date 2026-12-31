/* Arabic for ready-products.html and ready-type.html only.
   Loaded after ar.js and ar-items.js by i18n.js, only when Arabic is on. Names of categories, types and products come
   from ar-items.js (tools/ready/tree.txt, tree.py, finished.py and more.py); this file holds the fixed text and the search. */
(function(){
var A=window.PT_AR=window.PT_AR||{},D=window.RP_DATA;

/* fixed text on both pages */
var T={
/* furniture: the materials the client can change (furn.js) */
"Change the materials": "غيّر الخامات", "As in the photo": "كما في الصورة", "Fabric colour": "لون القماش", "Choose the wood": "اختر الخشب", "Choose the leather": "اختر الجلد", "Choose the colour of the fabric": "اختر لون القماش", "Choose the metal": "اختر المعدن", "The photo shows the tone. We send you a real sample of the material before production.": "الصورة توضّح درجة اللون. نرسل لك عيّنة حقيقية من الخامة قبل التصنيع.", "Loading the materials…": "جارٍ تحميل الخامات…", "The materials did not load. Close this and try again.": "لم يتم تحميل الخامات. أغلق هذه النافذة وحاول مرة أخرى.", "Natural oak": "بلوط طبيعي", "White oak": "بلوط أبيض", "Smoked oak": "بلوط مدخّن", "Red oak": "بلوط أحمر", "American walnut": "جوز أمريكي", "European walnut": "جوز أوروبي", "Natural beech": "زان طبيعي", "Steamed beech": "زان مبخّر", "Ash": "خشب الدردار", "Maple": "خشب القيقب", "Birch": "خشب البتولا", "Pine": "خشب الصنوبر", "Red pine": "صنوبر أحمر", "Spruce": "خشب التنوب", "Cedar": "خشب الأرز", "Larch": "خشب اللاركس", "Teak": "خشب التيك", "Weathered teak": "تيك رمادي معتّق", "Iroko": "خشب الإيروكو", "Mahogany": "ماهوجني", "Sapele": "خشب السابيلي", "Cherry": "خشب الكرز", "Acacia": "خشب السنط", "Sheesham": "خشب السرسوع", "Mango wood": "خشب المانجو", "Rubberwood": "خشب المطاط", "Sycamore": "خشب الجميز الأوروبي", "Wenge": "خشب الوينج", "Ebony": "خشب الأبنوس", "Rosewood": "خشب الورد", "Light grey stain": "صبغة رمادي فاتح", "Dark grey stain": "صبغة رمادي غامق", "Black stain": "صبغة سوداء", "White wash": "صبغة بيضاء خفيفة", "Honey stain": "صبغة عسلية", "Walnut stain": "صبغة لون الجوز", "Mahogany stain": "صبغة لون الماهوجني", "Wenge stain": "صبغة لون الوينج", "Navy stain": "صبغة كحلية", "Forest green stain": "صبغة أخضر غامق", "Terracotta stain": "صبغة طوبية", "Oiled oak": "بلوط بالزيت الطبيعي", "White paint, open grain": "دهان أبيض مع ظهور عروق الخشب", "Black": "أسود", "White": "أبيض", "Cognac": "كونياك", "Dark brown": "بني غامق", "Cream": "كريمي", "Forest green": "أخضر غامق", "Navy": "كحلي", "Burgundy": "نبيتي", "Brushed brass": "نحاس أصفر مصقول بخطوط", "Aged brass": "نحاس أصفر معتّق", "Satin gold": "ذهبي مطفي", "Brushed steel": "ستانلس مصقول بخطوط", "Brushed copper": "نحاس أحمر مصقول بخطوط", "Dark bronze": "برونز غامق", "Sand": "رملي", "Camel": "جملي", "Terracotta": "طوبي", "Rust": "صدئي", "Blush": "وردي هادئ", "Mustard": "خردلي", "Olive": "زيتوني", "Sage": "أخضر مريمية", "Teal": "أزرق مخضر", "Sky blue": "أزرق سماوي", "Royal blue": "أزرق ملكي", "Light grey": "رمادي فاتح", "Charcoal": "رمادي فحمي", "Chocolate": "بني شوكولاتة",
"Shirts":"قمصان","Bomber jackets":"جاكيتات بومبر","Denim jackets":"جاكيتات جينز",
"<a href=\"index.html\">Home</a> / Ready Catalogue":"<a href=\"index.html\">الرئيسية</a> / كتالوج المنتجات الجاهزة",
"Ready <span class=\"grad\">Catalogue</span>":"كتالوج <span class=\"grad\">المنتجات الجاهزة</span>",
"Finished, beautifully made products from our partner factories in Egypt. <b>Pick what you like, add your brand, and order in volume.</b>":"منتجات جاهزة ومتقنة الصنع من مصانعنا الشريكة في مصر. <b>اختر ما يعجبك، وأضف علامتك، واطلب بالكميات التي تحتاجها.</b>",
"What are you looking for?":"عمّ تبحث؟",
"Try towels, abaya, coffee cups or sofa":"جرّب: مناشف، عباية، أكواب قهوة، كنب",
"Your own account manager":"مدير حساب خاص بك","Fixed quote":"عرض سعر ثابت","WhatsApp reply in 24h":"رد على واتساب خلال 24 ساعة","Sample before production":"عينة قبل الإنتاج",
"Categories":"الأقسام","Jump to a category":"انتقل إلى قسم","Browse by category":"تصفّح حسب القسم","Everything, at a glance":"كل المنتجات في نظرة واحدة",
"32 categories and more than 2,300 finished products. Open one and pick what you like.":"32 قسمًا وأكثر من 2,300 منتج جاهز. افتح أي قسم واختر ما يعجبك.",
"Shop by business":"تسوّق حسب نشاطك","Built for your kind of business":"منتجات تناسب نشاطك",
"Choose your business and we show only the products it orders again and again.":"اختر نشاطك لنعرض لك المنتجات التي يتكرر طلبها فيه فقط.",
"Product number":"رقم المنتج","Show all categories":"عرض كل الأقسام","All":"الكل","See all":"عرض الكل","See all kinds":"كل الأنواع","Choose a kind":"اختر النوع","See all products":"عرض كل المنتجات","By material":"حسب الخامة","Subcategories":"الأقسام الفرعية","Ready Catalogue":"كتالوج المنتجات الجاهزة",
"Type":"النوع","Material":"الخامة","For":"الفئة","Specifications":"المواصفات","Price on request":"السعر عند الطلب",
"Add the ones you like to your request, and we put your brand on them.":"أضف ما يعجبك إلى طلبك، ونحن نضع عليه علامتك.",
"Nothing here yet. Tell us what you need and we will find it.":"لا توجد نتائج حتى الآن. أخبرنا بما تحتاجه وسنجده لك.",
"Starter kits":"أطقم البداية","Start with a full kit":"ابدأ بطقم كامل",
"Ready combinations for common businesses. Add a whole kit to your request in one click, then change anything.":"مجموعات جاهزة لأكثر الأنشطة شيوعًا. أضف الطقم كاملًا إلى طلبك بضغطة واحدة، ثم عدّل فيه كما تشاء.",
"Add the whole kit":"أضف الطقم كاملًا",
"How ordering works":"كيف تطلب","From pick to delivery":"من الاختيار حتى التسليم",
"You always see a sample before production, and your price is fixed before we start.":"ترى دائمًا عينة قبل الإنتاج، ونثبّت السعر معك قبل أن نبدأ.",
"Pick and brand":"اختر وأضف علامتك","Choose products, colours, your logo and packaging.":"اختر المنتجات والألوان والشعار والتغليف.",
"Approve the sample":"اعتمد العينة","You receive a real sample in 5 to 14 days and a fixed price.":"تصلك عينة حقيقية خلال 5 إلى 14 يومًا مع سعر ثابت.",
"Track production":"تابع الإنتاج","Follow every step in your dashboard, with QC photos before shipping.":"تابع كل خطوة من لوحة التحكم، مع صور فحص الجودة قبل الشحن.",
"Deliver and reorder":"استلم وأعد الطلب","Door to door in Egypt, the Gulf and worldwide. Reorder in one click.":"توصيل حتى الباب في مصر والخليج وحول العالم. وأعد الطلب بضغطة واحدة.",
"Need something made to your design?":"تريد منتجًا بتصميمك؟",
"Tell us your idea, a photo or a sample. We find the right factory and make it under your brand.":"أرسل لنا فكرتك أو صورة أو عينة، ونحن نجد المصنع المناسب ونصنع المنتج بعلامتك.",
"Your request":"طلبك",
"One request, one reply. Your account manager answers on WhatsApp within 24 hours with your options and prices.":"أرسل كل اختياراتك في طلب واحد، ويرد عليك مدير حسابك على واتساب خلال 24 ساعة بالخيارات والأسعار.",
"Send request":"أرسل الطلب","Clear":"مسح الكل","Remove":"حذف","Added to your request":"أُضيف إلى طلبك",
"Who it is for":"الفئة",
"Add to request":"أضف إلى الطلب","Added":"أُضيف","Add your logo":"أضف شعارك","From":"يبدأ من\u00a0","Weight":"الوزن","Best for":"يناسب","per piece":"للقطعة",
"Prices are sample \"From\" prices for large orders. Your final price depends on material, quantity and branding method, and we compare up to 5 factory quotes for every product. Minimum order is confirmed with your offer.":"الأسعار المعروضة أمثلة لأقل سعر في الطلبات الكبيرة. ويتحدد سعرك النهائي حسب الخامة والكمية وطريقة إضافة علامتك، ونقارن لك حتى 5 عروض من المصانع لكل منتج. ونؤكد لك الحد الأدنى للطلب مع عرض السعر.",
"Men":"رجالي","Women":"نسائي","Kids":"أطفال","Baby":"مواليد","Unisex":"للجنسين","Talk to Us":"تحدث معنا","Send Your Request":"أرسل طلبك","Design Your Own":"صمّم بنفسك",
"per pair":"للزوج","per box":"للعلبة","per pack":"للعبوة","per metre":"للمتر","per litre":"للتر","per m²":"للمتر المربع",
"See it larger":"عرض الصورة أكبر","Close":"إغلاق","Product":"المنتج","Similar products":"منتجات مشابهة","Your logo, colours and packaging":"شعارك وألوانك وتغليفك",
/* page titles */
"Ready Catalogue: finished products ready for your brand | Productory":"كتالوج المنتجات الجاهزة لتحمل علامتك | Productory"
};
Object.keys(T).forEach(function(k){A[k]=T[k]});

/* Arabic counting: 1, 2, 3-10 and 11+ each take a different form */
function count(n,one,two,few,many,hundred){var r=n%100;return n===0?"0 "+hundred:n===1?one:n===2?two:r>=3&&r<=10?n+" "+few:r>=11?n+" "+many:n+" "+hundred}
for(var i=0;i<=D.q;i++)A[i+(i===1?" product":" products")]=count(i,"منتج واحد","منتجان","منتجات","منتجًا","منتج");
for(i=0;i<=500;i++)A[i+" types"]=count(i,"نوع واحد","نوعان","أنواع","نوعًا","نوع");

/* search in Arabic: ignore hamza and vowel marks, "ال" and common endings */
function fold(s){return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")}
function stem(w){if(/^ال/.test(w)&&w.length>4)w=w.slice(2);if(w.length>4)w=w.replace(/(ات|ين|ون)$/,"");if(w.length>3)w=w.replace(/ه$/,"");return w}
function words(l){return " "+fold(l.join(" ")).split(/[\s،]+/).map(function(w){return w.replace(/^و?ال/,"")}).join(" ")}
var W=window.RP_AR_WORDS||{};
window.RP_AR={
  name:function(t){return " "+A[t.n]},
  match:function(t,q){
    if(!t.ha)t.ha=words([A[t.n],W[t.s]||"",A[t.sub.n],A[t.cat.n]]);
    if(window.RP_ITEMS&&!t.hi)t.hi=words(t.i.map(function(i){return A[RP_ITEMS[i][1]]||""}));
    var h=t.ha+(t.hi||"");
    return fold(q).split(/[\s،]+/).filter(Boolean).every(function(w){return h.indexOf(" "+stem(w))>=0||h.indexOf(" و"+stem(w))>=0})}
};

/* browser tab title */
function title(){var t=document.title,ar=window.PT_lang&&PT_lang()==="ar",m=/^(.+): finished products \| Productory$/.exec(t);
  if(ar){var v=A[t]||(m&&A[m[1]]?A[m[1]]+": منتجات جاهزة | Productory":"");if(v){title.en=t;document.title=v}}
  else if(title.en)document.title=title.en}
window.addEventListener("pt:lang",title);title();
var te=document.querySelector("title");if(te&&window.MutationObserver)new MutationObserver(function(){if(/[A-Za-z]: finished/.test(document.title)&&window.PT_lang&&PT_lang()==="ar")title()}).observe(te,{childList:true});
})();
