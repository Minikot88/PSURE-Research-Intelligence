from pathlib import Path
import json,hashlib
import pypdfium2 as pdfium
from pypdf import PdfReader
root=Path(__file__).resolve().parent.parent
dest=root/'output/committee_presentation_v081_review/policy'
dest.mkdir(parents=True,exist_ok=True)
files=list((root/'docs/reference').glob('*.pdf')) if (root/'docs/reference').exists() else []
result={'status':'NOT_AVAILABLE','files':[]}
for path in files:
    doc=pdfium.PdfDocument(str(path))
    reader=PdfReader(str(path))
    pages=[]
    for index,page in enumerate(doc):
        text=reader.pages[index].extract_text() or ''
        pages.append({'page':index+1,'text':text})
        page.render(scale=1.1).to_pil().save(dest/f'policy-page-{index+1:02d}.png')
    result['status']='AVAILABLE_PENDING_COMPARISON'
    result['files'].append({'path':str(path),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'pages':len(doc),'content':pages})
(dest/'extraction.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'status':result['status'],'files':[{'path':f['path'],'pages':f['pages']} for f in result['files']]},ensure_ascii=False))
