'use strict';
const assert = require('node:assert/strict');
require('./organic.js');
const {items,create,view,act,split,merge,examples}=globalThis.Org;
const clone=x=>JSON.parse(JSON.stringify(x));
const close=(a,b,delta=1e-6)=>assert(Math.abs(a-b)<=delta, a+' ≠ '+b);
const add=(id,amount)=>({type:'add',id:'o_'+id,amount});
const op=(type,temp,reflux=true,dt=1)=>({type,temp,reflux,dt});
const heat=op('heat',70), wait=op('wait');
function run(s,...steps) {
  for(const a of steps){
    const result=act(s,a);assert.equal(result.error,false,result.message);
    verify(s);
  }
  return s;
}
function verify(s){
  const v=view(s);
  for(const val of Object.values(s.n))assert(Number.isFinite(val)&&val>=0);
  for(const k of ['vol','layer','opacity','precip','settle']) {
    assert(Number.isFinite(v[k])&&v[k]>=0);
    if(k!=='vol')assert(v[k]<=1);
  }
  assert.deepEqual(v,view(clone(s)));
}
function compare(n,s,t={n:{}}){
  for(const k of new Set([...Object.keys(n),...Object.keys(s.n),...Object.keys(t.n)]))
    close(n[k]||0,(s.n[k]||0)+(t.n[k]||0));
}
function tally(formula) {
  let text=formula.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c));
  while(text.includes('('))text=text.replace(/\(([^()]+)\)(\d*)/g,(_,s,d)=>s.repeat(+d||1));
  const parts={};
  for(const [,k,d] of text.matchAll(/([A-Z][a-z]?)(\d*)/g))parts[k]=(parts[k]||0)+(+d||1);
  return parts;
}
function balance(eq) {
  const side=t=>{
    const net={};
    for(const term of t.split(' + ')){
      const [,factor,formula]=term.match(/^(\d*)(.+)$/);
      for(const [k,num] of Object.entries(tally(formula)))net[k]=(net[k]||0)+num*(+factor||1);
    }
    return net;
  };
  const parts=eq.split(/ [→⇌] /);assert.equal(parts.length,2,eq);
  assert.deepEqual(side(parts[0]),side(parts[1]),eq);
}
assert.equal(items.length,new Set(items.map(i=>i.id)).size);
for(const r of items) {
  const s=run(create(),add(r.id.slice(2),r.dose));
  close(view(s).vol,r.dose);
  assert.equal(split(clone(s),1,'upper').error,true);
}
assert.equal(items.filter(r=>r.group==='酯').length,15);
for(const e of items.filter(r=>r.group==='酯')){
  const [,acid,alcohol]=e.id.split('_'),key=e.id.slice(2);
  const s=run(create(),add(acid,10),add(alcohol,10),add('cat',2));
  const initial=clone(s.n);
  const r=act(s,heat);
  assert(r.equations.length===1&&r.equations[0].includes(e.formula));r.equations.forEach(balance);
  assert(s.n[key]>1);
  close(initial[acid],s.n[acid]+s.n[key]);close(initial[alcohol],s.n[alcohol]+s.n[key]);
  close(s.n.water,initial.water+s.n[key]);close(view(s).vol,22);
  run(s,op('heat',70,true,50));
  close(s.n[key]*s.n.water/(s.n[acid]*s.n[alcohol]),3.38);
  const x=s.n[key];run(s,add('water',30),heat);assert(s.n[key]<x);
  const t=run(create(),add(key,1),add('base',20));
  const b=t.n.base,E=t.n[key];
  const rb=act(t,heat);rb.equations.forEach(balance);
  close(E,t.n[key]+t.n[alcohol]);close(b,t.n.base+t.n[acid+'_na']);close(view(t).vol,21);
  const ra=act(t,add('cat',45));ra.equations.forEach(balance);assert(t.n[acid]>0);
}
for(const {id} of items.filter(r=>r.group==='油脂')){
  const k=id.slice(2),s=run(create(),add(k,5),add('base',10)),f=s.n[k];
  const r=act(s,heat);r.equations.forEach(balance);
  close(f,s.n[k]+s.n.gly);close(20,s.n.base+3*s.n.gly);close(3*s.n.gly,s.n[k+'_soap']);
  run(s,op('cool',25),add('brine',30),wait);
  assert(view(s).precip>0);
  const before=clone(s),liquid=split(s,1,'filter').sample;
  compare(before.n,s,liquid);assert(view(liquid).precip===0&&view(s).precip>0);
  const protonate=act(s,add('cat',30));protonate.equations.forEach(balance);
  assert(s.n[k+'_fa']>0&&!s.n[k+'_soap']);close(view(s).precip,0);
}
for(const e of examples){
  const s=run(create(),...e.steps);
  if(e.name==='酯化与分层')assert(view(s).layer>0);
  if(e.name==='皂化与盐析')assert(view(s).precip>0&&view(s).float);
  console.log(e.name,view(s).stats);
}
for(const mode of ['pour','lower','upper','filter'])for(const f of [.33,.76,1]){
  const s=run(create(),...examples[0].steps);
  const initial=clone(s), v=view(s);
  const {sample,error}=split(s,f,mode);assert(!error);
  compare(initial.n,s,sample);close(view(sample).vol+view(s).vol,v.vol);
  if(mode==='upper'||mode==='lower'){
    close(view(sample).vol,f*v.vol*(mode==='upper'?v.layer:1-v.layer));
    close(view(sample).layer,0);
    if(f===1)close(view(s).layer,0);
  }
  assert(!merge(s,sample).error);compare(initial.n,s);
}
const seed=run(create(),add('acetic',10),add('ethanol',10));
const withCat=run(clone(seed),add('cat',2));
const without=run(clone(seed),add('water',2));
const xs=s=>s.n.acetic_ethanol;
const hot=run(clone(withCat),heat), cold=run(clone(withCat),op('heat',40));
assert(xs(hot)>xs(cold));assert(xs(hot)>xs(run(without,heat)));
assert(xs(run(clone(hot),heat))>xs(hot));
assert(xs(run(clone(withCat),add('ethanol',10),heat))>xs(hot));
assert(view(run(clone(withCat),op('heat',70,false))).vol<view(hot).vol);
const mixed=run(create(),...items.filter(p=>['羧酸','醇'].includes(p.group)).map(p=>add(p.id.slice(2),5)),add('cat',2),heat);
for(const r of items.filter(p=>p.group==='酯'))assert(mixed.n[r.id.slice(2)]>0);
close(view(mixed).vol,42);
assert(act(create(),add('unknown',1)).error);
assert(act(create(),add('ethanol',-1)).error);
assert(split(create(),1).error);
let rnd=345;
const random=()=>((rnd=(1664525*rnd+1013904223)>>>0)/4294967296);
for(let trial=0;trial<100;trial++){
  const s=create();let ml=0;
  for(let j=0;j<20;++j){
    const id=items[Math.floor(random()*items.length)].id.slice(2),amount=.1+random()*8;
    const res=act(s,add(id,amount));assert(!res.error);res.equations.forEach(balance);
    ml+=amount;
    const reaction=act(s,random()>.5?op('heat',Math.round(40+40*random())):op('stir'));
    reaction.equations.forEach(balance);verify(s);close(view(s).vol,ml);
    const before=clone(s.n);
    const sample=split(s,random()).sample;
    compare(before,s,sample);merge(s,sample);close(view(s).vol,ml);
  }
}
console.log('All organic material, equation and transfer tests passed.');
