import {Mission,bearing,clamp,delta,distance} from './mission.js'
import {Field} from './field.js'
import {Hud} from './hud.js'
import {BattleAudio} from './sound.js'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const show=(s,on=true)=>{$(s).hidden=!on}
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
const audio=new BattleAudio(),music=$('#music')
function read(k){try{return localStorage.getItem('firebreak.'+k)}catch{}}
function write(k,v){try{localStorage.setItem('firebreak.'+k,v)}catch{}}
let muted=read('mute')==='yes',hard=read('mode')==='hard',state='home',back='home',hud,m,field,then=0,started=false,msgTimer
const input={forward:0,right:0,fire:false},keys=new Set(),fingers=new Map()
let swapTime=0,lastPose="",moveX=0,moveY=0,stickId=null,sensitivity=Number(read('sense'))||100,queued=false
$('#sense').value=sensitivity
$('#assist').checked=read('assist')!=='off'
$('#sense').oninput=e=>{sensitivity=+e.target.value;write('sense',sensitivity)}
$('#assist').onchange=e=>{m.assist=e.target.checked;write('assist',m.assist?'on':'off')}
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
for(const el of all('[data-icon]'))el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><use href="#'+el.dataset.icon+'"/></svg>')
for(let i=0;i<40;i++){
  const e=document.createElement('i')
  e.style.cssText='top:'+Math.random()*100+'%;left:'+Math.random()*96+'%;animation-duration:'+(4+Math.random()*6)+'s;animation-delay:-'+Math.random()*9+'s'
  $('.embers').append(e)
}
function volume(){
  for(const el of all('[data-action=mute]')){
    el.querySelector('use').setAttribute('href',muted?'#silent':'#audio')
    el.setAttribute('aria-label',muted?'开启声音':'关闭声音')
  }
  audio.mute(muted);music.muted=muted
  if(muted||state!=='play'&&state!=='loading')music.pause()
  else{music.volume=.235;music.play().catch(()=>{})}
}
function level(){
  $('#level').textContent='难度　'+(hard?'硬仗':'标准')+'　 ⇄'
  const best=+read('best'+hard)
  $('#best').textContent=best?'最快通关　'+clock(best):touch?'横屏体验更佳':'支持键鼠操作'
}
level();volume()
function toast(txt,seconds=2){
  clearTimeout(msgTimer)
  $('#message').textContent=txt;$('#message').style.opacity='1'
  msgTimer=setTimeout(()=>$('#message').style.opacity='0',seconds*1000)
}
function clearInput(){
  fingers.clear();keys.clear();stickId=null;moveX=moveY=0;queued=false
  input.fire=false;input.forward=input.right=0
  $('#stick div').style.transform='';$('[data-action=shoot]').classList.remove('down')
}
function end(won){
  const best=+read('best'+hard)
  if(won&&(!best||m.time<best))write('best'+hard,m.time)
  $('#report').innerHTML=[['个人击退',m.kills],['队员击退',m.teamKills],['用时',clock(m.time)]].map(([k,v])=>'<span><b>'+v+'</b>'+k+'</span>').join('')
  dialog(won?'win':'lost')
}
function dialog(type){
  if(type==='guide')back=state
  state=type
  clearInput();show('#modal')
  audio.pause(type!=='win'&&type!=='lost');volume()
  $('.panel').classList.toggle('tactical',type==='map')
  for(const [id,yes] of [['manual',type==='guide'],['options',type==='pause'],['map',type==='map'],['report',type==='win'||type==='lost'],['leave',type!=='guide'],['close',type!=='win'&&type!=='lost']])show('#'+id,yes)
  $('#caption').textContent=type==='win'?'长岭村战役　·　撤离成功':type==='lost'?'长岭村战役　·　'+m.goal.name+'失守':'长岭村战役'
  $('h2').textContent=({guide:'战地手册',pause:'战斗暂停',map:'战术地图',win:'突围成功',lost:'突击受挫'})[type]
  $('#proceed').textContent=({guide:'知道了',pause:'继续战斗',map:'返回',win:'再战一局',lost:'从本阶段重试'})[type]
  if(type==='map')hud.cartography(true)
  if(type==='pause')$('#status').textContent=(hard?'硬仗':'标准')+'　·　'+m.goal.name+'　·　个人击退 '+m.kills+' 人　·　'+clock(m.time)
  $('.panel').scrollTop=0
}
function home(){
  state='home';clearInput();level();show('#hud',false);show('#home');show('#modal',false);show('#loader',false);audio.pause(true);volume()
}
function play(){
  clearInput();state='play';then=performance.now();show('#modal',false);show('#home',false);show('#loader',false);show('#hud')
  lastPose="";hud.resize();audio.init();audio.pause(false);volume()
}
function close(){
  if(state==='guide'){if(back==='pause')dialog('pause');else home()}
  else if(state==='map'||state==='pause')play()
  else if(state==='win'||state==='lost')home()
}
function full(){
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})
  else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen()
  else toast('当前浏览器不支持全屏')
}
function start(retry=false){
  if(state==='loading')return
  state='loading';show('#modal',false);show('#loader');show('#loader span')
  $('#loader span').textContent='正在进入长岭村…'
  audio.init();audio.pause(false);music.currentTime=0;volume()
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    try{
      if(!field){
        field=new Field($('#battle'),toast,end)
        m=new Mission(field.nav,field,audio);field.m=m
        hud=new Hud(m)
      }
      m.start(hard,retry);m.assist=$('#assist').checked
      lastPose="";started=false;field.camera(.016);field.draw(.016)
      $('#hint').textContent=touch?'左手移动 · 右手转向 · 按子弹键开火':'WASD 移动 · 拖动转向 · V 切视角 · 空格开火'
      play();hud.draw()
    }catch(error){
      console.error(error)
      $('#loader span').textContent='未能启动 3D 画面，请用支持 WebGL 2 的浏览器打开。点击重试'
      $('#loader').onclick=()=>location.reload()
    }
  }))
}
function command(k,pos){
  if(state==='map')play()
  started=true;m.order(k,false,pos)
}
function action(k){
  switch(k){
    case 'start':start();return
    case 'guide':dialog('guide');return
    case 'home':home();return
    case 'proceed':if(state==='lost'||state==='win')start(state==='lost');else close();return
    case 'close':close();return
    case 'pause':if(state==='play')dialog('pause');else if(state!=='home')close();return
    case 'map':if(state==='map')play();else if(state==='play')dialog('map');return
    case 'mute':muted=!muted;write('mute',muted?'yes':'no');volume();return
    case 'full':full();return
    case 'level':hard=!hard;write('mode',hard?'hard':'normal');level();return
    case 'follow':case 'hold':case 'push':command(k);return
  }
  if(state!=='play')return
  if(k==='view'){m.view(!m.fp);audio.click()}
  if(k==='aim'){m.view(true);m.ads=!m.ads;audio.click()}
  if(k==='weapon'){m.change();if(!started){m.shotTime=0;swapTime=.3}}
  if(k==='grenade'){started=true;m.throw()}
  if(k==='reload')m.reloadGun()
}
for(const el of all('[data-action]')){
  if(el.dataset.action!=='shoot')el.addEventListener('click',e=>{e.preventDefault();action(el.dataset.action)})
}
$('#map canvas').addEventListener('click',e=>{command('rally',hud.toMap(e))})
function trigger(){
  started=true;queued=true;m.view(true)
  $('[data-action=shoot]').classList.add('down')
}
function look(dx,dy){
  if(!dx&&!dy)return
  const k=(touch?2.95:2.55)/Math.max(420,Math.min(innerWidth,innerHeight)*1.42)*sensitivity/100*(m.ads?.52:1)
  m.hero.yaw+=dx*k
  m.hero.pitch=clamp(m.hero.pitch-dy*k*.8,-.89,.99)
}
function stick(x,y){
  const r=$('#stick').getBoundingClientRect(),mag=Math.hypot(x,y),k=Math.max(mag,r.width*.36)
  moveX=x/k;moveY=-y/k
  $('#stick div').style.transform='translate('+moveX*r.width*.32+'px,'+(-moveY*r.width*.32)+'px)'
  if(mag>4)started=true
}
const pad=$('#hud')
pad.addEventListener('pointerdown',e=>{
  if(state!=='play')return
  const btn=e.target.closest('button')
  if(btn&&btn.dataset.action!=='shoot')return
  e.preventDefault()
  if(e.button===2){action('aim');return}
  const x=e.clientX,y=e.clientY
  const kind=btn?'shoot':(stickId===null&&(e.target.closest('#stick')||x<innerWidth*.41&&y>innerHeight*.42))?'move':'look'
  const t={x,y,kind}
  if(kind==='move'){
    stickId=e.pointerId
    if(e.target.closest('#stick')){
      const r=$('#stick').getBoundingClientRect()
      t.x=r.left+r.width/2;t.y=r.top+r.height/2;stick(x-t.x,y-t.y)
    }
  }
  if(kind==='shoot')trigger()
  fingers.set(e.pointerId,t);pad.setPointerCapture(e.pointerId)
})
pad.addEventListener('pointermove',e=>{
  const f=fingers.get(e.pointerId)
  if(!f||state!=='play')return
  const x=e.clientX,y=e.clientY
  if(f.kind==='move')stick(x-f.x,y-f.y)
  else{look(x-f.x,y-f.y);f.x=x;f.y=y}
})
function removeFinger(e){
  if(e.pointerId===stickId){stickId=null;stick(0,0)}
  fingers.delete(e.pointerId)
  if(!isFiring())$('[data-action=shoot]').classList.remove('down')
}
for(const k of ['pointercancel','pointerup','lostpointercapture'])pad.addEventListener(k,removeFinger)
function isFiring(){return keys.has('Space')||[...fingers.values()].some(f=>f.kind==='shoot')}
const shortcuts={KeyV:'view',KeyR:'reload',KeyG:'grenade',KeyQ:'weapon',KeyM:'map',KeyF:'aim',Digit1:'follow',Digit2:'hold',Digit3:'push'}
window.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(e.code==='Escape'&&!e.repeat&&state!=='loading'&&state!=='home'){e.preventDefault();action('pause');return}
  if(state==='map'&&e.code==='KeyM'&&!e.repeat){action('map');return}
  if(state!=='play')return
  e.preventDefault()
  if(e.repeat)return
  if(shortcuts[e.code]){action(shortcuts[e.code]);return}
  keys.add(e.code)
  if(e.code==='Space')trigger()
  if(['KeyW','KeyA','KeyS','KeyD'].includes(e.code))started=true
})
window.addEventListener('keyup',e=>{
  keys.delete(e.code)
  if(!isFiring())$('[data-action=shoot]').classList.remove('down')
})
addEventListener('contextmenu',e=>e.preventDefault())
addEventListener('resize',()=>{if(field){field.resize();hud.resize();lastPose=""}})
function autoPause(){if(state==='play')dialog('pause')}
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()})
addEventListener('blur',autoPause)
$('#battle').addEventListener('webglcontextlost',ev=>{ev.preventDefault();autoPause()})
function frame(now){
  requestAnimationFrame(frame)
  if(state!=='play')return
  const duration=now-then
  if(duration<4)return
  then=now
  const dt=clamp(duration/1000,.002,.085)
  if(started){field.frameTime+=duration;field.draws++}
  if(field.draws>=52 || field.frameTime>1350&&field.draws>=7){
    const avg=field.frameTime/field.draws
    const res=clamp(field.res+(avg>85?-.25:avg>37?-.125:avg<20?.0625:0),.625,1)
    if(res!==field.res){field.res=res;field.resize()}
    field.frameTime=0;field.draws=0
  }
  input.forward=moveY+(+keys.has('KeyW'))-(+keys.has('KeyS'))
  input.right=moveX+(+keys.has('KeyD'))-(+keys.has('KeyA'))
  input.fire=queued||isFiring();queued=false
  const turn=(+keys.has('ArrowRight'))-(+keys.has('ArrowLeft'))
  if(turn)m.hero.yaw+=turn*dt*1.9
  if(input.forward||input.right||input.fire)started=true
  if(m.fp&&m.assist&&(m.ads||input.fire)&&started){
    const t=field.target()
    if(t){
      const p=m.hero,k=Math.min(.76,dt*(m.ads?12:8)),dy=Math.atan2(-.34,distance(p,t))
      p.yaw+=delta(p.yaw,bearing(p,t))*k;p.pitch+=(dy-p.pitch)*k
    }
  }
  if(started)m.step(dt,input)
  else field.camera(dt)
  if(state==='play'){
    if(!started){
      const pose=[m.hero.yaw,m.hero.pitch,m.fp,m.weapon,field.ads.toFixed(2),innerWidth,innerHeight].join('/')
      swapTime-=dt
      if(lastPose===pose&&swapTime<=0)return
      lastPose=pose
    }
    field.draw(dt);hud.draw()
  }
}
requestAnimationFrame(frame)
