"""Ready Catalogue tree: groups > categories (tree.txt "#") > subcategories ("##") > types (lines).
A type line is  English | Arabic | rule . Rules, separated by ";":
  D:door       every product of a door (price group) of finished.py / more.py
  Y:words      products whose English name holds these whole words ( =words exact name, words!door only that door )
  S:shelf/type:word  products drawn by the Studio (drawn.py): a shelf, one type of it, only names with a word (:-word leaves them out)
  @photo       one product, by its photo code
  N            no photo yet: the type stays hidden until it has products
"""
import os,re,json
HERE=os.path.dirname(os.path.abspath(__file__))
# group: English, Arabic, categories in order: id, English name in tree.txt, one line, its Arabic, photo of the tile
GROUPS=[
("home","Home & living","المنزل والمعيشة",[
 ("furniture","Furniture","Homes, offices, hotels, schools and gardens.","للمنازل والمكاتب والفنادق والمدارس والحدائق.","V24"),
 ("kitchen","Kitchen and Dining","Cookware, tools, tableware and storage.","أواني طهي وأدوات وأطقم سفرة وحفظ طعام.","rp:68"),
 ("appliances","Home Appliances","Small and large appliances for your label.","أجهزة صغيرة وكبيرة تحمل علامتك.","I34"),
 ("home-textiles","Home Textiles","Bedding, towels, blankets and curtains.","مفارش أسرّة ومناشف وبطاطين وستائر.","rp:49"),
 ("rugs","Carpets and Rugs","Handmade and machine-made, for homes, hotels and mosques.","يدوي وميكانيكي للبيوت والفنادق والمساجد.","rp:53"),
 ("decor","Home Decor and Scents","Vases, wall art, candles and diffusers.","مزهريات ولوحات وشموع ومعطرات.","rp:69"),
 ("modern-luxury","Modern Luxury Design","Sculptural furniture, lighting and objects in marble, burl, lacquer and bronze.","أثاث وإضاءة وقطع فنية حديثة من الرخام والخشب النادر واللاكيه والبرونز.","c14-02"),
 ("luxury","Handcrafted and Classic Pieces","New pieces in classic style, made by skilled craftsmen.","قطع جديدة بطراز كلاسيكي من صنع حرفيين مهرة.","c8-10"),
 ("cleaning","Cleaning and Household","Detergents, cleaners and wipes.","منظفات ومساحيق ومناديل مبللة.","rp:71")]),
("fashion","Fashion & uniforms","الأزياء والزي الموحد",[
 ("clothing","Clothing","From T-shirts to coats and evening dresses.","من التيشيرتات إلى المعاطف وفساتين السهرة.","rp:4"),
 ("kids","Kids and Baby","Babywear, kidswear and school uniforms.","ملابس مواليد وأطفال وزي مدرسي.","F21"),
 ("modest","Modest and Gulf Wear","Abayas, kaftans, hijabs and thobes.","عبايات وقفاطين وحجابات وأثواب.","rp:13"),
 ("sport","Sportswear and Swimwear","Gym, yoga, team kits and burkinis.","جيم ويوغا وأطقم فرق وبوركيني.","rp:19"),
 ("uniforms","Uniforms and Workwear","Hotels, clinics, kitchens, sites and offices.","للفنادق والعيادات والمطاعم والمواقع والمكاتب.","rp:22"),
 ("bags","Bags","Totes, handbags, travel and laptop bags.","توت وحقائب يد وسفر ولابتوب.","rp:40"),
 ("shoes","Shoes","Men, women and kids: classic, heels, sneakers, boots and sandals.","رجالي وحريمي وأطفال: كلاسيك وكعب ورياضية وبرقبة وصنادل.","rp:43"),
 ("accessories","Accessories","Caps, socks, scarves, ties and phone cases.","كابات وجوارب وأوشحة وربطات عنق وجرابات موبايل.","rp:37"),
 ("fabrics","Fabrics and Trims","Woven, knitted and technical fabrics by the metre.","أقمشة منسوجة وتريكو وفنية بالمتر.","rp:122")]),
("care","Food, beauty & health","الغذاء والجمال والصحة",[
 ("food","Food and Drinks","Dates, coffee, tea, pantry and sweets.","تمور وقهوة وشاي ومواد غذائية وحلويات.","rp:83"),
 ("beauty","Beauty and Personal Care","Skin, hair, makeup and fragrance.","بشرة وشعر ومكياج وعطور.","rp:72"),
 ("medical","Health and Medical","Clinic and lab supplies, ordered every month.","مستلزمات عيادات ومعامل يتكرر طلبها كل شهر.","rp:80")]),
("business","Hotel, packaging & gifts","الفنادق والتغليف والهدايا",[
 ("hotel","Hotel Supplies","Amenities and room items with your name.","مستلزمات حمام وغرف باسم فندقك.","rp:78"),
 ("packaging","Packaging","Boxes, bags, bottles, cups and labels.","علب وأكياس وزجاجات وأكواب وليبلات.","rp:90"),
 ("gifts","Corporate Gifts and Printing","Gift sets, stationery, drinkware and print.","أطقم هدايا وأدوات مكتبية ومطبوعات.","cg:set_vip")]),
("industry","Building & industry","البناء والصناعة",[
 ("aluminium","Aluminium","Profiles, windows, hardware, façades and ladders.","قطاعات وشبابيك وإكسسوارات وواجهات وسلالم.","rp:114"),
 ("metal","Metal Products","Handles, hinges, shelving, parts and structures.","مقابض ومفصلات وأرفف وقطع وإنشاءات.","rp:117"),
 ("plastics","Plastics","Home storage, crates, bottles and pipes.","تخزين منزلي وصناديق وزجاجات ومواسير.","M23"),
 ("rubber","Rubber","Mats, seals, hoses and gym floors.","دواسات وجوانات وخراطيم وأرضيات جيم.","rp:113"),
 ("lighting","Lighting","Pendants, lamps, LED and outdoor lights.","معلّقات وأباجورات وليد وإضاءة خارجية.","rp:107"),
 ("electrical","Electrical Supplies","Switches, sockets, cables and panels.","مفاتيح ومقابس وكابلات ولوحات.","I21"),
 ("building","Building Materials","Tiles, stone, doors, floors and glass.","بلاط ورخام وأبواب وأرضيات وزجاج.","N1"),
 ("machinery","Machinery and Equipment","Factory lines, pumps, power and irrigation.","خطوط إنتاج ومضخات وطاقة وري.","in19")]),
]
# categories and doors before 2025-12-25: links to them still open the right page
OLDCAT={'fashion':'clothing','hometex':'home-textiles','tableware':'kitchen','promo':'gifts'}
# subcategory tile with a photo of its own (else: the first type)
SUBCOVER={'clothing-lingerie-and-underwear':'c15-29'}
# business cards and kits: types by English name ("Sub>Type" when two share it)
BIZ=[
("cafe","Cafés & restaurants","المقاهي والمطاعم",["Paper and cold cups","Takeaway boxes and bowls","Cutlery, straws and napkins","Food and bakery bags","Coffee","Aprons","Restaurant and café sets","Café chairs","Cup and saucer sets","Dinner sets","Water and juice glasses","Menus and table cards","Coffee machines"]),
("hotel","Hotels & resorts","الفنادق والمنتجعات",["Hotel room sets","Bed sets","Bath towels","Bathrobes","Hotel slippers","Shampoo and gel","Guest kits","Key cards and holders","Tea and coffee trays","Kettle tray sets","Minibar fridges","Room safes","Front desk and concierge","Lobby seating","Sun loungers"]),
("office","Offices & workspaces","المكاتب ومساحات العمل",["Executive desks","Staff and writing desks","Workstations","Task chairs","Ergonomic chairs","Meeting tables","Under-desk drawer units","Filing cabinets","Lockers","Reception desks","Water dispensers","Notebooks and planners"]),
("label","Fashion labels","علامات الأزياء",["Printed T-shirts","Printed hoodies","Straight and slim jeans","Midi dresses","Open abayas","Hang tags","Woven and care labels","Paper shopping bags","Mailer and shipping boxes"]),
("clinic","Clinics & labs","العيادات والمعامل",["Gloves, masks and gowns","Injection and IV","Wound care","Tubes and tips","Containers, plates and slides","Scrubs","Beds and couches","Dental"]),
("contractor","Contractors & developers","المقاولون والمطورون",["Sliding windows","Curtain walls","Wooden doors","Door handles","Floor tiles","Marble slabs","Basins","Showers","Switches","Panels","Pipes and fittings","Thermal insulation","Air conditioners"]),
("retail","Shops & supermarkets","المتاجر والسوبر ماركت",["Shop shelving","Clothing rails and stands","Olive oil","Honey, jam and spreads","Spices","Laundry","Dish care","Kettles","Food containers","Stickers and roll labels"]),
("corporate","Corporate & events","الشركات والفعاليات",["Gift sets","Notebooks and planners","Pens","Mugs","Water bottles and shakers","Power banks, USB and adapters","Classic polos","Banners and signs","Awards and trophies","Folding and event tables"]),
("online","Online stores","المتاجر الإلكترونية",["Mailer and shipping boxes","Rigid gift boxes","Stand-up pouches","Cosmetic bottles and tubes","Stickers and roll labels","Printed totes","Tape, film and protection","Candles","Face care"]),
]
KITS=[
("Café starter kit","طقم افتتاح مقهى","Everything a new café orders in its first month.","كل ما يطلبه المقهى الجديد في شهره الأول.",["Paper and cold cups","Takeaway boxes and bowls","Coffee","Aprons","Café chairs","Cutlery, straws and napkins"]),
("Hotel room set","طقم غرفة فندقية","One guest room, fully branded, from bath to bed.","غرفة نزلاء كاملة بعلامتك، من الحمام إلى السرير.",["Bath towels","Bathrobes","Hotel slippers","Bed sets","Shampoo and gel","Kettle tray sets"]),
("Clothing brand launch","طقم إطلاق علامة ملابس","A first collection with labels and packaging.","مجموعتك الأولى مع الليبلات والتغليف.",["Printed T-shirts","Printed hoodies","Joggers","Woven and care labels","Hang tags","Mailer and shipping boxes"]),
("New office","طقم مكتب جديد","Desks, chairs and storage for a new team.","مكاتب وكراسي ووحدات تخزين لفريق جديد.",["Workstations","Ergonomic chairs","Under-desk drawer units","Meeting tables","Lockers","Reception desks"]),
("Furnished apartment","طقم شقة مفروشة","For developers and serviced apartments.","للمطورين والشقق الفندقية.",["Three-seater sofas","Wooden dining tables","Upholstered beds","Refrigerators","Washing machines","Curtains"]),
("Supermarket own brand","طقم علامة سوبر ماركت","Fast-moving products under your own name.","منتجات سريعة البيع باسمك.",["Olive oil","Honey, jam and spreads","Spices","Laundry","Dish care","Wet wipes"]),
]
def slug(s):
    s=s.lower().replace('é','e').replace('ç','c').replace('&','and').replace("'",'')
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')
def drawn_rule(r,D):
    r,*w=r.split(':');s,_,t=r.partition('/')
    ok=lambda n:all((x.lstrip('-').lower() in n.lower())!=(x[0]=='-') for x in w)
    return [(s,)+p[:4] for p in D.get(s,[]) if (not t or p[4]==t) and ok(p[1])]
def read(items,D={},RC={}):
    """items: door -> [(photo, English, Arabic, who)]. Returns categories with their types and the products (door, photo) of each."""
    allp=[(d,)+tuple(x) for d,v in items.items() for x in v];cats=[];err=[]
    alld=[(s,)+p[:4] for s,v in D.items() for p in v]
    new={}                                     # rc.py: type (or Category>Type) -> its photos
    for c,x in RC.items():
        for t in x['types']: new.setdefault(t,[]).append(('rc',c,x['n'],'',x['who']))
    for l in open(os.path.join(HERE,'tree.txt'),encoding='utf8'):
        a=[x.strip() for x in l.strip().split('|')]
        if not a[0]: continue
        if a[0][:2]=='# ': cats.append(dict(n=a[0][2:],ar=a[1],subs=[]));continue
        if a[0][:3]=='## ': cats[-1]['subs'].append(dict(n=a[0][3:],ar=a[1],mats=a[2],up=a[3] if len(a)>3 else '',types=[]));continue
        en,ar,rule=a;got=[];mode=''
        for r in rule.split(';'):
            r=r.strip()
            if r=='N': continue
            if r[:2] in('D:','Y:','S:'): mode,r=r[0],r[2:]
            if r[0]=='@': h=[p for p in allp if p[1]==r[1:]][:1]
            elif mode=='D': h=[p for p in allp if p[0]==r]
            elif mode=='S': h=drawn_rule(r,D)
            else:
                k,_,d=r.partition('!');d,_,x=d.partition(':')
                h=[p for p in allp if (p[2].lower()==k[1:] if k[0]=='=' else re.search(r'(?<![\w-])'+re.escape(k)+r'(?:s|es)?(?![\w])',p[2].lower())) and (not d or p[0]==d) and (x[1:] not in p[2].lower() if x[:1]=='-' else x in p[2].lower())]
            if not h and mode!='S': err.append((en,r))
            got+=h
        # the new photos first, the drawn ones last
        got=new.pop(cats[-1]['n']+'>'+en,[])+new.pop(en,[])+[p for p in got if p[1][:2]!='d:']+[p for p in got if p[1][:2]=='d:']
        seen={}
        for p in got: seen.setdefault(p[1],p)
        cats[-1]['subs'][-1]['types'].append(dict(n=en,ar=ar,p=list(seen.values())))
    err+=[('no such type',t) for t in new]
    used={p[1] for c in cats for s in c['subs'] for t in s['types'] for p in t['p']}
    return cats,err,[p for p in allp+alld if p[1] not in used]
