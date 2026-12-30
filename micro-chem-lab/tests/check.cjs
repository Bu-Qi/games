const assert=require('node:assert/strict');
require('../chemistry.js');
const {labs,create,act,view}=global.Chem;
const heat={type:'heat',temp:60};
const seq=[[0,'wait',1],[0,'wait',1],[0,1,2,'stir'],[0,'stir','wait'],[0,1,heat,2,'wait'],[0,'stir',heat,1,'wait']];
function add(i,amount){return {type:'add',i,amount}}
for(let i=0;i<6;i++){
  const s=create(i);
  console.log(labs[i].title,view(s).hint);
  for(const cmd of seq[i]){
    const a=typeof cmd==='number'?add(cmd,labs[i].reagents[cmd].dose):typeof cmd==='string'?{type:cmd}:cmd;
    const r=act(s,a);
    const v=view(s);
    console.log(' ',JSON.stringify(cmd),v.step,r.message,v.hint,v.ph,v.stat.value);
    assert(!r.error);
  }
  assert.equal(view(s).step,3);
}
const s=create(0);act(s,add(0,12));act(s,{type:'wait'});act(s,add(1,2));assert.equal(view(s).precip,1);act(s,add(1,9));assert.equal(view(s).stat.value,'0.5 mmol');act(s,add(1,1));assert.equal(view(s).step,3);
const z=create(1);act(z,add(0,10));const old=JSON.stringify(z);assert(act(z,add(0,5)).error);assert.equal(old,JSON.stringify(z));assert.equal(act(z,add(1,5)).effect,'bubbles');assert.equal(view(z).stat.value,'2.5 mmol');
const t=create(2);act(t,add(0,1));act(t,add(1,20));assert.equal(view(t).ph,7);assert.equal(view(t).color,'#e4f8ff');act(t,add(2,.20));assert(view(t).ph>9.3);act(t,{type:'stir'});assert(view(t).step<3);
const fa=create(4);act(fa,add(0,35));act(fa,add(1,1));assert(act(fa,add(2,20)).error);
const fb=structuredClone(fa);act(fa,{type:'heat',temp:40});act(fb,{type:'heat',temp:70});assert(fb.x>fa.x);
const g=create(5);act(g,add(0,8));act(g,{type:'stir'});for(let i=0;i<10;i++)act(g,heat);assert(g.x<.52);
for(let j=0;j<600;j++){
  const index=j%7,q=create(index);
  for(let k=0;k<35;k++){
    const i=Math.floor(Math.random()*3),r=labs[index].reagents[i],v=r.min+Math.floor(Math.random()*(1+(r.max-r.min)/r.step))*r.step;
    const a=[add(i,v),add(i,r.dose),{type:'wait'},heat,{type:'stir'}][Math.floor(Math.random()*5)];
    const old=JSON.stringify(q),p=view(q).step;
    const result=act(q,a),b=view(q);
    if(result.error)assert.equal(JSON.stringify(q),old);
    assert(b.step>=p&&b.step<=3&&b.vol<=100);
    for(const key of ['precip','layer','settle','rust'])assert(b[key]>=0&&b[key]<=1);
    for(const key of ['color','precipColor','layerColor'])assert.match(b[key],/^#[a-f0-9]{6}$/i);
    assert(b.hint.length<=34,b.hint);
  }
}
console.log('ok');
for(let k=60;k<=140;k++){
 const s=create(6);s.eq=k/5;
 act(s,add(0,2));
 let ml=s.eq;while(ml>=1){let step=Math.min(20,Math.floor(ml));act(s,add(1,step));ml-=step}
 while(ml>0.01){let step=Math.min(.5,ml);act(s,add(2,step));ml-=step}
 assert.equal(view(s).ph,7);
 act(s,add(2,.05));act(s,{type:'stir'});
 assert.equal(s.step,3);
 const q=Chem.challengeQuiz(s);
 assert(Math.abs(parseFloat(q.options[q.correct])-s.eq/4)<.001);
}
console.log('81 blind concentrations pass');
