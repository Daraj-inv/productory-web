import json,re,sys
sys.path.insert(0,'/tmp/ph')
exec(open('/tmp/ph/match.py').read().split('imgs=[]')[0])
imgs=json.load(open('/tmp/ph/imgs.json'))
imgs=[i for i in imgs if 'medical' not in i['z']]
for i in imgs:i['t']=set(i['t'])
cat=open('/home/user/productory-web/catalogue-data.js').read();D=json.loads(cat[cat.index('{'):cat.rindex('}')+1])
MAN={'Formal shirts (long sleeve)':'shirts_m1_formal_shirt_a','Fans':'39a_standing_fan','Stickers (sheet)':'32a_stickers_die_cut','Spa furniture':'71._spa_treatment_bed','Beanies':'27_classic_cuffed_beanie_a_hero','School shirts & blouses':'shirts_k4_kids_school_long_sleeve_a','Natural / handmade soap':'48_three_pastel_soap_bars','Hotel soap bars':'07_rectangle_soap_bar_40g_a_front','Formal shoes':'fw_19_h_men_s_oxford_shoe_hero','Slippers':'fw_15_h_closed_toe_plush_house_slipper_hero','Sandals & slides':'fw_13_h_sport_sandal_hero','Kids shoes':'fw_14_h_kids_eva_clog_hero','Work & uniform shoes':'h3_25_formal_service_shoes','Pyjama sets':'h10_15_men_s_navy_pyjama_set','Hijabs & scarves':'h10_13_black_jersey_hijab','Formal trousers & skirts':'h10_30_charcoal_formal_trousers','Compression wear':'h9_07_compression_tights','Scarves & shawls':'h12_25_wool_shawl','Garden sets':'75._teak_garden_set','Ties & scarves':'h12_29_bow_tie','Spa & wellness uniforms':'h7_spa_tunic_front','Waiter / waitress uniforms':'h13_44_waiter_waistcoat_women','Team jerseys & kits':'ready_packs_06_team_kit_a','School tracksuits & PE kits':'08._tracksuit_set','Track suits':'08._tracksuit_set'}
BAD={'Skirts','Sports shorts','Front desk / reception uniforms','Curtains','Ties','Dining chairs (metal)','Side tables','Outdoor tables','Olive oil soap','Glycerin soap','Black soap','Baby wipes','Black tea','Green tea','Legumes (beans, lentils, chickpeas)','Hangers','Cement','Door frames','Glass jars','Tubes','Exfoliators & scrubs'}
res={};used={};hit=0;tot=0;low=[]
for ci,c in enumerate(D['cats']):
  for si,s in enumerate(c['subs']):
    if s.get('rich'):continue
    st=set(toks(s['n']))
    for p in s['p']:
      tot+=1;pt=set(toks(re.sub(r'\(.*?\)','',p)));pt2=set(toks(p))
      if not pt:continue
      best=None;bs=0
      for im in imgs:
        inter=len(pt2&im['t'])
        if not inter:continue
        cov=inter/len(pt);prec=inter/len(im['t']) if im['t'] else 0
        sc=cov*0.7+prec*0.3+0.08*im['hero']+0.05*len(st&im['t'])-0.15*used.get(im['p'],0)
        if sc>bs:bs=sc;best=im
      man=MAN.get(p)
      if man:
        best=next((im for im in imgs if im['f']==man),None);bs=0.99 if best else 0
      if p in BAD: best=None
      if best and bs>=0.62:
        res[f'{ci}|{si}|{p}']=dict(z=best['z'],p=best['p'],f=best['f'],s=round(bs,2));used[best['p']]=used.get(best['p'],0)+1;hit+=1
      else: low.append((c['n'][:10],s['n'],p,best['f'] if best else None,round(bs,2)))
json.dump(res,open('/tmp/ph/map.json','w'),indent=0)
print(hit,'of',tot)
import random;random.seed(1)
for k in random.sample(list(res),45):print(k.split('|')[2],'=>',res[k]['f'],res[k]['s'])
print('--- low');[print(x) for x in low[:40]]
