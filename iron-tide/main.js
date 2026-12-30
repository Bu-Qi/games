import {icon as I} from './icons.js'
import {sound,enableSound} from './audio.js'
import {newGame,colors,ores} from './sim.js'
import {makeTerrain} from './terrain.js'
import {battle} from './battle.js'

const root=document.querySelector('#game')
const $=q=>document.querySelector(q)
const get=(key,fallback='')=>{try{return localStorage.getItem('it2_'+key)||fallback}catch{return fallback}}
const set=(key,value)=>{try{localStorage.setItem('it2_'+key,value)}catch{}}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const randomID=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
const api=location.hostname==='bu-qi.github.io'?'https://iron-tide-ops.nobleperiwinkle12.chatgpt.site/api/play':'/api/play'
let muted=get('mute')==='1',name=get('name','指挥官'+String(100+Math.floor(Math.random()*900))),wins=+get('wins')||0
set('name',name)
let mode='',playing=null,room=null,overlay='',done=false,lastLevel='easy',attempt=0,toastID
const iconBtn=(id,icon,title)=>`<button class="square" data-do="${id}" title="${title}" aria-label="${title}">${I(icon)}</button>`
const btn=(id,label,ico='',primary=false,extra='')=>`<button class="btn ${primary?'gold':''}" data-do="${id}" ${extra}>${ico?I(ico):''}${label}</button>`
const audioBtn=()=>iconBtn('sound',muted?'VolumeX':'Volume2',muted?'开启音效':'关闭音效')
const fullBtn=()=>iconBtn('fullscreen',document.fullscreenElement?'Minimize':'Maximize','切换全屏')
const notice=(str,bad=false)=>{
 let t=$('#toast')
 if(!t){t=document.createElement('div');t.id='toast';document.body.append(t)}
 t.textContent=str;t.className=bad?'show error':'show';clearTimeout(toastID);toastID=setTimeout(()=>t.className='',2500)
}
function dialog(title,content,key,close='close'){
 overlay=key
 $('#overlay')?.remove()
 root.insertAdjacentHTML('beforeend',`<div id="overlay"><section class="panel ${key}" role="dialog" aria-modal="true" aria-label="${title}"><header><h2>${title}</h2>${close?iconBtn(close,'X','关闭'):''}</header><div class="inside">${content}</div></section></div>`)
}
function closeDialog(){
 $('#overlay')?.remove();overlay=''
 if(playing&&!done)playing.pause(false)
}
function guide(){
 const rows=[
  ['Target','胜利条件','摧毁敌方指挥中心。最后一座仍在运作的指挥中心获胜。'],
  ['Pickaxe','采矿与补给','采矿车会自动往返，每趟带回 245。派部队独占中央补给点，每秒多得 18。'],
  ['Factory','发展基地','点「建造」，先选发电站，再点绿色区域内的空地。建好战车厂后，在「训练」里生产坦克。缺电会让生产减速、炮塔停火。'],
  ['Scan','选择与移动','点选部队，双击选择附近同类。长按并拖动可框选，也可以点「全军」。点空地会边走边打，点敌人会集中攻击。'],
  ['Radar','观察战场','单指拖动地图，双指缩放。点小地图快速定位，点「基地」返回。电脑可用右键下令、滚轮缩放，按空格回基地。'],
  ['Shield','兵种配合','侦察车克制步兵，火箭兵对付装甲。坦克在前排吸收伤害，自行火炮能在炮塔射程外开火。'],
  ['Radio','好友联机','房主将房间码或邀请链接发给朋友，2 至 4 人即可开战。对局中菜单不会暂停战斗。掉线后用原浏览器在 100 秒内重连。']
 ]
 dialog('战术手册',`<div class="manual">${rows.map(([i,k,v])=>`<article>${I(i)}<div><h3>${k}</h3><p>${v}</p></div></article>`).join('')}</div>`,'guide',playing?'pause':'close')
}
function home(){
 playing?.destroy();playing=null;done=false;room=null;mode='';overlay='';attempt++
 clearTimeout(pollID);busy=false
 root.innerHTML=`<div class="hangar"><div class="backdrop"></div><div class="dust">${Array.from({length:22},(_,i)=>`<b style="left:${i*37%100}%;animation-delay:-${i%11}s;animation-duration:${5+i%7}s"></b>`).join('')}</div>
 <header class="headbar">
 <button class="identity" data-do="profile" aria-label="修改指挥官代号"><span class="insignia"><svg viewBox="0 0 56 62"><path fill="#162129" stroke="#ffbd3d" stroke-width="2" d="M28 2 53 12 51 40 28 59 5 40 3 12Z"/><path fill="#ffb52c" d="M10 21 28 12 46 21 46 28 28 20 10 28ZM11 32 28 24 45 32 45 39 28 32 11 39ZM20 40 28 36 36 40 28 47Z"/></svg></span><span><strong>${esc(name)} ${I('SquarePen')}</strong><small>${I('Trophy')} 胜场 ${wins}</small></span></button>
 <nav>${audioBtn()}${fullBtn()}${iconBtn('guide','BookOpen','战术手册')}</nav></header>
 <section class="hero">
 <h1 aria-label="铁潮前线"><img draggable="false" src="./title.svg" alt="铁潮前线"><span class="subline"><i></i>IRON TIDE<i></i></span></h1>
 <div class="choices">
 <button class="entry mainEntry" data-do="online"><div>${I('UsersRound')}<strong>多人联机</strong></div><span>2 – 4 人</span></button>
 <button class="entry" data-do="solo"><div>${I('Crosshair')}<strong>人机演练</strong></div><span>单人</span></button>
 </div>
 </section>
 <footer><span>${I('MapPin')} 风蚀盆地</span><span class="ver">V1.0</span></footer>
 </div>`
}
const setRoomURL=(code='')=>{try{history.replaceState(null,'',location.pathname+(code?'?room='+code:''))}catch{}}
function solo(){
 dialog('人机演练',`<p class="intro">选择对手强度，摧毁对方的指挥中心。</p>
 <div class="pick">${btn('easy','新兵训练','Shield',true)}<p>敌军集结较慢，留出时间熟悉操作。</p>
 ${btn('normal','标准对战','Swords')}<p>敌军会更早出击，持续生产装甲部队。</p></div>`,'solo')
}
function online(code=''){
 dialog('多人联机',`<form id="connect"><label for="name">指挥官代号</label><input id="name" maxlength="10" placeholder="输入代号" value="${esc(name)}" autocomplete="nickname">
 ${btn('create','创建房间','Plus',true,'type="button"')}
 <div class="split">或加入好友的房间</div><div class="join"><input id="code" aria-label="房间码" placeholder="6 位房间码" value="${esc(code)}" maxlength="6" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false">${btn('join','加入','','','type="submit"')}</div>
 <p id="status"></p></form>`,'online')
 $('#connect').onsubmit=e=>{e.preventDefault();connect(false)}
 $('#code').oninput=e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z2-9]/g,'')
}
function lobby(){
 const {me,code,players}=room
 const mine=me===0
 if(overlay!=='lobby')dialog('作战房间',`<div class="codebox"><div><label>房间码</label><strong>${code}</strong></div>${btn('share','邀请好友','Share2')}</div><div id="slots"></div><div id="startArea"></div><p id="status"></p>`,'lobby','leave')
 $('#slots').innerHTML=colors.map((c,i)=>`<div class="slot" style="--team:${c}">${I('Shield')}${players[i]?`<b>${esc(players[i].name)}${i===me?'（我）':''}</b><small>${players[i].away?'暂离':i===0?'房主':'已就位'}</small>`:'<span>等待加入</span>'}</div>`).join('')
 const key=mine?(players.length>1?'start':'wait'):'guest'
 if($('#startArea').dataset.key!==key){
  $('#startArea').dataset.key=key
  $('#startArea').innerHTML=mine?btn('start',players.length>1?'开始战斗':'等待好友加入','Swords',true,players.length>1?'':'disabled'):'<p>等待房主开始战斗</p>'
 }
}
let pollID,seq=0,queue=[],busy=false,token='',failures=0,wantsStart=false
async function request(data){
 const controller=new AbortController(),id=setTimeout(()=>controller.abort(),8500)
 try{
  const res=await fetch(api,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...data,token}),signal:controller.signal,credentials:'omit',cache:'no-store'})
  if(!res.headers.get('content-type')?.includes('json'))throw Error('联机服务暂时无法连接')
  const obj=await res.json()
  if(!res.ok){const err=Error(obj.error||'连接失败');err.status=res.status;throw err}
  return obj
 }finally{clearTimeout(id)}
}
function cleanName(str){return str.trim().replace(/[^\p{L}\p{N}_ .-]/gu,'').slice(0,10)||name}
async function connect(create){
 if(busy||overlay!=='online')return
 const code=$('#code').value.toUpperCase().trim()
 if(!create&&!/^[A-Z2-9]{6}$/.test(code)){notice('请输入 6 位房间码',true);return}
 const task=++attempt
 name=cleanName($('#name').value);set('name',name)
 token=(!create&&get('p'+code+name))||randomID()
 $('#status').textContent=create?'正在创建房间…':'正在加入房间…';busy=true
 try{
  const response=await request({op:create?'create':'join',code,name})
  if(task!==attempt)return
  set('p'+response.code+name,token);setRoomURL(response.code)
  queue=[];seq=response.ack;failures=0;wantsStart=false
  accept(response)
  schedule(500)
 }catch(err){
  if(task!==attempt)return
  $('#status').textContent=err.status?err.message:'连接失败，请检查网络后重试'
  if(!err.status&&location.hostname==='bu-qi.github.io')$('#status').insertAdjacentHTML('beforeend',`<a href="${new URL(api).origin}/${code?'?room='+code:''}">使用联机专线</a>`)
 }finally{if(task===attempt)busy=false}
}
function accept(data){
 room=data
 if($('#status'))$('#status').textContent=''
 if(data.notice)notice(data.notice,true)
 if(!room.state){lobby();return}
 queue=queue.filter(c=>c.seq>room.ack)
 if(!playing)launch(room.state,room.me,true)
 else playing.sync(room.state)
 playing?.connection(data.players.filter(p=>p.away).length?'有玩家暂离':'')
}
function schedule(ms){
 clearTimeout(pollID)
 if(room&&!done)pollID=setTimeout(poll,ms)
}
async function poll(){
 if(!room||busy||done)return
 const task=attempt,start=performance.now()
 busy=true
 const op=wantsStart?'start':'sync'
 wantsStart=false
 try{
  const response=await request({op,code:room.code,cmds:queue.slice(0,8)})
  if(task!==attempt)return
  failures=0;accept(response)
 }catch(e){
  if(task!==attempt)return
  if([403,404].includes(e.status)){notice(e.message,true);setRoomURL();home();return}
  const warning=e.status===409?e.message:'网络波动，正在重连…'
  if($('#status'))$('#status').textContent=warning
  playing?.connection(warning);failures++
 }finally{
  if(task===attempt){
   busy=false
   const ms=failures?Math.min(3200,500*failures):wantsStart||queue.length?30:playing?380:1450
   schedule(Math.max(35,ms-(performance.now()-start)))
  }
 }
}
function send(command){
 if(!room||done)return
 if(queue.length>30){notice('正在同步，请稍候');return}
 queue.push({...command,seq:++seq})
 if(!busy)schedule(0)
}
function leave(){
 if(room)request({op:'leave',code:room.code}).catch(()=>{})
 setRoomURL();home()
}
function launch(state,me,net){
 mode=net?'net':'solo';done=false
 closeDialog()
 if(!net)setRoomURL()
 sound('start')
 playing=battle({root,state,me,net,send,notice,finish,iconBtn})
}
function pause(){
 playing.pause(true)
 dialog(mode==='net'?'战场菜单':'战斗暂停',`<p class="intro">${mode==='net'?'房间 '+room.code+' · 联机对战仍在继续':'风蚀盆地 · '+(lastLevel==='easy'?'新兵训练':'标准对战')}</p><div class="pick">
 ${btn('close','返回战斗','Play',true)}${btn('guide','战术手册','BookOpen')}
 <div class="inlineBtns">${audioBtn()}${fullBtn()}${btn('exit',mode==='net'?'投降退出':'退出战斗','Flag')}</div></div>`,'pause')
}
function finish(s,i){
 if(done)return
 done=true;clearTimeout(pollID)
 const p=s.players[i],won=s.winner===i
 if(won&&(!room||!get("win"+room.code))){wins++;set("wins",wins);if(room)set("win"+room.code,"1")}
 sound(won?'victory':'defeat')
 dialog(won?'战斗胜利':s.winner===-2?'平局':'战斗失利',`<div class="endsign ${won?'win':''}">${I(won?'Trophy':'Flag')}</div>
 <p class="endtitle">${won?'我方守住了指挥中心，赢得本局':s.winner===-2?'双方基地同时失守':'我方指挥中心已失守'}</p>
 <div class="stats"><span>用时<b>${Math.floor(s.tick/600)}:${String(Math.floor(s.tick/10)%60).padStart(2,'0')}</b></span><span>摧毁<b>${p.kills}</b></span><span>收入<b>${p.earned}</b></span></div>
 <div class="pick">${mode==='solo'?btn(lastLevel,'再来一局','RotateCcw',true):''}${btn('leave','返回大厅','Home',mode==='net')}</div>`,'result','')
}
async function share(){
 const url=location.origin+location.pathname+'?room='+room.code
 const text='《铁潮前线》一起来打！房间码 '+room.code
 try{
  if(navigator.share)await navigator.share({title:'铁潮前线',text,url})
  else{await navigator.clipboard.writeText(text+' '+url);notice('邀请链接和房间码已复制')}
 }catch(e){if(e.name!=='AbortError')prompt('复制链接邀请好友',url)}
}
root.addEventListener('pointerdown',()=>enableSound(!muted),{passive:true})
root.addEventListener('click',async e=>{
 const b=e.target.closest('[data-do]');if(!b||b.disabled)return
 const action=b.dataset.do
 if(action!=='sound')sound('tap')
 switch(action){
  case 'sound':muted=!muted;set('mute',muted?'1':'0');enableSound(!muted);sound('tap');b.outerHTML=audioBtn();break
  case 'fullscreen':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();b.outerHTML=fullBtn()}catch{notice('当前浏览器不支持全屏，可横屏游玩')}break
  case 'profile':dialog('指挥官代号',`<input maxlength="10" value="${esc(name)}" aria-label="代号" id="rename">${btn('save','保存代号','Check',true)}`,'profile');$('#rename').select();break
  case 'save':name=cleanName($('#rename').value);set('name',name);home();break
  case 'guide':guide();break
  case 'solo':solo();break
  case 'easy':case 'normal':lastLevel=action;playing?.destroy();playing=null;launch(newGame([name,'铁卫军团'],action),0,false);break
  case 'online':online();break
  case 'create':connect(true);break
  case 'start':wantsStart=true;if(!busy)schedule(0);break
  case 'share':share();break
  case 'pause':pause();break
  case 'exit':dialog('确认退出？',`<p class="intro">${room?'退出后本局将判定为投降。':'本次演练进度将丢失。'}</p>${btn('leave','确认退出','Flag',true)}`,'confirm','pause');break
  case 'leave':leave();break
  case 'close':if(overlay==='online'){setRoomURL();home()}else closeDialog();break
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(overlay)$('#overlay header button')?.click();else if(playing)pause()}
 if(e.key==='Enter'&&overlay==='profile')$('[data-do=save]').click()
})
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){if(room&&!busy)schedule(0);return}
 if(playing&&!room&&!overlay&&!done)pause()
})
home()
const invitation=new URL(location.href).searchParams.get('room')
if(invitation&&/^[A-Za-z2-9]{6}$/.test(invitation))online(invitation.toUpperCase())
setTimeout(()=>{if(!playing)makeTerrain(2200,ores)},1300)

