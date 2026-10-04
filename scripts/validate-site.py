from pathlib import Path
from lxml import html
import json
root=Path(__file__).resolve().parents[1]
p=root/'dist'
fr=json.loads((root/'translations/fr.json').read_text())
for lang in ('fr','en','ar'):
 data=json.loads((root/f'translations/{lang}.json').read_text());assert len(data)==len(fr)
 path=p/'index.html' if lang=='fr' else p/lang/'index.html'
 doc=html.fromstring(path.read_text());assert doc.get('lang')==lang;assert doc.get('dir')==('rtl' if lang=='ar' else 'ltr')
 ids=doc.xpath('//@id');assert len(ids)==len(set(ids))
 options=doc.xpath('//select[@name="service"]//option');assert len(options)==20
 assert doc.xpath('//select[@name="service"]//option[@value="Gestion de copropriété / SyndiKi"]')
 assert len(doc.xpath('//*[@class="language-switch"]/a'))==3
 for e in doc.xpath('//*[@src] | //*[@href]'):
  for a in ('src','href'):
   v=e.get(a,'').split('?')[0]
   if not v or v.startswith(('http','mailto:','tel:','data:')):continue
   if v.startswith('#'):
    if len(v)>1:assert v[1:] in ids,v
   else:
    target=p/v.lstrip('/')
    assert target.exists(),str(target)
 print(lang+': language, direction, 19 choices, assets and links verified')
