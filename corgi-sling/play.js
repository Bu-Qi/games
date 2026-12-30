(() => {
'use strict';
const $=s=>document.querySelector(s);
const field=$('#field'), veil=$('#veil'), card=$('#card'), hint=$('#hint');
const TOTAL=12, STORAGE='corgi-sling.save.1';
const levels=['晴空海岸','双塔海湾','引爆木箱','逐浪阶梯','玻璃回廊','跨海长桥','水晶尖塔','双子要塞','悬空看台','狭巷奇袭','重重木盾','云端城堡'];
const data=(()=>{try{return JSON.parse(localStorage.getItem(STORAGE))||{}}catch{return {}}})();
const best=Array.from({length:TOTAL},(_,i)=>({stars:Math.min(3,Number(data.best?.[i]?.stars)||0),score:Number(data.best?.[i]?.score)||0}));
const opened=()=>{const index=best.findIndex(b=>!b.stars);return index<0?TOTAL-1:index};
let enabled=data.enabled!==false;
let current=Math.max(0,Math.min(opened(),parseInt(data.current)||0));
let screen, drag, mode='', from='', clock=0, bank=0, last=0, lastHit=0, previousFocus=null;
const game={sim:null,guide:null,aim:null,stock:0,score:0,finish:0};
const save=()=>{try{localStorage.setItem(STORAGE,JSON.stringify({best,enabled,current}))}catch{}};
const isTall=()=>field.clientWidth/field.clientHeight<=1.1;
let audio;
function ensureAudio(){
  if(!enabled)return;
  try{audio ||= new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
}
// Short synthetic sound effects. No music, sample files or remote requests.
function sound(label){
  if(!enabled||!audio||audio.state!=='running')return;
  const start=audio.currentTime;
  const sweep=(f,to,len,type,volume,delay=0)=>{
    const o=audio.createOscillator(),gv=audio.createGain(),at=start+delay;
    o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(to,at+len);
    gv.gain.setValueAtTime(.0001,at);gv.gain.exponentialRampToValueAtTime(volume,at+.006);
    gv.gain.exponentialRampToValueAtTime(.0001,at+len);
    o.connect(gv);gv.connect(audio.destination);o.start(at);o.stop(at+len+.015);
  };
  switch(label){
    case 'pop':sweep(430,1050,.095,'sine',.105);break;
    case 'draw':sweep(130,330,.16,'triangle',.05);break;
    case 'shoot':sweep(350,94,.18,'triangle',.26);sweep(940,185,.44,'sine',.09,.045);break;
    case 'enemy':sweep(850,187,.25,'sine',.105);sweep(1150,1800,.12,'sine',.04,.06);break;
    case 'hit':if(clock-lastHit>.045){lastHit=clock;sweep(188,55,.12,'triangle',.2)}break;
    case 'glass':sweep(2350,830,.18,'sine',.038);sweep(1770,850,.14,'sine',.045,.03);break;
    case 'boom':sweep(165,26,.39,'triangle',.37);sweep(120,42,.2,'sawtooth',.075);break;
    case 'win':sweep(540,1500,.44,'sine',.09);sweep(700,1900,.43,'triangle',.11,.11);break;
    case 'loss':sweep(270,95,.48,'triangle',.15);
  }
}
function event(e){
  const score=e.type==='break'?(e.kind==='enemy'?1000:e.kind==='tnt'?300:100):0;
  game.score+=score;
  Painter.addFx(e,score);
  if(e.type==='burst')sound('boom');
  else if(e.type==='break'&&e.kind==='enemy')sound('enemy');
  else if(e.kind==='glass'&&score)sound('glass');
  else sound('hit');
}
function syncAudio(){
  $('#audio use').setAttribute('href',enabled?'#audio-icon':'#mute-icon');
  $('#audio').setAttribute('aria-label',enabled?'关闭音效':'开启音效');
}
function setText(el,text){if(el.textContent!==text)el.textContent=text}
function hud(){
  const {sim,aim,stock,score}=game;
  setText($('#points'),score.toLocaleString('en-US'));
  setText($('#targets'),'× '+sim.remaining);
  const firing=sim.canBurst&&sim.remaining>0;
  hint.hidden=(!sim.ready&&!firing)||!sim.remaining||(!stock&&!firing);
  hint.classList.toggle('fire',!!firing);
  $('.heads').classList.toggle('aiming',!!aim||!!firing);
  let label=firing?'轻点屏幕，触发爆破':aim?'力度 '+Math.round(Math.hypot(aim.dx,aim.dy)*100)+'% · 松手发射':'向左下拖动，松手发射';
  if(!aim&&!firing&&sim.ready&&stock<sim.ammo)label='还剩 '+stock+' 发 · 拖动瞄准';
  setText($('#hint span'),label);
}
function guide(){
  const s=game.sim, portrait=s.width===834;
  const a=(portrait?45:39)*Math.PI/180,p=portrait?.79:.76;
  game.guide=(current===0&&game.stock===s.ammo)?s.predict(Math.cos(a)*p,-Math.sin(a)*p):null;
}
function start(i){
  current=i;drag=game.aim=null;
  game.day=i<4;
  $('#game').dataset.sky=i<4?'day':i<8?'evening':'night';
  game.sim=new SlingSim(i,isTall(),event);
  game.stock=game.sim.ammo;game.score=game.finish=bank=0;
  Painter.reset();guide();
  screen=Painter.resize(game.sim);
  $('#stage').textContent='第 '+(current+1)+' 关';
  hud();close();save();
}
function resize(){
  drag=game.aim=null;
  const old=game.sim,p=isTall();
  if(old.ready&&(old.width===834)!==p){
    // Carry the damaged tower across rotations, preserving score and ammunition.
    const fresh=new SlingSim(current,p,event);
    if(old.ammo!==game.stock){
      for(const body of [...fresh.bodies])fresh.remove(body);
      for(const b of old.bodies){
        const near=b.position.x<(p?510:304);
        const offX=near?80:372,offY=near?0:130;
        const clone=fresh.add(b.kind,b.position.x+(p?-offX:offX),b.position.y+(p?-offY:offY),b.w,b.h);
        Matter.Body.setAngle(clone,b.angle);
        clone.hp=b.hp;
      }
    }
    game.sim=fresh;guide();Painter.reset();
  }
  screen=Painter.resize(game.sim);
  Painter.render(game,clock,0);hud();
}
function stars(n){
  let s='<div class="stars" aria-label="'+n+' 颗星">';
  for(let i=0;i<3;i++)s+='<svg aria-hidden="true" class="'+(i>=n?'off':'')+'"><use href="#star-icon"/></svg>';
  return s+'</div>';
}
const action=(cmd,text,sub=false)=>'<button class="action'+(sub?' sub':'')+'" data-act="'+cmd+'">'+text+'</button>';
const back='<button class="orb back" data-act="back" aria-label="返回"><svg><use href="#close-icon"/></svg></button>';
function panel(id,head,inside){
  drag=game.aim=null;
  if(!mode)previousFocus=document.activeElement;
  mode=id;veil.hidden=false;
  $('.heads').inert=true;
  card.innerHTML='<h1 id="panel-title">'+head+'</h1>'+inside;
  card.scrollTop=0;
  (card.querySelector('.here,.action:not(.sub)')||card.querySelector('button'))?.focus({preventScroll:true});
}
function close(){
  mode=from='';veil.hidden=true;$('.heads').inert=false;
  if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
  previousFocus=null;last=performance.now();
}
function pause(){
  panel('pause','暂停一下',back+'<img class="illustration" src="dog.webp" alt=""><div class="record">第 '+(current+1)+' 关 · '+levels[current]+'</div><p>向左下拖动，松手发射柯基。<br>飞行时轻点屏幕，爆破周围的目标。<br>清除所有紫色小怪就能过关！</p><div class="row">'+action('levels','选关',true)+action('resume','继续游戏')+'</div>');
}
function choose(){
  from=mode;
  let markup=back+'<div class="record">已收集 '+best.reduce((s,b)=>s+b.stars,0)+' / 36 颗星</div><div class="levels">';
  for(let i=0;i<TOTAL;i++){
    const open=i<=opened();
    markup+='<button class="'+(i===current?'here':'')+'" data-act="level" data-id="'+i+'" title="'+levels[i]+'" '+(open?'':'disabled')+' aria-label="第 '+(i+1)+' 关 '+(open?levels[i]:'未解锁')+'">'+(i+1)+stars(best[i].stars)+'</button>';
  }
  panel('levels','选择关卡',markup+'</div>');
}
function results(won){
  const lastLevel=current===TOTAL-1,points=game.score,extra=game.stock*500;
  if(won){
    const n=Math.min(3,1+game.stock);
    best[current].stars=Math.max(n,best[current].stars);
    best[current].score=Math.max(points+extra,best[current].score);save();
    panel('win',lastLevel?'群岛大通关！':'闯关成功！',stars(n)+'<p>得分 <strong>'+(points+extra).toLocaleString('en-US')+'</strong><br>本关 '+points+' 分 · 剩余弹数奖励 '+extra+' 分</p><div class="record">最高分 '+best[current].score.toLocaleString('en-US')+'</div><div class="row">'+action('retry','再玩一次',true)+action(lastLevel?'levels':'next',lastLevel?'选择关卡':'下一关')+'</div>');
  }else{
    panel('loss','再试一次！','<img class="illustration" src="imp.webp" alt=""><div class="record">还剩 '+game.sim.remaining+' 只小怪</div><p>瞄准支撑柱，在柯基靠近塔楼时<br>轻点屏幕触发爆破。</p><div class="row">'+action('levels','选关',true)+action('retry','重新挑战')+'</div>');
  }
}
function goBack(){
  if(mode==='levels'&&from==='pause')pause();
  else if(mode==='levels'&&(from==='win'||from==='loss'))results(from==='win');
  else if(mode==='pause'||mode==='levels')close();
}
function click(){ensureAudio();sound('pop')}
$('#pause').onclick=()=>{click();pause()};
$('#retry').onclick=()=>{click();start(current)};
$('#menu').onclick=()=>{click();choose()};
$('#audio').onclick=()=>{enabled=!enabled;click();syncAudio();save()};
card.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  click();
  switch(b.dataset.act){
    case 'level':start(Number(b.dataset.id));break;
    case 'levels':choose();break;
    case 'back':goBack();break;
    case 'resume':close();break;
    case 'next':start(current+1);break;
    case 'retry':start(current);break;
  }
};
veil.onclick=e=>{if(e.target===veil)goBack()};
function launch(){
  if(!game.aim)return;
  const {dx,dy}=game.aim;
  game.aim=null;
  if(game.sim.shoot(dx,dy)){
    sound('shoot');game.stock--;game.guide=null;last=performance.now();bank=0;hud();
  }
}
function updateAim(e){
  if(!drag||drag.id!==e.pointerId)return;
  let x=drag.x-e.clientX,y=drag.y-e.clientY;
  if(x<=1||Math.hypot(x,y)<7){game.aim=null;return}
  const max=Math.max(42,screen.scale*(screen.portrait?112:134)),len=Math.max(max,Math.hypot(x,y));
  x/=len;y/=len;
  if(Math.hypot(x,y)<.11){game.aim=null;return}
  game.aim={dx:x,dy:y,path:game.sim.predict(x,y)};
}
field.onpointerdown=e=>{
  if(mode||drag||!e.isPrimary||e.button!==0||game.finish)return;
  ensureAudio();
  if(!game.sim.ready){
    if(game.sim.canBurst&&game.sim.remaining)game.sim.burst();
    return;
  }
  if(!game.stock||!game.sim.remaining)return;
  e.preventDefault();field.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};sound('draw');
};
field.onpointermove=updateAim;
field.onpointerup=e=>{if(e.pointerId!==drag?.id)return;updateAim(e);drag=null;launch()};
function cancel(){drag=game.aim=null}
field.onlostpointercapture=field.onpointercancel=cancel;
field.oncontextmenu=e=>e.preventDefault();
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){mode?goBack():pause();return}
  if(mode||e.target.tagName==='BUTTON')return;
  if(e.code==='Space'&&!e.repeat&&game.sim.canBurst){ensureAudio();game.sim.burst();e.preventDefault()}
  if(e.code==='KeyR')start(current);
});
window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){cancel();if(!game.sim.ready&&!mode)pause()}
  last=0;
});
window.addEventListener('resize',resize);
function tick(now){
  if(!mode&&game.sim.ready&&!drag&&!game.finish&&last&&now-last<1000/36){requestAnimationFrame(tick);return}
  const dt=Math.max(0,Math.min(.064,(now-(last||now))/1000));last=now;
  if(!mode&&!document.hidden){
    clock+=dt;bank+=dt;
    while(bank>=1/120){
      if(!game.sim.ready)game.sim.step();
      bank-=1/120;
    }
    if(game.sim.ready&&(game.sim.width===834)!==isTall())resize();
    if(game.sim.ready&&(!game.sim.remaining||!game.stock)){
      if(!game.finish){sound(game.sim.remaining?'loss':'win');game.finish=clock+.38}
      if(clock>=game.finish)results(!game.sim.remaining);
    }
    hud();Painter.render(game,clock,dt);
  }
  requestAnimationFrame(tick);
}
syncAudio();start(current);requestAnimationFrame(tick);
})();
