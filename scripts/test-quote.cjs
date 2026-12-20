const assert=require('node:assert/strict')
const handler=require('../api/quote.js')
async function test(){
 const body={email:'test@example.com',name:'Test',service:'178',message:'Demo'}
 let code
 const run=(data=body)=>handler({body:data,method:'POST',headers:{'content-type':'application/json'}},{status(s){code=s;return this},json(){return code}})
 delete process.env.FORMSUBMIT_ENABLED
 assert.equal(await run(),503)
 assert.equal(await run({...body,email:'bad'}),400)
 process.env.FORMSUBMIT_ENABLED='1'

 global.fetch=async(url,options)=>{
   const message=JSON.parse(options.body)
   assert.equal(url,'https://formsubmit.co/ajax/mr.khalid.wahbi@gmail.com')
   assert.equal(message.email,body.email)
   return {ok:true,json:async()=>({success:'true'})}
 }
 assert.equal(await run(),200)
 global.fetch=async()=>({ok:true,json:async()=>({success:'true',message:'Activate Form'})})
 assert.equal(await run(),502)
 global.fetch=async()=>({ok:false})
 for(let i=0;i<3;i++)assert.equal(await run(),502)
 assert.equal(await run(),429)
 console.log('Quote tests passed with mocked delivery')
}
test()
