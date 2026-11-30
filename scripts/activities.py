"""Build data/activities.csv: one row per brand move. Metrics are copied as shown in source files (no estimates)."""
import pandas as pd, re, os
D=os.path.join(os.path.dirname(__file__),'..','data'); R=lambda f: pd.read_csv(os.path.join(D,f),dtype=str,keep_default_na=False)
fb=R('fb_posts.csv'); ads=R('meta_ads.csv'); L=R('labels.csv'); news=R('news.csv')
fbi=fb.set_index('post_id')
ADPAGE={'Cocomax':'Cocomax Thailand','Malee':'Malee','IF':'อีฟ - if','Tipco':'Tipco Health Society|Tipco Herbs','Unif':'__none__'}
# (brand, date, type, title, channel, fb_post_ids, ad_regex, label_campaign, extra_urls)
M=[
('Cocomax','2026-10-31','event','Makro HoReCa 2026 booth','facebook',['1605646954936971'],r'horeca',None,[]),
('Cocomax','2026-11-10','giveaway','KFC break giveaway round 2','facebook',['1617605470407786'],r'kfc','Cocomax x KFC break giveaway',[]),
('Cocomax','2026-11-12','product launch','Cocomax Plus Magnesium x Billkin (teaser 12 Nov, launch 14 Nov, follow-ups)','facebook|x|news',['1619575846877415','1621973326637667','1624297989738534','1626454062856260','1633329995502000','1634533715381628','1636586655176334','1640134008154932'],r'แมกนีเซียม|บิวกิ้น|พลัส','Cocomax Plus Magnesium x Billkin launch',['https://food.trueid.net/detail/endYoDK8YBEx','https://www.siamzone.com/ig/m/4032213416785459752']),
('Cocomax','2026-11-12','price promo','1L promo (stock-up)','facebook',['1619732960195037'],None,None,[]),
('Cocomax','2026-11-14','price promo','Plus Magnesium 7-day promo at 7-Eleven (21.- from 25.-)','facebook',['1622000883301578'],r'ลดอย่างแรง|21\.-',None,[]),
('Cocomax','2026-11-24','price promo','Buy more save more (2 for 45.-)','facebook',['1632306345604365'],r'ยิ่งซื้อ',None,[]),
('Cocomax','2026-11-24','seasonal','Loy Krathong post','facebook',['1632345345600465'],None,None,[]),
('IF','2026-11-04','product/presenter','IF Fruits Tea: Siam blind tasting; drinking-pose contest (18 Nov); presenter-pair fan push','facebook|x',['1517478747150292','pfbid02uP1eDCsTf4zmtjd5Nf5xPZkk2naB7XVr7rabo8ZBtjK4H9ij1evShxRqPdPrwKG6l'],r'ฟรุ๊ต|fruit','IF Fruits Tea x presenter pairs (BounPrem, MilkLove, FirstKhaotung, ViewMim)',[]),
('IF','2026-11-06','promo','YEYE keychain (buy IF coconut water)','facebook',['1519361583628675'],r'yeye',None,[]),
('IF','2026-11-11','seasonal','11.11 singles day post','facebook',['1524863209745179'],None,None,[]),
('IF','2026-11-12','event/giveaway','Air Force Run by 7-Eleven (15 tickets giveaway on 23 Nov)','facebook',['1526173379614162','pfbid0daXBkQPrNWnLTpRzJq56rapzEhhBcehMJa8HTpu5KZaJqV5qEKeQUr1ffuXbUsR5l'],r'air ?force','IF x Air Force Run by 7-Eleven',[]),
('IF','2026-11-16','presenter','Xiao Zhan Global Brand Ambassador posts','facebook|x',['1530654075832759','1535104465387720'],r'เซียวจ้าน|จ้าน','IF x Xiao Zhan (Global Brand Ambassador)',[]),
('IF','2026-11-24','seasonal','Loy Krathong online + fortune','facebook',['pfbid02Lw6wiqH5zYzqZ2taCm147BdwVhjecXpcj9US6NoL5m4jpLiVoCLSTVYMaueH4Hv1l'],None,None,[]),
('IF','2026-11-26','price promo','IF herbal drink 350 ml 2 for 21.- (7 days)','facebook',['1541705438060956'],r'สมุนไพร',None,[]),
('IF','2026-11-28','award','Superbrands 2026 (3rd year)','facebook',['1543994527832047'],None,'IF Superbrands 2026',[]),
('IF','2026-11-29','engagement contest','Next-flavour vote #อีฟรสต่อไปให้คุณเลือก','facebook',['1545056411059192'],None,'IF next-flavour vote',[]),
('IF','2026-11-10','corporate','IF Cafe Shanghai (IFBH) in Commerce Ministry talks','news',[],None,None,['https://www.posttoday.com/smart-sme/751754']),
('Malee','2026-10-31','seasonal','Malee Tropical Halloween','facebook',['1525576579605691'],None,None,[]),
('Malee','2026-11-09','giveaway','Malee Coco x Chen Zhe Yuan set giveaway winners (+reserve list 13 Nov)','facebook|x',['1534976475332368','1539268554903160'],None,'Malee Coco x Chen Zhe Yuan',[]),
('Malee','2026-11-15','event','Bangsaen 42 run finish-line sampling','facebook',['1541534708009878'],None,None,[]),
('Malee','2026-11-26','price promo','Malee Coco 7-Eleven 2 for 38.- (members 37.-), 26 Nov-2 Dec','facebook|meta_ads',['1552934950203187'],r'38\.-','Malee Coco 7-Eleven promo',[]),
('Malee','2026-11-05','corporate','MAS beauty ingredients at in-cosmetics Asia 2026 (news)','news',[],None,None,[]),
('Malee','2026-11-12','financial','Q3/2569 results and Future 50 award (news)','news',[],None,None,[]),
('Unif','2026-11-06','presenter','Unif All You Need / Fresh Delight x WilliamEst (TikTok vlog 6 Nov; fan push on X)','x',[],None,'Unif All You Need / Fresh Delight x WilliamEst',[]),
('Unif','2026-11-11','award','Most Powerful Brands of Thailand 2026: fruit juice','news',[],None,None,['https://www.thenewsmatters.com/post/chula-the-most-powerful-brands-of-thailand-2026-winners']),
('Unif','2026-11-22','promo','UNIF x Jagabee/Greenday Shopee collaboration','facebook',['1653883550116968'],None,None,[]),
('Tipco','2026-11-04','product launch','Just Squeezed by TIPCO (pineapple 4 Nov, pomegranate 12 Nov, 7-Eleven 16 Nov, MuvMi caravan 19 Nov, 49.- per 250 ml)','facebook|news|x',['1538811578280189','1547867674041246','1552622373565776','1554250250069655','1554595706701776','1560923809402299','1563354915825855','1565179285643418','1563372352490778'],r'just squeezed|จัสท์|สควีซ','Just Squeezed by TIPCO launch',['https://salehere.co.th/articles/tipco-just-squeezed-fruit-juice']),
('Tipco','2026-11-09','loyalty','TIPCO Society points promo','facebook',['1544523977708949','1556778986483448'],r'society|แต้ม',None,[]),
('Tipco','2026-11-11','price promo','Tipco coconut water 100% 1L pair promo','facebook|x',['1546385364189477'],r'มะพร้าว',None,[]),
('Tipco','2026-11-17','event','Kids farm trip post','facebook',['1553296580165022'],None,None,[]),
('Tipco','2026-11-25','price promo','TIPCO x TULIP payday promo','facebook',['1561897965971550'],r'tulip|payday',None,[]),
('Tipco','2026-11-08','presenter teaser','Tipco Herbs presenter teaser (#GreatWarintorn; 8 & 18 Nov teasers, B&W 1-3 on 21-23 Nov)','facebook',['1149868280881341','1160320483169454','1163915356143300','1164433096091526','1165483739319795'],r'great|เกรท',None,[]),
('Tipco','2026-11-13','financial','TIPCO Q3/2569: net profit 100.97 MB vs 22.91 MB','news',[],None,None,['https://www.efin.finance/th/stock/news/detail/3xd1AA','https://www.hooninside.com/news-feed/423065/view/']),
]
rows=[]
for b,dt,typ,title,ch,ids,adrx,camp,extra in M:
    urls=[];mets=[]
    for i in ids:
        r=fbi.loc[i]; urls.append(r.post_url); mets.append(f"{r.datetime[:10]} R{r.reactions}/C{r.comments}/S{r.shares}")
    n_ads=''
    if adrx:
        a=ads[ads.page.str.contains(ADPAGE[b])&ads.text_snippet.str.contains(adrx,case=False,regex=True)]
        n_ads=str(len(a)); urls+=a.ad_library_url.tolist()[:3]
    nx=''
    if camp:
        l=L[(L.campaign==camp)]
        nx=f"X posts {(l.channel=='x').sum()}; FB comments (preview) {(l.channel=='facebook_comment').sum()}"
    if ch=='news' and not extra:
        nn=news[(news.brand==b)&news.published_at.str.startswith(dt)]; urls+=nn.url.tolist()
    urls+=extra
    rows.append(dict(brand=b,date=dt,type=typ,title=title,channel=ch,evidence_urls=' '.join(urls),
        fb_metrics_as_shown='; '.join(mets),active_meta_ads_matching=n_ads,labeled_items=nx,
        collected_at='fb 2026-11-30T14:05:00+07:00; ads 2026-11-30T11:52+07:00; labels 2026-11-30T15:30:00+07:00',
        method='FB posts: Googlebot page fetch (fb_posts.csv); ads: Meta Ad Library Googlebot fetch, text regex match (meta_ads.csv, first page only for Tipco pages); X/FB-comment counts from labels.csv campaign field'))
A=pd.DataFrame(rows).sort_values(['brand','date']); A.to_csv(os.path.join(D,'activities.csv'),index=False); print(len(A)); print(A[['brand','date','title','active_meta_ads_matching','labeled_items']].to_string(max_colwidth=50))
