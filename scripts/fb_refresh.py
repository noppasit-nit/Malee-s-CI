import re, json, sys, csv
sys.path.insert(0,'/workspace/ci/scripts')
from fb_parse import parse
import pandas as pd
RAW='/workspace/ci/data/fb_raw'
NOW=sys.argv[1]
pages={'MaleeSociety':'Malee','Tipco.HealthSociety':'Tipco','ILoveUnif':'Unif','ifofficialTH':'IF','CocomaxThailand':'Cocomax','TipcoWellnessHerb.Official':'Tipco'}
p=pd.read_csv('/workspace/ci/data/fb_posts.csv',dtype=str,keep_default_na=False)
if 'page' not in p.columns:
    p.insert(1,'page',p.post_url.str.extract(r'facebook\.com/([^/]+)/')[0])
METH='googlebot_html page fetch; first ~20 story objects with post_id+creation_time'
def seginfo(h,pid):
    i=h.find('"post_id":"%s"'%pid); j=h.find('"post_id":"',i+20)
    seg=h[i:j if j>0 else i+60000]
    ms=[json.loads('"'+m.group(1)+'"') for m in re.finditer(r'"message":\{[^{}]*?"text":"((?:[^"\\]|\\.)*)"',seg)]
    vid='"__typename":"Video"' in seg
    photos=set(re.findall(r'"__typename":"Photo","__isNode":"Photo","id":"(\d+)"',seg))
    t='video' if vid else ('photo album' if len(photos)>1 else 'photo')
    return (ms[0] if ms else ''), t
def tags(txt):
    t=[]
    rules=[('presenter:Billkin',r'บิวกิ้น|Billkin'),('presenter:Xiao Zhan',r'เซียวจ้าน|พี่จ้าน|Xiao ?Zhan'),('presenter:Chen Zhe Yuan',r'Chen Zhe ?Yuan|เฉินเจ๋อหยวน'),('presenter:Zhang Ling He',r'Zhang Ling ?He|จางหลิงเห้อ'),
           ('giveaway',r'แจก|ลุ้น|ผู้โชคดี|กติกา'),('launch',r'ใหม่|NEW|new'),('promo',r'ลด|โปร|ราคา|พิเศษ|ฟรี|ส่วนลด|\d+\.-'),('campaign',r'กิจกรรม|แคมเปญ|งาน ')]
    for k,rx in rules:
        if re.search(rx,txt): t.append(k)
    return '|'.join(t)
cnt=0; new=[]
for slug,brand in pages.items():
    h=open(f'{RAW}/{slug}.html',encoding='utf-8').read()
    for r in parse(f'{RAW}/{slug}.html'):
        mask=(p.post_id==r['post_id'])
        if mask.any():
            idx=p[mask].index
            for k in ('reactions','comments','shares'):
                if k in r: p.loc[idx,k]=str(r[k])
            p.loc[idx,'collected_at']=NOW; p.loc[idx,'method']=METH+' (engagement refreshed)'; p.loc[idx,'page']=slug
            cnt+=1
        else:
            cap,t=seginfo(h,r['post_id'])
            new.append(dict(brand=brand,page=slug,post_url=f'https://www.facebook.com/{slug}/posts/{r["post_id"]}',post_id=r['post_id'],datetime=r['datetime'],type=t,
              caption_first_200=cap[:200],reactions=r.get('reactions',''),comments=r.get('comments',''),shares=r.get('shares',''),tags=tags(cap),
              source_url=f'https://www.facebook.com/{slug}/',collected_at=NOW,method=METH+'; tags auto keyword'))
p=pd.concat([p,pd.DataFrame(new)],ignore_index=True)
p['in_window']=p.datetime.str[:10]>='2026-10-31'
for k in ('reactions','comments','shares'): p[k]=p[k].astype(str).str.replace(r'\.0$','',regex=True)
p=p.sort_values(['brand','page','datetime'],ascending=[True,True,False])
p.to_csv('/workspace/ci/data/fb_posts.csv',index=False)
print('refreshed',cnt,'new',len(new)); print(p[p.in_window].groupby(['brand','page']).size())
