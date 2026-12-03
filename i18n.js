/* Productory: English / Arabic toggle. Maps CSS selectors to Arabic HTML; English is read from the page itself. */
(function(){
var AR={
 /* shared */
 '.links a[href="#industries"],.links a[href="index.html#industries"]':'الصناعات',
 '.links a[href="#brand"]':'علامتك',
 '.links a[href="#journey"]':'كيف نعمل',
 '.links a[href="#dashboard"],.links a[href="index.html#dashboard"]':'لوحة التحكم',
 '.links a.hubl':'Productory Hub',
 '.links a[href="#services"],.links a[href="index.html#services"]':'الخدمات',
 '.links a[href="#egypt"],.links a[href="index.html#egypt"]':'لماذا مصر',
 '#navquote':'اطلب عرض سعر',
 '.logo small':'تصميم · توريد · تصنيع',
 /* home */
 '.hero .badge':'<span>صنع في مصر</span>شريكك من الفكرة حتى التسليم',
 '.hero h1':'احلم بها.<br><span class="grad">ونحن نصنعها.</span>',
 '.hero .lead':'أثاث، ملابس، إلكترونيات، تغليف، تجميل، أغذية والمزيد. <b>أخبرنا بالمنتج.</b> نختار المصنع المناسب، ونصنعه باسم علامتك، ونشحنه حتى بابك.',
 '#q@placeholder':'ماذا تريد أن تصنع؟',
 '.try>span':'جرّب:',
 '.ind h2':'مهما كان ما تبيعه، <span class="grad">نستطيع تصنيعه.</span>',
 '#brand .shead h2':'اكتب اسمك. <span class="grad">وشاهده على المنتج.</span>',
 '#dashboard .shead h2':'كل طلب وكل تكلفة <span class="grad">في مكان واحد.</span>',
 '[data-i18n="hub.k"]':'Productory Hub · ذكاء الأسواق',
 '[data-i18n-html="hub.h"]':'اعرف أين يُباع منتجك. <span class="grad">ثم اصنعه في مصر.</span>',
 '[data-i18n="hub.p"]':'الطلب على الاستيراد، النمو، الرسوم الجمركية والمناقصات المفتوحة لأي منتج، مع ملخص بالذكاء الاصطناعي ومقارنة تكلفة الوصول من مصر. مجانًا لكل عميل.',
 '[data-i18n="hub.cta"]':'افتح Productory Hub ←',
 '[data-i18n="sig.k"]':'حصريًا في Productory',
 '[data-i18n-html="sig.h"]':'سبع مزايا <span class="grad">لا يقدمها لك أي مصنع.</span>',
 '[data-i18n="sig.p"]':'موجودة في كل طلب وكل حساب عميل. اختر واحدة وجربها.',
 '#services .shead h2':'أربع طرق <span class="grad">للعمل معنا.</span>',
 '#egypt .shead h2':'اصنع في مصر. <span class="grad">وبِع في ثلاث قارات.</span>',
 '.quote h2':'أخبرنا ماذا تريد أن تصنع.',
 /* hub */
 '.mi-hero h1':'اعرف أين يُباع منتجك.<br><span class="grad">ثم اصنعه في مصر.</span>',
 '.mi-hero .lead':'الطلب على الاستيراد، النمو، الرسوم الجمركية والمناقصات المفتوحة لأي منتج في شاشة واحدة، مع ملخص بالذكاء الاصطناعي ومقارنة تكلفة الوصول من مصر.',
 '#analyse':'✦ حلّل بالذكاء الاصطناعي',
 '.cta-band h2':'جاهز للبيع في هذا السوق؟'
};
var orig={};
function apply(lang){
  var ar=lang==='ar';
  document.documentElement.lang=ar?'ar':'en';
  document.documentElement.dir=ar?'rtl':'ltr';
  Object.keys(AR).forEach(function(k){
    var attr=null,sel=k;var at=k.indexOf('@');if(at>0){sel=k.slice(0,at);attr=k.slice(at+1)}
    document.querySelectorAll(sel).forEach(function(el,i){
      var id=k+'#'+i;
      if(!(id in orig))orig[id]=attr?el.getAttribute(attr):el.innerHTML;
      var v=ar?AR[k]:orig[id];
      if(attr)el.setAttribute(attr,v);else el.innerHTML=v;
    });
  });
  document.querySelectorAll('.lang').forEach(function(b){b.textContent=ar?'English':'عربي';b.setAttribute('aria-label',ar?'Switch to English':'التبديل إلى العربية')});
  try{localStorage.setItem('productory-lang',lang)}catch(e){}
  window.dispatchEvent(new Event('resize'));
}
document.addEventListener('click',function(e){var b=e.target.closest('.lang');if(!b)return;apply(document.documentElement.lang==='ar'?'en':'ar')});
var saved='en';try{saved=localStorage.getItem('productory-lang')||'en'}catch(e){}
if(saved==='ar')apply('ar');
})();
