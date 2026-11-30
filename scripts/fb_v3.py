"""FB pass v3 (2026-11-30 ~16:40 ICT): adds window/format/image_file/views to fb_posts.csv from
fb_raw/r1630 Googlebot feed + /reels/ HTML. Downloads images (Googlebot UA) to /workspace/ci/media/{brand}/facebook_{post_id}.webp.
Never drops existing rows; only fills/refreshes non-empty values."""
import re,json,sys,os,subprocess,io,time
sys.path.insert(0,'/workspace/ci/scripts')
from fb_parse import parse
import pandas as pd
from PIL import Image
D='/workspace/ci/data'; RAW=D+'/fb_raw/r1630'; MEDIA='/workspace/ci/media'
NOW='2026-11-30T16:30:00+07:00'
UA='Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
pages={'MaleeSociety':'malee','Tipco.HealthSociety':'tipco','TipcoWellnessHerb.Official':'tipco','ILoveUnif':'unif','ifofficialTH':'if','CocomaxThailand':'cocomax'}
BRANDCASE={'malee':'Malee','tipco':'Tipco','unif':'Unif','if':'IF','cocomax':'Cocomax'}
p=pd.read_csv(D+'/fb_posts.csv',dtype=str,keep_default_na=False)
p.to_csv(D+'/fb_raw/fb_posts.before_v3.csv',index=False)
for c in ['window','format','views_display','image_file','image_source_url','image_collected_at']:
    if c not in p.columns: p[c]=''
def seg_of(h,pid):
    i=h.find('"post_id":"%s"'%pid); j=h.find('"post_id":"',i+20)
    return h[i:j if j>0 else i+80000]
def info(seg):
    ms=[json.loads('"'+m.group(1)+'"') for m in re.finditer(r'"message":\{[^{}]*?"text":"((?:[^"\\]|\\.)*)"',seg)]
    vid='"__typename":"Video"' in seg
    photos=set(re.findall(r'"__typename":"Photo","__isNode":"Photo","id":"(\d+)"',seg))
    fmt='video' if vid else ('album' if len(photos)>1 else 'photo' if photos else 'text')
    img=None
    for rx in [r'"(?:photo_image|preferred_thumbnail|thumbnailImage)":\{(?:"image":\{)?"uri":"(https:\\/\\/lookaside[^"]+)"',r'"first_frame_thumbnail":"(https:[^"]+)"']:
        m=re.search(rx,seg)
        if m: img=m.group(1).replace('\\/','/'); break
    pc=re.search(r'"play_count_reduced":"([^"]+)"',seg)
    return (ms[0] if ms else ''),fmt,img,(json.loads('"'+pc.group(1)+'"') if pc else '')
def win(dt):
    d=dt[:10]
    return 'current' if '2026-10-31'<=d<='2026-11-30' else 'previous' if '2026-10-01'<=d<='2026-10-30' else 'older'
def fetch_img(url,brand,pid):
    out=f'{MEDIA}/{brand}/facebook_{pid}.webp'
    if os.path.exists(out) and os.path.getsize(out)>500: return out
    os.makedirs(os.path.dirname(out),exist_ok=True)
    b=subprocess.run(['curl','-sL','-A',UA,url],capture_output=True).stdout
    try:
        im=Image.open(io.BytesIO(b)); im=im.convert('RGB')
        if im.width>400: im=im.resize((400,round(im.height*400/im.width)))
        im.save(out,'WEBP',quality=75); time.sleep(0.5); return out
    except Exception as e:
        return None
found={}
cov=[]
for slug,brand in pages.items():
    for suf in ['','.reels']:
        f=f'{RAW}/{slug}{suf}.html'; h=open(f,encoding='utf-8').read()
        rr=parse(f)
        ds=sorted(x['datetime'] for x in rr)
        cov.append(dict(page=slug,brand=brand,source=('reels_tab' if suf else 'page_feed'),url=f'https://www.facebook.com/{slug}/'+('reels/' if suf else ''),items=len(rr),earliest=ds[0] if ds else '',latest=ds[-1] if ds else ''))
        for x in rr:
            cap,fmt,img,views=info(seg_of(h,x['post_id']))
            if suf: fmt='video'
            k=x['post_id']
            prev=found.get(k,{})
            found[k]=dict(page=slug,brand=brand,post_id=k,datetime=x['datetime'],caption=prev.get('caption') or cap,format=prev.get('format') or fmt,
                img=prev.get('img') or img,views=prev.get('views') or views,reactions=x.get('reactions',prev.get('reactions','')),
                comments=x.get('comments',prev.get('comments','')),shares=x.get('shares',prev.get('shares','')),src=prev.get('src') or f'https://www.facebook.com/{slug}/'+('reels/' if suf else ''))
pd.DataFrame(cov).to_csv(D+'/fb_raw/r1630/_coverage.csv',index=False)
new=[]
METH='googlebot_html page fetch (feed ~20 story objects) + /reels/ tab; post_id+creation_time; no login'
for k,v in found.items():
    m=p.post_id==k
    if m.any():
        idx=p[m].index
        for col,val in [('reactions',v['reactions']),('comments',v['comments']),('shares',v['shares'])]:
            if val!='' and val is not None: p.loc[idx,col]=str(val)
        if any(v[c]!='' for c in ('reactions','comments','shares')):
            p.loc[idx,'collected_at']=NOW; p.loc[idx,'method']=METH+' (engagement refreshed)'
        p.loc[idx,'format']=v['format']
        if v['views']: p.loc[idx,'views_display']=v['views']
        if v['img']: p.loc[idx,'image_source_url']=v['img']
    else:
        new.append(dict(brand=BRANDCASE[v['brand']],page=v['page'],post_url=f'https://www.facebook.com/{v["page"]}/posts/{k}',post_id=k,datetime=v['datetime'],
          type=('video' if v['format']=='video' else 'photo album' if v['format']=='album' else v['format']),caption_first_200=v['caption'][:200],
          reactions=str(v['reactions']),comments=str(v['comments']),shares=str(v['shares']),tags='',source_url=v['src'],collected_at=NOW,method=METH+' (new row)',
          in_window='',format=v['format'],views_display=v['views'],image_source_url=v['img'] or ''))
p=pd.concat([p,pd.DataFrame(new)],ignore_index=True).fillna('')
p['window']=p.datetime.map(win)
p['in_window']=(p.window=='current').map(str)
# format for rows not in this fetch: derive from type
fm={'photo':'photo','photo album':'album','video':'video','cover photo':'photo','text':'text'}
p.loc[p.format=='','format']=p.loc[p.format=='','type'].map(lambda t: fm.get(t,''))
# images: current + previous only
n_ok=0
for i,r in p.iterrows():
    if r.window not in ('current','previous') or not r.image_source_url: continue
    b=str(r.brand).lower()
    out=fetch_img(r.image_source_url,b,r.post_id)
    if out:
        p.loc[i,'image_file']=os.path.relpath(out,'/workspace/ci'); p.loc[i,'image_collected_at']=NOW; n_ok+=1
p=p.sort_values(['brand','page','datetime'],ascending=[True,True,False])
p.to_csv(D+'/fb_posts.csv',index=False)
print('new rows',len(new),'images',n_ok)
print(p.groupby(['brand','window']).size().unstack(fill_value=0))
print(p[p.window!='older'].groupby(['format']).size())
print(pd.DataFrame(cov).to_string())
