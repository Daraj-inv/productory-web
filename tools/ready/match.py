"""Which blank product the Studio opens for each finished product ("Customise").
Words of the two names are compared inside the Studio subcategories of the door (STUDIO in finished.py). FIX wins."""
import re,json,subprocess
from finished import STUDIO,items
SYN={'jumper':'sweater','burkinis':'burkini','trousers':'pants','shopping':'','t-shirt':'tee','tshirt':'tee','sweatshirt':'sweat','hoodies':'hoodie','kids':'kids','boys':'kids','girls':'girls','piqué':'pique','pyjamas':'set','pyjama':'set','cleaner':'cleaning','crossbody':'crossbody','football':'football','slippers':'slipper','waistcoat':'waistcoat','gilet':'gilet','modest':'modest','flip-flop':'flip','swimsuit':'swim','tumbler':'tumbler','boxes':'box','carton':'carton','bags':'bag','cups':'cup','bottles':'bottle','jars':'jar','socks':'sock','labels':'label','notebooks':'notebook','pouches':'pouch','mats':'mat','cards':'card','bands':'band','band':'band','towels':'towel','wedge':'sandwich','coasters':'coaster'}
STOP=set('with and the a of in for to set print printed navy black white grey green blue red pink cream olive sage coral camel charcoal ivory burgundy teal emerald gold forest dusty terracotta mustard yellow brown tan natural classic basic mint blush sky royal rust oatmeal lemon'.split())
COLR=STOP-{'set'}
def words(s):
    w=[SYN.get(x,x) for x in re.findall(r"[a-zé0-9/\-]+",s.lower().replace("'s",'').replace(',',' '))]
    return [x for x in w if x]
def data():
    return json.loads(subprocess.check_output(['node','-e','global.window={};require("./sv2-data.js");console.log(JSON.stringify(window.SV2.cats))']))
G={'M':'Men','W':'Women','K':'Kids','U':'Unisex'}
# door/photo : Studio product name (add /Men /Women /Kids /Unisex when two share a name), or None = no blank like it: the card says "Talk to Us"
FIX={}
for l in """
tshirt Tu1=Basic crew neck T-shirt; Tm4=Oversized T-shirt/Men; P15=Basic crew neck T-shirt; P16=Basic crew neck T-shirt; Tm11=Muscle fit T-shirt; Tw12=Cap sleeve T-shirt; Tw10=Boat neck T-shirt; Tw1=Fitted crew neck T-shirt; Tm1=Crew neck T-shirt/Men
polo F4=Long sleeve pique polo
shirt rp:3=Classic fitted; P19=Cuban camp collar; Ts11=Cuban camp collar; P20=Formal shirt; Ts7=Satin blouse
hoodie rp:4=Pullover hoodie
sweatshirt P7=Half zip fleece pullover; D8=Sweatshirt dress
knitwear F1=-; F2=-; F3=-; F4=-; F5=-; F6=-; F7=-
jacket rp:6=Overshirt; F14=Long coat; F17=-; F28=-
shorts rp:9=-; P24=Men's swim shorts
joggers F24=Kids jogger set; P45=-
dress rp:12=-; D18=One shoulder midi; D10=Tiered smock mini; D5=Puff sleeve mini dress; F25=-; P21=Oversized T-shirt dress
abaya D28=Closed abaya
hijab X23=Small square neck scarf; P28=Small square neck scarf; X24=Rectangular shawl hijab; X25=Pashmina wrap; J8=Swim hijab
burkini rp:16=2 piece burkini with swim hijab; j2=2 piece burkini with swim hijab; j5=2 piece burkini with swim hijab; j7=2 piece burkini with swim hijab; j8=Belted burkini
sports_top rp:17=Quick-dry fitted T-shirt; P33=Tank top; P38=-; P49=-
yoga_set rp:19=-; P42=-; P48=-; P46=-
tracksuit P36=Football jersey; P40=Kids basketball set; F11=Windbreaker
gym_accessories rp:21=Duffel gym bag; X9=Perforated running cap
hotel_uniform rp:22=Women's waistcoat; W19=Housekeeping tunic unisex; W29=Women's housekeeping tunic set; W44=Waiter waistcoat women
medical_scrubs rp:23=Scrub set unisex; H15=Women's fitted scrub set; U2=Scrub set unisex
chef_jacket_apron W41=Short sleeve chef jacket; W47=Shop apron; U14=Bib apron; L13=Bib apron
coverall rp:25=Coverall boiler suit; W8=Coverall boiler suit; W11=Hi vis vest; W12=Hi vis long sleeve shirt; W13=Hi vis winter jacket; Z21=-; X32=-
corporate_shirt rp:26=Corporate fitted; W3=Men's 2 piece suit; U8=-; Ts14=Work shirt
security_retail_uniform W38=Public area lobby cleaner set; W37=Laundry room attendant vest
baby_bodysuit rp:27=Short sleeve bodysuit; F31=Short sleeve bodysuit; F34=Romper; F35=Footed sleepsuit; F36=Baby bib; F40=Baby 3 piece set; F39=-; E37=Swaddle blanket
kids_set F29=-; F25=-; P40=Kids basketball set
school_uniform rp:30=Pique polo/Kids; U6=Pique polo/Kids; Y24=-
pyjama_set rp:32=Classic button set/Women; rp:33=Jersey set/Men; P25=Kids jersey set; rp:34=Bathrobe; B30=Bathrobe; F35=Footed sleepsuit
socks P29=Unisex custom print crew socks; X18=Unisex custom print crew socks; rp:35=Men's crew sport socks; X19=Unisex tube socks stripes; rp:36=-
cap rp:37=Unstructured dad cap; X1=Structured baseball cap; X5=Five panel camp cap
beanie X16=Pom pom beanie; X17=Classic cuffed beanie; F37=Baby hat mittens set
scarves_ties_gloves X23=Small square neck scarf; X26=Winter knit scarf; X25=Pashmina wrap; X27=Corporate tie; X28=Corporate tie; X29=Waiter bow tie long tie set; X30=-; X31=-
tote B5=Non-woven shopping bag
handbag rp:40=Mini top handle bag
duffel B9=Duffel gym bag
pouch rp:42=Zip cosmetic pouch; A15=Hotel laundry bag
towel rp:46=Bath towels; B21=Plain beach towel; E39=Hooded baby towel blanket
bathrobe B30=Hotel waffle bathrobe; rp:34=Waffle bathrobe
bed_linen rp:49=Full bedding set; E4=Full bedding set; E17=Bedspread; E16=Quilt coverlet; B23=Percale sheet set; E35=Fitted crib sheet
duvet_pillow rp:50=Filled duvet; E15=Duvet comforter; E7=Pillowcase pair; E11=Kids pillow; E9=-
blankets E18=Throw blanket; E34=Summer light blanket; E36=Baby knit blanket
curtains Q29=Sage linen curtain; Q30=-
cushions_throws rp:52=Square cushion cover; B31=Oatmeal chunky knit throw; E18=Throw blanket; rp:53=-; S99=-; R21=-
table_linen rp:54=Four pastel napkins; B35=-; B39=Three kitchen towels; L21=-; L20=-; L14=-
wall_art A25=Stretched canvas A4; A26=Floating oak canvas A4; A37=Framed poster oak A4; A23=Framed poster oak A4; A24=Framed poster oak A4; A33=Cotton tapestry 60 x 90 cm; A34=Wall flag 60 x 90 cm; A38=-
skincare rp:72=Glass dropper bottle; C15=Glass jar 5 ml; C11=Fine mist spray bottle; C9=Foam pump bottle; C2=Cylinder bottle
haircare rp:73=Cylinder bottle; C3=Oval flat bottle; C12=Cylinder bottle; C10=Trigger spray bottle; C46=Hair wax tin; C45=Beard oil dropper amber
body_care rp:74=Squeeze tube; C18=Squeeze tube; C44=Body mist spray; C6=Amber glass bottle; C21=Deodorant stick; L35=Refill pump bottle
fragrance C47=Aftershave glass bottle; C14=Glass roll on bottle 5 ml
makeup rp:77=Compact powder
hotel_amenities rp:78=Refill pump bottle; A5=Refill pump bottle
dates rp:83=Dates rigid box; O10=Welcome dates box; O8=Welcome dates box; O11=Stuffed dates tray
honey rp:87=-; O20=-
chocolate_sweets O9=Minibar snack pack
rigid_gift_box K31=Hamper gift box
folding_carton rp:92=Folding carton; K3=Folding carton; K9=Bottle box; K7=Folding carton; K4=Window box; K43=Shoe box
paper_shopping_bag rp:93=Paper bag twisted; K12=Paper bag rope; K42=Luxury shopping bag; B15=Paper bag twisted; K13=Paper bag twisted; K11=Paper bag twisted
standup_pouch rp:94=Flat bottom pouch; K18=Stand up pouch; K19=Flat bottom pouch
cups G2=Double wall hot cup
takeaway_boxes G14=Bagasse round plate top down
food_bags rp:97=Food sos bag; G7=Kraft fold top box
cosmetic_bottles C3=Oval flat bottle
glass_jars rp:99=Honey jar; C15=Glass jar 5 ml; L15=Honey jar; M37=Honey jar
labels_stickers rp:100=Stickers seals; G24=Tamper evident label
woven_labels rp:102=Woven labels; K25=Woven labels; Q40=Woven labels; Q41=-
notebooks cg:x_softcover_notebooks=A5 hard cover; A19=A6 notepad and pen
mugs_bottles rp:104=Classic ceramic mug; cg:x_sports_bottles=Sports bottle; cg:x_shaker_bottles=Sports shaker bottle; cg:x_espresso_cups=Ceramic mug; cg:x_mug_gift_box=Classic ceramic mug
corporate_gift_set rp:106=Welcome kit; cg:set_vip=Executive gift set; cg:x_bakhoor_box=Bakhoor wooden box; cg:x_award_box=-; cg:x_leather_desk_tray=-; cg:x_coin_pouches=-
printed_materials G39=Thank you card; G45=Roll up banner
phone_tech X35=Soft silicone case; X47=Rectangle mouse pad; X48=Cable organiser; cg:x_usb_drives=USB flash drive; cg:x_travel_adapter=-
""".strip().splitlines():
    d,r=l.split(' ',1)
    for x in r.split('; '): k,n=x.split('=');FIX[d+'/'+k]=None if n=='-' else n
def build(show=False):
    cats={c['n']:c for c in data()};out={}
    every=[i for c in cats.values() for t in c['subs'] for i in t['items']]
    def named(n):
        n,g=(n.rsplit('/',1)+[''])[:2] if re.search('/(Men|Women|Kids|Unisex)$',n) else (n,'')
        h=[i['id'] for i in every if i['n']==n and (not g or i.get('g')==g)];assert h,n;return h[0]
    for d,v in items().items():
        if d not in STUDIO: continue
        c,ss=STUDIO[d];pool=[(i,s['n']) for s in cats[c]['subs'] if s['n'] in ss for i in s['items']];assert {s for _,s in pool}==set(ss),(d,ss)
        for p,n,a,g in v:
            key=d+'/'+p
            if key in FIX: out[key]=FIX[key] and named(FIX[key]);continue
            A=words(n);best=None
            for i,s in pool:
                B=words(i['n']);common=set(A)&set(B)
                sc=sum(.25 if x in STOP else 2 for x in common)-.35*len([x for x in B if x not in A and x not in STOP])
                ig=i.get('g','')
                kid=lambda t,h:h=='Kids' or bool(re.search('kids|girls|boys|baby|toddler',t.lower()))
                if (g in 'KB' and g!='')!=kid(i['n'],ig): sc-=3
                if g in ('M','W') and ig in('Men','Women') and ig!=G[g]: sc-=1.2
                if g=='W' and re.search(r"\bmen'?s?\b",i['n'].lower()): sc-=1.5
                if g=='M' and 'women' in i['n'].lower(): sc-=1.5
                if ig==G.get(g): sc+=.3
                if best is None or sc>best[0]: best=(sc,i,s)
            ok=best[0]>=1.3
            out[key]=best[1]['id'] if ok else None
            if show: print(f"{d:12} {p:16} {g:1} {n[:38]:38} -> {best[1]['n']+'/'+best[1].get('g','')[:1] if ok else '--- ('+best[1]['n']+')'}  {best[0]:.1f}")
    left=set(FIX)-set(out);assert not left,left
    return out
if __name__=='__main__': build(True)
