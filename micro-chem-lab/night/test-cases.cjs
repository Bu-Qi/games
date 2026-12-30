'use strict';
const assert=require('node:assert/strict');
for(const f of ['../free/inorganic','../free/organic','../free/desk','./cases','./sprint'])require(f);
for(let i=0;i<4;i++){
 const seen=new Set();
 for(let seed=0;seed<50000;seed+=317){
   const m=Titration.create(i,seed);
   let msg;
   for(let k=0;k<100;k++){
     const g=Titration.read(m).gauge;
     msg=Titration.act(m,g.ok?'lock':g.over?'fix':'hold');
     if(msg.end)break
   }
   assert.equal(msg.stars,3,JSON.stringify([i,m.x,msg]));
   const q=Mystery.create(i,seed);seen.add(q.answer.join());
   for(const b of ['A','B','C']){
    Mystery.act(q,b);if(i===2||i===3)Mystery.act(q,b)
   }
   if(i===0){const j=q.seen.findIndex(h=>h[0].text==='蓝絮');assert(Mystery.act(q,'pick'+'ABC'[j]).end==='win')}
   else{Mystery.act(q,'write');Mystery.act(q,'lab-'+q.answer[0]);assert(Mystery.act(q,'lab-'+q.answer[1]).end==='win')}
 }
 assert.equal(seen.size,6);
}
const q=Sprint.create(0,70),seen=new Set();
for(let k=0;k<15;k++){
 seen.add(q.card);const a=Sprint.deck[q.card][3];assert(q.choices.includes(a));assert(!Sprint.act(q,a).bad);Sprint.next(q)
}
assert.equal(seen.size,15);
assert.equal(q.best,15);
console.log('Passed 632 titrations, 632 blind trials including every order, and all 15 sprint tasks.');
