// Three buses: score, combat and menus. The combat kit is built locally.
// Pitch, transient weight and steel resonance depend on the actual strike.
(() => {
 'use strict';
 const rate=32000,tau=2*Math.PI;
 let ctx,master,combat,score,duck,track,voice,fetching,retryAt=0;
 let enabled=true,music=true,phase='loading',round,critical=false,offset=0,level=0;
 let cinematic=0,footfalls=[-1,-1],airborne=[false,false];
 const buffers=new Map(),active=new Set();
 let seed=0x7cace8;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 function gain(dest,v){
  const g=ctx.createGain();g.gain.value=v;g.connect(dest);return g;
 }
 function glide(p,v,t=.025){
  p.cancelScheduledValues(ctx.currentTime);p.setTargetAtTime(v,ctx.currentTime,t);
 }
 function dip(floor,hold,tail=.13){
  const t=ctx.currentTime,p=duck.gain;
  p.cancelScheduledValues(t);p.setTargetAtTime(Math.min(p.value,floor),t,.009);
  p.setTargetAtTime(1,t+hold,tail);
 }
 function setup(){
  const limiter=ctx.createDynamicsCompressor();
  limiter.threshold.value=-7;limiter.knee.value=5;limiter.ratio.value=12;
  limiter.attack.value=.002;limiter.release.value=.16;
  // Preserve headroom for same-frame trades and the final blow plus KO.
  const ceiling=gain(ctx.destination,.53);
  if(ctx.createWaveShaper){
   const soft=ctx.createWaveShaper();
   soft.curve=Float32Array.from({length:2049},(_,i)=>.91*Math.tanh((i/1024-1)*1.23));
   ceiling.disconnect();ceiling.connect(soft);soft.connect(ctx.destination)
  }
  limiter.connect(ceiling);
  // Warm the kit between frames. A needed strike can always render on demand.
  const todo=['gong','hit','shaft','blade','plates','crush','parry','step',...Object.keys(kit)];
  function prepare(){
   while(todo.length&&buffers.has(todo[0]))todo.shift();
   if(!todo.length)return;
   if(enabled&&!document.hidden)render(todo.shift());else return;
   schedule()
  }
  function schedule(){
   if(window.requestIdleCallback)window.requestIdleCallback(prepare,{timeout:380});
   else window.setTimeout(prepare,40)
  }
  if(window.setTimeout)schedule();
  master=gain(limiter,.92);combat=gain(master,1);duck=gain(master,1);score=gain(duck,0);
  // Two short, damped courtyard reflections. No feedback or reverb on the music.
  const wall=ctx.createBiquadFilter();wall.type='lowpass';wall.frequency.value=2850;
  combat.connect(wall);
  for(const [t,v] of [[.069,.14],[.136,.072]]){
   const d=ctx.createDelay(.2);d.delayTime.value=t;wall.connect(d);d.connect(gain(master,v))
  }
 }
 function load(){
  if(!ctx||track||fetching||!enabled||!music||Date.now()<retryAt)return;
  fetching=true;
  fetch('war.mp3').then(r=>{
   if(!r.ok)throw Error('score');return r.arrayBuffer()
  }).then(b=>new Promise((ok,err)=>ctx.decodeAudioData(b,ok,err)))
   .then(b=>{track=b;mix()})
   .catch(()=>{retryAt=Date.now()+8000})
   .finally(()=>{fetching=false})
 }
 function remember(t){
  if(!voice)return;
  const elapsed=Math.max(0,t-voice.at);
  // Integrate the rate ramp so a resume doesn't jump on a tempo change.
  const eased=voice.tau*(1-Math.exp(-elapsed/voice.tau));
  offset=(offset+elapsed*voice.target+(voice.rate-voice.target)*eased)%track.duration;
  voice.at=t;voice.rate=voice.target+(voice.rate-voice.target)*(1-eased/voice.tau)
 }
 function mix(){
  if(!ctx)return;
  const audible=enabled&&!document.hidden,play=phase==='play'&&audible&&music;
  const t=ctx.currentTime;
  const volume=play?(critical?.99:.88):0;
  if(level!==volume){level=volume;glide(score.gain,volume,play?.09:.035)}
  if(!play){
   if(voice){
    remember(t);
    const old=voice;voice=null;
    // This per-source fade prevents an old loop bleeding into an immediate restart.
    glide(old.amp.gain,0,.018);old.src.stop(t+.11)
   }
   if(!['play','paused'].includes(phase))offset=0;
   return
  }
  if(!track){load();return}
  const target=critical?1.055:1;
  if(!voice){
   const src=ctx.createBufferSource(),amp=gain(score,1);
   src.buffer=track;src.loop=true;src.loopStart=0;src.loopEnd=track.duration;
   src.playbackRate.value=target;src.connect(amp);src.start(t,offset);
   voice={src,amp,target,rate:target,at:t,tau:.55}
  }else if(voice.target!==target){
   remember(t);voice.target=target;
   glide(voice.src.playbackRate,target,voice.tau)
  }
 }
 function silence(){
  for(const s of active){try{s.stop()}catch{}}
  active.clear();if(ctx){duck.gain.cancelScheduledValues(ctx.currentTime);duck.gain.value=1}
 }
 function unlock(){
  if(!enabled)return;
  if(!ctx){
   const Context=window.AudioContext||window.webkitAudioContext;
   if(!Context)return;
   try{ctx=new Context({latencyHint:'interactive'});setup()}catch{ctx=null;return}
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  load();mix()
 }
 // Short offline-rendered one-shots. The high-pass noise component drives
 // the attack; sweeping, slightly inharmonic partials carry weight on phones.
 function render(name){
  const [seconds,recipe]=kit[name];
  const b=ctx.createBuffer(1,Math.ceil(rate*seconds),rate),out=b.getChannelData(0);
  function layer(at,len,vol,f1,f2,attack,noise,rasp=0){
   const begin=Math.floor(at*rate),n=Math.floor(len*rate),count=Math.min(n,out.length-begin);
   const ratio=Math.pow(f2/f1,1/n),rise=1/(attack*rate);
   let phase=0,lo=0,hi=0;
   for(let i=0,hz=f1;i<count;i++,hz*=ratio){
    const q=i/n,amp=vol*Math.min(1,i*rise)*(1-q)*(1-q),w=tau*hz/rate;
    let val;
    if(noise){
     const x=rand()*2-1;
     lo+=(x-lo)*Math.min(.9,w*.35);hi+=(x-hi)*Math.min(1,w*1.45);
     val=(hi-lo)/Math.sqrt(.02+w)
    }else{
     phase+=w;
     val=rasp?Math.sin(phase+rasp*Math.sin(phase*.463)):Math.sin(phase)
    }
    out[begin+i]+=amp*val
   }
  }
  const buzz=(at,d,v,a,b=a,attack=.0008,rasp=0)=>layer(at,d,v,a,b,attack,false,rasp);
  const hiss=(at,d,v,a,b=a,attack=.001)=>layer(at,d,v,a,b,attack,true);
  function steel(at,f,d,v){
   [1,1.462,2.358,3.883,5.52].forEach((k,i)=>{
    const p=k*f;if(p<12800)buzz(at+i*.0009,d/(1+i*.3),v/(1+i*.48),p*1.006,p,.0008)
   })
  }
  function thump(at,v){
   buzz(at,.083,.64*v,296,78,.0009,.45);buzz(at+.004,.203,.81*v,121,44,.004,.21);
   hiss(at,.057,.93*v,5900,980);hiss(at+.003,.16,.77*v,930,155,.003)
  }
  function chips(at,d,v,n){
   for(let j=0;j<n;j++){
    let r=rand(),a=at+d*r*r,f=640+rand()*3910;
    hiss(a,.009+rand()*.026,v*(1-r*.66),f,f*.56,.00025)
   }
  }
  recipe({buzz,hiss,steel,thump,chips});
  for(let i=0;i<out.length;i++)out[i]=.88*Math.tanh(1.32*out[i]);
  buffers.set(name,b);return b
 }
 const kit={
  click:[.14,({steel,hiss})=>{hiss(0,.026,.77,4800,730);steel(.004,1510,.13,.16)}],
  step:[.18,({hiss,buzz,chips})=>{
   buzz(.008,.121,.5,160,82);hiss(0,.114,.72,2400,850);chips(.008,.081,.5,16)
  }],
  plates:[.34,({steel,hiss,chips})=>{
   for(const a of [0,.017,.033,.069,.123]){
    steel(a,780+rand()*1630,.129,.09);hiss(a,.041,.59,5400,1800)
   }
   chips(.07,.22,.46,14)
  }],
  blade:[.29,({hiss,steel})=>{
   hiss(0,.24,.91,7200,760,.026);hiss(.015,.244,.6,1630,132,.035);
   steel(.028,2570,.235,.052)
  }],
  shaft:[.33,({hiss,buzz})=>{
   hiss(0,.27,.74,1510,86,.044);hiss(.024,.21,.74,4250,490,.027);
   buzz(.011,.245,.24,388,70,.031,.88)
  }],
  rush:[.39,({hiss,buzz,chips})=>{
   hiss(0,.34,.93,2350,99,.037);hiss(.01,.19,.47,6700,1240,.028);
   buzz(.006,.32,.38,180,39,.035,1.3);chips(.035,.25,.45,13)
  }],
  hit:[.28,({thump,steel,chips})=>{
   thump(0,1);steel(.009,1201,.26,.127);chips(.008,.11,.51,9)
  }],
  crush:[.73,({thump,steel,hiss,buzz,chips})=>{
   thump(0,1.52);thump(.041,.6);buzz(.01,.55,.68,117,36,.012,.58);
   hiss(.033,.44,.77,591,62,.017);steel(.012,593,.54,.18);chips(.09,.47,.58,25)
  }],
  crack:[.44,({steel,hiss,buzz})=>{
   hiss(0,.1,1.51,6800,1060);steel(.002,1790,.38,.29);
   buzz(.002,.146,.65,521,141,.001,1.68);hiss(.008,.32,.42,4500,830)
  }],
  parry:[.89,({steel,hiss,buzz,chips})=>{
   hiss(0,.051,1.34,6200,1550);steel(.001,1231,.87,.41);steel(.019,1301,.54,.18);
   buzz(0,.18,.69,263,124,.001,1.61);chips(.012,.215,.51,14)
  }],
  nock:[.24,({buzz,hiss,chips})=>{
   buzz(0,.22,.2,198,481,.092,1.33);hiss(0,.192,.62,810,3360,.065);chips(.007,.113,.53,10)
  }],
  arrow:[.47,({buzz,hiss})=>{
   for(const f of [268,542,839,1126])buzz(0,.276,.186,f*1.61,f,.002,.77);
   hiss(0,.088,.88,4800,1510);hiss(.012,.35,.71,6200,770,.038);
   buzz(.019,.393,.125,1780,711,.047,.24)
  }],
  flame:[.82,({buzz,hiss,chips})=>{
   hiss(0,.79,.96,730,141,.062);hiss(.021,.59,.59,3900,430,.036);
   buzz(.018,.47,.35,144,62,.015,3.6);chips(.084,.64,.76,56)
  }],
  coil:[.55,({buzz,hiss,steel})=>{
   for(const f of [163,249,446])buzz(0,.52,.33,f*.34,f*3,.209,2.4);
   hiss(0,.48,1.1,290,4700,.175);steel(.09,2385,.394,.094)
  }],
  gust:[.7,({hiss,buzz,steel})=>{
   hiss(0,.6,1,4800,240,.051);hiss(.075,.61,.61,1900,160,.048);
   buzz(0,.51,.39,775,71,.019,1.32);steel(.048,1870,.61,.109)
  }],
  roar:[1.24,({hiss,buzz})=>{
   for(const f of [74,136,212,288])buzz(0,1.19,.38,f*1.71,f*.41,.128,4.14);
   hiss(.02,1.18,.8,453,99,.092);hiss(.087,1.1,.7,3120,380,.104)
  }],
  thunder:[1.22,({thump,hiss,buzz,chips})=>{
   hiss(0,.102,1.7,8600,103);hiss(.012,1.16,1.22,632,63,.042);
   for(const t of [0,.055,.16,.32,.49]){
    thump(t,1/(1+t*5));buzz(t,.7,.44,108,37,.008,1.4)
   }
   chips(.06,.82,.49,41)
  }],
  gong:[1.32,({steel,hiss,buzz,thump})=>{
   thump(.023,.84);steel(.02,437,1.28,.28);steel(.026,471,1.13,.17);
   buzz(.021,.801,.44,144,61,.004,.51);hiss(0,.9,.54,980,128,.045)
  }]
 };
 function sound(name,v=1,rate=1,pan=0,delay=0){
  if(!enabled||!ctx||document.hidden||active.size>=32)return;
  const b=buffers.get(name)||render(name);
  const src=ctx.createBufferSource(),out=gain(name==='click'?master:combat,v);
  src.buffer=b;src.playbackRate.value=rate*(.956+.088*rand());
  if(ctx.createStereoPanner&&pan){
   const p=ctx.createStereoPanner();p.pan.value=clamp(pan,-.84,.84);src.connect(p);p.connect(out)
  }else src.connect(out);
  active.add(src);src.onended=()=>active.delete(src);src.start(ctx.currentTime+delay)
 }
 function position(u){return ((u?.x??720)-720)/1250}
 function play(name,u,arg){
  if(!enabled||!ctx||document.hidden)return;
  const pos=position(u),kind=u?.kind,type=u?.type,dir=u?.face||1;
  const big=['axe','hammer','guandao'].includes(type);
  const wood=big||['spear','ji','staff','bow'].includes(type);
  const s=(n,v,r=1,d=0,p=pos)=>sound(n,v,r,p,d);
  switch(name){
   case 'click':s('click',.47);break;
   case 'start':s('gong',.81);s('blade',.52,.91,.122);dip(.57,.17);break;
   case 'dash':s('rush',.64);s('plates',.38,1.2,.015);break;
   case 'swing':{
    const force=arg==='finish'||arg==='air'||arg==='launch';
    const pitch=(big?.8:u?.chain===2?1.13:1)*(force?.83:1);
    s(wood?'shaft':'blade',force?.63:.48,pitch);
    if(force||wood)s('blade',force?.42:.23,pitch*1.12,.018,pos+dir*.17);
    if(kind==='spin'&&u?.mode==='special')s('shaft',.49,1.21,.104,pos-dir*.24);
    break
   }
   case 'skill':
    if(type==='bow')s('nock',.83);
    else if(kind==='counter')s('plates',.76,.7);
    else if(kind==='pull'){s('plates',.87);s('blade',.5,1.26)}
    else if(kind==='fire'||kind==='orb'||kind==='drain')s('coil',.73,1.29);
    else if(kind==='rush'||kind==='flurry')s('rush',.79,1.31);
    else {s('plates',.56,.81);s('shaft',.69,kind==='crush'?.68:1.14)}
    break;
   case 'cast':
    if(type==='bow'){
     s('arrow',.9);
     if(kind==='spread'){s('arrow',.43,1.18,.039,pos+.31);s('arrow',.36,.89,.076,pos-.31)}
    }else s(kind==='fire'?'flame':'gust',.95);
    break;
   case 'ready':s('parry',.35,1.45);break;
   case 'warn':s('coil',.94,.81);s('gong',.49,.83);dip(.43,.33);break;
   case 'guard':
    s('parry',arg?.95:.76,arg?1.29:.96);s('plates',.5,.9,.045);
    if(arg){s('gust',.36,1.64);dip(.48,.09)}
    break;
   case 'hit':case 'heavy':{
    if(arg?.dmg<=10){s('flame',.24,1.74);break}
    if(arg?.kind==='ult'){s('crack',.63,.62);break}
    const hard=name==='heavy'||arg?.kind==='orb'||arg?.dmg>=64;
    const foe=round?.units?.[1-u?.i];
    const weight=clamp((foe?.combo||1)-1,0,4);
    if(hard){
     s('crush',1.06,1-weight*.03);
     if(foe?.kind==='fire')s('flame',.53,.91);
     else s('crack',.39,.77,.021);
     dip(.48,.12)
    }else{
     s('hit',.96,1.1-weight*.048);
     s('plates',.36+weight*.06,1.15,.029);
     if(weight>0)s('crack',.26,1.28,.011);
     dip(.71,.052,.079)
    }
    break
   }
   case 'dragon':case 'thunder':
    cinematic=1;dip(.47,1.62,.21);s('crack',.68,.77);s('coil',.78,.54);break;
   case 'ko':
    s('gong',.84,.7);s('crush',.69,.78,.067);s('plates',.51,.72,.23);break
  }
 }
 function update(next,game){
  const changed=next!==phase||game!==round;
  if(game!==round){offset=0;footfalls=[-1,-1];airborne=[false,false];cinematic=0}
  round=game;phase=next;
  const urgent=!!game&&(game.time<=15||game.units.some(u=>u.hp<=275));
  if(changed||critical!==urgent){
   critical=urgent;
   if(phase!=='play'&&phase!=='finish')silence();
   mix()
  }
  if(!ctx||!enabled||phase!=='play'||document.hidden||!game)return;
  // Follow simulation time for the ultimate cut-in, including network pauses.
  if(game.cine){
   const {t,a}=game.cine,pan=position(a);
   if(!cinematic)cinematic=1;
   if(t>=.43&&cinematic===1){
    cinematic=2;
    sound(a.id===0?'roar':a.kind==='fire'?'flame':a.type==='bow'?'arrow':'thunder',.84,.85,pan);
    sound('rush',.6,.75,-pan)
   }
   if(t>=1.13&&cinematic===2){
    cinematic=3;
    const archery=a.type==='bow';
    for(let i=0;i<3;i++)sound(archery?'arrow':'blade',.6+i*.09,1.23-i*.2,pan+a.face*i*.23,i*.095);
    sound(archery?'gust':'crush',.63,.76,-pan,.18)
   }
   return
  }
  cinematic=0;
  for(const u of game.units){
   const step=Math.floor((u.walk*1.67+Math.PI/2)/Math.PI);
   if(u.mode==='walk'&&footfalls[u.i]!==step)sound('step',.28,1,position(u));
   footfalls[u.i]=u.mode==='walk'?step:-1;
   if(u.mode==='fall'&&u.h<=1&&airborne[u.i])sound('step',.75,.71,position(u));
   airborne[u.i]=u.h>1
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)silence();
  else if(ctx&&enabled&&phase==='play')unlock();
  mix()
 });
 window.FX={
  unlock,play,update,
  set(on){
   enabled=!!on;
   if(!enabled)silence();
   if(ctx)glide(master.gain,enabled?.92:0,.012);
   if(enabled)unlock();else mix()
  },
  music(on){music=!!on;mix()}
 }
})();
