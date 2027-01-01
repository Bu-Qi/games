import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { webcrypto } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { handle } from '../worker/rooms.mjs'
if (!globalThis.crypto) globalThis.crypto=webcrypto
const host=process.env.SF_HOST||'127.0.0.1',port=+(process.env.SF_PORT||19671)
const dbPath=process.env.SF_DATABASE||fileURLToPath(new URL('./data/rooms.sqlite',import.meta.url))
mkdirSync(dirname(dbPath),{recursive:true,mode:0o700})
const py=spawn(process.env.SF_PYTHON||'python3',['-u',fileURLToPath(new URL('./sqlite_bridge.py',import.meta.url)),dbPath],{stdio:['pipe','pipe','inherit']})
let seq=0, closed=false
const pending=new Map()
function fail(err){closed=true; for(const p of pending.values()){clearTimeout(p.timer);p.reject(err)} pending.clear()}
py.on('error',fail);py.on('exit',()=>{fail(new Error('SQLite bridge stopped')); if(!stopping)process.exit(1)})
let stopping=false
createInterface({input:py.stdout}).on('line',line=>{
  try{const row=JSON.parse(line),p=pending.get(row.id);if(!p)return;pending.delete(row.id);clearTimeout(p.timer);row.ok?p.resolve(row.result):p.reject(new Error(row.error))}catch(e){console.error('SQLite bridge reply invalid')}
})
function query(sql,args,kind){
  if(closed||pending.size>=256)return Promise.reject(new Error('Database busy'))
  const id=++seq
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{pending.delete(id);reject(new Error('Database timeout'))},5000)
    pending.set(id,{resolve,reject,timer})
    py.stdin.write(JSON.stringify({id,sql,args,kind})+'\n',e=>{if(e){pending.delete(id);clearTimeout(timer);reject(e)}})
  })
}
function prepare(sql,args=[]){return {bind:(...values)=>prepare(sql,values),run:()=>query(sql,args,'run'),first:()=>query(sql,args,'first'),all:()=>query(sql,args,'all')}}
const db={prepare}
const headers={'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':'*','access-control-allow-methods':'GET, POST, OPTIONS','access-control-allow-headers':'content-type','x-content-type-options':'nosniff'}
function send(res,status,body){res.writeHead(status,headers);res.end(JSON.stringify(body))}
let inflight=0
const server=createServer(async(req,res)=>{
  let pathname
  try {pathname=new URL(req.url,'http://127.0.0.1').pathname}catch{send(res,400,{error:'无效请求'});return}
  if(pathname!=='/api/room'){send(res,404,{error:'仅提供牌桌 API'});return}
  if(inflight>=128){send(res,503,{error:'牌桌繁忙，请稍后重试'});return}
  inflight++
  try {
    if(!['GET','POST','OPTIONS'].includes(req.method)){send(res,405,{error:'请求方式错误'});return}
    let chunks=[],size=0
    for await(const chunk of req) {size+=chunk.length;if(size>2048){send(res,413,{error:'请求过长'});return}chunks.push(chunk)}
    if(req.method==='POST'&&!/^application\/json(?:\s*;.*)?$/i.test(req.headers['content-type']||'')){send(res,415,{error:'仅支持 JSON 请求'});return}
    const init={method:req.method,headers:{'content-length':String(size)}}
    if(req.method==='POST')init.body=Buffer.concat(chunks)
    let response=await handle(new Request('https://mahjong.invalid/api/room',init),db)
    res.writeHead(response.status,{...headers,...Object.fromEntries(response.headers)})
    res.end(response.status===204?undefined:Buffer.from(await response.arrayBuffer()))
    console.log(JSON.stringify({time:new Date().toISOString(),method:req.method,path:pathname,status:response.status}))
  }catch(e){if(!res.headersSent)send(res,503,{error:'联机服务暂时不可用'});else res.end();console.error('HTTP request failed:',e.message)}
  finally{inflight--}
})
server.headersTimeout=10000
server.requestTimeout=20000
server.keepAliveTimeout=5000
const cleanup=setInterval(()=>prepare('DELETE FROM rooms WHERE updated < ?').bind(Date.now()-86400000).run().catch(e=>console.error('Room cleanup failed:',e.message)),60*60*1000)
cleanup.unref()
server.listen(port,host,()=>console.log('Sifang Mahjong backend ready'))
function shutdown(){stopping=true;clearInterval(cleanup);server.close(()=>{py.stdin.end();setTimeout(()=>process.exit(0),1000).unref()});setTimeout(()=>process.exit(0),8000).unref()}
process.on('SIGTERM',shutdown);process.on('SIGINT',shutdown)
