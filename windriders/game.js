import {Battle,stages,gear,price,clamp} from './battle.js'
import {createView} from './view.js'
import {soundtrack} from './sound.js'
const $=q=>document.querySelector(q),id=n=>document.getElementById(n)
function icon(name){return '<svg class="ico" aria-hidden="true"><use href="#'+name+'"/></svg>'}
for(const el of document.querySelectorAll('[data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon))
const key='windriders:campaign:1'
const save={record:0,coins:0,levels:[0,0,0],wins:[0,0,0],stage:0,unlocked:0,music:.77,effects:.56,mute:false,quality:0}
try{let d=JSON.parse(localStorage.getItem(key));if(d&&d.levels?.length===3)Object.assign(save,d)}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify(save))}catch{}}
const audio=soundtrack(save)
let view,mode='home',match,stage=save.stage,after=0,toastTimer,hintTimer,overlay='',input={},keys={}
const home=id('home'),field=id('playfield'),dialog=id('dialog'),box=id('box')
function toast(msg){
 const e=id('message');e.hidden=false;e.textContent=msg
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.hidden=true,1800)
}
function hint(msg,dur=1700){
 id('hint').textContent=msg;clearTimeout(hintTimer)
 hintTimer=setTimeout(()=>id('hint').textContent='',dur)
}
function bind(idName,fn){id(idName).onclick=fn}
function coins(n=save.coins){return icon('coin')+n}
function repaint(){
 id('audio').innerHTML=icon(save.mute?'mute':'sound')
 id('where').innerHTML='<small>'+stages[stage].number+'</small>'+stages[stage].title
 id('wallet').innerHTML=coins()
 id('prev').disabled=stage===0;id('next').disabled=stage===stages.length-1
}
function close(){dialog.hidden=true;overlay=''}
function menu(i=stage){
 stage=i;save.stage=stage;persist();mode='home';match=null;resetInput()
 close();field.hidden=true;home.hidden=false
 view.home(stage);audio.play('dawn');repaint()
}
function select(i){
 if(i<0||i>=stages.length)return
 if(i>save.unlocked){toast('先赢下'+stages[i-1].title+'，再进军'+stages[i].title);return}
 menu(i)
}
function opt(action,text,go=false){
 return '<button class="opt '+(go?'go':'')+'" id="'+action+'">'+text+'</button>'
}
function panel(title,label,html,back=close){
 dialog.hidden=false;overlay=title
 box.innerHTML=(back?'<button id="exitPanel" class="x" aria-label="关闭">'+icon('close')+'</button>':'')+'<h2>'+title+'</h2><div class="line">'+label+'</div>'+html
 if(back)bind('exitPanel',back)
 box.scrollTop=0
}
function camp(){
 let rows=gear.map((item,i)=>{
  let l=save.levels[i],cost=price(l)
  return '<div class="gear">'+icon(item.icon)+'<div><b>'+item.name+' · '+['初始','一阶','二阶','满阶'][l]+'</b><small>'+item.desc+' +'+item.bonus*(l===3?l:l+1)+(i===2?' 人':'%')+(l===3?'':'（升阶后）')+'</small></div><button id="buy'+i+'" '+(cost<=save.coins?'':'disabled')+'>'+(cost?coins(cost):'已满阶')+'</button></div>'
 }).join('')
 panel('军营','战功整备','<div class="wallet">'+coins()+'</div>'+rows+'<div class="btns">'+opt('back','返回')+opt('deploy','出征',true)+'</div>')
 gear.forEach((item,i)=>bind('buy'+i,()=>{
  const cost=price(save.levels[i]);if(!cost||cost>save.coins)return
  save.coins-=cost;save.levels[i]++;persist();repaint();camp();toast(item.name+'已升阶')
 }))
 bind('back',close);bind('deploy',start)
}
function campaign(){
 let html=stages.map((s,i)=>'<div class="gear">'+icon(i===save.stage?'crest':'flag')+'<div><b>'+s.number+' · '+s.title+'</b><small>'+(i===3?'最高击破 '+save.record+' 人':s.mission)+'</small></div><button id="map'+i+'" '+(i>save.unlocked?'disabled':'')+'>'+(i>save.unlocked?'未解锁':save.wins[i]?'再战':'出征')+'</button></div>').join('')
 panel('战役','北境三战',html)
 stages.forEach((s,i)=>bind('map'+i,()=>{if(i<=save.unlocked){stage=i;start()}}))
}
function help(back=close){
 const info=[['horse','控马','左手上推前进，左右推转向，下拉后退。松开摇杆，长按挥砍可自动追敌。'],['blade','冲锋与挥砍','冲锋时免伤并撞击沿途敌人。马速越快，挥砍越重。连破三人可回复生命。'],['bow','骑射','按住射箭自动瞄准最近的敌人，可边跑边射。箭矢会逐支补充。'],['flag','领兵','点击左侧军旗，在随行和突击间切换。红色标记为敌军，青色标记为友军。']]
 panel('兵法','骑战要诀',info.map(r=>'<div class="desc">'+icon(r[0])+'<div><b>'+r[1]+'</b>　'+r[2]+'</div></div>').join('')+'<div class="btns">'+opt('read','明白了',true)+'</div>',back)
 bind('read',back)
}
function pause(){
 if(!match||mode==='end'||match.ended)return
 mode='pause';resetInput()
 const volumes=[['music','配乐'],['effects','音效']].map(([k,t])=>'<label>'+t+'<input type="range" id="'+k+'" min="0" max="100" value="'+Math.round(save[k]*100)+'"></label>').join('')
 panel('休战',stages[stage].title,volumes+
 '<div class="btns">'+opt('quality','画质 · '+['自动','流畅','高清'][save.quality])+opt('sounds',save.mute?'开启声音':'静音')+'</div>'+
 '<div class="btns">'+opt('return','回营')+opt('how','兵法')+opt('resume','继续',true)+'</div>',resume)
 bind('quality',()=>{save.quality=(save.quality+1)%3;persist();view.resize();pause()})
 bind('sounds',()=>{toggleAudio();pause()})
 for(let k of ['music','effects'])id(k).oninput=e=>{save[k]=Number(e.target.value)/100;save.mute=false;audio.wake();audio.level();id('sounds').textContent='静音';persist()}
 bind('return',()=>menu());bind('how',()=>help(pause));bind('resume',resume)
}
function resume(){mode='battle';close();last=performance.now();audio.wake()}
function toggleAudio(){save.mute=!save.mute;audio.level();audio.wake();persist();repaint()}
function finish(){
 const b=match
 mode='end';resetInput();audio.play('dawn')
 let next=b.won&&stage<3
 const final=b.won&&stage===2
 panel(b.trial?'战绩':b.won?'凯旋':'败退',stages[stage].title+' · '+(b.trial?'第 '+b.phase+' 队，最高击破 '+save.record+' 人':final?'已解锁百骑试炼':b.won?'敌军已破':'重整队伍，再战一回'),
 '<div class="score"><div><b>'+b.kills+(b.trial?'':'/'+b.total)+'</b>全军击破</div><div><b>'+b.personal+'</b>亲自击破</div><div><b>'+b.best+'</b>最高连破</div></div>'+
 '<div class="tag">'+icon('coin')+' 战功 +'+b.earn+'　 ·　 用时 '+Math.round(b.time)+' 秒</div>'+
 '<div class="btns">'+opt('back','回营')+opt('prep','整备')+opt('go',final?'试炼':next?'下一战':'再战',true)+'</div>',null)
 bind('back',()=>menu(save.stage));bind('prep',()=>{menu(save.stage);camp()});bind('go',()=>{if(next)stage++;start()})
}
function react(type,u,num,src){
 switch(type){
  case 'spawn':view.spawn(u);break
  case 'remove':view.remove(u);break
  case 'hit':view.burst(u,num,src);if(src.type==='m'||u.type==='m')audio.cue(src.type==='m'?'hit':'hurt');break
  case 'slash':audio.cue('cut');break
  case 'shoot':if(u.src.type==='m')audio.cue('bow');break
  case 'dash':audio.cue('rush');break
  case 'order':audio.cue('order');id('order').innerHTML=icon('flag')+(u?'突击':'随行');hint(u?'全军突击':'骑兵随我',1200);break
  case 'wave':hint(num?'敌军统领现身':u===1?stage===0?'长按挥砍自动追敌 · 左手摇杆控马':stages[stage].mission:'第 '+u+' 队敌军来袭',u===1?3200:1600);break
  case 'rest':hint('整队补给 · 下一队敌军即将抵达',2300);break
  case 'empty':hint('正在补充箭矢',900);break
  case 'end':
   save.coins+=match.earn
   if(match.trial)save.record=Math.max(save.record,match.kills)
   if(u){save.wins[stage]++;save.unlocked=Math.max(save.unlocked,Math.min(3,stage+1));save.stage=Math.min(3,stage+1)}
   persist();mode='closing';after=.87;resetInput();hint('');break
 }
}
function start(){
 close();resetInput();view.start(stage);mode='battle';home.hidden=true;field.hidden=false;id('message').hidden=true
 match=new Battle(stage,save.levels,react)
 id('order').innerHTML=icon('flag')+'随行'
 $('#objective div').textContent=stages[stage].title
 audio.play('charge');last=performance.now()
 updateHUD()
}
function write(el,str){if(el.textContent!==String(str))el.textContent=str}
function updateHUD(){
 const b=match,p=b.player,ally=b.units.filter(u=>u.type==='f'&&u.hp).length
 $('.meter b').style.transform='scaleX('+p.hp/p.max+')'
 write($('.meter span'),p.hp+' / '+p.max)
 write(id('squad'),'骑兵 '+ally+'　击破 '+b.kills+(b.trial?'':'/'+b.total))
 write($('#objective small'),'第 '+b.phase+(b.trial?'':' / '+b.waves.length)+' 队')
 write($('#bowBtn b'),b.arrows)
 const cd=$('#boost strong');cd.style.display=b.dashCD>0?'grid':'none'
 write(cd,Math.ceil(b.dashCD))
}
bind('where',campaign);bind('play',start);bind('prev',()=>select(stage-1));bind('next',()=>select(stage+1))
bind('help',()=>help());bind('camp',camp);bind('audio',toggleAudio);bind('pauseBtn',pause)
bind('expand',async()=>{
 try{
  if(document.fullscreenElement){await document.exitFullscreen();return}
  await document.documentElement.requestFullscreen()
  try{await screen.orientation.lock('landscape')}catch{}
 }catch{toast('当前浏览器请直接旋转手机横屏')}
})
for(let k=0;k<20;k++){
 let el=document.createElement('div')
 el.style.cssText='left:'+(Math.random()*115-45)+'%;animation-duration:'+(10+Math.random()*8)+'s;animation-delay:-'+Math.random()*16+'s;opacity:'+(k%3?.7:.44)+';scale:'+(.36+k%4*.24)+';background:'+['#ad3e17','#de862d','#e9aa39'][k%3]
 id('leaves').append(el)
}
let dragX=null
const orbit=id('turnzone')
orbit.onpointerdown=e=>{orbit.setPointerCapture(e.pointerId);dragX=e.clientX}
orbit.onpointermove=e=>{if(dragX!==null){view.rotate(e.clientX-dragX);dragX=e.clientX}}
orbit.onpointerup=orbit.onpointercancel=orbit.onlostpointercapture=()=>{dragX=null}
let stickTouch=null,activeTouch={},baseX,baseY,limit
const stick=id('stick'),zone=id('stickZone')
function resetInput(){
 input={x:0,y:0};keys={};stickTouch=null;activeTouch={}
 for(let btn of document.querySelectorAll('.down'))btn.classList.remove('down')
 id('knob').style.transform='';stick.style.transform=''
}
function aim(e){
 const dx=e.clientX-baseX,dy=e.clientY-baseY,n=Math.max(limit,Math.hypot(dx,dy))
 input.x=dx/n;input.y=-dy/n;id('knob').style.transform='translate('+input.x*limit+'px,'+(-input.y*limit)+'px)'
}
zone.onpointerdown=e=>{
 if(mode!=='battle'||stickTouch!==null)return
 e.preventDefault();zone.setPointerCapture(e.pointerId);stickTouch=e.pointerId
 let r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2
 limit=r.width*.37
 baseX=cx;baseY=cy
 if(Math.hypot(e.clientX-cx,e.clientY-cy)>r.width*.62){
  baseX=clamp(e.clientX,r.width/2,innerWidth*.39);baseY=clamp(e.clientY,innerHeight*.48,innerHeight-r.width/2)
  stick.style.transform='translate('+(baseX-cx)+'px,'+(baseY-cy)+'px)'
 }
 aim(e)
}
zone.onpointermove=e=>{if(stickTouch===e.pointerId)aim(e)}
zone.onpointerup=zone.onpointercancel=zone.onlostpointercapture=e=>{if(e.pointerId===stickTouch){
 stickTouch=null;input.x=input.y=0;id('knob').style.transform='';stick.style.transform=''
}}
for(const [name,k] of [['cut','cut'],['bowBtn','bow'],['boost','boost'],['order','order']]){
 let el=id(name)
 el.onpointerdown=e=>{
  if(mode!=='battle')return
  e.preventDefault();el.setPointerCapture(e.pointerId);activeTouch[k]=e.pointerId
  input[k]=true
  if(k==='bow'||k==='cut')input[k+'Tap']=true
  el.classList.add('down')
 }
 el.onpointercancel=el.onpointerup=el.onlostpointercapture=e=>{
  if(activeTouch[k]!==e.pointerId)return
  el.classList.remove('down');delete activeTouch[k]
  if(k==='cut'||k==='bow')input[k]=false
 }
}
document.addEventListener('contextmenu',e=>e.preventDefault())
window.addEventListener('pointerdown',e=>{audio.wake();if(mode!=='battle'&&e.target.closest('button'))audio.cue('click')},{capture:true})
window.addEventListener('keydown',e=>{
 audio.wake()
 if(e.repeat||e.target.tagName==='INPUT')return
 if(e.code==='Escape'){if(overlay&&id('exitPanel'))id('exitPanel').click();else if(mode==='battle')pause();return}
 if(mode==='home'&&!overlay&&e.code==='Enter'){e.preventDefault();start();return}
 if(mode!=='battle')return
 keys[e.code]=1
 if(e.code==='Space'){e.preventDefault();input.cut=input.cutTap=true}
 if(e.code==='KeyF')input.bow=input.bowTap=true
 if(e.code==='ShiftLeft')input.boost=true
 if(e.code==='KeyQ')input.order=true
 if(e.code==='KeyP')pause()
})
window.addEventListener('keyup',e=>{keys[e.code]=0;if(e.code==='Space')input.cut=false;if(e.code==='KeyF')input.bow=false})
window.addEventListener('blur',()=>{resetInput();if(mode==='battle')pause()})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(mode==='battle')pause();audio.suspend()}
 else{last=performance.now();audio.wake()}
})
let last=performance.now(),staticDirty=true
window.addEventListener('resize',()=>{view?.resize();resetInput();staticDirty=true})
function frame(t){
 const interval=Math.max(.001,(t-last)*.001)
 if(mode==='home'&&interval<.03){requestAnimationFrame(frame);return}
 last=t
 const dt=Math.min(.084,interval)
 if(mode==='battle'){
  if(stickTouch===null){
   input.x=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
   input.y=Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown))
  }
  let steps=Math.ceil(dt*60)
  for(let i=0;i<steps;i++)match.advance(dt/steps,input)
  updateHUD();audio.tick(dt,Math.abs(match.player.v))
 }else if(mode==='closing'){
  after-=dt
  for(let u of match.units)if(!u.hp)u.dead+=dt
  if(after<=0)finish()
 }else if(mode!=='home'&&!staticDirty){requestAnimationFrame(frame);return}
 staticDirty=false;view.frame(match,dt,interval)
 requestAnimationFrame(frame)
}
try{
 view=createView(save);menu();view.frame(null,0,0)
 id('load').hidden=true;requestAnimationFrame(frame)
}catch(e){
 console.error(e)
 id('loading').innerHTML='无法启动 3D 画面<br>请用支持 WebGL 2 的浏览器打开'
}
