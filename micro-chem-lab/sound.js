// Short, locally synthesized laboratory foley. No recordings or network requests.
(() => {
  'use strict';
  const rate = 24000, tau = 2 * Math.PI;
  const rand = (a, b) => a + Math.random() * (b - a);
  const specs = {
    // Duration, peak 40 ms RMS, peak amplitude
    drop: [0.28, .062, .26], pour: [1.10, .057, .31],
    stir: [1.45, .05, .24], bubbles: [1.8, .047, .23],
    metal: [.5, .055, .245], click: [.08, .036, .15],
    win: [1.0, .061, .25], heat: [1.55, .037, .17],
    wait: [.6, .035, .17], solid: [.65, .043, .20]
  };
  let context, master, muted = false;
  const buffers = new Map(), active = new Map();

  function render(name) {
    const [duration, loudness, peak] = specs[name];
    const count = Math.round(rate * duration);
    const buffer = context.createBuffer(1, count, rate);
    const data = buffer.getChannelData(0);

    // Damped mode of a resonant object, with optional upward bubble chirp.
    function ring(t, hz, life, level, glide = 0, attack = .001) {
      const first = Math.round(t * rate);
      const end = Math.min(count, first + Math.ceil(6 * life * rate));
      const decay = Math.exp(-1 / (life * rate));
      const omega = tau * hz / rate;
      let envelope = level, phase = 0;
      for (let i = first; i < end; ++i) {
        const age = (i - first) / rate;
        phase += omega * (1 + glide * age / (life + age));
        data[i] += Math.sin(phase) * envelope * Math.min(1, age / attack);
        envelope *= decay;
      }
    }

    // Damped, noise-excited bands for liquid motion, friction and little impacts.
    function noise(t, length, hz, width, level, rise = .1, fall = .38) {
      const first = Math.round(t * rate), span = Math.round(length * rate);
      const end = Math.min(count, first + span);
      const loss = Math.exp(-Math.PI * width / rate);
      const c = loss * Math.cos(tau * hz / rate), s = loss * Math.sin(tau * hz / rate);
      const amplitude = level * Math.sqrt(6 * (1 - loss * loss));
      let x = 0, y = 0;
      for (let i = first; i < end; ++i) {
        const u = (i - first) / span;
        const prev = x;
        x = c * x - s * y + Math.random() * 2 - 1;
        y = s * prev + c * y;
        data[i] += y * amplitude * Math.min(1, u / rise, (1 - u) / fall);
      }
    }
    function pop(t, hz, level) {
      ring(t, hz, rand(.006, .015), level, rand(.45, 1.25));
      ring(t + .0015, hz * 2.02, .004, level * .21, .45);
      noise(t, .016, 1900, 1400, level * .084, .07, .93);
    }
    function glass(t, force, pitch = 1, sustain = 1) {
      // Non-harmonic modes, excited by the same brief contact.
      ring(t, 1071 * pitch, .074 * sustain, force);
      ring(t, 1967 * pitch, .046 * sustain, .55 * force);
      ring(t, 3179 * pitch, .035 * sustain, .27 * force);
      ring(t, 449 * pitch, .013, .46 * force);
      noise(t, .019, 2450, 1950, .18 * force, .035, .965);
    }
    switch (name) {
      case 'click':
        noise(0, .022, 940, 640, .18, .05, .94);
        ring(0, 495, .008, .71, -.47);
        ring(.008, 1288, .004, .24);
        break;
      case 'drop':
        noise(0, .066, 410, 430, .22, .04, .96);
        pop(.008, rand(480, 590), .95);
        pop(.043, rand(890, 1210), .47);
        pop(.097, rand(1210, 1570), .22);
        ring(.012, 917, .045, .058);
        break;
      case 'pour':
        noise(.015, .89, 400, 395, .12);
        noise(.04, .88, 1590, 960, .054);
        noise(.032, .89, 3200, 2000, .023);
        for (let t = .015; t < .845; t += rand(.003, .014)) {
          pop(t, rand(300, 970) * (.83 + .51 * t), rand(.08, .35) * Math.min(1, (.9 - t) * 5));
        }
        pop(.875, 638, .36);
        pop(.96, 985, .22);
        break;
      case 'stir':
        for (let j = 0; j < 4; ++j) {
          const t = j * .295;
          noise(t, .44, 460, 265, .12, .42, .55);
          noise(t + .07, .28, 1100, 810, .043, .48, .5);
          for (let k = 0; k < 8; k++) pop(t + rand(.11, .27), rand(340, 840), rand(.08, .19));
          glass(t + rand(.05, .12), rand(.32, .47), .92, .62);
        }
        glass(1.137, .46, .92, .72);
        break;
      case 'bubbles':
        noise(0, 1.68, 2040, 1400, .056, .09, .58);
        noise(0, 1.72, 3980, 1900, .027, .08, .56);
        noise(.02, 1.56, 545, 410, .057);
        for (let t = 0; t < 1.68; t += rand(.002, .014) * (1 + t * t)) {
          pop(t, rand(420, 2110), rand(.085, .34) * Math.min(1, 1.91 - t));
        }
        break;
      case 'metal':
        noise(0, .072, 540, 390, .23, .07, .91);
        pop(.009, 447, .47);
        glass(.043, .71, .83);
        ring(.043, 2472, .09, .38);
        ring(.043, 3930, .058, .14);
        glass(.129, .34, .83, .62);
        noise(.141, .14, 1360, 600, .025);
        break;
      case 'win':
        glass(.002, .88, 1.06, 2.13);
        glass(.009, .83, 1.092, 1.91);
        glass(.07, .14, 1.06);
        break;
      case 'heat':
        noise(.01, 1.51, 270, 235, .16, .38, .41);
        noise(.1, 1.37, 1730, 1000, .045, .47, .4);
        noise(.19, 1.23, 3290, 1620, .025, .47, .43);
        break;
      case 'wait':
        noise(0, .55, 430, 310, .17, .29, .71);
        noise(.05, .43, 1420, 740, .041, .28, .72);
        break;
      case 'solid':
        noise(0, .49, 1540, 910, .087, .21, .54);
        noise(.02, .47, 660, 420, .079);
        for (let i = 0; i < 72; i++) {
          const t = rand(.02, .46);
          noise(t, .015, rand(900, 3400), 900, rand(.03, .15), .12, .86);
          ring(t, rand(800, 1320), .009, rand(.033, .16));
        }
        break;
    }

    // Keep irregular impacts in check and smooth the buffer boundaries.
    const windowSize = Math.round(rate * .04), fade = Math.round(rate * .024);
    let sum = 0, top = 0, rms = 0;
    for (let i = 0; i < count; ++i) {
      data[i] *= Math.min(1, i / 12, (count - 1 - i) / fade);
      sum += data[i] ** 2;
      if (i >= windowSize) sum -= data[i - windowSize] ** 2;
      rms = Math.max(rms, sum);
      top = Math.max(top, Math.abs(data[i]));
    }
    const gain = Math.min(peak / top, loudness / Math.sqrt(rms / windowSize));
    for (let i = 0; i < count; ++i) data[i] *= gain;
    return buffer;
  }

  // Warm one effect per idle period so the first pour won't delay the animation.
  function prime(remaining = 24) {
    if (remaining <= 0 || muted || !master || !window.requestIdleCallback || context.state === 'closed') return;
    const next = Object.keys(specs).find(key => !buffers.has(key));
    if (!next) return;
    window.requestIdleCallback(deadline => {
      if (!muted && context.state === 'running' && deadline.timeRemaining() > 16 && !buffers.has(next)) {
        buffers.set(next, render(next));
      }
      if (!muted && context.state === 'running') prime(remaining - 1);
    });
  }
  function unlock() {
    if (muted) return;
    try {
      if (!context || context.state === 'closed') {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        context = new Audio();
        master = context.createGain();
        master.connect(context.destination);
        buffers.clear();
        active.clear();
        prime();
      }
      if (context.state !== 'running') context.resume()?.catch(() => {});
    } catch (_) { /* A restricted browser can still run a silent simulation. */ }
  }
  function stop(entry) {
    const t = context.currentTime;
    entry.volume.gain.setTargetAtTime(0, t, .004);
    entry.node.stop(t + .022);
  }
  function play(name) {
    if (muted || !master || !Object.prototype.hasOwnProperty.call(specs, name)) return;
    if (context.state !== 'running' && context.state !== 'suspended') return;
    if (!buffers.has(name)) buffers.set(name, render(name));
    if (active.has(name)) stop(active.get(name));
    if (active.size >= 4) {
      const key = active.keys().next().value;
      stop(active.get(key));
      active.delete(key);
    }
    const node = context.createBufferSource(), volume = context.createGain();
    node.buffer = buffers.get(name);
    node.playbackRate.value = rand(.975, 1.025);
    node.connect(volume);
    volume.connect(master);
    const entry = {node, volume};
    node.onended = () => {
      node.disconnect();
      volume.disconnect();
      if (active.get(name) === entry) active.delete(name);
    };
    active.set(name, entry);
    node.start();
  }
  function mute(value) {
    muted = !!value;
    if (!master || context.state === 'closed') return;
    if (muted) {
      for (const entry of active.values()) stop(entry);
      active.clear();
    }
    master.gain.setTargetAtTime(muted ? 0 : 1, context.currentTime, .004);
  }
  window.Foley = {unlock, play, mute};
})();
