/* Falcon Rush | fixed 60 Hz simulation. Coordinates refer to feet. */
(()=>{
'use strict';
const G=205,dt=1/60,black='#0a1228',ivory='#fff8d1',yellow='#ffce35',red='#ff4937',cyan='#7dfbe4';
const {floor,round,abs,sign,cos,sin,atan2,hypot,min,max,PI,random}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),rand=(a,b)=>a+(b-a)*random(),sfx=name=>SFX.play(name);
const labels={rifle:'步枪',scatter:'霰弹枪',heavy:'重机枪',rocket:'火箭筒',tank:'装甲车',med:'急救包',grenade:'手雷'};
const icons={rifle:'F',heavy:'H',scatter:'S',rocket:'R',grenade:'G',med:'+'};
const colors={heavy:'#ffbe2f',scatter:'#83eec1',rocket:'#ff6841',med:'#ffffff',grenade:'#acd253'};
const ammo={scatter:22,heavy:94,rocket:16};
const gun={rifle:[.142,1,442],heavy:[.082,1.2,515],scatter:[.32,1.13,445],rocket:[.49,6.2,334],tank:[.345,5.5,425]};
const models={trooper:[20,31,3,16,18,100],gunner:[24,35,5,18,21,180],drone:[32,20,2,9,14,120],crawler:[49,31,10,18,31,350],boss:[94,85,120,42,51,2500]};
const bosses=['','黄铜步行者','夜枭炮艇','熔岩暴君'];
const route=[
 null,
 {end:3240,
 ledges:[[344,154,103],[643,152,116],[803,117,91],[1100,152,94],[1390,151,130],[1550,109,84],[1990,151,158],[2420,154,106],[2560,113,86]],
 enemies:'256t 402g1 520t 615d 732t 846t3 940c 1060d 1145g4 1250t 1355t 1440g5 1570d 1660c 1835t 1930d 2030t7 2135c 2210t 2360g 2490t8 2575d 2700c 2790t',
 loot:'163H 698G2 882S 1156M 1457R5 1740T 2070G7 2350H 2740M 2860G',barrels:[325,544,975,1380,2010,2517]},
 {end:3750,
 ledges:[[252,149,84],[460,122,142],[702,156,84],[845,110,82],[1190,138,150],[1602,152,101],[1790,122,122],[2150,148,106],[2490,148,102],[2690,116,125],[2970,148,93],[3200,155,94]],
 enemies:'235d 295t1 416t 570g2 650d 748g 895t4 997c 1110d 1230t5 1303g5 1440c 1530t 1660g6 1730d 1840g7 1940d 2040c 2120t 2200t8 2300d 2470c 2560g9 2670d 2754t10 2870g 2980c 3140d 3260g12 3333t',
 loot:'122S 541R2 788G 1130M 1366H 1642G6 1890M 2102T 2550R9 2870G 3255M 3370H',barrels:[390,910,1260,1660,2090,2450,2920,3260]},
 {end:4170,
 ledges:[[311,145,99],[504,116,99],[716,150,130],[1130,147,114],[1290,105,122],[1470,145,107],[1870,150,127],[2080,125,124],[2440,150,93],[2560,102,90],[2910,148,145],[3180,147,84],[3440,144,160]],
 enemies:'228t 361g1 438d 530t2 630c 747t3 812g3 919d 1040c 1160g4 1290t 1340g5 1423d 1570c 1650g 1770d 1840t 1940g7 2070d 2170t8 2310c 2400c 2480g9 2600d 2710t 2810g 2900c 2980g11 3070d 3110t 3220t12 3300c 3420d 3480g13 3580g13 3640c 3740t',
 loot:'142R 556G2 853H 1204M4 1490S 1765G 2020M 2250T 2580H10 2770R 3130G 3370M 3600H 3775G',barrels:[290,630,897,1116,1544,1774,2290,2765,3150,3550]}
];
class Campaign{
 constructor(canvas,stage,score,done){
  this.canvas=canvas;this.c=canvas.getContext('2d',{alpha:false});this.stage=stage;this.score=this.initial=score;this.done=done;
  this.t=0;this.engaged=false;this.cam=0;this.kills=this.combo=this.comboTime=0;this.tracers=[];this.fx=[];this.rings=[];this.hostiles=[];this.drops=[];this.foes=[];this.popups=[];this.marks=[];
  this.shake=this.redFlash=this.splash=0;this.banner=2.1;this.tip='';this.tipTime=0;this.boss=null;this.bossStart=0;this.ending=null;
  this.p={x:70,y:G,vx:0,vy:0,ground:true,jumps:0,dir:1,aim:0,duck:false,armor:0,hp:6,inv:0,weapon:'rifle',ammo:0,nades:5,fire:0,throw:0,flash:0};
  const area=route[stage];this.end=area.end;this.ledges=area.ledges;
  const parse=(str,fn)=>str.split(' ').forEach(entry=>{let [,n,k,l]=entry.match(/(\d+)([A-Za-z])(\d*)/);fn(+n,k,l?area.ledges[l-1][1]:G)});
  parse(area.enemies,(x,k,y)=>this.spawn(({t:'trooper',g:'gunner',c:'crawler',d:'drone'})[k],x,k==='d'?105+(x%42):y));
  parse(area.loot,(x,k,y)=>this.drops.push({x,y,kind:({H:'heavy',S:'scatter',R:'rocket',M:'med',T:'tank',G:'grenade'})[k]}));
  this.barrels=area.barrels.map(x=>({x,y:G,hp:2}));
  this.resize(480);
 }
 get arm(){return labels[this.p.armor?'tank':this.p.weapon]}
 resize(w,height=270){
  if(this.canvas.height!==height)this.canvas.height=height;
  if(this.canvas.width!==w)this.canvas.width=w;
  this.w=w;this.c.imageSmoothingEnabled=false;
  this.cam=clamp(this.p.x-w*.29,0,this.end-w);
  if(this.boss){this.cam=this.end-w;this.p.x=clamp(this.p.x,this.cam+15,this.end-138)}
 }
 spawn(kind,x,y){
  let [w,h,hp,pivot,len,value]=models[kind];if(kind==='boss')hp=[0,155,235,295][this.stage];
  else if(kind!=='drone')hp+=this.stage===3?1:0;
  let e={kind,x,y,bx:x,by:y,w,h,hp,max:hp,pivot,len,value,age:0,dir:-1,hurt:0,fire:0,delay:.84+(x%79)/110,aim:0,burst:0,run:false,active:false};
  this.foes.push(e);return e;
 }
 inform(msg,seconds=1.3){this.tip=msg;this.tipTime=seconds}
 pop(x,y,msg,col=yellow){this.popups.push({x,y,msg,col,ttl:.84})}
 dust(x,y,n,speed,colors,g=170,size=2.4){
  for(let i=0;i<n&&this.fx.length<225;i++){
   let a=rand(-PI,.08),v=rand(.17,1)*speed,ttl=rand(.14,.53);
   this.fx.push({x,y,vx:cos(a)*v,vy:sin(a)*v,g,col:colors[floor(random()*colors.length)],ttl,max:ttl,r:rand(.6,size)})
  }
 }
 blast(x,y,r=22,quiet=false){
  this.rings.push({x,y,r,t:0});this.dust(x,y,13,123,[yellow,ivory,'#ff7c32',red,'#423344'],225,r*.11);
  this.shake=max(this.shake,r*.061);
  if(!quiet)sfx(r>34?'big':'boom');
 }
 collect(o){
  const p=this.p;let info='';
  if(o.kind==='grenade'){p.nades=min(12,p.nades+3);info='手雷 +3'}
  else if(o.kind==='tank'){p.armor=6;p.inv=1;p.flash=0;info='装甲车就绪';this.shake=2.5}
  else if(o.kind==='med'){if(p.hp<6){p.hp=min(6,p.hp+3);info='生命恢复'}else{this.score+=300;info='满血奖励 +300'}}
  else {p.weapon=o.kind;p.ammo=ammo[o.kind];info=labels[o.kind]+(p.armor?' 已储备':' × '+p.ammo)}
  this.dust(o.x,o.y-12,14,92,[ivory,cyan,yellow],90);this.inform(info);sfx('pickup');o.gone=true;
 }
 hit(x,y){
  const p=this.p;if(p.inv>0||this.ending)return;
  if(p.armor>0){p.armor--;p.inv=.74;if(!p.armor){this.blast(p.x,p.y-20,36);p.inv=1.8;p.vy=-175;this.inform('装甲破损，转为步战')}}
  else{p.hp--;p.inv=1.34}
  this.shake=4;this.redFlash=.22;this.comboTime=0;this.combo=0;
  this.dust(x,y,10,92,[yellow,'#eb593a',ivory]);sfx('hurt');
  if(!p.hp){this.ending={win:false,wait:.82};this.blast(p.x,p.y-15,26)}
 }
 damage(e,n,x,y){
  if(e.hp<=0||this.ending)return;
  e.hp-=n;e.hurt=.072;
  this.dust(x,y,4,80,[yellow,'#ffc171',ivory],152);sfx('hit');
  if(e.hp>0)return;
  this.combo=this.comboTime>0?this.combo+1:1;this.comboTime=2.25;this.kills++;
  let pts=e.value+min(10,this.combo-1)*10;this.score+=pts;this.pop(e.x,e.y-e.h,'+'+pts);this.blast(e.x,e.y-e.h*.5,e.kind==='boss'?55:e.kind==='crawler'?34:21);
  if(e.kind==='boss'){
   this.ending={win:true,wait:2};this.hostiles=[];this.marks=[];this.tracers=[];
   this.score+=this.p.hp*150+this.p.nades*40+this.p.armor*50;this.p.inv=3;this.splash=.22
  }
 }
 area(x,y,r,n){
  for(let e of this.foes)if(e.hp>0&&hypot(max(0,abs(e.x-x)-e.w*.45),max(0,abs(y-e.y+e.h/2)-e.h/2))<r)this.damage(e,n,x,y);
  for(let b of this.barrels)if(b.hp>0&&hypot(b.x-x,b.y-11-y)<r)this.detonate(b)
 }
 detonate(b){
  if(b.hp<=0)return;b.hp=0;this.blast(b.x,b.y-13,45);this.area(b.x,b.y-13,73,8);
 }
 player(key){
  const p=this.p,armored=p.armor>0;
  p.inv=max(0,p.inv-dt);p.fire-=dt;p.throw-=dt;p.flash=max(0,p.flash-dt);
  const dir=Number(key.right)-Number(key.left);
  if(dir)p.dir=dir;
  p.duck=key.down&&p.ground&&!armored;
  p.vx=dir*(armored?127:p.duck?49:115);
  p.x=clamp(p.x+p.vx*dt,this.boss?this.end-this.w+16:14,this.end-(this.boss?138:18));
  if(key.jump&&(p.ground||p.jumps<(armored?1:2))){
   p.jumps=p.ground?1:p.jumps+1;p.vy=armored?-267:-302;p.duck=false;p.ground=false;
   this.dust(p.x,p.y,6,42,['#d2ad83','#9ca0a0',ivory]);sfx('jump')
  }
  let old=p.y;p.vy+=734*dt;p.y+=p.vy*dt;
  let floorY=G;
  for(let [x,y,w] of this.ledges)if(p.x>x-6&&p.x<x+w+6&&old<=y+.25&&p.vy>=0)floorY=min(y,floorY);
  if(p.y<42){p.y=42;p.vy=max(0,p.vy)}
  if(p.y>=floorY){
   if(!p.ground&&p.vy>120)this.dust(p.x,p.y,6,44,['#d2ad83','#8c8990','#abb8bb']);
   p.y=floorY;p.vy=0;p.jumps=0;p.ground=true;
  }else{if(p.ground)p.jumps=1;p.ground=false}
  if(p.vx&&p.ground&&floor(this.t*60)%7===0)this.dust(p.x-p.dir*8,p.y,2,32,['#ab9273','#b9ac87'],172,1.35);
  if(!this.boss){
   this.cam=clamp(p.x-this.w*.29,0,this.end-this.w);
   if(p.x>=this.end-324){
    this.cam=this.end-this.w;this.boss=this.spawn('boss',this.end-76,G-(this.stage===2?60:0));
    this.bossStart=this.t;this.banner=1.7;this.tipTime=0;SFX.boss(true);sfx('alarm');
    this.hostiles=[];this.marks=[];
    for(const e of this.foes)if(e!==this.boss&&e.x<this.cam+25)e.hp=0;
   }
  }
  for(let o of this.drops){
   if(o.gone)continue;let d=o.kind==='tank'?29:15;
   if(abs(o.x-p.x)<d+(armored?14:0)&&p.y>o.y-27&&p.y-(armored?38:p.duck?18:31)<o.y-1)this.collect(o)
  }
  const ox=p.x,oy=p.y-(p.armor?23:p.duck?10:18);
  let cost=Infinity,target=null;
  for(let e of this.foes){
   if(e.hp<=0||e.x+e.w/2<this.cam-2||e.x-e.w/2>this.cam+this.w+2)continue;
   let dx=e.x-ox,dy=e.y-e.h*.52-oy;
   let n=hypot(dx,dy)+abs(dy)*.24;
   if(dx*p.dir<0&&abs(dx)>8)n+=dir?355:55;
   if(key.up&&dy<-28)n*=.28;
   if(n<cost){cost=n;target=e}
  }
  if(target&&(key.fire||key.burst||key.grenade||!dir)){
   let dx=target.x-ox,dy=target.y-target.h*.54-oy;
   if(abs(dx)>1)p.dir=sign(dx);
   p.aim=atan2(dy,max(2,abs(dx)));
  }else p.aim=key.up?-1.13:0;
  if((key.fire||key.burst)&&p.fire<=0){
   let k=p.armor?'tank':p.weapon, [delay,dmg,speed]=gun[k],big=k==='rocket'||k==='tank';
   p.fire=delay;p.flash=.08;
   let l=p.armor?38:21;
   if(target)l=min(l,max(0,hypot(target.x-ox,target.y-target.h/2-oy)-6));
   let x=ox+cos(p.aim)*l*p.dir,y=oy+sin(p.aim)*l;
   const n=k==='scatter'?5:1;
   for(let j=0;j<n;j++){
    let angle=p.aim+(.5+j-n/2)*.075;
    this.tracers.push({x,y,vx:cos(angle)*speed*p.dir,vy:sin(angle)*speed,ttl:1.5,k,dmg,big})
   }
   this.dust(x,y,big?6:2,48,[yellow,ivory,'#ffba42'],110,1.3);sfx(k);
   if(big)this.shake=1.3;
   if(k!=='rifle'&&k!=='tank'&&--p.ammo===0)p.weapon='rifle'
  }
  if(key.grenade&&p.throw<=0){
   if(!p.nades){this.inform('手雷已用完');return}
   let dx=target?target.x-ox:163*p.dir,dy=target?target.y-target.h/2-oy:0,fly=clamp(abs(dx)/256,.42,.88);
   p.throw=.48;p.nades--;sfx('throw');
   this.tracers.push({x:ox,y:oy-6,vx:clamp(dx/fly,-318,318),vy:dy/fly-275*fly,ttl:fly+.07,k:'grenade',dmg:13,big:true});
  }
 }
 hostile(e,a,speed,large=false){
  let dx=e.dir*cos(a),dy=sin(a),l=min(e.len,abs(e.x-this.p.x)*.8+3);
  this.hostiles.push({x:e.x+l*dx,y:e.y-e.pivot+l*dy,vx:dx*speed,vy:dy*speed,large,ttl:5});
  e.fire=.10;sfx('enemy')
 }
 attackBoss(e){
  let stage=this.stage,p=this.p,t=e.age;
  const rage=e.hp<e.max*.48;
  e.x=this.end-77+sin(t*1.38)*13;
  if(stage===2)e.y=G-64+sin(t*2.1)*34;
  e.dir=-1;e.aim=atan2(p.y-18-e.y+e.pivot,e.x-p.x);
  if(!e.phase){e.phase=1;e.delay=2.05}
  e.delay-=dt;
  if(e.delay<=0){
   let s=131+stage*8+(rage?20:0);
   if(e.phase%3===1){
    for(let i=-1;i<=1;i++)this.hostile(e,e.aim+i*(.21+.025*stage),s,i===0);
    e.delay=rage?1.08:1.35;
   }else if(e.phase%3===2){
    let total=stage+(rage?2:1);
    for(let j=0;j<total;j++){
     let dx=(j%2?-1:1)*Math.ceil(j/2)*(stage===1?67:61),x=clamp(p.x+dx,this.cam+14,this.end-128);
     if(!this.marks.some(m=>abs(m.x-x)<25))this.marks.push({x,t:1.06+j*.16,delay:j*.16})
    }
    e.delay=1.87;sfx('alarm');
   }else{
    e.burst=(stage===1?3:4)+(rage?1:0);e.lock=e.aim;
    e.next=.05;e.delay=1.72-(rage?.15:0);
    if(stage===3&&rage&&e.phase<=24&&e.phase%6===0&&this.foes.filter(v=>v.kind==='drone').length===0)this.spawn('drone',e.x-46,90)
   }
   e.phase++;
  }
  if(e.burst>0&&(e.next-=dt)<=0){this.hostile(e,e.lock,154+stage*9);e.next=.18;e.burst--}
 }
 enemy(e){
  if(e.x>this.cam+this.w+32||e.x<this.cam-70||e.hp<=0)return;
  const p=this.p,k=e.kind;
  e.active=true;e.age+=dt;e.hurt=max(0,e.hurt-dt);e.fire=max(0,e.fire-dt);
  let dx=p.x-e.x,d=abs(dx);e.dir=sign(dx)||-1;
  if(k==='boss')this.attackBoss(e);
  else{
   if(k==='drone'){e.y=e.by+sin(e.age*3.1)*16;e.x=e.bx+sin(e.age*1.8)*21}
   if(e.by===G&&d>146&&d<410&&k!=='gunner'){
    e.run=true;e.x+=e.dir*(k==='crawler'?14:29)*dt;
   }else e.run=false;
   let dy=p.y-(p.duck?12:18)-(e.y-e.pivot);
   e.aim=clamp(atan2(dy,d),-1.4,1.4);
   if(d<311&&e.x>this.cam+6&&e.x<this.cam+this.w-6){
    e.delay-=dt;
    if(e.delay<=0){
     if(!e.burst){e.burst=k==='gunner'?3:1;e.lock=e.aim}
     this.hostile(e,e.lock,96+this.stage*13+(k==='crawler'?14:0),k==='crawler');
     e.burst--;e.delay=e.burst>0?.24:(k==='crawler'?2.4:2.05)+rand(.06,.65)-this.stage*.12;
    }
   }
  }
  if(abs(e.x-p.x)<e.w*.41+(p.armor?21:7)&&e.y>p.y-(p.duck?16:28)&&p.y>e.y-e.h+4){
   if(p.armor&&k!=='boss'&&k!=='crawler')this.damage(e,30,p.x,p.y-13);else this.hit(p.x,p.y-13)
  }
 }
 projectiles(){
  let p=this.p;
  for(const a of this.tracers){
   if(a.k==='grenade')a.vy+=550*dt;
   a.x+=a.vx*dt;a.y+=a.vy*dt;a.ttl-=dt;
   let b=this.barrels.find(b=>b.hp>0&&abs(a.x-b.x)<10&&a.y>=b.y-21&&a.y<=b.y);
   let e=this.foes.find(e=>e.hp>0&&abs(a.x-e.x)<e.w*.5+2&&a.y>=e.y-e.h-1&&a.y<=e.y+1);
   if(a.big&&floor(this.t*60)%3===0)this.dust(a.x,a.y,1,29,['#bfb69c','#eaddaa'],8,2);
   if(a.y>=G||e||b||a.ttl<=0){
    if(a.big){let g=a.k==='grenade';this.blast(a.x,a.y,g?48:28);this.area(a.x,a.y,g?77:39,a.dmg)}
    else if(e)this.damage(e,a.dmg,a.x,a.y);
    else if(b){if(b.hp<=a.dmg)this.detonate(b);else{b.hp-=a.dmg;this.dust(a.x,a.y,6,81,[ivory,yellow])}}
    a.ttl=-1;
   }
  }
  this.tracers=this.tracers.filter(a=>a.ttl>0&&a.x>this.cam-12&&a.x<this.cam+this.w+30);
  for(let a of this.hostiles){
   a.x+=a.vx*dt;a.y+=a.vy*dt;a.ttl-=dt;
   const rad=a.large?4:2;
   if(abs(a.x-p.x)<(p.armor?22:6)+rad&&a.y<p.y+1&&a.y>p.y-(p.armor?31:p.duck?16:29)-rad){
    this.hit(a.x,a.y);a.ttl=-1
   }
   if(a.y>G){if(a.large)this.blast(a.x,G,13,true);a.ttl=-1}
  }
  this.hostiles=this.hostiles.filter(a=>a.ttl>0&&a.x>this.cam-17&&a.x<this.cam+this.w+12);
  for(let m of this.marks){
   if((m.t-=dt)<=0){this.blast(m.x,G-8,33);if(abs(m.x-p.x)<24+(p.armor?12:0)&&p.y>G-47)this.hit(p.x,p.y-18)}
  }
  this.marks=this.marks.filter(m=>m.t>0)
 }
 step(k){
  this.t+=dt;this.banner-=dt;this.tipTime-=dt;this.shake=max(0,this.shake-11*dt);this.redFlash-=dt;this.splash-=dt;
  if((this.comboTime-=dt)<=0)this.combo=0;
  if(!this.engaged){
   if(k.fire||k.burst||k.jump||k.left||k.right||k.grenade||k.down||k.up)this.engaged=true;
   else return;
  }
  if(!this.ending){
   this.player(k);for(const foe of this.foes)this.enemy(foe);this.projectiles();
   this.foes=this.foes.filter(e=>e.hp>0)
  }else{
   const end=this.ending;
   if(end.win&&end.wait>.55&&floor(this.t*60)%7===0)this.blast(this.boss.x+rand(-43,43),this.boss.y-rand(10,71),rand(18,47));
   if((end.wait-=dt)<=0&&!end.sent){end.sent=true;this.done(end.win)}
  }
  for(let f of this.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=f.g*dt;f.ttl-=dt}
  for(let f of this.rings)f.t+=dt;
  for(let f of this.popups){f.y-=24*dt;f.ttl-=dt}
  this.fx=this.fx.filter(f=>f.ttl>0);this.rings=this.rings.filter(f=>f.t<.48);this.popups=this.popups.filter(f=>f.ttl>0)
 }
 draw(){
  const c=this.c,w=this.w,H=c.canvas.height,p=this.p,stage=this.stage,t=this.t,cam=round(this.cam);
  const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(round(x),round(y),round(a),round(b))};
  const disc=(x,y,r,col)=>{
   r=round(r);for(let j=-r;j<=r;j++){let v=round(Math.sqrt(r*r-j*j));box(x-v,y+j,v*2+1,1,col)}
  };
  const word=(str,x,y,size,color=ivory,center=true,shadow=black)=>{
   c.font='900 '+size+'px "Noto Sans CJK SC","PingFang SC",sans-serif';c.textAlign=center?'center':'left';c.textBaseline='middle';c.fillStyle=shadow;c.fillText(str,round(x),round(y+1));c.fillStyle=color;c.fillText(str,round(x),round(y))
  };
  const pix=(s,x,y,col=ivory,sc=1)=>{pixel(c,s,round(x)+1,round(y)+1,sc,black);pixel(c,s,round(x),round(y),sc,col)};
  const shadow=(x,y,r)=>{box(x-r,y-2,2*r,3,'#08112777');box(x-r+3,y-3,r*2-6,5,'#12112869')};
  const flash=(x,y,dir,a,len,r)=>{
   c.save();c.translate(round(x),round(y));c.scale(dir,1);c.rotate(a);c.translate(len,0);
   let g=r*1.7;box(0,-r,g,r*2,'#ff650e');box(-2,-2,3*r,4,yellow);box(3,-r-3,2,2*r+6,yellow);box(0,-1,g+2,3,'#ffffe9');box(2,-3,4,7,'#fffea2');c.restore()
  };
  c.save();const sx=this.shake>0?round(rand(-this.shake,this.shake)):0,sy=this.shake>0?round(rand(-this.shake,this.shake)):0;
  box(0,0,w,H,black);c.translate(sx,sy);World.draw(c,stage,cam,t,w,H,G);
  for(let [x,y,width] of this.ledges)if(x+width>=cam&&x<cam+w)World.platform(c,x-cam,y,width,stage);
  for(let b of this.barrels){
   let x=b.x-cam,y=b.y;if(b.hp<=0||x<-10||x>w+10)continue;
   shadow(x,y,10);box(x-8,y-22,16,22,black);box(x-7,y-21,14,19,'#852338');box(x-6,y-21,10,19,'#f6452b');box(x-5,y-19,2,16,'#ffac47');
   for(let a of [21,16,6,2]){box(x-9,y-a,18,2,black);box(x-7,y-a,12,1,'#9393a0')}
   box(x-2,y-13,5,4,black);box(x,y-13,1,4,yellow)
  }
  for(let o of this.drops){
   const x=o.x-cam;if(o.gone||x<-36||x>w+36)continue;
   let y=round(o.y-15+sin(t*4+o.x)*2);shadow(x,o.y,11);
   if(o.kind==='tank'){
    Art.hero(c,x,o.y,{tank:true,t,dir:1,aim:-.1,fire:0});
    y-=38;box(x-21,y-14,42,16,black);word('登车',x,y-6,11,cyan);
   }else{
    const col=colors[o.kind];box(x-11,y-10,22,21,black);box(x-9,y-8,18,16,col);box(x-8,y-7,16,14,'#263444');box(x-9,y-9,18,2,ivory);
    box(x-11,y-5,2,10,'#536573');box(x+9,y-5,2,10,'#566271');box(x-8,y+7,16,1,col);
    if(o.kind==='med'){box(x-7,y-6,14,12,'#faf4df');box(x-2,y-5,4,10,red);box(x-5,y-2,10,4,red)}
    else pix(icons[o.kind],x-2,y-4,col);
    y-=20
   }
   const tip=o.kind==='tank'?cyan:yellow;
   for(let i=0;i<4;i++){box(x-5+i,y+i,11-i*2,3,black);box(x-4+i,y+i,9-i*2,1,tip)}
  }
  for(let e of this.foes){
   let x=round(e.x-cam),y=round(e.y);if(x<-60||x>w+60)continue;
   let fly=e.kind==='drone'||(e.kind==='boss'&&stage===2);
   shadow(x,fly?G:y,e.w*.48);Art.enemy(c,x,y,{dir:e.dir,aim:e.aim,run:e.run,t:t+e.bx*.1,fire:e.fire*10,hurt:e.hurt>0,kind:e.kind,stage});
   if(e.fire>.053)flash(x,y-e.pivot,e.dir,e.aim,e.len,e.kind==='boss'?7:4);
   if(e.hp<e.max&&e.kind!=='boss'){box(x-11,y-e.h-6,22,4,black);box(x-10,y-e.h-5,20*e.hp/e.max,2,'#ff6053')}
   if(e.delay<.39&&e.delay>0&&e.kind!=='boss'&&abs(e.x-p.x)<311){
    const above=y-e.h-17;box(x-3,above,7,10,'#b92727');pix('!',x-2,above+1,ivory);
   }
  }
  let px=round(p.x-cam),py=round(p.y),tank=p.armor>0;
  if(p.hp>0){
   shadow(px,p.ground?py:G,tank?29:12);
   if(p.inv<=0||floor(t*15)%2)c.globalAlpha=1;else c.globalAlpha=.55;
   Art.hero(c,px,py,{dir:p.dir,t,run:!!p.vx&&!this.ending,jump:!p.ground,duck:p.duck,aim:p.aim,fire:p.flash/.08,hurt:this.redFlash>.16,tank,weapon:p.weapon});c.globalAlpha=1;
   if(p.flash>.034)flash(px,py-(tank?23:p.duck?10:18),p.dir,p.aim,tank?40:21,tank?7:4);
   if((t<2.5||p.inv>1)&&!this.ending){let y=py-(tank?56:p.duck?39:51);box(px-8,y,17,11,black);pix('1P',px-5,y+2,cyan);box(px-2,y+11,5,2,cyan);box(px,y+13,1,1,cyan)}
  }
  for(let a of this.tracers){
   let x=round(a.x-cam),y=round(a.y);
   if(a.k==='grenade'){disc(x,y,5,black);disc(x,y,3,'#52883b');box(x-2,y-2,2,2,ivory);box(x-1,y-6,3,2,yellow);continue}
   c.save();c.translate(x,y);c.rotate(atan2(a.vy,a.vx));
   if(a.big){
    box(-12,-1,10,3,'#f8551b');box(-8,-1,9,2,yellow);box(-5,-3,10,6,black);box(-4,-2,7,4,'#91d8db');box(2,-2,3,4,red);box(-3,-2,6,1,'#fff')
   }else{box(-8,-2,11,4,'#b45718');box(-10,-1,12,2,yellow);box(-3,-1,6,2,'#fffedf')}
   c.restore();
  }
  for(const a of this.hostiles){
   let x=a.x-cam,y=a.y,r=a.large?6:4;
   disc(x-7*sign(a.vx),y-4*sign(a.vy),2,'#f9492c84');disc(x,y,r+1,'#5f132e');disc(x,y,r,'#fc2f2a');disc(x,y,r-2,'#fffab5');box(x-1,y-1,2,2,'#fff')
  }
  for(let m of this.marks){
   let x=m.x-cam;if(m.t>1.06)continue;
   box(x-18,G-5,36,5,'#621630');box(x-18,G-6,36,2,red);
   if(floor(m.t*10)%2)box(x-16,G-92,32,86,'#ff231634');
   for(let j=0;j<5;j++)box(x-13+j*6,G-5,4,4,'#ffbb37');
   if(m.t<.36){let y=G-590*m.t;box(x-3,y-39,6,35,'#ff6434');box(x-1,y-34,2,30,ivory);box(x-5,y-16,10,18,black);box(x-3,y-15,6,15,red);box(x-2,y-14,2,9,yellow)}
   else{box(x-7,G-41,15,22,'#b71e27');pix('!',x-5,G-38,ivory,2)}
  }
  for(let f of this.rings){
   let x=f.x-cam,y=f.y,v=f.t/.48,r=f.r;
   if(v<.23){let k=1-v*3;box(x-r*1.43,y-1,r*2.86,3,'#ffea97');box(x-1,y-r*k*1.5,3,r*3*k,'#ffe26d')}
   for(let i=0;i<7;i++){
    let a=i*2*PI/7,radius=r*(.39+sin(i*71)*.09)*(1-v*v),ox=x+cos(a)*r*v*.81,oy=y+sin(a)*r*v*.81-v*v*18;
    if(v>.5){disc(ox,oy,radius+1,'#332d427f');disc(ox,oy-2,radius*.78,'#625469a9')}
    else{disc(ox,oy,radius+1,'#9e2632');disc(ox,oy,radius,'#ff5918');disc(ox,oy+1,radius*.7,yellow)}
   }
   if(v<.54){disc(x,y,r*(.61-v*.87),'#ffc32d');disc(x,y,r*(.5-v*.91),'#fffcd6')}
  }
  for(let f of this.fx){
   let r=ceilPos(f.r*(f.ttl/f.max));box(f.x-cam-r,f.y-r,r*2,r*2,f.col)
  }
  for(let f of this.popups)pix(f.msg,f.x-cam-f.msg.length*3,f.y-11,f.col);
  c.restore();
  if(this.splash>0)box(0,0,w,H,'rgba(255,230,166,'+this.splash*2+')');
  if(this.redFlash>0){box(0,0,w,H,'rgba(255,20,0,'+this.redFlash+')');box(0,0,w,2,red);box(0,H-2,w,2,red)}
  // Instruments occupy the reserved sky and deck areas.
  let hud='#06152bea';
  box(7,6,121,37,hud);box(7,6,3,37,'#ef562c');box(10,6,116,1,'#51708a');
  pix(tank?'AP':'HP',15,12,tank?cyan:yellow);
  for(let i=0;i<6;i++){let x=32+i*15;box(x,11,13,9,'#425068');if((tank?p.armor:p.hp)>i){box(x,11,13,9,tank?'#28cbd0':'#fb5139');box(x,11,13,2,tank?'#bafff6':'#ffb16c')}}
  word(this.arm,15,32,11,ivory,false);
  if(p.weapon==='rifle'||tank)word('∞',62,31,17,yellow);
  else pix(String(p.ammo),54,28,yellow);
  box(78,25,1,13,'#607188');disc(91,33,5,'#92c35e');box(89,26,5,4,'#c1d9af');box(89,32,5,1,'#41673b');box(91,30,1,6,'#436b39');pix('×'+p.nades,101,29,ivory);
  const cx=round(w/2);box(cx-49,6,98,26,hud);pix(String(this.score).padStart(7,'0'),cx-41,12,yellow,2);
  if(this.combo>=2)pix('×'+this.combo,cx+53,12,yellow,2);
  if(this.boss&&!this.ending){
   box(cx-84,39,168,25,hud);word(bosses[stage],cx,46,11,ivory);box(cx-78,54,156,6,'#453449');
   box(cx-78,54,156*clamp(this.boss.hp/this.boss.max,0,1),6,red);
  }else{
   const mid=w<485&&H>270?cx-28:cx;
   box(mid-57,H-26,114,16,hud);pix('0'+stage,mid-52,H-22,yellow);box(mid-36,H-20,86,4,'#496277');box(mid-36,H-20,86*clamp(p.x/(this.end-324),0,1),4,cyan);
   if((!this.engaged||this.t<6||!p.vx&&this.t%5<1.6)&&!this.ending){
    const x=w-60+round(sin(t*6)*3),y=100;
    box(x,y,35,18,hud);pix('GO',x+4,y+2,yellow,2);
    for(let i=0;i<9;i++)box(x+29+i,y-1+i,5,20-i*2,yellow)
   }
  }
  if(this.banner>0&&!this.ending){
   let a=!!this.boss,base=a?75:61,len=a?148:142;
   c.globalAlpha=clamp(this.banner*4,0,1);box(cx-len/2,base,len,29,hud);
   box(cx-len/2,base,3,29,a?red:yellow);box(cx+len/2-3,base,3,29,a?red:yellow);
   word(a?'首领来袭':('0'+stage+'  '+Campaign.names[stage]),cx,base+14,16,a?'#ff6640':ivory);c.globalAlpha=1
  }else if(this.tipTime>0&&!this.ending){
   let y=this.boss?82:54;box(cx-64,y-10,128,20,hud);word(this.tip,cx,y,12,cyan)
  }
 }
}
const ceilPos=n=>max(1,Math.ceil(n));
Campaign.names=['','落日港口','霓虹高架','熔火要塞'];
window.Campaign=Campaign;
})();
