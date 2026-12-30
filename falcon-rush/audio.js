/* Local, sample-accurate music loop and cached arcade effects. */
(() => {
  'use strict';
  const tune = 'sortie.mp3';
  let ac, master, song, backing, media, busy = false;
  let muted = false, combat = false, danger = false;
  const bank = new Map(), last = new Map();
  const rate = 24000, tau = Math.PI * 2;

  // Each cue is a layered mechanical transient, filtered noise or a short sweep.
  // Render it once on demand so the firing loop needs just one source node per hit.
  function render(cue) {
    const samples = new Float32Array(rate * 1.1);
    let end = 0;
    // 'noise' is a moving bandpass. 'tone' is an exponentially swept oscillator.
    function layer(noise, at, dur, from, to, gain, attack = .002, decay = 4) {
      const start = Math.round(at * rate), n = Math.round(dur * rate);
      let phase = 0, lo = 0, hi = 0;
      let step = from * tau / rate, mul = Math.pow(to / from, 1 / n);
      const fade = Math.exp(-decay/n);
      for (let i = 0; i < n; i++) {
        let wave;
        if (noise) {
          const a = step / (1 + step);
          lo += a * (Math.random() * 2 - 1 - lo);
          hi += a * .18 * (lo - hi);
          wave = (lo - hi) * 3;
        } else wave = Math.sin(phase += step);
        samples[start + i] += wave * gain * Math.min(1, i / (rate * attack), (n - i) / 150);
        step *= mul;
        gain *= fade;
      }
      end = Math.max(end, start + n);
    }
    const hiss = (...args) => layer(true, ...args), sweep = (...args) => layer(false, ...args);
    const pop = (a,d,p,v) => {
      sweep(a,d,p,44,v);
      hiss(a,d*.85,5400,470,v*.8,.001);
      hiss(a+.028,d*.69,1250,350,v*.48);
    };
    const clink = (a,g) => {
      hiss(a,.045,5250,2150,g);
      sweep(a,.072,1230,1070,g*.5);
      sweep(a+.007,.05,1720,1490,g*.23);
    };
    switch (cue) {
      case 'start':
        clink(0,.23);hiss(.035,.24,420,3400,.18,.12,1.7);
        pop(.18,.27,210,.34); clink(.236,.18); break;
      case 'tap': clink(0,.11);sweep(0,.055,355,710,.13);break;
      case 'rifle': pop(0,.114,312,.21);clink(.052,.055);break;
      case 'heavy': pop(0,.143,235,.25);hiss(.004,.07,3800,650,.08);break;
      case 'scatter': pop(0,.275,215,.36);hiss(.012,.29,5300,600,.21);clink(.184,.115);break;
      case 'rocket': pop(0,.17,175,.24);hiss(.02,.47,2100,380,.235,.06,2.2);break;
      case 'tank': pop(0,.36,194,.41);hiss(.013,.355,1100,270,.29);clink(.17,.078);break;
      case 'jump': sweep(0,.151,181,759,.137,.009,3);hiss(0,.172,520,3200,.11);break;
      case 'throw': hiss(0,.28,590,3200,.28,.055);sweep(.02,.21,350,990,.075,.047);break;
      case 'boom': case 'big': {
        const k = cue === 'big' ? 1.72 : 1;
        pop(0,.28*k,172,.29);
        sweep(.013,.42*k,107,37,.2,.014);
        hiss(.01,.55*k,1750,190,.31,.01,3.6);
        hiss(.067,.26*k,3300,430,.13);
        if (k>1) {pop(.18,.34,145,.25);hiss(.3,.68,980,160,.27);}
        break;
      }
      case 'hit': hiss(0,.066,4100,1450,.08);sweep(0,.061,965,465,.07);break;
      case 'hurt': pop(0,.224,296,.23);sweep(.025,.28,421,66,.21,.007,2.3);break;
      case 'pickup': clink(0,.13);sweep(.018,.215,446,1380,.19,.025,2.65);break;
      case 'win':
        hiss(.006,.66,210,3400,.24,.21,2.7);
        sweep(0,.44,298,1440,.14,.07,2.1);
        for(let i=0;i<6;i++) clink(.38+i*.076,.138-.012*i);
        break;
      case 'lose': sweep(0,.81,415,49,.22,.04,2.5);hiss(.15,.85,1440,180,.18,.1);break;
      case 'alarm':
        for (const a of [0,.32]) {
          sweep(a,.24,470,777,.153,.03,1.22);
          sweep(a,.245,489,816,.079,.031,1.22);
        }
        break;
      case 'enemy': sweep(0,.167,648,132,.105);hiss(0,.095,2600,430,.068);break;
      default: return null;
    }
    for (let i = 0; i < end; i++) samples[i] = .64*Math.tanh(samples[i]/.72);
    const buf = ac.createBuffer(1,end,rate);
    buf.copyToChannel(samples.subarray(0,end),0);
    return buf;
  }

  const gap = {enemy:.076,hit:.073,boom:.083,big:.21,heavy:.036,rifle:.046,alarm:.75,win:.7,lose:.7,pickup:.085};
  function play(cue) {
    if (!ac || muted || ac.state === 'closed') return;
    const now = ac.currentTime;
    if (now - (last.get(cue) ?? -10) < (gap[cue] || .04)) return;
    last.set(cue,now);
    if (!bank.has(cue)) bank.set(cue,render(cue));
    const buf = bank.get(cue);
    if (!buf) return;
    const s = ac.createBufferSource();
    s.buffer = buf;
    s.playbackRate.value = .962 + Math.random()*.076;
    s.connect(master);
    s.start();
  }

  function update() {
    const go = combat && !muted, speed = danger ? 1.076 : 1;
    if (ac) master.gain.setTargetAtTime(muted ? 0 : .9,ac.currentTime,.009);
    if (song) {
      const t = ac.currentTime;
      backing.gain.cancelScheduledValues(t);
      backing.gain.setTargetAtTime(go ? .34 : 0,t,go ? .07 : .009);
      song.playbackRate.cancelScheduledValues(t);
      if (go) song.playbackRate.setValueAtTime(speed,t);
      else song.playbackRate.setValueAtTime(0,t+.05);
    } else if (media) {
      media.playbackRate = speed;
      if (go) media.play().catch(()=>{});
      else media.pause();
    }
  }
  function fallback() {
    if (!media) {
      media = new Audio(tune);
      media.loop = true;
      media.volume = .3;
    }
    update();
  }
  function unlock() {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain();
        master.gain.value = muted ? 0 : .9;
        master.connect(ac.destination);
      }
      if (ac.state !== 'running') ac.resume().catch(()=>{});
    } catch (_) { fallback(); return; }
    if (media) {update();return;}
    if (busy || song || muted) return;
    busy = true;
    fetch(tune).then(r=>r.arrayBuffer()).then(bytes=>ac.decodeAudioData(bytes)).then(buf=>{
      backing = ac.createGain();
      backing.gain.value = 0;
      backing.connect(master);
      song = ac.createBufferSource();
      song.buffer = buf;
      song.loop = true;
      song.connect(backing);
      update();
      song.start();
    }).catch(fallback);
  }
  window.SFX = {
    play,unlock,
    music(on) {combat = !!on; update();},
    mute(on) {muted = !!on; if(!muted) unlock(); update();},
    boss(on) {danger = !!on; update();}
  };
})();
