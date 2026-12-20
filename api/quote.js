const labels = require('../translations/en.json')
const recent = new Map()
module.exports = async (req,res) => {
  const fail = code=>res.status(code).json({ok:false})
  if(req.method!=='POST') return fail(405)
  if(!req.headers['content-type']?.startsWith('application/json')) return fail(415)
  const body=req.body
  if(!body || body.website || typeof body!=='object') return fail(400)
  const fields=['name','email','service','message','budget','deadline','project','lang']
  if(fields.some(k=>typeof (body[k]??'')!=='string'||(body[k]?.length||0)>(k==='message'?4000:160))) return fail(400)
  const [name,email,service,message,budget,deadline,project,lang]=fields.map(k=>(body[k]||'').trim())
  if(!name||!message||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||! /^(17[789]|180|18[2-7]|189|190|19[2-579]|198|250)$/.test(service)) return fail(400)
  if(!['verify','1'].includes(process.env.FORMSUBMIT_ENABLED)) return fail(503)
  const ip=req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown'
  const now=Date.now()
  for(const [key,entry] of recent) if(now>=entry.until) recent.delete(key)
  const entry=recent.get(ip)||{until:now+600000,count:0}
  if(++entry.count>5) return fail(429)
  recent.set(ip,entry)
  try{
    const origin='https://dreamania-code.vercel.app'
    const page=origin+(['fr','ar'].includes(lang)?'/'+lang:'')+'/contact/'
    const result=await fetch('https://formsubmit.co/ajax/'+labels[169],{
      method:'POST',signal:AbortSignal.timeout(18000),
      headers:{Accept:'application/json','Content-Type':'application/json',Origin:origin,Referer:page},
      body:JSON.stringify({name,email,message,service:labels[service],project,budget,deadline,lang,
        _subject:'Dreamania Code | '+labels[service],_url:page})
    })
    if(!result.ok) return fail(502)
    const reply=await result.json()
    if(![true,'true'].includes(reply.success)||/activat|confirm your/i.test(reply.message||'')) return fail(502)
    return res.status(200).json({ok:true})
  } catch {return fail(502)}
}
