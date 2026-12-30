import {makeStreets} from './streets2d.js'
import {paintCar,paintPerson} from './sprites2d.js'
const {sin,cos,PI,max,min,abs}=Math
export function compatibility(canvas,get){
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 let pixel=1,streets,frame=0,age=0,mark=null,particles=[]
 function strike(q,e,ko,blood){
  age=0;mark={x:e.x,z:e.z,ko:ko&&blood}
  for(let i=0;i<(ko?28:12);i++){
   let a=q.a+(Math.random()-.5)*3,v=1+Math.random()*4
   particles.push({x:e.x,z:e.z,vx:-sin(a)*v,vz:-cos(a)*v,t:0,hue:blood&&i%4?'#d50d45':'#ffdaa2',w:.03+Math.random()*.069})
  }
 }
 function render(){
  const {city,t,yaw,car,p,traffic,parked,cops,rivals,hit,move,loot,g,chevrons,slowmo,red,blood}=get()
  if(!streets)streets=makeStreets(city.blocks)
  const w=canvas.width,h=canvas.height,dt=min(.09,(performance.now()-frame)/1000)
  frame=performance.now();age+=dt
  let cut=mark?.ko&&blood?Math.min(1,age*8)*max(0,min(1,(.93-age)/.48)):0
  const zoom=(car?min(h/53,w/31):min(h/26,w/18))*(1+cut*1.68)
  const x=p.x*(1-cut*.54)+(mark?.x||0)*cut*.54,z=p.z*(1-cut*.54)+(mark?.z||0)*cut*.54
  ctx.setTransform(1,0,0,1,0,0);ctx.save()
  ctx.translate(w*.5,h*(car?.61:.55));ctx.scale(zoom,zoom);ctx.rotate(yaw+cut*.12);ctx.translate(-x,-z)
  streets(ctx,x,z,yaw,zoom,t)
  function near(o){return abs(o.x-p.x)<w/zoom+h/zoom&&abs(o.z-p.z)<h/zoom+w/zoom}
  if(g&&near(g)){
   ctx.save();ctx.lineWidth=.19;ctx.strokeStyle=g.color;ctx.fillStyle=g.color+'27'
   ctx.beginPath();ctx.arc(g.x,g.z,3.3+.35*sin(t*3),0,PI*2);ctx.stroke();ctx.fill()
   ctx.translate(g.x,g.z);ctx.rotate(-yaw+PI/4);ctx.fillStyle=g.color;ctx.fillRect(-.6,-.6,1.2,1.2);ctx.restore()
  }
  for(const m of chevrons)if(m.visible){
   ctx.save();ctx.translate(m.position.x,m.position.z);ctx.rotate(-m.rotation.y);ctx.strokeStyle=g?.color||'#ffda52';ctx.lineWidth=.22
   ctx.beginPath();ctx.moveTo(-.91,.47);ctx.lineTo(0,-.39);ctx.lineTo(.91,.47);ctx.stroke();ctx.restore()
  }
  for(const l of loot)if(near(l)){
   ctx.save();ctx.translate(l.x,l.z);ctx.rotate(-yaw);ctx.fillStyle='#12352e';ctx.strokeStyle='#89ffcf';ctx.lineWidth=.14;ctx.beginPath();ctx.arc(0,0,1.05,0,PI*2);ctx.fill();ctx.stroke()
   ctx.textAlign='center';ctx.font='bold 1.5px Arial';ctx.fillStyle='#89ffcf';ctx.fillText('$',0,.5);ctx.restore()
  }
  for(const c of [...parked,...traffic.traffic])if(near(c))paintCar(ctx,c,t,false)
  for(const c of cops)if(c.active&&near(c))paintCar(ctx,{...c,type:'police',color:0xf2f4ee},t,false)
  for(const a of traffic.walkers)if(near(a))paintPerson(ctx,a,t,a.id%4<2?'man':'woman',a.speed,0)
  for(const e of rivals)if(e.hp>0||e.fall>0){
   ctx.save();ctx.globalAlpha=e.hp?1:min(1,e.fall*2)
   paintPerson(ctx,e,t,'rival',e.hp?1:0,e.cd>1.6?(1.96-e.cd)/.36:0);ctx.restore()
   if(e.hp){ctx.save();ctx.translate(e.x,e.z);ctx.rotate(-yaw);ctx.fillStyle='#240c26';ctx.fillRect(-.7,-1.42,1.4,.19);ctx.fillStyle='#ff416e';ctx.fillRect(-.7,-1.42,Math.min(1.4,e.hp*.37),.19);ctx.restore()}
  }
  if(car)paintCar(ctx,{...car,...p,color:car.mesh.userData.paint.color.getHex()},t,true)
  else paintPerson(ctx,p,t,'hero',move,hit?1-hit/.39:0)
  ctx.save()
  for(let i=particles.length-1;i>=0;i--){
   let a=particles[i];a.t+=dt*(slowmo>0?.41:1)
   if(a.t>.95){particles.splice(i,1);continue}
   ctx.globalAlpha=1-a.t;ctx.strokeStyle=a.hue;ctx.lineWidth=a.w;ctx.lineCap='round'
   let k=.5-.5*(1-min(1,a.t*1.8))**2
   ctx.beginPath();ctx.moveTo(a.x+k*a.vx,a.z+k*a.vz);ctx.lineTo(a.x+(k+.04)*a.vx,a.z+(k+.04)*a.vz);ctx.stroke()
  }
  ctx.restore();ctx.restore()
  const grad=ctx.createRadialGradient(w*.5,h*.55,0,w*.5,h*.55,max(w,h)*.66)
  grad.addColorStop(0,'#0c0c2200');grad.addColorStop(.5,'#0c0c2200');grad.addColorStop(1,'#0c072d88')
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 }
 return {flat:true,render,strike,setPixelRatio(n){pixel=n},setSize(w,h){canvas.width=Math.floor(w*pixel);canvas.height=Math.floor(h*pixel)}}
}
