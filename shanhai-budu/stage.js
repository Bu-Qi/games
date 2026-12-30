// Screen-space stage layered over painted environments. 3D camera is orthographic.
const $=q=>document.querySelector(q), host=$('#stage'), canvas=$('#effects'), ctx=canvas.getContext('2d')
const model=$('#hero'), shadow=$('#shadow'), standin=$('#double')
let w,h,r,scene='home',ch=0,renderer,camera,room,player,loading,rotation=Math.PI,yaw=rotation,walk=0,x=.5,y=.86,path,attackAt=-5,paintAt=0,fx=[]
const cos=Math.cos,sin=Math.sin,tau=Math.PI*2,clamp=(a,l=0,m=1)=>Math.min(m,Math.max(l,a))
function resize(){
 w=host.clientWidth;h=host.clientHeight;r=Math.min(2,devicePixelRatio,1550/h)
 canvas.width=Math.ceil(w*r);canvas.height=Math.ceil(h*r);ctx.setTransform(r,0,0,r,0,0)
 if(renderer){
  renderer.setSize(w,h,false);renderer.setPixelRatio(r)
  camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix()
 }
}
new ResizeObserver(resize).observe(host);resize()
export async function loadHero(){
 if(loading)return;loading=true
 try{
  
  let gl=model.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'})
  if(!gl)throw Error('WebGL2 unavailable')
  const [T,{createHero}]=await Promise.all([import('./three.js'),import('./hero.js')])
  renderer=new T.WebGLRenderer({canvas:model,context:gl,antialias:true,alpha:true})
  renderer.setClearColor(0,0);room=new T.Scene()
  camera=new T.OrthographicCamera(-1,1,1,-1,1,5000)
  camera.position.z=2100
  room.add(new T.HemisphereLight(0xfff5ec,0xb5c9e5,1.32))
  function sun(c,v,a,b,d){let light=new T.DirectionalLight(c,v);light.position.set(a,b,d);room.add(light)}
  sun(0xfff0d1,1.72,-3,6,4);sun(0x6adffe,1.17,3,1,-4);sun(0xffd491,2.22,-1,3,-5)
  player=createHero();room.add(player.root);resize()
  model.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.remove('webgl');fallback()})
  model.addEventListener('webglcontextrestored',()=>{host.classList.add('webgl');resize()})
  host.classList.add('webgl')
 }catch(e){fallback()}
}
export function stage(s,n,pos){
 scene=s;ch=n;path=null;fx=[];attackAt=-5;host.dataset.scene=s;walk=0
 if(s==='map'||s==='battle'||s==='view'){
  loadHero()
  ;[x,y]=(pos?.length===2&&pos.every(Number.isFinite)?pos:null)||(s==='map'?[.5,.875]:s==='battle'?[.33,.748]:[.5,.81])
  rotation=yaw=s==='battle'?2.57:s==='map'?Math.PI+.36:-.3
 }
}
export function rotate(d){yaw+=d}
export function move(a,b,done){
 if(scene!=='map')return
 const len=Math.hypot((a-x)*w,(b-y)*h)
 path={a,b,x,y,at:performance.now()/1000,duration:clamp(len/(h*.35),.28,1.64),done}
 yaw=Math.atan2(a-x,(b-y)*3.8)
 ripple(a,b,'#fff1ba')
}
export function strike(type){
 attackAt=performance.now()/1000
 fx.push({type,x:.51,y:.30,at:attackAt+.155,time:type==='ultimate'?1.14:.78})
}
export function ripple(x,y,c='#ffdf97',type='ring'){fx.push({type,x,y,c,at:performance.now()/1000,time:.72})}
const motes=Array.from({length:76},(_,i)=>({x:Math.random(),y:Math.random(),a:Math.random()*tau,s:Math.random(),i}))
function ring(x,y,rad,ry,c,l=1){
 ctx.beginPath();ctx.ellipse(x,y,rad,ry,0,0,tau);ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke()
}
function flourish(t){
 ctx.clearRect(0,0,w,h)
 const home=scene==='home',wet=ch===2&&!home
 for(const m of motes){
  let petals=(ch<=1||home)&&m.i<14
  const px=((m.x+.06*sin(m.a+t*.55)+t*(petals?.028:.006)+1)%1)*w
  let py=(m.y+t*(.014+m.s*(petals?.055:.042)))%1*h
  const size=(.3+m.s)*w/160
  if(!petals)py=h-py
  if(petals){
   ctx.save();ctx.translate(px,py);ctx.rotate(m.a+sin(t+m.a)*2.5);ctx.fillStyle='#ffc5c5';ctx.globalAlpha=.38+m.s*.49
   ctx.beginPath();ctx.ellipse(0,0,1.78*size,(.16+Math.abs(sin(t*2+m.a)))*.78*size,0,0,tau);ctx.fill();ctx.restore()
  }else{
   ctx.globalAlpha=(.5+.45*sin(2*t+m.a))*Math.min(py/h*4,1);ctx.fillStyle=wet?'#b4ffff':'#ffdf7c'
   const rad=size*.69
   ctx.beginPath();ctx.arc(px,py,rad,0,tau);ctx.fill()
   ctx.globalAlpha*=.19;ctx.beginPath();ctx.arc(px,py,rad*2.4,0,tau);ctx.fill()
  }
 }
 ctx.globalAlpha=1
 if(scene==='view'||scene==='battle'){
  const R=Math.min(.31*w,.18*h)
  ctx.save();ctx.translate(x*w,y*h);ctx.scale(1,.24);ctx.rotate(t*.26)
  ctx.globalAlpha=.71;ctx.shadowColor='#55edff';ctx.shadowBlur=8
  ring(0,0,R,R,'#9ffbe6',2);ring(0,0,R*.91,R*.91,'#fbd997',1.4)
  for(let i=0;i<24;i++){
   ctx.rotate(tau/24);ctx.beginPath();ctx.moveTo(0,-R*.87);ctx.lineTo(0,-R*(i%3?.78:.55));ctx.stroke()
   if(!(i%3)){ctx.beginPath();ctx.moveTo(-R*.24,-R*.73);ctx.lineTo(0,-R*.44);ctx.lineTo(R*.24,-R*.73);ctx.stroke()}
  }
  ctx.restore()
 }
 fx=fx.filter(f=>t-f.at<f.time)
 for(const f of fx){
  let p=(t-f.at)/f.time;if(p<0)continue
  ctx.save();ctx.translate(f.x*w,f.y*h)
  if(f.type==='ring'){
   ctx.globalAlpha=1-p;ring(0,0,46*Math.sqrt(p),15*Math.sqrt(p),f.c,2)
  }else{
   const burst=f.type==='ultimate',bad=f.type==='harm',guard=f.type==='shield'
   const c=bad?'#ff4b22':guard?'#75ffbc':burst?'#ffd76a':'#42faff'
   ctx.globalCompositeOperation='lighter';ctx.shadowBlur=14;ctx.shadowColor=c
   ctx.globalAlpha=1-p
   const rad=(.1+.38*Math.sqrt(p))*w
   if(guard||burst){ring(0,0,rad,rad,c,3);ring(0,0,rad*.86,rad*.86,c)}
   for(let j=0;j<(burst?9:guard?0:2);j++){
    let a=j*1.3-.76+p*.34
    ctx.save();ctx.rotate(a)
    let L=w*.7*Math.sin(Math.min(1,p*3)*1.57)
    ctx.fillStyle=j%2?c:'#fff9d7';ctx.beginPath()
    ctx.moveTo(-L,0);ctx.quadraticCurveTo(0,-w*.13,L,0);ctx.quadraticCurveTo(0,(-.04-p*.09)*w,-L,0);ctx.fill()
    ctx.restore()
   }
   for(let i=0;i<23;i++){
    let d=rad*(.42+.56*sin(i*76)),a=i*2.48
    ctx.strokeStyle=i%2?c:'#fff';ctx.lineWidth=i%4+1
    ctx.beginPath();ctx.moveTo(d*cos(a),d*sin(a));ctx.lineTo((d+25)*cos(a),(d+25)*sin(a));ctx.stroke()
   }
  }
  ctx.restore()
 }
}
const sprites={}
function fallback(){
 for(let name of ['turn','motion']){
  const img=new Image()
  img.onload=()=>{sprites[name]=img;if(name==='turn')host.classList.add('multi')}
  img.src=name+'.webp'
 }
}
function animateFallback(px,py,scale,attack,t,view,battle){
 const moving=walk>.3,active=attack>0&&attack<1
 const angle=(((Math.round(rotation/tau*16)%16)+16)%16)
 const name=moving||active?'motion':'turn'
 const i=moving?Math.floor(t*13)%8:active?Math.round(attack*7)+8:view?angle:battle?7:7
 const img=sprites[name],flip=moving&&sin(rotation)<0
 const spec=img?'width:'+scale*img.naturalWidth/img.naturalHeight+'px;background-image:url('+img.src+');background-size:400% 400%;background-position:'+(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%;'+(flip?'transform:translate(-50%,-98%) scaleX(-1);':''):''
 const style='left:'+px+'px;top:'+py+'px;height:'+scale+'px;'+spec
 if(standin.dataset.frame!==style){standin.style.cssText=style;standin.dataset.frame=style}
}
let prev=0
function frame(now){
 requestAnimationFrame(frame)
 if(document.hidden)return
 const t=now/1000,dt=Math.min(.06,t-prev)
 if(dt<.015)return
 prev=t
 const view=scene==='view',battle=scene==='battle',map=scene==='map'
 if(view||battle||map){
  let done
  if(path){
   const p=clamp((t-path.at)/path.duration)
   x=path.x+(path.a-path.x)*p;y=path.y+(path.b-path.y)*p
   if(p===1){done=path.done;path=null;yaw=Math.PI+(x-.5)*.7}
  }
  walk+=((path?1:0)-walk)*Math.min(1,dt*10)
  rotation+=Math.atan2(sin(yaw-rotation),cos(yaw-rotation))*Math.min(1,dt*12)
  const scale=h*(view?.58:battle?.275:.157+(y-.58)*.43)
  let attack=clamp((t-attackAt)/.78),dash=Math.sin(attack*Math.PI)**2
  let px=x*w+dash*.105*w,py=y*h-dash*.073*h
  shadow.style.cssText='left:'+px+'px;top:'+py+'px;width:'+scale*.41+'px;height:'+scale*.089+'px'
  if(player&&host.classList.contains('webgl')){
   player.root.scale.setScalar(scale/1.9)
   player.root.position.set(px-w/2,h/2-py,0)
   player.root.rotation.set(view?.04:.115,rotation,0,'XYZ');player.update(t,walk,attack===1?0:attack)
   renderer.render(room,camera)
  }else animateFallback(px,py,scale,attack,t,view,battle)
  done?.(x,y)
 }
 if(t-paintAt>1/35||fx.length){flourish(t);paintAt=t}
}
requestAnimationFrame(frame)
