import {facesReady} from './portrait.js?v=4'
import {icon} from './icons.js'

const actors=[
 ['hero','林越','海岸车手','01','COAST DRIVER'],
 ['host','薇拉','唱片骑师','02','RESIDENT DJ'],
 ['rival','西港拳手','街头擂台','03','WEST PIER']
]
// Soft defocused lights, kept on a single background plane.
function studio(T){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1024
 const c=canvas.getContext('2d')
 const g=c.createLinearGradient(0,0,720,920)
 g.addColorStop(0,'#0c132b');g.addColorStop(.5,'#22152f');g.addColorStop(1,'#0d1024')
 c.fillStyle=g;c.fillRect(0,0,1024,1024)
 function pool(x,y,w,h,hue,soft){
  c.save();c.translate(x,y);c.scale(w,h)
  const glow=c.createRadialGradient(0,0,0,0,0,1)
  glow.addColorStop(0,hue);glow.addColorStop(soft,hue);glow.addColorStop(1,'transparent')
  c.fillStyle=glow;c.fillRect(-1,-1,2,2);c.restore()
 }
 c.globalCompositeOperation='lighter'
 pool(695,355,360,540,'#be205e66',0)
 pool(342,424,348,532,'#008da96b',0)
 pool(488,865,362,52,'#a661a331',0)
 for(let i=1;i<=67;i++){
  const t=(Math.sin(i*983)*10000)%1,x=510+(i%2?1:-1)*(125+Math.abs(t)*440)
  const y=(Math.sin(i*23)+1)*218+209,r=12+Math.cos(i*718)*7
  const color=i%4===0?'#ffd49155':i%2?'#ff467847':'#13ebec3c'
  pool(x,y,r,r,color,.48)
  pool(x,y,2.8*r,2.8*r,i%2?'#ce154923':'#019aae18',0)
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 return map
}
export function makeStudio(T,makePerson){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,1,.025,25)
 scene.background=studio(T)
 const light=(x,y,z,tint,k)=>{
  const key=new T.DirectionalLight(tint,k)
  key.position.set(x,y,z);scene.add(key)
 }
 scene.add(new T.HemisphereLight(0xffefe6,0xd7c3cf,1.36))
 light(-3.2,3.6,-5.2,0xfff2e6,2.22)
 light(3.4,1.8,2.6,0x21dffd,2.52)
 light(-3.3,2.2,3.8,0xff5487,2.66)
 const models=actors.map(([key])=>{const model=makePerson(T,key);scene.add(model);return model})
 const ready=facesReady(T)
 function pose(index,angle,wide,t,aspect){
  models.forEach((m,i)=>m.visible=i===index)
  const model=models[index],scale=model.children[1].scale.y
  model.rotation.y=angle;model.userData.update(t,0,'walk')
  const portrait=aspect<.94
  scene.background.repeat.set(1,Math.min(1,1/aspect))
  scene.background.offset.set(0,(1-scene.background.repeat.y)*.5)
  const h=((portrait?Math.max(.666,.298/aspect)+.078*Math.abs(Math.sin(angle)):.462)*(1-wide)+(portrait?3.11:2.28)*wide)*scale
  const y=(1.658*(1-wide)+.917*wide)*scale-(portrait?.062-.043*wide:.025)*h
  const d=h/(2*Math.tan(Math.PI*camera.fov/360))
  camera.aspect=aspect;camera.position.set(0,y+.057+.235*wide,-d)
  camera.lookAt(0,y,0);camera.updateProjectionMatrix()
 }
 return {scene,camera,pose,ready}
}
export function castViewer(T,makePerson,ren,root,back){
 const studio=ren.flat?null:makeStudio(T,makePerson)
 root.innerHTML=`<div id="castPlate"></div><div id="castFade"></div>
 <div class="castBar"><button class="icon" id="castExit" aria-label="返回标题页">${icon('left')}</button>
 <b>角色近景</b><button id="angle">看侧脸</button><button id="lens">看全身</button></div>
 <button id="castPrev" aria-label="上一位">${icon('left')}</button>
 <button id="castNext" aria-label="下一位">${icon('right')}</button>
 <div id="bio"><div></div><h2></h2><p></p></div><div id="castTip"></div>`
 const $=id=>root.querySelector('#'+id)
 const plate=$('castPlate'),tip=$('castTip')
 let index=0,angle=-.22,wide=0,target=0,clock=0,hold=null,swivel=.13,still=!!studio
 let profile=false,turnTo=null
 function refresh(){
  const [key,name,desc,order,role]=actors[index]
  $('bio').children[0].textContent=order+'　/　03'
  $('bio').children[1].textContent=name
  $('bio').children[2].textContent=desc+'　·　'+role
  $('angle').textContent=profile?'看正脸':'看侧脸'
  $('lens').textContent=target?'看近景':'看全身'
  if(!studio||studio.failed){plate.style.backgroundColor='#0c1022';plate.style.backgroundImage='url(./'+key+(target?1:profile?2:0)+'.webp?v=4)'}
  tip.textContent=still?'正在载入角色…':studio&&!studio.failed?'左右滑动旋转':'预渲染视图'
 }
 function next(delta){
  index=(index+delta+actors.length)%actors.length;angle=profile?(index===1?1.01:-1.05):-.22;turnTo=null;swivel=profile?.03:.13;clock=0;refresh()
 }
 $('castExit').onclick=back
 $('castPrev').onclick=()=>next(-1)
 $('castNext').onclick=()=>next(1)
 function focus(side){
  profile=side;target=0;swivel=0
  const aim=side?(index===1?1.01:-1.05):-.08
  turnTo=angle+Math.atan2(Math.sin(aim-angle),Math.cos(aim-angle))
  refresh()
 }
 $('angle').onclick=()=>focus(!profile)
 $('lens').onclick=()=>{
  if(target)focus(false)
  else{target=1;profile=false;turnTo=angle+Math.atan2(Math.sin(-.22-angle),Math.cos(-.22-angle));refresh()}
 }
 if(studio){
  plate.onpointerdown=e=>{hold={id:e.pointerId,x:e.clientX};plate.setPointerCapture(e.pointerId);turnTo=null;swivel=0}
  plate.onpointermove=e=>{
   if(hold?.id!==e.pointerId)return
   angle+=(e.clientX-hold.x)*5.6/Math.min(innerWidth,innerHeight);hold.x=e.clientX
   const showProfile=!target&&Math.cos(angle)<.75
   if(showProfile!==profile){profile=showProfile;refresh()}
  }
  plate.onpointerup=plate.onpointercancel=plate.onlostpointercapture=()=>{hold=null}
  studio.ready.then(loaded=>{still=false;studio.failed=!loaded.every(Boolean);refresh()})
 }
 function key(code){
  if(code==='ArrowLeft')next(-1)
  if(code==='ArrowRight')next(1)
  if(code==='Escape')back()
 }
 function frame(dt){
  if(!studio||still||studio.failed)return
  clock+=dt
  if(turnTo!==null){
   angle+=(turnTo-angle)*(1-Math.exp(-10*dt))
   if(Math.abs(angle-turnTo)<.002){angle=turnTo;turnTo=null}
  }
  wide+=(target-wide)*(1-Math.exp(-8*dt))
  studio.pose(index,angle+swivel*Math.sin(clock*.87),wide,clock,innerWidth/innerHeight)
  ren.render(studio.scene,studio.camera)
 }
 refresh()
 return {frame,key,reset(){hold=null;profile=false;wide=target=0;index=0;next(0)}}
}
