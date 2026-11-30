import re,json,csv,sys,os
import pandas as pd
NOW=sys.argv[1]
D='/workspace/ci/data'; P=D+'/fb_raw/posts'
t=pd.read_csv(D+'/fb_raw/comment_targets.csv',dtype=str)
old=pd.read_csv(D+'/fb_raw/fb_comments.before.csv',dtype=str,keep_default_na=False)
rows=[]; stats=[]
def redact(txt,rj):
    try: rr=json.loads(rj)
    except Exception: return txt
    u=txt.encode('utf-16-le')
    spans=sorted([(x['offset'],x['length']) for x in rr if (x.get('entity') or {}).get('__typename') in ('User','Page')],reverse=True)
    for o,l in spans:
        u=u[:2*o]+'[user]'.encode('utf-16-le')+u[2*(o+l):]
    return u.decode('utf-16-le')
for r in t.itertuples():
    key=r.post_url.split('/posts/')[1]
    h=open(f'{P}/{key}.html',encoding='utf-8').read()
    seen=set(); n=0
    own=re.search(r'"owning_profile":\{"__typename":"\w+","name":"[^"]*","short_name":"[^"]*","id":"(\d+)"',h) or re.search(r'"owning_profile":\{[^{}]*?"id":"(\d+)"',h)
    own=own.group(1) if own else None
    pos=[(m.start(),m.group(1)) for m in re.finditer(r'"legacy_fbid":"(\d+)"',h)]
    auth={}
    for k,(st,c) in enumerate(pos):
        en=pos[k+1][0] if k+1<len(pos) else st+30000
        a=re.search(r'"author":\{"__typename":"\w+","id":"(\d+)"',h[st:en])
        if a and c not in auth: auth[c]=a.group(1)
    for m in re.finditer(r'"legacy_fbid":"(\d+)","depth":(\d+),"body":\{"text":"((?:[^"\\]|\\.)*)","ranges":(\[.*?\])\},"attachments"',h):
        cid,dep,txt=m.group(1),m.group(2),json.loads('"'+m.group(3)+'"')
        if cid in seen: continue
        txt=redact(txt,m.group(4))
        seen.add(cid); n+=1
        rows.append(dict(brand=r.brand,post_url=r.post_url,comment_id=cid,comment_url=f'{r.post_url}?comment_id={cid}',depth=dep,author_is_page=('' if own is None or cid not in auth else str(auth[cid]==own)),comment_text=txt,collected_at=NOW,
            method='googlebot_html post page preview comments (legacy_fbid+depth+body.text); no login; commenter names not stored'))
    stats.append((r.brand,key,r.comments,n))
new=pd.DataFrame(rows)
# keep earlier rows whose text is not re-found (no comment id then)
newtexts=set(new.comment_text.str.strip())
tails=set((r.post_url,r.comment_text.strip()[-40:]) for r in new.itertuples())
keep=old[[(r.post_url,r.comment_text.strip()[-40:]) not in tails for r in old.itertuples()]].copy()
import re as _re
newby={} 
for r in new.itertuples(): newby.setdefault(r.post_url,[]).append(r.comment_text)
def dup(r):
    core=_re.sub(r'^([A-Z][a-z]+ ){1,3}','',r.comment_text.strip())
    return any(t.strip().endswith(core) for t in newby.get(r.post_url,[]))
keep=keep[[not dup(r) for r in keep.itertuples()]]
keep['comment_id']='';keep['depth']='';keep['author_is_page']='';keep['comment_url']=''
out=pd.concat([new,keep[new.columns]],ignore_index=True)
out.to_csv(D+'/fb_comments.csv',index=False)
print('new rows',len(new),'old kept (not refound)',len(keep))
for s in stats: print(s)
print(keep[['post_url','comment_text']].to_string()[:3000])
