'use strict';
const assert=require('node:assert/strict');
for(const name of ['inorganic','organic','desk','workup','pathways','samples'])require('../free/'+name+'.js');
require('./synthesis.js');
const S=Synthesis,rep=(k,n)=>Array(n).fill(k),solid=['filter','wash','dry'],rinse=['brine','settle','separate'],soap=['brine','settle',...solid];
let count=0;
function verify(s){
 const old=JSON.stringify(s),q=S.read(s);
 assert.equal(JSON.stringify(s),old);
 assert.deepEqual(S.read(JSON.parse(old)),q);
 assert.ok(q.progress>=0&&q.progress<=1);
 assert.ok(q.stats.length<=3&&q.hints.length===3&&q.goal.length<=44);
 assert.ok(q.actions.length<=10&&q.actions.some(x=>x.id==='submit'));
 assert.equal(q.actions.length,new Set(q.actions.map(x=>x.id)).size);
 for(const x of q.actions){
   assert(x.label.length<=6&&x.sub.length<=10,x.label+' '+x.sub);
   if(x.reagent)assert(Desk.get(x.reagent));
 }
 assert.equal(s.d.cur,'A');return q;
}
function press(s,id){
 const q=verify(s),action=q.actions.find(x=>x.id===id);
 assert.ok(action&&!action.disabled,id+' inactive in '+q.actions.map(x=>x.id));
 const r=S.act(s,id);assert.ok(r.msg);
 if(id!=='submit')assert.ok(r.effect,r.msg);
 count++;return r
}
function play(i,k,path,stars){
 const s=S.create(i,k);
 const old=JSON.stringify(s);
 assert.equal(S.act(s,'submit').end,undefined);
 assert.equal(S.act(s,'o_acetic_isoamyl_50').end,undefined);
 assert.equal(JSON.stringify(s),old);
 for(const id of path)press(s,id);
 const q=verify(s),r=press(s,'submit');
 assert.equal(r.end,stars?'win':'loss');assert.equal(r.stars,stars);
 assert.equal(q.progress===1,!!stars);assert.ok(r.detail);
 assert.equal(S.act(s,'submit').end,undefined);
 return s;
}
assert.equal(S.levels.length,4);
for(let k=0;k<3;k++){
 for(const variant of [false,true]){
   play(0,k,[...rep('cuso4_10',2),...variant?[...rep('naoh_5',4),'heat60']:rep('naoh_10',2),'heat80','cool',...solid],3);
   play(1,k,['o_acetic_4',...rep('o_isoamyl_4',2),'o_cat_1',...rep('heat80',variant?2:1),'cool',...rinse,...rinse,'dry'],3);
   play(2,k,[...rep('o_triolein_1',k===0?1:2),...rep('o_trilinolein_1',k===2?2:3),...rep('o_base_4',2),variant?'stir':'heat80','heat80','cool',...soap],3);
   play(3,k,[...rep('o_ethanol_2',k===0?2:3),...rep('o_isoamyl_2',k===2?2:3),...rep('o_cat_1',variant?2:1),'heat80','cool',...rinse,...rinse,'dry'],3);
 }
}
play(0,0,['cuso4_10','naoh_10','naoh_5','heat80','cool','filter','dry'],1);
play(0,0,['cuso4_10','naoh_10','naoh_5','heat80','cool',...solid],2);
play(0,0,['naoh_5','heat80','cool',...solid],0);
play(1,0,['o_ethanol_4','o_cat_1','heat80','cool',...rinse,'dry'],0);
play(2,0,['o_triolein_1','o_base_4','heat80','cool',...soap],0);
play(3,0,['o_ethanol_2','o_ethanol_2','o_cat_1','heat80','cool',...rinse,'dry'],0);
console.log('Synthesis passed 24 three-star runs, partial and failed submissions, '+count+' validated actions.');
