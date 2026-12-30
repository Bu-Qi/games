// Challenge audio. This bus is independent from the workbench and environment.
(() => {
  'use strict';
  const w = globalThis, doc = document;
  const sourceURL = new URL('theme.mp3', doc.currentScript?.src || new URL('night/music.js',doc.baseURI));
  let ctx, soundtrack, effects, duck, theme, loading = false;
  let music = .4, sfx = true, gesture = false, away = false, pauseTimer;
  const cues = new Map();
  const visible = () => !doc.hidden && !away;
  const active = () => visible() && (music > 0 || sfx);
  const clamp = (n,lo,hi) => Math.max(lo, Math.min(hi,n));

  function gain(dest, value = 0) {
    const g = ctx.createGain();
    g.gain.value = value;
    g.connect(dest);
    return g;
  }
  function fade(g, target, tau) {
    const t = ctx.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setTargetAtTime(target,t,tau);
  }
  function loadTheme() {
    if (!music || theme || loading || !w.fetch || sourceURL.protocol === 'file:') return;
    const ac = ctx;
    loading = true;
    fetch(sourceURL).then(r => {
      if (!r.ok) throw Error();
      return r.arrayBuffer();
    }).then(bytes => {
      // Callback form also works in older iOS WebKit.
      ac.decodeAudioData(bytes, buffer => {
        if (ctx !== ac || ac.state === 'closed' || buffer.duration < 1) return;
        theme = ac.createBufferSource();
        theme.buffer = buffer;
        theme.loop = true;
        theme.connect(duck);
        soundtrack.gain.setValueAtTime(0,ac.currentTime);
        theme.start();
        fade(soundtrack,visible() ? music : 0,.22);
      },()=>{});
    }).catch(()=>{}); // Gameplay cues work without a network connection.
  }
  function refresh() {
    clearTimeout(pauseTimer);
    try {
      if (!ctx || ctx.state === 'closed') {
        if (!gesture || !active()) return;
        const AC = w.AudioContext || w.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        theme = null;
        loading = false;
        soundtrack = gain(ctx.destination);
        duck = gain(soundtrack,1);
        effects = gain(ctx.destination,sfx ? 1 : 0);
        cues.clear();
      }
      fade(soundtrack,visible() && theme ? music : 0,.045);
      fade(effects,visible() && sfx ? 1 : 0,.006);
      if (!visible() || !sfx) {
        for (const a of cues.values()) a.stop();
        cues.clear();
      }
      if (active()) {
        if (ctx.state !== 'running') ctx.resume()?.catch(()=>{});
        loadTheme();
      } else {
        const stop = () => { if (!active()) ctx.suspend()?.catch(()=>{}) };
        if (!visible()) stop();
        else pauseTimer = setTimeout(stop,210);
      }
    } catch (_) { /* Silent operation on devices that block Web Audio. */ }
  }
  function unlock() {
    gesture = true;
    if (!ctx || ctx.state !== 'running') refresh();
  }
  function config(options = {}) {
    if (Number.isFinite(options.music)) music = clamp(options.music,0,1);
    if ('sfx' in options) sfx = !!options.sfx;
    refresh();
  }

  // Short synthesized glass impacts, bubbling chirps, and latch clicks.
  // A single PCM source per action limits simultaneous nodes on mobile.
  function render(name, n) {
    const rate = 24000, tau = 2 * Math.PI;
    const duration = {tick:.095,start:.62,fail:.52,star:.61,win:1.24,combo:.54}[name];
    const buffer = ctx.createBuffer(1,Math.ceil(rate * duration),rate);
    const data = buffer.getChannelData(0);
    function ring(time,freq,life,amp,glide=0) {
      const start = Math.round(time*rate);
      const stop = Math.min(data.length,start + Math.round(life*rate*7));
      const inc = tau*freq/rate;
      const damp = Math.exp(-1/(life*rate));
      let phase = 0;
      for (let i=start; i<stop; i++) {
        const age = (i-start)/rate;
        phase += inc * (1 + glide*age/(age+life));
        data[i] += amp * Math.sin(phase) * Math.min(1,age*1150);
        amp *= damp;
      }
    }
    function tap(t,hz,amp) {
      ring(t,hz,.012,amp,-.27);
      ring(t+.001,hz*2.7,.004,amp*.28,-.48);
    }
    function glass(t,hz,amp,life=.078) {
      tap(t,hz*.46,amp*.52);
      ring(t,hz,life,amp);
      ring(t,hz*1.008,life*.81,amp*.39);
      ring(t,hz*1.873,life*.69,amp*.48);
      ring(t,hz*2.958,life*.31,amp*.25);
    }
    switch(name) {
      case 'tick':
        tap(.002,780,.092);
        break;
      case 'start':
        tap(.002,274,.13);
        ring(.03,302,.079,.115,1.55);
        glass(.146,1191,.073,.09);
        break;
      case 'fail':
        tap(.002,570,.096);
        ring(.007,263,.092,.119,-.53);
        ring(.008,272,.078,.041,-.59);
        tap(.107,238,.068);
        break;
      case 'star':
        glass(.003,990 * (1 + .19 * (Math.min(3,n)-1)),.112,.104);
        glass(.076,2340+n*63,.035,.085);
        break;
      case 'combo':
        ring(.003,390+36*n,.038,.119,1.12);
        ring(.055,630+43*n,.037,.088,1.08);
        glass(.117,1350+68*n,.077);
        break;
      case 'win':
        ring(.002,352,.104,.099,1.32);
        glass(.043,918,.10,.142);
        glass(.157,1373,.089,.15);
        glass(.298,1843,.078,.17);
        for (let j=0;j<7;j++) glass(.37+.061*j,1820+Math.random()*920,.028*(1-j*.09),.064);
        break;
    }
    // Taper the tail and cap transient amplitude.
    let peak = .24;
    for (let i=0;i<data.length;i++) peak = Math.max(peak,Math.abs(data[i]));
    for (let i=0;i<data.length;i++) data[i] *= (.24/peak) * Math.min(1,(data.length-1-i)/380);
    return buffer;
  }
  function fx(name,number = 1) {
    if (!sfx || !visible() || !ctx || ctx.state === 'closed' ||
        !['star','win','fail','combo','tick','start'].includes(name)) return;
    const cue = ctx.createBufferSource();
    const level = gain(effects,1);
    cue.buffer = render(name,clamp(Math.round(Number(number)||1),1,12));
    cue.connect(level);
    const entry = {
      stop() {
        fade(level,0,.004);
        cue.stop(ctx.currentTime+.026);
      }
    };
    if (cues.has(name)) cues.get(name).stop();
    cues.set(name,entry);
    cue.onended = () => {
      cue.disconnect();
      level.disconnect();
      if (cues.get(name) === entry) cues.delete(name);
    };
    if (name === 'win' || name === 'start') {
      fade(duck,.61,.045);
      duck.gain.setTargetAtTime(1,ctx.currentTime+cue.buffer.duration*.54,.22);
    }
    cue.start();
  }
  doc.addEventListener('visibilitychange',refresh);
  w.addEventListener('pagehide',()=>{away=true; refresh()});
  w.addEventListener('pageshow',()=>{away=false; refresh()});
  w.NightAudio = {unlock, config, fx};
})();
