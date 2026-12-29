'use strict';
const assert=require('node:assert/strict');
const Duel=require('./duel.js'),Wire=require('./wire.js');
const empty={x:0,y:0},atk={...empty,atk:true},guard={...empty,guard:true};
let frames=0,bytes=0,matches=0,shots=0,clips=0;
const pair=(a,b,level=0)=>new Duel(a,level,()=>{},b,true);
function net(a,b){
  const raw=JSON.stringify(Wire.pack(a)),snap=JSON.parse(raw);
  assert(Wire.apply(b,snap),raw);assert.equal(JSON.stringify(Wire.pack(b)),raw);
  for(const bullet of b.bullets){assert.equal(bullet.owner,b.units[bullet.owner.i]);shots++}
  if(b.cine){assert.equal(b.cine.a,b.units[b.cine.a.i]);assert.equal(b.cine.b,b.units[1-b.cine.a.i]);clips++}
  frames++;bytes+=raw.length;
}
function testHero(id,side,lv){
 const left=side?(id+1)%48:id,right=side?id:(id+1)%48;
 const game=pair(left,right,lv),copy=pair(left,right);
 game.ai=()=>assert.fail('AI in PvP');
 const actor=game.units[side],target=game.units[1-side];
 game.units[0].x=620;game.units[1].x=800;actor.hp=750;
 game.act('skill',side);
 if(actor.kind==='counter')game.act('atk',1-side);
 let me=actor.kind==='launch'?atk:empty,enemy=actor.kind==='crush'?guard:empty;
 for(let f=0;f<(actor.kind==='launch'?67:180);f++){
   game.tick(1/60,side?enemy:me,side?me:enemy);net(game,copy)
 }
 assert(target.hp<1000,actor.name);
 if(actor.kind==='launch')assert(actor.combo>=2,actor.name);
 if(actor.kind==='flurry')assert.equal(actor.combo,3,actor.name);
 return [target.hp,actor.hp,actor.qi];
}
for(let i=0;i<48;i++){
  assert.deepEqual(testHero(i,0,2),testHero(i,1,0),'skill side balance '+i);
  const mirror=pair(i,i);
  mirror.units[0].x=620;mirror.units[1].x=800;
  mirror.act('skill',0);mirror.act('skill',1);
  for(let n=0;n<180;n++){
    mirror.tick(1/60,empty,empty);
    const [u,v]=mirror.units;
    for(const k of ['hp','qi','combo','comboTime','damage','mode'])assert.equal(u[k],v[k],u.name+' simultaneous '+k);
  }
  const game=pair(i,i),copy=pair(i,i);
  for(let n=0;n<30;n++){
    game.tick(1/60,{x:-1,y:0},{x:1,y:0});
    assert(Math.abs(game.units[0].x+game.units[1].x-1440)<1e-6);
  }
  for(let n=0;n<9000&&!game.done;n++){
    game.tick(1/60,atk,atk);
    if(n%3===0)net(game,copy);
    assert.equal(game.units[0].hp,game.units[1].hp,'simultaneous atk '+i+' '+n);
  }
  assert(game.done);assert.equal(game.units[0].hp,0);
  net(game,copy);assert(copy.done);
  matches++;
}
for(let i=0;i<48;i++){
  const game=pair(i,(i+20)%48),copy=pair(i,(i+20)%48);
  const actor=game.units[i%2],target=game.units[1-i%2];
  game.units[0].x=620;game.units[1].x=800;actor.qi=100;game.act('ult',actor.i);
  for(let n=0;n<180;n++){game.tick(1/60,empty,empty);net(game,copy)}
  assert.equal(target.hp,760);
}
{
 const clash=pair(12,38);
 clash.units.forEach((u,i)=>{u.qi=100;clash.act('ult',i)});
 for(let n=0;n<230;n++)clash.tick(1/60,empty,empty);
 assert.deepEqual(clash.units.map(u=>u.hp),[1000,1000])
}
let seed=20261229;
function rand(){return ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
for(let i=0;i<96;i++){
 const id=i%48,other=(i*13+1)%48;
 const game=pair(id,other,i%3),copy=pair(id,other);
 let moves=[empty,empty];
 for(let f=0;f<9000&&!game.done;f++){
    if(f%13===0)for(const u of game.units){
       let n=rand();
       if(u.qi===100&&n<.5)game.act('ult',u.i);
       else if(n<.24)game.act('skill',u.i);
       else if(n<.32)game.act('dash',u.i);
       moves[u.i]=n<.13?guard:n<.67?atk:{x:2*rand()-1,y:2*rand()-1};
    }
    game.tick(1/60,...moves);
    if(f%3===0)net(game,copy)
 }
 net(game,copy);assert(copy.done);matches++;
}
assert(shots>0&&clips>0);
{
 const src=pair(26,1),dst=pair(26,1);
 let invalid=0;
 src.act('skill',0);src.act('skill',1);
 for(let n=0;n<16;n++)src.tick(1/60,empty,empty);
 const valid=JSON.stringify(Wire.pack(src));
 const before=JSON.stringify(Wire.pack(dst));
 const bads=[false,true,null,undefined,{},[],Infinity,-Infinity,NaN,'42','__proto__',()=>assert.fail()];
 function reject(v){
   assert(!Wire.apply(dst,v));
   assert.equal(JSON.stringify(Wire.pack(dst)),before);invalid++;
 }
 function fuzz(v,path=[]){
   if(Array.isArray(v))v.forEach((child,i)=>fuzz(child,[...path,i]));
   for(let bad of bads){
     const sample=JSON.parse(valid);let cursor=sample;
     for(let i of path.slice(0,-1))cursor=cursor[i];
     if(!path.length)reject(bad);
     else if(v!==bad&&!(path.length===1&&path[0]===8&&Array.isArray(bad))){cursor[path.at(-1)]=bad;reject(sample)}
   }
 }
 fuzz(JSON.parse(valid));
 let invalidCine=JSON.parse(valid);invalidCine[7]=[8,42];reject(invalidCine);
 let many=JSON.parse(valid);many[8].length=100000;reject(many);
 const wrong=pair(2,0);assert(!Wire.apply(wrong,JSON.parse(valid)));
 const expired=pair(3,4);for(let i=0;i<6000;i++)expired.tick(1/60,empty);
 assert(expired.done);assert.deepEqual(expired.units.map(i=>i.hp),[1000,1000]);
 console.log({invalid,frames,shots,clips,matches,meanBytes:Math.round(bytes/frames)});
}
