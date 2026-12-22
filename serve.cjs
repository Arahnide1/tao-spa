const fs=require('fs'),http=require('http'),path=require('path')
http.createServer((req,res)=>{
let p=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
res.setHeader('X-Robots-Tag','noindex, nofollow')
let mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2'}[p.split('.').pop()]
if(!mime||! /^(media\/)?[a-zA-Z0-9._-]+$/.test(p)){res.writeHead(404);return res.end()}
fs.readFile(path.join(__dirname,p),(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime});res.end(data)})
}).listen(4188,'127.0.0.1')

