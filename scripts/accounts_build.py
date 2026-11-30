import pandas as pd
D='/workspace/ci/data'; C='2026-11-30'
F=pd.read_csv(D+'/fb_posts.csv',dtype=str,keep_default_na=False)
T=pd.read_csv(D+'/tiktok_posts.csv',dtype=str,keep_default_na=False)
cov=pd.read_csv(D+'/fb_raw/r1630/_coverage.csv',dtype=str,keep_default_na=False)
rows=[]
def add(**k):
    base=dict(brand='',platform='',handle='',account_url='',followers='',followers_source_url='',followers_collected='',followers_method='',
              last_post_date='',posts_current='',posts_previous='',previous_coverage='',counts_source_url='',counts_method='',counts_collected='',note='')
    base.update(k); rows.append(base)
fbf={'MaleeSociety':('malee','232443'),'Tipco.HealthSociety':('tipco','239591'),'TipcoWellnessHerb.Official':('tipco','4919'),'ILoveUnif':('unif','224465'),'ifofficialTH':('if','169975'),'CocomaxThailand':('cocomax','45114')}
partial={'Tipco.HealthSociety':'2026-10-27','CocomaxThailand':'2026-10-20'}
for pg,(b,fol) in fbf.items():
    s=F[F.page==pg]; url=f'https://www.facebook.com/{pg}/'
    feed=cov[(cov.page==pg)&(cov.source=='page_feed')].earliest.iloc[0][:10]
    reels=cov[(cov.page==pg)&(cov.source=='reels_tab')].earliest.iloc[0][:10]
    pc=str((s.window=='current').sum()); pp=str((s.window=='previous').sum())
    if pg in partial:
        prevcov=f'partial: page feed reaches back only to {feed}; before that only reels (reels tab back to {reels}). {pp} posts found = lower bound, not a full count'
        pp=f'{pp} (partial, lower bound)'
    else: prevcov=f'complete for the crawler feed (feed back to {feed}, reels back to {reels}); the crawler feed can skip a post'
    add(brand=b,platform='facebook',handle=pg,account_url=url,followers=fol,followers_source_url=url,followers_collected=C,
        followers_method='og:description on official page (facebookexternalhit/Googlebot UA)',last_post_date=s.datetime.max()[:10],
        posts_current=pc,posts_previous=pp,previous_coverage=prevcov,counts_source_url=url+' + '+url+'reels/',counts_method='Googlebot UA page HTML (feed ~20 posts) + reels tab',counts_collected=C)
ttf={'malee_onlinestore':('malee','5260'),'tipco.online':('tipco','13100'),'iloveunif':('unif','34300'),'if_thailand_official':('if','6884'),'cocomaxofficial':('cocomax','68')}
for h,(b,fol) in ttf.items():
    s=T[T.handle==h]; url=f'https://www.tiktok.com/@{h}'
    note='full public list is only 5 posts (16-20 Nov 2026); account appears new' if h=='cocomaxofficial' else 'post list reaches back before 1 Oct 2026, so both windows are complete'
    add(brand=b,platform='tiktok',handle=h,account_url=url,followers=fol,followers_source_url=f'https://www.tiktok.com/embed/@{h}',followers_collected=C,
        followers_method='TikTok creator embed followerCount',last_post_date=s.post_datetime_bkk.max()[:10] if len(s) else 'no data',
        posts_current=str((s.window=='current').sum()),posts_previous=str((s.window=='previous').sum()),
        previous_coverage='no posts exist in Oct 2026 (account starts 16 Nov)' if h=='cocomaxofficial' else 'complete',
        counts_source_url=url,counts_method='yt-dlp --flat-playlist (curl_cffi), playlist-end 40',counts_collected=C,note=note)
X=pd.read_csv(D+'/x_accounts.csv',dtype=str,keep_default_na=False)
for b in ['malee','tipco','unif','if','cocomax']:
    xs=X[(X.brand==b)&(X.account_role=='official_brand')]
    if len(xs)==0:
        add(brand=b,platform='x',followers='no data',last_post_date='no data',posts_current='no data',posts_previous='no data',
            note='no official X account found (handles searched: '+X[X.brand==b].handles_searched.iloc[0]+')' if (X.brand==b).any() else 'no official X account found'); continue
    r=xs.iloc[0]; lp=r.last_post_at[:10]
    add(brand=b,platform='x',handle=r.handle,account_url=r.profile_url,followers=r.followers,followers_source_url=r.profile_url,followers_collected=r.collected_at,
        followers_method=r.method,last_post_date=lp,posts_current='0',posts_previous='0',previous_coverage='complete (last post before both windows)',
        counts_source_url=r.profile_url,counts_method='last_post_at from X API user timeline; last post is before 1 Oct 2026',counts_collected=r.collected_at,
        note='brand mentions by the public are in x_posts.csv, not counted here')
ig={'malee':('malee_thailand','8653',''),'tipco':('tipco.official','1830','OG shows 1,824; page JSON follower_count 1830'),'unif':('iloveunif','1724',''),'if':('iffruitamin','21893','OG shows 22K'),'cocomax':('cocomax_live','5627','')}
for b,(h,fol,n) in ig.items():
    url=f'https://www.instagram.com/{h}/'
    add(brand=b,platform='instagram',handle=h,account_url=url,followers=fol,followers_source_url=url,followers_collected=C,
        followers_method='Googlebot UA on official profile (og:description / follower_count)',last_post_date='no data',posts_current='no data',posts_previous='no data',
        note=('IG post list not collected in this phase (no login); '+n).strip('; '))
A=pd.DataFrame(rows); A.to_csv(D+'/accounts.csv',index=False); print(A[['brand','platform','handle','followers','last_post_date','posts_current','posts_previous']].to_string())
# previous-window coverage file
cv=[]
for r in rows:
    if r['platform'] in('facebook','tiktok','x'):
        cv.append(dict(brand=r['brand'],platform=r['platform'],handle=r['handle'],window='previous (2026-10-01..2026-10-30 BKK)',
          status='partial' if 'partial' in r['previous_coverage'] else ('no data' if r['posts_previous']=='no data' else 'complete'),
          note=r['previous_coverage'] or r['note'],source_url=r['counts_source_url'],collected=C))
cv.append(dict(brand='all',platform='x_mentions',handle='equal_v2 query set',window='previous',status='complete',note='same queries as current; full-archive search, paged to the end',source_url='X API search_posts_all',collected=C))
pd.DataFrame(cv).to_csv(D+'/coverage_previous.csv',index=False)
