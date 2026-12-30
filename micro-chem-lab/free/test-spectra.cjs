'use strict';
const {strict:assert}=require('node:assert');
require('./inorganic.js');
require('./organic.js');
require('./desk.js');
require('./spectra.js');
const sample=n=>({sys:'o',s:{n}});
const signals=(k,type)=>Spectra.project(sample({[k]:1}),type).peaks;
const count=(k,type)=>signals(k,type).reduce((q,g)=>q+g.n,0);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7);
const acid={acetic:2,propionic:3,butyric:4},alc={ethanol:2,propanol:3,isopropanol:3,butanol:4,isoamyl:5};
for(const [a,na] of Object.entries(acid)){
 assert.equal(count(a,'h'),2*na);
 assert.equal(count(a+'_na','h'),2*na-1);
 assert.equal(count(a,'c'),na);
 for(const [b,nb] of Object.entries(alc)){
  const k=a+'_'+b;
  assert.equal(count(b,'h'),2*nb+2);
  assert.equal(count(b,'c'),nb);
  assert.equal(count(k,'h'),2*(na+nb));
  assert.equal(count(k,'c'),na+nb);
  assert.ok(signals(k,'ir').some(g=>g.x===1740));
  assert.ok(!signals(k,'ir').some(g=>g.group.includes('O–H')));
 }
}
for(const [k,n] of [['triolein',104],['trilinolein',98],['trilinolenin',92]]){
 assert.equal(count(k,'h'),n);
 assert.equal(count(k+'_soap','h'),(n-5)/3);
 assert.equal(count(k+'_fa','h'),(n-5)/3+1);
 assert.equal(count(k,'c'),0);
 assert.ok(signals(k+'_soap','ir').some(g=>g.x===1560));
}
assert.equal(count('gly','h'),8);
const ester=signals('acetic_ethanol','h');
assert.deepEqual(ester.map(p=>[p.x,p.m,p.n]),[[4.12,'q',2],[2.05,'s',3],[1.26,'t',3]]);
const l=Spectra.lines(ester[0],'h');assert.equal(l.length,4);
near(l[1][1]/l[0][1],3);near(400*(l[1][0]-l[0][0]),7.1);
const mix=sample({acetic_ethanol:2,ethanol:4,water:30}),copy=structuredClone(mix);
const model=Spectra.project(mix);
assert.equal(model.parts.length,2);assert.equal(model.omitted.length,1);
near(model.peaks.filter(p=>p.k==='ethanol').reduce((s,p)=>s+p.fraction,0),.6);
assert.deepEqual(Spectra.project(mix,'h','acetic').peaks,[]);
assert.deepEqual(mix,copy);
assert.equal(Spectra.project(Desk.active(Desk.fresh())).peaks.length,0);
assert.equal(Spectra.project(Desk.active(Desk.fresh(true))).peaks.length,0);
for(const e of Org.examples){
 const s=Org.create();
 for(const step of e.steps)assert.equal(Org.act(s,step).error,false);
 for(const [t,lo,hi] of [['h',0,13],['c',0,210],['ir',600,4000]]){
  const {peaks}=Spectra.project({sys:'o',s},t);
  assert.ok(peaks.length>0);
  const trace=Spectra.trace(peaks,t,lo,hi);
  assert.ok(trace.every(v=>Number.isFinite(v)&&v>=0&&v<=1));near(Math.max(...trace),1);
  near(peaks.reduce((s,p)=>s+p.fraction,0),1);
 }
}
console.log('Spectra passed all 15 esters, 3 acids, 3 salts, 5 alcohols, glycerol, 9 lipid species, 5 mixtures, splitting and integration tests.');
