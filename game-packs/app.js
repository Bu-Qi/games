'use strict'
const $=sel=>document.querySelector(sel)
const tabs=[...document.querySelectorAll('nav button')]
const cards=[...document.querySelectorAll('.card')]
const box=$('#search'), hint=$('#hint'), guide=$('#how')
const tips={
  new:'',
  old:'这是首批 8 款的原有文件。若已上传过，请先在开发者中心核对版本。',
  extra:'《雪庭争锋》早于首批 8 款发布。这次单独补了单机包，网页试玩保留联机功能。',
  all:'共 22 款。顶部合集只包含本次新增的 13 款。'
}
let batch='new',timer
function show(){
 const q=box.value.trim().toLowerCase()
 const filter=q?'all':batch
 tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.batch===filter)))
 let count=0
 for(const card of cards){
  const d=card.dataset
  const match=(d.id+' '+d.genre+' '+card.querySelector('h2').textContent).toLowerCase().includes(q)
  card.hidden=!(match&&(filter==='all'||d.group===filter))
  if(!card.hidden)count++
 }
 $('#empty').hidden=count>0
 hint.textContent=q?'搜到 '+count+' 款游戏':tips[batch]
 hint.hidden=!hint.textContent||!count
}
tabs.forEach(t=>t.addEventListener('click',()=>{batch=t.dataset.batch;box.value='';show()}))
box.addEventListener('input',show)
$('#reset').onclick=()=>{box.value='';show();box.focus()}
$('#guide').onclick=()=>guide.showModal()
guide.addEventListener('click',e=>{
 const r=guide.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close()
})
function toast(s){
 const el=$('#toast')
 clearTimeout(timer);el.textContent=s;el.hidden=false
 timer=setTimeout(()=>el.hidden=true,2400)
}
$('#games').addEventListener('click',async e=>{
 const b=e.target.closest('.copy')
 if(!b)return
 const id=b.closest('.card').dataset.id
 try{await navigator.clipboard.writeText(id)}
 catch{
  const range=document.createRange(), sel=getSelection()
  range.selectNodeContents(b.querySelector('code'));sel.removeAllRanges();sel.addRange(range)
  try{if(!document.execCommand('copy'))throw new Error();sel.removeAllRanges()}
  catch{window.prompt('请长按复制建议应用编号',id);return}
 }
 toast('已复制 '+id)
})
show()
// Keep one copy of each ZIP on Pages. Reassemble the exact pre-built outer ZIP
// with its stored headers, central directory, README and checksums.
const button=$('#all'),statusLine=$('#progress'),label=button.querySelector('span')
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function sha(bytes){
 const digest=await crypto.subtle.digest('SHA-256',bytes)
 return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('')
}
async function get(path,hash){
 for(let attempt=0;attempt<2;attempt++){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),40000)
  try{
   const res=await fetch(path,{cache:attempt?'reload':'default',signal:ctrl.signal})
   if(!res.ok)throw Error('HTTP '+res.status)
   if(!hash)return await res.json()
   const bytes=await res.arrayBuffer()
   if(await sha(bytes)!==hash)throw Error('File mismatch')
   return bytes
  }catch(err){if(attempt)throw err}
  finally{clearTimeout(timer)}
 }
}
let url
button.addEventListener('click',async e=>{
 if(url)return
 e.preventDefault()
 if(button.getAttribute('aria-busy')==='true')return
 if(!window.crypto?.subtle){statusLine.textContent='请用系统浏览器打开，或在下方逐个下载。';return}
 button.setAttribute('aria-busy','true')
 button.style.setProperty('--pct','0%')
 label.textContent='准备中'
 statusLine.textContent='正在读取合集清单…'
 let failed=false
 try{
  const spec=await get('./collection.json')
  if(spec.parts.length!==13)throw Error('Invalid list')
  let next=0,done=0
  const chunks=[]
  const worker=async()=>{
   while(next<spec.parts.length&&!failed){
    const i=next++,item=spec.parts[i]
    if(!/^[a-z0-9-]+\.zip$/.test(item.file))throw Error('Invalid name')
    const bytes=await get('../qkpay-upload/packs/'+item.file,item.hash)
    if(failed)return
    chunks[i*2]=decode(item.header)
    chunks[i*2+1]=bytes
    done++
    statusLine.textContent='已校验 '+done+' / 13 款，请保持页面打开'
    label.textContent=Math.round(100*done/13)+'%'
    button.style.setProperty('--pct',label.textContent)
   }
  }
  await Promise.all([worker(),worker(),worker()])
  const z=new Blob([...chunks,decode(spec.tail)],{type:'application/zip'})
  if(await sha(await z.arrayBuffer())!==spec.hash)throw Error('Archive mismatch')
  url=URL.createObjectURL(z);button.href=url
  label.textContent='保存合集'
  statusLine.textContent='已校验。若未开始下载，请再点一次保存。'
  button.removeAttribute('aria-busy')
  button.click()
 }catch{
  failed=true
  label.textContent='重新下载'
  statusLine.textContent='合集未完成，请重试或在下方单独下载。'
 }finally{button.removeAttribute('aria-busy')}
})
button.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();button.click()}})
