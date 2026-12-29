'use strict';
// node test-skills.cjs [directory containing duel.js and roster.js]
// Headless PvP at 60 Hz. Drive only public inputs after placing the fighters.
// The table shows K alone. Launch → basic pursuit is a separate positive case.
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const Duel = require(path.join(root,'duel.js'));
const roster = require(path.join(root,'roster.js'));
const neutral = {x:0,y:0}, guard = {...neutral,guard:true}, attack = {...neutral,atk:true};
const ranged = new Set(['orb','spread','bolt','fire']);
const situations = {
  launch:'近身挑空', rush:'远距突进', crush:'重击破防', flurry:'近身连击',
  pull:'长距钩回', spin:'绕后横扫', counter:'架招反击', drain:'负伤夺血',
  orb:'侧移追踪', spread:'侧移散射', bolt:'远距直击', fire:'远距灼烧'
};
let bouts = 0, frames = 0, comparisons = 0;
function play(hero,side,test='main'){
  const kind = hero.kind, shot = ranged.has(kind), main = test==='main';
  const label = [hero.name,hero.skill,kind,'P'+(side+1),test].join(' ');
  const check = (ok,msg)=>assert.ok(ok,label+' • '+msg);
  const trace = [];
  function record(type,u,data){
    trace.push({type,who:u.i,time:game.clock,kind:data?.kind,amount:data?.dmg,
      dir:data?.dir,x:u.x,y:u.y});
  }
  const game = new Duel(side?0:hero.id,1,record,side?hero.id:0,true);
  const actor = game.units[side], foe = game.units[1-side], forward = actor.face;
  const crossesBehind = main&&kind==='spin';
  const stepping = test==='evade'||main&&['orb','spread'].includes(kind);
  const guarding = test==='block'||test!=='open'&&kind==='crush';
  const gap = test==='near'?295:test==='far'?490:
    test==='miss'&&kind!=='counter'?1000:shot?660:crossesBehind?32:
    kind==='pull'||kind==='rush'?425:180;
  actor.x = 720-forward*gap/2; foe.x = 720+forward*gap/2;
  // Cross to the back during wind-up, in another lane to avoid body collision.
  if(crossesBehind){actor.y=-70;foe.y=70}
  actor.hp=test==='low'?350:700;
  const start = {x:actor.x,hp:actor.hp,qi:actor.qi,otherHp:foe.hp};
  let fell=false, blocked=false, burned=false, launched=false, pursued=false;
  let peak=0, travel=0, healing=0, maxShots=0, homing=0;
  const lanes = new Set();
  game.act('skill',side);
  if(test!=='miss'&&kind==='counter')game.act('atk',1-side);
  const dt=1/60, maxFrames=kind==='fire'?300:180;
  for(let f=0;f<maxFrames;f++){
    let victim=neutral;
    if(guarding)victim=guard;
    else if(crossesBehind&&foe.hp===start.otherHp)victim={x:-forward,y:0};
    // Move only AFTER release. A straight shot no longer intersects this lane.
    else if(stepping&&maxShots&&foe.y<70)victim={x:0,y:1};
    const me=test==='follow'&&launched&&!pursued?attack:neutral;
    game.tick(dt,side?victim:me,side?me:victim);
    frames++;
    if(f===0){
      check(actor.mode==='special'&&actor.skillCD>0,'K did not start');
      game.act('skill',side);
      check(!actor.buffer,'a second K bypassed cooldown');
    }
    check([actor.hp,foe.hp,actor.x,foe.x,actor.y,foe.y,foe.h,foe.vx,actor.skillCD]
      .every(Number.isFinite),'non-finite combat state');
    const shots=game.bullets.filter(b=>b.owner===actor);
    maxShots=Math.max(maxShots,shots.length);
    for(const projectile of shots){
      lanes.add(Math.sign(projectile.vy));
      homing=Math.max(homing,Math.abs(projectile.y-actor.y));
    }
    if(foe.mode==='block')blocked=true;
    if(foe.mode==='fall')fell=true;
    if(foe.burn>0)burned=true;
    if(actor.mode==='pursue')pursued=true;
    if(foe.h>40)launched=true;
    peak=Math.max(peak,foe.h);
    travel=Math.max(travel,forward*(actor.x-start.x));
    healing=Math.max(healing,actor.hp-start.hp);
  }
  bouts++;
  const seen=(type,u)=>trace.filter(e=>e.type===type&&e.who===u.i);
  const hits=seen('hit',foe), first=hits[0], loss=start.otherHp-foe.hp;
  const shift=first?(foe.x-first.x)*forward:0;
  check(seen('skill',actor).length===1,'expected one skill event');
  if(test==='miss'||test==='evade'){
    if(kind==='counter')check(!seen('guard',actor).length,'parried an idle target');
    if(test==='evade')check(maxShots&&foe.y>=70,'straight shot was never dodged');
    check(!loss&&!hits.length&&!healing&&!burned,'whiff caused damage, burn or healing');
    return;
  }
  if(test==='block'){
    check(blocked&&seen('guard',foe).length,'guard did not intercept the skill');
    check(!healing&&!burned,'blocked skill applied heal or burn');
    return;
  }
  check(loss>0&&hits.length&&hits.every(h=>h.amount>0),'missing damage or hit effect');
  check(seen(shot?'cast':'slash',actor).length,'missing cast or weapon effect');
  if(test==='follow'){
    check(launched&&pursued&&hits.some(h=>h.kind==='air'),'launch → basic pursuit missed');
    return;
  }
  if(shot){
    check(maxShots>0,'no projectile in flight');
    if(stepping)check(first.y>50,'hit did not occur outside the initial lane');
  }
  check(kind==='pull'||crossesBehind?shift<0:shift>0,'wrong displacement direction');
  const metrics={loss,healing,qi:actor.qi-start.qi};
  if(!main)return metrics;
  if(hero.form?.mend)check(healing>0,'successful riposte did not heal');
  if(hero.form?.opener)check(hits[0].amount>hits[1]?.amount,'opening cut lacked its bonus');
  let effect='';
  switch(kind){
    case 'launch':
      check(launched,'no launch');effect='浮空 '+Math.round(peak)+'，可追击';break;
    case 'rush':
      check(travel>0&&fell,'rush did not close and knock down');
      effect='突进 '+Math.round(travel);break;
    case 'crush':
      check(blocked&&fell,'did not break an active guard');effect='破防倒地';break;
    case 'flurry':
      check(hits.length>=3&&fell,'missing chained hits or finisher');effect='连段倒地';break;
    case 'spin':
      check(first.dir===-forward&&fell,'did not sweep behind');effect='身后击倒';break;
    case 'counter':
      check(seen('guard',actor).length&&!seen('hit',actor).length&&actor.hp>=start.hp,
        'counter did not parry and retaliate');effect=healing?'反击回血 '+healing:'无伤反击';break;
    case 'drain':
      check(healing>0&&actor.hp<=1000,'no healing');effect='回血 '+healing;break;
    case 'pull':
      check(Math.abs(foe.x-actor.x)<gap,'pull failed to shorten distance');effect='拉近';break;
    case 'spread':
      check(maxShots>=3&&lanes.has(-1)&&lanes.has(1),'missing fan of projectiles');
      effect=maxShots+' 箭封侧移';break;
    case 'orb':
      check(homing>0&&fell,'projectile did not track and knock down');effect='追踪倒地';break;
    case 'bolt':
      check(fell,'straight shot did not knock down');effect='直击倒地';break;
    case 'fire':
      check(burned&&hits.slice(1).some(e=>e.time>first.time)&&!foe.burn,
        'missing periodic burn or burn did not expire');effect='持续灼烧';break;
    default: assert.fail('No skill scenario for '+label);
  }
  const row={武将:hero.name,K技:hero.skill,场景:situations[kind],伤害:loss,伤害次数:hits.length,
    首击毫秒:Math.round(first.time*1000),命中位移:Math.round(shift),回气:metrics.qi,效果:effect};
  return {...metrics,row};
}
// Compare matched situations using only direction of change, never exact tuning.
function compare(hero,side,base){
  const form=hero.form||{};
  function greater(a,b,what='loss'){
    const run=caseName=>caseName==='main'?base:play(hero,side,caseName);
    const high=run(a)[what],low=run(b)[what];
    assert.ok(high>low,hero.name+' P'+(side+1)+' '+what+' '+a+' '+high+' vs '+b+' '+low);
    comparisons++;
  }
  if(form.sniper)greater('main','near');
  if(form.pointBlank)greater('near','main');
  if(form.wing)greater('main','center');
  if(form.rear)greater('main','front');
  if(form.breaker)greater('main','open');
  if(form.close)greater('main','far');
  if(form.desperate)greater('low','main');
  if(form.crisis)greater('low','main','healing');
  if(form.vigor)greater('main','low','qi');
  if(form.runUp)greater('far','near');
}
const rows=[];
assert.equal(roster.length,48);
for(const hero of roster){
  const left=play(hero,0),right=play(hero,1);
  assert.equal(left.loss,right.loss,hero.name+' mirrored K damage');
  for(const side of [0,1]){
    compare(hero,side,side?right:left);
    if(!ranged.has(hero.kind))play(hero,side,'miss');
    if(hero.kind==='launch')play(hero,side,'follow');
    if(hero.kind==='bolt')play(hero,side,'evade');
    if(['drain','fire'].includes(hero.kind))play(hero,side,'block');
  }
  rows.push(left.row);
}
console.table(rows);
console.log('位移从首击算起，以初始朝向为正。伤害含灼烧，追击另测。首击时间使用对局时钟。');
console.log('通过',rows.length,'位武将，',bouts,'场双边实测，',frames,'帧，',comparisons,'组加成对照。');
