/* 20-bar orchestral loop and isolated effects. Everything plays on one Web Audio clock. */
(() => {
  'use strict';
  const Audio = window.AudioContext || window.webkitAudioContext;
  let ctx, output, bed, samples, pending, armed = false, enabled = true;
  const last = Object.create(null);
  const gap = {click:.045, order:.08, train:.14, build:.18, attack:.15, arrow:.18,
    hit:.13, collapse:.45, frost:.45, heal:.45, level:.35, alert:2, victory:2, defeat:2};

  // Start / duration in seconds in cues.mp3. Each sample has a short silent guard.
  const clips = {
    latch:[0,.18], mallet:[.22,.57], slash:[.83,.26], steel:[1.13,.57],
    ice:[1.74,1.43], crash:[3.21,1.86], bow:[5.11,.55], shimmer:[5.7,1.27],
    blast:[7.01,.68], triumph:[7.73,1.73], gong:[9.5,1.98], bells:[11.52,.63]
  };
  async function fetchSound(file, done) {
    try {
      const response = await fetch(file);
      if (!response.ok) return;
      const data = await response.arrayBuffer();
      ctx.decodeAudioData(data, done, () => {});
    } catch (_) { /* A slow or unavailable audio asset never interrupts the game. */ }
  }
  function init() {
    ctx = new Audio({latencyHint:'interactive'});
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -9;
    limiter.knee.value = 6;
    limiter.ratio.value = 8;
    limiter.attack.value = .003;
    limiter.release.value = .16;
    limiter.connect(ctx.destination);
    output = ctx.createGain();
    output.connect(limiter);
    bed = ctx.createGain();
    bed.connect(output);
    bed.gain.value = .25;
    fetchSound('cues.mp3', buffer => {
      samples = buffer;
      if (pending && performance.now() - pending.at < 260) play(pending.name);
      pending = null;
    });
    fetchSound('score.mp3', buffer => {
      const music = ctx.createBufferSource();
      music.buffer = buffer;
      music.loop = true;
      music.loopEnd = Math.min(50, buffer.duration);
      music.connect(bed);
      const t = ctx.currentTime;
      bed.gain.setValueAtTime(0,t);
      bed.gain.linearRampToValueAtTime(.25,t+1.6);
      music.start();
    });
  }
  function sync() {
    if (!armed || !Audio) return;
    if (!enabled || document.hidden) {
      pending = null;
      if (ctx) {
        output.gain.value = 0;
        if (ctx.state === 'running') ctx.suspend().catch(() => {});
      }
      return;
    }
    if (!ctx) {
      try { init(); } catch (_) { ctx = null; return; }
    }
    output.gain.value = 1;
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  }
  function unlock() {
    armed = true;
    if (!ctx || ctx.state !== 'running') sync();
  }
  function enable(value) {
    enabled = !!value;
    sync();
  }
  function cue(id, volume, speed = 1, delay = 0) {
    const [offset, duration] = clips[id];
    const sound = ctx.createBufferSource();
    const gain = ctx.createGain();
    sound.buffer = samples;
    sound.playbackRate.value = speed;
    gain.gain.value = volume;
    sound.connect(gain);
    gain.connect(output);
    sound.start(ctx.currentTime + delay, offset, duration);
  }
  function play(name) {
    if (!ctx || !enabled || document.hidden || !Object.hasOwnProperty.call(gap, name)) return;
    if (!samples) { pending = {name, at: performance.now()}; return; }
    const now = ctx.currentTime;
    if (now - last[name] < gap[name]) return;
    last[name] = now;
    const pitch = .91 + Math.random() * .18;
    switch(name) {
      case 'click': cue('latch',.28,pitch); break;
      case 'order': cue('latch',.2,.72); cue('slash',.18,1.32); break;
      case 'train': cue('mallet',.28,1.45); cue('steel',.17,1.16,.09); break;
      case 'build': cue('mallet',.46,pitch); cue('mallet',.34,.83,.21); break;
      case 'attack': cue('slash',.27,pitch * .84); break;
      case 'arrow': cue('bow',.13,pitch * .7); cue('slash',.13,pitch * 1.5,.038); break;
      case 'hit': cue('steel',.21,pitch * .8); cue('mallet',.17,pitch); break;
      case 'collapse': cue('crash',.57,pitch); break;
      case 'frost': cue('slash',.32,.58); cue('ice',.49,.86,.07); cue('mallet',.49,.62,.15); break;
      case 'heal': cue('shimmer',.37,.81); cue('bells',.24,1.18,.3); break;
      case 'level': cue('bells',.46,.85); cue('shimmer',.24,1.25,.08); break;
      case 'alert': cue('blast',.38,.72); cue('steel',.26,.5,.18); break;
      case 'victory': case 'defeat': {
        const gain = bed.gain;
        gain.cancelScheduledValues(now);
        gain.setValueAtTime(gain.value, now);
        gain.linearRampToValueAtTime(.05,now+.1);
        gain.linearRampToValueAtTime(.25,now+3.5);
        if (name === 'victory') cue('triumph',.65);
        else cue('gong',.72,.86);
      }
    }
  }
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  // Some mobile browsers grant playback only on release, after pointerdown.
  for (const event of ['pointerup','touchend','keydown']) {
    window.addEventListener(event, () => {
      if (armed && (!ctx || ctx.state !== 'running')) sync();
    }, {capture:true, passive:true});
  }
  window.FX = {unlock, enable, play};
})();
