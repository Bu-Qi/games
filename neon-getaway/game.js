import {castViewer} from './cast.js?v=3'
import {compatibility} from './compat.js'
import {makeImpact} from './impact.js?v=3'
import * as T from './three.module.js'
import {makeCar} from './vehicles.js?v=3'
import {makeCity} from './city.js'
import {makeSky} from './sky.js'
import {makePerson} from './people.js?v=3'
import {makeTraffic} from './traffic.js?v=2'
import {drawMap,route} from './radar.js'
import {makeEffects} from './effects.js'
import {icon} from './icons.js'
import {nightlife} from './night.js?v=3'

const $=id=>document.getElementById(id), {PI,sin,cos,abs,max,min,hypot,atan2,exp}=Math
const clamp=(x,l,h)=>max(l,min(h,x)), dst=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const delta=(a,b)=>atan2(sin(b-a),cos(b-a)), bearing=(a,b)=>atan2(a.x-b.x,a.z-b.z)
const pt=(x,z,name,color='#ffda62')=>({x,z,name,color})
const club=pt(-184,148,'绯绒夜店','#ff6189'), garage=pt(55,170,'漂移车行','#54ffe5'),hotel=pt(230,41,'月升酒店'),dock=pt(-161,-167,'西港仓库'),casino=pt(-40,-10,'金棕榈赌场')
const fmt=n=>'$'+n.toLocaleString('en-US'),val=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v}
let S={money:600,sound:true,done:0,engine:0,shield:0,color:0xff1e39,found:[],story:{},quality:1,ending:'',best:0}
const key='neon-getaway.bay.v1'
try{Object.assign(S,JSON.parse(localStorage.getItem(key))||{})}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{}}
const fx=makeEffects(),fm=$('fm'), sfx=name=>{if(S.sound)fx.hit(name)}
let screen='home',track='radio',volume=.32,ready=false
function music(which=track,vol=volume,restart=false){
 if(track!==which){track=which;fm.src='./'+which+'.mp3'}
 else if(restart)fm.currentTime=0
 volume=vol;fm.volume=vol
 if(!S.sound||document.hidden){fm.pause();return}
 fm.play().catch(()=>{})
}
function sound(toggle=false){
 if(toggle)S.sound=!S.sound
 $('audio').innerHTML=icon(S.sound?'sound':'mute')
 fx.enable(S.sound&&!document.hidden);music();save()
}
let cast
const hud=$('hud'),home=$('home'),sheet=$('sheet'),cinema=$('cinema')
function go(where){
 $('damage').style.opacity=0;screen=where;$('cast').hidden=where!=='cast';home.hidden=where!=='home';hud.hidden=where!=='play';cinema.hidden=where!=='night'
 sheet.hidden=true;sheet.innerHTML='';clearControls()
 fx.update(t,false,0,false,false,0)
}
function play(){go('play');music('radio',.32);if(life<=0)life=100;updateUI()}
function backHome(){go('home');music('radio',.24);valStart()}
function close(){sheet.hidden=true;sheet.innerHTML='';clearControls()}
function page(kicker,title,desc,entries,extra=''){
 clearControls();sheet.hidden=false;fx.update(t,false,0,false,false,0)
 sheet.innerHTML='<article class="card"><small>'+kicker+'</small><h2>'+title+'</h2><p>'+desc+'</p>'+extra+'<div class="choices"></div></article>'
 const parent=sheet.querySelector('.choices')
 for(const [label,act,kind=''] of entries){
  const btn=document.createElement('button');btn.innerHTML=label;btn.className=kind
  btn.onclick=()=>{sfx('click');act()};parent.appendChild(btn)
 }
}
let lastToast='',toastUntil=0
function toast(msg,dur=2.6){lastToast=msg;toastUntil=t+dur;$('toasts').innerHTML='<span>'+msg+'</span>'}
const valStart=()=>val('startText',S.done>=5?'重返浮光湾':S.done||job?'继续故事':'开始游戏')
function full(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});else page('DISPLAY','手机全屏','在浏览器的分享菜单中添加到主屏幕，然后从桌面图标启动。',[['知道了',close,'primary']])}
const keys={},touch={},stick={x:0,y:0};let fingers={},drag=null,joy=null
function clearControls(){
 for(const k in keys)keys[k]=false
 for(const k in touch)touch[k]=false
 jabQueued=false;drag=joy=null;stick.x=stick.y=0;fingers={};$('dot').style.transform=''
 document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))
}
for(const b of document.querySelectorAll('[data-icon]'))b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon))
for(const b of document.querySelectorAll('[data-hold]')){
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch[b.dataset.hold]=true;if(b.dataset.hold==='punch')jabQueued=true;b.classList.add('on');fingers[e.pointerId]=b}
}
function moveStick(e){const rect=$('joystick').getBoundingClientRect(),r=rect.width*.35,dx=e.clientX-rect.x-rect.width/2,dy=e.clientY-rect.y-rect.height/2,d=max(r,hypot(dx,dy));stick.x=dx/d;stick.y=-dy/d;$('dot').style.transform='translate('+stick.x*r+'px,'+-stick.y*r+'px)'}
$('joystick').onpointerdown=e=>{joy=e.pointerId;moveStick(e)}
$('pan').onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY}}
window.addEventListener('pointermove',e=>{
 if(joy===e.pointerId)moveStick(e)
 if(drag?.id===e.pointerId){yaw-=(e.clientX-drag.x)*.007;lift=clamp(lift+(e.clientY-drag.y)*.008,-.14,.65);drag.x=e.clientX;drag.y=e.clientY;look=1.5}
})
function up(e){
 if(drag?.id===e.pointerId)drag=null
 if(joy===e.pointerId){joy=null;stick.x=stick.y=0;$('dot').style.transform=''}
 const b=fingers[e.pointerId];if(b){b.classList.remove('on');touch[b.dataset.hold]=false;delete fingers[e.pointerId]}
}
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,up)
document.oncontextmenu=e=>e.preventDefault()
const commands={KeyF:ride,KeyE:interact,KeyM:map,KeyP:phone,KeyQ:boost,ShiftLeft:boost,Escape:pause}
window.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(!sheet.hidden){if(e.code==='Escape')sheet.querySelector('.choices button:last-child')?.click();return}
 if(screen==='cast'){cast.key(e.code);return}
 if(screen==='night'){story.key(e.code);return}
 if(screen!=='play')return
 keys[e.code]=true;if(commands[e.code])commands[e.code]()
})
window.addEventListener('keyup',e=>keys[e.code]=false)
window.addEventListener('blur',clearControls)
document.addEventListener('visibilitychange',()=>{clearControls();if(document.hidden&&screen==='play'&&sheet.hidden)pause();fx.enable(!document.hidden&&S.sound);music()})

let ren,scene,cam,city,sky,traffic,hero,own,van,story,goal,chevrons,shine
let t=0,yaw=0,lift=0,look=0,car=null,life=100,tank=1,surge=0,red=0,bump=0,job=null,stage=0,clock=0,waypoint=null,heat=0,evade=0,contact=0,hit=0,crash=0,refresh=-1,lastFrame=0
let jabQueued=false,move=0,steer=0,accel=false,brake=false,slip=false,tilt=0,recovery=0
const parked=[],loot=[],cops=[],rivals=[],stash=[]
const p={x:246,z:114,a:0,v:0}
const colors=[0xff1e39,0xffb926,0x31ecd5,0x734ae4,0xf9e6d3,0x202437]
function size(){
 if(!ren)return
 let ar=innerWidth/innerHeight
 ren.setPixelRatio(min(devicePixelRatio,S.quality===1?1.55:1,Math.sqrt((S.quality===1?1700000:630000)/(innerWidth*innerHeight))))
 ren.setSize(innerWidth,innerHeight,false);if(!cam)return;cam.aspect=ar;cam.fov=ar<1?70:60;cam.updateProjectionMatrix()
}
window.addEventListener('resize',size)
function prop(mesh,x,z,a=0){mesh.position.set(x,.035,z);mesh.rotation.y=a;scene.add(mesh);return mesh}
function vehicle(type,color,x,z,a=0){
 let mesh=prop(makeCar(T,type,color),x,z,a)
 let c={type,color,x,z,a,mesh,v:0};parked.push(c);return c
}
function renderer(){
 if(!ren){
 const canvas=$('world')
 let gl=null
 try{
  const opt={antialias:true,alpha:false,powerPreference:'high-performance'}
  gl=canvas.getContext('webgl2',opt)||canvas.getContext('webgl',opt)
  if(gl)ren=new T.WebGLRenderer({...opt,canvas,context:gl})
 }catch{}
 if(!ren){
  let fallback=canvas
  if(gl){fallback=canvas.cloneNode(false);canvas.replaceWith(fallback)}
  ren=compatibility(fallback,()=>({city,t,yaw,car,p,traffic,parked,cops,rivals,hit,move,loot,g:target(),chevrons,slowmo,red,blood:S.blood!==false}))
  hud.classList.add('flat')
 }
 }
}
function init(){
 if(ready)return true
 renderer()
 scene=new T.Scene();scene.fog=new T.Fog(0xe593aa,72,292)
 cam=new T.PerspectiveCamera(62,1,.075,720);size()
 const sun=new T.DirectionalLight(0xffd8bd,2.45);sun.position.set(40,70,-80)
 scene.add(new T.HemisphereLight(0xffeeff,0x9683a7,2.03),sun)
 sky=ren.flat?()=>{}:makeSky(T,scene);city=makeCity(T,scene);hero=prop(makePerson(T,'hero'),p.x,p.z)
 own=vehicle('sport',S.color,246,114);own.mine=true
 van=vehicle('van',0x37bdae,-86,-126,PI);van.special=true
 for(const [type,x,z,a,i]of [
 ['muscle',232,53,PI,1],['sedan',247,-32,0,4],['taxi',200,167,-PI/2,1],['van',128,73,PI/2,2],['sport',87,121,0,3],['sedan',-14,-7,PI/2,4],['taxi',-89,46,PI,1],['sport',-186,153,PI/2,2],['sedan',-244,43,0,4],['muscle',-168,-133,PI,3],['van',-123,-233,-PI/2,1],['muscle',40,-166,PI/2,0],['sedan',87,-43,0,2],['taxi',186,-86,-PI/2,1],['van',-50,234,PI/2,4]] )vehicle(type,colors[i],x,z,a)
 traffic=makeTraffic(T,scene,makeCar,makePerson)
 for(let i=0;i<3;i++){let mesh=prop(makeCar(T,'police',0xffffff),0,0);mesh.visible=false;cops.push({mesh,active:false})}
 for(let i=0;i<3;i++){let mesh=prop(makePerson(T,'rival',i),0,0);mesh.visible=false;rivals.push({mesh,hp:0})}
 makeMarkers();impact=makeImpact(T,scene)
 story=nightlife({T,makePerson,ren,S,save,page,close,exit:exitNight,fx:sfx,music,cinema,radio:fm,returnLabel:()=>sourceScreen==='home'?'回到标题页':'回到街头'})
 ready=true;board(own);return true
}
function makeMarkers(){
 const solid=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,side:T.DoubleSide,depthWrite:opacity===1})
 goal=new T.Group();scene.add(goal)
 const ring=new T.Mesh(new T.RingGeometry(3.5,3.85,44),solid(0xffd65e,.95));ring.rotation.x=-PI/2;goal.add(ring)
 const col=new T.Mesh(new T.CylinderGeometry(3.7,3.7,2.4,32,1,true),solid(0xffbe3c,.19));col.position.y=1.2;goal.add(col)
 shine=new T.Mesh(new T.OctahedronGeometry(.85),solid(0xffe780));shine.scale.y=1.5;goal.add(shine)
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-1,0,.85,0,0,-.2,0,0,-.65, -1,0,.85,0,0,-.65,-1,0,.4, 1,0,.85,0,0,-.2,0,0,-.65,1,0,.85,0,0,-.65,1,0,.4],3))
 chevrons=Array.from({length:7},()=>prop(new T.Mesh(geo,solid(0xffdf6c,.78)),0,0))
 for(const [x,z]of [[246,18],[144,86],[84,-115],[-24,-166],[-228,-221],[-240,116],[-100,245],[59,154],[269,-145],[2,49],[158,212],[-156,-37]]){
  let id=stash.length;stash.push([x,z]);if(S.found.includes(id))continue
  let mesh=prop(new T.Group(),x,z)
  for(const [w,h,d,y,c]of [[1.1,.66,.33,0,0x113239],[.94,.44,.35,.02,0x28e695],[.16,.7,.37,0,0xffffb0],[.46,.19,.16,.40,0x152632]]){
   let part=new T.Mesh(new T.BoxGeometry(w,h,d),solid(c));part.position.y=y;mesh.add(part)
  }
  loot.push({id,x,z,mesh})
 }
}
function board(c){
 if(traffic.traffic.includes(c))traffic.remove(c)
 const ix=parked.indexOf(c);if(ix>=0)parked.splice(ix,1)
 car=c;hero.visible=false;Object.assign(p,{x:c.x,z:c.z,a:c.a,v:c.v||0});yaw=p.a;lift=look=steer=move=0;clearControls()
}
function nearest(){
 let best=4.9,candidate=null
 for(const c of [...parked,...traffic.traffic]){const d=dst(p,c);if(d<best&&abs(c.v||0)<5){candidate=c;best=d}}
 return candidate
}
function ride(){
 if(car){
  if(abs(p.v)>8){toast('先刹车，降到 28 km/h 以下再下车');return}
  const c=car;Object.assign(c,{x:p.x,z:p.z,a:p.a,v:0});parked.push(c);car=null;hero.visible=true;surge=p.v=0
  for(const n of [-1.95,1.95,3.1,-3.1]){let x=p.x+n*cos(p.a),z=p.z-n*sin(p.a);if(!wall(x,z,.45)){p.x=x;p.z=z;break}}
  yaw=p.a;clearControls();toast('左侧摇杆移动 · 滑动画面转身',2)
 }else{
  let c=nearest()
  if(!c){const v=parked.slice().sort((a,b)=>dst(a,p)-dst(b,p))[0];if(v){navigate(pt(v.x,v.z,'附近车辆'));toast('已标记最近的车 · 靠近后点上车')}return}
  board(c)
  if(!c.mine&&!c.taken){c.taken=true;wanted(c.special?2:1);toast('车辆被报失！警车正在赶来')}
 }
 sfx('door');updateUI()
}
function boost(){
 if(!car||tank<.34||surge>0)return
 tank-=.34;surge=1.6;sfx('boost')
}
function wall(x,z,r){
 return x< -256+r||x>290-r||z< -256+r||z>256-r||city.blocks.some(b=>abs(x-b.x)<b.w*.5+r&&abs(z-b.z)<b.d*.5+r)
}
function strike(amount){
 life=max(0,life-amount/(1+S.shield*.22));red=.68;bump=.24;sfx('crash')
}
function simulate(dt){
 const f=touch.up||keys.KeyW||keys.ArrowUp,b=touch.down||keys.KeyS||keys.ArrowDown
 const l=touch.left||keys.KeyA||keys.ArrowLeft,r=touch.right||keys.KeyD||keys.ArrowRight
 const side=(l?1:0)-(r?1:0),front=(f?1:0)-(b?1:0)
 let dx=0,dz=0
 crash-=dt;surge-=dt;tank=min(1,tank+dt*.066);red=max(0,red-dt*1.8);bump=max(0,bump-dt);look=max(0,look-dt)
 hit=max(0,hit-dt);brake=!!b;accel=!!f||surge>0
 if(car){
  steer+=(side-steer)*(1-exp(-dt*12))
  const base=({sport:34,sedan:26,taxi:26,van:23,muscle:32}[car.type]||27)+S.engine*2.8
  let top=base+(surge>0?16:0)
  if(p.x>251)top*=.61
  if(brake)p.v-=dt*(p.v>0?30:9)
  else if(accel)p.v+=dt*(p.v<0?26:(surge>0?31:13)+S.engine)
  else p.v*=exp(-dt*(abs(p.v)<2?3:.6))
  if(p.v>top)p.v=max(top,p.v-13*dt)
  p.v=max(-10,p.v)
  slip=abs(steer)>.59&&abs(p.v)>17
  if(slip)p.v*=exp(-dt*.32)
  const turn=steer*min(1,abs(p.v)/3.3)*(2.03-min(abs(p.v),30)*.022)*Math.sign(p.v)
  p.a+=turn*dt
  tilt+=(turn*.026-tilt)*min(1,dt*9)
  dx=-sin(p.a)*p.v*dt;dz=-cos(p.a)*p.v*dt
  const rot=(x,z)=>[-1.25,0,1.25].some(k=>wall(x+k*sin(p.a),z+k*cos(p.a),1))
  let blocked=false
  if(!rot(p.x+dx,p.z))p.x+=dx;else if(abs(dx)>.01)blocked=true
  if(!rot(p.x,p.z+dz))p.z+=dz;else if(abs(dz)>.01)blocked=true
  if(wall(p.x,p.z,1.1)||rot(p.x,p.z)){
   if(++recovery>5){const ox=80*Math.round(p.x/80),oz=80*Math.round(p.z/80)
    if(abs(ox-p.x)<abs(oz-p.z))p.x+=(ox-p.x)*.18;else p.z+=(oz-p.z)*.18}
  }else recovery=0
  for(const c of [...parked,...traffic.traffic]){
   let d=dst(c,p);if(d>=3.6)continue
   let x=p.x-c.x,z=p.z-c.z
   if(abs(x*cos(c.a)-z*sin(c.a))>2.2||abs(x*sin(c.a)+z*cos(c.a))>3.45)continue
   d=max(.01,d);const step=min(.56,max(.07,3.4-d))
   if(!rot(p.x+x/d*step,p.z+z/d*step)){p.x+=x/d*step;p.z+=z/d*step}
   if((sin(p.a)*x+cos(p.a)*z)*p.v>0)blocked=true
  }
  if(blocked){
   if(abs(p.v)>10&&crash<=0){strike(min(13,abs(p.v)*.34));crash=.9}
   p.v*=-.25
  }
  const m=car.mesh;m.position.set(p.x,.04,p.z);m.rotation.set(0,p.a,tilt,'YXZ');m.userData.update(t,p.v,steer,brake)
  Object.assign(car,{x:p.x,z:p.z,a:p.a})
 }else{
  if(keys.KeyQ)yaw+=dt*2.6;if(keys.KeyR)yaw-=dt*2.6
  const x=stick.x-side,y=stick.y+front,d=hypot(x,y)
  move+=(min(1,d)*6.8-move)*min(1,dt*17);p.v=0
  if(d>.05)p.a+=delta(p.a,yaw-atan2(x,y))*min(1,dt*20)
  if((touch.punch||keys.Space||jabQueued)&&!hit){
   jabQueued=false;hit=.39;sfx('punch')
   const enemy=foes().sort((a,b)=>dst(p,a)-dst(p,b))[0]
   if(enemy&&dst(enemy,p)<2.65){p.a=bearing(p,enemy);enemy.hp--;enemy.flash=.23;enemy.cd=.68
    const d=dst(p,enemy),step=d-(enemy.hp?1.1:1.035)
    const x=p.x-sin(p.a)*step,z=p.z-cos(p.a)*step
    if(!wall(x,z,.48)){p.x=x;p.z=z}
    if(ren.flat)ren.strike(p,enemy,!enemy.hp,S.blood!==false);else impact.trigger(p,enemy,!enemy.hp)
    hit=.245
    if(!enemy.hp&&S.blood!==false)slowmo=.86
    if(!enemy.hp){enemy.fall=.68;toast('击倒一名打手',1.1)}
   }
  }
  dx=-sin(p.a)*move*dt;dz=-cos(p.a)*move*dt
  const free=(x,z)=>!wall(x,z,.43)&&!parked.some(c=>abs((x-c.x)*cos(c.a)-(z-c.z)*sin(c.a))<1.25&&abs((x-c.x)*sin(c.a)+(z-c.z)*cos(c.a))<2.5)
  if(free(p.x+dx,p.z))p.x+=dx
  if(free(p.x,p.z+dz))p.z+=dz
  hero.position.set(p.x,.035,p.z);hero.rotation.set(hit?-.13:0,p.a,0,'YXZ');hero.userData.update(t,move,hit||foes().some(f=>dst(p,f)<5)?'fight':'walk',hit?1-hit/.39:0)
 }
}
function follow(dt){
 const ar=cam.aspect,zoom=ar<1?1.13:1
 if(car&&!drag&&!look){yaw+=delta(yaw,p.a)*(1-exp(-dt*(ren.flat?8.5:6)));lift*=exp(-dt*4)}
 const length=(car?7.3+abs(p.v)*.022:3.51)*zoom
 let d=length
 for(let i=.55;i<length;i+=.36)if(wall(p.x+sin(yaw)*i,p.z+cos(yaw)*i,.27)){d=max(.52,i-.28);break}
 const y=car?1.2:1.29
 cam.position.set(p.x+d*sin(yaw),max(.55,y+(.26+lift)*d)+bump*Math.random(),p.z+d*cos(yaw))
 const facing=car?3:1.6
 cam.lookAt(p.x-facing*sin(yaw),y-(car?.43:.26)-lift*facing,p.z-facing*cos(yaw))
 const fov=(ar<1?70:60)+(surge>0?10:0)
 if(abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*min(1,dt*5);cam.updateProjectionMatrix()}
 sky(t,cam);city.update(t,p.x,p.z)
}


const jobs=[
 ['落日取货',900,'驶过海滨大道的金色光圈，拿走账本。甩开尾巴，再交给漂移车行的老罗。'],
 ['西港拳债',1300,'码头有人抢了老罗的车钥匙。去西港仓库，下车，按住出拳击退三名打手。'],
 ['借你一辆车',1700,'一辆薄荷绿厢车里藏着另一半账本。下车换乘它，把车带到金棕榈赌场。'],
 ['环湾赌局',2100,'车王押上了一盘录音带。从金棕榈出发，限时穿过六道光门。过弯前松油门，直道用氮气。'],
 ['最后的筹码',3200,'拿到录音带，回到月升酒店。三辆警车正等你离开。把证据交给谁，由你决定。']
]
const gates=[[0,0],[0,-160],[160,-160],[240,-160],[240,0],[240,160]].map(([x,z],i)=>pt(x,z,'光门 '+(i+1)+' / 6'))
const first=pt(245,40,'取走账本'),endGate=pt(241,160,'拿走录音带')
const foes=()=>rivals.filter(e=>e.hp>0)
let impact,slowmo=0,activeSpot=null,sourceScreen
function jobTarget(){
 if(!job)return null
 switch(job.id){
 case 0:return stage?garage:first
 case 1:return stage?(foes().sort((a,b)=>dst(a,p)-dst(b,p))[0]||dock):dock
 case 2:return car===van?casino:pt(van.x,van.z,'换乘薄荷绿厢车')
 case 3:return stage?gates[stage-1]:casino
 case 4:return stage?hotel:endGate
 }
}
function target(){return waypoint||jobTarget()}
function headline(){
 if(waypoint)return waypoint.name
 if(!job)return '自由探索'
 if(job.id===1&&stage)return car?'下车迎战':'击退打手  '+(3-foes().length)+' / 3'
 if(job.id===3&&!stage&&!car)return '先上车再前往赌场'
 if(job.id===3&&stage)return '光门 '+stage+' / 6  ·  '+Math.ceil(clock)+' 秒'
 if(job.id===2&&car!==van&&dst(van,p)<10)return car?'下车换乘厢车':'靠近厢车上车'
 if((job.id===0||job.id===4)&&stage&&heat)return '摆脱追捕 · '+Math.ceil(evade)+' 秒'
 return jobTarget()?.name||'自由探索'
}
function startJob(id){
 resetJob()
 job={id};waypoint=null;stage=0;life=100;tank=1
 if(id===2&&van!==car){van.x=-86;van.z=-126;van.a=PI;van.mesh.position.set(-86,.035,-126);van.mesh.rotation.y=PI;van.taken=false}
 play();toast(id===0?'按住右下油门，直行穿过金色光圈':jobs[id][0]+' · 跟随金色路标',4)
}
function resetJob(){slowmo=0;job=null;stage=0;clock=0;for(const r of rivals){r.mesh.visible=false;r.hp=0;r.fall=0}}
function offer(id=min(4,S.done)){
 const [title,pay,brief]=jobs[id]
 page('STORY  /  0'+(id+1)+'     ·     '+fmt(pay),title,brief,[['接下委托',()=>startJob(id),'primary'],['稍后再说',close]])
}
function jobList(){
 if(job?.arena){page('WEST PIER','街头擂台','按住出拳，左摇杆跑动。击倒全部三名打手获胜。',[['继续战斗',close,'primary'],['放弃擂台',()=>{resetJob();close()}]]);return}
 if(job){
  const [title,pay,brief]=jobs[job.id]
  page('进行中   /   '+fmt(pay),title,brief,[['继续任务',()=>{waypoint=null;close()},'primary'],['暂时自由探索',()=>{resetJob();waypoint=null;close()}],['返回',close]]);return
 }
 page('STORY   /   '+S.done+' OF 5','地下委托','通过的任务可以重复挑战。',[
 ...jobs.slice(0,min(5,S.done+1)).map(([name,pay],i)=>['0'+(i+1)+'　'+name+'<b>'+fmt(pay)+'</b>',()=>offer(i)]),['返回',close]])
}
function arena(){
 if(heat||clock>0||foes().length){close();toast('请先结束追捕、比赛或格斗');return}
 page('WEST PIER   /   街头擂台','西港 · 三人战','直接前往西港与三名打手交手。按住出拳，角色会追击身边的对手。击倒奖励 $450。'+(job?' 未完成的委托将从头开始。':''),[
  ['立即开打',enterArena,'rose'],['返回',phone]])
}
function enterArena(){
 resetJob();clearHeat();waypoint=null;life=100;hit=0
 if(car){car.v=0;parked.push(car);car=null}
 hero.visible=true;Object.assign(p,{x:-160,z:-160,v:0,a:0});yaw=lift=look=move=0
 job={id:1,arena:true};play();battle();toast('按住出拳 · 靠近打手可自动锁定',2.7)
}
function finish(ending=''){
 if(job.arena){
  S.money+=450;S.wins=(S.wins||0)+1;save();resetJob();life=100;sfx('cash')
  page('KNOCKOUT　+ $450','西港擂主','胜场 '+S.wins+'　·　现金 '+fmt(S.money),[
   ['再来一场',enterArena,'rose'],['回海滨大道',()=>{spawn();play()},'primary'],['留在西港',close]])
  return
 }
 const id=job.id,[title,base]=jobs[id]
 const reward=base+(ending==='独吞筹码'?1300:0)
 if(ending)S.ending=ending
 const report=[
 '老罗翻到最后一页，笑容消失了。“上面是我弟弟的名字。去西港找他。”',
 '最后一个打手丢下了一串钥匙，挂件上刻着一辆薄荷绿厢车。',
 '车厢里除了账本，还有一张车赛请柬。车王认出了你的名字。',
 '你赢了。车王却空着手下车。“录音带放在终点，先看看后视镜。”',
 ending==='独吞筹码'?'钱到账了。天快亮时，你才发现老罗已经把你的号码拉黑。':'海湾电台在日出时播出了那段录音。老罗在车行给你留了一把新钥匙。'
 ][id]
 S.done=max(S.done,id+1);S.money+=reward
 if(id===3){const ms=Math.ceil((75-clock)*10)/10;if(!S.best||ms<S.best)S.best=ms}
 save();sfx('cash');resetJob();clearHeat();p.v=0;life=100
 page('委托完成　+ '+fmt(reward),ending||title,report+(id===3?'<br>环湾最快纪录 '+S.best.toFixed(1)+' 秒':''),[
 ...(id<4?[['下一份委托',()=>offer(id+1),'primary']]:[['回顾委托',jobList,'primary']]),
 ['自由探索',close],['进车行改装',shop]])
}
function fail(reason){
 const id=job?.id,isArena=job?.arena;let loss=min(160,S.money)
 S.money-=loss;save();resetJob();clearHeat();life=100;p.v=surge=0;waypoint=null
 page('浮光湾   /   − '+fmt(loss),reason,'老罗把车开回了海边。已经获得的改装和故事进度都在。',[
 ...(id!=null?[['重试这份委托',()=>{spawn();if(isArena)enterArena();else startJob(id)},'primary']]:[]),['返回海滨大道',()=>{spawn();play()}]])
}
function spawn(){
 if(car&&car!==own){car.v=0;parked.push(car)}
 Object.assign(own,{v:0,x:246,z:114,a:0})
 board(own);tank=1;life=100;waypoint=null;clearHeat();lift=look=0
}
function wanted(n){
 heat=min(3,max(heat+1,n));evade=5+heat*1.5;contact=0
 for(let i=0;i<heat;i++){
  const c=cops[i];if(c.active)continue
  let d=32+14*i,x=p.x+sin(p.a)*d,z=p.z+cos(p.a)*d
  if(wall(x,z,1.6)){let a=route(p,pt(-p.x,-p.z))[0]||pt(0,0)
   x=clamp(p.x-(sin(bearing(p,a))*d),-245,245);z=clamp(p.z-(cos(bearing(p,a))*d),-245,245)}
  if(wall(x,z,1.6)){x=clamp(80*Math.round(p.x/80),-240,240);z=clamp(p.z+(p.z>0?-1:1)*d,-245,245)}
  Object.assign(c,{x,z,a:bearing({x,z},p),v:10,active:true,delay:i*.65,cd:0})
  c.mesh.visible=true
 }
}
function clearHeat(){heat=evade=contact=0;for(const c of cops){c.active=false;c.mesh.visible=false}}
function pursuit(dt){
 if(!heat)return
 let nearest=Infinity
 for(const c of cops)if(c.active){
  let d=dst(c,p);nearest=min(nearest,d);c.delay-=dt;c.cd-=dt
  let aim=route(c,p)[0]||p
  if(d<19&&!wall((c.x+p.x)/2,(c.z+p.z)/2,1))aim=p
  const angle=bearing(c,aim);c.a+=delta(c.a,angle)*min(1,dt*6)
  c.v+=(max(2,min((car?14:5.6)+heat*1.5+d*.061,d*1.86))-c.v)*min(1,dt*4)
  const step=c.delay>0?0:c.v*dt
  if(d>(car?3.7:2.5)){
   const x=c.x-sin(c.a)*step,z=c.z-cos(c.a)*step
   if(!wall(x,c.z,1.15))c.x=x
   if(!wall(c.x,z,1.15))c.z=z
  }
  if(d<4.35&&c.cd<=0){strike(9);c.cd=1.8}
  c.mesh.position.set(c.x,.04,c.z);c.mesh.rotation.y=c.a;c.mesh.userData.update(t,c.v,0,false)
 }
 if(nearest<5.7&&abs(p.v)<5)contact+=dt;else contact=max(0,contact-dt*1.7)
 if(contact>=4.5){fail('被捕');return}
 if(nearest>22||abs(p.v)>21)evade-=dt
 if(evade<=0){clearHeat();sfx('ping');toast('追捕解除 · 已安全')}
}
function battle(){
 stage=1;sfx('ping');toast('下车后靠近打手，按住出拳',3)
 rivals.forEach((enemy,i)=>{
  Object.assign(enemy,{x:-163+3*i,z:-168+i*2,a:PI,hp:3+i,cd:1+i*.8,flash:0,fall:0,color:'#ff445e',name:'西港打手'})
  enemy.mesh.rotation.set(0,PI,0);enemy.mesh.visible=true
 })
}
function fight(dt){
 for(const e of rivals){
  if(!e.hp){
   if(e.fall>0){e.fall-=dt;const r=1-max(0,e.fall)/.68;e.mesh.rotation.x=-1.48*r;e.mesh.position.y=.23*r
    if(e.fall<=0)e.mesh.visible=false}
   continue
  }
  e.cd-=dt;e.flash=max(0,e.flash-dt)
  const d=dst(p,e);e.a=bearing(e,p)
  let speed=0
  if(!car&&d<32&&d>1.17&&e.flash<=0){
   speed=2.2;const x=e.x-sin(e.a)*speed*dt,z=e.z-cos(e.a)*speed*dt
   if(!wall(x,z,.45)){e.x=x;e.z=z}
  }
  for(const o of rivals)if(o!==e&&o.hp&&dst(e,o)<1.22){e.x+=(e.x-o.x)*dt*3;e.z+=(e.z-o.z)*dt*3}
  if(!car&&d<1.81&&e.cd<0){e.cd=1.95;strike(7)}
  e.mesh.position.set(e.x,.035,e.z);e.mesh.rotation.set(e.flash*1.8,e.a,0,'YXZ')
  e.mesh.userData.update(t,speed,'fight',clamp((1.96-e.cd)*2.75,0,1))
 }
}
function mission(dt){
 if(waypoint&&dst(p,waypoint)<7){toast('抵达'+waypoint.name);waypoint=null}
 if(!job)return
 const id=job.id,d=dst(p,jobTarget())
 if(id===0){
  if(!stage&&d<8){stage=1;wanted(1);toast('账本到手 · 保持车速甩开警车');sfx('cash')}
  else if(stage&&d<14&&!heat)finish()
 }
 if(id===1){
  if(!stage&&d<18)battle()
  if(stage){fight(dt);if(!foes().length&&!rivals.some(e=>e.fall>0))finish()}
 }
 if(id===2&&car===van&&d<13)finish()
 if(id===3){
  if(!stage&&d<13&&car){stage=1;clock=75;toast('计时开始 · 依次穿越六道光门')}
  else if(stage){clock-=dt
   if(clock<=0){fail('赛道超时');return}
   if(d<10&&car){sfx('ping');if(stage===gates.length)finish();else stage++}
  }
 }
 if(id===4){
  if(!stage&&d<11){stage=1;wanted(3);toast('录音带到手 · 甩开三辆警车')}
  else if(stage&&d<13&&!heat)page('FINAL   /   月升酒店','最后一通电话','天台上有两部电话。一部连着电台，另一部连着赌场老板。',[
   ['公开账本，保住老罗',()=>finish('破晓电台'),'primary'],['把录音带卖给赌场　+$1,300',()=>finish('独吞筹码')]])
 }
}
function markers(){
 const g=target()
 goal.visible=!!g
 if(g){
  goal.position.set(g.x,.08,g.z)
  for(const m of goal.children)m.material.color.set(g.color||'#ffd163')
  shine.position.y=3.5+sin(t*2.8)*.28;shine.rotation.y=t*1.4
 }
 let path=route(p,g),start=p,k=0,length=6+(t*8)%5
 for(const q of path){
  let d=dst(start,q),a=bearing(start,q)
  while(length<d&&k<chevrons.length){
   const m=chevrons[k++];m.visible=true;m.rotation.y=a;m.material.color.set(g.color||'#ffdd65')
   m.position.set(start.x-sin(a)*length,.075,start.z-cos(a)*length);length+=5
  }
  length-=d;start=q
 }
 while(k<chevrons.length)chevrons[k++].visible=false
 for(let i=loot.length-1;i>=0;i--){
  let item=loot[i],d=dst(p,item)
  item.mesh.visible=d<96;item.mesh.position.y=1.05+.19*sin(2*t+i);item.mesh.rotation.y=t
  if(d<3.5){S.money+=270;S.found.push(item.id);save();scene.remove(item.mesh);loot.splice(i,1);sfx('cash');toast('捡到现金 +$270 · '+S.found.length+'/12')}
 }
}
function paintMap(canvas,big=false){
 drawMap(canvas,{big,player:p,cameraYaw:yaw,blocks:city.blocks,cars:parked,cops:cops.filter(c=>c.active),target:target(),loot,rivals:foes()})
}
function navigate(point){waypoint=point;close();updateUI();toast('导航至'+point.name)}
function map(){
 page('FLOAT BAY   /   GPS','浮光湾地图','轻点地图设置路线 · 绿点是现金包',[
  ['绯绒夜店　♡',()=>navigate(club),'rose'],['漂移车行',()=>navigate(garage)],['月升酒店',()=>navigate(hotel)],['西港仓库',()=>navigate(dock)],
  [waypoint?'清除标记':'返回街头',()=>{waypoint=null;close()},'primary']
 ],'<canvas id="bigmap" width="900" height="900"></canvas>')
 const el=$('bigmap');paintMap(el,true)
 el.onclick=e=>{
  const rect=el.getBoundingClientRect();let x=clamp((e.clientX-rect.x)/rect.width*620-310,-252,286),z=clamp((e.clientY-rect.y)/rect.height*620-310,-252,252)
  const site=[club,garage,hotel,dock,casino].find(q=>dst(q,{x,z})<18)
  if(site)return navigate(site)
  if(wall(x,z,1)){if(abs(x-Math.round(x/80)*80)<abs(z-Math.round(z/80)*80))x=Math.round(x/80)*80;else z=Math.round(z/80)*80}
  navigate(pt(x,z,'自选地点','#65ffeb'))
 }
}
function shop(){
 if(heat){close();toast('先摆脱警车再去车行');return}
 const price=k=>k==='color'?180:S[k]>=3?0:500+S[k]*350
 function buy(k){
  const cash=price(k)
  if(!cash)return
  if(S.money<cash)return page('DRIFT','现金不足','完成委托或寻找散落的现金包。',[['返回车行',shop,'primary']])
  S.money-=cash
  if(k==='color'){S.color=colors[(colors.indexOf(S.color)+1)%colors.length];own.mesh.userData.paint.color.setHex(S.color)}
  else S[k]++
  sfx('cash');save();shop()
 }
 const line=(k,label)=>label+'　'+S[k]+'/3<b>'+(price(k)?fmt(price(k)):'已满')+'</b>'
 page('DRIFT  /  '+fmt(S.money),'漂移车行','引擎和防护对驾驶的所有车辆生效。喷漆用于你的私人跑车。',[
 [line('engine','引擎提速'),()=>buy('engine')],[line('shield','车身防护'),()=>buy('shield')],
 ['跑车换色　<span style="color:#'+S.color.toString(16).padStart(6,'0')+'">●</span><b>$180</b>',()=>buy('color')],
 ['免费修整 · 回复生命值',()=>{life=100;close();toast('修整完成')}],['返回街头',close,'primary']])
}
function phone(){
 page('BAY CELL    /    '+fmt(S.money),'随身电话',S.story.message?'薇拉　“'+S.story.message+'”':'未读留言　“绯绒的最后一首歌，留给你了。”',[
 ['地下委托 <b>'+S.done+' / 5</b>',jobList],['绯绒夜店 · '+(S.story.end||'初次来电'),()=>enterNight(false),'rose'],
 ['街头擂台 · 直接开打 <b>'+(S.wins||0)+' 胜</b>',arena],['全城地图',map],['车行 · 远程改装',shop],['召回私人跑车',recall],['返回',close,'primary']])
}
function recall(){
 if(heat||clock>0||foes().length){close();toast('追捕、比赛或格斗中不能召车');return}
 if(car!==own){
  if(car){car.v=0;parked.push(car)}
  let x=clamp(p.x,-246,246),z=clamp(p.z,-246,246),a=0
  const xx=80*Math.round(x/80),zz=80*Math.round(z/80)
  if(abs(x-xx)<abs(z-zz))x=xx+6;else{z=zz+6;a=-PI/2}
  Object.assign(own,{x,z,a,v:0});board(own)
 }
 close();toast('私人跑车已就位')
}
function pause(){
 page(ren.flat?'浮光湾    /    俯视兼容模式':'PAUSE   /   浮光湾','暂停',fmt(S.money)+'　·　现金包 '+S.found.length+'/12　·　主线 '+S.done+'/5',[
 ['继续游戏',play,'primary'],['操作说明',()=>page('HOW TO PLAY','操作说明','驾驶时按左右方向转弯，长按油门加速，刹停后继续按刹车可倒车。降速后点下车，靠近其他车辆再点上车。<br><br>步行时用左摇杆移动，滑动空白区域转动镜头。近身按住出拳。点击左上角地图导航，右上角手机接任务或去夜店。<br><br>键盘可用 WASD、F 上下车、空格出拳、Q 氮气、M 地图、E 互动、P 手机。',[['返回',pause]])],
 ['音乐和音效<b>'+(S.sound?'开':'关')+'</b>',()=>{sound(true);pause()}],
 ['血迹与击倒特写<b>'+(S.blood===false?'关':'开')+'</b>',()=>{S.blood=S.blood===false;save();pause()}],
 ['画质<b>'+(S.quality?'高清':'流畅')+'</b>',()=>{S.quality=1-S.quality;size();save();pause()}],
 ['切换全屏',full],['回到标题画面',backHome]])
}
function interact(){if(activeSpot===club)enterNight(false);else if(activeSpot===garage)shop();else if(activeSpot===hotel)enterNight(false)}
function enterNight(fromTitle){
 if(!fromTitle&&(heat||clock>0||foes().length)){close();toast('先结束追捕、比赛或格斗');return}
 sourceScreen=fromTitle?'home':'play'
 page('VELVET    /    18+','绯绒夜店','本支线面向成年人，包含亲密关系、接吻动画和性健康话题。林越 31 岁，薇拉 30 岁。可随时退出。',[
 ['我已满 18 岁，进入夜店',()=>{if(!init())return;go('night');story.open()},'rose'],
 ['返回',close]])
}
function exitNight(){
 story.stop()
 if(sourceScreen==='home')backHome()
 else{if(waypoint===club)waypoint=null;play()}
}


function updateUI(){
 hud.classList.toggle('knockout',slowmo>.28)

 const driving=!!car
 for(const id of ['drive','steer','boost','speed'])$(id).hidden=!driving
 $('joystick').hidden=$('punch').hidden=driving
 const label=driving?'下车':nearest()?'上车':'找车'
 if($('ride').textContent!==label)$('ride').innerHTML=icon('car')+label
 val('cash',fmt(S.money));$('health').firstElementChild.style.transform='scaleX('+life/100+')'
 val('stars',contact>.5?'被捕 '+(4.5-contact).toFixed(1)+'s':'★'.repeat(heat))
 $('speed').firstElementChild.textContent=Math.round(abs(p.v)*3.6);$('speed').style.setProperty('--tank',(tank*100)+'%')
 $('boost').style.opacity=tank>.34?1:.46
 val('place',ren.flat?'俯视模式':p.x>200?'棕榈海岸':p.z < -115?'西港码头':p.x< -100&&p.z>62?'绯绒街':p.z>102?'南环大道':'金棕榈区')
 const g=target(),h=headline()
 val('quest',heat?'通缉 '+heat+' 星　·　'+(contact>.5?'尽快离开':'脱身 '+Math.ceil(evade)+'s'):waypoint?'导航中':job?.arena?'街头擂台':job?'0'+(job.id+1)+'　'+jobs[job.id][0]:'浮光湾 · 自由探索')
 val('target',!g?'点击接取地下委托':h)
 if(g&&dst(p,g)>8){
  let next=route(p,g)[0];$('fly').hidden=false
  if(!$('fly').children.length)$('fly').innerHTML=icon('go')+'<span></span>'
  $('fly').firstElementChild.style.transform='rotate('+delta(bearing(p,next),yaw)+'rad)'
  $('fly').lastElementChild.textContent=Math.round(dst(p,g))+' m'
 }else $('fly').hidden=true
 activeSpot=[club,garage,hotel].find(q=>dst(q,p)<14)
 $('interact').hidden=!activeSpot||heat>0
 if(activeSpot)val('interact',activeSpot===garage?'打开车行':activeSpot===hotel?'致电薇拉':'进入夜店')
 if(t>=toastUntil&&lastToast){lastToast='';$('toasts').innerHTML=''}
 paintMap($('radar'))
}
function main(dt){
 const real=dt;slowmo=max(0,slowmo-dt)
 if(slowmo>0)dt*=slowmo>.46?.13:.48
 t+=dt;simulate(dt);traffic.update(t,dt,p,!!car,parked)
 pursuit(dt);if(!sheet.hidden)return
 if(life<=0){fail('负伤送医');return}
 mission(dt);markers();follow(dt)
 impact.update(real,cam,S.blood!==false)
 $('damage').style.opacity=red
 if(t-refresh>.072||refresh<0){refresh=t;updateUI()}
 fx.update(t,!!car,abs(p.v),accel,slip,heat)
 ren.render(scene,cam)
}
function loop(now){
 const dt=min(.055,(now-lastFrame)*.001);lastFrame=now
 if(!document.hidden&&sheet.hidden){
  if(screen==='play')main(dt)
  if(screen==='night')story.frame(dt)
  if(screen==='cast')cast.frame(dt)
 }
 requestAnimationFrame(loop)
}
$('start').firstElementChild.id='startText';valStart()
for(const id of ['start','night','roam'])$(id).disabled=false
$('audio').innerHTML=icon(S.sound?'sound':'mute')
$('audio').onclick=()=>sound(true);$('full').onclick=full
function openCast(){
 renderer();size();go('cast')
 cast??=castViewer(T,makePerson,ren,$('cast'),backHome)
 cast.reset()
}
$('castBtn').onclick=openCast
if(location.hash==='#cast')openCast()
$('night').onclick=()=>{sound();enterNight(true)}
function begin(free){
 sound();if(!init())return
 if(free){resetJob();waypoint=null;play();toast('轻点地图导航 · 右上角手机可接委托',3)}
 else if(job||S.done===5)play()
 else if(S.done===0)startJob(0)
 else{play();offer()}
}
$('start').onclick=()=>begin(false);$('roam').onclick=()=>begin(true)
$('pause').onclick=pause;$('map').onclick=map;$('cell').onclick=phone;$('ride').onclick=ride
$('interact').onclick=interact;$('boost').onclick=boost;$('task').onclick=()=>waypoint?map():jobList()
requestAnimationFrame(loop)

