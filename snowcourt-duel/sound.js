// Procedural combat Foley. Bake each effect once, then mix independent one-shots.
(() => {
  'use strict';
  const rate = 24000, tau = Math.PI * 2;
  let ctx, output, enabled = true;
  const sounds = Object.create(null);

  function bake(name, seconds, render) {
    const buffer = ctx.createBuffer(1, Math.ceil(seconds * rate), rate);
    const data = buffer.getChannelData(0);
    // A decaying resonance or band-limited noise sweep.
    function layer(start, length, level, from, to, attack = .001, noise = false, rasp = 0) {
      let phase = 0, slow = 0, fast = 0;
      const offset = Math.round(rate * start), count = Math.floor(length * rate);
      const ratio = Math.pow(to / from, 1 / count);
      for (let i = 0, f = from; i < count && offset+i < data.length; i++, f *= ratio) {
        const t = i / rate, d = i / count;
        const envelope = Math.min(t / attack, 1) * (1-d) ** 2 * level;
        let v;
        if (noise) {
          const white = Math.random()*2-1, a = tau*f/rate;
          slow += (white - slow) * Math.min(.8, .38*a);
          fast += (white - fast) * Math.min(1, 1.55*a);
          v = (fast - slow) / Math.sqrt(a + .01);
        } else {
          phase += tau*f / rate;
          v = Math.sin(phase + rasp*Math.sin(phase*.47));
        }
        data[offset+i] += v * envelope;
      }
    }
    const air = (s,l,v,f,g,a) => layer(s,l,v,f,g,a,true);
    const steel = (s,v,l) => [1370,2217,3291,5220].forEach((f,i) =>
      layer(s+i*.001, l/(1+i*.5), v/(1+i*.42),f*1.012,f));
    const blow = (s,v) => {
      layer(s,.16,.75*v,190,38,.002);
      air(s,.075,.9*v,3900,650,.001);
      air(s+.013,.21,.52*v,540,120,.005);
    };
    render(layer,air,steel,blow);
    for (let i=0; i<data.length; i++) data[i] = Math.tanh(data[i]*1.4) * .76;
    sounds[name] = buffer;
  }
  function init() {
    bake('click',.1,(o,n,r) => { n(0,.03,.4,2700,900); r(0,.12,.08); });
    bake('swing',.25,(o,n) => { n(0,.21,.54,4500,350,.05); n(.035,.2,.33,900,190,.025); });
    bake('dash',.33,(o,n) => { n(0,.32,.74,1200,110,.045); n(.1,.17,.33,4900,1200,.025); });
    bake('hit',.31,(o,n,r,b) => { b(0,.86); r(.005,.1,.24); });
    bake('heavy',.56,(o,n,r,b) => { b(0,1.15); b(.045,.54); o(.01,.5,.64,96,31,.009); r(.013,.18,.36); });
    bake('guard',.66,(o,n,r) => { n(0,.085,.9,3200,900); r(0,.35,.62); r(.035,.12,.37); o(0,.13,.4,350,204); });
    bake('cast',.66,(o,n,r) => { n(0,.38,.67,420,4500,.105); n(.17,.45,.65,2500,220,.035); r(.16,.13,.46); });
    bake('dragon',1.8,(o,n,r,b) => {
      n(0,1.72,1.1,220,930,.32);
      for (const f of [89,113,172,244]) o(.08,1.36,.27,f*1.9,f*.43,.22,false,3.7);
      n(.38,1,.94,2800,200,.065); b(.46,.94); o(.45,1.2,.5,94,34,.024);
    });
    bake('thunder',1.8,(o,n,r,b) => {
      n(0,.19,1.4,5200,190); n(.03,1.64,1.1,480,64,.021);
      [0,.065,.185,.41,.72].forEach((s,i) => { b(s,1.1/(1+i)); o(s,.89,.48/(1+i*.6),99,27,.01,false,.9); });
    });
    bake('ko',1.16,(o,n,r,b) => { b(0,1.3); r(.025,.19,.82); o(.01,1,.8,116,32,.008); n(.09,1,.62,950,140,.055); });
    bake('start',.98,(o,n,r) => { n(0,.27,.78,410,3900,.077); r(.083,.22,.82); o(.08,.73,.6,140,48,.002); n(.08,.48,.68,720,99); });
  }
  window.FX = {
    unlock() {
      if (!enabled) return;
      try {
        if (!ctx) {
          ctx = new (window.AudioContext || window.webkitAudioContext)();
          output = ctx.createGain();
          output.gain.value = .55;
          output.connect(ctx.destination);
          init();
        }
        if (ctx.state !== 'running') ctx.resume().catch(() => {});
      } catch (_) { enabled = false; }
    },
    set(on) {
      enabled = !!on;
      if (output) output.gain.setTargetAtTime(enabled ? .55 : 0, ctx.currentTime, .01);
      if (enabled) window.FX.unlock();
    },
    play(name) {
      if (!enabled || !ctx || !sounds[name]) return;
      const src = ctx.createBufferSource();
      src.buffer = sounds[name];
      src.playbackRate.value = .965 + Math.random()*.07;
      src.connect(output);
      src.start();
    }
  };
})();
