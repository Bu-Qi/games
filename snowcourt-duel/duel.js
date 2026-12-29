'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t;
const fighters48=typeof module!=='undefined'&&module.exports?require('./roster.js'):profiles;
const rangedSkill=k=>['orb','bolt','spread','fire'].includes(k);
const empty=()=>({x:0,y:0});
class Duel {
 constructor(hero,level,emit=()=>{},opponentId,online=false){
   this.online=online;
   if(!fighters48[hero])hero=0;
   if(!fighters48[opponentId])opponentId=hero===0?1:0;
   this.emit=emit; this.level=level;this.time=99; this.stop=0; this.clock=0;
   this.units=[hero,opponentId].map((id,i)=>({id,i,...fighters48[id],burn:0,pulses:0,x:i?1068:372,y:0,h:0,vh:0,vx:0,face:i?-1:1,
     hp:1000,echo:1000,qi:30,mode:'idle',t:0,len:0,cd:0,inv:0,flash:0,delay:0,combo:0,damage:0,comboTime:0,
     chain:0,link:0,buffer:null,walk:0,skillCD:0,lastHit:-9,guard:0}));
   this.bullets=[];this.cpu={next:1,move:empty(),until:0,guard:0};this.cine=null;this.done=false;
 }
 set(u,s,len=0){u.mode=s;u.t=0;u.len=len;u.struck=false}
 gain(u,n){let old=u.qi;u.qi=Math.min(100,u.qi+n);if(old<100&&u.qi===100)this.emit('ready',u)}
 act(key,index=0){
   if(this.cine||this.done||!(index===0||index===1)||!['atk','skill','dash','ult'].includes(key))return;
   let u=this.units[index];
   if((key==='skill'&&u.skillCD>.12)||(key==='dash'&&u.cd>.12))return;
   if(key==='ult'&&u.qi<100){if(index===0||this.online)this.emit('short',u);return}
   u.buffer={key,end:this.clock+(key==='atk'?.28:.42)};
 }
 ai(a,b){
   const brain=this.cpu, now=this.clock,d=Math.abs(b.x-a.x),dir=Math.sign(b.x-a.x),diff=this.level;
   if(now>=brain.next){
     let r=Math.random(),delta=b.y-a.y;
     brain.move=empty();brain.next=now+.27+Math.random()*.3-.09*diff;
     if(Math.abs(delta)>47)brain.move.y=Math.sign(delta);
     if(a.mode==='hurt'||a.mode==='fall')return brain.move;
     if(a.qi>=100&&r<.62&&Math.abs(delta)<62){this.act('ult',1);brain.next+=.8}
     else if(a.kind==='counter'&&a.skillCD<=0&&b.mode==='attack'&&d<a.reach+58&&r<.7)this.act('skill',1);
     else if((b.mode==='attack'||b.mode==='special'||b.mode==='windup')&&r<.22+.18*diff){
       if(a.cd<=0&&Math.random()<.38){brain.move.y=a.y>0?-1:1;this.act('dash',1)}
       else brain.guard=now+.45+Math.random()*.32;
     }else if(d> a.reach+45){
       if((rangedSkill(a.kind)||((a.kind==='rush'||a.kind==='pull')&&d<495))&&a.skillCD<=0&&r<.68&&Math.abs(delta)<58){this.act('skill',1);brain.next+=.25}
       else if(d>520||r<.86)brain.move.x=dir;
       else brain.move.y=a.y>=0?-1:1
     }else if(r<.16){brain.move.x=-dir}
     else if(r<.23)brain.guard=now+.45;
     else if((r<.47||b.mode==='block'&&a.kind==='crush')&&a.kind!=='counter'&&a.skillCD<=0)this.act('skill',1);
     else {this.act('atk',1);brain.next=now+.31+.15*Math.random()-.035*diff}
   }
   return {...brain.move,guard:brain.guard>now};
 }
 hit(a,b,dmg,kind,dir=a.face,comboTime=a.comboTime,form=null){
   if(b.inv>0||b.mode==='fall')return false;
   if(b.kind==='counter'&&b.mode==='special'&&!b.struck&&b.t<(b.form.window??.43)&&kind!=='ult'&&kind!=='orb'){
     this.set(b,'special',.29);b.struck=true;b.face=Math.sign(a.x-b.x)||b.face;
     this.emit('guard',b,true);this.emit('slash',b,'finish');this.gain(b,12);
     const damage=109+(b.hp<500?b.form.desperate||0:0);
     if(this.hit(b,a,damage,'finish',b.face,b.comboTime,b.form)&&b.form.mend)this.heal(b,b.form.mend);
     return false
   }
   if(b.mode==='block'&&kind!=='crush'){
     const perfect=b.t<.19;
     b.vx=dir*(perfect?65:245);this.gain(b,perfect?16:6);this.gain(a,3);
     if(!perfect)b.hp=Math.max(1,b.hp-Math.round(dmg*.11));
     this.emit('guard',b,perfect);this.stop=.047;return false
   }
   const ult=kind==='ult',launch=kind==='launch',heavy=['ult','finish','air','orb','crush'].includes(kind);
   if(!ult&&b.mode==='windup'&&b.t>.12)return false;
   if(comboTime<=0){a.combo=0;a.damage=0}
   if(!ult)dmg=Math.round(dmg*a.power*.01);
   if(!this.online&&a.i===1&&!ult)dmg=Math.round(dmg*[.65,.85,1.04][this.level]);
   if(a.combo>4&&!ult)dmg=Math.round(dmg*.78);
   b.hp=Math.max(0,b.hp-dmg);b.delay=.36;b.lastHit=this.clock;b.flash=.112;
   a.combo++;a.comboTime=1.18;a.damage+=dmg;b.comboTime=0;b.chain=0;b.link=0;
   if(!ult)this.gain(a,(kind==='orb'?13:11)+(form?.energy||0)+(a.hp>=500?form?.vigor||0:0));this.gain(b,ult?16:7);
   const fallen=heavy||!b.hp||a.combo>=7;
   b.vx=dir*(fallen?(form?.push??660):launch?(form?.push??155):215);
   if(launch&&!fallen)b.vh=form?.lift??770;
   else if(fallen)b.vh=kind==='air'?-510:(form?.hop??360);
   else if(b.h>0)b.vh=200;
   this.set(b,fallen?'fall':'hurt',fallen?(form?.down??.76):launch?.68:.265);
   this.stop=ult?.14:heavy?.074:.045;
   this.emit('hit',b,{kind,dmg,dir});return true
 }
 perform(u,v,key,m){
   const d=Math.abs(v.x-u.x);
   if(key==='dash'){
     if(u.cd>0)return false;
     u.dx=m.x||0;u.dy=m.y||0;
     if(!u.dx&&!u.dy)u.dx=-u.face;
     u.inv=.255;u.cd=1.05;this.set(u,'dash',.27);this.emit('dash',u)
   }else if(key==='ult'){
     if(u.qi<100)return false;
     u.qi=0;this.set(u,'windup',.56);this.emit('warn',u)
   }else if(key==='skill'){
     if(u.skillCD>0)return false;
     u.skillCD=u.cooldown;u.pulses=0;
     const k=u.kind,form=u.form;
     // Sample approach distance once. Clients receive resolved damage
     // and motion from the host, never locally recompute the bonus.
     u.approach=d;
     this.set(u,'special',form.recovery||({flurry:.64,crush:.65,rush:.43,launch:.48,pull:.42,counter:.58})[k]||.55);
     if(k==='rush')u.inv=form.safe??.135;
     if(!rangedSkill(k)&&k!=='counter'&&k!=='pull'){
       u.vx=u.face*clamp((d-150)*(form.speed??6),0,form.charge??1670)
     }
     this.emit('skill',u)
   }else if(key==='atk'){
     if(d>u.reach+100||Math.abs(v.y-u.y)>78)return false;
     if(v.h>40&&v.mode==='hurt'){
       this.set(u,'pursue',.48);u.vh=680;u.vx=u.face*clamp((d-150)*6,0,950);u.link=0;
     }else{
       u.chain=u.link>0?u.chain%3+1:1;u.link=.68;
       this.set(u,'attack',u.chain===3?.51:.315);u.vx=u.face*clamp((d-148)*6.8,0,1040)
     }
   }
   return true
 }
 update(u,v,m,dt,resolve=null,target=v){
   if(u.burn>0){
     const old=Math.ceil(u.burn*2);u.burn=Math.max(0,u.burn-dt);
     if(u.hp>1&&Math.ceil(u.burn*2)<old){
       const dmg=Math.min(u.hp-1,u.burnTick);u.hp-=dmg;u.delay=.2;u.flash=.048;
       this.emit('hit',u,{kind:'cut',dmg,dir:-u.face})
     }
   }
   u.t+=dt;for(let k of ['cd','inv','delay','flash','comboTime','link','skillCD'])u[k]=Math.max(0,u[k]-dt);
   if(!u.delay)u.echo=Math.max(u.hp,u.echo-400*dt);
   u.x+=u.vx*dt;u.vx*=Math.exp(-5.8*dt);
   if(u.h>0||u.vh>0){u.h+=u.vh*dt-970*dt*dt;u.vh-=1940*dt;if(u.h<0)u.h=u.vh=0}
   if(u.len&&u.t>=u.len&&u.h<1){
     if(u.mode==='fall'){u.inv=.29;this.emit('rise',u)}
     this.set(u,'idle')
   }
   const d=Math.abs(target.x-u.x),gap=target.y-u.y;
   if(u.buffer&&u.buffer.end<this.clock)u.buffer=null;
   if(['idle','walk','block'].includes(u.mode)){
     if(d>1)u.face=Math.sign(target.x-u.x);
     if(m.atk&&!u.buffer)u.buffer={key:'atk',end:this.clock+.08};
     let key=u.buffer?.key;
     if(m.guard&&key!=='dash'){if(u.mode!=='block')this.set(u,'block');u.vx*=.92;return}
     if(key&&this.perform(u,target,key,m))u.buffer=null;
     else {
       let dx=m.x||0,dy=m.y||0;
       if(key==='atk'&&!dx&&!dy){dx=d>u.reach?u.face:0;dy=Math.abs(gap)>38?Math.sign(gap):0}
       let speed=u.speed*.01*(!this.online&&u.i?[205,250,302][this.level]:355)*dt/Math.max(1,Math.hypot(dx,dy));
       if(dx||dy){
         if(u.mode!=='walk')this.set(u,'walk');u.x+=dx*speed;u.y+=dy*speed*.67;u.walk+=dt*9
       }else if(u.mode!=='idle')this.set(u,'idle');
       return
     }
   }
   let t=u.t;
   if(u.mode==='dash'){u.x+=u.dx*dt*1300*(1.28-t*2.6);u.y+=u.dy*dt*640*(1.25-t*2.4);return}
   if(u.mode==='windup'){
     if(t<.46){u.x+=u.face*clamp(d-150,0,1000)*dt*5;u.y+=clamp(gap,-220,220)*dt*5}
     else if(!u.struck){
       u.struck=true;
       const strike=()=>{
         const close=Math.abs(v.x-u.x)<390&&Math.abs(v.y-u.y)<73;
         if(v.mode==='block'&&close)this.hit(u,v,240,'ult');
         else if(v.inv<=0&&v.mode!=='block'&&v.mode!=='fall'&&close){
           this.cine={a:u,b:v,t:0};this.bullets=[];this.emit('cinema',u)
         }else this.emit('miss',u)
       };
       if(resolve)resolve.push(strike);else strike()
     }
     return
   }
   let spec=u.mode==='special',air=u.mode==='pursue',normal=u.mode==='attack';
   if(!spec&&!air&&!normal)return;
   const k=u.kind;
   if(spec&&k==='counter')return;
   const at=spec?({rush:.16,crush:.285,flurry:.112+u.pulses*.157,bolt:.17}[k]||.215):air?.235:u.chain===3?.18:.116;
   if(t<at){u.y+=clamp(gap,-60,60)*dt*(spec?u.form.track??5:5);return}
   if(u.struck)return;
   u.struck=true;
   if(spec&&rangedSkill(k)){
     for(const vy of k==='spread'?[-u.form.fan,0,u.form.fan]:[0]){
       this.bullets.push({owner:u,x:u.x+u.face*105,y:u.y,dir:u.face,life:2.05,
         kind:k,vy,speed:{spread:866,bolt:1190,fire:635,orb:704}[k]})
     }
     this.emit('cast',u);return
   }
   const spin=spec&&k==='spin',pull=spec&&k==='pull',flurry=spec&&k==='flurry';
   if(flurry)u.struck=++u.pulses>=3;
   const kind=air?'air':!spec?(u.chain===3?'finish':'cut'):
     k==='launch'?'launch':k==='crush'?'crush':pull||flurry&&!u.struck?'cut':'finish';
   this.emit('slash',u,kind==='crush'?'finish':kind);
   const form=spec?u.form:null;
   const reach=u.reach+(form?.extra||0)+(pull?235:spin?99:spec||air?53:15);
   const points=air?86:spec?form.damage??({rush:83,crush:118,spin:88,pull:58,flurry:u.struck?48:32,drain:72}[k]||63):[0,36,42,65][u.chain];
   const comboTime=u.comboTime;
   // Use the pre-contact state of BOTH fighters for simultaneous trades.
   let damage=points;
   if(form){
     if(d<212)damage+=form.close||0;
     if(u.approach>=form.runUp)damage+=form.bonus;
     if(u.hp<500)damage+=form.desperate||0;
     if(target.mode==='block')damage+=form.breaker||0;
     if(spin&&(target.x-u.x)*u.face<0)damage+=form.rear||0;
     if(flurry&&u.pulses===1)damage+=form.opener||0
   }
   const strike=()=>{
     const dist=Math.abs(v.x-u.x);
     if((spin||(v.x-u.x)*u.face>=-15)&&dist<reach&&Math.abs(v.y-u.y)<(form?.wide??(spin?150:66))&&Math.abs(u.h-v.h)<(air?198:126)){
       if(this.hit(u,v,damage,kind,spin?Math.sign(v.x-u.x)||u.face:u.face,comboTime,form)){
         if(pull&&v.mode==='hurt'){v.vx=-u.face*clamp((dist-form.pullTo)*6,0,2500);v.len=form.pin}
         if(spec&&k==='drain')return u
       }
     }
   };
   if(resolve)resolve.push(strike);else this.heal(strike())
 }
 heal(u,amount){
   if(u&&u.hp>0){u.hp=Math.min(1000,u.hp+(amount??(u.form.heal+(u.hp<500?u.form.crisis||0:0))));u.echo=Math.max(u.echo,u.hp)}
 }
 // Both players move from the same frame. A same-frame hit trades instead of
 // cancelling the second player's attack, and simultaneous finishers clash.
 versus(p,c,input,input2,dt){
   const resolve=[],before={x:p.x,y:p.y,h:p.h,mode:p.mode};
   this.update(p,c,input||empty(),dt,resolve);
   this.update(c,p,input2||empty(),dt,resolve,before);
   if(resolve.length===2&&p.mode==='windup'&&c.mode==='windup'&&
      Math.abs(p.x-c.x)<390&&Math.abs(p.y-c.y)<73){
     for(const u of this.units){
       this.set(u,'idle');u.vx=-u.face*460;this.emit('guard',u,true)
     }
     this.stop=.1
   }else if(resolve.length===2){
     const a=resolve[0](),firstStop=this.stop,b=resolve[1]();
     this.stop=Math.max(firstStop,this.stop);
     this.heal(a);this.heal(b)
   }else if(resolve.length)this.heal(resolve[0]())
 }
 tick(dt,input,input2){
   if(this.done)return;
   const [p,c]=this.units;
   if(this.stop>0){this.stop-=dt;return}
   if(this.cine){
     let s=this.cine;s.t+=dt;
     if(s.t>1.84){
       this.cine=null;this.set(s.a,'idle');this.hit(s.a,s.b,240,'ult');s.b.vx*=1.5;this.emit('impact',s.a)
     }
     return
   }
   if(!p.hp||!c.hp||this.time<=0){this.done=true;this.emit('end',p);return}
   this.clock+=dt;this.time=Math.max(0,this.time-dt);
   if(this.online)this.versus(p,c,input,input2,dt);
   else{
     let bot=this.ai(c,p);
     this.update(p,c,input,dt);
     if(!this.cine)this.update(c,p,bot,dt)
   }
   if(this.cine)return;
   for(let b of this.bullets){
     b.life-=dt;let target=this.units[1-b.owner.i];b.x+=dt*b.speed*b.dir;
     const form=b.owner.form,travel=2.05-b.life;
     if(b.kind==='orb'){
       const late=form.late&&travel>.32,limit=late?132:form.turn;
       b.vy=clamp((target.y-b.y)*(late?6:form.tracking),-limit,limit)
     }
     b.y+=b.vy*dt;
     if(Math.abs(b.x-target.x)<68&&Math.abs(b.y-target.y)<50&&target.h<120&&target.inv<=0){
       let damage=form.damage??{orb:76,bolt:90,spread:77,fire:61}[b.kind];
       if(form.sniper)damage+=Math.round(form.sniper*clamp((b.speed*travel-220)/540,0,1));
       if(b.speed*travel<225)damage+=form.pointBlank||0;
       if(b.vy)damage+=form.wing||0;
       if(this.hit(b.owner,target,damage,'orb',b.dir,b.owner.comboTime,form)&&b.kind==='fire'){
         target.burn=2;target.burnTick=!this.online&&b.owner.i?[5,7,9][this.level]:9
       }
       b.life=0
     }
   }
   if(this.online&&p.lastHit===this.clock&&c.lastHit===this.clock)p.comboTime=c.comboTime=0;
   this.bullets=this.bullets.filter(b=>b.life>0&&b.x>-60&&b.x<1500);
   if(Math.abs(p.y-c.y)<65&&p.mode!=='dash'&&c.mode!=='dash'&&Math.abs(c.x-p.x)<134){
     let dir=Math.sign(c.x-p.x)||1,mid=clamp((c.x+p.x)/2,225,1215);
     p.x=mid-dir*67;c.x=mid+dir*67
   }
   for(let u of this.units){u.x=clamp(u.x,158,1282);u.y=clamp(u.y,-92,80)}
 }
}
if(typeof module!=='undefined')module.exports=Duel;
