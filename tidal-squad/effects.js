// Short, non-musical game cues. Audio starts only after a user gesture.
const FX = (() => {
  let ctx, bus, noise, on = false;
  function enable(enabled) {
    on = !!enabled;
    try {
      if (on && !ctx) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        ctx = new Audio();
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (!ctx) return;
      if (!on) {
        if (bus) bus.disconnect();
        bus = null;
        return;
      }
      if (!bus) {
        bus = ctx.createGain();
        bus.gain.value = 0.21;
        bus.connect(ctx.destination);
      }
      if (ctx.state !== 'running') ctx.resume()?.catch(() => {});
    } catch (_) { on = false; }
  }

  function play(name) {
    if (!on || !bus || !noise || ctx.state === 'closed') return;
    const now = ctx.currentTime;
    // Sweep a sinusoidal thump or filtered noise burst down to silence.
    function pulse(delay, seconds, hz, endHz, level, filterType) {
      const t = now + delay;
      const source = filterType ? ctx.createBufferSource() : ctx.createOscillator();
      const env = ctx.createGain();
      let node = source;
      if (filterType) {
        source.buffer = noise;
        node = ctx.createBiquadFilter();
        node.type = filterType;
        source.connect(node);
      }
      node.frequency.setValueAtTime(hz, t);
      node.frequency.exponentialRampToValueAtTime(endHz, t + seconds);
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(level, t + Math.min(0.006, seconds / 8));
      env.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
      node.connect(env);
      env.connect(bus);
      if (filterType) source.start(t, Math.random() * (1 - seconds));
      else source.start(t);
      source.stop(t + seconds);
    }
    function puff(delay, duration, f, level) {
      pulse(delay, duration, f, f * 0.18, level, 'lowpass');
    }
    function blast(t, strength) {
      pulse(t, 0.32, 158, 40, 0.64 * strength);
      puff(t, 0.59, 3250, 1.4 * strength);
      puff(t + 0.038, 0.68, 900, 0.95 * strength);
    }
    switch (name) {
      case 'click': pulse(0, 0.052, 940, 330, 0.45); break;
      case 'walk':
        puff(0, 0.12, 2000, 0.66);
        puff(0.103, 0.12, 1450, 0.74);
        break;
      case 'tread':
        for (let i = 0; i < 4; i++) {
          pulse(i * 0.055, 0.08, 162, 89, 0.32);
          puff(i * 0.055, 0.065, 2700, 0.42);
        }
        break;
      case 'rifle':
        for (let i = 0; i < 3; i++) {
          puff(i * 0.074, 0.145, 6700, 0.79);
          pulse(i * 0.074, 0.115, 260, 72, 0.4);
        }
        break;
      case 'tank': blast(0, 0.78); break;
      case 'rocket':
        puff(0, 0.18, 2400, 1.1);
        pulse(0.02, 0.6, 1500, 6000, 1.1, 'bandpass');
        break;
      case 'gun': blast(0, 0.92); pulse(0.055, 0.4, 880, 180, 0.19); break;
      case 'hit': puff(0, 0.19, 4900, 0.88); pulse(0, 0.16, 230, 85, 0.49); break;
      case 'boom': blast(0, 1); puff(0.12, 0.7, 1560, 0.84); break;
      case 'flag':
        for (let i = 0; i < 3; i++) puff(i * 0.083, 0.16, 3200 - i * 480, 0.6);
        pulse(0.18, 0.18, 550, 1450, 0.32);
        break;
      case 'recruit':
        pulse(0, 0.15, 136, 65, 0.54);
        pulse(0.065, 0.17, 360, 1320, 0.39);
        break;
      case 'undo': pulse(0, 0.17, 950, 215, 0.31); break;
      case 'victory':
        for (const t of [0, 0.24, 0.56]) {
          pulse(t, 0.28, 575 + Math.random() * 400, 2650, 0.24);
          blast(t + 0.19, 0.55);
          for (let j = 0; j < 9; j++) puff(t + 0.23 + Math.random() * 0.38, 0.065, 7700, 0.35);
        }
        break;
      case 'defeat': pulse(0, 0.78, 270, 48, 0.48); puff(0, 0.81, 1170, 0.65); break;
    }
  }
  return {enable, play};
})();
