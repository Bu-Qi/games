(() => {
'use strict';
const $=id=>document.getElementById(id), frame=$('frame'), canvas=$('view'), ctx=canvas.getContext('2d'), music=$('music');
const PI=Math.PI, tau=2*PI, clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), mix=(a,b,t)=>a+(b-a)*t, rand=(a,b)=>mix(a,b,Math.random()), out=t=>1-(1-clamp(t,0,1))**3;
const pad=n=>String(n).padStart(6,'0'), icon=name=>'<svg><use href="#i-'+name+'"/></svg>';
const fine=matchMedia('(pointer:fine)').matches, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const levels=[
  {name:'电车街',img:'street',intro:'掩护最后一班电车撤离',win:'电车已经驶离封锁线。穿过弄堂，接应联络员。',waves:['0000','001000','0101000']},
  {name:'石库门',img:'lane',intro:'守住弄堂，接应联络员',win:'联络员已把情报送到。赶往码头，掩护渡船离岸。',waves:['001001','0100101','11001001']},
  {name:'江湾码头',img:'port',intro:'击败指挥官，掩护渡船',win:'指挥官已被击败。渡船驶入晨雾，情报安全送达。',waves:['1010010','10011001','02100101']}
];
const guns=[
  {name:'驳壳枪',cap:10,delay:.246,reload:1.08,damage:2,fx:'pistol'},
  {name:'冲锋枪',cap:30,delay:.096,reload:1.58,damage:1.22,fx:'smg'},
  {name:'狙击枪',cap:5,delay:.72,reload:1.48,damage:6,fx:'rifle'}
];
const read=(k,d=0)=>{try{return Number(localStorage.getItem('hucheng.'+k))||d}catch{return d}};
function save(k,v){try{localStorage.setItem('hucheng.'+k,String(v))}catch{}}
let best=read('best'), unlocked=clamp(read('open'),0,2), muted=!!read('muted'), mode='menu', modal='', g=null, firing=null;
let W=1440,H=810,rotated=false,scaleX=1,scaleY=1,clock=0,ready=false,loading=false;
let assets={}, sprites=[], items=[], rain=[], sparks=[], toastTimer;
function sprite(key,x,y,w,h,clip){
 const c=document.createElement('canvas'); c.width=w;c.height=h;
 const a=c.getContext('2d'); if(clip){a.translate(-x,-y);a.clip(new Path2D(clip));a.translate(x,y)}
 a.drawImage(assets[key],x,y,w,h,0,0,w,h);
 return c;
}
function load(key){
 const img=new Image();assets[key]=img;
 return new Promise((yes,no)=>{img.onload=yes;img.onerror=no;img.src=key+'.webp'});
}
async function prepare(){
 if(loading||ready)return;
 loading=true;
 try{
 await Promise.all(['street','soldiers','props','lane','port'].map(load));
 sprites=[sprite('soldiers',12,21,444,1003),
 sprite('soldiers',467,11,546,1013,'M467 0H990V552L947 618L975 715L974 800L1013 970V1024H467Z'),
 sprite('soldiers',956,8,580,1016,'M990 0H1536V1024H1013V935L974 800L975 715L947 618L990 552Z')];
 items=[sprite('props',26,11,308,339),sprite('props',423,0,239,360),sprite('props',728,46,358,279)];
 ready=true;
 }catch{toast('场景载入失败，点击开始可重试')}finally{loading=false}
}
function resize(){
 let w=window.innerWidth,h=window.innerHeight;
 const battle=mode!=='menu';
 rotated=battle&&h>w;
 if(rotated)[w,h]=[h,w];
 frame.classList.toggle('playing',battle);
 Object.assign(frame.style,{width:w+'px',height:h+'px',transformOrigin:'0 0',transform:rotated?'translateX('+h+'px) rotate(90deg)':''});
 if(battle){
  frame.style.setProperty('--u',Math.min(w/1440,h/810)+'px');
  frame.style.setProperty('--side',Math.max(16,w*.036)+'px');
  frame.style.setProperty('--top',Math.max(8,h*.036)+'px');
 }else for(let k of ['--u','--side','--top'])frame.style.removeProperty(k);
 W=battle?clamp(w/h*810,1240,1820):w/h*810;
 let ratio=Math.min(devicePixelRatio||1,2,1960/w,1120/h);
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
 scaleX=canvas.width/W;scaleY=canvas.height/H;
 ctx.imageSmoothingEnabled=true;
 if(g)g.x=clamp(g.x,0,W);
 rain=Array.from({length:Math.min(190,Math.floor(W/8))},()=>[Math.random(),Math.random(),rand(13,39),Math.random()]);
 sparks=Array.from({length:Math.floor(W/19)},()=>[Math.random(),Math.random(),rand(.5,2.1),rand(0,tau)]);
}
addEventListener('resize',resize);
function toast(t,d=1900){clearTimeout(toastTimer);$('toast').textContent=t;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,d)}
function soundIcon(){
 FX.mute(muted);music.muted=muted;music.volume=.28;
 $('sound').innerHTML=icon(muted?'mute':'sound');
 $('sound').setAttribute('aria-label',muted?'开启声音':'静音');
}
function musicOn(){if(!muted&&!document.hidden){music.play().catch(()=>{})}}
function bind(id,fn){$(id).onclick=e=>{e.preventDefault();FX.unlock();FX.play('click');fn()}}
bind('sound',()=>{muted=!muted;save('muted',+muted);soundIcon();if(!muted){FX.play('click');if(mode==='play')musicOn()}else music.pause()});
bind('expand',async()=>{
 try{
 if(document.fullscreenElement||document.webkitFullscreenElement){await (document.exitFullscreen?.()||document.webkitExitFullscreen?.());return}
 const el=document.documentElement,fn=el.requestFullscreen||el.webkitRequestFullscreen;
 if(!fn)throw Error();
 await fn.call(el);
 }catch{toast('此浏览器未提供全屏，可横屏游玩')}
});
function fullIcon(){
 const on=!!(document.fullscreenElement||document.webkitFullscreenElement);
 $('expand').innerHTML=icon(on?'small':'full');$('expand').setAttribute('aria-label',on?'退出全屏':'全屏');resize();
}
document.addEventListener('fullscreenchange',fullIcon);
document.addEventListener('webkitfullscreenchange',fullIcon);
function dialog(key,en,title,html,close=true){
 modal=key;
 $('dialog').hidden=false;$('close').hidden=!close;
 $('subtitle').innerHTML='<i></i>'+en+'<i></i>';
 $('panelTitle').textContent=title;$('body').innerHTML=html;
}
function hide(){modal='';$('dialog').hidden=true;$('toast').hidden=true;clearTimeout(toastTimer)}
function back(){
 if(modal==='help'&&mode==='paused')return pausePanel();
 if(mode==='menu')hide();
 else if(mode==='paused')resume();
}
function home(){
 mode='menu';firing=null;g=null;hide();music.pause();music.currentTime=0;
 $('poster').hidden=$('title').hidden=false;$('pause').hidden=$('hud').hidden=true;
 $('record').textContent=pad(best);resize()
}
bind('close',back);
$('dialog').onclick=e=>{if(e.target===$('dialog'))back()};
function stages(){
 dialog('levels','CHAPTERS','关卡选择','<div class="cards">'+levels.map((l,i)=>'<button id="level'+i+'" style="--art:url('+l.img+'.webp)" '+(i>unlocked?'disabled':'')+'>'+(i>unlocked?icon('lock'):'')+'<small>0'+(i+1)+'</small><b>'+l.name+'</b></button>').join('')+'</div>'+(unlocked<2?'<p>完成当前关卡，解锁下一处战场。</p>':''));
 for(let i=0;i<=unlocked;i++)bind('level'+i,()=>begin(i));
}
function guide(){
 const rows=[
 ['sight','瞄准射击','点敌人开火，按住拖动连射。命中头部有额外伤害和积分。'],
 ['cover','躲避火力','红圈蓄满前点掩护，躲避时自动换弹。再次开火即可探身。'],
 ['switch','切换武器','点换枪，在驳壳枪、冲锋枪和狙击枪之间切换。弹药无限补充。'],
 ['bomb','战场补给','手雷打击全场。射击红油桶引爆周围，射击急救包恢复生命。']];
 dialog('help','FIELD MANUAL','作战指南','<div class="lessons">'+rows.map(a=>'<div>'+icon(a[0])+'<div><strong>'+a[1]+'</strong><p>'+a[2]+'</p></div></div>').join('')+'</div><div class="kb">空格 掩护　 R 换弹　 1 / 2 / 3 换枪　 G 手雷　 Esc 暂停</div><div class="opts"><button class="primary" id="ok">知道了</button></div>');
 bind('ok',back);
}
bind('stages',stages);bind('guide',guide);bind('start',()=>begin(0));
function pausePanel(){
 dialog('pause','PAUSED','行动暂停','<p>'+levels[g.level].name+'　·　第 '+(g.wave+1)+' / 3 波</p><div class="opts"><button id="go" class="primary">'+icon('play')+'继续行动</button></div><div class="opts"><button class="secondary" id="manual">作战指南</button><button class="secondary" id="retry">重试本关</button><button class="secondary" id="leave">返回主菜单</button></div>');
 bind('go',resume);bind('retry',retry);bind('leave',home);bind('manual',guide);
}
function pause(){if(mode!=='play')return;mode='paused';firing=null;music.pause();pausePanel()}
function resume(){if(mode!=='paused')return;mode='play';hide();musicOn()}
bind('pause',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('blur',()=>{firing=null;if(!document.hidden&&mode==='play')pause()});
function retry(){begin(g.level,g.startScore,g.startGun)}
function end(won){
 mode='result';music.pause();firing=null;FX.play(won?'win':'loss');
 if(won){unlocked=Math.max(unlocked,Math.min(2,g.level+1));save('open',unlocked)}
 const last=g.level===2;
 const accuracy=g.shots?Math.round(g.hits/g.shots*100):0;
 let msg=won?levels[g.level].win:'掩体能挡住来袭的子弹，注意敌人头上的红圈。';
 dialog('result',won?'MISSION COMPLETE':'TRY AGAIN',won?(last?'全线告捷':'本关胜利'):'行动失利',
  '<p>'+msg+'</p><div class="stats"><div>总得分<b>'+pad(g.score)+'</b></div><div>本关击败<b>'+g.kills+'</b></div><div>精准命中<b>'+g.heads+'</b></div><div>命中率<b>'+accuracy+'%</b></div></div><div class="opts"><button class="secondary" id="leave">返回主菜单</button><button class="primary" id="cont">'+(won?(last?'再战一轮':'前往下一关'):'重试本关')+'</button></div>',false);
 bind('leave',home);
 bind('cont',()=>won?(last?begin(0):begin(g.level+1,g.score,g.gun)):retry());
}
async function begin(level,score=0,gun=0){
 if(!ready){
  if(!loading)prepare();
  toast('正在载入战场…',12000);$('start').disabled=true;
  while(loading)await new Promise(r=>setTimeout(r,60));
  $('start').disabled=false;
  if(!ready){toast('载入失败，请检查网络后重试');return}
 }
 hide();mode='play';firing=null;
 $('poster').hidden=$('title').hidden=true;$('pause').hidden=$('hud').hidden=false;
 resize();
 g={level,wave:0,t:0,age:0,hp:100,nades:2,gun,ammo:guns.map(v=>v.cap),score,startScore:score,startGun:gun,kills:0,heads:0,hits:0,shots:0,
 x:W*.5,y:385,ax:.5,ay:0,shake:0,injury:0,recoil:0,delay:0,reload:0,swap:0,hit:0,lastHS:false,burst:0,chain:0,lastKill:-6,
 covering:false,duck:0,grenade:0,flash:0,ending:0,transition:0,particles:[],labels:[],blasts:[],traces:[],active:[],kicked:0};
 buildWave();hud();FX.play('start');musicOn()
}
function buildWave(){
 g.age=0;g.active=[];g.transition=0;g.queue=levels[g.level].waves[g.wave].split('').map(Number);g.total=g.queue.length;g.next=.74;g.index=0;g.frags=0;
 g.slots=[.128,.311,.50,.69,.87].map((x,i)=>({
  x,y:[641,565,632,566,640][i],h:[330,259,328,262,333][i],
  box:([[0,3],[1,4],[0,2,4]][(g.level+g.wave)%3]).includes(i)&&!(g.level===2&&g.wave===2&&i===2)
 }));
 const left=(g.wave+g.level)%2===0;
 g.barrel={x:left?.223:.777,y:620,h:144};
 g.med=g.wave===0?null:{x:left?.777:.223,y:627,h:84};
 g.order=[[1,4,0,3,2],[3,0,2,1,4],[0,3,1,4,2]][(g.level+g.wave)%3];
 g.banner=1.55;g.covering=false;g.reload=0;g.ammo=guns.map(v=>v.cap);
 $('zone').textContent='0'+(g.level+1)+'　'+levels[g.level].name;
 hud();
}
function hud(){
 $('health').textContent=g.hp;$('life').style.width=g.hp+'%';$('score').textContent=pad(g.score);
 $('wave').textContent='第 '+(g.wave+1)+' / 3 波　·　'+g.frags+' / '+g.total;
 $('nades').textContent=g.nades;$('bomb').disabled=g.nades===0;
 $('cover').classList.toggle('on',g.covering);$('cover').lastElementChild.textContent=g.covering?'探身':'掩护';
 $('gunName').textContent=g.reload>0?'换弹中':guns[g.gun].name;
 $('ammo').innerHTML='<b>'+String(g.ammo[g.gun]).padStart(2,'0')+'</b> / '+guns[g.gun].cap;
}
function spawn(){
 const type=g.queue[0],boss=type===2;
 const options=boss?[2]:g.order.slice(g.index%5).concat(g.order.slice(0,g.index%5));
 const slot=options.find(s=>!g.active.some(e=>e.slot===s));
 if(slot===undefined)return;
 g.queue.shift();g.index++;
 const pos=g.slots[slot],hp=[3,7,36][type],wait=[2.25,1.98,1.62][type]-.14*g.level-.12*g.wave+rand(0,.32);
 g.active.push({slot,type,boss,hp,max:hp,age:0,flinch:0,dead:0,wait,aim:wait,flash:0,shoots:0,hide:0,dir:slot<2?-1:1,phase:rand(0,tau),box:pos.box});
 g.next=clamp(1.06-.13*g.level-.13*g.wave+rand(-.13,.2),.36,1.18)
}
function pose(e){
 const p=g.slots[e.slot],slide=out(e.age/.52),h=(e.boss?398:p.h)*(e.box?1:mix(.76,1,slide));
 let x=p.x*W,y=p.y;
 if(e.box)y+=((1-slide)+(e.hide>0?Math.sin(PI*e.hide/.98):0))*h*.63;
 else{x+=e.dir*(1-slide)*Math.min(290,Math.abs(x-W/2)+80);y-=(1-slide)*70}
 x+=Math.sin(e.age*(e.boss?2.45:2)+e.phase)*(e.boss?63:5);
 y+=Math.cos(e.age*3+e.phase)*1.65;
 const top=y-h,lip=p.y-p.h*.395;
 const cc=x+(e.type===2?-.028:e.type===1?-.014:0)*h;
 return {x,y,top,h,cc,head:top+.132*h,lip,bottom:e.box?lip:y,flashX:x+[0,.002,-.12][e.type]*h,flashY:top+[.234,.40,.19][e.type]*h};
}
function pick(x,y){
 let nearest=null,dist=Infinity;
 for(const e of g.active){
  if(e.dead||e.age<.08)continue;
  const p=pose(e),b=p.h,dx=Math.abs(p.cc-x);
  if(p.bottom<=p.top+.06*b||y<p.top-22||y>p.bottom+15||dx>b*(e.boss?.22:.206)+18)continue;
  const head=Math.hypot(dx*.95,y-p.head)<b*.115+(fine?5:15);
  const d=dx+.26*Math.abs(p.top+.33*b-y);
  if(d<dist){nearest={e,p,head};dist=d}
 }
 return nearest;
}
function label(x,y,text,color='#ffe7a9',size=28){g.labels.push({x:x/W,y,text,color,size,age:0})}
function burst(x,y,n,speed,hot=false){
 for(let i=0;i<n&&g.particles.length<230;i++){
  const a=rand(-PI,PI),v=rand(.12,1)*speed;
  g.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,size:rand(1.6,hot?6:3.8),life:rand(.17,hot?.74:.38),hot})
 }
}
function strike(e,damage,head=false){
 if(e.dead)return;
 const p=pose(e);e.hp-=damage;e.flinch=.16;
 burst(p.cc,p.top+p.h*(head?.115:.31),head?14:7,165);
 if(e.hp>0){FX.play(head?'head':'hit');if(head)label(p.cc,p.top-30,'精准命中','#ffdd82',26);return}
 e.dead=.001;g.kills++;g.frags++;
 if(head)g.heads++;
 g.chain=g.t-g.lastKill<2.2?Math.min(9,g.chain+1):1;g.lastKill=g.t;
 const points=[100,200,1200][e.type]+(head?75:0)+(g.chain-1)*25;
 g.score+=points;
 if(g.score>best){best=g.score;save('best',best)}
 label(p.cc,p.top-8,(head?'爆头 ':'')+'+'+points,head?'#ffdd62':'#fff4c8',head?36:31);
 FX.play(head?'head':'hit');hud();
}
function explode(x,y,global=false){
 FX.play('boom');g.shake=14;g.flash=.26;
 g.blasts.push({x,y,age:0,r:global?295:205});burst(x,y,65,570,true);
 for(let e of g.active){
  if(e.dead)continue;
  const p=pose(e);
  const d=Math.hypot((p.x-x)*1440/W,(p.y-.24*p.h-y)*.7);
  if(global||d<342){strike(e,global?10:8);if(global&&d>185){g.blasts.push({x:p.x,y:p.y-.16*p.h,age:0,r:130});burst(p.x,p.y-.2*p.h,19,350,true)}}
 }
}
function shoot(){
 if(!g||mode!=='play'||g.ending||g.transition||g.delay>.001||g.reload>0||g.swap>.1||g.grenade>0)return;
 if(g.covering){g.covering=false;hud()}
 const gun=guns[g.gun];if(!g.ammo[g.gun])return reload();
 g.ammo[g.gun]--;g.delay=gun.delay;g.recoil=1;g.shake=[3.8,3.1,7.5][g.gun];g.shots++;
 FX.play(gun.fx);
 const x=g.x,y=g.y,t=pick(x,y+20*g.duck),item=(p,w)=>p&&Math.abs(x-p.x*W)<w&&y>p.y-p.h-12&&y<p.y+12;
 if(item(g.med,60)){
  g.hits++;
  if(g.hp<100){let heal=Math.min(100-g.hp,35);g.hp+=heal;label(x,y-55,'生命 +'+heal,'#a1ffc3');g.med=null;FX.play('heal')}
  else if(g.t-g.kicked>.85){label(x,y-65,'生命已满','#a1ffc3');g.kicked=g.t}
 }else if(item(g.barrel,48)){
  g.hits++;let b=g.barrel;g.barrel=null;explode(b.x*W,b.y-58);
 }else if(t){
  g.hit=.17;g.lastHS=t.head;g.hits++;
  strike(t.e,gun.damage*(t.head?2.1:1),t.head)
 }else burst(x,y,6,210);
 if(!g.ammo[g.gun])reload();
 hud();
}
function reload(){
 if(mode!=='play'||g.ending||g.reload||g.transition||g.ammo[g.gun]===guns[g.gun].cap)return;
 g.reload=guns[g.gun].reload;FX.play('reload');hud();
}
function swap(k){
 if(mode!=='play'||g.ending||g.transition||g.gun===k)return;
 g.gun=k??(g.gun+1)%3;g.reload=0;g.swap=.28;g.recoil=0;g.delay=.18;FX.play('switch');hud();
 if(!g.ammo[g.gun])reload()
}
function cover(){
 if(mode!=='play'||g.ending||g.transition)return;
 firing=null;g.covering=!g.covering;
 FX.play('cover');if(g.covering)reload();hud()
}
function grenade(){
 if(mode!=='play'||g.ending||g.transition||g.nades<1||g.grenade>0)return;
 if(!g.active.some(e=>!e.dead)){toast('等待敌人出现',800);return}
 g.nades--;g.grenade=.57;g.covering=false;FX.play('switch');hud()
}
for(let [id,fn] of [['cover',cover],['bomb',grenade],['mag',reload],['swap',()=>swap()]]){
 const b=$(id);b.onpointerdown=e=>{e.preventDefault();FX.unlock();fn()};b.onclick=e=>{if(!e.detail)fn()};
}
function aim(e){
 const r=frame.getBoundingClientRect();
 g.x=clamp(W*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width),0,W);
 g.y=clamp(H*(rotated?(r.right-e.clientX)/r.width:(e.clientY-r.top)/r.height),0,H);
}
canvas.onpointerdown=e=>{
 if(mode!=='play'||firing!==null)return;
 if(e.button===2){cover();return}
 if(e.button!==0)return;
 e.preventDefault();FX.unlock();firing=e.pointerId;canvas.setPointerCapture(e.pointerId);aim(e);shoot()
};
canvas.onpointermove=e=>{if(mode==='play'&&(firing===e.pointerId||(firing===null&&e.pointerType==='mouse')))aim(e)};
const release=e=>{if(e.pointerId===firing)firing=null};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release;
window.oncontextmenu=e=>e.preventDefault();
window.onkeydown=e=>{
 if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
 const key=e.code;
 if(key==='Escape'||key==='KeyP'){if(modal)back();else pause();return}
 if(mode==='menu'&&!modal&&key==='Enter'&&document.activeElement===document.body){FX.unlock();begin(0);return}
 if(mode!=='play')return;
 const fn={Space:cover,KeyG:grenade,KeyR:reload,KeyQ:()=>swap(),Digit1:()=>swap(0),Digit2:()=>swap(1),Digit3:()=>swap(2)}[key];
 if(fn){e.preventDefault();fn()}
};
function attack(e){
 const p=pose(e);e.flash=.13;e.shoots++;e.aim=e.wait*(e.boss?.88:1);
 FX.play('enemy');
 const blocked=g.covering;
 g.traces.push({x:p.flashX,y:p.flashY,ex:rand(W*.29,W*.71),ey:blocked?600:rand(640,820),life:.145});
 if(!blocked){
  g.injury=.43;g.shake=9;g.hp=Math.max(0,g.hp-[9,14,16][e.type]);hud();FX.play('hurt');
  if(!g.hp){g.ending=.68;firing=null}
 }else{burst(W*.5,600,14,360);g.shake=4}
 if(e.box&&e.shoots%2===0)e.hide=.98
}
function update(dt){
 g.t+=dt;g.age+=dt;
 for(let k of ['delay','swap','hit','injury','flash','banner'])g[k]=Math.max(0,g[k]-dt);
 g.recoil=Math.max(0,g.recoil-5.4*dt);g.shake=Math.max(0,g.shake-36*dt);
 g.duck=mix(g.duck,g.covering?1:0,1-Math.exp(-dt*15));
 g.ax=mix(g.ax,g.x/W,1-Math.exp(-dt*12));g.ay=mix(g.ay,g.y/H-.5,1-Math.exp(-dt*12));
 if(g.reload>0){
  g.reload=Math.max(0,g.reload-dt);
  if(!g.reload){g.ammo[g.gun]=guns[g.gun].cap;FX.play('switch');hud()}
 }
 if(g.ending>0){
  g.ending-=dt;
  if(g.ending<=0)end(false);return
 }
 if(g.transition>0){
  g.transition-=dt;
  if(g.transition<=0){
   if(g.wave===2){end(true);return}
   g.wave++;buildWave()
  }
 }else{
  g.next-=dt;
  if(g.next<=0&&g.queue.length&&g.active.length<Math.min(5,3+g.level+Math.floor(g.wave/2)))spawn();
  if(firing!==null)shoot();
  if(g.grenade>0){g.grenade=Math.max(0,g.grenade-dt);if(!g.grenade)explode(W*.5,486,true)}
 }
 for(let e of g.active){
  e.age+=dt;e.flinch=Math.max(0,e.flinch-dt);e.flash=Math.max(0,e.flash-dt);
  if(e.dead){e.dead+=dt;continue}
  if(e.hide>0){e.hide=Math.max(0,e.hide-dt);continue}
  if(e.age<.55||g.ending)continue;
  if(e.aim>.55&&e.aim-dt<=.55&&!g.covering)FX.play('warn');
  e.aim-=dt;
  if(e.aim<=0)attack(e);
 }
 g.active=g.active.filter(e=>e.dead<.48);
 if(!g.transition&&!g.queue.length&&!g.active.length&&!g.grenade){g.transition=1.55;firing=null;g.covering=false;hud();FX.play('heal')}
 g.labels=g.labels.filter(p=>(p.age+=dt)<.84);
 g.traces=g.traces.filter(p=>(p.life-=dt)>0);
 g.blasts=g.blasts.filter(p=>(p.age+=dt)<.63);
 g.particles=g.particles.filter(p=>{p.x+=dt*p.vx;p.vy+=dt*530;p.y+=dt*p.vy;return (p.life-=dt)>0})
}
function line(x,y,xx,yy,color,width=1){
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
}
function round(x,y,r,color,lw=0,a=0,b=tau){
 ctx.beginPath();ctx.arc(x,y,r,a,b);
 if(lw){ctx.lineWidth=lw;ctx.strokeStyle=color;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
}
function text(str,x,y,size,color='#ffe8b0',serif=false){
 ctx.save();ctx.font='bold '+size+'px '+(serif?'"Noto Serif CJK SC",serif':'system-ui,sans-serif');
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#060603';ctx.shadowBlur=5;
 ctx.lineWidth=3;ctx.strokeStyle='#071116b8';ctx.strokeText(str,x,y);ctx.fillStyle=color;ctx.fillText(str,x,y);ctx.restore()
}
function glow(x,y,r,color){
 const m=ctx.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,color);m.addColorStop(1,'rgba(250,91,16,0)');ctx.fillStyle=m;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function flame(x,y,r,time){
 ctx.save();ctx.translate(x,y);ctx.rotate(time*11);ctx.globalCompositeOperation='lighter';
 glow(0,0,r*1.5,'#ff8333d0');
 for(let k=0;k<2;k++){
  ctx.beginPath();
  for(let j=0;j<22;j++){
   const a=j*tau/22,len=(j%2?.16:.5+.52*Math.sin(j*89+time))*r;
   ctx.lineTo(Math.cos(a)*len,Math.sin(a)*len)
  }
  ctx.closePath();ctx.fillStyle=k?'#ffefae':'#ff9a34';ctx.fill();ctx.scale(.68,.68);ctx.rotate(.45)
 }
 round(0,0,r*.19,'#ffffde');ctx.restore()
}
function weather(time,menu){
 ctx.save();ctx.lineWidth=1;
 if((menu||g.level!==2)&&(!calm||!menu)){
  ctx.beginPath();
  for(let a of rain){
   let len=a[2],y=((a[1]*920+time*(620+a[3]*500))%920)-70,x=(a[0]*W-.18*y+W)%W;
   ctx.moveTo(x,y);ctx.lineTo(x-len*.18,y+len)
  }
  ctx.strokeStyle=menu?'#cbf5ff23':'#d9f9ff2c';ctx.stroke()
 }
 ctx.globalCompositeOperation='lighter';
 if(!calm)for(let a of sparks){
  let phase=(a[1]+time*(.09+a[2]*.025))%1;
  let x=a[0]*W+Math.cos(time*1.8+a[3])*14+phase*82,y=870-phase*(menu?890:840);
  let alpha=Math.sin(phase*PI)*(.68+.32*Math.sin(time*4+a[3]));
  ctx.globalAlpha=alpha*(menu?.92:.65);
  line(x,y,x+2.1*a[2],y-2.55*a[2],a[2]>1.36?'#ff8d3b':'#ed4516',a[2]);
  if(a[2]>1.55)glow(x,y,6*a[2],'#ff571a70')
 }
 ctx.restore()
}
function shadow(x,y,w){
 ctx.save();ctx.translate(x,y);ctx.scale(1,.17);
 const c=ctx.createRadialGradient(0,0,0,0,0,w*.77);c.addColorStop(0,'#020607de');c.addColorStop(.56,'#09080090');c.addColorStop(1,'#00000000');
 round(0,0,w*.77,c);ctx.restore()
}
function crate(p){
 let x=p.x*W,h=p.h*.44,w=h*1.21,y=p.y+.045*p.h;
 shadow(x,y,w*1.04);ctx.drawImage(items[0],x-w/2,y-h,w,h)
}
function prop(p,i){
 const x=p.x*W,h=p.h,w=h*items[i].width/items[i].height,y=p.y;
 shadow(x,y,w);
 if(i===2){
 ctx.save();ctx.shadowBlur=14;ctx.shadowColor='#3fffa7';ctx.drawImage(items[2],x-w/2,y-h,w,h);ctx.restore();
 const cy=y-h-19+Math.sin(g.t*4)*4;
 round(x,cy,17,'#073527ea');round(x,cy,16,'#89ffc2',2);
 line(x-9,cy,x+9,cy,'#c5ffdb',5);line(x,cy-9,x,cy+9,'#c5ffdb',5)
 }else ctx.drawImage(items[i],x-w/2,y-h,w,h);
}
function drawEnemy(e){
 const p=pose(e),a=sprites[e.type],w=p.h*a.width/a.height;
 ctx.save();
 if(e.box){ctx.beginPath();ctx.rect(p.x-w,0,w*2,p.lip+4);ctx.clip()}
 if(!e.box)shadow(p.x,p.y-4,w*1.06);
 ctx.save();ctx.translate(p.x,p.y);
 if(e.dead){
  const f=clamp(e.dead/.48,0,1);ctx.globalAlpha=1-f*f;
  ctx.translate(-e.dir*28*f,70*f*f);ctx.rotate(-e.dir*f*f*1.25)
 }else if(e.flinch){ctx.rotate(-e.dir*.058*e.flinch/.16)}
 if(e.flinch>.095)ctx.filter='brightness(1.65) sepia(.35)';
 ctx.drawImage(a,-w*.5,-p.h,w,p.h);ctx.restore();
 if(e.flash>0&&!e.dead)flame(p.flashX,p.flashY,e.type===1?76:57,g.t);
 ctx.restore();
 if(e.dead||e.age<.34||e.hide>.2)return;
 let x=p.cc,y=p.top-32;
 let urgent=e.aim<.8;
 if(e.boss){
  const cx=W/2,cy=144;
  ctx.fillStyle='#071418d9';ctx.fillRect(cx-166,cy-20,332,43);
  ctx.fillStyle='#a32616';ctx.fillRect(cx-163,cy+15,326*e.hp/e.max,6);
  text('指挥官',cx,cy-2,25);
 }else if(e.max>3||e.hp<e.max){
  ctx.fillStyle='#140f0bc7';ctx.fillRect(x-39,y+17,78,8);
  ctx.fillStyle=e.type===1?'#ffac41':'#f95635';ctx.fillRect(x-38,y+18,76*e.hp/e.max,6)
 }
 round(x,y,17,'#130e0ac9');round(x,y,16,'#ffc99b8c',2);
 round(x,y,16,urgent?'#ff3d22':'#ffb85f',4,-PI*.5,-PI*.5+tau*(1-e.aim/e.wait));
 if(urgent){
  glow(x,y,42,'#ff371ddc');text('!',x,y,22,'#fffbe1')
 }else{
  ctx.fillStyle='#ffdb9e';ctx.beginPath();ctx.moveTo(x-7,y-2);ctx.lineTo(x+7,y-2);ctx.lineTo(x,y+6);ctx.fill()
 }
}
function special(){
 for(const b of g.blasts){
  const f=b.age/.63;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-f)**2;
  glow(b.x,b.y,b.r*1.65,'#ff7818');round(b.x,b.y,b.r*out(f),'#ffb447',3*(1-f));
  for(let i=0;i<9;i++){
   let a=i*2.4,r=b.r*(.13+f*.29),x=b.x+Math.sin(a)*r,y=b.y+Math.cos(a)*r-f*105;
   glow(x,y,b.r*(.7-.28*f),i%2?'#ffdd63':'#ff5918')
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.sin(PI*f)*.62;
  for(let k=0;k<7;k++){
   const x=b.x+Math.cos(k*16)*b.r*.5*f,y=b.y-b.r*f*(.18+k*.15);
   const rad=b.r*(.18+f*.33),smoke=ctx.createRadialGradient(x,y,0,x,y,rad);
   smoke.addColorStop(0,k%2?'#251f1b':'#704529');smoke.addColorStop(.43,'#514136ab');smoke.addColorStop(1,'#50382300');
   ctx.fillStyle=smoke;ctx.fillRect(x-rad,y-rad,2*rad,2*rad);
  }
  ctx.restore()
 }
 for(let t of g.traces){
  line(t.x,t.y,t.ex,t.ey,'#ff5c2452',9);line(t.x,t.y,t.ex,t.ey,'#ffefafc9',2.5)
 }
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(const p of g.particles){
  ctx.globalAlpha=clamp(p.life*5,0,1);line(p.x,p.y,p.x-p.vx*.036,p.y-p.vy*.036,p.hot?'#ff8724':'#ffdf90',p.size)
 }
 ctx.restore();
}
function crosshair(){
 const x=g.x,y=g.y,spread=g.recoil*9;
 const locked=!!pick(x,y+20*g.duck);
 ctx.save();ctx.translate(x,y);
 const color=locked?'#ffcf6e':'#fff9eb';
 ctx.shadowBlur=3;ctx.shadowColor='#000';
 if(g.gun===2){round(0,0,52,'#131917b3',2);round(0,0,50,'#dcc89595',1)}
 round(0,0,17+spread,'#080e11ba',3);round(0,0,17+spread,color,1.6);
 round(0,0,2.7,color);
 for(let i=0;i<4;i++){
  ctx.rotate(PI/2);line(7+spread,0,27+spread,0,'#0a1419',4);line(7+spread,0,27+spread,0,color,2);
  if(g.hit)line(15,15,25,25,g.lastHS?'#ffca31':'#f74c2b',4)
 }
 ctx.restore()
}
function banner(main,sub,alpha){
 ctx.save();ctx.globalAlpha=clamp(alpha,0,1);
 const x=W/2,y=H*.417,gradient=ctx.createLinearGradient(x-350,0,x+350,0);
 for(let [v,c] of [[0,'#050d1000'],[.25,'#050d10cf'],[.75,'#050d10cf'],[1,'#050d1000']])gradient.addColorStop(v,c);
 ctx.fillStyle=gradient;ctx.fillRect(x-350,y-75,700,150);
 text(main,x,y-19,47,'#fff0c7',true);text(sub,x,y+36,26,'#f4d299');
 ctx.restore()
}
function drawWorld(){
 ctx.save();
 const shake=calm?0:g.shake;
 ctx.translate(rand(-shake,shake),rand(-shake,shake)+g.duck*-20);
 const zoom=1.045+.066*g.wave+.015*Math.min(g.age/15,1)+.07*out(1-g.transition/1.55)*(g.transition>0);
 const w=Math.max(W,1440)*zoom,h=Math.max(810,W/1440*810)*zoom;
 const dx=(W-w)*.5+(g.ax-.5)*-24,dy=(H-h)*.55+g.ay*-18;
 ctx.drawImage(assets[levels[g.level].img],dx,dy,w,h);
 ctx.fillStyle='rgba(1,14,23,.12)';ctx.fillRect(-30,-30,W+60,H+60);
 const sorted=[...g.active].sort((a,b)=>g.slots[a.slot].y-g.slots[b.slot].y);
 for(const e of sorted)drawEnemy(e);
 for(let p of g.slots)if(p.box)crate(p);
 if(g.barrel)prop(g.barrel,1);if(g.med)prop(g.med,2);
 special();weather(g.t,false);ctx.restore();
 if(g.duck>.02){
  const y=H-g.duck*329;
  ctx.save();
  for(let i=0;i<=W/399;i++)ctx.drawImage(items[0],i*399-14,y-16,427,457);
  ctx.fillStyle='#09172565';ctx.fillRect(0,y+1,W,H-y);
  ctx.restore();
 }
 const q=g.recoil*g.recoil,r=g.reload>0?1-g.reload/guns[g.gun].reload:0;
 const drop=Math.sin(r*PI)+Math.sin(g.swap/.28*PI)+g.duck+Math.sin(g.grenade/.57*PI);
 const mx=W*(.572+.102*g.ax)+Math.cos(g.t*1.8)*2-7*q;
 const my=532+(g.gun?-18:0)+g.ay*42+Math.sin(g.t*2.72)*3+282*drop-37*q;
 ctx.save();ctx.translate(mx,my);ctx.rotate(-.15*q+.36*drop);
 window.drawHand(ctx,g.gun,{kick:q,reload:r,time:g.t});ctx.restore();
 if(q>.28)flame(mx-8,my-6,135*q,g.t);
 if(g.grenade){
  const t=1-g.grenade/.57;
  const x=mix(.28,.5,t)*W,y=mix(756,477,t)-272*Math.sin(t*PI);
  round(x,y,22-t*14,'#21301a');round(x,y,22-t*14,'#c9ac6c',2);glow(x,y,47,'#ffc05169')
 }
 ctx.save();
 if(g.flash){ctx.fillStyle='rgba(255,199,121,'+g.flash+')';ctx.fillRect(0,0,W,H)}
 if(g.injury||g.hp<30){
  const v=ctx.createRadialGradient(W/2,H/2,160,W/2,H/2,W*.57);
  const alpha=Math.min(1,2.8*g.injury+(g.hp<30?.32+.12*Math.cos(g.t*4):0));
  v.addColorStop(0,'rgba(182,12,0,0)');v.addColorStop(1,'rgba(182,12,0,'+alpha+')');
  ctx.fillStyle=v;ctx.fillRect(0,0,W,H)
 }
 ctx.restore();
 for(let l of g.labels){
  ctx.save();ctx.globalAlpha=clamp((.84-l.age)*3,0,1);
  text(l.text,l.x*W,l.y-66*out(l.age),l.size,l.color);ctx.restore()
 }
 if(g.t-g.lastKill<2.2&&g.chain>1)text('连击 × '+g.chain,W*.104,150,32,'#ffd97c');
 if(!g.covering&&!g.transition&&!g.grenade)crosshair();
 if(g.covering)text('掩护中  ·  点击战场探身开火',W/2,557,27,'#ffe6a8');
 if(g.reload>0){
  ctx.fillStyle='#031116aa';ctx.fillRect(W/2-88,623,176,9);
  ctx.fillStyle='#ffdf94';ctx.fillRect(W/2-87,624,r*174,7);
  text('正在换弹',W/2,598,25)
 }
 if(g.banner>0)banner(levels[g.level].name+'  ·  第 '+(g.wave+1)+' 波',levels[g.level].intro,g.banner*2.2);
 else if(g.transition>0)banner(g.wave<2?'街区肃清':'任务完成',g.wave<2?'正在向前推进':'本关得分  '+(g.score-g.startScore),g.transition*2.1);
 else if(g.level===0&&g.wave===0&&g.age<7.5&&!g.covering&&!g.reload)text(g.kills?'红圈蓄满前，点击掩护':'点敌人开火  ·  按住拖动连射',W/2,719,25,'#fff4d1')
}
let last=performance.now();
function tick(t){
 const elapsed=(t-last)/1000;
 if((mode==='menu'&&elapsed<.03)||(mode!=='menu'&&mode!=='play'&&elapsed<.15)){requestAnimationFrame(tick);return}
 const dt=clamp(elapsed,0,.16);last=t;clock+=dt;
 ctx.setTransform(scaleX,0,0,scaleY,0,0);ctx.clearRect(0,0,W,H);
 if(mode==='menu')weather(clock,true);
 else{
  if(mode==='play'){
   const steps=Math.max(1,Math.ceil(dt/.034));
   for(let n=0;n<steps&&mode==='play';n++)update(dt/steps)
  }
  drawWorld()
 }
 requestAnimationFrame(tick)
}
soundIcon();home();prepare();requestAnimationFrame(tick);
})();
