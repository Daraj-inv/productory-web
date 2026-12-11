import zipfile,glob,os,re,json,sys
sys.path.insert(0,'/tmp/ph')
base="/mnt/user-data/uploads/Claude/Productory Photos/"
skip=re.compile(r'pattern|graphic|wall_art|fine_art|campaign|design_library|cartouche|kawaii|streetwear|neo_pharaonic|heritage_graphics|influencer|creator|deck|social|map|source_html|branding|visual_asset|design_studio|mockup_studio|guide2|prompts3|prompts4|texture|back_views|shirt_back|apparel_studio_photography|batch_h1|apparel_product_photography_guide|mobile_photography|packaging_hero_photography \(1\)',re.I)
STOP=set('a b c d e f g h s t m w k u the and with of for in on x ml oz front hero detail view lineup set rgba jpeg jpg png screen men women mens womens kids unisex s_ b_ white black'.split())
SYN={'tshirt':'tee','tshirts':'tee','t':'','pyjama':'pajama','pyjamas':'pajama','tote':'tote','bottles':'bottle','boxes':'box','bags':'bag','cups':'cup','chairs':'chair','tables':'table','tiles':'tile','sheets':'sheet','towels':'towel','pillows':'pillow','pillowcases':'pillowcase','mugs':'mug','glasses':'glass','jars':'jar','cans':'can','tins':'tin','candles':'candle','lights':'light','panels':'panel','cables':'cable','socks':'sock','caps':'cap','hats':'hat','gloves':'glove','scarves':'scarf','shoes':'shoe','sneakers':'sneaker','sandals':'sandal','slippers':'slipper','boots':'boot','trays':'tray','pots':'pot','pans':'pan','plates':'plate','bowls':'bowl','labels':'label','stickers':'sticker','tags':'tag','pouches':'pouch','cards':'card','notebooks':'notebook','pens':'pen','doors':'door','windows':'window','faucets':'faucet','sinks':'sink','toilets':'toilet','lamps':'lamp','mirrors':'mirror','rugs':'rug','curtains':'curtain','blankets':'blanket','throws':'throw','robes':'robe','bathrobes':'bathrobe','aprons':'apron','jackets':'jacket','shirts':'shirt','polos':'polo','hoodies':'hoodie','trousers':'trouser','pants':'pant','shorts':'short','skirts':'skirt','leggings':'legging','dresses':'dress','abayas':'abaya','kaftans':'kaftan','hijabs':'hijab','uniforms':'uniform','suits':'suit','blazers':'blazer','vests':'vest','coveralls':'coverall','soaps':'soap','creams':'cream','serums':'serum','oils':'oil','olives':'olive','dates':'date','teas':'tea','spices':'spice','herbs':'herb','nuts':'nut','biscuits':'biscuit','cookies':'cookie','juices':'juice','sauces':'sauce','beans':'bean','lentils':'lentil','pickles':'pickle','wipes':'wipe','brushes':'brush','sponges':'sponge','cloths':'cloth','hangers':'hanger','bins':'bin','baskets':'basket','dispensers':'dispenser','holders':'holder','kits':'kit','folders':'folder','calendars':'calendar','brochures':'brochure','flyers':'flyer','menus':'menu','posters':'poster','banners':'banner','signs':'sign','bulbs':'bulb','strips':'strip','switches':'switch','sockets':'socket','breakers':'breaker','chargers':'charger','kettles':'kettle','fans':'fan','heaters':'heater','irons':'iron','blenders':'blender','parts':'part','castings':'casting','fasteners':'fastener','seals':'seal','gaskets':'gasket','housings':'housing','profiles':'profile','slabs':'slab','countertops':'countertop','bricks':'brick','blocks':'block','pipes':'pipe','paints':'paint','primers':'primer','adhesives':'adhesive','sealants':'sealant','railings':'railing','gates':'gate','wardrobes':'wardrobe','beds':'bed','mattresses':'mattress','sofas':'sofa','stools':'stool','benches':'bench','desks':'desk','cabinets':'cabinet','shelves':'shelf','bookcases':'bookcase','loungers':'lounger','umbrellas':'umbrella','keychains':'keychain','badges':'badge','pins':'pin','lanyards':'lanyard','beanies':'beanie','ties':'tie','napkins':'napkin','straws':'straw','containers':'container','tubes':'tube','pumps':'pump','sprayers':'sprayer','pallets':'pallet','envelopes':'envelope','letterheads':'letterhead','certificates':'certificate','diaries':'diary','planners':'planner','coasters':'coaster','sachets':'sachet','capsules':'capsule','masks':'mask','gowns':'gown','syringes':'syringe','swaddles':'swaddle','bodysuits':'bodysuit','jerseys':'jersey','bras':'bra','tracksuits':'tracksuit','tracksuit':'tracksuit','sweaters':'sweater','cardigans':'cardigan','sweatshirts':'sweatshirt','overshirts':'overshirt','blouses':'blouse','chinos':'chino','jeans':'jean','joggers':'jogger','sweatpants':'sweatpant'}
def toks(s):
    s=s.lower().replace("'","").replace('t-shirt','tee').replace('t_shirt','tee').replace('tshirt','tee')
    w=re.split(r'[^a-z0-9]+',s);out=[]
    for x in w:
        if not x or x.isdigit() or re.fullmatch(r'[a-z]?\d+[a-z]?',x) or x in STOP:continue
        x=SYN.get(x,x)
        if x.endswith('s') and len(x)>4 and x not in('glass','dress','mattress','canvas','press','grass','chess'):x=x[:-1]
        if x:out.append(x)
    return out
imgs=[]
for z in sorted(glob.glob(base+'*.zip')):
    n=os.path.basename(z)
    if skip.search(n):continue
    try:zf=zipfile.ZipFile(z)
    except: continue
    for x in zf.namelist():
        if not x.lower().endswith(('.jpeg','.jpg','.png','.webp')):continue
        parts=x.split('/');folder=parts[-2] if len(parts)>1 and parts[-1]=='screen.jpeg' else os.path.splitext(parts[-1])[0]
        f=folder.lower()
        if re.search(r'(^|_)(back|detail|side|top|texture|lineup|close|macro|inside|open)(_|$)|_[bcde]_|_[bcde]$|^\d+[bcde]_|^[a-z]+_\d+_[bcde]_',f):continue
        hero=1 if re.match(r'^(h\d+_|hmd_|\d+\._)',f) or 'hero' in n else 0
        imgs.append(dict(z=n,p=x,f=folder,t=set(toks(folder)),hero=hero))
json.dump([dict(i,t=sorted(i['t'])) for i in imgs],open('/tmp/ph/imgs.json','w'))
print(len(imgs))
