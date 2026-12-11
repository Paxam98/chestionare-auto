import zipfile,os,json,re
from collections import Counter
from pathlib import Path
p=Path('questions_seed.js')
hdr=p.read_text(encoding='utf-8').split('[')[0]
z=zipfile.ZipFile(os.path.expanduser('~/Downloads/chestionare_auto-master.zip'))
out=[]
for zc,cat in [('A','A'),('B','B'),('C','C'),('D','D'),('E','CE'),('R','R')]:
 ls=[l.strip() for l in z.read(f'chestionare_auto-master/ChestionareAuto/bin/Debug/appFiles/{zc}/data.txt').decode('utf-8',errors='replace').splitlines() if l.strip()]
 for i in range(0,len(ls)-6,7):
  n,qt,oa,ob,oc,ans,hi=ls[i:i+7]; ans=re.sub(r'[^ABC]','',ans.upper()) or 'A'
  out.append({'id':len(out)+1,'category':cat,'chapter':f'Legislatie Categoria {cat}','question_text':qt,'option_a':re.sub(r'^A\.\s*','',oa),'option_b':re.sub(r'^B\.\s*','',ob),'option_c':re.sub(r'^C\.\s*','',oc),'correct_answers':ans,'explanation':f'Varianta corecta conform Codului Rutier: {ans}','image_url':f'poze/{zc}_{n}.jpg' if hi.lower()=='true' else ''})
p.write_text(hdr+json.dumps(out,ensure_ascii=False)+';\n',encoding='utf-8')
print('GATA! TOTAL:',len(out),Counter(x['correct_answers'] for x in out))
