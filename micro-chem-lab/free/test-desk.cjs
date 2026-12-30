'use strict';
// Integration tests. All actions use Desk transactions, including failed transfers.
const assert=require('node:assert/strict');
require('./inorganic.js');
require('./organic.js');
require('./desk.js');
const D=globalThis.Desk;
const near=(value,want,tol=1e-6)=>assert.ok(Math.abs(value-want)<=tol,value+' ≠ '+want);
const part=(d,id=d.cur)=>d.parts.find(p=>p.id===id);
const read=(d,id)=>D.view(part(d,id));
const add=(id,amount)=>d=>D.dose(D.active(d),id,amount);
const gear=id=>d=>D.install(D.active(d),id);
const work=(type,temp)=>d=>D.action(D.active(d),type,temp);
const pour=(id,percent=100,mode='pour')=>d=>D.move(d,id,percent,mode);
const vessel=kind=>d=>{const p=D.add(d,kind);return {desc:'添加'+p.kind,message:p.id};};
const choose=(d,cur)=>({...d,cur});
let success=0,rejected=0;
function attempt(d,op){
  const copy=structuredClone(d);
  const {d:next,res}=D.transaction(d,op);
  assert.deepEqual(copy,d,'Successful operation mutated input');
  assert.ok(!res.error&&res.message);
  assert.equal(next.log.at(-1).desc,res.desc);
  assert.equal(next.log.at(-1).id,next.cur);
  assert.equal(next.log.length,Math.min(200,d.log.length+1));
  assert.equal(next.history.length,Math.min(24,d.history.length+1));
  for(const p of next.parts){
    const v=D.view(p);
    assert.ok(v.vol>=0&&v.vol<=v.capacity+1e-7);
    assert.ok(v.fill>=0&&v.fill<=1);
  }
  if(d.history.length<24&&d.log.length<200)assert.deepEqual(D.undo(next),d,'Undo failed '+res.desc);
  success++;
  return next;
}
const run=(d,...ops)=>ops.reduce(attempt,d);
function reject(d,op){
  const copy=structuredClone(d);
  assert.throws(()=>D.transaction(d,op),e=>e instanceof Error&&e.name==='Error'&&!!e.message);
  assert.deepEqual(d,copy,'Failed operation changed the desk');
  rejected++;
}
const fresh=()=>D.fresh(true);
const seed=D.fresh();
assert.equal(seed.parts.length,3);near(read(seed,'A').vol,40);near(read(seed,'B').vol,45);
assert.deepEqual(D.undo(seed),seed);
assert.equal(D.catalog.length,new Set(D.catalog.map(i=>i.id)).size);
reject(seed,d=>{D.dose(D.active(d),'water',5);return {error:true,message:'simulated failure'};});
const outcomes={
  '蓝、黑与蓝':(n,v,log)=>{near(n.cu,4);near(v.precip,0);assert.ok(log.some(x=>x.equations.some(eq=>eq.includes('CuO'))));},
  '两性氢氧化铝':n=>assert.ok(n.alh>1.95),
  '锌盐与过量碱':n=>assert.ok(n.znate>.95),
  '铁沉淀变色':n=>assert.ok(n.fe3h>n.fe2h),
  '白色沉淀与气泡':(n,v,log)=>{near(n.ca,2);near(v.precip,0);assert.match(log.at(-1).message,/CO₂/);},
  '铁钉上的铜':(n,v)=>{near(n.copper,4);assert.ok(v.rust>.9);},
  '最后一滴':(_n,v)=>near(v.ph,9.1,.02),
  '溴麝香草酚蓝':(_n,v)=>assert.ok(v.ph>8&&v.label.includes('蓝')),
  '乙酸缓冲液':(_n,v)=>near(v.ph,4.57,.02),
  '蓝黑色的消失':n=>{near(n.i2,0);near(n.dha,.05);},
  '混合离子竞争':n=>assert.ok(n.fe3h>.4&&n.cuh>1.95),
  '酯化与分层':(n,v)=>assert.ok(v.layer>0&&n.acetic_ethanol>0),
  '竞争酯化':n=>assert.ok(n.propionic_ethanol>0&&n.propionic_isoamyl>0),
  '逆向水解':n=>assert.ok(n.butanol>0&&n.acetic>0),
  '酯的碱解':n=>assert.ok(n.acetic_na>0&&n.ethanol>0),
  '皂化与盐析':(n,v)=>assert.ok(n.gly>0&&v.float&&v.precip>0)
};
function play(idea){
  let d=fresh();
  if(idea.steps.some(step=>step.reflux))d=run(d,vessel('round'),gear('condenser'));
  if(idea.steps.some(step=>step.type==='heat'))d=run(d,gear('heater'));
  const before=d;
  for(const a of idea.steps)d=attempt(d,a.type==='add'?add(a.id,a.amount):work(a.type,a.temp));
  outcomes[idea.name](D.active(d).s.n,read(d),d.log);
  let rewind=d;
  for(let i=0;i<idea.steps.length;i++)rewind=D.undo(rewind);
  assert.deepEqual(rewind,before);
  return d;
}
assert.deepEqual(new Set(D.ideas.map(e=>e.name)),new Set(Object.keys(outcomes)));
assert.equal(D.ideas.length,16);
const examples=new Map(D.ideas.map(e=>[e.name,play(e)]));
{
  const d=run(fresh(),add('water',100));
  reject(d,add('water',.05));reject(d,add('water',0));reject(d,add('pp',1));
  reject(d,add('missing',5));reject(d,work('heat',70));reject(d,gear('condenser'));
  let eight=fresh();for(let i=0;i<7;i++)eight=run(eight,vessel('tube'));
  assert.equal(eight.parts.length,8);reject(eight,vessel('flask'));
  const two=choose(run(d,vessel('tube')),'A');
  reject(two,pour('B',26));reject(two,pour('A'));reject(two,pour('B',101));
  const full=run(two,pour('B',25));
  near(read(full,'A').vol,75);near(read(full,'B').vol,25);
  reject(full,add('water',.05));
  const topping=run(fresh(),gear('probe'),gear('filter'),gear('heater'));
  assert.ok(!part(topping).gear.includes('probe')&&part(topping).gear.includes('filter'));
}
{
  const d=run(fresh(),add('cuso4',40),add('naoh',20),work('wait'),vessel('flask'));
  reject(choose(d,'A'),pour('B',100,'filter'));
  const equipped=choose(run(d,gear('filter')),'A');
  reject(equipped,pour('B'));
  const partial=run(equipped,pour('B',50,'filter'));
  near(read(partial,'A').vol,30);near(read(partial,'B').vol,30);
  near(read(partial,'B').precip,0);assert.ok(read(partial,'A').precip>.98);
  const all=run(choose(partial,'A'),pour('B',100,'filter'));
  near(read(all,'A').vol,0);assert.ok(read(all,'A').precip>.98);
  near(read(all,'B').vol,60);near(read(all,'B').precip,0);
  const recovery=run(choose(all,'A'),add('hcl',20));
  near(part(recovery,'A').s.n.cu,4,.0001);near(read(recovery,'A').precip,0);
  const nails=run(fresh(),add('cuso4',40),add('fe',1),vessel('flask'));
  reject(choose(nails,'A'),pour('B',50));
}
{
  const d=examples.get('酯化与分层'),org=d.cur;
  const setup=choose(run(d,vessel('separator')),org);
  reject(setup,pour('A',100,'upper'));
  const sep=run(setup,pour('C'),work('wait'));
  const v=read(sep);near(read(sep,org).vol,0);assert.ok(v.layer>0&&v.layer<1);
  for(const mode of ['upper','lower'])for(const pct of [50,100]){
    const next=run(sep,pour('A',pct,mode));
    near(read(next,'A').vol,(mode==='upper'?v.layer:1-v.layer)*v.vol*pct/100,.00001);
    near(read(next,'A').vol+read(next,'C').vol,v.vol);
    const a=part(next,'A').s.n,c=part(next,'C').s.n;
    for(const [k,x] of Object.entries(part(sep).s.n))near((a[k]||0)+(c[k]||0),x);
  }
  const soap=examples.get('皂化与盐析');
  const from=soap.cur;
  const filtrate=run(choose(run(soap,vessel('flask'),gear('filter')),from),pour('C',100,'filter'));
  assert.ok(read(filtrate,from).precip>0);near(read(filtrate,'C').precip,0);
}
{
  const d=run(fresh(),vessel('round'),gear('heater'),add('o_acetic',10),add('o_ethanol',10),add('o_cat',2));
  const open=run(d,work('heat',70)),reflux=run(d,gear('condenser'),work('heat',70));
  near(read(reflux).vol,22);assert.ok(read(open).vol<read(reflux).vol);
  assert.ok(part(reflux).s.n.acetic_ethanol>0);
  const copper=run(fresh(),add('cuso4',20),vessel('round'),add('o_ethanol',10));
  reject(copper,pour('A',50));reject(copper,add('cuso4',5));
  reject(choose(copper,'A'),pour('B'));reject(choose(copper,'A'),add('o_ethanol',5));
}
{
  // Compatible aqueous reagents must survive a change of model, regardless of order.
  for(const [id,key,mmol] of [['water',null,0],['hcl','cat',4],['acid','cat',.1],
      ['naoh','base',4],['base','base',.1],['nacl','brine',1],['hac','acetic',1],['naac','acetic_na',1]]){
    const oil=add('o_ethanol',10),water=add(id,10);
    const separate=run(fresh(),water,vessel('round'),oil);
    for(const mix of [run(fresh(),oil,water),run(fresh(),water,oil),
        run(separate,pour('A')),run(choose(separate,'A'),pour('B'))]){
      assert.equal(part(mix).sys,'o');
      near(read(mix).vol,20);
      const n=part(mix).s.n;
      near(n.ethanol,(part(separate).s.n.ethanol));
      if(key)near(n[key],mmol);
    }
  }
}
{
  let d=run(fresh(),add('water',5));
  for(let j=0;j<205;j++)d=attempt(d,work('stir'));
  assert.equal(d.log.length,200);assert.equal(d.history.length,24);
  for(let j=0;j<24;j++)d=D.undo(d);
  assert.equal(d.history.length,0);assert.equal(d.log.length,176);near(read(d).vol,5);
}
console.log('Desk passed all '+D.ideas.length+' examples, '+success+' transactions and '+rejected+' rollback checks.');
