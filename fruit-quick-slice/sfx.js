// Short synthesized effects. Call unlock() from a pointer or key gesture.
const SFX = (() => {
  let ctx, bus, hiss, enabled = true;
  const last = Object.create(null);
  const limits = { swipe: .105, slice: .015, throw: .07, combo: .06, tick: .09 };
  const vary = () => .93 + Math.random() * .14;

  function unlock() {
    if (!enabled) return;
    try {
      if (!ctx || ctx.state === 'closed') {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        ctx = new Audio({ latencyHint: 'interactive' });
        bus = ctx.createGain();
        bus.gain.value = .64;
        bus.connect(ctx.destination);
        hiss = ctx.createBuffer(1, Math.ceil(.65 * ctx.sampleRate), ctx.sampleRate);
        const data = hiss.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        for (const key in last) delete last[key];
        // Prime the output even when the first gesture has no sound.
        const pulse = ctx.createBufferSource();
        pulse.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
        pulse.connect(bus);
        pulse.start();
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    } catch (_) { ctx = null; }
  }

  function setEnabled(value) {
    enabled = !!value;
    if (!ctx || ctx.state === 'closed') return;
    bus.gain.setTargetAtTime(enabled ? .64 : 0, ctx.currentTime, .006);
  }

  function play(type, count = 1) {
    if (!enabled) return;
    if (!ctx || ctx.state === 'closed') unlock();
    if (!ctx || ctx.state === 'interrupted') return;
    const t = ctx.currentTime;
    if (t - last[type] < (limits[type] || .035)) return;
    last[type] = t;

    // Sweep a pitched voice or a band of noise through a short envelope.
    function voice(wave, from, to, level, dur, delay = 0, rise = .004) {
      const a = t + delay, b = a + dur;
      const noise = wave === 'bandpass' || wave === 'lowpass';
      const src = noise ? ctx.createBufferSource() : ctx.createOscillator();
      const filter = noise ? ctx.createBiquadFilter() : src;
      if (noise) {
        src.buffer = hiss;
        src.connect(filter);
        filter.Q.value = .8;
      }
      filter.type = wave;
      filter.frequency.setValueAtTime(from, a);
      filter.frequency.exponentialRampToValueAtTime(to, b);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, a);
      env.gain.linearRampToValueAtTime(level, a + rise);
      env.gain.exponentialRampToValueAtTime(.0001, b);
      filter.connect(env);
      env.connect(bus);
      if (noise) src.start(a, Math.random() * .11);
      else src.start(a);
      src.stop(b + .003);
    }

    const p = Math.min(1.45, 1 + .052 * (Math.max(1, Number(count) || 1) - 1));
    const k = vary();
    switch (type) {
      case 'tap':
        voice('sine', 520, 290, .16, .08);
        break;
      case 'start':
        voice('triangle', 240, 940, .15, .24, 0, .018);
        voice('sine', 710, 1250, .11, .17, .085);
        break;
      case 'throw':
        voice('bandpass', 300, 1450, .16, .26, 0, .06);
        voice('sine', 165 * k, 520 * k, .08, .23, .01, .022);
        break;
      case 'swipe':
        voice('bandpass', 2550 * k, 560, .14, .18, 0, .036);
        break;
      case 'slice': {
        const pitch = p * k;
        voice('bandpass', 5100 * k, 850, .24, .14, 0, .009);
        voice('lowpass', 1950, 290, .29, .17, .015);
        voice('sine', 295 * pitch, 96 * pitch, .24, .125, .005);
        voice('sine', 520 * pitch, 1030 * pitch, .105, .084, .027);
        voice('sine', 790 * vary(), 1320, .057, .075, .071);
        break;
      }
      case 'combo':
        voice('triangle', 570 * p, 940 * p, .115, .115);
        voice('sine', 1120 * p, 1200 * p, .086, .25, .049);
        break;
      case 'miss':
        voice('triangle', 320, 105, .15, .28, 0, .012);
        break;
      case 'bomb':
        voice('lowpass', 2400, 140, .49, .51);
        voice('sine', 178, 42, .36, .44);
        voice('bandpass', 480, 160, .31, .41, .08);
        break;
      case 'over':
        voice('triangle', 470, 112, .135, .52, 0, .018);
        voice('sine', 255, 84, .15, .42, .15, .024);
        break;
      case 'record':
      case 'freeze':
        voice('bandpass', 800, 5100, .15, .42, 0, .08);
        for (let i = 0; i < 6; i++) {
          const f = (type === 'freeze' ? 1980 - i * 205 : 760 + i * 225) * vary();
          voice('sine', f, f * 1.04, .078, .29, i * .055);
        }
        break;
      case 'tick':
        voice('sine', 890, 755, .1, .075);
    }
  }
  return { unlock, setEnabled, play };
})();
