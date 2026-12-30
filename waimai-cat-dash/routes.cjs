'use strict';
// node routes.cjs — no external modules, no DOM or audio needed.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=fs.existsSync(path.join(__dirname,'dist/run.js'))?path.join(__dirname,'dist'):__dirname;
const Delivery=require(path.join(root,'run.js'));
const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const low=o=>o.type==='barrier'||o.type==='cones';
class Audit extends Delivery {
  spawn(z,lane,type){
    const o=super.spawn(z,lane,type);
    ((this.rows??=[])[this.row-1]??=[]).push(o);
    return o
  }
}
function create(seed){
  const counts=Object.create(null);
  const g=new Audit(k=>counts[k]=(counts[k]||0)+1,random(seed));
  return {g,counts}
}
// Decisions are spaced by 150–205 ms plus frame rounding. The rider reads
// only nearby visible coins, stations and jumpable objects, not the route seed.
function drive(seed,fps){
  const {g,counts}=create(seed),rng=random(seed+100);
  let next=0,peak=0;
  while(g.distance<4000&&!g.over){
    if(g.clock>=next){
      let aim;
      for(const o of g.items){
        const d=o.z-g.distance;
        if((o.type==='coin'||o.type==='station')&&d>-.4&&d<g.speed*.29&&(!aim||o.z>aim.z))aim=o
      }
      if(aim&&aim.lane!==g.lane)g.action(aim.lane>g.lane?'right':'left');
      if(g.items.some(o=>low(o)&&o.lane===g.lane&&o.z>g.distance&&o.z-g.distance<g.speed*.57))g.action('jump');
      next=g.clock+.15+.055*rng()
    }
    g.step(1/fps);
    peak=Math.max(g.speed,peak);
    assert(g.clock<350&&g.items.length<70&&Math.abs(g.x)<=1&&Number.isFinite(g.remaining));
  }
  assert(g.hp===3&&!counts.bump&&!counts.miss&&!g.over,'trail lost: '+seed+'/'+fps);
  assert(peak>34&&g.orders>=25&&counts.jump>=1);
  assert.equal(g.orders,counts.drop);
  assert.equal(counts.food,g.orders+Number(g.carry));
  assert.equal(counts.turbo,Math.floor(g.orders/3));
  assert.equal(g.coins,counts.coin+10*g.orders);
  const tips=660*Math.floor(g.orders/3)+[0,200,420][g.orders%3];
  assert.equal(g.score,Math.floor(g.distance)+50*counts.food+5*counts.coin+30*(counts.smash||0)+tips);
  let previous=0,passed=0,reached=0;
  for(const [i,row] of g.rows.entries()){
    const coins=row.filter(o=>o.type==='coin'),last=coins.at(-1).lane;
    const blocks=row.filter(o=>o.type!=='coin'&&o.type!=='station');
    assert(Math.abs(last-previous)<=1&&[-1,0,1].some(x=>!blocks.some(o=>o.lane===x)));
    assert(blocks.every(o=>o.lane!==last||(i===2&&low(o))),'blocked coin line at row '+i);
    assert(row.every(o=>o.type!=='station'||o.lane===last));
    previous=last;
    for(const o of coins)if(o.z<g.distance-1.1){passed++;if(o.done)reached++}
  }
  assert(reached/passed>.97);
  return [reached,passed,g.orders,counts.turbo]
}
const hz=[18,24,30,60,90,120,144],trials=16;
const totals=[0,0,0,0];
for(const fps of hz)for(let seed=0;seed<trials;seed++){
  drive(seed,fps).forEach((n,i)=>totals[i]+=n);
  const {g,counts}=create(seed);
  while(!g.over&&g.clock<180)g.step(1/fps);
  assert(g.over&&g.hp===0&&counts.bump===3&&counts.end===1);
  const before=JSON.stringify(g);
  for(const action of ['right','left','jump','down']){g.action(action);g.step(1/fps)}
  assert.equal(before,JSON.stringify(g));assert.equal(counts.end,1);
  const {g:restart}=create(seed);
  assert(restart.hp===3&&!restart.over&&!restart.carry&&restart.score===0&&restart.coins===0&&restart.lane===0)
}
// Fixed nearby objects isolate jump height, car collisions, missed stations,
// damage cooldown and the exact transition into and out of the turbo state.
function fixture(){
  const v=create(0),g=v.g;
  g.items=[];g.target=g.spawn(110,0,'station');
  v.tick=n=>{while(n--)g.step(1/60)};
  return v
}
for(const type of ['barrier','cones','car','van']){
  const {g,tick}=fixture();
  const o=g.spawn(5,0,type);g.action('jump');tick(12);
  assert(g.air>.37);g.action('jump');tick(33);assert.equal(g.hp,low(o)?3:2);
  tick(6);assert.equal(g.air,0)
}
{
  const {g,tick,counts}=fixture();
  g.action('jump');tick(6);g.action('down');tick(20);assert.equal(g.air,0);
  g.spawn(g.distance+2,0,'car');g.spawn(g.distance+5,0,'van');
  tick(50);assert.equal(counts.bump,1)
}
{
  const {g,tick,counts}=fixture();
  g.carry=true;g.streak=2;g.target=g.spawn(3,1,'station');
  tick(30);assert(g.carry&&g.streak===0&&counts.miss===1&&!g.orders);
  g.target=g.spawn(10,0,'station');tick(12);assert(!g.carry&&g.orders===1&&g.streak===1&&!g.turbo)
}
{
  const {g,tick,counts}=fixture();
  g.carry=true;g.streak=2;g.target=g.spawn(3,0,'station');
  tick(5);assert(g.turbo===5&&counts.turbo===1&&g.streak===0);
  g.spawn(6,0,'van');g.spawn(8,-1,'coin');g.action('jump');
  tick(70);assert(g.air===0&&g.hp===3&&counts.smash===1&&counts.coin===1);
  tick(231);assert.equal(g.turbo,0)
}
console.log('OK',hz.length*trials,'routes × 4 km, same number of idle/restart trials.',hz.join('/'),'fps');
console.log('Trail coins',totals[0]+'/'+totals[1],'orders',totals[2],'turbo activations',totals[3]);
