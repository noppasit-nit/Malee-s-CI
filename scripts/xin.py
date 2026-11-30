# usage: xin.py <tag> <asset_file>  -> saves json to x_raw/v2/<tag>.json and prints summary
import json,sys,os,shutil
from datetime import datetime,timezone,timedelta
BKK=timezone(timedelta(hours=7))
tag,f=sys.argv[1],sys.argv[2]
s=open(f).read(); i=s.find('{'); d=json.loads(s[i:s.rfind('}')+1])
out=f'/workspace/ci/data/x_raw/v2/{tag}.json'
json.dump(d,open(out,'w'),ensure_ascii=False)
data=d.get('data') or []
ds=[datetime.fromisoformat(p['created_at'].replace('Z','+00:00')).astimezone(BKK) for p in data]
m=d.get('meta',{})
print(tag,'n=',len(data),'oldest=',min(ds).strftime('%m-%d %H:%M') if ds else None,'newest=',max(ds).strftime('%m-%d %H:%M') if ds else None,'next=',m.get('next_token'),'oldest_id=',m.get('oldest_id'), 'errors=',str(d.get('errors'))[:200] if d.get('errors') else '')
