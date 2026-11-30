import pandas as pd, glob, runpy
D='/workspace/ci/data'
N=pd.read_csv(D+'/x_raw/v2_prev/_new_labels_draft.csv',dtype=str,keep_default_na=False)
R={}
for f in sorted(glob.glob(D+'/labels_work/new_review_*.py')): R.update(runpy.run_path(f)['R'])
missing=[i for i in range(len(N)) if i not in R]; print('missing review',missing)
N['translation_en']=''
for i,(ov,en) in R.items():
    for k,v in ov.items(): N.loc[i,k]=v
    N.loc[i,'translation_en']=en
    if ov: N.loc[i,'override_note']=N.loc[i,'override_note'].replace('rules-v1 + v2 presenter rule','rules-v1 + v2 presenter rule + manual review')
N.loc[N.sentiment!='positive','presenter_only']='false'
# evidence quote from full text (same as label.py: up to 120 chars)
N.to_csv(D+'/labels_work/new_labels_reviewed.csv',index=False)
L=pd.read_csv(D+'/labels_v2_backup.csv',dtype=str,keep_default_na=False)
if 'translation_en' not in L.columns: L['translation_en']=''
TR={}
for f in sorted(glob.glob(D+'/labels_work/tr_existing_*.txt')):
    for ln in open(f,encoding='utf-8'):
        if '|' in ln: i,t=ln.rstrip('\n').split('|',1); TR[int(i)]=t
import re as _re
def norm(q):
    q=_re.sub(r'https?://\S+|#\S+|@\w+','',q); return _re.sub(r'\s+',' ',q).strip()[:100]
key={}
for i,r in L.iterrows():
    if _re.search('[\u0e00-\u0e7f]',r.evidence_quote):
        k=norm(r.evidence_quote)
        if i in TR: key[k]=TR[i]
for i,r in L.iterrows():
    if _re.search('[\u0e00-\u0e7f]',r.evidence_quote) and not r.translation_en:
        L.loc[i,'translation_en']=key.get(norm(r.evidence_quote),'')
print('existing Thai rows translated',(L.translation_en!='').sum(),'of',L.evidence_quote.str.contains('[\u0e00-\u0e7f]').sum())
cols=list(L.columns)
have=set(zip(L.item_url,L.brand))
add=N[[ (u,b) not in have for u,b in zip(N.item_url,N.brand)]][cols]
out=pd.concat([L,add],ignore_index=True)
assert not out.duplicated(['item_url','brand']).any()
out.loc[len(L):,'checky_status']='pending'
out.to_csv(D+'/labels.csv',index=False)
add.drop(columns=[]).assign(text=N.loc[add.index,'text'].values if False else None)
cb=N.loc[[ (u,b) not in have for u,b in zip(N.item_url,N.brand)]]
cb[['item_url','brand','channel','item_date','text','type','sentiment','topics','campaign','presenter_only','evidence_quote','translation_en','label_version','labeled_at']].to_csv(D+'/checky_batch_new.csv',index=False)
print('labels total',len(out),'new',len(add))
print(pd.crosstab(add.brand,add.sentiment))
