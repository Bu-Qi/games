/* 霜火战旗 · 双桥河谷 */
(() => {
'use strict';
const $=id=>document.getElementById(id),sound=name=>window.FX?.play(name);
const names={worker:'工匠',guard:'步兵',archer:'弓手',knight:'骑士',hero:'霜刃领主',gold:'金矿',wood:'林场',farm:'农场',barracks:'兵营',keep:'主堡',tower:'箭塔',upgrade:'军械'};
const help={worker:'自动采集',guard:'近战坚守',archer:'远程射击',knight:'重甲冲锋',farm:'人口 +6',barracks:'并行征兵',tower:'自动射击',upgrade:'攻防提升'};
const titles={easy:'新兵',normal:'老兵',hard:'统帅'},icons={worker:7,guard:4,archer:5,knight:6,upgrade:10};
const storage={get(k){try{return localStorage.getItem('frostfire.'+k)}catch{}},set(k,v){try{localStorage.setItem('frostfire.'+k,v)}catch{}}};
const num=t=>('0'+Math.floor(t)).slice(-2),clock=t=>num(t/60)+':'+num(t%60);
const txt=(el,value)=>{if(el.textContent!==String(value))el.textContent=value};
let b,v,paused=false,started=false,mode='',tray='',hover=null,rect=null,follow=false,preferred=null,muted=storage.get('muted')==='1';
let noteTimer=0,infoTimer=0,revealTimer=0,hoodTime=0,tick=0,speed=1;
const pointers=new Map();let pinch=null;
const army=()=>b.units.filter(e=>e.team===0&&e.hp>0&&e.type!=='worker');
const base=()=>{follow=false;v.home()};
function note(text,ms=1850){
 clearTimeout(noteTimer);const el=$('toast');el.textContent=text;el.hidden=!text;
 noteTimer=setTimeout(()=>el.hidden=true,ms)
}
function info(text,ms=2300){
 clearTimeout(infoTimer);const el=$('info');el.textContent=text;el.hidden=!text;
 infoTimer=setTimeout(()=>el.hidden=true,ms)
}
function error(s){if(s)note(s);return !!s}
function start(){
 if(!started){started=true;info('');clearTimeout(revealTimer)}
}
function audioUI(){
 window.FX?.enable(!muted);$('audio').firstElementChild.firstElementChild.setAttribute('href',muted?'#mute':'#sound');
 $('audio').setAttribute('aria-label',muted?'开启声音':'关闭声音')
}
function cooldown(key){
 const n=b.cd[key],slot=$(key).querySelector('span');
 txt(slot,b.respawn>0?Math.ceil(b.respawn):n>0?Math.ceil(n):'');
 slot.style.background=b.respawn?'#0a1223cd':!n?'':('conic-gradient(#051121d9 '+(360*n/b.cooldowns[key]).toFixed(1)+'deg,transparent 0)')
}
function hud(){
 txt($('gold'),b.gold);txt($('wood'),b.wood);txt($('pop'),b.pop+'/'+b.cap);
 $('pop').classList.toggle('max',b.pop>=b.cap);txt($('level'),b.level);
 const hero=b.hero;
 txt($('heroValue'),b.respawn?'复活 '+Math.ceil(b.respawn)+'s':Math.ceil(hero.hp)+'/'+hero.maxHp);
 $('hp').style.width=100*hero.hp/hero.maxHp+'%';$('xp').style.width=100*b.xp/b.nextXp+'%';
 $('hero').querySelector('.portrait').style.filter=b.respawn?'grayscale(1)':'';
 txt($('wave'),'来袭 '+clock(Math.ceil(Math.max(0,b.waveIn))));
 txt($('count'),army().length);
 const queued=b.buildings.reduce((n,e)=>n+(e.team?0:e.queue.length),0);
 $('queued').hidden=!queued;txt($('queued'),queued);
 cooldown('frost');cooldown('heal');
 if(tray)for(let el of $('tray').children){
  const k=el.dataset.t,c=b.cost(k);
  for(const p of el.querySelectorAll('[data-res]')){
   const r=p.dataset.res;p.classList.toggle('low',c[r]>b[r])
  }
  if(icons[k]&&k!=='upgrade'){
   const n=b.buildings.reduce((n,e)=>n+(e.team?0:e.queue.filter(q=>q.type===k).length),0);
   txt(el.querySelector('small'),n?'训练中 ×'+n:help[k])
  }
 }
}
function closeTray(){
 $('tray').hidden=true;
 if(tray)$(tray).classList.remove('active');
 tray='';preferred=null
}
function setMode(m=''){
 closeTray();mode=m;hover=null;$('cancel').hidden=!m;$('command').hidden=!!m;
 $('frost').classList.toggle('active',m==='frost');
 if(m){
  info('');note('');follow=false;
  txt($('cancel'),(m==='frost'?'点选冰爆区域':'点空地建造'+names[m])+'　× 取消')
 }
}
function choose(kind,building){
 if(kind===tray&&building===preferred){closeTray();return}
 setMode();tray=kind;preferred=building||null;info('');$(kind).classList.add('active');
 const bar=$('tray');bar.hidden=false;bar.replaceChildren();
 for(const k of (kind==='build'?['farm','tower','barracks','upgrade']:['guard','archer','knight','worker'])){
  const el=document.createElement('button'),c=b.cost(k),max=k==='upgrade'&&b.tech>=3;
  el.className='choice';el.dataset.t=k;
  const cost=r=>c[r]?'<span class="icon i'+(r==='gold'?12:13)+'"></span><em data-res="'+r+'">'+c[r]+'</em>':'';
  el.innerHTML=(icons[k]?'<i class="icon i'+icons[k]+'"></i>':'<canvas width="96" height="96"></canvas>')+'<b>'+names[k]+(k==='upgrade'?' '+b.tech+'级':'')+'</b><small>'+help[k]+'</small><div class="price">'+(max?'已满级':cost('gold')+cost('wood'))+'</div>';
  if(!icons[k])v.icon(el.querySelector('canvas'),k);
  el.onclick=()=>{
   if(k==='upgrade'){
    if(error(b.upgrade()))return;
    start();note('军械 '+b.tech+' 级 · 攻击 +15%　生命 +13%');closeTray()
   }else if(kind==='build'){
    if(error(c.gold>b.gold?'金币不足':c.wood>b.wood?'木材不足':''))return;
    start();if(!v.isVisible(b.keep,0))base();setMode(k);sound('click')
   }else{
    if(error(b.train(k,preferred)))return;
    start();sound('train');note(names[k]+'已加入训练队列 · '+c.time+' 秒',1250)
   }
   hud()
  };bar.append(el)
 }
 hud()
}
function select(group,label){
 v.sel=group;follow=false;
 const combat=army();
 $('army').classList.toggle('active',group.length>1&&group.length===combat.length&&group.every(e=>combat.includes(e)));
 info(label||'')
}
function send(list,x,y,target=null,retreat=false){
 const problem=b.order(list,x,y,target,retreat);
 if(error(problem))return false;
 start();v.ping({x,y},target?.team===1);sound('order');return true
}
function command(key){
 setMode();
 const troops=army();
 if(!troops.length){note('暂无部队，请先征兵');return}
 select(troops);
 start();if(key==='army'){
  sound('click');info('已选 '+troops.length+' 人 · 点地面行军，点敌军集火');return
 }
 if(key==='retreat'){
  base();send(troops,620,798,null,true);info('全军回防')
 }else{
  send(troops,b.enemyKeep.x,b.enemyKeep.y);follow=true;
  info('全军出击 · 拖动地图可停止跟随')
 }
}
function skill(k){
 if(mode===k){setMode();return}
 setMode();
 if(error(b.respawn?'英雄正在复活':b.cd[k]>0?'技能冷却中':''))return;
 if(k==='frost'){setMode(k);sound('click');return}
 const h=b.hero;if(!v.isVisible(h,0))v.pan(h.x,h.y);
 start();error(b.cast(k));hud()
}
let lastPick=null,pickTime=0;
function tap(p){
 if(paused)return;
 if(mode){
  const m=mode;
  const msg=m==='frost'?b.cast(m,p.x,p.y):b.build(m,p.x,p.y);
  if(error(msg))return;
  start();setMode();hud();
  if(m!=='frost'){v.ping(p);note(names[m]+'施工中 · '+b.cost(m).time+' 秒')}
  return
 }
 const e=v.pick(p),group=v.sel.filter(u=>u.kind==='unit'&&u.hp>0);
 if(tray){closeTray();return}
 follow=false;
 if(e?.team===0){
  const multi=lastPick===e&&performance.now()-pickTime<380;lastPick=e;pickTime=performance.now();
  sound('click');
  if(e.kind==='building'){
   if(e.progress<1){info(names[e.type]+'施工中 · '+Math.floor(100*e.progress)+'%');return}
   if(e.type==='barracks'||e.type==='keep')choose('recruit',e);
   else{choose('build',e);note(names[e.type]+' · '+Math.ceil(e.hp)+' / '+e.maxHp)}
   return
  }
  const g=multi?b.units.filter(u=>!u.team&&u.type===e.type):[e];
  select(g,multi?names[e.type]+' × '+g.length:e.type==='worker'?'工匠 · 点金矿或林场切换采集':names[e.type]+' · '+Math.ceil(e.hp)+' / '+e.maxHp);return
 }
 if(e?.kind==='node'){
  if(group.some(m=>m.type==='worker')){
   send(group,e.x,e.y,e);info('正在采集'+(e.type==='gold'?'金币':'木材'))
  }else info(names[e.type]+' · 先选工匠即可指派采集');
  return
 }
 if(e?.team===1){
  if(!group.length){info('选择部队后点敌人集火');return}
  if(send(group,e.x,e.y,e))info('集火 · '+(e.type==='hero'?'赤焰领主':names[e.type]));
  return
 }
 let atShrine=Math.hypot(p.x-b.shrine.x,p.y-b.shrine.y)<76;
 if(send(group,p.x,p.y))info(atShrine?'守住祭坛 5 秒可增加资源收入':'')
}
function clearPointers(){pointers.clear();pinch=rect=hover=null}
function bindTouch(){
 const c=$('field'),m=$('mini');
 const span=()=>{const [a,b]=pointers.values();return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(5,Math.hypot(a.x-b.x,a.y-b.y))}};
 c.onpointerdown=e=>{
  if(paused)return;
  c.setPointerCapture(e.pointerId);
  let x=e.clientX,y=e.clientY;
  pointers.set(e.pointerId,{x,y,startX:x,startY:y,then:performance.now(),p:v.point(x,y),drag:false});
  if(pointers.size===2){
   const a=span();pinch={d:a.d,z:v.zoom,p:v.point(a.x,a.y)};
   pointers.forEach(s=>s.skip=true);rect=null;follow=false
  }else if(mode)hover=v.point(x,y)
 };
 c.onpointermove=e=>{
  const s=pointers.get(e.pointerId),x=e.clientX,y=e.clientY;
  if(!s){if(mode&&e.pointerType==='mouse')hover=v.point(x,y);return}
  const dx=x-s.x,dy=y-s.y;s.x=x;s.y=y;
  if(pinch&&pointers.size>=2){
   const a=span();v.zoomAt(pinch.z*a.d/pinch.d,a.x,a.y,pinch.p);hover=null;return
  }
  if(s.skip)return;
  if(mode){hover=v.point(x,y);return}
  if(!s.drag&&Math.hypot(x-s.startX,y-s.startY)>Math.max(6,6*v.ui)){
   s.drag=true;s.box=e.shiftKey||performance.now()-s.then>365;follow=false;closeTray()
  }
  if(!s.drag)return;
  if(s.box){
   const p=v.point(x,y);rect={x:s.p.x,y:s.p.y,w:p.x-s.p.x,h:p.y-s.p.y}
  }else v.pan(v.x-dx/v.z,v.y-dy/v.z)
 };
 function release(e){
  const s=pointers.get(e.pointerId);if(!s)return;
  // Some touch browsers coalesce the last movement with the pointer release.
  if(!s.skip&&e.type==='pointerup'&&(s.x!==e.clientX||s.y!==e.clientY))c.onpointermove(e);
  pointers.delete(e.pointerId);if(pointers.size<2)pinch=null;
  if(!s.skip&&e.type!=='pointercancel'&&!paused){
   if(rect){
    const {x,y,w,h}=rect;
    const selected=army().filter(u=>Math.abs(u.x-x-w/2)<=Math.abs(w)/2+u.r*.55&&
     Math.abs(u.y-(u.type==='hero'?33:20)-y-h/2)<=Math.abs(h)/2+u.r*.7);
    if(selected.length){select(selected,'已框选 '+selected.length+' 人');sound('click')}
   }else if(!s.drag)tap(v.point(e.clientX,e.clientY))
  }
  rect=null;hover=null
 }
 c.onpointerup=c.onpointercancel=release;
 c.oncontextmenu=e=>e.preventDefault();
 c.onwheel=e=>{e.preventDefault();if(!paused){follow=false;v.zoomAt(v.zoom*Math.exp(-e.deltaY*.001),e.clientX,e.clientY)}};
 const mini=e=>{
  const r=m.getBoundingClientRect();follow=false;closeTray();
  v.pan((e.clientX-r.left)*2400/r.width,(e.clientY-r.top)*1350/r.height)
 };
 m.onpointerdown=e=>{m.setPointerCapture(e.pointerId);mini(e)};
 m.onpointermove=e=>{if(m.hasPointerCapture(e.pointerId))mini(e)};
}


// Save live relationships by ID. Rebuild paths and caches on the current viewport.
let lastSave=-1;
function save(){
 if(!started||!b||b.winner!==null)return;
 const entities=new Set([...b.units,...b.buildings,...b.nodes,b.hero,b.enemyHero]);
 const table=[...entities].map(e=>({...e,path:null,goal:null,nav:null}));
 const data=JSON.stringify({state:{...b,events:[],nav:undefined,cfg:undefined},table,selected:v.sel,x:v.x,y:v.y,zoom:v.zoom,speed},(_,o)=>{
  if(o&&o.kind&&o.id&&entities.has(o))return {ref:o.id};
  if(o&&o.kind&&o.id&&o.hp<=0&&!entities.has(o)&&!table.includes(o))return null;
  return o
 });
 storage.set('battle2',data);lastSave=b.time
}
function restore(){
 try{
  const s=JSON.parse(storage.get('battle2')||'null');if(!s)return false;
  const byID=new Map(s.table.map(e=>[e.id,e]));
  function unpack(o){
   if(!o||typeof o!=='object')return o;
   if(o.ref)return byID.get(o.ref)||null;
   for(const k of Object.keys(o))o[k]=unpack(o[k]);return o
  }
  unpack(s.table);unpack(s.state);unpack(s.selected);
  b=new Battle(s.state.difficulty);
  Object.assign(b,s.state);b.nav.refresh();
  if(!b.keep||!b.hero||!b.shrine||!titles[b.difficulty])throw Error('Incomplete save');
  v=new World(b);v.zoom=s.zoom;v.pan(s.x,s.y);v.sel=s.selected.filter(x=>x&&x.hp>0);
  if(!v.sel.length)v.sel=army();speed=s.speed===1.5?1.5:1;
  started=true;lastSave=b.time;hud();v.draw();menu('restored');return true
 }catch{storage.set('battle2','');return false}
}
function reset(difficulty){
 clearTimeout(revealTimer);storage.set('battle2','');lastSave=-1;clearPointers();setMode();note('');info('');
 $('army').classList.remove('active');$('modal').hidden=true;
 started=false;paused=false;follow=false;hoodTime=0;lastPick=null;b=new Battle(difficulty);v=new World(b);
 tick=performance.now();hud();v.draw();
 revealTimer=setTimeout(()=>{if(!paused&&!started&&!tray&&!mode)info('点地面移动英雄 · 拖动地图 · 双指缩放',5100)},3100)
}
function resume(){
 $('modal').hidden=true;paused=false;tick=performance.now();start()
}
function menu(page='pause'){
 paused=true;clearPointers();note('');info('');if(b.winner===null)save();
 const el=$('modal'),won=b.winner===0,over=b.winner!==null,level=b.difficulty,stats=b.stats;
 const button=(name,label,cls='')=>'<button class="rect '+cls+'" data-act="'+name+'">'+label+'</button>';
 let body='';
 if(page==='help'){
  body='<h2>作战指南</h2><div class="guide">'+
   '<div><b>取胜</b>摧毁红方主堡。点左上方任务定位敌城，点小地图旁的城堡回家。</div>'+
   '<div><b>指挥</b>点兵选中，点地面行军，点敌人集火。双击选同兵种，长按后拖动框选战士。出击和回防会调动全军。</div>'+
   '<div><b>发展</b>工匠自动采集，可选中后点金矿或树林改派。征兵补充兵力，建农场扩充人口，增建兵营加快征兵。</div>'+
   '<div><b>英雄</b>点头像定位。冰爆需点目标区域，可减速敌人。治愈恢复英雄和附近友军的生命。</div>'+
   '<div><b>祭坛</b>战士在北桥水晶祭坛旁独占 5 秒，每秒多得 2 金币和 1 木材。</div></div>'+
   '<div class="row">'+button('back','返回')+button('resume',started?'继续作战':'进入战斗','go')+'</div>'
 }else if(page==='new'){
  body='<h2>选择难度</h2><p>双桥河谷 · 人机遭遇战</p>'+
   [['easy','新兵','敌军较弱，适合熟悉操作'],['normal','老兵','敌军会更快扩张和反击'],['hard','统帅','敌方领主解锁烈焰爆发']].map(([k,n,d])=>'<div class="row">'+button(k,n+'　·　'+d,level===k?'go':'')+'</div>').join('')+
   (started&&!over?'<div class="tip">选择难度将重新开局，当前进度会被替换。</div>':'')+'<div class="row">'+button('back','返回')+'</div>'
 }else if(over){
  const best=storage.get('record.'+level);
  body='<h2>'+(won?'攻城胜利':'主堡失守')+'</h2><p>双桥河谷 · '+titles[level]+'　'+clock(b.time)+'</p><div class="guide" style="text-align:center">'+
   '击败 '+stats.kills+' 名敌军　损失 '+stats.lost+' 人　英雄 '+b.level+' 级<br>训练 '+stats.trained+' 人　建成 '+stats.built+' 座建筑　军械 '+b.tech+' 级</div>'+
   '<p class="tip">'+(won?'本机最快胜利　'+clock(Number(best)||b.time):'试试先训练骑士和弓手，再用冰爆压制敌军。')+'</p>'+
   '<div class="row">'+button('new','选择难度')+button(level,'再战一局','go')+'</div>'
 }else{
  body='<h2>霜火战旗</h2><p>双桥河谷 · '+titles[level]+'　'+clock(b.time)+'</p>'+
   button('resume',page==='restored'?'继续上次战斗':started?'继续战斗':'进入战斗','go wide')+
   '<div class="row">'+button('help','作战指南')+button('speed','速度 ×'+speed)+'</div><div class="row">'+
   button('audio',muted?'开启声音':'关闭声音')+button('new','重新开局')+'</div>'+
   '<div class="tip">点选部队后点地面移动，摧毁赤焰主堡获胜。</div>'
 }
 el.innerHTML='<section class="panel" role="dialog" aria-modal="true">'+body+'</section>';el.hidden=false;
 el.onclick=e=>{
  const act=e.target.closest('button')?.dataset.act;if(!act)return;
  sound('click');
  if(act==='resume')resume();
  else if(act==='new'||act==='help')menu(act);
  else if(titles[act])reset(act);
  else{
   if(act==='speed')speed=speed===1?1.5:1;
   if(act==='audio')toggleSound();menu()
  }
 }
}
function toggleSound(){muted=!muted;storage.set('muted',muted?'1':'0');audioUI()}
function bind(){
 bindTouch();audioUI();
 // Fire a tap once at touch-up, including rapid repeats after panning.
 const presses=new Map();let lastTouch=-1000;
 document.addEventListener('pointerdown',e=>{
  window.FX?.unlock();
  const button=e.target.closest('button');
  if(e.pointerType==='touch'&&button)presses.set(e.pointerId,{button,x:e.clientX,y:e.clientY})
 },{passive:true});
 document.addEventListener('pointercancel',e=>presses.delete(e.pointerId));
 document.addEventListener('pointerup',e=>{
  const p=presses.get(e.pointerId);if(!p)return;
  presses.delete(e.pointerId);lastTouch=performance.now();
  if(p.button.isConnected&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<17)p.button.click()
 });
 document.addEventListener('click',e=>{
  if(e.isTrusted&&e.detail>0&&e.pointerType!=='mouse'&&performance.now()-lastTouch<560){
   e.preventDefault();e.stopImmediatePropagation()
  }
 },true);
 for(let k of ['army','retreat','charge'])$(k).onclick=()=>command(k);
 for(let k of ['frost','heal'])$(k).onclick=()=>skill(k);
 for(let k of ['recruit','build'])$(k).onclick=()=>{sound('click');choose(k,null)};
 $('cancel').onclick=()=>setMode();
 $('hero').onclick=()=>{
  setMode();sound('click');if(b.respawn){note('英雄将在 '+Math.ceil(b.respawn)+' 秒后复活');return}
  const h=b.hero;select([h],'领主 '+b.level+' 级 · '+(b.level<6?'经验 '+b.xp+'/'+b.nextXp:'已满级'));
  v.pan(h.x,h.y-34)
 };
 $('homeBtn').onclick=()=>{closeTray();base();sound('click')};
 $('objective').onclick=()=>{closeTray();follow=false;v.pan(b.enemyKeep.x,b.enemyKeep.y-40);sound('click');info('赤焰主堡 · '+Math.ceil(b.enemyKeep.hp)+' / '+b.enemyKeep.maxHp)};
 $('audio').onclick=()=>{toggleSound();sound('click')};
 $('pauseBtn').onclick=()=>{sound('click');menu()};
 $('full').onclick=async ()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:'hide'});
   else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
   else note('可用浏览器菜单添加到主屏幕')
  }catch{note('当前浏览器暂不支持全屏')}
 };
 window.addEventListener('resize',()=>{
  clearPointers();v.resize();if(!started)v.home();v.draw(mode)
 });
 window.addEventListener('pagehide',save);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&started&&!paused&&b.winner===null)menu();
  tick=performance.now()
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   if(paused){if(b.winner===null)resume()}
   else if(tray||mode)setMode();else menu();
  }
  if(paused||e.repeat)return;
  const k=({a:'army',r:'recruit',b:'build',h:'hero',q:'frost',w:'heal',s:'retreat',f:'charge',' ':'homeBtn'})[e.key.toLowerCase()];
  if(k){e.preventDefault();$(k).click()}
 })
}
function win(){
 storage.set('battle2','');
 if(b.winner===0){
  const k='record.'+b.difficulty,old=Number(storage.get(k));
  if(!old||b.time<old)storage.set(k,b.time)
 }
 sound(b.winner===0?'victory':'defeat');menu('end')
}
function update(dt){
 v.step(dt);
 if(!started)return;
 b.step(dt);
 for(const e of b.events.splice(0)){
  if(e.type==='alert'){note(e.text,2600);sound('alert');continue}
  v.event(e);if(!v.isVisible(e,40))continue;
  if(e.team&&['level','spawn','build'].includes(e.type))continue;
  const action=({swing:'attack',arrow:'arrow',bolt:'arrow',spawn:'train',build:'build',hit:'hit',collapse:'collapse',heal:'heal',level:'level',frost:'frost'})[e.type];
  if(action)sound(action)
 }
 if(v.sel.some(u=>u.hp<=0)){
  v.sel=v.sel.filter(u=>u.hp>0);
  if(!v.sel.length){v.sel=army();$('army').classList.toggle('active',v.sel.length>1)}
 }
 if(!v.sel.length&&b.hero.hp>0)v.sel=[b.hero];
 if(follow){
  const lead=v.sel.find(u=>u.type==='hero')||v.sel[0];
  if(lead){
   const f=1-Math.exp(-dt*4);
   v.pan(v.x+(lead.x+72-v.x)*f,v.y+(lead.y-30-v.y)*f)
  }else follow=false
 }
 if(b.time-lastSave>=8)save()
}
function frame(t){
 requestAnimationFrame(frame);
 if(paused||document.hidden||t-tick<15)return;
 const dt=Math.min(.12,(t-tick)*.001)*speed;tick=t;
 update(dt);v.draw(mode,hover,rect);
 if(t-hoodTime>145){hud();hoodTime=t}
 if(b.winner!==null)win()
}
World.load().then(()=>{
 if(!restore())reset('easy');
 bind();$('loading').hidden=true;requestAnimationFrame(frame)
}).catch(err=>{
 console.error(err);$('loading').querySelector('p').textContent='加载失败，点此重试';$('loading').onclick=()=>location.reload()
})
})();
