"""Generate the English and Arabic static pages from the French source."""
from pathlib import Path
import json
from lxml import html
ROOT=Path(__file__).resolve().parents[1]
p=ROOT/'dist'
fr=json.loads((ROOT/'translations/fr.json').read_text())
source=(p/'index.html').read_text()
root=html.fromstring(source)
# Stable French values support application-specific preselection in all languages.
for option in root.xpath('//select[@name="service"]/option | //select[@name="service"]/optgroup/option'):
 if option.get('value') is None:option.set('value',option.text or '')
header=root.xpath('//header')[0]
if not root.xpath('//*[@class="language-switch"]'):
 switch=html.fragment_fromstring('<div class="language-switch" role="group" aria-label="Langue"><a href="/" lang="fr" hreflang="fr">FR</a><a href="/en/" lang="en" hreflang="en">EN</a><a href="/ar/" lang="ar" hreflang="ar">ع</a></div>')
 header.insert(list(header).index(header.xpath('./button[@id="menu"]')[0]),switch)
for e in root.xpath('//*[@src] | //*[@href]'):
 for attr in ('src','href'):
  v=e.get(attr,'')
  if v.startswith(('assets/','style.css','script.js')):e.set(attr,'/'+v.split('?')[0]+('?v=4' if v.startswith(('style.css','script.js')) else ''))
script=root.xpath('//script[@src]')[0]
if not root.xpath('//script[@src="/i18n.js?v=4"]'):
 script.addprevious(html.fragment_fromstring('<script src="/i18n.js?v=4"></script>'))
origin='https://dreamaniacode.vercel.app'
head=root.xpath('//head')[0]
for old in head.xpath('./link[@hreflang] | ./link[@rel="canonical"]'):head.remove(old)
for lang,path in [('fr','/'),('en','/en/'),('ar','/ar/'),('x-default','/')]:head.append(html.Element('link',rel='alternate',hreflang=lang,href=origin+path))
base=html.tostring(root,encoding='unicode',doctype='<!doctype html>')
for lang in ('fr','en','ar'):
 page=html.fromstring(base);page.set('lang',lang);page.set('dir','rtl' if lang=='ar' else 'ltr')
 mapping=dict(zip(fr,json.loads((ROOT/f'translations/{lang}.json').read_text())))
 def translate(text):
  if not text:return text
  key=text.strip()
  return text.replace(key,mapping.get(key,key)) if key else text
 if lang!='fr':
  for e in page.iter():
   if e.tag in ('script','style'):continue
   e.text=translate(e.text);e.tail=translate(e.tail)
   for a in ('alt','aria-label','placeholder','label'):
    if e.get(a):e.set(a,translate(e.get(a)))
 switch=page.xpath('//*[@class="language-switch"]')[0];switch.set('aria-label',{'fr':'Langue','en':'Language','ar':'اللغة'}[lang])
 for a in switch:a.attrib.pop('aria-current',None);a.set('title',{'fr':'Français','en':'English','ar':'العربية'}[a.get('lang')]);a.set('aria-label',a.get('title'))
 switch.xpath(f'./a[@lang="{lang}"]')[0].set('aria-current','page')
 path='/' if lang=='fr' else '/'+lang+'/'
 page.xpath('//head')[0].append(html.Element('link',rel='canonical',href=origin+path))
 descriptions={'fr':'Dreamania Code, par Khalid Wahbi à Marrakech. Sites web, applications, SaaS et automatisation sur mesure.','en':'Dreamania Code by Khalid Wahbi in Marrakech. Custom websites, applications, SaaS and automation.','ar':'Dreamania Code بإشراف خالد وهبي في مراكش. مواقع وتطبيقات ومنصات SaaS وأتمتة حسب الطلب.'}
 for meta in page.xpath('//meta[@name="description"] | //meta[@property="og:description"]'):meta.set('content',descriptions[lang])
 for meta in page.xpath('//meta[@property="og:title"]'):meta.set('content',mapping[fr[0]])
 dest=p if lang=='fr' else p/lang;dest.mkdir(exist_ok=True)
 (dest/'index.html').write_text(html.tostring(page,encoding='unicode',doctype='<!doctype html>'))
translations={lang:dict(zip(fr,json.loads((ROOT/f'translations/{lang}.json').read_text()))) for lang in ('en','ar')}
(p/'i18n.js').write_text('const dcTranslations='+json.dumps(translations,ensure_ascii=False)+';\nfunction dcText(text){return dcTranslations[document.documentElement.lang]?.[text]||text;}\n')
print('Generated French, English and Arabic pages.')
