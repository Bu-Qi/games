'use strict';
const assert=require('node:assert/strict');
for(const key of ['inorganic','organic','desk','workup','pathways'])require('./'+key+'.js');
const {active,view}=Desk;
const near=(a,b,msg)=>assert.ok(Math.abs(a-b)<2e-6,(msg||'mismatch')+' '+a+' vs '+b);
const run=(d,op)=>Desk.transaction(d,op).d;
const route=i=>run(Desk.fresh(true),x=>Pathways.start(x,i,true));
const amounts=d=>{
  const n={};let v=0;
  for(const a of d.parts){
    if(!a.s)continue;
    const removed=Workup.state(a).removedWaterMl;
    v+=view(a).vol+removed;
    for(const [k,m] of Object.entries(a.s.n))n[k]=(n[k]||0)+m;
    if(a.sys==='o')n.water=(n.water||0)+removed/Org.species.water.v;
  }
  return {n,v};
};
let count=0;
function apply(old,id){
  const a=active(old),sig=structuredClone(old);
  const op=Workup.list(a).find(o=>o.id===id);
  assert.ok(op&&!op.reason,id+' / '+op?.reason);
  const {d,res}=Desk.transaction(old,x=>Workup.run(x,id));
  assert.equal(old.cur,d.cur);
  assert.deepEqual(old,sig);
  assert.deepEqual(Desk.undo(d),old);
  assert.equal(d.log.at(-1).message,res.message);
  assert.equal(Workup.state(active(d)).steps.at(-1),id);
  for(const p of d.parts){
    const v=view(p);
    assert.ok(v.vol>=0&&v.vol<=v.capacity+1e-8);
    if(p.s)assert.ok(Object.values(p.s.n).every(q=>q>=0&&Number.isFinite(q)));
  }
  // Cooling and waiting may progress the actual reaction, not just move a sample.
  if(!['settle','cool'].includes(id)){
    const before=amounts(old),after=amounts(d);
    const added=id==='wash'?3:id==='brine'?Number(res.desc.match(/([\d.]+) mL/)[1]):0;
    before.v+=added;
    if(added&&a.sys==='o'){
      const salt=Org.create();Org.act(salt,{type:'add',id:'o_brine',amount:added});
      for(const [k,x] of Object.entries(salt.n))before.n[k]=(before.n[k]||0)+x;
    }
    near(before.v,after.v,id+' volume');
    for(const k of new Set([...Object.keys(before.n),...Object.keys(after.n)]))near(before.n[k]||0,after.n[k]||0,id+' '+k);
  }
  count++;
  return d;
}
function reject(d,id){
  const old=structuredClone(d);
  assert.throws(()=>run(d,x=>Workup.run(x,id)));
  assert.deepEqual(old,d);
}
for(let i=0;i<Pathways.recipes.length;i++){
  const d=route(i);
  for(const op of Workup.list(active(d)))if(op.reason)reject(d,op.id);
}
for(const i of [1,3,5,10,15,20,21,22,23,24]){
  let d=route(i);reject(d,'dry');reject(d,'wash');
  d=apply(d,'filter');assert.equal(Workup.state(active(d)).filtered,true);
  const wet=active(d).s.n,soap=active(d).sys==='o';
  d=apply(d,'wash');const washed=active(d).s.n;
  if(soap){assert(washed.base<wet.base);assert(washed.gly<wet.gly)}
  else if(wet.na>1e-6)assert(washed.na<wet.na);
  d=apply(d,'wash');d=apply(d,'dry');
  assert(Workup.state(active(d)).dry);assert(Workup.state(active(d)).washed);
  if(soap)assert.equal(active(d).s.n.water,undefined);else near(view(active(d)).vol,0);
  reject(d,'dry');reject(d,'wash');
  Desk.dose(active(d),'water',1);assert.equal(Workup.state(active(d)).dry,false);
}
for(const i of [11,12,16,17,18,19]){
  let d=route(i);
  if(i!==11){d=apply(d,'brine');reject(d,'separate');d=apply(d,'settle')}
  d=apply(d,'separate');reject(d,'separate');
  assert.equal(Workup.state(d.parts[1]).role,'下层水相');
  d=apply(d,'dry');reject(d,'dry');
  const n=active(d).s.n;
  d=apply(d,'distill');reject(d,'distill');
  assert.equal(Workup.state(d.parts[2]).role,'蒸馏残液');
  const head=active(d).s.n;
  if(i===11)near(head.acetic_ethanol/head.ethanol,n.acetic_ethanol/n.ethanol,'similar volatility');
  if(i===12)assert(head.propionic_ethanol/head.propionic_isoamyl>n.propionic_ethanol/n.propionic_isoamyl);
}
for(const ester of Org.items.filter(r=>r.group==='酯')){
  let d=Desk.fresh(true);
  Desk.dose(active(d),ester.id,10);
  for(const id of ['brine','settle','separate','dry','distill'])d=apply(d,id);
  assert(active(d).s.n[ester.id.slice(2)]>0);
}
{
  let d=route(22);
  Desk.install(active(d),'heater');
  Desk.action(active(d),'heat',80);
  reject(d,'filter');d=apply(d,'cool');d=apply(d,'filter');
  assert(active(d).s.n.cuo>3.9);
}
{
  const d=route(11);
  for(let i=0;i<7;i++)Desk.dose(Desk.add(d,'flask'),'water',1);
  d.cur='A';reject(d,'separate');
  d.parts[4].s=d.parts[4].sys=null;
  const next=apply(d,'separate');assert.equal(next.parts[4].sys,'o');
}
console.log('Work-up passed '+count+' operations, including 15 esters, wet solids, soap, two fractions, conservation and undo.');
