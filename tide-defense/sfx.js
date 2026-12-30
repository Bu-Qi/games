/* Non-musical combat effects. Reuse mono PCM clips, even during sustained fire. */
(() => {
  'use strict';
  const rate = 24000, tau = Math.PI * 2;
  const levels = {mg:.47,cannon:.77,blast:.62,hit:.25,hurt:.57,air:.50,click:.22,swap:.32,warn:.26};
  const durations = {mg:.24,cannon:.94,blast:1.32,hit:.16,hurt:.41,air:2.08,click:.074,swap:.34,warn:.44};
  const limits = {mg:.026,cannon:.10,blast:.028,hit:.052,hurt:.105,air:.88,click:.035,swap:.078,warn:.48};
  let ac, master, bus, muted = false, disabled = false;
  const clips = Object.create(null), last = Object.create(null), active = new Set();
  const decay = (x,k) => Math.exp(-x*k);
  const tone = (t,f) => Math.sin(t*tau*f);
  // Exponential frequency drop for the pressure thump after the initial crack.
  const drop = (t,lo,span,k) => Math.sin(tau*(lo*t+span*(1-decay(t,k))/k));
  const ping = (t,f,k) => (tone(t,f)+.48*tone(t,f*1.574)+.27*tone(t,f*2.327))*decay(t,k);
  function makeClip(name) {
    if (clips[name]) return clips[name];
    const count = Math.ceil(rate*durations[name]);
    const clip = ac.createBuffer(1,count,rate);
    const samples = clip.getChannelData(0);
    let low=0, mid=0, high=0, bass=0, phase=0, peak=.001, dc=0;
    for (let i=0; i<count; ++i) {
      const t=i/rate, n=Math.random()*2-1;
      high += .76*(n-high);
      mid += .27*(n-mid);
      low += .065*(n-low);
      bass += .019*(n-bass);
      const snap=high-mid, grain=mid-low, rumble=low-bass;
      let y=0;
      switch(name) {
        case 'mg': {
          y=1.85*snap*decay(t,174) + 2.8*grain*decay(t,62) +
            (.85*drop(t,77,185,84)+3.2*rumble)*decay(t,35)+1.25*low*decay(t,16);
          const u=t-.039;
          if(u>0) y+=(.65*snap+.24*ping(u,1278,62))*decay(u,91);
          y=Math.tanh(1.45*y);
          break;
        }
        case 'cannon':
          y=(1.9*snap+2.8*grain)*decay(t,34) + 3.8*low*decay(t,7) +
            1.12*drop(t,46,138,32)*decay(t,10)+3.2*bass*decay(t,4.9);
          if(t>.13) y+=1.3*grain*decay(t-.13,18);
          y=Math.tanh(y*1.4);
          break;
        case 'blast': {
          const u=t-.095;
          y=2.25*snap*decay(t,47) + 3*grain*decay(t,15) +
            4.9*rumble*decay(t,4.5) + 5*bass*decay(t,3.4)+
            .78*drop(t,39,93,24)*decay(t,8);
          if (u>0) y+=(1.52*grain+3.3*bass)*decay(u,8);
          y=Math.tanh(y*1.25);
          break;
        }
        case 'hit':
          y=2*snap*decay(t,138)+.64*ping(t,1862,31)+.29*ping(t,3230,77);
          break;
        case 'hurt':
          y=Math.tanh((3.5*grain+2.8*low)*decay(t,19)+.9*drop(t,63,204,59)*decay(t,17)+
            .37*ping(t,313,10)+.26*ping(t,682,14));
          break;
        case 'air': {
          const pass=t-.83, proximity=1/(1+pass*pass*8);
          const freq=627-242*Math.tanh(5*pass);
          phase+=tau*freq/rate;
          y=(.29*Math.sin(phase)+.14*Math.sin(phase*1.034)+.18*Math.sin(phase*.49)
            +1.56*grain+1.1*snap+3*low)*proximity;
          y+=6*bass/(1+12*(t-1.06)*(t-1.06));
          y=Math.tanh(y)*Math.min(1,t*4,(2.08-t)*2.25);
          break;
        }
        case 'click':
          y=(.78*snap+.63*ping(t,952,55))*decay(t,54);
          break;
        case 'swap': {
          const u=t-.146, v=t-.209;
          y=(.56*ping(t,662,41)+1.5*mid)*decay(t,52);
          y+=.49*grain*Math.sin(Math.PI*Math.min(1,t/.15));
          if(u>0) y+=(1.7*grain+.53*ping(u,466,19))*decay(u,37);
          if(v>0) y+=(1.8*snap+.44*ping(v,1365,23))*decay(v,63);
          break;
        }
        case 'warn': {
          const u=t% .225;
          y=Math.tanh(1.6*tone(t,788)+.6*tone(t,797))*Math.max(0,Math.min(1,u*145,(.16-u)*26));
          break;
        }
      }
      dc+=.006*(y-dc);
      const sample=(y-dc)*Math.min(1,i/12,(count-1-i)/160);
      peak=Math.max(peak,Math.abs(sample));
      samples[i]=sample;
    }
    for (let i=0;i<count;i++) samples[i]*=levels[name]/peak;
    return clips[name]=clip;
  }
  function init() {
    if (disabled) return;
    try {
      if (!ac) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) { disabled=true; return; }
        ac=new Audio({latencyHint:'interactive'});
        bus=ac.createDynamicsCompressor();
        bus.threshold.value=-12;
        bus.knee.value=8;
        bus.ratio.value=8;
        bus.attack.value=.002;
        bus.release.value=.135;
        master=ac.createGain();
        master.gain.value=muted?0:.52;
        bus.connect(master); master.connect(ac.destination);
        const prime=ac.createBufferSource();
        prime.buffer=ac.createBuffer(1,1,rate);
        prime.connect(bus); prime.start();
        // Generate off the tap handler in small chunks, before first combat use.
        const queue=['mg','hit','blast','cannon','hurt','swap','warn','air','click'];
        setTimeout(function prepare() {
          try { makeClip(queue.shift()); } catch (_) { return; }
          if (queue.length) setTimeout(prepare,12);
        },0);
      }
      if (ac.state!=='running') {
        const resumed=ac.resume();
        if (resumed && resumed.catch) resumed.catch(()=>{});
      }
    } catch (_) { disabled=true; }
  }
  function mute(value) {
    muted=!!value;
    if (!master) return;
    try {
      const t=ac.currentTime, volume=master.gain;
      volume.cancelScheduledValues(t);
      volume.setTargetAtTime(muted?0:.52,t,.009);
      if (muted) for (const src of active) src.stop(t+.05);
    } catch (_) {}
  }
  function play(name,pan=0) {
    if (!ac || disabled || muted || !Object.hasOwnProperty.call(durations,name)) return;
    try {
      const t=ac.currentTime;
      if (t-last[name]<limits[name] || active.size>=20) return;
      last[name]=t;
      const src=ac.createBufferSource();
      src.buffer=makeClip(name);
      if (name!=='warn' && name!=='click') {
        src.playbackRate.value=.93+Math.random()*.14;
      }
      const stereo=ac.createStereoPanner && (pan || name==='air') ? ac.createStereoPanner() : null;
      if (stereo) {
        const p=Math.max(-1,Math.min(1,Number(pan)||0));
        if (name==='air') {
          const dir=p<0?-1:1;
          stereo.pan.setValueAtTime(-.88*dir,t);
          stereo.pan.linearRampToValueAtTime(0,t+.83);
          stereo.pan.linearRampToValueAtTime(.9*dir,t+1.67);
        } else stereo.pan.value=p*.78;
        src.connect(stereo); stereo.connect(bus);
      } else src.connect(bus);
      src.onended=()=>{ active.delete(src); src.disconnect(); if(stereo) stereo.disconnect(); };
      src.start(); active.add(src);
    } catch (_) {}
  }
  window.FX={init,mute,play};
})();
