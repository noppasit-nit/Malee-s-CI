import re,os,subprocess,time,io,sys
import pandas as pd
sys.path.insert(0,'/workspace/ci/scripts')
from PIL import Image
D='/workspace/ci/data'; OUT=D+'/fb_raw/r1630/posts'; os.makedirs(OUT,exist_ok=True)
UA='Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
NOW='2026-11-30T16:50:00+07:00'
PAGEID={'MaleeSociety':'100064','Tipco.HealthSociety':'','ILoveUnif':'100064860151554','ifofficialTH':'100066645443323','CocomaxThailand':'100064750446630'}
p=pd.read_csv(D+'/fb_posts.csv',dtype=str,keep_default_na=False)
fm={'photo':'photo','photo album':'album','video':'video','cover photo':'photo'}
# old type wins over a 'text' re-read (feed HTML varied between fetches)
bad=(p.format=='text')&(p.type.isin(fm.keys()))
p.loc[bad,'format']=p.loc[bad,'type'].map(fm)
n=0
for i,r in p.iterrows():
    if r.window not in('current','previous') or r.image_file: continue
    key=r.post_url.rstrip('/').split('/')[-1]
    f=f'{OUT}/{key}.html'
    if not os.path.exists(f):
        subprocess.run(['curl','-sL','--compressed','-A',UA,'-H','Accept-Language: th-TH',r.post_url,'-o',f]); time.sleep(4)
    h=open(f,encoding='utf-8',errors='ignore').read()
    if r.format in ('','unknown'):
        photos=set(re.findall(r'"__typename":"Photo","__isNode":"Photo","id":"(\d+)"',h))
        p.loc[i,'format']='video' if '"__typename":"Video"' in h[:400000] and not photos else ('album' if len(photos)>1 else 'photo' if photos else '')
    m=re.search(r'<meta property="og:image" content="([^"]+)"',h)
    if not m or r.format=='text': continue
    url=m.group(1).replace('&amp;','&')
    mid=re.search(r'media_id=(\d+)',url)
    if mid and mid.group(1).startswith('1000'):  # profile picture of the page, not post media
        continue
    b=subprocess.run(['curl','-sL','-A',UA,url],capture_output=True).stdout
    try:
        im=Image.open(io.BytesIO(b)).convert('RGB')
        if im.width>400: im=im.resize((400,round(im.height*400/im.width)))
        brand=r.brand.lower(); os.makedirs(f'/workspace/ci/media/{brand}',exist_ok=True)
        out=f'/workspace/ci/media/{brand}/facebook_{key}.webp'; im.save(out,'WEBP',quality=75)
        p.loc[i,'image_file']=os.path.relpath(out,'/workspace/ci'); p.loc[i,'image_source_url']=url+' (og:image of post permalink)'; p.loc[i,'image_collected_at']=NOW; n+=1
    except Exception as e: print('fail',r.post_url,e)
p.to_csv(D+'/fb_posts.csv',index=False)
w=p[p.window!='older']
print('added',n); print(w[w.image_file==''][['post_url','format']].to_string()); print(w.groupby('format').size())
