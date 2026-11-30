import pandas as pd,json,io,os,time,subprocess,datetime
from PIL import Image
D='/workspace/ci/data'; M=json.load(open(D+'/x_raw/media_cur/_media_map.json'))
X=pd.read_csv(D+'/x_posts.csv',dtype=str,keep_default_na=False)
for c in ['image_file','image_source_url','image_collected_at','media_count']:
    if c not in X.columns: X[c]=''
ok=fail=0
for i,r in X.iterrows():
    if r.window!='current' or r.post_id not in M: continue
    typ,url,cnt=M[r.post_id]
    X.loc[i,['media_type','media_url','media_count']]=[typ,url,str(cnt)]
    out=f'/workspace/ci/media/{r.brand}/x_{r.post_id}.webp'
    if os.path.exists(out) and os.path.getsize(out)>0:
        X.loc[i,['image_file','image_source_url']]=[out.replace('/workspace/ci/',''),url]; ok+=1; continue
    u=url+('?name=small' if 'pbs.twimg.com/media/' in url else '')
    bb=subprocess.run(['curl','-sL','--max-time','25',u],capture_output=True).stdout
    try:
        im=Image.open(io.BytesIO(bb)).convert('RGB')
        if im.width>400: im=im.resize((400,round(im.height*400/im.width)))
        os.makedirs(os.path.dirname(out),exist_ok=True); im.save(out,'WEBP',quality=75)
        X.loc[i,['image_file','image_source_url','image_collected_at']]=[out.replace('/workspace/ci/',''),url,datetime.datetime.now().astimezone().isoformat(timespec='seconds')]; ok+=1
    except Exception as e:
        fail+=1; print('fail',r.post_id,url,len(bb))
    time.sleep(0.3)
X.to_csv(D+'/x_posts.csv',index=False)
print('ok',ok,'fail',fail)
