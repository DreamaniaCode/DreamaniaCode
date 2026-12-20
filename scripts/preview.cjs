const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../dist')
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',webp:'image/webp',jpg:'image/jpeg',svg:'image/svg+xml',xml:'application/xml',txt:'text/plain'}
http.createServer((req,res)=>{
  const route=new URL(req.url,'http://localhost').pathname
  if(route==='/api/quote/'||route==='/api/quote'){res.writeHead(503,{'Content-Type':'application/json'});return res.end('{"ok":false}')}
  if(route==='/en/'||route==='/en'){res.writeHead(302,{location:'/'});return res.end()}
  const file=path.resolve(root,'.'+route+(route.endsWith('/')?'index.html':''))
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',types[path.extname(file).slice(1)]||'application/octet-stream')
  fs.createReadStream(file).pipe(res)
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/'))
