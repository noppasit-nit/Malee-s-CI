import re, json, sys, base64, glob, os
from datetime import datetime, timezone, timedelta
BKK=timezone(timedelta(hours=7))
def parse(path):
    h=open(path,encoding='utf-8').read()
    fb={}
    for m in re.finditer(r'"if_viewer_cannot_see_seen_by_member_list":\{"i18n_reaction_count":"[^"]*","reaction_count":\{"count":(\d+)\}.*?"id":"(ZmVlZGJhY2s6[^"]+)"\},"i18n_share_count":"[^"]*","share_count":\{"count":(\d+)',h):
        fb.setdefault(m.group(2),{})
        fb[m.group(2)].update(reactions=int(m.group(1)),shares=int(m.group(3)))
    for m in re.finditer(r'"comments":\{"total_count":(\d+)\}',h):
        # find nearest preceding feedback id
        seg=h[max(0,m.start()-3000):m.start()]
        ids=re.findall(r'"id":"(ZmVlZGJhY2s6[^"]+)"',seg)
        if ids: fb.setdefault(ids[-1],{}).setdefault('comments',int(m.group(1)))
    out=[]
    seen=set()
    for m in re.finditer(r'"post_id":"(\d+)","creation_time":(\d+)',h):
        pid=m.group(1)
        if pid in seen: continue
        seen.add(pid)
        seg=h[max(0,m.start()-4000):m.start()]
        ids=re.findall(r'"id":"(ZmVlZGJhY2s6[^"]+)"',seg)
        fid=ids[-1] if ids else None
        e=fb.get(fid,{})
        out.append(dict(post_id=pid,datetime=datetime.fromtimestamp(int(m.group(2)),BKK).strftime('%Y-%m-%d %H:%M:%S +07:00'),fid=base64.b64decode(fid).decode() if fid else None,**e))
    return out
if __name__=='__main__':
    for f in sys.argv[1:]:
        r=parse(f); print(f,len(r))
        for x in r: print(' ',x)
