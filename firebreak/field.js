import * as T from './three.js'
import {makeHands,makeSoldier} from './models.js'
import {buildWorld} from './world.js'
import {Terrain} from './nav.js'
import {clamp,bearing,delta,distance,points} from './mission.js'
const {sin,cos,PI,random}=Math,V=T.Vector3
const mix=(x,y,t)=>x+(y-x)*t
const white=0xfff2bc
function glowMap(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=64
  const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(32,32,0,32,32,32)
  g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffc5');g.addColorStop(.6,'#ffffff68');g.addColorStop(1,'#fff0')
  ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
  return new T.CanvasTexture(canvas)
}
export class Field{
  constructor(canvas,notify,finish){
    this.finish=finish;this.notify=notify
    this.renderer=new T.WebGLRenderer({canvas,antialias:devicePixelRatio<1.6,alpha:false,powerPreference:'high-performance'})
    this.scene=new T.Scene()
    this.cam=new T.PerspectiveCamera(60,1,.035,260)
    this.scene.add(this.cam)
    this.world=buildWorld(this.scene);this.nav=new Terrain(this.world.blocks)
    this.hands=makeHands()
    this.cam.add(this.hands.root)
    // The view model has a separate depth pass to avoid clipping into cover.
    this.hands.root.traverse(obj=>{if(obj.isMesh)obj.layers.set(1)})
    this.scene.traverse(m=>{if(m.isLight)m.layers.enable(1)})
    this.renderer.autoClear=false
    this.glow=glowMap();this.pool=[];this.rays=[]
    this.disc=new T.PlaneGeometry(1,1)
    this.dark=new T.MeshBasicMaterial({map:this.glow,color:0x321e18,transparent:true,depthWrite:false,opacity:.82})
    this.gold=new T.MeshBasicMaterial({color:0xffcf6f,side:T.DoubleSide,transparent:true,opacity:.8,depthWrite:false})
    this.ring=new T.Mesh(new T.RingGeometry(4.32,4.5,64),this.gold)
    this.ring.rotation.x=-PI/2;this.scene.add(this.ring)
    this.marker=new T.Mesh(new T.RingGeometry(1.3,1.4,32),new T.MeshBasicMaterial({color:0x82edcb,side:T.DoubleSide}))
    this.marker.rotation.x=-PI/2;this.scene.add(this.marker)
    this.flags=points.map(point=>{
      const root=new T.Group()
      root.position.set(point.x+2.4,0,point.z-1.55)
      const wood=new T.Mesh(new T.CylinderGeometry(.035,.05,4.1,8),new T.MeshLambertMaterial({color:0x624125}))
      wood.position.y=2.05;root.add(wood)
      const cloth=new T.Mesh(new T.PlaneGeometry(1.5,.9,12,1).translate(-.75,0,0),new T.MeshLambertMaterial({side:T.DoubleSide,color:0xc62d1b}))
      cloth.position.y=3.5;root.add(cloth);this.scene.add(root)
      return cloth
    })
    this.bomb=new T.Mesh(new T.CapsuleGeometry(.098,.21,4,6),new T.MeshLambertMaterial({color:0x414324}))
    this.scene.add(this.bomb)
    for(let i=0;i<48;i++){
      const m=new T.Sprite(new T.SpriteMaterial({map:this.glow,transparent:true,depthWrite:false}))
      m.visible=false;this.scene.add(m);this.pool.push(m)
    }
    for(let i=0;i<20;i++){
      const geo=new T.BufferGeometry().setFromPoints([new V(),new V()])
      const m=new T.Line(geo,new T.LineBasicMaterial({color:white,transparent:true,opacity:.93,depthWrite:false}))
      m.frustumCulled=false;m.visible=false;this.rays.push(m);this.scene.add(m)
    }
    this.res=1;this.draws=0;this.frameTime=0
    this.resize()
  }
  resize(){
    const w=innerWidth,h=innerHeight
    this.cam.aspect=w/h;this.cam.updateProjectionMatrix()
    this.renderer.setPixelRatio(Math.min(1.85,devicePixelRatio,Math.sqrt(1700000/(w*h)))*this.res)
    this.renderer.setSize(w,h,false)
  }
  actor(kind,id){
    const model=makeSoldier(kind,id)
    this.scene.add(model.root)
    const shadow=new T.Mesh(this.disc,this.dark)
    shadow.rotation.set(-PI/2,0,-.63);shadow.scale.set(1.08,2.6,1)
    this.scene.add(shadow)
    return {kind,id,model,shadow,weapon:0}
  }
  clear(){
    for(const m of [...this.pool,...this.rays])m.visible=false
    this.ads=0;this.third=true;this.shoulder=1
  }
  switchView(fp){
    const p=this.m.hero,a=this.target()
    if(fp&&a&&this.m.assist){
      p.yaw=bearing(p,a);p.pitch=Math.atan2(-.34,distance(p,a))
    }
  }
  camera(dt){
    const c=this.cam,m=this.m,p=m.hero,s=sin(p.yaw),q=cos(p.yaw)
    this.ads=m.fp?mix(this.ads,+m.ads,Math.min(1,dt*16)):0
    const zoom=this.ads,portrait=c.aspect<1
    c.fov=(m.fp?60-18*zoom:62)+(portrait?10:0)
    c.updateProjectionMatrix()
    const shake=m.shake,step=p.speed*(1-zoom)*sin(m.walk*4.43)
    let cx=p.x,cy=1.59+.025*step,cz=p.z,rot=p.yaw,tilt=p.pitch+m.kick
    if(!m.fp){
      const side=portrait?.58:.74,back=portrait?3.95:3.56
      const dx=side*q-s*back*cos(p.pitch),dz=side*s+q*back*cos(p.pitch),dy=.64-back*sin(p.pitch)
      const k=this.nav.trace(cx,cy,cz,cx+dx,cy+dy,cz+dz,.17)
      this.shoulder=k<this.shoulder?k:mix(this.shoulder,k,Math.min(1,dt*9))
      cx+=dx*this.shoulder;cy+=dy*this.shoulder;cz+=dz*this.shoulder
      rot-=.039*this.shoulder;tilt-=.04*this.shoulder
    }
    c.position.set(cx,cy,cz)
    c.rotation.set(tilt+shake*.09*(random()-.5),-rot+shake*.1*(random()-.5),step*.004,'YXZ')
    c.updateMatrixWorld()
    this.hands.root.visible=m.fp
    this.hands.root.scale.setScalar(1)
    this.hands.root.position.x=portrait?-.041*(1-zoom):0
    this.handTime=(this.handTime||0)+dt
    this.hands.pose(this.handTime,p.speed,p.pitch,p.recoil,0,m.reload,m.weapon,zoom)
  }
  target(grenade=false){
    const m=this.m,p=m.hero
    let best=Infinity,choice=null
    const dir=this.cam.getWorldDirection(new V()),origin=this.cam.position
    for(const a of m.foes){
      if(a.hp<=0||!this.nav.visible(p,a))continue
      const v=new V(a.x,1.24,a.z).sub(origin),f=v.dot(dir)
      if(f<=0||f>(grenade?33:68))continue
      v.addScaledVector(dir,-f)
      const h=Math.hypot(v.x,v.z),y=Math.abs(v.y)
      const assist=(m.assist||grenade)?Math.min(grenade?2.8:1.46,f*(grenade?.105:m.ads?.035:.061)):0
      const error=Math.hypot(h/(.34+assist),Math.max(0,y-.26)/(.39+assist))
      if(error>1||error+f*.0015>=best)continue
      best=error+f*.0015;choice=a
    }
    return choice
  }
  place(a){
    const m=this.m,p=a.model,hero=a===m.hero
    p.root.position.set(a.x,0,a.z);p.root.rotation.y=-a.yaw
    p.root.visible=a.dying<4&&!(hero&&(m.fp||this.shoulder<.45))
    if(!hero&&distance(a,this.cam.position)<.82)p.root.visible=false
    a.shadow.visible=a.dying<4;a.shadow.position.set(a.x-.34,.027,a.z+.54)
    if(p.root.visible)p.pose(m.time,a.speed,a.pitch,a.recoil,Math.min(1,a.dying*1.75),hero?m.reload:0,a.weapon)
  }
  puff(pos,size,colour,life,dx=0,dy=0,dz=0,expansion=0){
    const m=this.pool.find(t=>!t.visible)||this.pool[0]
    m.position.copy(pos);m.scale.setScalar(size);m.visible=true
    m.material.color.setHex(colour);m.material.opacity=1
    m.userData={life,ttl:life,dx,dy,dz,size,expansion}
  }
  fire(a,t,miss=false){
    const fp=a===this.m.hero&&this.m.fp
    const origin=(fp?this.hands:a.model).muzzle.getWorldPosition(new V())
    if(fp&&this.ads>.7)origin.y+=.04
    const end=new V()
    if(t){
      end.set(t.x+(miss?(random()>.5?1:-1)*(.7+random()):0),miss?.68+random()*1.6:1.23,t.z)
      if(t===this.m.hero&&!miss)end.y=1.44
    }else{
      const c=this.cam.position
      end.copy(c).addScaledVector(this.cam.getWorldDirection(new V()),70)
      const f=this.nav.trace(c.x,c.y,c.z,end.x,end.y,end.z)
      end.lerpVectors(c,end,f)
    }
    const line=this.rays.find(t=>!t.visible)||this.rays[0]
    const attr=line.geometry.attributes.position
    attr.setXYZ(0,origin.x,origin.y,origin.z);attr.setXYZ(1,end.x,end.y,end.z)
    attr.needsUpdate=true;line.visible=true;line.material.opacity=.88;line.userData.life=.09
    this.puff(origin,fp?.225:.76,0xffa129,.09)
    this.puff(origin,fp?.12:.45,0xfffbd8,.065)
    this.puff(origin,fp?.07:.21,0xe9d4ad,.27,.02,.38,.04,fp?.11:.38)
    if(!t||miss)this.puff(end,.28,0xe8bd84,.34,0,.4,0,.6)
  }
  blast(g){
    this.puff(g,7.7,0xff8c26,.39,0,1,0,2)
    this.puff(g,5,0xffe7aa,.27,0,3,0,2)
    for(let i=0;i<20;i++){
      const a=i*PI/10,v=2+random()*6
      this.puff(g,i%2?.48:1.3,i%2?0xf59633:0x5c5145,.55+random()*.8,cos(a)*v,random()*5,sin(a)*v,i%2?-.35:3.8)
    }
  }
  draw(dt){
    const m=this.m
    for(const a of m.units)this.place(a)
    this.world.update(m.time,dt)
    this.ring.position.set(m.goal.x,.036,m.goal.z)
    this.gold.opacity=.57+.28*sin(m.time*2.5)
    this.marker.visible=!!m.rally
    if(m.rally)this.marker.position.set(m.rally.x,.045,m.rally.z)
    this.flags.forEach((cloth,i)=>{
      const ours=i<m.stage||i===m.stage&&m.wave
      cloth.parent.visible=i<=m.stage
      cloth.material.color.setHex(ours?0xd22e16:0xd99a39)
      cloth.position.y=ours?3.48:i===m.stage?1.9+1.58*m.progress:1.9
      const attr=cloth.geometry.attributes.position
      for(let k=0;k<attr.count;k++){
        const x=attr.getX(k);attr.setZ(k,-x*.16*sin(m.time*4.7+x*4))
      }
      attr.needsUpdate=true
    })
    this.bomb.visible=!!m.grenade
    if(m.grenade){this.bomb.position.copy(m.grenade);this.bomb.rotation.x=m.time*11}
    for(const item of this.pool){
      if(!item.visible)continue
      const d=item.userData;d.life-=dt
      if(d.life<=0){item.visible=false;continue}
      item.position.x+=dt*d.dx;item.position.y+=dt*d.dy;item.position.z+=dt*d.dz
      item.material.opacity=Math.min(1,1.4*d.life/d.ttl)
      item.scale.setScalar(d.size+(1-d.life/d.ttl)*d.expansion)
    }
    for(const line of this.rays)if(line.visible){
      line.material.opacity=Math.max(0,(line.userData.life-=dt)*10)
      if(line.userData.life<=0)line.visible=false
    }
    const r=this.renderer
    r.clear();this.cam.layers.set(0);r.render(this.scene,this.cam)
    if(m.fp){
      r.clearDepth();this.cam.layers.set(1)
      const bg=this.scene.background
      this.scene.background=null
      r.render(this.scene,this.cam);this.scene.background=bg;this.cam.layers.set(0)
    }
  }
}
