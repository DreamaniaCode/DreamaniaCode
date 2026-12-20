import './build.mjs'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const pages=readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('index.html'))
assert.equal(pages.length,48)
for(const path of pages){
 const html=readFileSync('dist/'+path,'utf8')
 const lang=path.split(/[\\/]/)[0]
 assert(html.includes('lang="'+(['ar','fr'].includes(lang)?lang:'en')+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"'),path)
 assert.equal(html.match(/hreflang=/g)?.length,4)
 assert(!html.includes('undefined')&&!html.includes('contact@dreamaniacode.com'),path)
 if(html.includes('<form '))assert.equal(html.match(/<option value="[0-9]+"/g)?.length,19)
 for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"?]*)/g)){
   assert(existsSync('dist'+url+(url.endsWith('/')?'index.html':'')),url)
 }
}
console.log(pages.length+' pages checked')

for(const path of pages){
 const html=readFileSync('dist/'+path,'utf8')
 assert(!html.includes('mailto:'),path)
 assert(html.includes('https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=mr.khalid.wahbi%40gmail.com'),path)
}
