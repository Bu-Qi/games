export const points=[
  {x:0,z:8,name:'村口',line:'突破村口封锁',spawn:[[0,10],[-5,7],[5,9],[-2,1],[4,3]]},
  {x:-9,z:-18,name:'磨坊',line:'攻占磨坊前院',spawn:[[-11,-13],[-6,-14],[-2,-17],[-14,-19],[-8,-22],[1,-23]]},
  {x:5,z:-46,name:'炮楼',line:'夺取炮楼阵地',spawn:[[-3,-45],[4,-38],[10,-40],[12,-45],[2,-47],[6,-51],[-6,-48]]}
]
const reserve=[[[-14,-57],[-12,-56],[-10,-54],[20,-60],[22,-58]],[[24,-34],[21,-38],[-15,-30],[-19,-32],[-20,-28],[-14,-27]]]
export const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z)
export const bearing=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
export const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))
const {sin,cos,random,PI}=Math
const slots=[[-2,1.6],[2.5,1],[-3.8,-2.1],[3.8,-2.4]]
export const cap=[5,30]
const alive=a=>a.hp>0
function place(a,pos,hp=100){
  Object.assign(a,{...pos,hp,dying:0,recoil:0,speed:0,pitch:0,yaw:0,timer:1+random(),think:0,walkTo:null,target:null,alert:0,flash:0,mark:0})
}
export class Mission {
  constructor(nav,fx,sound){
    this.nav=nav;this.fx=fx;this.snd=sound
    this.hero=fx.actor('hero',0)
    this.team=slots.map((_,i)=>fx.actor('ally',i))
    this.foes=Array.from({length:7},(_,i)=>fx.actor('enemy',i))
    this.units=[this.hero,...this.team,...this.foes]
  }
  get goal(){return points[this.stage]}
  get left(){return this.foes.filter(alive).length}
  get live(){return this.team.filter(alive).length}
  get objective(){
    if(this.wave)return '反扑 '+this.wave+'/2　余敌 '+this.left
    if(this.left)return '清除日军　剩 '+this.left+' 人'
    if(this.inside)return '占领中　'+Math.floor(this.progress*100)+'%'
    return '进入旗圈　'+Math.ceil(distance(this.hero,this.goal))+' 米'
  }
  start(hard,retry){
    this.hard=hard
    if(!retry)this.save={stage:0,time:0,kills:0,teamKills:0}
    Object.assign(this,this.save)
    this.finished=false;this.fp=false;this.ads=false;this.grenade=null;this.grenadeTime=0
    this.hurt=0;this.hit=0;this.kick=0;this.shake=0;this.steptime=0
    this.weapon=0;this.ammo=[5,30];this.stock=[45,120];this.bombs=3
    this.reload=0;this.shotTime=0;this.rest=0;this.walk=0
    const start=this.stage?points[this.stage-1]:{x:0,z:30}
    place(this.hero,{x:start.x,z:start.z})
    this.hero.yaw=bearing(this.hero,this.goal)
    this.hero.pitch=-.032
    slots.forEach(([x,z],i)=>{
      const a=this.team[i]
      place(a,this.nav.safe(start.x+x,start.z-z))
      a.yaw=this.hero.yaw;a.weapon=i===1?1:0
    })
    this.hero.weapon=0;this.fx.clear()
    this.begin()
    this.hint=this.stage?0:6
  }
  begin(){
    this.wave=0;this.progress=0;this.inside=false
    this.order('follow',true);this.spawn(this.goal.spawn)
    this.fx.notify(this.stage?'已补给　·　下一目标 '+this.goal.name:'一班，跟我冲过村口！',2.6)
  }
  spawn(arr){
    this.foes.forEach((a,i)=>{
      if(i>=arr.length){a.hp=0;a.dying=20;return}
      const [x,z]=arr[i]
      place(a,this.nav.safe(x,z))
      a.home={x:a.x,z:a.z}
      a.yaw=bearing(a,this.hero)
      a.weapon=this.stage&&i%4===3?1:0
      a.timer=1.4+random()*1.8
      a.think=i*.045;a.alert=this.wave?10:0
    })
  }
  order(mode,quiet=false,pos=null){
    if(!quiet&&!this.live){this.fx.notify('队员已倒下，占领后可获得增援');return}
    this.command=mode;this.rally=pos
    for(const a of this.team){a.hold={x:a.x,z:a.z};a.think=0}
    if(!quiet){this.snd.order();this.fx.notify({follow:'一班，跟紧我！',hold:'就地坚守，掩护射击！',push:'向'+this.goal.name+'突击！',rally:'向标记点集结！'}[mode],1.6)}
  }
  resupply(){
    this.hero.hp=100;this.stock=[45,120];this.ammo=[5,30];this.bombs=3;this.reload=0
    for(let i=0;i<4;i++){
      const a=this.team[i]
      if(!alive(a)||distance(a,this.hero)>22) place(a,this.nav.safe(this.hero.x+slots[i][0],this.hero.z+slots[i][1]))
      a.hp=100
    }
    this.snd.order()
  }
  capture(dt){
    const d=distance(this.hero,this.goal)
    this.inside=d<4.5
    if(this.wave){
      if(this.left===0){
        if(this.wave===2){this.finish(true);return}
        if((this.delay-=dt)<=0)this.counter()
      }else if(d>14&&this.time>this.warnAt){this.fx.notify('返回炮楼阵地！');this.warnAt=this.time+5}
    }else if(!this.left){
      this.progress=clamp(this.progress+(this.inside?.72:-.2)*dt,0,1)
      if(this.progress>=1){
        this.resupply()
        if(this.stage===2)this.counter()
        else{
          this.stage++
          this.save={stage:this.stage,time:this.time,kills:this.kills,teamKills:this.teamKills}
          this.begin()
        }
      }
    }
  }
  counter(){
    this.wave++;this.delay=2.3;this.warnAt=this.time+6
    this.spawn(reserve[this.wave-1]);this.order('push',true)
    this.fx.notify('守住炮楼！日军从'+(this.wave===1?'北':'南')+'面反扑',3.5)
  }
  finish(won){if(!this.finished){this.finished=true;this.snd.win(won);this.fx.finish(won)}}
  reloadGun(){
    const w=this.weapon
    if(this.reload||this.ammo[w]>=cap[w])return
    if(!this.stock[w]){this.fx.notify('弹药耗尽，切换武器或使用手榴弹');return}
    this.reload=.0001;this.ads=false;this.snd.reload(w)
  }
  change(){
    this.weapon=1-this.weapon;this.hero.weapon=this.weapon
    this.ads=false;this.reload=0;this.shotTime=.29;this.snd.click()
    if(!this.ammo[this.weapon])this.reloadGun()
  }
  view(fp){
    if(this.fp===fp)return
    this.fx.switchView(fp)
    this.fp=fp;this.ads=false;this.hint=0
  }
  damage(a,n,source){
    if(a.hp<=0)return
    a.hp=Math.max(0,a.hp-n)
    if(a===this.hero){
      this.hurt=.42;this.lastFrom=bearing(a,source);this.shake=.08;this.rest=0;this.snd.hurt()
      if(!alive(a))this.finish(false)
    }else if(a.kind==='enemy'){
      a.alert=8;a.mark=2
      if(source===this.hero){
        this.hit=.22;this.killed=!alive(a);this.snd.hit(this.killed)
        if(this.killed)this.kills++
      }else if(!alive(a))this.teamKills++
    }
  }
  throw(){
    if(this.grenade||!this.bombs||this.reload)return
    const p=this.hero,{x,z}=p,t=this.fx.target(true)
    let d=clamp(t?distance(p,t):18+p.pitch*16,3,32),y=t?bearing(p,t):p.yaw
    this.grenade={x,z,y:1.45,x0:x,z0:z,dx:d*sin(y),dz:-d*cos(y),t:0,duration:.52+d*.025}
    this.bombs--;this.ads=false;this.snd.click()
  }
  fly(dt){
    const g=this.grenade
    if(!g)return
    g.t=Math.min(1,g.t+dt/g.duration)
    const x=g.x0+g.dx*g.t,z=g.z0+g.dz*g.t,y=1.45*(1-g.t)+.14+13*g.t*(1-g.t)
    const k=this.nav.trace(g.x,g.y,g.z,x,y,z,.07)
    g.x+=(x-g.x)*k;g.z+=(z-g.z)*k;g.y+=(y-g.y)*k
    if(k<1||g.t===1){
      this.fx.blast(g);this.shake=.22
      this.snd.boom(distance(this.hero,g),Math.sin(bearing(this.hero,g)-this.hero.yaw))
      for(const a of this.foes){
        const d=distance(a,g)
        if(d<7.3&&this.nav.trace(g.x,g.y+.45,g.z,a.x,1.4,a.z)>.97)this.damage(a,Math.max(35,205-d*20),this.hero)
      }
      this.grenade=null
    }
  }
  fire(){
    if(this.shotTime>0||this.reload||this.finished)return
    const w=this.weapon,p=this.hero
    if(!this.ammo[w]){
      if(this.stock[w])this.reloadGun()
      else if(this.ammo[1-w]||this.stock[1-w])this.change()
      else{this.fx.notify('弹药不足，寻找队员火力支援');this.shotTime=1}
      return
    }
    this.shotTime=w?.105:.68
    const a=this.fx.target(false)
    this.ammo[w]--;p.recoil=1;this.kick=w?.014:.042;this.snd.shot(w,'hero')
    this.fx.fire(p,a)
    if(a)this.damage(a,w?40:110,p)
    for(const f of this.foes)if(distance(p,f)<35)f.alert=6
    if(!this.ammo[w]&&this.stock[w])this.shotTime+=.04
  }
  squadGoal(a){
    if(this.command==='hold')return a.hold
    const follow=this.command==='follow',pivot=follow?this.hero:this.rally||this.goal
    const [x,z]=slots[a.id],yaw=follow?this.hero.yaw:0
    const X=pivot.x+x*cos(yaw)-z*sin(yaw),Z=pivot.z+x*sin(yaw)+z*cos(yaw)
    return this.nav.open(X,Z,.4)?{x:X,z:Z}:this.nav.safe(X,Z)
  }
  think(a){
    const enemy=a.kind==='enemy',p=this.hero
    let t=null,best=1e6
    for(const b of enemy?[p,...this.team]:this.foes){
      if(!alive(b))continue
      let d=distance(a,b)
      if(d>(enemy?30:31))continue
      if(!enemy&&a.weapon===1&&d>23)continue
      if(enemy&&b===p)d*=.87
      if(d<best&&this.nav.visible(a,b)){t=b;best=d}
    }
    a.target=t
    let goal,stop=1
    if(enemy){
      if(t){a.alert=6;stop=11+a.id%3*2;goal=t}
      else if(this.wave||a.alert>0||distance(a,p)<24||this.left<=2){
        goal=this.wave&&distance(p,this.goal)>6?this.goal:p;stop=.75
      }else goal=a.home
      if(!this.wave&&t&&distance(a,a.home)<2&&distance(a,p)>14&&a.id%2===0)goal=a.home
    }else{
      goal=this.squadGoal(a)
      stop=this.command==='follow'?1.05:.52
      if(t&&this.command==='push'&&distance(a,this.goal)<8)stop=6
    }
    a.walkTo=distance(a,goal)>stop?this.nav.waypoint(a,goal):null
    a.think=.23+random()*.13
  }
  soldier(a,dt){
    const enemy=a.kind==='enemy',p=this.hero
    if((a.think-=dt)<=0)this.think(a)
    a.alert=Math.max(0,a.alert-dt)
    const t=aliveTarget(a.target),f=a.walkTo
    const speed=enemy?(this.wave?3.25:1.88):5.8
    let vx=0,vz=0
    if(f&&distance(a,f)>.18){
      const y=bearing(a,f),v=Math.min(distance(a,f)/dt,speed)
      vx=v*sin(y);vz=-v*cos(y)
    }
    for(const b of this.units){
      if(b===a||!alive(b))continue
      const d=distance(a,b),radius=enemy||b!==p?.89:1.75
      if(d>0&&d<radius){const k=(radius-d)*7/d;vx+=(a.x-b.x)*k;vz+=(a.z-b.z)*k}
    }
    const oldx=a.x,oldz=a.z
    this.nav.move(a,vx*dt,vz*dt)
    a.speed=clamp(Math.hypot(oldx-a.x,oldz-a.z)/(dt*4.8),0,1)
    const yaw=t?bearing(a,t):a.speed>.1?Math.atan2(vx,-vz):enemy?a.yaw:p.yaw
    a.yaw+=delta(a.yaw,yaw)*Math.min(1,dt*10)
    a.timer=Math.max(0,a.timer-dt)
    if(t&&!a.timer&&Math.abs(delta(a.yaw,yaw))<.28&&this.nav.visible(a,t)){
      const d=distance(a,t),pan=sin(bearing(p,a)-p.yaw)
      a.timer=(a.weapon?.44:1.18)+random()*(a.weapon?.25:.77)
      a.recoil=1;a.mark=1.2
      this.snd.shot(a.weapon,a.kind,distance(p,a),pan)
      const chance=enemy?(this.hard?.52:.34):this.command==='push'?.38:.28
      const hit=random()<clamp(chance*(1.25-d*.02)*(a.weapon?.7:1),.12,.73)
      this.fx.fire(a,t,!hit)
      if(hit)this.damage(t,enemy?(a.weapon?7:13)*(t===p?1:1.4):(a.weapon?19:37),a)
    }
  }
  step(dt,input){
    this.time+=dt
    const p=this.hero
    this.hint-=dt;this.shotTime-=dt;this.rest+=dt
    for(const k of ['hurt','hit','shake'])this[k]=Math.max(0,this[k]-dt)
    this.kick*=Math.exp(-dt*13)
    if(this.rest>5)p.hp=Math.min(100,p.hp+dt*(this.hard?3:6))
    const f=input.forward,r=input.right,speed=Math.min(1,Math.hypot(f,r)),v=(this.ads?2.2:this.fp?4.3:5.5)*dt/Math.max(1,Math.hypot(f,r))
    const oldx=p.x,oldz=p.z
    this.nav.move(p,(f*sin(p.yaw)+r*cos(p.yaw))*v,(-f*cos(p.yaw)+r*sin(p.yaw))*v)
    const moved=Math.hypot(p.x-oldx,p.z-oldz)
    p.speed=moved>.001?speed*(this.ads?.55:1):0
    this.walk+=moved
    if(moved>0&&(this.steptime-=moved)<=0){this.steptime=1.42;this.snd.step(speed)}
    if(this.reload){
      this.reload+=dt/(this.weapon?1.48:1.36)
      if(this.reload>=1){
        const w=this.weapon,n=Math.min(cap[w]-this.ammo[w],this.stock[w])
        this.ammo[w]+=n;this.stock[w]-=n;this.reload=0
      }
    }
    for(const a of this.units){
      a.mark=Math.max(0,a.mark-dt)
      a.recoil=Math.max(0,a.recoil-dt*5)
      if(!alive(a)){a.dying+=dt;continue}
      if(a!==p)this.soldier(a,dt)
      if(this.finished)return
    }
    this.fly(dt)
    this.fx.camera(dt)
    if(input.fire)this.fire()
    else if(!this.ammo[this.weapon]&&this.shotTime<=0&&this.stock[this.weapon])this.reloadGun()
    this.capture(dt)
  }
}
function aliveTarget(a){return a&&alive(a)?a:null}
