'use strict';
const assert=require('node:assert/strict');
for(const name of ['organic','inorganic','desk','spectra'])require('../free/'+name+'.js');
require('./detective.js');
const {levels,create,read,act}=Detective;
const clone=s=>JSON.parse(JSON.stringify(s));
const analyte=s=>Object.keys(Desk.active(s.d).s.n)[0];
const allowed=(s,id)=>read(s).actions.some(a=>a.id===id&&!a.disabled);
const solve=s=>'guess'+s.pool.indexOf(analyte(s));
const optimal=[['ir'],['c'],['h'],['ir','h']];
assert.equal(levels.length,4);
let routes=0;
function checkRoutes(s){
 const snapshot=clone(s),r=read(s);
 assert.deepEqual(s,snapshot);
 assert.ok(r.actions.length>=6&&r.actions.length<=10);
 assert.ok(r.actions.every(t=>t.label.length<=6&&t.sub.length<=10));
 assert.ok(r.hints.length===3&&r.goal.length<=44&&r.stats.length<=3);
 assert.ok(parseInt(r.stats[0][1])>=0);
 const open=r.actions.filter(a=>!a.disabled&&!s.tests.includes(a.id));
 assert.ok(open.length>0,'No dead ends');
 for(const a of open){
  const next=clone(s),result=act(next,a.id);
  if(a.id.startsWith('guess')){
   if(a.id===solve(s)){assert.equal(result.end,'win');routes++}
   else{assert.equal(result.end,undefined);assert.equal(allowed(next,a.id),false);assert.equal(act(next,solve(next)).stars,1)}
   continue;
  }
  assert.equal(read(next).plot,true);
  assert.ok(!result.msg.includes(Org.species[analyte(s)].name));
  const paid=clone(next);
  act(next,a.id);assert.equal(read(next).plot,false);
  act(next,a.id);assert.deepEqual(next,paid);
  checkRoutes(next);
 }
}
for(let i=0;i<4;i++){
 const seen=new Set(),signatures=new Set(),order=new Set();
 for(let seed=0;seed<100;seed++){
  const s=create(i,seed);
  assert.deepEqual(s,create(i,seed));assert.deepEqual(s,clone(s));
  const key=analyte(s),v=Desk.active(s.d);
  assert.ok(s.pool.includes(key));assert.ok(Math.abs(Desk.view(v).vol-10)<1e-6);
  assert.equal(read(s).plot,false);
  assert.ok(!allowed(s,solve(s)));assert.ok(!act(s,solve(s)).end);
  assert.ok(!act(s,'bogus').end);assert.deepEqual(s,create(i,seed));
  order.add(s.pool.indexOf(key));
  if(seen.has(key))continue;
  seen.add(key);checkRoutes(s);
  // Distinct solutions must be identifiable from the displayed anonymous spectrum alone.
  const data=optimal[i].map(t=>Spectra.project(v,t).peaks.map(p=>[p.x,t==='h'?p.n:null,t==='h'?p.m:null]));
  signatures.add(JSON.stringify(data));
  for(const t of optimal[i]){assert.ok(allowed(s,t));act(s,t)}
  const misses=read(s).actions.filter(t=>t.id.startsWith('guess')&&t.id!==solve(s)).map(t=>t.id);
  const wrong=clone(s);assert.equal(act(wrong,misses[0]).end,undefined);
  assert.equal(act(wrong,misses[1]).end,'loss');assert.equal(act(wrong,solve(wrong)).end,'loss');
  const correct=act(s,solve(s));assert.equal(correct.end,'win');assert.equal(correct.stars,3);
  assert.equal(read(s).progress,1);assert.ok(correct.detail&&correct.msg.includes(Org.species[key].name));
 }
 const size=i===3?4:3;
 assert.equal(seen.size,size);assert.equal(signatures.size,size);assert.equal(order.size,size);
}
console.log('Detective passed 4 levels, 13 possible sample identities and '+routes+' valid evidence paths.');
