import pandas as pd,json,datetime
D='/workspace/ci/data'; NOW=datetime.datetime.now().astimezone().isoformat(timespec='seconds')
L=pd.read_csv(D+'/labels.csv',dtype=str,keep_default_na=False)
F=pd.read_csv(D+'/fb_posts.csv',dtype=str,keep_default_na=False)
T=pd.read_csv(D+'/tiktok_posts.csv',dtype=str,keep_default_na=False)
X=pd.read_csv(D+'/x_posts.csv',dtype=str,keep_default_na=False)
n=lambda s: pd.to_numeric(s,errors='coerce').fillna(0)
BR=['malee','cocomax','if','unif','tipco']
WIN={'current':'2026-10-31..2026-11-30','previous':'2026-10-01..2026-10-30'}
# ---------- sentiment, both windows ----------
def block(df):
    c=df.sentiment.value_counts().to_dict(); tot=len(df)
    pos,neg,neu,mix=[int(c.get(k,0)) for k in ['positive','negative','neutral','mixed']]
    return dict(total=tot,positive=pos,neutral=neu,negative=neg,mixed=mix,
        net_sentiment=round((pos-neg)/tot,3) if tot else None,
        positive_share=round(pos/tot,3) if tot else None,negative_share=round(neg/tot,3) if tot else None)
sent={}
for b in BR:
    sent[b]={}
    for w in WIN:
        d=L[(L.brand==b)&(L.window==w)]; org=d[d.type.isin(['public','fan'])]
        sent[b][w]=dict(all=block(d),organic=block(org),
            by_channel={ch:block(org[org.channel==ch]) for ch in sorted(org.channel.unique())},
            presenter_only_positive=int(((org.sentiment=='positive')&(org.presenter_only=='true')).sum()))
    a,p=sent[b]['current']['organic'],sent[b]['previous']['organic']
    sent[b]['delta_organic']=dict(total=a['total']-p['total'],
        net_sentiment=None if a['net_sentiment'] is None or p['net_sentiment'] is None else round(a['net_sentiment']-p['net_sentiment'],3),
        negative=a['negative']-p['negative'])
sentiment_doc=dict(windows=WIN,timezone='Asia/Bangkok',source_file='data/labels.csv',
  method='Each labelled item counted once per brand. window comes from item_date (X, news, Pantip) or, for Facebook comments, from the parent post date (comment times are not public). organic = type in {public, fan}; all = every labelled item incl. brand/paid/news. net_sentiment = (positive - negative) / total. mixed counts in total but not in net.',
  browser_recompute='labels.csv has brand, channel, type, sentiment, presenter_only, window: filter window in {current, previous}, type in {public, fan}, group by brand, then count sentiment values. All 1192 rows have a window value, so the browser can recompute these numbers exactly.',
  caveats=['Facebook comment previews are capped (~10 per post) and only for posts in fb_posts.csv, so FB comment volume is a sample, not a total.',
           'Malee X volume is small (current 16, previous 29); a net-sentiment change on this base is not statistically meaningful.',
           'Facebook previous window for Tipco Health Society and Cocomax is partial (feed from 27 Oct / 20 Oct), so their previous comment samples are thinner.'],
  by_brand=sent)
# ---------- owned activity ----------
def own(b):
    Bf={'malee':'Malee','cocomax':'Cocomax','if':'IF','unif':'Unif','tipco':'Tipco'}[b]
    r={}
    for w in WIN:
        f=F[(F.brand==Bf)&(F.window==w)]; t=T[(T.brand==b)&(T.window==w)]; x=X[(X.brand==b)&(X.window==w)]
        r[w]=dict(fb_posts=len(f),fb_engagement=int((n(f.reactions)+n(f.comments)+n(f.shares)).sum()),tiktok_posts=len(t),
                  tiktok_views=int(n(t.views).sum()),x_mentions=len(x),x_engagement=int(n(x.likes).sum()+n(x.reposts).sum()+n(x.replies).sum()+n(x.quotes).sum()))
    return r
activity={b:own(b) for b in BR}
activity['cocomax']['previous']['fb_coverage']='partial: CocomaxThailand feed only from 2026-10-20 (earlier only reels); fb_posts and fb_engagement are lower bounds'
activity['tipco']['previous']['fb_coverage']='partial: Tipco.HealthSociety feed only from 2026-10-27 (earlier only reels); TipcoWellnessHerb complete; fb numbers are lower bounds'
# ---------- weekly bins & alerts ----------
ends=pd.date_range(end='2026-11-30',periods=9,freq='7D')
labels_=[(max(e-pd.Timedelta(days=6),pd.Timestamp('2026-10-01')).date().isoformat(),e.date().isoformat()) for e in ends]
def weekly(dates):
    d=pd.to_datetime(dates.str[:10]); return [int(((d>=pd.Timestamp(s))&(d<=pd.Timestamp(e))).sum()) for s,e in labels_]
alerts=[]
def links(df,datecol,urlcol,s,e,k=5,eng=None):
    d=df[(df[datecol].str[:10]>=s)&(df[datecol].str[:10]<=e)].copy()
    if eng is not None: d['_e']=eng(d); d=d.sort_values('_e',ascending=False)
    return d[urlcol].head(k).tolist()
Bmap={'malee':'Malee','cocomax':'Cocomax','if':'IF','unif':'Unif','tipco':'Tipco'}
for b in BR:
    f=F[(F.brand==Bmap[b])&F.window.isin(WIN)]; t=T[(T.brand==b)&T.window.isin(WIN)]
    owned=[a+c for a,c in zip(weekly(f.datetime),weekly(t.post_datetime_bkk))]
    xm=weekly(X[X.brand==b].datetime)
    for kind,series,src in [('owned_post_spike',owned,'fb_posts.csv + tiktok_posts.csv'),('mention_spike',xm,'x_posts.csv')]:
        avg=sum(series)/len(series)
        for (s,e),v in zip(labels_,series):
            if b!='malee' and v>=3 and avg>0 and v>=3*avg:
                if kind=='owned_post_spike':
                    ev=links(f,'datetime','post_url',s,e)+links(t,'post_datetime_bkk','post_url',s,e)
                else:
                    ev=links(X[X.brand==b],'datetime','post_url',s,e,eng=lambda d:n(d.likes)+n(d.reposts)+n(d.replies)+n(d.quotes))
                alerts.append(dict(id=f'{kind}-{b}-{s}',type=kind,brand=b,severity='medium' if v>=5*avg else 'low',
                    title_en=f"{b.upper() if b=='if' else b.title()} {'owned posts' if kind=='owned_post_spike' else 'X mentions'} {s}..{e}: {v} vs 9-week average {avg:.1f} ({v/avg:.1f}x)",
                    metric=dict(week=f'{s}..{e}',count=v,avg_9_weeks=round(avg,2),ratio=round(v/avg,2),weekly_series=series,week_bins=[f'{a}..{z}' for a,z in labels_]),
                    evidence=ev,source_file=src,method='7-day bins ending 30 Nov 2026 (first bin 1-5 Oct is 5 days); average over all 9 bins incl. the spike week; rule count>=3 and >=3x average',collected='2026-11-30'))
neg=L[(L.brand=='malee')&(L.sentiment.isin(['negative','mixed']))]
for _,r in neg.iterrows():
    alerts.append(dict(id='malee-neg-'+r.item_url.split('=')[-1].split('/')[-1],type='malee_negative',brand='malee',
        severity='high' if 'quality' in r.topics else 'medium' if r.type in('public',) else 'low',
        title_en='Malee negative ('+r.window+', '+r.channel+'): '+r.translation_en[:110],topics=r.topics,window=r.window,
        evidence=[r.item_url],quote_th=r.evidence_quote[:200],translation_en=r.translation_en,source_file='labels.csv',
        method='label sentiment negative/mixed (rules-v1 + v2 + manual review)',collected='2026-11-30'))
# keyword alerts (curated from scan; every link verified in the data files)
kw=[('health_claim','cocomax','medium','Cocomax "Plus Magnesium" launch: owned posts say added magnesium "helps refresh"; a fan post repeats "magnesium helps reduce fatigue, supports muscles and nerves". Function claims now circulate around a competitor product.',
     ['https://www.facebook.com/CocomaxThailand/posts/1621973326637667','https://www.facebook.com/CocomaxThailand/posts/1624297989738534','https://www.tiktok.com/@cocomaxofficial/video/7708623887772224774','https://x.com/toddxsn/status/2121255487186567212'],'magnesium / แมกนีเซียม / ลดความเหนื่อยล้า'),
    ('health_claim','unif','low','Unif All You Need: fans cite "fibre 10,000 mg" from the label; an older Unif Fresh copy lists vitamins A/B/C and collagen "nourishes skin, eyes, brain".',
     ['https://x.com/hope_bpn/status/2118645629505401298','https://x.com/JKRIDER8/status/2112810187463721248'],'fibre / ไฟเบอร์ / วิตามิน / คอลลาเจน / บำรุง'),
    ('quality_keyword','malee','high','Malee Coco bought at 7-Eleven looked tea-coloured; customer asks if it is abnormal. The page replied publicly asking to move to inbox; outcome not visible.',
     ['https://www.facebook.com/MaleeSociety/posts/1552934950203187?comment_id=1138645248968073','https://www.facebook.com/MaleeSociety/posts/1552934950203187'],'ผิดปกติ (abnormal) / colour'),
    ('quality_keyword','tipco','low','X user tags Tipco marketing: "don\'t ruin the name of a premium juice maker" in a post about orange supply and grade (previous window).',
     ['https://x.com/Arkoiiz/status/2115823914152866087'],'เสียชื่อ / เกรดไม่ผ่าน')]
for t_,b,sev,title,ev,k in kw:
    alerts.append(dict(id=f'{t_}-{b}-{ev[0].rstrip("/").split("/")[-1][:24]}',type=t_,brand=b,severity=sev,title_en=title,keywords=k,evidence=ev,
        source_file='x_posts.csv / fb_posts.csv / fb_comments.csv / tiktok_posts.csv',method='regex keyword scan over all collected text (both windows), then manual check to drop false hits (e.g. พิเศษ matching เศษ)',collected='2026-11-30'))
order={'high':0,'medium':1,'low':2}; alerts.sort(key=lambda a:order[a['severity']])
json.dump(dict(generated_at=NOW,timezone='Asia/Bangkok',windows=WIN,rules=['any Malee negative/mixed label','competitor weekly owned-post count or X-mention count >=3x its 9-week average (and >=3)','health-claim or contamination/quality keywords (manually verified)'],
    alerts=alerts),open(D+'/alerts.json','w'),ensure_ascii=False,indent=1)
# ---------- recommendations ----------
a=activity
rec=[
 dict(id='qa-colour-complaint',title_en='Close the loop on the "tea-coloured" Malee Coco complaint',title_th='ติดตามเคสมาลีโคโค่สีเหมือนน้ำชาให้จบ',
   severity='high',risk='A visible product-quality question on Malee\'s own promo post (26 Nov). If it is a real defect and goes viral, it hits the brand at its main 7-Eleven channel.',
   evidence=['https://www.facebook.com/MaleeSociety/posts/1552934950203187?comment_id=1138645248968073'],
   actions=dict(now=['Customer Care: confirm the inbox case, get lot code and photo, reply publicly when resolved','QA: check retained samples of that lot for colour change (e.g. browning)'],
                d30=['QA + Customer Care: write a short public answer on why natural coconut water can change colour (only if QA confirms it is not a defect)'],
                d90=['QA: track colour/quality comments monthly from this dashboard; target zero unanswered quality comments']),
   owner_team='QA',support_teams=['Customer Care'],kpi='Quality comments answered within 24 h (target 100%); repeat colour complaints next 30 days (target 0)'),
 dict(id='brand-share-of-voice',title_en='Malee is the quietest brand in the set; activity fell vs October',title_th='เสียงของมาลีน้อยที่สุดในกลุ่ม และลดลงจากเดือนตุลาคม',
   severity='high',risk=f"Malee FB posts {a['malee']['previous']['fb_posts']} -> {a['malee']['current']['fb_posts']}, FB engagement {a['malee']['previous']['fb_engagement']} -> {a['malee']['current']['fb_engagement']}, X mentions {a['malee']['previous']['x_mentions']} -> {a['malee']['current']['x_mentions']}. Current X mentions: IF {a['if']['current']['x_mentions']}, Unif {a['unif']['current']['x_mentions']}, Cocomax {a['cocomax']['current']['x_mentions']}. Malee TikTok last post 15 Jul 2026; official X last post 19 Jul 2022.",
   evidence=['https://www.facebook.com/MaleeSociety/','https://www.tiktok.com/@malee_onlinestore','https://x.com/malee_thailand'],
   actions=dict(now=['Marketing: set a minimum cadence (e.g. 3 FB posts/week) for December'],d30=['Marketing: restart TikTok @malee_onlinestore with Chen Zhe Yuan / Malee Coco content reused from FB'],
                d90=['Brand: decide whether to revive or retire X @malee_thailand (178 followers, idle since 2022)']),
   owner_team='Marketing',support_teams=['Brand'],kpi='Malee FB posts/week >=3; Malee X mentions per 30 days back above October level (29); TikTok posts in window >0'),
 dict(id='brand-competitor-functional',title_en='Competitors are moving to functional claims (magnesium, fibre)',title_th='คู่แข่งเริ่มขายจุดเด่นด้านฟังก์ชัน (แมกนีเซียม ไฟเบอร์)',
   severity='medium',risk='Cocomax launched "Plus Magnesium" with Billkin (15 FB posts + 5 TikTok in the current window, X mentions spiked 10-16 Nov). Unif All You Need fans repeat "fibre 10,000 mg". Malee Coco messaging is mood/presenter-based only.',
   evidence=['https://www.facebook.com/CocomaxThailand/posts/1621973326637667','https://www.tiktok.com/@cocomaxofficial/video/7708623887772224774','https://x.com/hope_bpn/status/2118645629505401298'],
   actions=dict(now=['Brand: brief the team on the Cocomax Plus Magnesium launch and price (21 baht promo at 7-Eleven)'],d30=['QA: list which nutrition/function claims Malee Coco can legally make from current specs'],
                d90=['Brand: decide on a functional angle or a clear "100% natural" counter-message']),
   owner_team='Brand',support_teams=['QA','Marketing'],kpi='Decision memo by end of Q1; Malee organic positive share holds or rises vs Cocomax'),
 dict(id='sales-merch-fulfilment',title_en='Fix merch/bundle fulfilment friction in Chen Zhe Yuan promos',title_th='แก้ปัญหาการสั่งและจัดส่งชุดของพรีเมียม Chen Zhe Yuan',
   severity='medium',risk='The October fan bundles drove Malee\'s best FB engagement, but comments show sold-out frustration and an unclear bundle (keychain ordered without coconut water). Fans resell Malee cups on X at 199-499 baht, so demand is above supply.',
   evidence=['https://www.facebook.com/MaleeSociety/posts/1520481643448518?comment_id=1532079368758555','https://www.facebook.com/MaleeSociety/posts/1496994325797250?comment_id=2159751854888859','https://x.com/zonzon21_/status/2123589933667594704','https://www.facebook.com/MaleeSociety/posts/1496994325797250'],
   actions=dict(now=['Customer Care: answer the open bundle-content question'],d30=['Sales: state bundle contents clearly; add a waitlist/second round for sold-out merch'],d90=['Sales + Marketing: size merch runs from pre-order data']),
   owner_team='Sales',support_teams=['Customer Care','Marketing'],kpi='Negative fulfilment comments per campaign (target 0); sell-through and waitlist size'),
 dict(id='marketing-presenter-dependence',title_en='Most positive talk is about the presenter, not the product',title_th='คำชมส่วนใหญ่เป็นเรื่องพรีเซนเตอร์ ไม่ใช่ตัวสินค้า',
   severity='low',risk=f"Malee current organic positives: {sent['malee']['current']['organic']['positive']}, of which presenter-only {sent['malee']['current']['presenter_only_positive']}; previous {sent['malee']['previous']['organic']['positive']} / {sent['malee']['previous']['presenter_only_positive']}. One October post said the ad behind-the-scenes lowered their liking.",
   evidence=['https://x.com/bibambluu/status/2113721543251681480'],
   actions=dict(now=['Marketing: add product-taste hooks (taste, freshness, price) to presenter posts'],d30=['Marketing: run one product-led post per week and compare engagement'],d90=['Brand: review presenter ROI against product-mention share']),
   owner_team='Marketing',support_teams=['Brand'],kpi='Share of Malee positive items with a product topic (taste/price/quality) up month on month'),
]
json.dump(dict(generated_at=NOW,timezone='Asia/Bangkok',windows=WIN,note='All numbers computed from data/*.csv in this folder; recommendations are drafts for the team, not sent anywhere.',
    recommendations=rec,activity_by_brand=activity,sentiment=sentiment_doc),open(D+'/recommendations.json','w'),ensure_ascii=False,indent=1)
print(len(rec),'recs;',len(alerts),'alerts'); print(pd.Series([x['type'] for x in alerts]).value_counts().to_dict())
for x in alerts:
    if 'spike' in x['type']: print(x['title_en'])
print(json.dumps({b:{w:sent[b][w]['organic'] for w in WIN} for b in BR})[:1500])
print(json.dumps(activity))
