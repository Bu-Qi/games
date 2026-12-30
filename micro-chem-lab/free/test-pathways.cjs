'use strict';
const assert=require('node:assert/strict');
for(const name of ['organic','inorganic','desk','pathways','workup','samples','spectra'])require('./'+name);
const {active,fresh,clone,transaction,undo}=Desk;
const apply=(old,fn)=>transaction(old,x=>{const t=fn(x);Samples.record(old,x,t);return t}).d;
let d,limits=0,count=0;
for(const r of Pathways.recipes){
 d=fresh();
 const fast=apply(d,x=>({...Pathways.start(x,r.i,true),planned:true}));
 let byStep=apply(d,x=>({...Pathways.start(x,r.i),planned:true}));
 for(let i=1;i<r.steps.length;i++)byStep=apply(byStep,x=>({...Pathways.advance(active(x)),planned:true}));
 assert.deepEqual(active(fast).s,active(byStep).s);
 assert.equal(active(fast).trail.length,r.steps.length);
 d=byStep;
 const initial=clone(active(d).s);
 for(let i=0;i<10;i++){
   const op=Samples.next(active(d));
   if(!op)break;
   const old=d;
   d=apply(d,x=>Samples.process(x,op));
   assert.deepEqual(undo(d),old);
   assert.deepEqual(active(d).before.s,initial);
   assert.equal(d.cur,'A');count++;
 }
 assert.equal(Samples.next(active(d)),'');
 const m=Samples.assay(active(d));
 if(Pathways.limit(r.i)){
   assert.equal(m.target.key,r.target);limits++;
   assert(m.reactionYield>0&&m.reactionYield<=100.001);
 }
 for(const x of d.parts){
   const y=Samples.assay(x);
   if(x.id!=='A'){assert.ok(x.trail.length);assert.equal(x.recipe,r.i);assert.deepEqual(x.before.s,initial)}
   assert.ok(y.state&&y.phase);
   assert(y.items.every(q=>Number.isFinite(q.mg)&&q.mg>0));
   if(x.sys==='o')assert(y.fraction>0&&y.fraction<=100.00001)
 }
 if(r.i===11){
   assert.equal(d.parts.length,3);
   assert.equal(m.phase,'前段馏分');assert(m.ratio>40&&m.ratio<44);assert(m.reactionYield>20&&m.reactionYield<22);
   assert.ok(Spectra.project(active(d)).peaks.length>4);
   const revised=apply(d,x=>Desk.dose(active(x),'o_ethanol',1));
   assert(!active(revised).before&&!active(revised).limit)
 }
}
assert.equal(Pathways.recipes.length,25);assert.equal(limits,11);
for(const [k,m] of [['acetic_ethanol',88.106],['triolein',885.45],['acetic_isopropanol',102.13],['triolein_soap',304.45]])assert(Math.abs(Samples.weight(Org.species[k].formula)-m)<.1);
console.log('Passed 25 routes in batch and single steps, '+count+' work-up steps, '+limits+' yield limits, mass, history and sample checks.')
