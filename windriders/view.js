import * as T from './three.js'
import {makeWorld} from './world.js'
import {makeRider} from './rider.js'
import {makeFoot} from './foot.js'
import {distance,delta,bearing,clamp} from './battle.js'
const {max,min,abs,PI,sin,cos,sqrt,hypot,random}=Math,TAU=2*PI
const vec=(...a)=>new T.Vector3(...a)
const qs=s=>document.querySelector(s)
export function createView(save){
 const renderer=new T.WebGLRenderer({canvas:qs('#field'),alpha:false,antialias:true,powerPreference:'high-performance',stencil:true})
 const camera=new T.PerspectiveCamera(50,1,.13,340)
 const scene=new T.Scene(),hero=makeRider(0),squad=new T.Group(),sun=new T.DirectionalLight(0xffebc1,2.15),fill=new T.DirectionalLight(0xd9eeff,1.13),sky=new T.HemisphereLight(0xfff9ec,0xffc699,1.72)
 scene.add(squad,sky,sun,fill)
 sun.position.set(-50,55,-65);fill.position.set(4,5,6)
 const ground=new T.PlaneGeometry(1,1).rotateX(-PI/2),dark=document.createElement('canvas')
 dark.width=dark.height=128
 const g=dark.getContext('2d'),shade=g.createRadialGradient(64,64,6,64,64,63)
 shade.addColorStop(0,'#1c1322b8');shade.addColorStop(.58,'#2018247a');shade.addColorStop(1,'#26172700');g.fillStyle=shade;g.fillRect(0,0,128,128)
 const shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(dark),transparent:true,depthWrite:false})
 function shadow(mount){
  const s=new T.Mesh(ground,shadowMat);s.scale.set(mount?1.76:1.1,1,mount?3.45:1.23);s.position.y=.026;s.renderOrder=1;squad.add(s);return s
 }
 // The hero casts a detailed moving silhouette. Stencil prevents overlapping armor from darkening it.
 const projected=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,
 vertexShader:'void main(){vec4 wp=modelMatrix*vec4(position,1.);wp.xz+=wp.y*vec2(.66,.77);wp.y=.019;gl_Position=projectionMatrix*viewMatrix*wp;}',
 fragmentShader:'void main(){gl_FragColor=vec4(.14,.086,.16,.34);}'})
 const casts=[]
 hero.root.traverse(o=>{if(o.isMesh){
  let cast=new T.Mesh(o.geometry,projected);cast.matrixAutoUpdate=false;cast.frustumCulled=false;cast.renderOrder=2
  scene.add(cast);casts.push([cast,o])
 }})
 const hud=qs('#hud'),pen=hud.getContext('2d'),v=vec(),pt=vec()
 let W,H,tall,dpr,adaptive=1,timer=0,ticks=0,yaw=0,height=0,kick=0,flash=0,quick=0,progress=0,clock=0
 let rotation=0,updateWorld,stage=-1,menuShadow,poses=[],swipes=[],effects=[],numbers=[]
 const tint=qs('.hitflash')
 function setWorld(i){
  if(i===3)i=0
  if(stage===i)return
  let old=scene.getObjectByName('frontier')
  if(old){old.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});old.removeFromParent()}
  updateWorld=makeWorld(scene,i);stage=i
  sun.color.set([0xffebc1,0xf5fdff,0xffb877][i]);sky.color.set([0xfff9ec,0xddefff,0xffdecb][i]);sky.groundColor.set([0xffc699,0xd1cdb8,0xfc9c66][i])
 }
 function resize(){
  W=innerWidth;H=innerHeight;tall=W<=H
  dpr=min(window.devicePixelRatio||1,2.6,sqrt(2900000/(W*H)))
  hud.width=W*dpr;hud.height=H*dpr;pen.setTransform(dpr,0,0,dpr,0,0)
  const scale=save.quality===2?1:save.quality===1?.67:adaptive
  renderer.setSize(Math.round(W*dpr*scale),Math.round(H*dpr*scale),false)
  camera.aspect=W/H;camera.updateProjectionMatrix()
 }
 function clear(){
  for(let o of poses)if(o.rig!==hero){o.rig.dispose?.();o.rig.root.traverse(x=>{if(x.isLine)x.geometry.dispose()})}
  squad.clear();poses=[];swipes=[];effects=[];numbers=[]
  height=kick=flash=quick=0;tint.style.opacity=0
  pen.clearRect(0,0,W,H)
 }
 function home(i){
  clear();setWorld(i);squad.add(hero.root);menuShadow=shadow(true);hero.root.position.set(0,0,0)
 }
 function spawn(u){
  let rig=u.type==='m'?hero:u.mounted?makeRider({f:1,h:2,b:3}[u.type]):makeFoot({s:0,p:1,a:2}[u.type])
  if(u.type==='b')rig.root.scale.setScalar(1.125)
  squad.add(rig.root)
  u.draw={rig,shadow:shadow(u.mounted),dust:0};poses.push(u.draw)
 }
 function remove(u){
  const item=u.draw
  item.rig.root.removeFromParent();item.shadow.removeFromParent()
  item.rig.dispose?.()
  item.rig.root.traverse(x=>{if(x.isLine)x.geometry.dispose()})
  poses.splice(poses.indexOf(item),1)
 }
 function start(i){
  clear();setWorld(i);yaw=0;progress=0
 }
 function burst(u,amount,src){
  const main=u.type==='m',own=src.type==='m'
  if(main){flash=1;kick=1}
  if(own){kick=max(kick,.54);quick=.09}
  if(main||own)numbers.push({x:u.x,z:u.z,y:u.mounted?2.52:1.86,dy:.75,t:0,amount,main,big:amount>=80})
  for(let i=0;i<(own?14:5);i++){
   const a=random()*TAU,s=2+random()*5
   effects.push({x:u.x,y:u.mounted?1.75:1.23,z:u.z,vx:cos(a)*s,vy:random()*5-1,vz:sin(a)*s,t:0,life:.14+random()*.27,spark:true})
  }
 }
 function dust(u){
  let r=random()-.5
  effects.push({x:u.x-sin(u.a)+r,y:.16,z:u.z+cos(u.a)+r,vx:r*1.5,vy:random()*.54+.4,vz:random()-.5,t:0,life:.31+random()*.4})
 }
 function project(x,y,z){
  v.set(x,y,z).project(camera);pt.set((v.x+1)*W/2,(1-v.y)*H/2,v.z)
  return pt
 }
 function dot(x,y,r,c){
  pen.fillStyle=c;pen.beginPath();pen.arc(x,y,r,0,TAU);pen.fill()
 }
 function line(x,y,X,Y,c,w){
  pen.strokeStyle=c;pen.lineWidth=w;pen.beginPath();pen.moveTo(x,y);pen.lineTo(X,Y);pen.stroke()
 }
 function drawUnit(u,p){
  if(!u.hp||u===p)return
  const boss=u.type==='b'
  let a=project(u.x,u.mounted?boss?3.48:2.99:2.17,u.z)
  if(abs(a.z)>1||a.x<0||a.x>W||a.y<0||a.y>H)return
  let x=a.x,y=a.y,dist=distance(u,p),s=clamp(H/450,.78,1.44)
  const side=u.enemy?'#ff5443':'#70f5cc'
  const preparing=u.act&&u.act.t<.47
  if(dist<17||boss||u.hp<u.max){
   const w=(boss?65:clamp(374/(dist+5),18,40))*s
   pen.fillStyle='#201817cf';pen.fillRect(x-w/2-1,y-1,w+2,5)
   pen.fillStyle=preparing?'#ffe35d':side;pen.fillRect(x-w/2,y,w*u.hp/u.max,3)
   if(boss||preparing&&u.enemy){
    pen.font='bold '+Math.round(s*13)+'px system-ui';pen.lineWidth=3;pen.strokeStyle='#1a1318';pen.fillStyle='#ffe694'
    const name=boss?'统领':'!';pen.strokeText(name,x,y-5);pen.fillText(name,x,y-5)
   }
  }
  if(u.enemy||dist>13){
   pen.beginPath();pen.moveTo(x-4*s,y+6);pen.lineTo(x+4*s,y+6);pen.lineTo(x,y+11*s);pen.closePath()
   pen.strokeStyle='#231617aa';pen.lineWidth=2;pen.stroke();pen.fillStyle=side;pen.fill()
  }
 }
 function radar(b){
  const radius=clamp(min(W,H)*.084,31,49),cx=W-radius-max(67,parseFloat(getComputedStyle(qs('#pauseBtn')).right)+qs('#pauseBtn').offsetWidth+12),cy=radius+parseFloat(getComputedStyle(qs('#pauseBtn')).top)
  pen.save();pen.translate(cx,cy)
  dot(0,0,radius,'rgba(15,29,36,.66)');pen.lineWidth=1.3;pen.strokeStyle='#ebd493';pen.stroke()
  pen.strokeStyle='#f6e6bf40';pen.beginPath();pen.arc(0,0,radius*.54,0,TAU);pen.stroke()
  pen.beginPath();pen.moveTo(0,0);pen.arc(0,0,radius,-2.14,-1);pen.closePath();pen.fillStyle='#ffecb333';pen.fill()
  for(let u of b.units){
   if(!u.hp||u===b.player)continue
   let a=bearing(b.player,u)-yaw,d=min(radius-3,distance(u,b.player)*radius/32)
   dot(sin(a)*d,-cos(a)*d,u.type==='b'?4:2.15,u.type==='b'?'#ffaf41':u.enemy?'#ff6956':'#5df8ee')
  }
  pen.fillStyle='#fff2bb';pen.beginPath();pen.moveTo(0,-5);pen.lineTo(4,4);pen.lineTo(0,2);pen.lineTo(-4,4);pen.fill();pen.restore()
 }
 function combatHUD(b,dt){
  const p=b.player
  pen.clearRect(0,0,W,H);pen.textAlign='center';pen.lineCap='round'
  if(b.dash>0){
   for(let i=0;i<34;i++){
    const a=i*TAU/34, r=.28+((b.time*1.6+.12831*i)% .27)
    line(W*(.5+r*cos(a)),H*(.5+r*sin(a)),W*(.5+(r+.105)*cos(a)),H*(.5+(r+.105)*sin(a)),'#fff2ba85',.77+i%3)
   }
  }
  for(let q of b.shots){
   let u=min(1,q.age/q.drop),y=q.y*(1-u)+q.targetY*u+.77*sin(u*PI)
   let {x,y:h,z}=project(q.x,y,q.z)
   if(z>1)continue
   let prev=project(q.x-q.vx*.052,y,q.z-q.vz*.052)
   line(x,h,prev.x,prev.y,'#4a261c',3.8);line(x,h,prev.x,prev.y,q.src.enemy?'#ff8463':'#fff6ac',1.85)
  }
  if(p.act&&!p.act.bow&&p.act.t>.16&&p.act.t<.86){
   let tip=hero.tip(),heel=hero.hilt()
   swipes.push({tip:tip.clone(),heel:heel.lerp(tip,.48),t:0})
  }
  for(let i=swipes.length-1;i>=0;i--){
   const a=swipes[i];a.t+=dt
   if(a.t>.165){swipes.splice(i,1);continue}
   if(!i)continue
   const y=swipes[i-1]
   pen.beginPath()
   for(let vertex of [a.tip,y.tip,y.heel,a.heel]){
    let p=project(vertex.x,vertex.y,vertex.z)
    pen.lineTo(p.x,p.y)
   }
   pen.closePath();pen.globalAlpha=1-a.t/.165;pen.fillStyle='#ffd57f9c';pen.fill()
   let {x:X,y:Y}=project(a.tip.x,a.tip.y,a.tip.z),prev=project(y.tip.x,y.tip.y,y.tip.z)
   line(X,Y,prev.x,prev.y,'#fffbe1',3.5)
  }
  pen.globalAlpha=1
  for(let i=effects.length-1;i>=0;i--){
   let f=effects[i];f.t+=dt;let alpha=1-f.t/f.life
   if(alpha<=0){effects.splice(i,1);continue}
   f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;if(f.spark)f.vy-=dt*10
   let a=project(f.x,f.y,f.z)
   if(abs(a.z)>1)continue
   pen.globalAlpha=alpha
   if(f.spark){
    const {x,y}=a,y2=project(f.x-f.vx*.039,f.y-f.vy*.039,f.z-f.vz*.039)
    line(x,y,y2.x,y2.y,'#f08527',3.5);line(x,y,y2.x,y2.y,'#fffcac',1.8)
   }else{
    dot(a.x,a.y,clamp(H*(.21+f.t*.56)/(distance(p,f)+7),1,46),'#f7d49656')
   }
  }
  pen.globalAlpha=1
  for(let u of b.units)drawUnit(u,p)
  for(let i=numbers.length-1;i>=0;i--){
   const f=numbers[i];f.t+=dt
   if(f.t>.7){numbers.splice(i,1);continue}
   let {x,y,z}=project(f.x,f.y+f.t*1.4,f.z)
   if(z>1)continue
   pen.globalAlpha=min(1,(.7-f.t)*4);pen.font='italic 900 '+Math.round(clamp(H*.042,16,25)*(f.big?1.47:1))+'px Arial';pen.lineWidth=3
   pen.strokeStyle='#2e1a1c';pen.fillStyle=f.main?'#ff6f50':f.big?'#ffcc49':'#fffbd5'
   const str=f.main?'-'+f.amount:f.amount
   pen.strokeText(str,x,y);pen.fillText(str,x,y)
  }
  pen.globalAlpha=1
  if(b.streak>1&&b.comboTime>0){
   pen.textAlign='right';pen.font='italic bold '+clamp(H*.051,17,32)+'px system-ui';pen.lineWidth=4
   pen.strokeStyle='#572719';pen.fillStyle='#ffed98'
   const str=b.streak+' 连破'
   pen.strokeText(str,W-22,H*.34);pen.fillText(str,W-22,H*.34)
  }
  if(b.closest?.hp){
   const angle=delta(bearing(p,b.closest),yaw),sign=Math.sign(angle)
   if(abs(angle)>.97&&distance(p,b.closest)>3.25){
    pen.save();pen.translate(W/2+sign*(W*.44),H*.47);pen.rotate(angle)
    pen.beginPath();pen.moveTo(0,-13);pen.lineTo(8,6);pen.lineTo(0,3);pen.lineTo(-8,6);pen.closePath();pen.fillStyle='#d13124';pen.strokeStyle='#ffe9a2';pen.lineWidth=1.5;pen.fill();pen.stroke();pen.restore()
   }
  }
  radar(b)
  tint.style.opacity=max(flash,p.hp/p.max<.21?.27+.14*sin(clock*4):0)
 }
 function positionMenu(dt){
  const spin=.067*sin(clock*.5),ratio=W/H,azimuth=tall?.224:-.214
  hero.root.rotation.set(0,2.36+spin+azimuth+rotation,0)
  hero.update(clock,0,0,0);menuShadow.rotation.y=hero.root.rotation.y
  let dist=tall?max(8.1,3.91/ratio):max(5.61,6.9/ratio)
  let aim=tall?.065:dist*.373*ratio*.423
  camera.fov=41;camera.position.set(sin(azimuth)*dist,tall?1.35:1.05,cos(azimuth)*dist)
  camera.lookAt(-aim*cos(azimuth),tall?1.445:1.56,aim*sin(azimuth))
 }
 function positionBattle(b,dt){
  const p=b.player
  progress+=dt;flash=max(0,flash-3.75*dt);kick=max(0,kick-5.7*dt);quick=max(0,quick-dt)
  yaw+=delta(p.a,yaw)*(1-Math.exp(-dt*7.8))
  const crowd=b.closest&&distance(p,b.closest)<6
  height+=((crowd?1:0)-height)*(1-Math.exp(-dt*3))
  const d=tall?8.3:6.25,h=(tall?4.2:3.34)+height*1.66
  let x=p.x-d*sin(yaw),z=p.z+d*cos(yaw),r=hypot(x,z)
  if(r>51.4){x*=51.4/r;z*=51.4/r}
  camera.fov=(tall?61:54)+(b.dash>0?5*sin(PI*b.dash/1.13):0)+abs(p.v)*.12
  camera.position.set(x+(random()-.5)*kick*.11,h+(random()-.5)*kick*.11+.022*sin(p.step)*abs(p.v)/10,z)
  camera.lookAt(p.x+sin(yaw)*(tall?3.9:3.48),tall?1.32:1.05,p.z-cos(yaw)*(tall?3.9:3.48))
  for(let u of b.units){
   const {rig,shadow:s}=u.draw,alive=u.hp>0,fall=min(1,u.dead*2.1),a=u.act,blocked=u!==p&&hypot(u.x-x,u.z-z)<d*.49
   s.visible=rig.root.visible=u.dead<1.04&&!blocked
   if(!rig.root.visible)continue
   const pos=rig.root.position;pos.set(u.x,-1.48*max(0,u.dead-.56),u.z)
   rig.root.rotation.set(0,-u.a,fall*1.51,'YXZ')
   s.position.x=u.x;s.position.z=u.z;s.rotation.y=-u.a
   if(u.mounted){
    const focus=a?.bow&&a.target?clamp(delta(bearing(u,a.target),u.a),-1.4,1.4):0
    rig.update(b.time,u.step,abs(u.v),u.turn,a?.t??-1,u.hit,a?.bow||false,u===p&&b.dash>0?sin(PI*b.dash/1.13):0,1,focus)
   }else rig.update(b.time,u.step,abs(u.v),a?.t??-1,u.hit)
   u.draw.dust-=dt
   if(u.mounted&&abs(u.v)>3&&u.draw.dust<0&&alive){
    dust(u);u.draw.dust=u===p?.043:.16
   }
  }
 }
 function frame(b,dt,interval){
  clock+=dt
  if(b)positionBattle(b,dt);else positionMenu(dt)
  camera.updateProjectionMatrix()
  updateWorld(clock,camera);hero.root.updateMatrixWorld(true)
  for(let [cast,body] of casts){
   cast.visible=body.visible&&(!b||b.player.dead<.9)&&(!b||adaptive>.71||save.quality===2)
   cast.matrix.copy(body.matrixWorld)
   cast.matrixWorldNeedsUpdate=true
  }
  renderer.render(scene,camera)
  if(b)combatHUD(b,dt)
  if(b&&!save.quality&&interval<.24){
   timer+=interval;ticks++
   if(ticks>50){
    const old=adaptive
    if(timer/ticks>.036)adaptive=max(.60,adaptive-.12)
    else if(timer/ticks<.019)adaptive=min(1,adaptive+.05)
    if(old!==adaptive)resize()
    timer=ticks=0
   }
  }
 }
 resize()
 return {start,remove,spawn,burst,home,resize,frame,rotate(dx){rotation+=dx*TAU/min(860,W*1.32)}}
}
