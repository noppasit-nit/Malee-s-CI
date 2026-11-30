import json,glob,re,os,collections
import pandas as pd
from datetime import datetime,timezone,timedelta
BKK=timezone(timedelta(hours=7))
V2='/workspace/ci/data/x_raw/v2'
COLL='2026-11-30T14:40:00+07:00'
Q=json.load(open('/workspace/ci/scripts/x_queries.json'))
OFFICIAL={'malee_thailand':'malee','MaleeGroup':'malee','Tipcoonline':'tipco','iLoveUnif':'unif'}
COMP={  # local matching of query components (case-insensitive)
 'malee':{'thai_name':r'น้ำมาลี|น้ำผลไม้มาลี|มาลีโคโค|มาลี โคโค่|น้ำมะพร้าวมาลี|มาลี ทรอปิคอล','english_name':r'malee','product':r'malee ?coco|malee ?tropical|malee ?juice|malee coconut|มาลีโคโค|ทรอปิคอล','presenter':r'จางหลิงเห้อ|zhang ?linghe|เฉินเจ๋อหยวน|chen ?zhe ?yuan'},
 'cocomax':{'thai_name':r'โคโค่แม็ก|โคโคแม็ก','english_name':r'cocomax','product':r'แมกนีเซียม|magnesium|plusmagnesium|พลัสแมก|mg\+','presenter':r'บิวกิ้น|billkin'},
 'if':{'thai_name':r'น้ำมะพร้าวอีฟ|อีฟน้ำมะพร้าว|น้ำอีฟ|อีฟ ?ฟรุ๊ตที','english_name':r'iffruitamin|#ifcoconutwater|#drinkif|น้ำมะพร้าว ?if|if fruits tea','product':r'iffruitstea|อีฟฟรุ๊ตที|fruits tea|น้ำมะพร้าว','presenter':r'เซียวจ้าน|xiao ?zhan|พี่จ้าน|บุ๋นเปรม|bounprem|#bb0un|prem_space|เปรม'},
 'unif':{'thai_name':r'ยูนิฟ','english_name':r'unif','product':r'jagabee|green ?tea|ชาเขียว|unif 100|juice|น้ำผลไม้','presenter':r'williamest|william ?est|วิลเลียม|เอส'},
 'tipco':{'thai_name':r'ทิปโก้','english_name':r'tipco','product':r'just ?squeezed|จัสท์ สควีซด์|tipco ?herbs|น้ำส้ม|น้ำผลไม้|juice','presenter':r'greatwarintorn|great warintorn|เกรทวรินทร'},
}
rows=[]
for brand in COMP:
    seen=set()
    for f in sorted(glob.glob(f'{V2}/{brand}_eq_p*.json'),key=lambda x:int(re.search(r'_p(\d+)',x).group(1))):
        d=json.load(open(f)); users={u['id']:u for u in (d.get('includes') or {}).get('users',[])}
        for p in d.get('data') or []:
            if p['id'] in seen: continue
            seen.add(p['id'])
            u=users.get(p.get('author_id'),{})
            txt=((p.get('note_tweet') or {}).get('text') or p.get('text') or '')
            dt=datetime.fromisoformat(p['created_at'].replace('Z','+00:00')).astimezone(BKK)
            pm=p.get('public_metrics') or {}
            comps=[k for k,rx in COMP[brand].items() if re.search(rx,txt,re.I)]
            un=u.get('username','')
            rows.append(dict(brand=brand,post_type='brand' if OFFICIAL.get(un)==brand else 'organic',post_id=p['id'],
              post_url=p.get('url') or f'https://x.com/{un}/status/{p["id"]}',datetime=dt.strftime('%Y-%m-%dT%H:%M:%S+07:00'),lang=p.get('lang',''),
              is_reply=bool(p.get('in_reply_to_user_id')),text=txt,likes=pm.get('like_count',''),reposts=pm.get('retweet_count',''),replies=pm.get('reply_count',''),quotes=pm.get('quote_count',''),
              impressions=pm.get('impression_count',''),matched_components='|'.join(comps),author_followers=(u.get('public_metrics') or {}).get('followers_count',''),
              query_set='equal_v2',query_used=Q[brand],raw_file=os.path.basename(f),collected_at=COLL,method='x_mcp_search_posts_all; start_time=2026-10-30T17:00:00Z end_time=2026-11-30T07:00:00Z; next_token paging to end; -is:retweet'))
df=pd.DataFrame(rows)
df.to_csv('/workspace/ci/data/x_raw/v2/_compiled_unfiltered.csv',index=False)
print(df.groupby('brand').size()); print(df.groupby(['brand','lang']).size())
