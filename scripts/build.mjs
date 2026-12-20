import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const origin=(process.env.SITE_URL||'https://dreamania-code.vercel.app').replace(/\/$/,'')
const delivery=process.env.FORMSUBMIT_ENABLED==='1'
const booking=process.env.BOOKING_URL
if(booking && !/^https:\/\/(calendar\.app\.google|calendar\.google\.com)\//.test(booking)) throw Error('Invalid BOOKING_URL')
const langs=['en','fr','ar'], root=l=>l==='en'?'/':'/'+l+'/'
const services=[[177,178,179,180],[182,183,184,185,186,187,189,190],[192,193,194,250],[197,198]]
const urls=[]
for(const [n,l] of langs.entries()){
const t=JSON.parse(readFileSync('translations/'+l+'.json','utf8'))
const tr=(...a)=>a[n], base=root(l), email=t[169]
const nav={'':tr('Home','Accueil','الرئيسية'),services:tr('Services','Services','الخدمات'),portfolio:tr('Work','Réalisations','الأعمال'),about:tr('About','À propos','من نحن'),contact:tr('Contact','Contact','اتصل بنا')}
const gmail='https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to='+encodeURIComponent(email)
const quote=tr('Request a quote','Demander un devis','اطلب عرض سعر')
const arrow='<span aria-hidden="true" class="arrow">↗</span>'
const link=(path,title,cls='')=>`<a class="${cls}" href="${base}${path}${path?'/':''}">${title}</a>`
const cta=(i=199,p='')=>`<a class="btn" href="${base}contact/?service=${i}&amp;project=${p}">${p?tr('Request a similar project','Demander un projet similaire','اطلب مشروعًا مشابهًا'):quote} ${arrow}</a>`
const groups=[t[87],t[92],t[97],t[196]]
const git='https://github.com/DreamaniaCode'
const projects=[
['herbs-myah','Herbs Myah',0,178,'https://herbsmyah.com',t[124],t[121]],
['syndiki-pro','SyndiKi Pro',1,190,'https://pro.syndiki.online',t[114],[t[74],t[75],t[76]].join(' · ')],
['wapp-bulk','WApp Manager Pro',2,250,'https://w-app-beryl.vercel.app/landing',t[244],t[241]],
['qhiwtek-v2','Qhiwtek',0,178,'https://qhiwtek-v2.vercel.app',tr('Compare coffee grinders and start an order directly in WhatsApp.','Comparer les moulins à café et commander directement sur WhatsApp.','مقارنة مطاحن القهوة وبدء الطلب مباشرة عبر واتساب.')],
['immolibre','ImmoLibre',1,179,'https://immolibre.agency',t[119],t[116]],
['dreamania-travel',t[128],0,177,'https://dreamaniatravel.xyz',t[130],t[126]],
['syndiki','SyndiKi',1,189,'https://syndiki.online',t[64],t[65]],
['smmaroc','SMMaroc',0,177,'https://smmaroc.vercel.app',tr('Explore social media services and preview an order before getting started.','Explorer les services pour les réseaux sociaux et prévisualiser une commande.','تصفح خدمات التواصل الاجتماعي ومعاينة الطلب قبل البدء.')],
['dm-travel-visa','DM Travel Visa',0,177,'https://dm-travel-visa.vercel.app',tr('An Arabic travel site that helps visitors explore visa services and contact an adviser.','Un site en arabe pour découvrir les services de visa et contacter un conseiller.','موقع سفر بالعربية لاستكشاف خدمات التأشيرات والتواصل مع مستشار.')],
['ez-erp-pro','EZ-ERP-PRO',1,185,git+'/EZ-ERP-PRO',t[133],tr('Sign-in screen','Écran de connexion','شاشة تسجيل الدخول')],
['openwav2','OpenWAv2',2,194,git+'/OpenWAv2',t[137],t[135]]
]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const pic=([id,name,,,,desc,alt],detail=false)=>id==='openwav2'?'<div class="repo">GitHub / Fork</div>':`<img class="screen" src="/assets/${id}.${id==='wapp-bulk'?'png':'webp'}" srcset="/assets/${id}-640.webp 640w, /assets/${id}.${id==='wapp-bulk'?'png':'webp'} ${['syndiki','smmaroc','dm-travel-visa','ez-erp-pro','qhiwtek-v2'].includes(id)?1440:id==='immolibre'?1225:1280}w" sizes="${detail?'90vw':'(max-width:760px) 94vw, 32vw'}" alt="${esc(name+' — '+(alt||desc))}" ${detail?'':'loading="lazy"'}>`
const cards=ps=>'<div class="grid">'+ps.map(p=>`<a class="card" data-group="${p[2]}" href="${base}portfolio/${p[0]}/"><div class="preview">${pic(p)}</div><div class="row"><h3>${p[1]}</h3>${arrow}</div><small>${groups[p[2]]}</small></a>`).join('')+'</div>'
const label=s=>'<div class="label">'+s+'</div>'
const heading=(s,d='')=>`<section class="intro">${label('Dreamania Code')}<h1>${s}</h1>${d?'<p>'+d+'</p>':''}</section>`
const headingWork=tr('Selected work','Projets phares','أعمال مختارة')
const servicesBlock=(full)=>`<div class="grid services">${services.slice(0,3).map((ids,i)=>`<article><b>0${i+1} /</b><h3>${groups[i]}</h3><p>${t[88+i*5]}</p>${full?ids.map(j=>`<a href="${base}contact/?service=${j}">${t[j]} ${arrow}</a>`).join('')+link('portfolio/'+projects[i][0],projects[i][1]+' '+arrow,'example'):link('services',nav.services+' '+arrow)}</article>`).join('')}</div>`
const approach=`<section><h2>${tr('How we work','Notre méthode','كيف نعمل')}</h2><div class="steps">${[154,156,158,161].map((k,i)=>`<div><b>0${i+1}</b><h3>${t[k]}</h3><p>${t[k+1]}</p></div>`).join('')}</div></section>`
const logo=`<a class="logo" href="${base}" aria-label="${t[4]}"><span></span>Dreamania <em>Code</em></a>`
function page(path,title,content,description=t[19],image='/assets/brand.png'){
const route=path?path+'/':'',url=origin+base+route
urls.push(url)
const schema = {
  '@context':'https://schema.org','@type':'WebPage',url,name:title,inLanguage:l,description,
  publisher:{'@type':'Organization','@id':origin+'/#studio',name:'Dreamania Code',url:origin+'/',logo:origin+'/assets/brand.png',email,telephone:'+212707031614',sameAs:[git]}
 }
 const full=esc(title+' | Dreamania Code')
const html=`<!doctype html><html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${full}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">${langs.map(x=>`<link rel="alternate" hreflang="${x}" href="${origin+root(x)+route}">`).join('')}
<link rel="alternate" hreflang="x-default" href="${origin}/${route}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script>
<meta property="og:title" content="${full}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${origin+image}"><meta property="og:url" content="${url}">
<link rel="icon" href="/assets/brand.png"><link rel="stylesheet" href="/style.css"><script defer src="/script.js"></script></head>
<body><a class="skip" href="#main">${t[3]}</a><header><div class="wrap bar">${logo}
<nav id="nav" aria-label="${t[7]}">${Object.entries(nav).map(([k,v])=>`<a href="${base+(k?k+'/':'')}" ${k===path.split('/')[0]?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
<div class="tools"><details><summary>◎ ${l.toUpperCase()} ⌄</summary><div>${langs.map((x,i)=>`<a lang="${x}" href="${root(x)+route}">${['English','Français','العربية'][i]}</a>`).join('')}</div></details>${cta()}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${t[13]}">☰</button></div></div></header>
<main class="wrap" id="main">${content}
${path==='contact'?'':`<section class="row end"><h2>${t[167]}</h2>${cta()}</section>`}</main>
<footer><div class="wrap row">${logo}<a href="${gmail}" target="_blank" rel="noopener noreferrer">${email}</a><a href="https://wa.me/212707031614">WhatsApp</a><a href="${git}">GitHub</a><small>© 2026 Dreamania Code</small></div></footer></body></html>`
let dir='dist'+base+route
mkdirSync(dir,{recursive:true});writeFileSync(dir+'index.html',html)
}
const description=tr('Dreamania Code designs and builds websites, business software and AI automations for startups and growing companies.','Dreamania Code crée des sites web, des logiciels métier et des automatisations IA pour les startups et les entreprises en croissance.','تصمم دريمانيا كود مواقع الويب وبرامج الأعمال وحلول الأتمتة بالذكاء الاصطناعي للشركات الناشئة والمتنامية.')
page('',tr('Web development, apps & automation','Création de sites, applications et automatisation','تطوير المواقع والتطبيقات والأتمتة'),`<section class="hero"><div>${label(tr('Software studio · Marrakech','Studio de développement · Marrakech','استوديو تطوير البرمجيات · مراكش'))}
<h1>${tr('Websites & apps','Sites et applis','مواقع وتطبيقات')}<br><em>${tr('built for growth.','pour grandir.','تنمّي أعمالك.')}</em></h1><p>${description}</p><div class="actions">${cta()}${link('portfolio',tr('Explore our work','Voir nos projets','استكشف أعمالنا')+' ↓','btn ghost')}</div></div>
<img class="stack" alt="" src="/assets/stack.svg" width="620" height="500" fetchpriority="high"></section>
<section id="work"><div class="row"><h2>${headingWork}</h2>${link('portfolio',tr('View all projects','Tous les projets','جميع المشاريع')+' '+arrow,'more')}</div>${cards(projects.slice(0,3))}</section>
<section><h2>${nav.services}</h2>${servicesBlock(false)}</section>${approach}`,description)
page('services',nav.services,heading(nav.services,t[85])+servicesBlock(true)+`<section><h2>${groups[3]}</h2><div class="actions">${services[3].map(i=>`<a class="btn ghost" href="${base}contact/?service=${i}">${t[i]} ${arrow}</a>`).join('')}</div></section>`,t[85])
page('about',nav.about,heading('Khalid Wahbi',t[144])+`<article class="bio"><h2>${t[141]}</h2><p>${t[146]}</p><p>${t[147]}</p><a href="${git}">GitHub ${arrow}</a></article>`+approach,t[146])
page('portfolio',tr('Software and web projects','Projets web et logiciels','مشاريع المواقع والبرمجيات'),heading(tr('Portfolio','Portfolio','أعمالنا'),t[104])+`<div class="filters" aria-label="${t[105]}">${[t[106],...groups.slice(0,3)].map((g,i)=>`<button data-filter="${i-1}" aria-pressed="${!i}">${g}</button>`).join('')}</div>`+cards(projects),t[104])
for(const p of projects){
 const [id,name,g,i,url,desc,alt]=p
const technology = {'herbs-myah':'TypeScript','wapp-bulk':'TypeScript · Windows','qhiwtek-v2':'HTML · WhatsApp',syndiki:'HTML',smmaroc:'TypeScript','dm-travel-visa':'TypeScript','ez-erp-pro':'TypeScript',openwav2:'TypeScript · API'}
const provenance = id==='openwav2'?tr('External open-source project forked on GitHub.','Projet open source externe repris sur GitHub (fork).','نسخة متفرعة من مشروع خارجي مفتوح المصدر على GitHub.'):''
const facts=`<div class="facts"><div><small>${nav.services}</small><strong>${t[i]}</strong></div>${technology[id]?`<div><small>${tr('Technology','Technologie','التقنية')}</small><strong>${technology[id]}</strong></div>`:''}</div>`
 page('portfolio/'+id,name,`<section class="detail">${link('portfolio','‹ Portfolio','more')}<h1>${name}</h1>${label(groups[g])}<p>${provenance} ${desc}</p>${facts}<div class="actions">${cta(i,id)}<a class="btn ghost" href="${url}">${url.startsWith(git)?'GitHub':t[113]} ${arrow}</a></div><figure>${pic(p,true)}<figcaption>${alt||t[i]}</figcaption></figure></section>`,desc,id==='openwav2'?undefined:'/assets/'+id+(id==='wapp-bulk'?'.png':'.webp'))
}
const field=(name,title,type='text',required=false)=>`<label>${title}${required?' *':''}<input name="${name}" type="${type}" maxlength="160" ${required?'required':''}></label>`
const book=tr('Book a meeting','Réserver un rendez-vous','احجز موعدًا')
page('contact',nav.contact,heading(quote)+`<div class="contact"><form data-recipient="${email}" data-mode="${delivery?'api':'draft'}" data-draft="${tr('Click Send in Gmail to finish. If Gmail did not open, copy the details below and email them to us.','Cliquez sur Envoyer dans Gmail pour terminer. Si Gmail ne s’ouvre pas, copiez le texte ci-dessous et envoyez-le par e-mail.','اضغط على إرسال في Gmail لإتمام الطلب. إذا لم يفتح، انسخ النص أدناه وأرسله إلينا.')}" method="post" action="/api/quote/" data-success="${tr('Request sent. Thank you!','Demande envoyée. Merci !','تم إرسال طلبك. شكرًا لك!')}" data-error="${tr('Delivery failed. Try again or email us directly.','Échec de l’envoi. Réessaie ou écris-nous directement.','تعذر الإرسال. حاول مرة أخرى أو راسلنا بالبريد الإلكتروني.')}">
${field('name',t[172],'text',true)}${field('email','Email','email',true)}
<label>${t[174]} *<select required name="service"><option value="">${t[175]}</option>${services.map((ids,i)=>`<optgroup label="${groups[i]}">${ids.map(j=>`<option value="${j}">${t[j]}</option>`).join('')}</optgroup>`).join('')}<option value="199">${t[199]}</option></select></label>
<label>${tr('Reference project','Projet de référence','المشروع المرجعي')}<select name="project"><option value="">—</option>${projects.map(p=>`<option value="${p[0]}">${p[1]}</option>`).join('')}</select></label>
${field('budget',tr('Budget','Budget','الميزانية'))}${field('deadline',tr('Target date','Délai souhaité','الموعد المطلوب'))}
<label class="wide">${t[201]} *<textarea name="message" maxlength="4000" required rows="5"></textarea></label>
<input type="hidden" name="lang" value="${l}"><input type="text" name="website" tabindex="-1" autocomplete="off" hidden>
<small class="wide">${delivery?'':tr('Review and send your request in Gmail. ','Vérifiez et envoyez votre demande dans Gmail. ','راجع طلبك وأرسله في Gmail. ')}${tr('We use these details to reply to your request.','Ces informations servent à répondre à votre demande.','نستخدم هذه البيانات للرد على طلبك.')}${delivery?tr(' FormSubmit processes this request.',' FormSubmit traite cette demande.',' تتم معالجة الطلب بواسطة FormSubmit.'):''}</small>
<button class="btn">${delivery?tr('Send request','Envoyer','إرسال'):tr('Open Gmail','Ouvrir Gmail','فتح Gmail')} ${arrow}</button><button hidden type="submit" class="btn ghost" id="retry-draft">${tr('Open Gmail','Ouvrir Gmail','فتح Gmail')}</button><output class="wide" role="status"></output><textarea readonly hidden class="wide" rows="8" aria-label="${quote}" id="draft"></textarea></form>
<aside><h2>${nav.contact}</h2><a href="${gmail}" target="_blank" rel="noopener noreferrer">${email}</a><a href="https://wa.me/212707031614">WhatsApp · <bdi>${t[170]}</bdi></a>
<h3>${book}</h3><p>${tr('Free 30-minute Google Meet consultation. Daily, 10:00–20:00 Morocco time.','Consultation gratuite de 30 min sur Google Meet. Tous les jours de 10 h à 20 h, heure du Maroc.','استشارة مجانية لمدة 30 دقيقة عبر Google Meet يوميًا من 10 صباحًا إلى 8 مساءً بتوقيت المغرب.')}</p>
<a class="btn ghost" target="_blank" rel="noopener noreferrer" href="${booking||gmail+'&amp;su='+encodeURIComponent(book)}">${booking?book:tr('Request a time via Gmail','Proposer un horaire via Gmail','اقترح موعدًا عبر Gmail')} ${arrow}</a></aside></div>
<section><h2>FAQ</h2>${[208,210,212,214].map(j=>`<details><summary>${t[j]}</summary><p>${t[j+1]}</p></details>`).join('')}</section>`,t[168])
}
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
