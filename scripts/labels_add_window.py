import pandas as pd,re
D='/workspace/ci/data'
L=pd.read_csv(D+'/labels.csv',dtype=str,keep_default_na=False)
F=pd.read_csv(D+'/fb_posts.csv',dtype=str,keep_default_na=False)
C=pd.read_csv(D+'/fb_comments.csv',dtype=str,keep_default_na=False)
def win(d):
    d=d[:10]
    if '2026-10-31'<=d<='2026-11-30': return 'current'
    if '2026-10-01'<=d<='2026-10-30': return 'previous'
    return 'outside' if d else ''
pw=dict(zip(F.post_id,F.window)); pd_=dict(zip(F.post_id,F.datetime))
import glob,os,datetime as dt
for f in glob.glob(D+'/fb_raw/r1630/posts/pfbid*.html')+glob.glob(D+'/fb_raw/posts/pfbid*.html'):
    k=os.path.basename(f)[:-5]
    if k in pw: continue
    m=re.search(r'"creation_time":(\d+)',open(f,encoding='utf-8',errors='ignore').read())
    if m:
        d=dt.datetime.fromtimestamp(int(m.group(1))).strftime('%Y-%m-%d %H:%M:%S +07:00')
        pd_[k]=d; pw[k]=win(d)
W=[];B=[]
for _,r in L.iterrows():
    if r.channel=='facebook_comment':
        m=re.search(r'/(?:posts|videos|reel)/(\d+|pfbid\w+)',r.item_url) or re.search(r'(\d{12,})',r.item_url)
        pid=m.group(1) if m else ''
        w=pw.get(pid,''); W.append(w or 'unknown'); B.append(f'parent post date {pd_.get(pid,"?")[:10]} (comment time not public)')
    else:
        W.append(win(r.item_date) or 'unknown'); B.append('item_date')
L['window']=W; L['window_basis']=B
L.to_csv(D+'/labels.csv',index=False)
print(pd.crosstab([L.channel],L.window))
