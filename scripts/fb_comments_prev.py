import re,json,os,subprocess,time
import pandas as pd
D='/workspace/ci/data'; OUT=D+'/fb_raw/r1630/posts'
UA='Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
NOW='2026-11-30T17:00:00+07:00'
p=pd.read_csv(D+'/fb_posts.csv',dtype=str,keep_default_na=False)
c=pd.read_csv(D+'/fb_comments.csv',dtype=str,keep_default_na=False)
c.to_csv(D+'/fb_raw/fb_comments.before_prev.csv',index=False)
if 'window' not in c.columns: c['window']='current'
def redact(txt,rj):
    try: rr=json.loads(rj)
    except Exception: return txt
    u=txt.encode('utf-16-le')
    for o,l in sorted([(x['offset'],x['length']) for x in rr if (x.get('entity') or {}).get('__typename') in ('User','Page')],reverse=True):
        u=u[:2*o]+'[user]'.encode('utf-16-le')+u[2*(o+l):]
    return u.decode('utf-16-le')
rows=[];stats=[]
tg=p[(p.window=='previous')&(p.comments.str.isdigit())&(p.comments!='0')]
for r in tg.itertuples():
    key=r.post_url.rstrip('/').split('/')[-1]; f=f'{OUT}/{key}.html'
    if not os.path.exists(f):
        subprocess.run(['curl','-sL','--compressed','-A',UA,'-H','Accept-Language: th-TH',r.post_url,'-o',f]); time.sleep(4)
    h=open(f,encoding='utf-8',errors='ignore').read()
    own=re.search(r'"owning_profile":\{[^{}]*?"id":"(\d+)"',h); own=own.group(1) if own else None
    pos=[(m.start(),m.group(1)) for m in re.finditer(r'"legacy_fbid":"(\d+)"',h)]; auth={}
    for k,(st,cid) in enumerate(pos):
        en=pos[k+1][0] if k+1<len(pos) else st+30000
        a=re.search(r'"author":\{"__typename":"\w+","id":"(\d+)"',h[st:en])
        if a and cid not in auth: auth[cid]=a.group(1)
    seen=set();n=0
    for m in re.finditer(r'"legacy_fbid":"(\d+)","depth":(\d+),"body":\{"text":"((?:[^"\\]|\\.)*)","ranges":(\[.*?\])\},"attachments"',h):
        cid=m.group(1)
        if cid in seen: continue
        seen.add(cid); n+=1
        rows.append(dict(brand=r.brand,post_url=r.post_url,comment_id=cid,comment_url=f'{r.post_url}?comment_id={cid}',depth=m.group(2),
          author_is_page=('' if own is None or cid not in auth else str(auth[cid]==own)),comment_text=redact(json.loads('"'+m.group(3)+'"'),m.group(4)),
          collected_at=NOW,method='googlebot_html post page preview comments (legacy_fbid+depth+body.text); no login; commenter names not stored',window='previous'))
    stats.append((r.brand,key,r.comments,n))
new=pd.DataFrame(rows)
new=new[~new.comment_url.isin(set(c.comment_url))]
out=pd.concat([c,new],ignore_index=True)
out.to_csv(D+'/fb_comments.csv',index=False)
print('posts',len(tg),'new comments',len(new)); [print(s) for s in stats]
