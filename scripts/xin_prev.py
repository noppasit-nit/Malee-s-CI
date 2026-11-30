# usage: xin_prev.py <tag> <asset_file> -> x_raw/v2_prev/<tag>.json + summary (BKK)
import json,sys
from datetime import datetime,timezone,timedelta
BKK=timezone(timedelta(hours=7))
tag,f=sys.argv[1],sys.argv[2]
s=open(f).read(); i=s.find('{'); d=json.loads(s[i:s.rfind('}')+1])
json.dump(d,open(f'/workspace/ci/data/x_raw/v2_prev/{tag}.json','w'),ensure_ascii=False)
data=d.get('data') or []
ds=[datetime.fromisoformat(p['created_at'].replace('Z','+00:00')).astimezone(BKK) for p in data]
m=d.get('meta',{})
print(tag,'n=',len(data),'oldest=',min(ds).strftime('%m-%d %H:%M') if ds else None,'newest=',max(ds).strftime('%m-%d %H:%M') if ds else None,'next=',m.get('next_token'),'media=',len((d.get('includes') or {}).get('media',[])),'err=',str(d.get('errors'))[:200] if d.get('errors') else '')
