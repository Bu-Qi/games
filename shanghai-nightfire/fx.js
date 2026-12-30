// Local one-shot sound bank. Synthesized once per cue, then played at varying speeds.
(() => {
  'use strict';
  let ctx, master, bus, muted = false;
  const bank = new Map(), voices = new Set(), last = new Map();
  const rate = 24000, tau = 2 * Math.PI;

  function unlock() {
    try {
      if (!ctx || ctx.state === 'closed') {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        ctx = new Audio();
        last.clear(); voices.clear(); bank.clear();
        master = ctx.createGain();
        master.gain.value = muted ? 0 : .68;
        master.connect(ctx.destination);
        bus = ctx.createDynamicsCompressor();
        bus.threshold.value = -11;
        bus.knee.value = 8;
        bus.ratio.value = 10;
        bus.attack.value = .002;
        bus.release.value = .13;
        bus.connect(master);
      }
      if (ctx.state !== 'running' && ctx.resume) {
        const pending = ctx.resume();
        if (pending) pending.catch(() => {});
      }
    } catch (_) { ctx = null; }
  }
  function mute(flag) {
    muted = !!flag;
    if (!master || !ctx) return;
    try {
      master.gain.setTargetAtTime(muted ? 0 : .68, ctx.currentTime, .004);
      if (muted) {
        for (const node of voices) node.stop(ctx.currentTime + .018);
        voices.clear(); last.clear();
      }
    } catch (_) {}
  }

  function render(name) {
    const data = new Float32Array(rate * 2);
    let end = 0, level = 1;
    // Exponential envelope with a short attack and a final de-click ramp.
    function layer(t, d, amp, sample, attack = .001) {
      const i = Math.round(t * rate), n = Math.ceil(d * rate);
      end = Math.max(end, i + n);
      const fade = Math.exp(-5 / n);
      for (let k = 0; k < n; k++, amp *= fade) {
        data[i + k] += amp * sample(k) * Math.min(1, k / (attack * rate), (n - k) / 24);
      }
    }
    function tone(t, d, a, from, to = from) {
      let phase = 0, delta = tau * from / rate;
      const slope = Math.pow(to / from, 1 / (d * rate));
      layer(t, d, a, () => {
        phase += delta; delta *= slope;
        return Math.sin(phase);
      });
    }
    // Difference of two low-pass filters keeps each noise layer in its own band.
    function hiss(t, d, a, lo, hi, attack) {
      const l = 1 - Math.exp(-tau * lo / rate), h = 1 - Math.exp(-tau * hi / rate);
      let slow = 0, fast = 0;
      layer(t, d, a * Math.sqrt(3 / (h - l)), () => {
        const v = Math.random() * 2 - 1;
        fast += h * (v - fast); slow += l * (v - slow);
        return fast - slow;
      }, attack);
    }
    function metal(t, a, pitch) {
      hiss(t, .044, a, 1100, 8100, .0003);
      tone(t, .05, a, pitch, pitch * .74);
      tone(t + .001, .092, a * .32, pitch * 3.84);
    }
    function blast(a, pitch, decay) {
      hiss(0, .053 * decay, .58 * a, 720, 9900, .0003);
      hiss(.003, .18 * decay, .52 * a, 130, 1780);
      tone(.001, .13 * decay, .69 * a, pitch, 45);
      hiss(.012, .32 * decay, .38 * a, 38, 420);
      // Short street reflections followed by a diffuse tail.
      for (const [t, vol] of [[.072, .155], [.124, .102], [.203, .061]]) {
        hiss(t, .124 * decay, a * vol, 260, 2850, .004);
      }
      hiss(.06, .69 * decay, .09 * a, 96, 1080, .018);
    }

    switch (name) {
      case 'pistol':
        blast(1, 173, 1); metal(.035, .22, 861); metal(.196, .085, 2190); break;
      case 'smg':
        blast(.76, 198, .62); metal(.027, .2, 620); level = .89; break;
      case 'rifle':
        blast(1.16, 136, 1.49); hiss(0, .084, .7, 1800, 9300);
        hiss(.185, .75, .22, 56, 550); metal(.34, .17, 528); metal(.47, .21, 790); break;
      case 'enemy':
        hiss(0, .08, .37, 410, 4300); hiss(.008, .45, .23, 155, 1020);
        tone(0, .105, .28, 265, 106); hiss(.135, .37, .1, 180, 1800); level = .75; break;
      case 'boom':
        blast(1.24, 111, 1.68); tone(.036, .76, .82, 86, 30);
        hiss(.031, 1.75, .65, 28, 380); hiss(.083, 1.35, .19, 350, 3210);
        for (let i = 1; i < 11; i++) metal(.06 + i * .078 + Math.random() * .045, .15 / Math.sqrt(i), 340 + Math.random() * 1520);
        break;
      case 'empty': metal(0, .31, 1140); metal(.031, .13, 780); break;
      case 'reload':
        metal(0, .33, 680); hiss(.043, .21, .13, 560, 3800, .023);
        metal(.22, .22, 1440); metal(.368, .41, 482); metal(.411, .25, 870);
        hiss(.49, .17, .17, 720, 4900, .032); metal(.582, .46, 660); break;
      case 'switch':
        hiss(0, .28, .19, 170, 1860, .037); metal(.114, .33, 795); metal(.148, .22, 562); break;
      case 'hit':
        hiss(.015, .085, .33, 510, 4900); tone(.021, .058, .35, 860, 352); break;
      case 'head':
        metal(.016, .36, 1540); tone(.028, .29, .29, 2210, 2174);
        tone(.028, .17, .15, 3720); hiss(.026, .14, .19, 870, 6800); break;
      case 'hurt':
        tone(0, .32, .65, 145, 39); hiss(0, .255, .54, 100, 1260);
        tone(.146, .23, .39, 96, 52); hiss(.045, .65, .12, 840, 3900); break;
      case 'cover':
        hiss(0, .39, .24, 70, 1210, .045); tone(.085, .135, .32, 165, 64); break;
      case 'heal':
        hiss(0, .34, .085, 590, 6100, .032); tone(.036, .31, .23, 665, 1490); break;
      case 'warn': tone(0, .16, .195, 1290, 1260); tone(0, .15, .083, 1480); break;
      case 'click': metal(0, .16, 1170); break;
      case 'start':
        metal(0, .36, 808); metal(.084, .47, 497); hiss(.088, .58, .21, 66, 980);
        tone(.081, .42, .49, 116, 43); break;
      case 'win':
        hiss(0, .8, .21, 450, 7300, .063); tone(.07, .63, .42, 162, 54);
        tone(.075, .95, .22, 986); tone(.075, .68, .12, 2521); break;
      case 'loss':
        hiss(.012, 1.13, .26, 38, 820); tone(0, 1.41, .49, 125, 25);
        tone(.01, 1.26, .17, 132, 23); break;
      default: return null;
    }
    const buffer = ctx.createBuffer(1, end, rate), pcm = buffer.getChannelData(0);
    for (let i = 0; i < end; i++) pcm[i] = .91 * Math.tanh(data[i] * level);
    bank.set(name, buffer);
    return buffer;
  }

  function play(name) {
    if (muted || !ctx || !bus) return;
    try {
      const now = ctx.currentTime;
      if (voices.size >= 32 || now - (last.get(name) ?? -1) < (name === 'warn' ? .31 : .035)) return;
      const cue = bank.get(name) || render(name);
      if (!cue) return;
      const node = ctx.createBufferSource();
      node.buffer = cue;
      node.playbackRate.value = .965 + Math.random() * .07;
      node.connect(bus);
      node.onended = () => { voices.delete(node); node.disconnect(); };
      node.start();
      voices.add(node);
      last.set(name, now);
    } catch (_) {}
  }
  window.FX = { unlock, mute, play };
})();
