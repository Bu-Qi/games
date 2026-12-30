(()=>{
'use strict';
const $=id=>document.getElementById(id),app=$('app'),canvas=$('scene'),dialog=$('modal'),area=$('detail'),close=$('dismiss');
const values={};
function get(k,d=0){try{return +(localStorage.getItem('falcon-rush.'+k)||values[k]||d)}catch{return values[k]||d}}
function put(k,v){values[k]=v;try{localStorage.setItem('falcon-rush.'+k,v)}catch{}}
let playing=null,mode='menu',muted=!!get('mute'),toastTimer,stickID=null,prevFocus=null;
const held=new Set(),touches=new Map(),inputs={jump:false,grenade:false,fire:false,left:false,right:false,down:false,up:false};
const pad=$('ring'),stick=$('stick');
let horizontal=0,vertical=0;
function sample(){
 let touch=k=>Array.from(touches.values()).includes(k);
 inputs.fire=held.has('KeyJ')||held.has('KeyZ')||touch('fire');
 inputs.left=held.has('KeyA')||held.has('ArrowLeft')||horizontal<-.22;
 inputs.right=held.has('KeyD')||held.has('ArrowRight')||horizontal>.22;
 inputs.up=held.has('KeyW')||held.has('ArrowUp')||vertical<-.56;
 inputs.down=held.has('KeyS')||held.has('ArrowDown')||vertical>.55;
 for(let b of document.querySelectorAll('[data-key]'))b.classList.toggle('held',touch(b.dataset.key));
}
function clearStick(){stickID=null;stick.style.transform='';horizontal=0;vertical=0}
function reset(){held.clear();touches.clear();clearStick();inputs.jump=inputs.grenade=inputs.burst=false;sample()}
function modeSet(m){
 reset();mode=m;app.dataset.mode=m;
 $('home').hidden=m!=='menu';$('game').hidden=m==='menu';$('pauseGame').hidden=m!=='play';
 dialog.hidden=true;$('utility').hidden=m==='pause'||m==='result';area.replaceChildren();
 if(m==='menu')$('bestscore').innerHTML=lettering(String(get('score')).padStart(7,'0'));
 SFX.music(m==='play');
}
function modal(title,content,dismiss=true){
 prevFocus=document.activeElement;$('heading').textContent=title;area.innerHTML=content;
 close.hidden=!dismiss;dialog.hidden=false;dialog.querySelector('.frame').scrollTop=0;
 if(dismiss)close.focus({preventScroll:true});else area.querySelector('button')?.focus({preventScroll:true});
}
function dismiss(){
 if(close.hidden)return;
 if(mode==='pause')resume();
 else {dialog.hidden=true;prevFocus?.focus({preventScroll:true})}
}
function animateHome(){
 for(let i=0;i<20;i++){const elem=document.createElement('i');elem.style.cssText='left:'+(40+Math.random()*57)+'%;animation-duration:'+(2.7+Math.random()*5)+'s;animation-delay:'+(-Math.random()*6)+'s';$('embers').append(elem)}
}
function notice(msg){
 $('toast').hidden=false;$('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,1900)
}
function best(){if(playing&&playing.score>get('score'))put('score',playing.score)}
function unlock(){SFX.unlock()}
function tap(){unlock();SFX.play('tap')}
function home(){best();playing=null;SFX.boss(false);modeSet('menu')}
function resize(){reset();if(!playing)return;const b=canvas.getBoundingClientRect();if(!b.width||!b.height)return;const height=matchMedia('(max-aspect-ratio:6/5)').matches?270:296;playing.resize(Math.max(390,Math.min(700,Math.round(b.width/b.height*height))),height);playing.draw()}
function start(stage=1,score=0){
 unlock();SFX.boss(false);SFX.play('start');modeSet('play');playing=new Campaign(canvas,stage,score,finish);
 $('stageLabel').textContent='0'+stage+' '+Campaign.names[stage];$('weapon').textContent='步枪';resize();
 document.activeElement?.blur();
}
function levels(){
 let n=get('level',1);
 modal('关卡选择',[1,2,3].map(i=>'<button class="entry" data-stage="'+i+'" '+(i>n?'disabled':'')+'><b>0'+i+'</b>'+Campaign.names[i]+(i>n?'<svg><use href="#lock"/></svg>':'<small>'+(i<=get('won')?'已通关':'出击')+'</small>')+'</button>').join('')+(n<3?'<div style="font-size:.88em;color:#acc8db">击败关底首领，解锁下一关。</div>':''));
 for(const e of area.querySelectorAll('button'))e.onclick=()=>start(+e.dataset.stage);
}
function help(){
 modal('操作指南','<div class="help"><b>移动</b><span>拖动左侧摇杆。向下蹲伏，向上优先瞄准空中目标。</span><b>射击</b><span>长按连续开火，自动瞄准前方。按住射击上滑可跳射。</span><b>跳跃</b><span>跃上平台，步战时空中再按一次可二段跳。</span><b>手雷</b><span>向前抛投，爆炸可同时击中多个目标。</span><b>补给</b><span>H 重机枪，S 霰弹枪，R 火箭筒，G 手雷。靠近青色战车即可驾驶。</span><b>键盘</b><span>方向键移动，J 射击，K 跳跃，L 投弹，Esc 暂停。</span></div>')
}
function resume(){unlock();modeSet('play');resize()}
function pause(){
 if(mode!=='play')return;best();modeSet('pause');
 modal('行动暂停','<div class="stats"><span>0'+playing.stage+'　'+Campaign.names[playing.stage]+'</span><b>'+playing.score+'</b></div><button class="plank gold" id="resume">继续游戏</button><div class="pair"><button id="retry" class="plank">重玩本关</button><button id="return" class="plank">返回主界面</button></div>');
 $('resume').onclick=resume;$('retry').onclick=()=>start(playing.stage,playing.initial);$('return').onclick=home;
}
function finish(win){
 const {stage,score,kills,initial}=playing;const end=stage===3;const record=score>get('score');best();
 modeSet('result');SFX.boss(false);SFX.play(win?'win':'lose');
 if(win){put('level',Math.min(3,Math.max(get('level',1),stage+1)));put('won',Math.max(get('won'),stage))}
 modal(!win?'突击受挫':end?'全线告捷！':'关卡完成！','<div class="stats"><span>'+Campaign.names[stage]+'　击破 '+kills+'<br>'+(record?'新纪录':'累计得分')+'</span><b>'+score+'</b></div><button class="plank gold" id="next">'+(!win?'重玩本关':end?'再次挑战':'进入下一关')+'</button><button class="plank" id="return">返回主界面</button>',false);
 $('next').onclick=()=>win?(end?start():start(stage+1,score)):start(stage,initial);$('return').onclick=home;
}
function updateSound(){
 SFX.mute(muted);$('sound').querySelector('use').setAttribute('href',muted?'#silent':'#speaker');$('sound').setAttribute('aria-label',muted?'开启声音':'静音')
}
function updateFull(){
 const full=document.fullscreenElement||document.webkitFullscreenElement;
 $('max').querySelector('use').setAttribute('href',full?'#shrink':'#full');$('max').setAttribute('aria-label',full?'退出全屏':'全屏');resize();
}
$('max').onclick=async()=>{
 tap();const root=document.documentElement;
 try{
 if(document.fullscreenElement||document.webkitFullscreenElement){
  screen.orientation?.unlock?.();await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 }else{
  await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
  try{await screen.orientation.lock('landscape')}catch{}
 }
 }catch{notice('当前浏览器不支持全屏，可直接横屏玩')}
};
$('sound').onclick=()=>{unlock();muted=!muted;put('mute',Number(muted));updateSound();if(!muted)SFX.play('tap')};
$('start').onclick=()=>start();$('pauseGame').onclick=pause;$('levels').onclick=()=>{tap();levels()};$('guide').onclick=()=>{tap();help()};close.onclick=dismiss;
dialog.onclick=e=>{if(e.target===dialog)dismiss()};
function stickMove(e){
 if(stickID!==e.pointerId)return;let box=pad.getBoundingClientRect(),scale=box.width*.37;
 let x=(e.clientX-box.left-box.width/2)/scale,y=(e.clientY-box.top-box.height/2)/scale;
 const m=Math.max(1,Math.hypot(x,y));horizontal=x/m;vertical=y/m;
 stick.style.transform='translate('+horizontal*scale*.78+'px,'+vertical*scale*.78+'px)';sample();
}
$('joystick').onpointerdown=e=>{if(mode!=='play'||stickID!==null)return;e.preventDefault();stickID=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);stickMove(e)};
$('joystick').onpointermove=stickMove;
for(const b of document.querySelectorAll('[data-key]')){
 let y0;
 b.onpointerdown=e=>{if(mode!=='play')return;e.preventDefault();b.setPointerCapture(e.pointerId);y0=e.clientY;let key=b.dataset.key;touches.set(e.pointerId,key);if(key!=='fire')inputs[key]=true;else inputs.burst=true;sample()};
 b.onpointermove=e=>{if(touches.get(e.pointerId)==='fire'&&e.clientY<y0-b.offsetHeight*.54){inputs.jump=true;y0=e.clientY}}
}
function release(e){
 if(e.pointerId===stickID)clearStick();
 touches.delete(e.pointerId);sample()
}
for(const key of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(key,release);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.code==='Escape'||e.code==='KeyP'){
  if(e.repeat)return;
  if(!dialog.hidden)dismiss();else if(mode==='play')pause();return
 }
 if(mode!=='play'){
  if(!e.repeat&&dialog.hidden&&mode==='menu'&&['Enter','Space'].includes(e.code)&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();start()}
  return
 }
 if(!['KeyA','KeyS','KeyD','KeyW','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyJ','KeyK','KeyL','KeyZ','KeyX','KeyC','Space'].includes(e.code))return;
 e.preventDefault();if(e.repeat)return;held.add(e.code);
 if(['KeyK','KeyX','Space'].includes(e.code))inputs.jump=true;
 if(['KeyL','KeyC'].includes(e.code))inputs.grenade=true;
 if(['KeyJ','KeyZ'].includes(e.code))inputs.burst=true;
 sample();
});
document.addEventListener('keyup',e=>{held.delete(e.code);sample()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('blur',()=>{reset();pause()});
window.addEventListener('resize',resize);document.addEventListener('fullscreenchange',updateFull);document.addEventListener('webkitfullscreenchange',updateFull);
$('badge').innerHTML=lettering('FALCON RUSH',7);animateHome();updateSound();home();
let last=0,acc=0;
function frame(ms){
 const delta=Math.max(0,Math.min(.1,(ms-last)/1000));last=ms;
 if(mode==='play'){
  acc+=delta;
  while(acc>=1/60&&mode==='play'){playing.step(inputs);inputs.jump=inputs.grenade=inputs.burst=false;acc-=1/60}
  playing.draw();
  if($('weapon').textContent!==playing.arm)$('weapon').textContent=playing.arm;
 }else acc=0;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
