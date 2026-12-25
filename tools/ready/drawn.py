"""Finished products drawn by the Studio: a design of our library on a real product (tools/dyo/render.js), in img/rd/<Studio id>.webp.
They fill the Ready Catalogue types with more choice. In tree.txt the rule S:<shelf of tools/dyo/tree.js> brings the products of a shelf.
New ones: render, then python3 tools/ready/drawn.py <render folder> (makes the photos and drawn.json), then build.py."""
import json,os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
# design (key in tools/dyo/recipes.js) = English|Arabic, written after the name of the product
D={}
for l in """r1_33=blue bloom print|بنقشة ورد أزرق
r2_16=garden rose print|بنقشة ورد الحديقة
r2_12=blue floral print|بنقشة زهور زرقاء
r1_34=peony print|بنقشة فاوانيا
d3_99=retro flower print|بنقشة زهور ريترو
r3_3=poppy print|بنقشة خشخاش أحمر
r2_45=red rose print|بنقشة ورد أحمر
r1_35=vintage vine print|بنقشة نباتية كلاسيكية
r2_27=peach rose print|بنقشة ورد خوخي
d9_17=wildflower print|بنقشة زهور برية
r2_50=black and gold flowers|بزهور ذهبية على أسود
r2_13=golden tulip print|بنقشة توليب ذهبي
r3_2=daisy print|بنقشة أقحوان
d9_44=blue bird print|بنقشة طيور زرقاء
r4_17=sage tonal flowers|بزهور هادئة خضراء
r2_02=willow leaf print|بنقشة أوراق الصفصاف
r4_47=navy sprig print|بنقشة أغصان على كحلي
r2_48=sage sprig print|بنقشة أغصان على أخضر هادئ
r4_18=blush blossom print|بنقشة زهور وردي هادئ
r2_14=herb print|بنقشة أعشاب
d9_42=green botanical print|بنقشة نباتات خضراء
r4_20=navy leaf print|بنقشة أوراق كحلي
d9_97=gold wave pattern|بنقشة موج ذهبي
r1_04=art deco pattern|بنقشة آرت ديكو
d9_31=emerald art deco pattern|بنقشة آرت ديكو زمردي
r1_11=gold star lattice|بنقشة نجوم ذهبية متشابكة
d10_35=navy and gold stars|بنجوم ذهبية على كحلي
d9_74=lantern pattern|بنقشة فوانيس
d7_96=gold fan pattern|بنقشة مراوح ذهبية
r2_43=navy lantern pattern|بنقشة فوانيس على كحلي
d10_27=gold rosette pattern|بنقشة دوائر ذهبية
r2_33=gold lattice pattern|بنقشة شبكية ذهبية
r2_49=gold sparkle pattern|بنقشة لمعة ذهبية
d10_39=gold stripe pattern|بخطوط ذهبية
d10_1=terracotta star tile|بنقشة بلاط نجوم تراكوتا
d10_6=blue star tile|بنقشة بلاط نجوم زرقاء
d9_36=teal zellige pattern|بنقشة زليج أخضر مزرق
d9_45=green arabesque pattern|بنقشة أرابيسك أخضر
r1_49=lotus medallion pattern|بنقشة لوتس
d10_24=navy star tile|بنقشة بلاط نجوم على كحلي
r1_50=medallion pattern|بنقشة ميدالية شرقية
d10_9=green and gold tile|بنقشة بلاط أخضر وذهبي
d10_30=folk rosette pattern|بنقشة وردات تراثية
r3_1=coral cut-out print|بنقشة مرجان ملوّن
r1_43=arch print|بنقشة أقواس
d9_30=leaf cut-out print|بنقشة أوراق ملوّنة
d9_13=terracotta line print|بنقشة خطوط تراكوتا
d9_26=colour block print|بنقشة هندسية ملوّنة
d9_67=red and blue curves|بمنحنيات حمراء وزرقاء
r1_32=blue tie-dye|بنقشة تاي داي أزرق
d7_98=terracotta fan print|بنقشة مراوح تراكوتا
d9_53=rainbow animal print|بنقشة حيوانات ملوّنة
r3_46=rainbow sky print|بنقشة قوس قزح
d9_56=road map print|بنقشة طرق وسيارات
r1_15=woodland print|بنقشة حيوانات الغابة
d9_25=butterfly print|بنقشة فراشات
d9_24=desert cactus print|بنقشة صبار
r3_41=fruit print|بنقشة فواكه
d9_72=watermelon print|بنقشة بطيخ
d9_81=sailboat print|بنقشة مراكب
d2_97=lemon print|بنقشة ليمون
d9_66=hibiscus print|بنقشة كركديه
d9_23=great wave print|بنقشة أمواج
d9_21=lemon grove print|بنقشة ليمون وأوراق
d9_68=teal wave print|بنقشة موج أخضر مزرق
d9_61=fine stripes|بخطوط رفيعة
r1_24=blue gingham|بكاروهات أزرق
d9_47=tartan check|بكاروهات اسكتلندي
r1_36=painted stripes|بخطوط مرسومة
r2_39=navy star print|بنقشة نجوم على كحلي
r2_30=navy flower dots|بزهور صغيرة على كحلي
d11_28=navy dot print|بنقاط على كحلي
d11_44=navy night sky print|بنقشة سماء ليلية
r1_45=toile print|بنقشة مناظر كلاسيكية
d9_69=pizza print|بنقشة بيتزا
r1_09=black circle print|بدوائر سوداء
d9_33=rainbow arch print|بنقشة أقواس ريترو
d9_82=folk stripe pattern|بنقشة تراثية
d9_4=warped check print|بمربعات متموجة
r1_31=baroque pattern|بنقشة باروك
d10_21=paisley pattern|بنقشة بيزلي
d9_38=brush stroke print|بنقشة ضربات فرشاة
d9_29=wave line print|بخطوط متموجة
d9_15=red spark print|بنقشة شرارات
r1_38=bandana patchwork|بنقشة باندانا
h1_98=woven check pattern|بنقشة مربعات منسوجة
d9_19=koi print|بنقشة أسماك كوي
d3_74=tiger print|برسمة نمر
y1_49=koi wave print|برسمة موجة وسمكة كوي
y2_39=palm sunset print|برسمة نخلة وغروب
y2_47=roaring tiger print|برسمة نمر قوي
d3_83=mountain club badge|بشعار جبال
y4_11=desert drive print|برسمة طريق صحراوي
y3_32=dragon print|برسمة تنين
y2_48=wave and moon print|برسمة موج وقمر
y1_37=felucca print|برسمة فلوكة
d3_87=hot air balloon print|برسمة منطاد
y2_27=sunset drift print|برسمة سيارة وغروب
y1_50=red sun and cranes|برسمة شمس وطيور
y4_20=coast drive print|برسمة طريق ساحلي
d3_86=compass emblem|بشعار بوصلة
y2_11=eagle print|برسمة نسر
c1_02=fennec fox print|برسمة ثعلب
c2_02=sleepy moon print|برسمة قمر
c1_35=capybara print|برسمة كابيبارا
c1_30=mango print|برسمة مانجو
c1_37=frog print|برسمة ضفدع
d3_73=rose print|برسمة وردة
w2_03=line-art face|برسم وجه بخط واحد
d2_89=line-art portrait|برسم بورتريه
d3_84=surf club badge|بشعار نادي أمواج
d3_02=harbour badge|بشعار ميناء
y4_24=motor club badge|بشعار نادي سيارات
d3_85=anchor emblem|بشعار مرساة
y3_21=wolf badge|بشعار ذئب
y1_28=sports crest|بشعار رياضي
y1_38=gold falcon emblem|بشعار صقر ذهبي
y1_25=gold laurel emblem|بشعار إكليل ذهبي
y3_25=owl emblem|بشعار بومة
d3_90=coffee club badge|بشعار قهوة
d2_58=workshop badge|بشعار ورشة
w2_21=desert arch print|برسمة صحراء
d7_43=tulip print|برسمة توليب
w2_26b=blue flower print|برسمة زهرة زرقاء
c1_29=watermelon friend print|برسمة بطيخة
y2_13=surfer print|برسمة راكب أمواج
y2_42=astronaut print|برسمة رائد فضاء
c1_06=cosy tea print|برسمة شاي
y2_45=coffee spark print|برسمة قهوة
y4_15=off-road badge|بشعار دفع رباعي""".split('\n'): k,v=l.split('=',1);D[k]=v.split('|')
# Studio names that do not say what the product is
N={"Men's plain jeans, any colour":"Men's white jeans",'One piece halter neck':'Halter neck swimsuit','Plain kitchen towel':'Kitchen towel','Plain bath towel':'Bath towel','Lilac and sky blue duvet cover':'Botanical duvet cover','Case with card pocket':'Case with card pocket','Mandarin collar':'Mandarin collar shirt','Formal short sleeve':'Formal short sleeve shirt','Spread collar':'Spread collar shirt','Short sleeve fitted':'Fitted short sleeve shirt','Short sleeve':'Short sleeve shirt','Oversized':'Oversized shirt','Sleeveless':'Sleeveless dress','Kids casual short sleeve':'Kids casual shirt','Satin look set':'Satin look pyjamas','Flannel set':'Flannel pyjamas','Short sleeve set':'Short sleeve pyjamas','Classic button set':'Classic pyjamas','Short sleeve button set':'Short pyjamas','Couple matching set':'Matching couple pyjamas','Cami shorts set':'Cami and shorts pyjamas','Modest pajama set':'Modest pyjamas','Kids short set':'Kids short pyjamas'}
NAR={"Men's plain jeans, any colour":'جينز رجالي أبيض','Plain kitchen towel':'منشفة مطبخ','Plain bath towel':'منشفة حمام','Lilac and sky blue duvet cover':'غطاء لحاف بنقشة نباتية','Oversized':'قميص واسع (أوفرسايز)','Sleeveless':'فستان بدون أكمام'}
COL={"#1C1B1A":"black|لون أسود","#1F2A44":"navy|لون كحلي","#1F4D3A":"forest green|لون أخضر داكن","#6B1F2E":"burgundy|لون نبيتي","#F3EBDD":"cream|لون كريمي","#B98A5A":"camel|لون جملي","#B5543A":"rust|لون طوبي","#9CAF94":"sage|لون أخضر هادئ","#DDB0A8":"blush|لون وردي هادئ","#A9C4DB":"sky blue|لون سماوي","#D9A441":"mustard|لون خردلي","#1F6F73":"teal|لون أخضر مزرق","#FFFFFF":"white|لون أبيض","#5B6036":"olive|لون زيتي","#1F49B8":"cobalt|لون أزرق ملكي","#B3261E":"red|لون أحمر","#A8ACAF":"grey|لون رمادي","#3A3D41":"charcoal|لون فحمي"}
SHELVES={"T-shirts","Shirts","Blouses","Hoodies","Sweatshirts","Jackets","Coats","Jeans & denim","Dresses","Pyjamas & nightwear","Baby wear","Kids wear","Socks & slippers","Abayas","Kaftans & jalabiyas","Thobes & men's wear","Hijabs & scarves","Gym & yoga wear","Team sportswear","Swimwear","Burkinis","Hotel uniforms","Restaurant & kitchen uniforms","Corporate wear","Medical uniforms","School uniforms","Security & service uniforms","Workwear & safety","Caps","Hats & beanies","Bags","Bedding","Towels","Blankets & throws","Cushions, curtains & table linen","Mugs","Bottles, tumblers & glasses","Phone cases"}
SKIP=set("""abaya-product-c-ab-07 socks-collectio-11 moroccan-modest-mr13 headwear-catalo-32 headwear-catalo-31 headwear-catalo-25 headwear-catalo-26 headwear-catalo-14 bags-catalogue-bags-03 bags-catalogue-bags-02 bags-catalogue-bags-01 bags-catalogue-bags-09 luxury-home-tex-h7-07 luxury-home-tex-h7-11 bags-catalogue-bags-29 bags-catalogue-bags-30 luxury-home-tex-h7-16 bags-catalogue-bags-25 uniform-catalog-r3 gym-burkini-marble gym-burkini-gradient gym-burkini-botanical gym-burkini-mosaic socks-collectio-08 hijab-e-commerc-23 blank-product-c-pr-08 productory-mobi-mobile-26""".split())
PRICED={"T-shirts":"tshirt","Shirts":"shirt","Blouses":"shirt","Hoodies":"hoodie","Sweatshirts":"sweatshirt","Jackets":"jacket","Coats":"jacket","Jeans & denim":"trousers","Dresses":"dress","Pyjamas & nightwear":"pyjama_set","Baby wear":"baby_bodysuit","Kids wear":"kids_set","Socks & slippers":"socks","Abayas":"abaya","Kaftans & jalabiyas":"abaya","Thobes & men's wear":"abaya","Hijabs & scarves":"hijab","Gym & yoga wear":"sports_top","Team sportswear":"sports_top","Swimwear":"burkini","Burkinis":"burkini","Hotel uniforms":"hotel_uniform","Restaurant & kitchen uniforms":"chef_jacket_apron","Corporate wear":"corporate_shirt","Medical uniforms":"medical_scrubs","School uniforms":"school_uniform","Security & service uniforms":"security_retail_uniform","Workwear & safety":"coverall","Caps":"cap","Hats & beanies":"cap","Bags":"tote","Bedding":"bed_linen","Towels":"towel","Blankets & throws":"blankets","Cushions, curtains & table linen":"cushions_throws","Mugs":"mugs_bottles","Bottles, tumblers & glasses":"mugs_bottles","Phone cases":"phone_tech"}
def load():
    """shelf -> [(photo, English, Arabic, who, type of the shelf)], photo = d:<Studio id>"""
    out={}
    for i,n,a,w,s,t in json.load(open(os.path.join(HERE,'drawn.json'),encoding='utf8')): out.setdefault(s,[]).append(('d:'+i,n,a,w,t))
    return out
if __name__=='__main__':
    import subprocess
    from PIL import Image
    src=sys.argv[1];os.makedirs('img/rd',exist_ok=True)
    who=json.loads(subprocess.check_output(['node','-e','''global.window={};require("./sv2-data.js");const g={};window.SV2.cats.forEach(c=>c.subs.forEach(s=>s.items.forEach(p=>g[p.id]=p.g||"")));
const fs=require("fs"),A={};for(const f of ["studio-ar.js","ar.js"]){delete window.PT_AR;(0,eval)(fs.readFileSync(f,"utf8"));Object.assign(A,window.PT_AR)};console.log(JSON.stringify([g,A]))'''],text=True))
    out=[];seen={};bad=set()
    for x in json.load(open('tools/dyo/jobs.json')):
        f=f'{src}/{x["id"]}'
        if x['cat'] not in SHELVES or x['id'] in SKIP or not os.path.exists(f+'.jpg'): continue
        j=json.load(open(f+'.json'));en=N.get(x['n'],x['n']);ar=NAR.get(x['n']) or who[1][x['n']];d=j['d'] if j['did'] else ''
        if d and d not in D: bad.add(d);continue
        c=COL.get(j['c'],'').split('|')
        if d: a,b=D[d]
        elif c[0]: a,b=c
        else: a=b=''
        base=(en,a)
        if base in seen and c[0] and d: a=c[0]+', '+a;b=c[1]+' '+b
        if (en,a) in seen: continue
        seen[en,a]=1
        w={'Men':'M','Women':'W','Kids':'K','Unisex':'U'}.get(who[0][x['id']],'')
        Image.open(f+'.jpg').convert('RGB').save(f'img/rd/{x["id"]}.webp',quality=66,method=6)
        out.append([x['id'],en+(', '+a if a else ''),ar+('، ' if b.startswith('لون') else ' ')+b if b else ar,w,x['cat'],x['type']])
    json.dump(out,open(os.path.join(HERE,'drawn.json'),'w'),ensure_ascii=False,indent=0);print(len(out),'products; designs without a name:',sorted(bad))
