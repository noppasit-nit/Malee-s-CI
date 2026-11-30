"""Rule-based first-pass labels (rules-v1) for every opinion item.
Inputs: data/fb_comments.csv, data/x_posts.csv, data/pantip.csv, data/news.csv
Output: data/labels.csv (one row per item URL). Manual overrides: data/label_overrides.csv (url,field,value,note).
checky_status is a single trailing column; drop it with: python3 -c "import pandas as p;d=p.read_csv('data/labels.csv');d.drop(columns='checky_status').to_csv('data/labels.csv',index=False)"
"""
import pandas as pd, re, os, sys
D=os.path.join(os.path.dirname(__file__),'..','data')
R=lambda f: pd.read_csv(os.path.join(D,f),dtype=str,keep_default_na=False)
LABELED_AT=sys.argv[1] if len(sys.argv)>1 else '2026-11-30T15:30:00+07:00'
VER='rules-v1'
PRES={'cocomax':r'บิวกิ้น|กิ้น|billkin|bbillkin|พีพี|ppkrit',
 'if':r'เซียวจ้าน|xiao ?zhan|พี่จ้าน|จ้านจ้าน|肖战|bounprem|บุ๋น ?เปรม|prem_space|bb0un|#เปรม|น้องเปรม|น้องบุ๋น|yeye|เย่เย่|milk ?pansa|มิ้ลค์|milklove|panly|love ?pattranite|firstkhaotung|khaotung|ข้าวตัง|เฟิร์ส|viewmim|view ?benyapa|mim ?rattanawadee|วิวมิม|loverrukk',
 'malee':r'เฉินเจ๋อหย่วน|chen ?zhe ?yuan|chenzheyuan|陈哲远|หย่วน|จางหลิงเห้อ|zhang ?linghe|张凌赫',
 'unif':r'est_rvp|\best\b|เอส|ศุภ|william|วิลเลี่ยม|วิลเลียม|williamjkp',
 'tipco':r'great ?warintorn|greatwarintorn|เกรท|พี่บี้|บี้|phep|เพ้บ|พึลลิ'}
PAID=r'พรี\b|พรี[❤️🌟 ]|pre-?order|สนใจ(รับ)?.{0,20}(dm|ทัก)|ทัก ?dm|สั่ง(ซื้อ)?.{0,10}(dm|ทัก)|ลองดู.{0,80}shopee|ที่ shopee|พร้อมส่ง|รับหิ้ว|ตลาดนัด|ใบละ ?\d+|รอบแรก.{0,15}\d+ ?(฿|บ)|ค่านำเข้า|ปล่อย |#ของขวัญ|affiliate|lazada\.|s\.shopee|shope\.ee'
POS=r'อร่อย|ชอบ|สดชื่น|หอม|เริ่ด|ปัง|รัก|love|good|great|delicious|fantastic|tasty|ฟิน|น่ารัก|สุดยอด|ดีมาก|ดีงาม|ดีงับ|ดีต่อใจ|ชื่นใจ|เดอะเบสท์|the best|❤|🥰|😍|💙|💚|🧡|ซื้อตาม|ไม่ผิดหวัง|โดน|ติดใจ|ถูกใจ|คุ้ม|หล่อ|so good|luv|ว้าว|สดชื|ดีม|ต้องไปลอง|🤩|ทำถึง|ดีใจ|😍|อยากกิน|อยากลอง'
NEG=r'ไม่อร่อย|แพง|หวานไป|หวานมาก|ไม่มีขาย|หาไม่|หาซื้อไม่|ไม่มีอะ|ไม่ลง|ไม่มีทิปโก้|ไม่เจอ|แย่|ผิดหวัง|บูด|ไม่ชอบ|ห่วย|ยังไม่เริ่ด|เลิกกิน|เหม็น|ไม่ใช่ที่ตามหา|เสียดาย|rarely stock|expensive|bad|worst|overpriced|เซ็ง|ไม่ไหว|กาก|จืด'
TOP=[('taste',r'อร่อย|รส|หวาน|หอม|taste|flavou?r|กลิ่น|ชื่นใจ|จืด|เปรี้ยว|ขม|tasty|delicious|ชิม'),
 ('price',r'ราคา|บาท|฿|\d+\.-|แพง|ถูก|คุ้ม|price|expensive|cheap|THB|ลดอย่างแรง|\d+ ?บ\.'),
 ('availability',r'เซเว่น|7-?11|7-?eleven|seven|หาซื้อ|ไม่มีขาย|หมดสต็อก|stock|สาขา|ห้าง|โลตัส|บิ๊กซี|แม็คโคร|makro|มีขาย|shopee|lazada|tmall|หาไม่|found it|ไม่ลง|ร้านหน้า'),
 ('packaging',r'ขวด|กล่อง|แพ็ค|ฝา|ลัง|\bml\b|มล|bottle|packag|ดีไซน์|ฉลาก|ขนาด'),
 ('health',r'น้ำตาล|สุขภาพ|แมกนีเซียม|magnesium|วิตามิน|ไฟเบอร์|fib(er|re)|ผัก|แคล|ไม่เติม|health|ออกกำลัง|เกลือแร่|ขมิ้น|สมุนไพร|herb|wellness|ร่างกาย|นักวิ่ง|วิ่ง'),
 ('presenter',None),
 ('promo/giveaway',r'แจก|ลุ้น|รางวัล|กิจกรรม|ร่วมสนุก|โปร|แถม|giveaway|contest|การ์ด|ของแถม|รสต่อไป|ผู้โชคดี|ร่วมกิจกรรม|ส่วนลด|ซื้อ ?\d'),
 ('quality complaint',r'บูด|เสีย(แล้ว)?$|ตะกอน|รั่ว|บวม|หมดอายุก่อน|แมลง|สิ่งแปลกปลอม|กลิ่นแปลก|รสเพี้ยน|ผิดปกติ|ขึ้นรา|สีเหมือนน้ำชา|สีแปลก')]
# campaigns: (brand, regex on text, campaign); first match wins. FB comments also inherit from parent post.
CAMP=[('cocomax',r'แมกนีเซียม|magnesium|พลัส|plus|บิวกิ้น|billkin','Cocomax Plus Magnesium x Billkin launch'),
 ('cocomax',r'kfc','Cocomax x KFC break giveaway'),
 ('if',r'รสต่อไป|รสชาติใหม่','IF next-flavour vote'),
 ('if',r'air ?force ?run','IF x Air Force Run by 7-Eleven'),
 ('if',r'ฟรุ๊?ต ?ที|fruits? ?tea|iffruits?tea|bounprem|บุ๋น|เปรม|prem_space|bb0un|milk ?pansa|milklove|khaotung|viewmim','IF Fruits Tea x presenter pairs (BounPrem, MilkLove, FirstKhaotung, ViewMim)'),
 ('if',r'เซียวจ้าน|xiao ?zhan|พี่จ้าน|肖战|yeye|เย่เย่|global brand ambassador','IF x Xiao Zhan (Global Brand Ambassador)'),
 ('if',r'superbrands','IF Superbrands 2026'),
 ('malee',r'zhang ?linghe|จางหลิงเห้อ|张凌赫','Malee Coco x Zhang Linghe (fan merch)'),
 ('malee',r'chen ?zhe ?yuan|chenzheyuan|เฉินเจ๋อหย่วน|หย่วน|陈哲远','Malee Coco x Chen Zhe Yuan'),
 ('malee',r'akimitsu','Akimitsu Tendon x Malee'),
 ('malee',r'mas\b|ความงาม|beauty','Malee MAS beauty ingredients (corporate)'),
 ('unif',r'jagabee|greenday','UNIF x Jagabee/Greenday Shopee promo'),
 ('unif',r'william|est_rvp|unifallyouneed|all ?you ?need|fresh ?delight|เอส|วิลเลี่ยม','Unif All You Need / Fresh Delight x WilliamEst'),
 ('unif',r'most powerful','Unif Most Powerful Brands 2026'),
 ('tipco',r'just ?squeezed|จัสท์|สควีซ|จู๊ยซ์','Just Squeezed by TIPCO launch'),
 ('tipco',r'great|เกรท|tipco ?herbs|ทิปโก้ เฮิร์บ','Tipco Herbs presenter teaser (#GreatWarintorn)'),
 ('tipco',r'พี่บี้|บี้|phep|เพ้บ|พึลลิ','organic: celebrity seen drinking Tipco')]
POSTCAMP={'1617605470407786':'Cocomax x KFC break giveaway','1636586655176334':'Cocomax Plus Magnesium x Billkin launch','1621973326637667':'Cocomax Plus Magnesium x Billkin launch','1624297989738534':'Cocomax Plus Magnesium x Billkin launch','1619575846877415':'Cocomax Plus Magnesium x Billkin launch','1626454062856260':'Cocomax Plus Magnesium x Billkin launch','1633329995502000':'Cocomax Plus Magnesium x Billkin launch',
 '1545056411059192':'IF next-flavour vote','1526173379614162':'IF x Air Force Run by 7-Eleven','pfbid0daXBkQPrNWnLTpRzJq56rapzEhhBcehMJa8HTpu5KZaJqV5qEKeQUr1ffuXbUsR5l':'IF x Air Force Run by 7-Eleven','pfbid02uP1eDCsTf4zmtjd5Nf5xPZkk2naB7XVr7rabo8ZBtjK4H9ij1evShxRqPdPrwKG6l':'IF Fruits Tea x presenter pairs (BounPrem, MilkLove, FirstKhaotung, ViewMim)','1517478747150292':'IF Fruits Tea x presenter pairs (BounPrem, MilkLove, FirstKhaotung, ViewMim)','1530654075832759':'IF x Xiao Zhan (Global Brand Ambassador)','1535104465387720':'IF x Xiao Zhan (Global Brand Ambassador)','1519361583628675':'IF YEYE keychain','1524863209745179':'IF 11.11','pfbid02Lw6wiqH5zYzqZ2taCm147BdwVhjecXpcj9US6NoL5m4jpLiVoCLSTVYMaueH4Hv1l':'IF Loy Krathong online','1541705438060956':'IF herbal drink 2 for 21.-','1543994527832047':'IF Superbrands 2026',
 '1534976475332368':'Malee Coco x Chen Zhe Yuan','1539268554903160':'Malee Coco x Chen Zhe Yuan','1552934950203187':'Malee Coco 7-Eleven promo','1653883550116968':'UNIF x Jagabee/Greenday Shopee promo','1563354915825855':'Just Squeezed by TIPCO launch','1149868280881341':'Tipco Herbs presenter teaser (#GreatWarintorn)','1160320483169454':'Tipco Herbs presenter teaser (#GreatWarintorn)'}
def first(rx,t):
    m=re.search(rx,t,re.I); return m
def quote(t,rx_list):
    for rx in rx_list:
        m=re.search(rx,t,re.I) if rx else None
        if m:
            s=max(0,m.start()-40); return t[s:s+120].replace('\n',' ').strip()
    return t[:120].replace('\n',' ').strip()
def label(brand,text,kind,author_is_page='',post_id=''):
    b=brand.lower(); t=text or ''
    pres=bool(re.search(PRES[b],t,re.I))
    if kind=='news': typ='news'
    elif author_is_page=='True' or kind=='x_brand': typ='brand'
    elif re.search(PAID,t,re.I): typ='paid'
    elif pres: typ='fan'
    else: typ='public'
    p=bool(re.search(POS,t,re.I)); n=bool(re.search(NEG,t,re.I))
    if re.search(TOP[-1][1],t,re.I): n=True
    sent='mixed' if p and n else 'positive' if p else 'negative' if n else 'neutral'
    if typ in ('news','paid','brand') and sent!='negative': sent='neutral' if typ!='brand' else sent
    tops=[k for k,rx in TOP if (rx and re.search(rx,t,re.I)) or (k=='presenter' and pres)] or ['other']
    camp=POSTCAMP.get(post_id,'')
    if not camp:
        for cb,rx,c in CAMP:
            if cb==b and re.search(rx,t,re.I): camp=c; break
    q=quote(t,[NEG if sent in('negative','mixed') else POS if sent=='positive' else None])
    return dict(type=typ,sentiment=sent,topics='|'.join(tops),campaign=camp,evidence_quote=q)
rows=[]
for _,r in R('fb_comments.csv').iterrows():
    pid=r.post_url.rstrip('/').split('/')[-1]
    key=r.comment_url or f"{r.post_url}#preview-{_}"
    rows.append(dict(item_url=key,brand=r.brand,channel='facebook_comment',item_date='',source_file='fb_comments.csv',**label(r.brand,r.comment_text,'fb',r.author_is_page,pid)))
for _,r in R('x_posts.csv').iterrows():
    rows.append(dict(item_url=r.post_url,brand=r.brand,channel='x',item_date=r.datetime,source_file='x_posts.csv',**label(r.brand,r.text,'x_brand' if r.post_type=='brand' else 'x')))
for _,r in R('pantip.csv').iterrows():
    rows.append(dict(item_url=r.url,brand=r.brand,channel='pantip',item_date=r.posted_at,source_file='pantip.csv',**label(r.brand,r.text,'pantip')))
for _,r in R('news.csv').iterrows():
    rows.append(dict(item_url=r.url,brand=r.brand,channel='news',item_date=r.published_at,source_file='news.csv',**label(r.brand,r.title,'news')))
L=pd.DataFrame(rows); L['brand']=L.brand.str.lower()
L['label_version']=VER; L['labeled_at']=LABELED_AT; L['override_note']=''
ov=os.path.join(D,'label_overrides.csv')
if os.path.exists(ov):
    for _,o in R('label_overrides.csv').iterrows():
        m=L.item_url==o.url
        if not m.any(): print('override url not found',o.url); continue
        L.loc[m,o.field]=o.value; L.loc[m,'label_version']=VER+'+manual'; L.loc[m,'override_note']=o.note
L['checky_status']='pending'
assert not L.duplicated(["item_url","brand"]).any()
L.to_csv(os.path.join(D,'labels.csv'),index=False)
print(len(L)); print(pd.crosstab(L.brand,L.type)); print(pd.crosstab(L.type,L.sentiment))
