const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.onclick = () => toggle(!nav.classList.contains('open'))
const language = document.querySelector('header details')
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') {
    if(nav.classList.contains('open')) menu.focus()
    toggle(false)
    language.open = false
  }
})
document.addEventListener('click', e => {
  if(!language.contains(e.target)) language.open = false
  if(!nav.contains(e.target) && !menu.contains(e.target)) toggle(false)
})
const filters = document.querySelectorAll('[data-filter]')
function filterCards(){
  const id = ['0','1','2'].includes(location.hash.slice(1)) ? location.hash.slice(1) : '-1'
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===id)))
  document.querySelectorAll('[data-group]').forEach(card=>card.hidden=id!=='-1' && card.dataset.group!==id)
}
if(filters.length){
  filters.forEach(btn=>btn.onclick=()=>{location.hash=btn.dataset.filter})
  window.addEventListener('hashchange',filterCards)
  filterCards()
}
const form = document.querySelector('form')
if(form){
  const params = new URLSearchParams(location.search)
  for(const select of form.querySelectorAll('select')){
    if(params.has(select.name)) select.value=params.get(select.name)
    if(select.selectedIndex<0) select.selectedIndex=0
  }
  document.querySelectorAll('header details a').forEach(a=>a.search=location.search)
  const fallback=document.querySelector('#retry-draft')
  form.onsubmit = async e=>{
    e.preventDefault()
    const button=form.querySelector('button'),status=form.querySelector('output')
    if(button.disabled) return
    if(form.dataset.mode==='draft'||e.submitter===fallback){
      const subject='Dreamania Code — '+form.elements.service.selectedOptions[0].text
      const body=Array.from(form.querySelectorAll('label')).map(label=>{
        const field=label.querySelector('input,select,textarea')
        if(!field.value.trim()) return ''
        const value=field.selectedOptions?field.selectedOptions[0].text:field.value
        return label.firstChild.textContent.replace(' *','')+': '+value
      }).filter(Boolean).join('\n')
      const draft=document.querySelector('#draft')
      draft.value=body
      draft.hidden=false
      status.textContent=form.dataset.draft
      const gmail=new URL('https://mail.google.com/mail/')
      gmail.search=new URLSearchParams({view:'cm',fs:'1',to:form.dataset.recipient,su:subject,body})
      window.open(gmail.href,'_blank','noopener,noreferrer')
      return
    }
    fallback.hidden=true
    document.querySelector('#draft').hidden=true
    button.disabled=true
    status.textContent='…'
    try{
      const res=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form))),signal:AbortSignal.timeout(22000)})
      if(!res.ok || !(await res.json()).ok) throw Error()
      form.reset()
      status.textContent=form.dataset.success
    }catch{
      fallback.hidden=false
      status.textContent=form.dataset.error
    }finally{button.disabled=false}
  }
}
