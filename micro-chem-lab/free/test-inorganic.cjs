'use strict';
const assert=require('node:assert/strict');
require('./inorganic.js');
const {create,act,items,view,examples,split,merge}=globalThis.Inorg;
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol, a+' vs '+b);
const add=(id,amount)=>({type:'add',id,amount});
const apply=(s,...ops)=>{
  let r;
  for (const a of ops) {
    r=act(s,typeof a==='string'?{type:a}:a);
    assert.ok(!r.error,JSON.stringify(a)+': '+r.message);
    assert.ok(r.message&&Array.isArray(r.equations));
    check(s);
  }
  return r;
};
function make(...ops){const s=create();apply(s,...ops);return s;}
function check(s){
  const v=view(s),n=s.n;
  for(const value of Object.values(n))assert.ok(Number.isFinite(value)&&value>=0);
  assert.ok(s.vol>=0&&Number.isFinite(s.vol));
  assert.ok(v.ph===null||Number.isFinite(v.ph));
  for(const key of ['opacity','precip','settle','rust'])assert.ok(v[key]>=0&&v[key]<=1);
  for(const key of ['color','precipColor'])assert.match(v[key],/^#[\da-f]{6}$/i);
  // Net charge (mmol) must vanish after any reaction, separation or transfer.
  const cations=n.na+n.k+n.h+2*(n.cu+n.zn+n.ca+n.mg+n.fe2)+3*(n.fe3+n.al);
  const anions=n.oh+n.cl+n.iodide+n.ac+n.alate+n.bicarb+2*(n.so4+n.co3+n.znate);
  near(cations,anions);
}
assert.equal(new Set(items.map(r=>r.id)).size,items.length);
for(const ex of examples)make(...ex.steps);
for(const r of items)make(add(r.id,r.dose));
{
  const s=make(add('cuso4',40),add('naoh',10));near(s.n.cuh,2);near(s.n.cu,2);
  apply(s,'wait');assert.ok(view(s).settle>.9);apply(s,'stir');assert.equal(view(s).settle,0);
  const a=split(s,.4,'pour');near(a.sample.n.cu,.8);near(a.sample.n.cuh,.8);
  assert.ok(!merge(s,a.sample).error);near(s.vol,50);
  const b=split(s,1,'filter');near(b.sample.n.cu,2);near(s.n.cuh,2);assert.equal(s.vol,0);near(b.sample.n.cuh,0);
  apply(s,add('hcl',10));near(s.n.cu,2);assert.equal(view(s).precip,0);
  const hot=make(add('cuso4',40),add('naoh',20),{type:'heat',temp:80});near(hot.n.cuo,4,.0001);
  apply(hot,'cool',add('hcl',20));near(hot.n.cu,4);near(hot.n.cuo,0);
}
for(const [reagent,ion,first,second] of [['alcl3','al',15,10],['zncl2','zn',10,20]]){
  const s=make(add(reagent,20),add('naoh',first));
  assert.ok(s.n[ion+'h']>1.95);
  apply(s,add('naoh',second));assert.ok(s.n[ion+'ate']>1.98);
  apply(s,add('hcl',second));assert.ok(s.n[ion+'h']>1.95);
  apply(s,add('hcl',first));near(s.n[ion],2);
}
{
  const s=make(add('cacl2',20),add('na2co3',20));near(s.n.caco,2);
  assert.equal(apply(s,add('hcl',5)).effect,'bubbles');near(s.n.caco,1);near(s.n.ca,1);
  assert.equal(apply(s,add('hcl',5)).effect,'bubbles');near(s.n.caco,0);near(s.n.ca,2);
  const z=make(add('na2co3',20),add('hcl',5));near(z.n.bicarb,2);near(z.n.co3,0);
  assert.equal(apply(z,add('hcl',5)).effect,'bubbles');near(z.n.bicarb,0);
  const w=make(add('nahco3',20));assert.equal(apply(w,add('hac',20)).effect,'bubbles');near(w.n.ac,2);
}
{
  const s=make(add('acid',20),add('base',20),add('pp',2));near(view(s).ph,7);
  apply(s,add('base',.05));near(view(s).ph,9.1,.02);assert.equal(view(s).label,'浅粉色指示液');
  const b=make(add('hac',20),add('naac',20));near(view(b).ph,4.75,.02);
  apply(b,add('hcl',1));near(view(b).ph,4.57,.02);
  const x=make(add('hcl',10),add('naoh',10));near(x.temp,27.69,.02);
}
{
  for(const key of ['zn','fe']){
    const s=make(add('cuso4',40),add(key,1),'stir','wait');near(s.n.copper,4);near(s.n.cu,0);
    near(s.n[key==='fe'?'iron':'zinc'],6);
    const filtrate=split(s,1,'filter').sample;near(filtrate.n.copper,0);near(filtrate.n[key==='fe'?'fe2':'zn'],4);
    apply(filtrate,add('naoh',20));assert.ok(view(filtrate).precip>.9);
  }
  const f=make(add('feso4',20),add('naoh',10),'wait');assert.ok(f.n.fe3h>1.2);
  const y=make(add('starch',5),add('iodine',10));assert.match(view(y).label,/显色/);apply(y,add('vitc',5));near(y.n.dha,.05);near(y.n.i2,0);
}
{
  const s=make(add('fe',1));const frozen=JSON.stringify(s);
  for(const a of [add('hcl',2),add('naoh',1),add('iodine',2),add('fe',.5),add('water',0),add('water',NaN),add('unknown',5),{type:'heat',temp:95}]){
    assert.ok(act(s,a).error);assert.equal(JSON.stringify(s),frozen);
  }
  assert.ok(merge(s,make(add('hcl',5))).error);assert.equal(JSON.stringify(s),frozen);
}
let seed=83;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
for(let k=0;k<300;k++){
  const s=create();
  for(let i=0;i<35;i++){
    const r=items[Math.floor(rand()*items.length)];
    const a=rand()<.8?add(r.id,r.dose):rand()<.5?{type:'wait'}:{type:'heat',temp:60};
    const old=JSON.stringify(s),ans=act(s,a);
    if(ans.error)assert.equal(JSON.stringify(s),old);
    check(s);
  }
  if(!s.vol)continue;
  const {sample}=split(s,.3,k%2?'filter':'pour');check(s);check(sample);
  merge(s,sample);check(s);
}
console.log('Passed',items.length,'reagents,',examples.length,'examples, charge, sampling, filtration, acid dissolution, indicators and 10,500 seeded operations.');
