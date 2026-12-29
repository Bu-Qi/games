'use strict';
// Host → guest, version 1. Keep the renderer's unit references and rig data
// local. Integer millisecond timestamps avoid sending long float strings.
const Wire=(()=>{
 const modes=['idle','walk','block','dash','windup','special','attack','pursue','hurt','fall'];
 const actions=['','atk','skill','dash','ult'];
 const speeds={orb:704,bolt:1190,fire:635,spread:866};
 const fields=[
   // field, minimum, maximum, fixed point factor (default 1)
   ['x',0,1440,100],['y',-160,160,100],['h',0,600,100],
   ['vx',-4000,4000,100],['vh',-3200,3200,100],['dx',-1,1,1000],['dy',-1,1,1000],
   ['hp',0,1000],['echo',0,1000,100],['qi',0,100],
   ['t',0,105,1000],['len',0,2,1000],['cd',0,2,1000],['inv',0,1,1000],
   ['flash',0,1,1000],['delay',0,1,1000],['combo',0,128],['damage',0,32000],
   ['comboTime',0,2,1000],['chain',0,3],['link',0,1,1000],['walk',0,1000,1000],
   ['skillCD',0,4,1000],['lastHit',-9,100,1000],['guard',0,100,1000],
   ['burn',0,2,1000],['burnTick',0,9],['pulses',0,3]
 ];
 const ms=x=>Math.round(x*1000);
 const vector=(v,len)=>Array.isArray(v)&&v.length===len;
 const int=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
 const side=i=>i===0||i===1;
 const dir=v=>v===-1||v===1;
 function packUnit(u){
   const v=[u.id,modes.indexOf(u.mode),u.face,+!!u.struck,
     u.buffer?actions.indexOf(u.buffer.key):0,u.buffer?ms(u.buffer.end):0];
   for(const [key,,,scale=1] of fields)v.push(Math.round((u[key]??0)*scale));
   return v
 }
 function pack(g){
   return [1,ms(g.time),ms(g.clock),ms(g.stop),+g.done,packUnit(g.units[0]),packUnit(g.units[1]),
     g.cine?[g.cine.a.i,ms(g.cine.t)]:null,
     g.bullets.map(b=>[b.owner.i,b.dir,Math.round(b.x*100),Math.round(b.y*100),ms(b.life),Math.round(b.vy*100)])]
 }
 function unpackUnit(v,u){
   if(!vector(v,6+fields.length)||v[0]!==u.id||!int(v[1],0,modes.length-1)||!dir(v[2])||
      !side(v[3])||!int(v[4],0,actions.length-1)||!int(v[5],0,101000))return null;
   const state={mode:modes[v[1]],face:v[2],struck:!!v[3],
     buffer:v[4]?{key:actions[v[4]],end:v[5]/1000}:null};
   let i=6;
   for(const [key,lo,hi,scale=1] of fields){
     const value=v[i++];
     if(!int(value,lo*scale,hi*scale))return null;
     state[key]=value/scale
   }
   return state
 }
 function apply(g,v){
   if(!vector(v,9)||v[0]!==1||!int(v[1],0,99000)||!int(v[2],0,100000)||
      !int(v[3],-1000,200)||!side(v[4])||!Array.isArray(v[8])||v[8].length>12)return false;
   const units=g.units,a=unpackUnit(v[5],units[0]),b=unpackUnit(v[6],units[1]);
   if(!a||!b)return false;
   const clip=v[7],bullets=[];
   let cine=null;
   if(clip!==null){
     if(!vector(clip,2)||!side(clip[0])||!int(clip[1],0,1840)||v[8].length)return false;
     cine={a:units[clip[0]],b:units[1-clip[0]],t:clip[1]/1000}
   }
   for(let i=0;i<v[8].length;i++){
     const m=v[8][i];
     if(!vector(m,6)||!side(m[0])||!dir(m[1])||!int(m[2],-6000,150000)||
        !int(m[3],-50000,50000)||!int(m[4],0,2050)||!int(m[5],-13300,13300))return false;
     const owner=units[m[0]],kind=owner.kind,speed=speeds[kind];
     if(!Number.isInteger(speed))return false;
     bullets.push({owner,kind,speed,dir:m[1],x:m[2]/100,y:m[3]/100,life:m[4]/1000,vy:m[5]/100})
   }
   // Commit only after every element has passed validation. No incoming
   // object, property name, callback or string is installed into the game.
   Object.assign(units[0],a);Object.assign(units[1],b);
   g.time=v[1]/1000;g.clock=v[2]/1000;g.stop=v[3]/1000;g.done=!!v[4];
   g.cine=cine;g.bullets=bullets;
   return true
 }
 return Object.freeze({pack,apply})
})();
if(typeof module!=='undefined')module.exports=Wire;
