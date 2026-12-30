/* Simulation uses world pixels and a fixed 1/120 second tick. */
(function(scope){
'use strict';
const PI=Math.PI, abs=Math.abs, sin=Math.sin, cos=Math.cos, clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const stages=['','海岛前哨','落日炼油港','熔岩要塞'];
const names=['','铁甲巨蟹','黑翼巡航舰','熔核巨神'];
const guns={M:'突击枪',S:'散射枪',L:'脉冲枪',R:'火神炮',H:'生命补给',B:'脉冲炸弹'};
const stats={grunt:[20,29,3,100,17,16],drone:[28,20,3,150,14,8],tank:[40,28,7,250,23,17],boss1:[94,71,84,2000,52,36],boss2:[106,64,110,3500,57,31],boss3:[82,99,145,5000,53,52]};
const worlds=[null,
{end:2700,holes:[[759,61],[1515,78],[2130,70]],decks:[[194,156,132],[435,116,101],[600,161,110],[882,154,142],[1090,108,115],[1250,161,153],[1610,155,160],[1790,107,118],[1964,153,116],[2276,156,146],[2480,120,107]],
foes:'335g 495d 594g 706g 940g1 991g 1140d 1330t 1370d 1675g 1830g 1850d 2020t 2290g 2360d 2470t 2550g1',
items:'192S 480B1 908H 1148R1 1430L 1852H1 2240R 2620H'},
{end:3230,holes:[[515,76],[1140,96],[1697,94],[2130,76],[2720,106]],decks:[[175,157,120],[336,114,108],[591,152,103],[751,104,113],[932,157,130],[1298,145,156],[1491,104,115],[1623,155,74],[1820,164,144],[1980,115,107],[2230,155,123],[2430,110,135],[2620,157,85],[2870,155,119],[3010,115,117]],
foes:'300d 376g 466t 657g1 805d 944g 983t1 1100g 1345t 1420d 1550g1 1650g 1867t1 1900d 2060t 2280g 2350g 2445d 2500g1 2630t 2880d 2940t 3010g 3080g1',
items:'188L 392B1 895R 1330H1 1615H 1864S 2285B1 2530L 2922H1 3160H'},
{end:3830,holes:[[650,84],[1235,89],[1694,106],[2194,97],[2739,81],[3124,115]],decks:[[196,151,126],[398,103,125],[539,154,90],[776,153,163],[995,108,114],[1138,156,92],[1330,163,110],[1494,109,143],[1827,150,113],[2024,117,120],[2312,156,172],[2515,105,104],[2634,155,99],[2858,156,132],[2990,108,92],[3270,155,134],[3480,112,116],[3640,158,132]],
foes:'336g 430d 501t 581g1 821d 895t 915g1 1065g 1175t1 1364g 1420t 1530d 1590g1 1644g 1890t 1990d 2060g 2120g1 2330t 2400d 2420g1 2580d 2630g 2680t 2850g 2950g1 3015t 3050d 3310t 3410d 3550g 3615t 3670g1',
items:'187R 450B1 772H 1070S1 1150L 1490H 1910B1 2153R 2544H1 2900H 3034S1 3380L 3750H'}];
const typeOf={g:'grunt',t:'tank',d:'drone'};
class Battle{
 constructor(level,width,points=0,listener=()=>{}){
  this.on=listener;this.level=level;this.W=width;this.time=0;this.score=points;this.initial=points;this.kills=0;this.cam=0;
  this.flash=this.shake=this.damage=this.ring=0;this.status='active';this.boss=null;this.bossTime=0;this.defeated=0;this.charge=0;
  this.shots=[];this.hostile=[];this.particles=[];this.booms=[];this.labels=[];this.warnings=[];
  this.start=width<435?85:118;this.p={x:this.start,y:207,vx:0,vy:0,face:1,aim:0,pose:'idle',hp:6,bombs:2,weapon:'M',power:0,inv:0,cool:0,kick:0,ground:true,ledge:null,jumps:0,coyote:.1,safe:this.start,anim:0};
  const world=worlds[level];this.end=world.end;this.platforms=[];let start=0;
  for(let [x,gap] of world.holes){this.platforms.push({x:start,y:207,w:x-start,ground:true});start=x+gap}
  this.platforms.push({x:start,y:207,w:this.end+850-start,ground:true});
  for(let [x,y,w] of world.decks)this.platforms.push({x,y,w,ground:false});
  this.checkpoints=[0,...world.holes.map(([x,w])=>x+w+31),this.end+34];this.check=0;
  const deck=(x,up)=>this.platforms.find(q=>q.ground!==up&&q.x<=x&&q.x+q.w>=x);
  this.foes=world.foes.split(' ').map((v,i)=>{
    const [,X,code,shelf]=v.match(/(\d+)([gdt])(1?)/),x=+X,base=deck(x,!!shelf);
    return this.spawn(typeOf[code],x,code==='d'?102+(i*31)%50:base.y,base,i);
  });
  this.items=world.items.split(' ').map(v=>{let [,X,k,up]=v.match(/(\d+)([A-Z])(1?)/);return {x:+X,y:deck(+X,!!up).y-18,k}});
 }
 spawn(type,x,y,base,index){
  const [w,h,hp,value,mx,my]=stats[type],big=type.startsWith('boss');
  return {type,x,y,w,h,big,base,index,homeX:x,homeY:y,hp,max:hp,value,mx,my,face:-1,aim:0,t:0,hit:0,wind:0,fire:0,cycle:0,act:'idle',cool:big?1.4:.62+(index%4)*.19,live:big};
 }
 resize(width){
   if(this.boss){this.boss.x=clamp(this.boss.x+width-this.W,this.end+width*.56,this.end+width-58);this.p.x=Math.min(this.end+width-16,this.p.x)}
   this.W=width;this.start=width<435?85:118;
 }
 burst(x,y,color,n,spd=100,gravity=180){
  for(let i=0;i<n&&this.particles.length<200;i++){
   let a=Math.random()*PI*2,s=Math.random()*spd,life=.1+Math.random()*.35;
   this.particles.push({x,y,vx:cos(a)*s,vy:sin(a)*s-20,color,gravity,life,ttl:life,size:1+Math.random()*2});
  }
 }
 boom(x,y,big=false){
  this.booms.push({x,y,t:0,s:big?1.4:.83});
  this.burst(x,y,'#ff7213',big?18:8,120);this.burst(x,y,'#ffec70',big?18:9,155);
  this.shake=Math.max(this.shake,big?.24:.095);this.on('boom',big)
 }
 label(x,y,text,c='#ffff9f'){this.labels.push({x,y,text,c,ttl:.76})}
 hurt(fall=false){
  const p=this.p;
  if(this.status!=='active'||this.defeated||p.inv>0&&!fall)return;
  p.hp--;p.inv=fall?1.9:1.35;this.damage=.32;this.shake=.19;this.on('hurt');
  if(p.hp<=0){this.boom(p.x,p.y-16,true);this.status='dead';this.on('dead');return}
  if(fall){
   p.fallDir=Math.sign(p.vx);this.on('rescue');
   p.x=Math.max(this.boss?this.end+25:30,p.safe);p.y=176;p.vx=p.vy=p.jumps=0;p.ground=false;
   this.cam=clamp(p.x-this.W*.32,0,this.end);this.hostile=this.hostile.filter(f=>abs(f.x-p.x)>90);
  }
 }
 hit(e,n){
  if(e.hp<=0||this.defeated)return;
  e.hp-=n;e.hit=.075;
  if(e.hp>0)return;
  this.score+=e.value;this.kills++;
  this.boom(e.x,e.y-e.h*.5,e.big||e.type==='tank');this.label(e.x,e.y-e.h-7,'+'+e.value);
  if(e.big){
    this.defeated=2.15;this.hostile=[];this.warnings=[];this.flash=.22;
    this.score+=this.p.hp*100;this.on('down');
  }
 }
 bomb(){
  const p=this.p;
  if(!p.bombs||this.ring||this.status!=='active'||this.defeated)return;
  p.bombs--;p.inv=Math.max(1.05,p.inv);this.ring=.48;this.shake=.25;this.flash=.18;
  this.on('bomb');this.hostile=[];this.warnings=[];this.boom(p.x,p.y-16,true);
  for(const e of this.foes)if(e.hp>0&&e.x>=this.cam-10&&e.x<this.cam+this.W+10)this.hit(e,e.big?18:20)
 }
 move(dt,input){
  const p=this.p,dy=input.y||0;let dx=input.x||0;
  if(p.fallDir){if(dx!==p.fallDir||input.jump)p.fallDir=0;else dx=0}
  p.inv=Math.max(0,p.inv-dt);p.kick=Math.max(0,p.kick-dt*13);p.cool=Math.max(0,p.cool-dt);
  if(p.power>0){p.power-=dt;if(p.power<=0)p.weapon='M'}
  p.coyote-=dt;
  if(p.ground)p.coyote=.085;
  if(input.jump){
    if(dy>.6&&p.ledge&&!p.ledge.ground&&p.ground){p.y+=5;p.ground=false;p.coyote=0;p.jumps=1}
    else if(p.coyote>0||p.jumps<2){
     if(p.coyote<=0)p.jumps=Math.max(1,p.jumps);
     p.vy=p.jumps===0?-296:-251;p.jumps++;p.coyote=0;p.ground=false;p.ledge=null;
     this.on('jump',p.jumps);this.burst(p.x,p.y,'#d9ffff',8,45,70);
    }
  }
  if(input.bomb)this.bomb();
  if(dx)p.face=Math.sign(dx);
  p.vx+=clamp(dx*143-p.vx,-dt*1240,dt*1240);
  p.x=clamp(p.x+p.vx*dt,this.boss?this.end+12:15,this.end+this.W-14);
  let last=p.y;p.vy=Math.min(392,p.vy+dt*636);p.y+=p.vy*dt;if(p.y<39){p.y=39;p.vy=Math.max(0,p.vy)}p.ground=false;p.ledge=null;
  if(p.vy>=0){
    for(let s of this.platforms){
     if(p.x<s.x-4||p.x>s.x+s.w+4||last>s.y+.01||p.y<s.y)continue;
     if(p.vy>195)this.burst(p.x,p.y-2,'#dde4ce',6,39);
     p.y=s.y;p.vy=0;p.jumps=0;p.ground=true;p.ledge=s;p.coyote=.085;
     if(s.ground&&p.x>s.x+24&&p.x<s.x+s.w-44)p.safe=p.x;
    }
  }
  if(p.y>253){this.hurt(true);return}
  p.pose=!p.ground?(p.vy<0?'jump':'fall'):dx?'run':dy>.6?'crouch':'idle';
  p.anim+=dt*(p.pose==='run'?1.21:1);
  if(!this.boss){
   const to=clamp(p.x-this.W*.32,0,this.end);
   this.cam+=clamp((to-this.cam)*(1-Math.exp(-dt*14)),-dt*210,dt*210);
   if(p.x>=this.end+this.W*.235){
     this.cam=clamp(this.cam,this.end-135,this.end);p.safe=this.end+this.W*.235;
     this.boss=this.spawn('boss'+this.level,this.end+this.W-83,this.level===2?133:207,null,0);
     this.foes=[this.boss];this.hostile=[];this.shots=[];this.on('boss',names[this.level]);
   }
  }
  if(this.boss)this.cam=Math.min(this.end,this.cam+dt*330);
  while(this.check+1<this.checkpoints.length&&p.x>=this.checkpoints[this.check+1])this.check++;
  for(let a of this.items){
   if(a.used||abs(a.x-p.x)>17||abs(a.y-(p.y-16))>26)continue;
   a.used=true;this.score+=100;
   if(a.k==='H'){let h=Math.min(2,6-p.hp);p.hp+=h;this.on('get',h?'生命 +'+h:'生命已满  +100')}
   else if(a.k==='B'){p.bombs=Math.min(5,p.bombs+1);this.on('get','脉冲炸弹 +1')}
   else {p.weapon=a.k;p.power=14;this.on('get',guns[a.k]+'  14 秒')}
   this.burst(a.x,a.y,'#fffc77',19,115);
  }
  const y=p.y-(p.pose==='crouch'?12:20);
  let best=Infinity,angle=0;
  if(dy<-.55)angle=dx?-PI*.25:-PI*.5;
  else if(dy>.55&&(!p.ground||dx))angle=dx?PI*.25:PI*.5;
  else {
   for(let e of this.foes){
    if(e.hp<=0||e.x<this.cam-e.w*.5||e.x>this.cam+this.W+20)continue;
    const d=(e.x-p.x)*p.face,delta=e.y-e.h*.53-y;
    if(d<0||(!e.big&&d>433)||abs(delta)>Math.max(100,d*1.25))continue;
    const weight=d+abs(delta)*.91;
    if(weight<best){best=weight;angle=Math.atan2(delta,d)}
   }
  }
  p.aim=angle;
  if(input.fire&&p.cool<=0&&!this.defeated){
   let spread=p.weapon==='S',rapid=p.weapon==='R',laser=p.weapon==='L';
   p.cool=laser?.164:rapid?.064:spread?.174:.114;p.kick=1;this.on('fire',p.weapon);
   for(let a of (spread?[-.185,0,.185]:[0])){
    const r=p.aim+a,s=laser?612:rapid?504:432,fx=p.face*cos(r),fy=sin(r);
    this.shots.push({x:p.x+fx*16,y:y+fy*16,vx:s*fx,vy:s*fy,k:p.weapon,d:laser?3:1,ttl:1.65,hits:laser?[]:null});
   }
  }
 }
 enemyFire(e,a,speed,r=3){
  let x=e.x+e.face*e.mx*cos(e.aim),y=e.y-e.my+sin(e.aim)*(e.big?24:11);
  this.hostile.push({x,y,vx:e.face*speed*cos(a),vy:speed*sin(a),r,ttl:5})
 }
 enemy(dt,e){
  const p=this.p,delta=p.x-e.x;
  if(!e.live){if(e.x>this.cam+this.W+25||e.x-p.x>404)return;e.live=true}
  if(e.x<this.cam-110||e.x>this.cam+this.W+90)return;
  e.t+=dt;e.hit=Math.max(0,e.hit-dt);e.fire=Math.max(0,e.fire-dt);
  e.cool-=dt;
  if(!e.wind){
    e.face=Math.sign(delta)||e.face;
    const goal=p.y-17-(e.y-e.my);
    e.aim=clamp(Math.atan2(goal,abs(delta)),-1.2,1.2);
  }
  let move=false;
  if(e.big){
   this.bossTime+=dt;
   const t=this.bossTime,l=this.level,rage=e.hp<=e.max*.45;
   if(l===2){e.y=137+sin(t*1.85)*27;e.x=this.end+this.W-98+sin(t*1.21)*28}
   else {
    let pace=l===1?1.3:.88;
    e.x=this.end+this.W-82-(l===1?41:58)*(1-cos(t*pace));move=true;
   }
   if(e.cool<.56&&!e.wind){
    e.wind=.55;
    if(e.cycle%3===1){
     if(l===2){
      for(let j=-1;j<=1;j++)this.warnings.push({x:clamp(p.x+j*75,this.cam+14,this.cam+this.W-14),y:0,t:1.04,span:14,vertical:true})
     }else this.warnings.push({x:e.x,y:188,t:.98,span:6,vertical:false});
     this.on('warn')
    }
   }
   if(e.wind){
    e.wind-=dt;
    if(e.wind<=0){
     e.wind=0;e.fire=.17;e.cool=(rage?1.24:1.78)-l*.095;
     const s=111+this.level*10+(rage?14:0);
     if(e.cycle%3===0){
       let n=l===1&&!rage?1:2;
       for(let i=-n;i<=n;i++)this.enemyFire(e,e.aim+i*.22,s,3.4)
     }else if(e.cycle%3===2){
       for(let i=0;i<3+(rage?1:0);i++)this.enemyFire(e,e.aim,s+i*30,3.9)
     }
     if(l===3&&rage&&e.cycle%3!==1)for(let i=0;i<3;i++)this.enemyFire(e,-.5+i*.32,103,3);
     this.on('enemy');e.cycle++;
    }
   }
  }else{
    if(e.type==='drone'){
     e.y=e.homeY+18*sin(e.t*2.7+e.index);e.x=e.homeX+36*sin(e.t*1.5+e.index*3)
    }else if(e.type==='grunt'&&!e.wind&&abs(delta)>72){
     const base=e.base,prev=e.x;
     e.x=clamp(e.x+e.face*dt*(30+this.level*4),base.x+12,base.x+base.w-12);
     move=prev!==e.x;
    }
    if(e.cool<=0&&!e.wind&&abs(delta)<336&&e.x>this.cam+7&&e.x<this.cam+this.W-6)e.wind=e.type==='tank'?.48:.29;
    if(e.wind){
      e.wind-=dt;
      if(e.wind<=0){
       e.wind=0;e.fire=.135;let s=95+this.level*10;
       this.enemyFire(e,e.aim,s,e.type==='tank'?4:3);
       if(e.type==='tank')this.enemyFire(e,e.aim-.22,s,3);
       e.cool=(e.type==='drone'?1.88:1.54)-this.level*.11;
       this.on('enemy')
      }
    }
  }
  e.act=e.fire?'fire':e.wind?'charge':move?'run':'idle';
  if(abs(delta)<e.w*.46+5&&p.y>e.y-e.h+4&&p.y-(p.pose==='crouch'?17:28)<e.y)this.hurt()
 }
 bullets(dt){
  const p=this.p;
  for(let b of this.shots){
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.ttl-=dt;
   if(b.x<this.cam-20||b.x>this.cam+this.W+30||b.y<0||b.y>247){b.ttl=0;continue}
   for(let e of this.foes){
    if(e.hp<=0||!e.live||abs(e.x-b.x)>e.w*.5+2||b.y<e.y-e.h-2||b.y>e.y+1||b.hits?.includes(e))continue;
    this.burst(b.x,b.y,'#fff7aa',4,95);this.hit(e,b.d);
    if(b.hits)b.hits.push(e);else{b.ttl=0;break}
   }
  }
  this.shots=this.shots.filter(s=>s.ttl>0);
  for(let b of this.hostile){
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.ttl-=dt;
   if(b.x<this.cam-35||b.x>this.cam+this.W+35||b.y<-10||b.y>248){b.ttl=0;continue}
   if(abs(p.x-b.x)<6+b.r&&b.y<p.y-2+b.r&&b.y>p.y-(p.pose==='crouch'?16:30)-b.r){b.ttl=0;this.hurt()}
  }
  this.hostile=this.hostile.filter(b=>b.ttl>0);
  for(const w of this.warnings){
   w.t-=dt;
   if(w.t<=0){
    if(!w.fired){this.shake=.18;this.on('beam');w.fired=true}
    if(w.vertical?abs(p.x-w.x)<w.span+5:p.y>w.y-w.span&&p.x<w.x)this.hurt()
   }
  }
  this.warnings=this.warnings.filter(w=>w.t>-.27)
 }
 step(dt,input){
  this.time+=dt;
  for(let k of ['flash','shake','damage','ring'])this[k]=Math.max(0,this[k]-dt);
  if(this.defeated>0){
    this.defeated-=dt;
    if(Math.floor(this.defeated*9)!==Math.floor((this.defeated+dt)*9)&&this.defeated>.54)this.boom(this.boss.x+(Math.random()-.5)*88,this.boss.y-Math.random()*this.boss.h,true);
    if(this.defeated<=0){this.status='clear';this.on('clear');return}
  }else if(this.status==='active'){
    this.move(dt,input);
    for(let e of this.foes)if(e.hp>0&&this.status==='active')this.enemy(dt,e);
    if(this.status==='active')this.bullets(dt)
  }
  for(let a of this.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=dt*a.gravity;a.ttl-=dt}
  this.particles=this.particles.filter(a=>a.ttl>0);
  for(let l of this.labels){l.y-=dt*32;l.ttl-=dt}
  this.labels=this.labels.filter(l=>l.ttl>0);
  for(let a of this.booms)a.t+=dt;
  this.booms=this.booms.filter(a=>a.t<.42)
 }
}
scope.Ember={Battle,stages,names,guns};
})(typeof window!=='undefined'?window:module.exports);
