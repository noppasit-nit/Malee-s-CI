import pandas as pd,json,io,os,time,subprocess,datetime,glob
from PIL import Image
D='/workspace/ci/data'; M=json.load(open(D+'/x_raw/media_cur/_media_map.json'))
X=pd.read_csv(D+'/x_posts.csv',dtype=str,keep_default_na=False)
for c in ['media_count','image_file','image_source_url','image_collected_at','engagement']:
    if c not in X.columns: X[c]=''
num=lambda s: pd.to_numeric(s,errors='coerce').fillna(0)
X['engagement']=(num(X.likes)+num(X.reposts)+num(X.replies)+num(X.quotes)).astype(int).astype(str)
cur=X.window=='current'
for i in X[cur].index:
    pid=X.at[i,'post_id']
    if pid in M: X.loc[i,['media_type','media_url','media_count']]=[M[pid][0],M[pid][1],str(M[pid][2])]
    else: X.loc[i,['media_type','media_url','media_count']]=['none','','0']
cand=X[cur&(X.media_url!='')].copy(); cand['e']=num(cand.engagement)
top=cand.sort_values('e',ascending=False).drop_duplicates('post_id').head(100)
keep=set()
now=datetime.datetime.now().astimezone().isoformat(timespec='seconds')
for i,r in top.iterrows():
    out=f'/workspace/ci/media/{r.brand}/x_{r.post_id}.webp'
    if not os.path.exists(out):
        u=r.media_url+('?name=small' if 'pbs.twimg.com/media/' in r.media_url else '')
        bb=subprocess.run(['curl','-sL','--max-time','25',u],capture_output=True).stdout
        try:
            im=Image.open(io.BytesIO(bb)).convert('RGB')
            if im.width>400: im=im.resize((400,round(im.height*400/im.width)))
            os.makedirs(os.path.dirname(out),exist_ok=True); im.save(out,'WEBP',quality=75)
        except Exception as e: print('fail',r.post_id,r.media_url); continue
        time.sleep(0.3)
    keep.add(out)
    ts=datetime.datetime.fromtimestamp(os.path.getmtime(out)).astimezone().isoformat(timespec='seconds')
    m=X.post_id==r.post_id
    X.loc[m,['image_file','image_source_url','image_collected_at']]=[out.replace('/workspace/ci/',''),r.media_url,ts]
rm=[f for f in glob.glob('/workspace/ci/media/*/x_*.webp') if f not in keep]
for f in rm: os.remove(f)
X.to_csv(D+'/x_posts.csv',index=False)
print('kept',len(keep),'removed',len(rm),'min engagement kept',top.e.min())
