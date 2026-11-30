import json,os,subprocess,io,time,glob
import pandas as pd
from datetime import datetime,timezone,timedelta
from PIL import Image
BKK=timezone(timedelta(hours=7)); D='/workspace/ci/data'; RAW=D+'/raw/tiktok'
H={'cocomaxofficial':'cocomax','tipco.online':'tipco','if_thailand_official':'if','iloveunif':'unif','malee_onlinestore':'malee'}
rows=[]
for h,b in H.items():
    f=f'{RAW}/{h}.2026-11-30.json'; d=json.load(open(f))
    coll=datetime.fromtimestamp(os.path.getmtime(f),BKK).strftime('%Y-%m-%dT%H:%M:%S+07:00')
    for e in d['entries']:
        dt=datetime.fromtimestamp(e['timestamp'],BKK); day=dt.strftime('%Y-%m-%d')
        w='current' if '2026-10-31'<=day<='2026-11-30' else 'previous' if '2026-10-01'<=day<='2026-10-30' else 'older'
        th=(e.get('thumbnails') or [{}]); turl=next((t['url'] for t in th if t.get('id')=='originCover'),th[0].get('url',''))
        fmt='photo_carousel' if 'photomode' in json.dumps(th) else 'video'
        img=''
        if w in('current','previous') and turl:
            out=f'/workspace/ci/media/{b}/tiktok_{e["id"]}.webp'; os.makedirs(os.path.dirname(out),exist_ok=True)
            if not os.path.exists(out):
                bb=b''
                for t in [x.get('url') for x in th if x.get('url')]:
                    bb=subprocess.run(['curl','-sL','--max-time','25',t],capture_output=True).stdout
                    if len(bb)>1000: break
                try:
                    im=Image.open(io.BytesIO(bb)).convert('RGB')
                    if im.width>400: im=im.resize((400,round(im.height*400/im.width)))
                    im.save(out,'WEBP',quality=75)
                except Exception as ex: print('img fail',e['id'],ex); out=None
                time.sleep(0.5)
            img=os.path.relpath(out,'/workspace/ci') if out else ''
        rows.append(dict(brand=b,handle=h,post_id=e['id'],post_url=f'https://www.tiktok.com/@{h}/video/{e["id"]}' if fmt=='video' else f'https://www.tiktok.com/@{h}/photo/{e["id"]}',
          post_datetime_bkk=dt.strftime('%Y-%m-%d %H:%M:%S +07:00'),window=w,caption=e.get('description') or e.get('title') or '',format=fmt,duration_sec=e.get('duration') or '',
          views=e.get('view_count',''),likes=e.get('like_count',''),comments=e.get('comment_count',''),shares_reposts=e.get('repost_count',''),saves=e.get('save_count',''),
          image_file=img,source_url=f'https://www.tiktok.com/@{h}',collected_at=coll,
          method='yt-dlp 2026.11.23 --flat-playlist -J --playlist-end 40 (curl_cffi impersonation), no login; raw '+os.path.relpath(f,D)+'; shares_reposts = yt-dlp repost_count; list is newest-first, no pinned flag'))
df=pd.DataFrame(rows); df.to_csv(D+'/tiktok_posts.csv',index=False)
print(df.groupby(['brand','window']).size().unstack(fill_value=0)); print((df.image_file!='').sum())
print(df[df.window!='older'].groupby(['brand','format']).size())
