'use strict';
// World units are metres measured along the route. A row has one guaranteed
// clear lane, marked by the approach coins, even at the maximum speed.
class Delivery {
 constructor(notify,random=Math.random) {
  this.notify=notify;this.random=random;
  this.distance=0;this.speed=14;this.clock=0;this.bonus=0;
  this.coins=0;this.orders=0;this.streak=0;this.hp=3;
  this.x=0;this.lane=0;this.lean=0;this.air=0;this.jumpTime=-1;
  this.hurt=0;this.turbo=0;this.over=false;this.carry=false;
  this.items=[];this.far=0;this.row=0;this.path=0;this.target=null;
  this.more()
 }
 get score(){return Math.floor(this.distance)+this.bonus}
 get remaining(){return Math.max(0,Math.ceil(this.target.z-this.distance))}
 spawn(z,lane,type){
   const o={z,lane,type,color:this.random()*4|0,done:false};
   this.items.push(o);return o
 }
 more(){
   while(this.far<this.distance+140){
     const i=this.row++,r=this.random;
     const difficulty=Math.min(1,this.far/1250);
     const length=i===0?38:28-6*difficulty+r()*3;
     const start=this.far;
     this.far+=length;
     let exit=i===0?0:i===1?1:i===2?1:i===3?0:i===4?-1:
       r()<.26?this.path:this.path===0?(r()<.5?-1:1):0;
     const rowEnd=this.far;
     const target=i===0||i%3===0;
     if(i>0&&!target) {
       const blocked=[-1,0,1].filter(x=>x!==exit);
       const a=i===1?0:i===2?1:r()<.68&&blocked.includes(this.path)?this.path:blocked[r()*2|0];
       const b=blocked.find(x=>x!==a);
       const type=(i===2||i===4||r()<.32)?(i===2||r()<.56?'barrier':'cones'):r()<.68?'car':'van';
       this.spawn(rowEnd,a,type);
       if(i>4&&r()<.33+difficulty*.42)this.spawn(rowEnd,b,r()<.5?'car':r()<.5?'cones':'van')
     }
     if(i>0&&exit!==this.path)this.spawn(start+length*.19,this.path,'coin');
     for(const p of (i===0?[.22,.41,.6,.78]:target?[.43,.66]:[.4,.62,.84]))this.spawn(start+length*p,exit,'coin');
     if(target){
       const checkpoint=this.spawn(rowEnd,exit,'station');
       if(!this.target)this.target=checkpoint
     }
     this.path=exit
   }
 }
 action(key){
   if(this.over)return;
   if(key==='jump'){
     if(this.jumpTime>=0||this.turbo>0)return;
     this.jumpTime=0;this.notify('jump')
   }else if(key==='down'){
     if(this.jumpTime>=0)this.jumpTime=Math.max(this.jumpTime,.65-this.jumpTime)
   }else if(key==='left'||key==='right'){
     const n=Math.max(-1,Math.min(1,this.lane+(key==='left'?-1:1)));
     if(n!==this.lane){this.lane=n;this.notify('switch')}
   }
 }
 step(dt){
   if(this.over)return;
   this.clock+=dt;
   this.turbo=Math.max(0,this.turbo-dt);
   this.hurt=Math.max(0,this.hurt-dt);
   const boost=this.turbo>0;
   const targetSpeed=(14+11*Math.min(1,this.distance/1700))*(boost?1.42:1);
   this.speed+=(targetSpeed-this.speed)*(1-Math.exp(-dt*4));
   this.distance+=this.speed*dt;
   const dx=this.lane-this.x;
   this.lean+=(Math.max(-1,Math.min(1,dx*3))-this.lean)*(1-Math.exp(-dt*21));
   this.x+=Math.max(-dt*7,Math.min(dt*7,dx));
   if(this.jumpTime>=0){
     this.jumpTime+=dt;
     const t=this.jumpTime/.8;
     if(t>=1){this.jumpTime=-1;this.air=0}
     else this.air=t*(1-t)*4
   }
   this.more();
   for(const obj of this.items){
     if(obj.done)continue;
     const z=obj.z-this.distance, diff=Math.abs(this.x-obj.lane);
     if(obj.type==='coin'){
       if(z<1.4&&z>-1.1&&(boost||diff<.49)){
        obj.done=true;this.coins++;this.bonus+=5;this.notify('coin',obj)
       }
     }else if(obj.type==='station'){
       if(obj!==this.target||z>2)continue;
       if(boost||diff<.59){
         if(this.carry){
           this.carry=false;this.orders++;this.streak++;
           this.bonus+=180+this.streak*20;this.coins+=10;
           this.notify('drop',obj);
           if(this.streak===3){this.streak=0;this.turbo=5;this.notify('turbo',obj)}
         }else{
           this.carry=true;this.bonus+=50;this.notify('food',obj)
         }
       }else if(z< -1.2){this.streak=0;this.notify('miss',obj)}
       else continue;
       obj.done=true;this.target=this.items.find(o=>o.type==='station'&&!o.done)
     }else{
       if(z>1.04||z<-.54||diff>.53)continue;
       if(boost){obj.done=true;this.bonus+=30;this.notify('smash',obj);continue}
       if(this.hurt>0)continue;
       if((obj.type==='barrier'||obj.type==='cones')&&this.air>.37)continue;
       obj.done=true;this.hp--;this.hurt=1.75;this.speed*=.62;this.streak=0;
       this.notify('bump',obj);
       if(this.hp<1){this.over=true;this.notify('end');break}
     }
   }
   // Retain obstacles as they pass below the viewport.
   this.items=this.items.filter(o=>!o.done&&o.z>this.distance-11)
 }
}
if(typeof module!=='undefined')module.exports=Delivery;
