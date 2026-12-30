// Tiny one-shot foley bank. Render once per effect, then reuse a single mono buffer.
(() => {
  'use strict';
  const rate = 32000, tau = 2 * Math.PI;
  const sounds = new Map(), last = new Map(), live = new Set();
  let ctx, bus, muted = false;
  function unlock() {
    if (muted) return;
    try {
      if (!ctx || ctx.state === 'closed') {
        const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!AC) return;
        const ac = new AC({latencyHint:'interactive'});
        const output = ac.createGain();
        output.gain.value = 0.76;
        output.connect(ac.destination);
        ctx = ac; bus = output;
        live.clear(); last.clear();
      }
      if (ctx.state !== 'running') ctx.resume()?.catch?.(() => {});
    } catch (_) {}
  }
  function mute(value) {
    muted = !!value;
    if (!bus) return;
    try {
      const now = ctx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setTargetAtTime(muted ? 0 : 0.76, now, 0.006);
      if (muted) for (const node of live) node.stop(now + 0.03);
    } catch (_) {}
  }
  // Mix decaying transients with irregular filtered air and resonances.
  function render(duration, draw) {
    const buffer = ctx.createBuffer(1, Math.ceil(duration * rate), rate);
    const out = buffer.getChannelData(0);
    function layer(start, length, level, from, to, attack=0.002, kind=0) {
      const offset = Math.floor(start * rate), n = Math.min(Math.ceil(length*rate),out.length-offset);
      const a = Math.max(1,attack*rate);
      let phase=0, low=0, high=0;
      const lpf = 1-Math.exp(-tau*to/rate), hpf=1-Math.exp(-tau*from/rate);
      for (let j=0; j<n; j++) {
        const t=j/n, fall=1-t;
        const env = Math.min(1, j/a) * fall * (kind===2 ? (1+2*t) : fall);
        let v;
        if (kind===1) {
          const noise=Math.random()*2-1;
          low += lpf * (noise-low);
          high += hpf * (low-high);
          v=(low-high) * Math.min(5,1.9/Math.sqrt(lpf));
        } else {
          phase += tau/rate * (to + (from-to) * fall ** 4);
          v = Math.sin(phase);
          if (kind===2) v=Math.tanh(1.6*v + 0.68*Math.sin(2.01*phase) + 0.49*Math.sin(3.003*phase));
        }
        out[offset+j] += level*env*v;
      }
    }
    const air = (...args) => layer(...args,1);
    const clang = (s,p,v) => {
      layer(s,0.13,v,p,p*0.99);
      layer(s,0.085,v*0.44,p*1.73,p*1.712);
      air(s,0.036,v*0.65,1600,6500,0.001);
    };
    const hit = (s,p,v) => {
      layer(s,0.14,v,p*2.45,p,0.001);
      air(s,0.061, v*0.67,280,2900,0.001);
    };
    draw(layer, air, clang, hit);
    return buffer;
  }
  // Minimum spacing, duration, synthesis callback.
  const bank = new Map(Object.entries({
    tap:[0.055,0.08,(l,n) => { l(0,0.065,0.108,710,385); n(0,0.025,0.066,600,3200,0.001); }],
    build:[0.10,0.36,(l,n,c,h) => { h(0,195,0.19); h(0.095,116,0.22); n(0.08,0.27,0.09,160,1200,0.025); }],
    sell:[0.09,0.26,(l,n,c) => { n(0,0.19,0.084,210,1520,0.035); c(0.06,1570,0.115); c(0.097,1621,0.067); }],
    upgrade:[0.12,0.44,(l,n,c,h) => { h(0,147,0.234); n(0,0.38,0.109,420,3500,0.093); c(0.115,1171,0.108); c(0.14,2021,0.069); }],
    error:[0.18,0.16,(l,n) => { l(0,0.15,0.11,236,84); n(0,0.099,0.064,75,840,0.004); }],
    horn:[0.6,0.94,(l,n) => { n(0,0.48,0.065,170,1350,0.069); l(0.02,0.9,0.184,141,193,0.097,2); l(0.026,0.88,0.086,145,195,0.08,2); }],
    bow:[0.105,0.149,(l,n) => { l(0,0.087,0.069,385,113); n(0,0.046,0.068,930,4200,0.002); n(0.011,0.134,0.072,550,2300,0.034); }],
    ice:[0.16,0.29,(l,n,c) => { n(0,0.25,0.064,1200,4410,0.053); c(0.02,1732,0.048); l(0.025,0.26,0.044,1247,762,0.025); }],
    bomb:[0.17,0.27,(l,n,c,h) => { h(0,118,0.118); l(0,0.25,0.138,187,61); n(0,0.197,0.112,78,1070,0.002); }],
    explode:[0.12,0.55,(l,n) => { l(0,0.34,0.21,131,44); n(0,0.138,0.146,315,3220,0.002); n(0.01,0.53,0.178,36,614,0.026); }],
    meteor:[0.5,0.42,(l,n) => { n(0,0.416,0.22,200,2360,0.2); l(0,0.4,0.17,563,78,0.177); }],
    slash:[0.12,0.17,(l,n,c) => { n(0,0.146,0.102,728,3600,0.023); c(0.04,1233,0.033); }],
    coin:[0.16,0.2,(l,n,c) => { c(0,1513,0.066); c(0.042,1589,0.036); }],
    leak:[0.32,0.35,(l,n,c,h) => { h(0,136,0.147); l(0,0.34,0.112,297,92,0.012,2); n(0.03,0.26,0.13,127,1097,0.022); }],
    reinforce:[0.22,0.38,(l,n,c,h) => { n(0,0.35,0.177,155,1900,0.11); h(0.073,120,0.162); c(0.113,933,0.088); c(0.147,1317,0.066); }],
    win:[1.5,1.95,(l,n,c,h) => {
      n(0,1.92,0.224,128,1580,0.37);
      for (const t of [0,0.27,0.71]) {
        h(t,81,0.178); n(t,0.67,0.16,70,2400,0.012);
        for(let i=0;i<13;i++) c(t+0.078+Math.random()*0.53, 1500+Math.random()*1750,0.032);
      }
    }],
    lose:[1,1.22,(l,n,c,h) => { h(0,133,0.22); l(0,1.07,0.23,128,41,0.008); n(0,1.2,0.191,55,484,0.086); n(0.04,0.33,0.097,173,3500,0.01); }]
  }));
  function play(name) {
    if (muted || !ctx || ctx.state==='closed' || !bank.has(name)) return;
    try {
      const [gap, duration, draw] = bank.get(name);
      const now = ctx.currentTime;
      if (now - (last.get(name) ?? -Infinity) < gap || live.size>=16) return;
      last.set(name, now);
      if (!sounds.has(name)) sounds.set(name,render(duration,draw));
      const voice = ctx.createBufferSource();
      voice.buffer=sounds.get(name);
      voice.playbackRate.value=0.956+Math.random()*0.088;
      voice.connect(bus);
      voice.onended=()=>{ live.delete(voice); voice.disconnect(); };
      voice.start();
      live.add(voice);
    } catch (_) {}
  }
  globalThis.SFX={unlock,play,mute};
})();
