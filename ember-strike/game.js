(()=>{
'use strict';
const $=id=>document.getElementById(id),{Battle,stages,names,guns}=Ember;
const media=matchMedia('(prefers-reduced-motion: reduce)');
const app=$('app'),panel=$('overlay'),field=$('playfield'),music=$('music');
const pressed=new Set(), fingers=new Map(),dt=1/120;
let state='home',g=null,elapsed=0,prev=performance.now(),waitMove=true,modal='',jump=false,bomb=false,joyX=0,joyY=0,firing=false,grace=0,deadTimer=0,slideTimer=0,bannerTime=0,toastTime=0;
const storage={
 get(k,fallback){try{return JSON.parse(localStorage.getItem('ember2.'+k))??fallback}catch{return fallback}},
 put(k,v){try{localStorage.setItem('ember2.'+k,JSON.stringify(v))}catch{}}
};
let enabled=storage.get('sound',true),auto=storage.get('auto',false),best=storage.get('best',0),unlocked=storage.get('unlocked',1);
let touch=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches||innerWidth<935;
function touchUI(v){touch=v;app.classList.toggle('touch',v)}
touchUI(touch);
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touchUI(true);if(enabled)fx.unlock()},{passive:true});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());
const pointKeys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyS','KeyA','KeyD','KeyJ','KeyK','KeyL','KeyZ','KeyX','KeyC','Space'];
function reset(){
 pressed.clear();fingers.clear();jump=bomb=firing=false;grace=0;joyX=joyY=0;
 $('thumb').style.transform='';for(let s of ['jump','fire','bomb'])$(s).classList.remove('pressed')
}
function useIcon(id,name,txt){
 $(id).querySelector('use').setAttribute('href','#'+name);$(id).setAttribute('aria-label',txt);$(id).title=txt
}
function playMusic(){
 if(state==='play'&&enabled&&!document.hidden){
  fx.unlock();music.volume=.32;music.play().catch(()=>{})
 }else music.pause()
}
function sound(){
 fx.toggle(enabled);useIcon('audio',enabled?'soundon':'soundoff',enabled?'关闭声音':'开启声音');
 if(enabled)fx.unlock();playMusic()
}
$('audio').onclick=()=>{enabled=!enabled;storage.put('sound',enabled);sound();fx.cue('click')};
fx.toggle(enabled);useIcon('audio',enabled?'soundon':'soundoff',enabled?'关闭声音':'开启声音');
function fullscreenChange(){
 const active=document.fullscreenElement||document.webkitFullscreenElement;
 useIcon('fullscreen',active?'shrink':'expand',active?'退出全屏':'全屏');
 if(!active){try{screen.orientation.unlock()}catch{}}
 resize()
}
$('fullscreen').onclick=async()=>{
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement){await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
  else{
   const el=document.documentElement;
   await(el.requestFullscreen||el.webkitRequestFullscreen).call(el);
   if(touch)try{await screen.orientation.lock('landscape')}catch{}
  }
 }catch{if(state==='play')notice('请在浏览器中横屏游玩');else show('full')}
};
if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled)$('fullscreen').hidden=true;
document.addEventListener('fullscreenchange',fullscreenChange);
document.addEventListener('webkitfullscreenchange',fullscreenChange);
function width(){
 const r=$('frame').getBoundingClientRect();
 return Math.min(700,Math.max(365,Math.round((r.width/(r.height||1))*270)))
}
function resize(){
 if(innerWidth<900||navigator.maxTouchPoints)touchUI(true);
 if(g&&!field.hidden){const atStart=waitMove&&!g.boss&&!g.check&&g.p.x===g.start;g.resize(width());if(atStart)g.p.x=g.p.safe=g.start;renderBattle(g,media.matches)}
}
window.addEventListener('resize',resize);
function hidePanel(){modal='';panel.hidden=true;reset();if(document.activeElement instanceof HTMLElement)document.activeElement.blur()}
function show(which){
 reset();modal=which;panel.hidden=false;
 $('actions').replaceChildren();
 let heading='',kicker='',info='';
 const option=(name,fn,kind='primary')=>{
  const btn=document.createElement('button');btn.className=kind==='opt'?'opt':'plate '+kind;
  const text=document.createElement('span');text.textContent=name;btn.append(text);
  btn.onclick=()=>{fx.cue('click');fn()};$('actions').append(btn)
 };
 const addRow=(name,txt)=>'<div class="tip"><strong>'+name+'</strong><div>'+txt+'</div></div>';
 const setting=()=>option('自动开火　'+(auto?'开':'关'),()=>{auto=!auto;storage.put('auto',auto);show(which)},'opt');
 $('close').hidden=!['help','pause','full','select'].includes(which);
 if(which==='help'){
  heading='操作说明';kicker='HOW TO PLAY';
  info=addRow('移动','摇杆控制方向，上推抬枪，下拉蹲伏。')+
  addRow('射击','按住红键连射，自动瞄准前方敌人。')+
  addRow('跳跃','点蓝键起跳，空中再点可二段跳。')+
  addRow('炸弹','清除敌弹，炸伤屏内所有敌人。')+
  addRow('补给','<b>S</b> 散射　<b>L</b> 脉冲　<b>R</b> 速射　<b>+</b> 回血')+
  (!touch?addRow('键盘','WASD 移动瞄准，J 射击，K 跳跃，L 炸弹，Esc 暂停。'):'');
  setting();option('知道了',hidePanel)
 }else if(which==='pause'){
  heading='游戏暂停';kicker='PAUSED';info='<p>第 '+g.level+' 关　'+stages[g.level]+'　·　'+pad(g.score)+'</p>';
  setting();option('返回标题',home,'secondary');option('继续游戏',resume)
 }else if(which==='dead'){
  heading='行动失败';kicker='MISSION FAILED';
  info='<p>'+stages[g.level]+'　·　击破 '+g.kills+' 台</p><p>得分 <b>'+pad(g.score)+'</b></p>';
  option('返回标题',home,'secondary');option(g.boss?'重战首领':'继续挑战',revive)
 }else if(which==='clear'){
  const win=g.level===3;heading=win?'全线告捷':'关卡突破';kicker=win?'MISSION COMPLETE':'STAGE CLEAR';
  info='<p>已击破「'+names[g.level]+'」</p><p>总分 <b>'+pad(g.score)+'</b>　最高 <b>'+pad(best)+'</b></p>'+
  (win?'<p>三座据点全部夺回，任务完成！</p>':'<p>下一关　'+stages[g.level+1]+'</p>');
  option('返回标题',home,'secondary');option(win?'再玩一次':'下一关',()=>win?start(1):start(g.level+1,g.score))
 }else if(which==='select'){
  heading='选择关卡';kicker='STAGE SELECT';
  info='<p>最高得分　<b>'+pad(best)+'</b></p>';
  for(let i=1;i<=unlocked;i++)option('0'+i+' '+stages[i],()=>start(i),i===1?'primary':'secondary')
 }else{
  heading='横屏游玩';kicker='FULL SCREEN';info='当前浏览器未允许全屏，请旋转手机或使用系统浏览器打开。';option('知道了',hidePanel)
 }
 $('eyebrow').textContent=kicker;$('panelTitle').textContent=heading;$('content').innerHTML=info;
 panel.querySelector('.panel').scrollTop=0
}
function close(){if(modal==='pause')resume();else if(['select','help','full'].includes(modal))hidePanel()}
$('close').onclick=close;
$('help').onclick=()=>{fx.cue('click');show('help')};
$('start').onclick=()=>unlocked>1?show('select'):start(1);
$('pauseBtn').onclick=pause;
function home(){
 state='home';hidePanel();field.hidden=true;$('front').hidden=false;$('pauseBtn').hidden=true;
 g=null;playMusic();music.currentTime=0;app.classList.add('home')
}
function pause(){
 if(state!=='play'||g.status!=='active'||g.defeated)return;
 state='pause';show('pause');playMusic()
}
function resume(){
 if(state!=='pause')return;
 hidePanel();state='play';playMusic();prev=performance.now()
}
function begin(){
 hidePanel();state='play';waitMove=true;deadTimer=0;elapsed=0;bannerTime=0;toastTime=0;
 $('toast').hidden=true;$('banner').hidden=true;
 $('desktopTips').style.opacity=1;slideTimer=4.5;
 prev=performance.now();playMusic();fx.cue('start');updateHud();renderBattle(g,media.matches)
}
function start(i,points=0){
 field.hidden=false;$('front').hidden=true;app.classList.remove('home');$('pauseBtn').hidden=false;
 g=new Battle(i,width(),points,feedback);begin();banner('STAGE 0'+i,stages[i],1.48)
}
function revive(){
 const p=g.p;
 g.status='active';g.hostile=[];g.shots=[];g.warnings=[];g.damage=g.flash=g.shake=g.ring=0;
 g.particles=[];g.labels=[];g.booms=[];
 const x=g.boss?g.end+g.W*.235:Math.max(g.start,g.checkpoints[g.check]||g.start);
 Object.assign(p,{x,y:207,vx:0,vy:0,safe:x,fallDir:0,ground:true,pose:'idle',aim:0,face:1,hp:6,inv:2,bombs:2,weapon:'M',power:0,jumps:0,kick:0,cool:0});
 g.cam=g.boss?g.end:Math.max(0,x-g.W*.3);
 if(g.boss){
  g.bossTime=0;g.boss=g.spawn('boss'+g.level,g.end+g.W-83,g.level===2?133:207,null,0);g.foes=[g.boss];
 }else for(let e of g.foes){if(e.hp>0){e.x=e.homeX;e.y=e.homeY;e.cool=1.25;e.wind=e.fire=0}}
 begin();banner('STAGE 0'+g.level,g.boss?names[g.level]:'重新出击',1.1)
}
function banner(s,t,time,danger=false){
 let el=$('banner');el.hidden=false;el.querySelector('small').textContent=s;el.querySelector('strong').textContent=t;
 el.classList.toggle('danger',danger);bannerTime=time
}
function notice(txt){$('toast').textContent=txt;$('toast').hidden=false;toastTime=1.34}
function feedback(name,param){
 fx.cue(name,param);
 if(name==='rescue')notice('跳过缺口，空中可再跳一次');
 if(name==='get'){notice(param);if(bannerTime>0){bannerTime=0;$('banner').hidden=true}}
 if(name==='boss'){$('toast').hidden=true;banner('WARNING',param,1.15,true)}
 if(name==='dead'){
  deadTimer=.69;reset();best=Math.max(best,g.score);storage.put('best',best)
 }else if(name==='clear'){
  state='clear';best=Math.max(best,g.score);storage.put('best',best);unlocked=Math.max(unlocked,Math.min(3,g.level+1));storage.put('unlocked',unlocked);playMusic();show('clear')
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();playMusic()});
window.addEventListener('blur',()=>{reset();pause()});
window.addEventListener('keydown',e=>{
 const k=e.code;if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k==='Escape'||k==='KeyP'){e.preventDefault();if(e.repeat)return;if(modal)close();else pause();return}
 if(!modal&&state==='home'&&k==='Enter'&&document.activeElement===document.body){e.preventDefault();$('start').click();return}
 if(state!=='play'||!pointKeys.includes(k))return;
 e.preventDefault();if(e.repeat)return;
 pressed.add(k);
 if(['KeyK','KeyX','Space'].includes(k))jump=true;
 if(['KeyL','KeyC'].includes(k))bomb=true;
 if(['KeyJ','KeyZ'].includes(k))grace=.14
});
window.addEventListener('keyup',e=>pressed.delete(e.code));
function motion(e){
 const pad=$('stick').getBoundingClientRect();
 const x=e.clientX-pad.left-pad.width/2,y=e.clientY-pad.top-pad.height/2,r=pad.width*.32,d=Math.hypot(x,y);
 const ratio=Math.min(1,r/(d||1));
 $('thumb').style.transform='translate('+x*ratio+'px,'+y*ratio+'px)';
 joyX=abs(x)>Math.max(.33*r,.5*abs(y))?Math.sign(x):0;
 joyY=abs(y)>Math.max(.48*r,.73*abs(x))?Math.sign(y):0
}
const abs=Math.abs;
for(let id of ['stickzone','jump','bomb','fire']){
 const el=$(id);
 el.addEventListener('pointerdown',e=>{
  if(state!=='play')return;
  e.preventDefault();el.setPointerCapture(e.pointerId);fingers.set(e.pointerId,id);
  el.classList.add('pressed');
  if(id==='stickzone')motion(e);
  if(id==='jump')jump=true;
  if(id==='bomb')bomb=true;
  if(id==='fire'){firing=true;grace=.22}
 });
 el.addEventListener('pointermove',e=>{
  if(fingers.get(e.pointerId)==='stickzone')motion(e)
 });
}
function release(e){
 const id=fingers.get(e.pointerId);if(!id)return;
 fingers.delete(e.pointerId);if([...fingers.values()].includes(id))return;
 $(id).classList.remove('pressed');
 if(id==='stickzone'){joyX=joyY=0;$('thumb').style.transform=''}
 if(id==='fire'){firing=false;grace=.16}
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,release);
function readInput(){
 let held=(a,b)=>pressed.has(a)||pressed.has(b);
 const x=joyX||(Number(held('KeyD','ArrowRight'))-Number(held('KeyA','ArrowLeft')));
 const y=joyY||(Number(held('KeyS','ArrowDown'))-Number(held('KeyW','ArrowUp')));
 return {x,y,jump,bomb,fire:held('KeyJ','KeyZ')||firing||grace>0||(!waitMove&&auto)}
}
const pad=v=>String(v).padStart(6,'0');
function write(id,text){let e=$(id);if(e.textContent!==text)e.textContent=text}
function updateHud(){
 const p=g.p;
 write('area',stages[g.level]);$('progress').style.width=Math.min(100,100*p.x/(g.end+g.W*.235))+'%';
 if($('health').dataset.hp!==String(p.hp)){
  $('health').dataset.hp=p.hp;
  $('health').innerHTML=Array.from({length:6},(_,i)=>'<i class="'+(i<p.hp?'on':'')+'"></i>').join('');
 }
 write('ammo','×'+p.bombs);write('count',String(p.bombs));
 $('bomb').classList.toggle('empty',!p.bombs);$('damage').style.opacity=media.matches?0:g.damage*2.25;
 write('gun',guns[p.weapon]+(p.weapon==='M'?'':' '+Math.ceil(p.power)+'s'));
 write('score',pad(g.score));write('mission','STAGE 0'+g.level);
 $('boss').hidden=!g.boss||g.boss.hp<=0;
 if(g.boss){write('bossName',names[g.level]);$('bossFill').style.width=Math.max(0,100*g.boss.hp/g.boss.max)+'%'}
}
function frame(now){
 let ms=Math.max(0,Math.min(.066,(now-prev)/1000));prev=now;
 if(state==='play'){
  let controls=readInput();
  if(controls.x||controls.y||controls.fire||controls.jump||controls.bomb)waitMove=false;
  if(!waitMove){
   elapsed+=ms;
   while(elapsed>=dt&&state==='play'){
    g.step(dt,controls);elapsed-=dt;jump=bomb=controls.jump=controls.bomb=false;grace-=dt
   }
   if((slideTimer-=ms)<0)$('desktopTips').style.opacity=.32;
  }else{g.p.anim+=ms;g.time+=ms}
  if(deadTimer>0&&(deadTimer-=ms)<=0){state='dead';playMusic();show('dead')}
  if(bannerTime>0&&(bannerTime-=ms)<=0)$('banner').hidden=true;
  if(toastTime>0&&(toastTime-=ms)<=0)$('toast').hidden=true;
  updateHud();renderBattle(g,media.matches)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
})();
