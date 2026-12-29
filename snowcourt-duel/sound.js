// Three buses: score, combat and menus. The combat kit is built locally.
// Pitch, transient weight and steel resonance depend on the actual strike.
(() => {
 'use strict';
 const rate=32000,tau=2*Math.PI;
 let ctx,master,combat,score,duck,weight,bassBoost=0,scoreOn=0;
 let enabled=true,music=true,phase='loading',round,critical=0;
 const scene=file=>({file,voice:null,buffer:null,loading:false,retryAt:0,offset:0});
 const menu=scene('menu.mp3'),opening=scene('battle.mp3'),encore=scene('war.mp3');
 let battle=opening,lastBout=null;
 const nextBout=()=>lastBout&&battle===opening?encore:opening;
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
  weight=ctx.createBiquadFilter();weight.type='lowshelf';weight.frequency.value=155;
  weight.gain.value=0;weight.connect(score);
  // Two short, damped courtyard reflections. No feedback or reverb on the music.
  const wall=ctx.createBiquadFilter();wall.type='lowpass';wall.frequency.value=2850;
  combat.connect(wall);
  for(const [t,v] of [[.069,.14],[.136,.072]]){
   const d=ctx.createDelay(.2);d.delayTime.value=t;wall.connect(d);d.connect(gain(master,v))
  }
 }
 // Keep one decoded buffer per scene. A late response never starts the wrong cue.
 function load(cue){
  if(!ctx||cue.buffer||cue.loading||!enabled||!music||Date.now()<cue.retryAt)return;
  cue.loading=true;
  const decode=async url=>{
   const r=await fetch(url);
   if(!r.ok)throw Error('score');
   const raw=await r.arrayBuffer();
   return new Promise((ok,err)=>ctx.decodeAudioData(raw,ok,err))
  };
  const task=decode(cue.file);
  const alt=cue===opening?encore:opening;
  (cue===menu?task:task.catch(()=>alt.buffer||decode(alt.file)))
   .then(b=>{cue.buffer=b;mix()})
   .catch(()=>{
    cue.retryAt=Date.now()+8000;
    if(window.setTimeout)window.setTimeout(mix,8100)
   }).finally(()=>{cue.loading=false})
 }
 function remember(cue,t){
  const v=cue.voice,elapsed=Math.max(0,t-v.at);
  // Integrate playback rate through its exponential ramp when pausing.
  const eased=v.tau*(1-Math.exp(-elapsed/v.tau));
  cue.offset=(cue.offset+elapsed*v.target+(v.rate-v.target)*eased)%cue.buffer.duration;
  v.at=t;v.rate=v.target+(v.rate-v.target)*(1-eased/v.tau)
 }
 function retire(cue,fade){
  const v=cue.voice;
  if(!v)return;
  remember(cue,ctx.currentTime);cue.voice=null;
  glide(v.amp.gain,0,fade);v.src.stop(ctx.currentTime+fade*5+.01)
 }
 function run(cue,volume,tempo,fade){
  const t=ctx.currentTime;
  let v=cue.voice;
  if(!v){
   const src=ctx.createBufferSource(),amp=gain(cue===battle?weight:score,0);
   src.buffer=cue.buffer;src.loop=true;src.loopEnd=cue.buffer.duration;
   src.playbackRate.value=tempo;src.connect(amp);src.start(t,cue.offset);
   v=cue.voice={src,amp,target:tempo,rate:tempo,at:t,tau:.55,volume:0}
  }
  if(v.target!==tempo){remember(cue,t);v.target=tempo;glide(v.src.playbackRate,tempo,v.tau)}
  if(v.volume!==volume){v.volume=volume;glide(v.amp.gain,volume,fade)}
 }
 function mix(){
  if(!ctx)return;
  // The music gate also silences any short-lived crossfade tails on tab switches.
  const audible=enabled&&!document.hidden;
  const live=audible&&music;
  const target=phase==='play'?battle:['home','help','choose','over'].includes(phase)?menu:null;
  const gate=live&&target?1:0;
  if(scoreOn!==gate){scoreOn=gate;glide(score.gain,gate,.016)}
  if(!gate){retire(menu,.02);retire(battle,.02);return}
  load(target);
  if(target===menu){
   retire(battle,.15);
   if(menu.buffer)run(menu,phase==='over'?.58:phase==='choose'?.77:.71,1,phase==='over'?.58:.24);
   // Preload during selection to ensure the opening gong and downbeat coincide.
   load(nextBout())
  }else{
   if(!battle.buffer){
    if(menu.voice)run(menu,.28,1,.14);
    return
   }
   retire(menu,.16);
   const intensity=critical===2?3.7:critical?2:0;
   if(bassBoost!==intensity){bassBoost=intensity;glide(weight.gain,intensity,.25)}
   run(battle,critical?.99:.90,critical===2?1.077:critical?1.042:1,.105)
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
  mix()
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
   hiss(at,.043,.58*v,4490,1120);hiss(at+.003,.17,.74*v,930,155,.003)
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
  splinter:[.34,({hiss,buzz,chips})=>{
   for(const t of [0,.012,.035]){
    const m=1/(1+t*45);buzz(t,.085,.68*m,660,182,.0006,1.82);
    hiss(t,.042,.99*m,3050,800,.0003)
   }
   chips(.04,.23,.42,17)
  }],
  iron:[.51,({steel,buzz,hiss})=>{
   steel(.002,662,.49,.22);steel(.007,704,.24,.13);
   buzz(.008,.21,.49,232,94,.003,.66);hiss(.014,.17,.42,4120,300)
  }],
  whip:[.32,({hiss,buzz,chips})=>{
   hiss(0,.15,1.1,530,6430,.037);hiss(.047,.057,2.1,8790,1760,.0003);
   buzz(.048,.107,.64,907,118,.0005,3.9);chips(.054,.18,.52,10)
  }],
  silk:[.36,({hiss,chips})=>{
   hiss(0,.32,1.2,3700,205,.047);hiss(.028,.13,.43,7210,2720,.009);
   chips(.026,.08,.38,9)
  }],
  mass:[.63,({buzz,hiss,thump})=>{
   thump(.005,.7);buzz(.012,.4,.67,105,39,.009,.77);
   buzz(.026,.22,.39,174,97,.021,.25);hiss(.033,.57,.92,430,61,.024)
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
   thump(0,1);steel(.009,986,.26,.17);chips(.008,.13,.36,8)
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
 function sound(name,v=1,rate=1,pan=0,delay=0,travel=0){
  if(!enabled||!ctx||document.hidden||active.size>=32)return;
  const b=buffers.get(name)||render(name);
  const src=ctx.createBufferSource(),out=gain(name==='click'?master:combat,v);
  src.buffer=b;src.playbackRate.value=rate*(.956+.088*rand());
  if(ctx.createStereoPanner&&(pan||travel)){
   const p=ctx.createStereoPanner(),at=ctx.currentTime+delay;
   p.pan.setValueAtTime(clamp(pan,-.84,.84),at);
   if(travel)p.pan.linearRampToValueAtTime(clamp(pan+travel,-.84,.84),at+.16/rate);
   src.connect(p);p.connect(out)
  }else src.connect(out);
  active.add(src);src.onended=()=>active.delete(src);src.start(ctx.currentTime+delay)
 }
 function position(u){return ((u?.x??720)-720)/960}
 function play(name,u,arg){
  if(!enabled||!ctx||document.hidden)return;
  const pos=position(u),kind=u?.kind,type=u?.type,dir=u?.face||1;
  const big=['axe','hammer','guandao'].includes(type);
  const wood=big||['spear','ji','staff','bow'].includes(type);
  const s=(n,v,r=1,d=0,p=pos,travel=0)=>sound(n,v,r,p,d,travel);
  switch(name){
   case 'click':s('click',.47);break;
   case 'start':s('gong',.81);s('blade',.52,.91,.122);dip(.57,.17);break;
   case 'dash':s('rush',.64,1,0,pos,(u?.vx?Math.sign(u.vx):dir)*.37);s('plates',.38,1.2,.015);break;
   case 'swing':{
    const force=arg==='finish'||arg==='air'||arg==='launch';
    const pitch=(big?.8:u?.chain===2?1.13:1)*(force?.83:1);
    if(type==='whip'){s('whip',.78,pitch,0,pos,dir*.47);break}
    if(type==='fan'){s('silk',.84,pitch,0,pos,dir*.35);break}
    if(type==='shield'){s('iron',.49,.81);s('shaft',.52,.72);break}
    if(type==='nunchaku')s('splinter',.43,1.41,.042,pos,dir*.31);
    if(type==='dualSword'||type==='dualJi'||type==='claws'){
     s('blade',.53,1.41,.069,pos+dir*.27,-dir*.29);
     if(type==='claws')s('crack',.21,1.4,.034)
    }
    s(wood?'shaft':'blade',force?.73:.55,pitch,0,pos-dir*.08,dir*.33);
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
     s('arrow',.9,1,0,pos,dir*.76);
     if(kind==='spread'){s('arrow',.43,1.18,.039,pos+.31);s('arrow',.36,.89,.076,pos-.31)}
    }else{
     if(u?.id===41)s('thunder',.72,1.62);
     s(kind==='fire'?'flame':'gust',.95,1,0,pos,dir*.65)
    }
    break;
   case 'ready':s('parry',.35,1.45);break;
   case 'warn':s('coil',.94,.81);s('gong',.49,.83);dip(.43,.33);break;
   case 'guard':
    s('parry',arg?.89:.64,arg?1.17:.92);s('plates',.44,.9,.045);
    if(type==='shield'||big)s('iron',.62,.72);
    else if(wood)s('splinter',.36,.81);
    if(arg){s('gust',.4,1.64,0,pos,-dir*.47);dip(.47,.11)}
    break;
   case 'hit':case 'heavy':{
    if(arg?.dmg<=10){s('flame',.24,1.74);break}
    if(arg?.kind==='ult'){s('crack',.63,.62);break}
    const hard=name==='heavy'||arg?.kind==='orb'||arg?.dmg>=64;
    const foe=round?.units?.[1-u?.i];
    const weight=clamp((foe?.combo||1)-1,0,4);
    const weapon=foe?.type,accent=hard?.6:.39;
    if(weapon==='bow'||weapon==='spear'||weapon==='nunchaku')
     s('splinter',accent,weapon==='bow'?1.32:.9,.008);
    else if(weapon==='hammer'||weapon==='shield')s('mass',accent,.9,.008);
    else if(weapon==='ji'||weapon==='guandao'||weapon==='axe')s('iron',accent,.94,.013);
    else if(weapon==='fan'||weapon==='staff')s('gust',accent,1.4,.014);
    else s('blade',accent,1.21,.008,pos,dir*-.21);
    if(hard){
     s('crush',.97,(foe?.type==='hammer'?.77:foe?.type==='spear'?1.09:.94)-weight*.03);
     if(foe?.kind==='fire')s('flame',.53,.91);
     else s('crack',.39,.77,.021);
     dip(.48,.12)
    }else{
     s('hit',.84,(weight===1?1.32:1.02)-weight*.05);
     if(weight===1)s('shaft',.38,.86,.028,pos,-dir*.38);
     s('plates',.36+weight*.06,1.15,.029);
     if(weight>0)s('crack',.26,1.28,.011);
     dip(.71,.052,.079)
    }
    break
   }
   case 'dragon':case 'thunder':
    cinematic=1;dip(.47,1.62,.21);s('crack',.68,.77);s('coil',.78,.54);break;
   case 'ko':
    // Leave a little air after the knockout before revealing the result.
    const units=round?.units,i=round?.local||0;
    const outcome=units?Math.sign(units[i].hp-units[1-i].hp):0;
    s('gong',.84,.7);s('mass',.82,.81,.067);s('plates',.44,.72,.23);
    if(outcome>0){
     s('blade',.77,.78,.67,-.56,1.15);s('parry',.53,.86,.87);
     s('gong',.6,1.13,.9);s('silk',.42,.85,1.05,.5,-.67)
    }else if(outcome<0){
     s('iron',.56,.74,.48,-.29);s('plates',.53,.58,.62,.2);
     s('crush',.69,.68,.85);s('thunder',.39,.69,.99)
    }else s('gong',.53,.87,.85);
    break
  }
 }
 function update(next,game){
  const changed=next!==phase||game!==round;
  if(game!==round){
   retire(battle,.028);battle.offset=0;
   footfalls=[-1,-1];airborne=[false,false];cinematic=0
  }
  // A resumed game retains its track even when the room reconnects.
  if(next==='play'&&game&&game!==lastBout){
   battle=nextBout();lastBout=game
  }
  round=game;phase=next;
  const hp=game?Math.min(game.units[0].hp,game.units[1].hp):1000;
  const urgent=!game?0:game.time<=5||hp<=120?2:game.time<=15||hp<=275?1:0;
  if(changed||critical!==urgent){
   critical=urgent;
   if(changed&&phase!=='finish'&&phase!=='over')silence();
   mix()
  }
  if(!ctx||!enabled||phase!=='play'||document.hidden||!game)return;
  // Follow simulation time for the ultimate cut-in, including network pauses.
  if(game.cine){
   const {t,a}=game.cine,pan=position(a);
   const archery=a.type==='bow',burn=a.kind==='fire'||a.id===26;
   const crush=a.kind==='crush'||a.type==='shield'||a.type==='hammer';
   if(!cinematic)cinematic=1;
   if(t>=.43&&cinematic===1){
    cinematic=2;
    const cue=a.id===0?'roar':burn?'flame':archery?'arrow':a.type==='whip'?'silk':crush?'mass':a.id===36?'iron':a.id===2?'gust':'thunder';
    sound(cue,.84,.85,pan);
    if(a.id===36)sound('roar',.62,.69,pan,.039);
    if(a.id===26)sound('arrow',.56,.95,pan,.086);
    sound('rush',.6,.75,-pan)
   }
   if(t>=1.13&&cinematic===2){
    cinematic=3;
    if(crush){
     sound('iron',.88,.64,pan);sound('thunder',.71,.76,-pan,.19)
    }else if(burn){
     sound('flame',.94,.79,pan,0,a.face*.66);
     sound(archery?'arrow':'thunder',.79,1.08,-pan,.14)
    }else{
     const count=a.id===2?7:a.id===36?4:3,delay=.37/(count-1);
     const cue=archery?'arrow':a.type==='whip'?'whip':a.id===36?'shaft':'blade';
     for(let i=0;i<count;i++)sound(cue,.5+.25*i/count,1.35-.56*i/count,
       pan+a.face*(i%2?.31:-.14),i*delay,a.face*.38);
     sound(archery?'gust':'crush',.63,.76,-pan,.33)
    }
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
  else if(ctx&&enabled)unlock();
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
