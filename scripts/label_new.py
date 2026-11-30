"""2026-11-30 ~17:30 ICT: previous-window X rows + new FB comments -> x_posts.csv / x_posts_excluded.csv / labels.csv (v2 scheme).
Backs up labels.csv to labels_v2_backup.csv first. Never drops existing rows."""
import re,os,sys,shutil
import pandas as pd
sys.path.insert(0,'/workspace/ci/scripts')
D='/workspace/ci/data'
src=open('/workspace/ci/scripts/label.py').read().split('rows=[]')[0]
g={'__file__':'/workspace/ci/scripts/label.py'}; exec(src,g)
import apply_checky_v2 as A
# v2 additions for October presenters / campaigns (same scheme, new names)
g['PRES']['if']+=r'|markjrtn|junniorrs|juniormark|มาร์ค|จูเนียร์|\bจู\b'
g['CAMP'].insert(0,('if',r'markjrtn|junniorrs|juniormark','IF Fruits Tea x JuniorMark (peach / tamarind)'))
g['CAMP'].insert(0,('cocomax',r'billkin27|27th ?billkin|happy 27th','Cocomax x Billkin 27th birthday'))
g['CAMP'].insert(0,('malee',r'matcha|มัทฉะ','Malee COCO Coconut Matcha launch'))
g['CAMP'].insert(0,('malee',r'30thbirthday|30th ?birthday|happy30th|1029|วันเกิด','Malee Coco x Chen Zhe Yuan'))
g['CAMP'].insert(0,('if',r'35pecial|35th ?birthday|xiaozhan35|วันเกิดปีที่ 35','IF x Xiao Zhan (Global Brand Ambassador)'))
label=g['label']
LAB_AT='2026-11-30T17:30:00+07:00'
if not os.path.exists(D+'/labels_v2_backup.csv'): shutil.copy(D+'/labels.csv',D+'/labels_v2_backup.csv')
L=pd.read_csv(D+'/labels.csv',dtype=str,keep_default_na=False)
# ---- X previous window
x=pd.read_csv(D+'/x_posts.csv',dtype=str,keep_default_na=False)
if 'window' not in x.columns: x['window']='current'
xe=pd.read_csv(D+'/x_posts_excluded.csv',dtype=str,keep_default_na=False)
if 'window' not in xe.columns: xe['window']='current'
pv=pd.read_csv(D+'/x_raw/v2_prev/_compiled_unfiltered.csv',dtype=str,keep_default_na=False)
TH=re.compile('[\u0e00-\u0e7f]')
EXCL={'https://x.com/sighswoon/status/2106998377204645976':'off-topic: artist/reading list, not Unif juice',
}
def reason(r):
    t=r.text
    if r.post_url in EXCL: return EXCL[r.post_url]
    if r.brand=='tipco' and not TH.search(t): return 'Tipco Engineering India stock post (#TIPCO), not Tipco Foods'
    if r.brand=='tipco' and re.search(r'ครีมโอ|โอริโอ้|เยลลี่',t): return 'pet named ทิปโก้ (not the brand)'
    if r.brand=='tipco' and not re.search(r'ทิปโก้|tipco',t,re.I): return 'no Tipco in post text'
    if r.brand=='unif' and re.search(r'school unif|TATAYA',t,re.I): return 'Philippine slang "unif" (uniform), not the brand'
    if r.brand=='cocomax' and re.search(r'CoCo壱|ココイチ',t): return 'CoCo Ichibanya curry (Japan), not Cocomax'
    if r.brand=='cocomax' and re.fullmatch(r'\s*(@\w+\s*)?#cocomax\s*(https://t\.co/\S+)?\s*',t,re.I): return 'bare #cocomax with no Thai/coconut context (CocoMax El Salvador pattern)'
    if r.brand=='if' and re.search(r'Marke des Tages|Schweppes',t): return 'German Schweppes post, not IF'
    if r.brand=='if' and re.search(r'#Squiter|#ebony|squirt',t,re.I): return 'adult spam using #drinkIf'
    return ''
pv['exclude_reason']=pv.apply(reason,axis=1)
keep=pv[pv.exclude_reason==''].drop(columns=['exclude_reason']); exc=pv[pv.exclude_reason!='']
keep=keep[~keep.post_url.isin(set(x.post_url))]
x2=pd.concat([x,keep],ignore_index=True).fillna(''); x2.to_csv(D+'/x_posts.csv',index=False)
xe2=pd.concat([xe,exc[~exc.post_url.isin(set(xe.post_url))]],ignore_index=True).fillna(''); xe2.to_csv(D+'/x_posts_excluded.csv',index=False)
print('x prev kept',len(keep),'excluded',len(exc)); print(exc[['brand','exclude_reason']].value_counts())
# ---- new label rows
new=[]
have=set(zip(L.item_url,L.brand))
for r in keep.itertuples():
    d=label(r.brand,r.text,'x_brand' if r.post_type=='brand' else 'x')
    new.append(dict(item_url=r.post_url,brand=r.brand,channel='x',item_date=r.datetime,source_file='x_posts.csv',text=r.text,**d))
c=pd.read_csv(D+'/fb_comments.csv',dtype=str,keep_default_na=False)
for i,r in c.iterrows():
    key=r.comment_url or f"{r.post_url}#preview-{i}"
    if (key,r.brand.lower()) in have: continue
    pid=r.post_url.rstrip('/').split('/')[-1]
    d=label(r.brand,r.comment_text,'fb',r.author_is_page,pid)
    new.append(dict(item_url=key,brand=r.brand.lower(),channel='facebook_comment',item_date='',source_file='fb_comments.csv',text=r.comment_text,**d))
N=pd.DataFrame(new)
# v2 presenter-only rule (same functions as apply_checky_v2)
po=[]
for i,r in N.iterrows():
    p='false'
    if r.type=='fan' and not A.has_product_opinion(r.text):
        if r.sentiment=='positive': p='true'
        elif r.sentiment=='neutral' and A.is_praise(r.text): N.loc[i,'sentiment']='positive'; p='true'
    po.append(p)
N['presenter_only']=po
N['label_version']='v2'; N['labeled_at']=LAB_AT; N['override_note']='new 2026-11-30 (previous window / new comments): rules-v1 + v2 presenter rule'; N['checky_status']=''; N['checky_note']=''
N.to_csv(D+'/x_raw/v2_prev/_new_labels_draft.csv',index=False)
print(len(N)); print(pd.crosstab(N.brand,N.type)); print(pd.crosstab(N.type,N.sentiment))
