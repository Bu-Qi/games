// Map units are metres. Gameplay is stepped independently from the renderer.
export const stages=[
 {title:'白狼渡',number:'第一战',mission:'击溃渡口的两队敌军',waves:['sspsa','pshhas']},
 {title:'苍云关',number:'第二战',mission:'冲破三重枪阵与弓手',waves:['ppassa','hhppas','phaaspb']},
 {title:'落日原',number:'第三战',mission:'击败重骑统领，夺回关隘',waves:['hhpssaa','ppaphhsa','hhapapshb']},
 {title:'百骑试炼',number:'无尽',mission:'守住阵地，挑战最高击破数',waves:[]}
]
export const gear=[
 {name:'偃月刀',desc:'挥砍与弓箭伤害',bonus:15,icon:'blade'},
 {name:'明光甲',desc:'主将生命上限',bonus:25,icon:'shield'},
 {name:'赤羽卫',desc:'随军骑兵人数',bonus:1,icon:'flag'}
]
export const price=l=>[60,115,180][l]
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const {sin,cos,atan2,hypot,PI,abs,min,max}=Math
export const delta=(a,b)=>atan2(sin(a-b),cos(a-b)),bearing=(a,b)=>atan2(b.x-a.x,a.z-b.z),distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const params={s:[58,3.3,1.91,11,1.58],p:[73,3,2.8,14,1.88],a:[43,2.6,22,9,2.85],h:[110,6.2,2.6,16,1.69],b:[305,7.5,3,23,1.59],f:[140,8.7,2.9,18,1.35],m:[220,9.8,3.5,51,.58]}
const near=(a,f,b)=>a.reduce((best,item)=>f(item)&&(!best||distance(b,item)<distance(b,best))?item:best,null)
export class Battle{
 constructor(stage,levels,emit){
  this.emit=emit;this.stage=stage;this.levels=levels;this.units=[];this.shots=[];this.kills=0;this.personal=0;this.time=0
  this.phase=0;this.nextWave=0;this.dashCD=0;this.dash=0;this.arrows=8;this.regen=0;this.charge=false;this.streak=0;this.comboTime=0;this.best=0;this.trial=stage===3;this.waves=this.trial?[]:stages[stage].waves;this.serial=0
  this.total=this.waves.join('').length
  const p=this.player=this.spawn('m',0,24)
  p.max=p.hp=220+55*levels[1]
  p.power*=1+levels[0]*.15
  for(let k=0;k<2+levels[2];k++)this.spawn('f',(k%2?1:-1)*(3+2*Math.floor(k/2)),26+Math.floor(k/2)*1.8).slot=k
  this.wave()
 }
 spawn(type,x,z){
  let [hp,speed,reach,power,delay]=params[type]
  let enemy=type!=='m'&&type!=='f'
  if(enemy){
   const level=this.trial?min(7,1.25+this.phase*.234):this.stage
   hp=Math.round(hp*(1.12+.32*level))
   power*=1+.35*level
   if(type==='a'){power*=1.15;speed*=1.2;delay-=.27*min(2,level)}
   if(type==='h'||type==='b'){speed+=min(2,level);reach+=.25}
  }
  let u={id:this.serial++,x,z,enemy,type,mounted:'hbmf'.includes(type),archer:type==='a',hp,max:hp,top:speed,reach,power,delay,
   a:enemy?PI:0,v:0,turn:0,step:Math.random()*5,hit:0,dead:0,cd:enemy?.5+Math.random()*.76:0,act:null,pushX:0,pushZ:0,immune:0,bumped:0}
  this.units.push(u);this.emit('spawn',u);return u
 }
 wave(){
  const {player:p,phase:i}=this
  if(i){
   for(const u of this.units)if(!u.hp)this.emit('remove',u)
   this.units=this.units.filter(u=>u.hp)
  }
  const group=this.trial?(i%3===2?'haphpsab':['shppaah','hasapsp','pspsahh','hasaphsa'][Math.floor(Math.random()*4)]):this.waves[i]
  const theta=!i?0:hypot(p.x,p.z)>13?atan2(-p.x,p.z):p.a
  let j=0
  for(let type of group){
   let offset=3.52*(j-(group.length-1)*.5),forward=(i?22:19)+(type==='a'?9:type==='b'?6:j%2*2)
   if(this.stage&&type==='a'){offset=(j%2?1:-1)*(13+2*j);forward-=4}
   if(this.stage&&type==='h'){offset=(j%2?1:-1)*17;forward-=13}
   let x=p.x+sin(theta)*forward+cos(theta)*offset,z=p.z-cos(theta)*forward+sin(theta)*offset
   let k=min(1,43/hypot(x,z))
   const u=this.spawn(type,x*k,z*k); u.a=bearing(u,p);j++
  }
  if(i){
   p.hp=min(p.max,p.hp+(this.trial?48:24));this.arrows=8;this.regen=0
   for(const u of this.units)if(u.type==='f'&&u.hp>0)u.hp=min(u.max,u.hp+40)
  }
  this.phase++
  this.emit('wave',this.phase,group.includes('b'))
 }
 action(u,target,bow=false){
  const main=u===this.player
  const duration=main?(bow?.72:.54):bow?1.16:u.mounted?.77:.86
  u.act={t:0,hit:false,bow,target,duration,side:1}
  u.cd=main?(bow?.83:.555):u.delay+Math.random()*.34
  if(main&&bow){this.arrows--;this.regen=this.regen||3.15}
  if(main&&!bow)this.emit('slash',u)
 }
 hurt(u,amount,src,force=0){
  if(!u||u.hp<=0||u.immune>0)return
  const p=this.player
  if(u===p&&this.dash>0)return
  u.hp=max(0,u.hp-Math.round(amount));u.hit=1
  if(u===p)u.immune=.36
  if(force){let a=bearing(src,u);u.pushX=sin(a)*force;u.pushZ=-cos(a)*force}
  this.emit('hit',u,Math.round(amount),src)
  if(u.hp===0){
   if(u.enemy){
    this.kills++
    if(src===p){
     this.personal++;this.streak++;this.comboTime=4.5;this.best=max(this.best,this.streak)
     if(this.streak%3===0)p.hp=min(p.max,p.hp+10)
    }
   }
   this.emit('fall',u,src)
  }
 }
 strike(u,act){
  const p=this.player,main=u===p
  if(act.bow){
   if(!act.target||act.target.hp<=0)act.target=near(this.units,b=>u.enemy!==b.enemy&&b.hp>0,u)
   let b=act.target;if(!b)return
   const velocity=main?39:17,dist=distance(u,b)
   let lead=min(dist/velocity,.6)*(main?.94:.31)
   const a=bearing(u,{x:b.x+sin(b.a)*b.v*lead,z:b.z-cos(b.a)*b.v*lead})
   const q={src:u,x:u.x,y:main?2.07:1.46,z:u.z,vx:velocity*sin(a),vz:-velocity*cos(a),targetY:b.mounted?1.75:1.07,drop:dist/velocity,ttl:main?1.6:1.9,age:0}
   this.shots.push(q);this.emit('shoot',q);return
  }
  for(let b of this.units){
   if(b.enemy===u.enemy||b.hp<=0||distance(u,b)>u.reach+(b.mounted?.48:.2))continue
   let angle=abs(delta(bearing(u,b),u.a))
   if(angle>(main?2.24:1.33)&&!(main&&distance(u,b)<1.8))continue
   this.hurt(b,u.power*(main?.84+min(1,abs(u.v)/10)*.57:1),u,main?5:1.25)
   if(!main&&u.type!=='b')break
  }
 }
 steer(u,aim,speed,rate,dt){
  let step=clamp(delta(aim,u.a),-rate*dt,rate*dt)
  u.a+=step;u.turn+=(step/(dt*rate)-u.turn)*min(1,dt*6)
  u.v+=(speed-u.v)*min(1,dt*(u.mounted?4.9:9))
 }
 ride(u,dt,inp){
  const closest=near(this.units,b=>b.hp&&b.enemy,u)
  this.closest=closest
  if(inp.order){this.charge=!this.charge;this.emit('order',this.charge);inp.order=false}
  const moved=hypot(inp.x,inp.y)>.14, bow=inp.bow||inp.bowTap, cut=inp.cut||inp.cutTap
  let speed=0,aim=u.a,rate=3.36
  if(moved){
   const spin=Math.sign(inp.x)*max(0,(abs(inp.x)-.11)/.89)
   aim+=spin*rate*dt;speed=u.top*clamp(inp.y+.54*abs(spin),-.42,1)
   if(inp.y<-.58&&abs(spin)<.44)speed=-4.6
  }else if(closest&&(cut||bow||inp.boost||u.act)){
   const d=distance(u,closest)
   aim=bearing(u,closest);rate=5.3
   if(cut&&!bow)speed=u.top*clamp((d-1.45)/2.4,0,1)*max(.08,cos(delta(aim,u.a)))
  }
  if(inp.boost&&this.dashCD<=0){
   if(closest&&(!moved||abs(delta(bearing(u,closest),u.a))<.61))u.a=bearing(u,closest)
   this.dash=1.13;this.dashCD=5.3;this.emit('dash',u)
  }
  inp.boost=false
  if(this.dash>0){speed=18;rate=1.3;if(!moved)aim=u.a}
  if(u.cd<=0&&!u.act){
   if(bow&&closest&&this.arrows>0){this.action(u,closest,true);inp.bowTap=false}
   else if(cut&&(inp.cutTap||!closest||distance(u,closest)<4.7)){this.action(u,closest);inp.cutTap=false}
  }
  if(!this.arrows&&inp.bowTap){inp.bowTap=false;this.emit('empty')}
  this.steer(u,aim,speed,rate,dt)
  if(this.dash>0||u.v>7.75){
   for(let b of this.units){
    if(!b.enemy||!b.hp||b.bumped>0)continue
    if(distance(u,b)<(this.dash>0?2.34:1.68)&&abs(delta(bearing(u,b),u.a))<1.6){
     this.hurt(b,this.dash>0?u.power*2.7:26,u,10);b.bumped=1.3
    }
   }
  }
 }
 ai(u,dt){
  const p=this.player,friend=!u.enemy
  let b=near(this.units,x=>x.enemy!==u.enemy&&x.hp>0,u)
  if(this.stage&&u.enemy&&(u.archer||u.type==='b')&&distance(u,p)<23)b=p
  if(!b)return this.steer(u,u.a,0,3,dt)
  let d=distance(u,b),aim=bearing(u,b),v=u.top
  if(friend&&!this.charge&&(d>7.8||distance(p,u)>11)){
   const s=(u.slot%2?1:-1)*(2.65+Math.floor(u.slot/2)*2.04)
   const goal={x:p.x+s*cos(p.a)-2.1*sin(p.a),z:p.z+s*sin(p.a)+2.1*cos(p.a)}
   if(distance(u,goal)<.63){v=0;aim=p.a}
   else{aim=bearing(u,goal);v=min(distance(u,goal)*2.9,12.5)}
  }else{
   if(d<u.reach*.85)v=0
   if(u.archer&&d<6.9)v=-1.62
   if(d<=u.reach+.2&&u.cd<=0&&!u.act&&abs(delta(u.a,aim))<.75)this.action(u,b,u.archer)
   if(u.act){v*=.27;if(u.act.t>.28&&!u.archer)aim=u.a}
  }
  this.steer(u,aim,v*max(.12,cos(delta(aim,u.a))),u.mounted?2.6:4.5,dt)
 }
 advance(dt,inp){
  if(this.ended)return
  this.time+=dt
  this.dash=max(0,this.dash-dt);this.dashCD=max(0,this.dashCD-dt)
  if(this.arrows<8){this.regen-=dt;if(this.regen<=0){this.arrows++;this.regen=this.arrows<8?3.15:0}}
  this.comboTime-=dt;if(this.comboTime<=0)this.streak=0
  for(let u of this.units){
   if(!u.hp){u.dead+=dt;continue}
   u.hit=max(0,u.hit-dt*4);u.cd-=dt;u.immune-=dt;u.bumped-=dt
   if(u===this.player)this.ride(u,dt,inp);else this.ai(u,dt)
   let act=u.act
   if(act){
    act.t+=dt/act.duration
    if(!act.hit&&act.t>.46){act.hit=true;this.strike(u,act)}
    if(act.t>=1)u.act=null
   }
   u.x+=(u.v*sin(u.a)+u.pushX)*dt;u.z+=(-u.v*cos(u.a)+u.pushZ)*dt
   u.pushX*=Math.exp(-6*dt);u.pushZ*=Math.exp(-6*dt)
   u.step+=dt*PI*2*(u.mounted?1+abs(u.v)*.105:1.45+abs(u.v)*.15)*(u.v<0?-1:1)
  }
  for(let i=0;i<this.units.length;i++){
   const a=this.units[i];if(!a.hp)continue
   for(let j=i+1;j<this.units.length;j++){
    const b=this.units[j];if(!b.hp)continue
    const d=distance(a,b),req=(a.mounted?.79:.39)+(b.mounted?.79:.39)
    if(d>=req||d===0)continue
    let push=(req-d)*.56/d,x=(a.x-b.x)*push,z=(a.z-b.z)*push
    if(a!==this.player){a.x+=x;a.z+=z}
    b.x-=x;b.z-=z
   }
   const r=hypot(a.x,a.z);if(r>47){a.x*=47/r;a.z*=47/r;if(a===this.player)a.v=min(a.v,2)}
  }
  for(let i=this.shots.length-1;i>=0;i--){
   const q=this.shots[i]
   q.x+=q.vx*dt;q.z+=q.vz*dt;q.age+=dt
   for(const b of this.units){
    if(!b.hp||b.enemy===q.src.enemy)continue
    if(distance(q,b)<(b.mounted?1.11:.85)){
     this.hurt(b,q.src.power*(q.src===this.player?1.24:1),q.src,2.7);q.ttl=0;break
    }
   }
   if(q.age>=q.ttl){this.shots.splice(i,1);this.emit('vanish',q)}
  }
  if(!this.player.hp)this.end(false)
  else if(!this.units.some(a=>a.enemy&&a.hp)){
   if(!this.trial&&this.phase===this.waves.length)this.end(true)
   else if(!this.nextWave){this.nextWave=this.time+2.7;this.emit('rest')}
   else if(this.time>=this.nextWave){this.wave();this.nextWave=0}
  }
 }
 end(won){
  this.ended=true;this.won=won
  this.earn=this.kills*4+(won?45+this.stage*28:0)
  this.emit('end',won)
 }
}
