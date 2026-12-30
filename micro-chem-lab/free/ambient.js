// Laboratory room tone and equipment. The mixer runs only after a user gesture.
(() => {
  'use strict';
  const win = globalThis, doc = document;
  const file = new URL('room.mp3', doc.currentScript?.src || new URL('free/ambient.js',doc.baseURI));
  const rand = (lo,hi) => lo + Math.random() * (hi-lo);
  let audio, master, air, heat, pump, motor, motorGain, room, noise;
  let enabled = true, volume = .55, gesture = false, away = false;
  let hot = 0, cooling = false, spinning = false, lastID, dropTimer, stopTimer;
  const audible = () => enabled && volume > 0 && !doc.hidden && !away;
  function gain(parent, initial = 0) {
    const g = audio.createGain();
    g.gain.value = initial;
    g.connect(parent);
    return g;
  }
  function level(g,value,speed) {
    const t = audio.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setTargetAtTime(value,t,speed);
  }
  function band(hz, q, type = 'bandpass') {
    const filter = audio.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = hz;
    filter.Q.value = q;
    const g = gain(master);
    noise.connect(filter);
    filter.connect(g);
    return g;
  }
  function droplet(after = 0, strength = 1) {
    const t = audio.currentTime + after;
    const osc = audio.createOscillator(), g = gain(master);
    const pitch = rand(440,780);
    osc.frequency.setValueAtTime(pitch,t);
    osc.frequency.exponentialRampToValueAtTime(1.8*pitch,t+.039);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(rand(.024,.047)*strength,t+.0016);
    g.gain.exponentialRampToValueAtTime(.00001,t+.098);
    osc.connect(g);
    osc.start(t);
    osc.stop(t+.1);
    osc.onended = () => { osc.disconnect(); g.disconnect() };
  }
  function rain() {
    dropTimer = 0;
    if (!cooling || !audible()) return;
    if (audio.state === 'running') {
      droplet();
      if (Math.random() < .32) droplet(rand(.045,.14),.45);
    }
    dropTimer = setTimeout(rain,rand(860,2220)/(hot+.45));
  }
  function equipment() {
    level(heat,hot*.104,.46);
    level(pump,cooling ? .059 : 0,.39);
    if (cooling && audible()) {
      if (!dropTimer) dropTimer = setTimeout(rain,rand(330,1050));
    } else { clearTimeout(dropTimer); dropTimer = 0 }
  }
  function addRoomSound(ctx) {
    if (file.protocol === 'file:' || !win.fetch) return;
    fetch(file).then(r => {
      if (!r.ok) throw Error();
      return r.arrayBuffer();
    }).then(bytes => {
      ctx.decodeAudioData(bytes, buf => {
        if (ctx !== audio || ctx.state === 'closed' || buf.duration < 2) return;
        // Hide any encoder padding left by mobile MP3 decoders with a short overlap.
        const n = Math.floor(.13 * buf.sampleRate);
        for (let c=0;c<buf.numberOfChannels;c++) {
          const a = buf.getChannelData(c);
          for (let i=0,j=a.length-n;i<n;i++,j++) {
            const u = i*Math.PI/(2*n);
            a[j] = a[j]*Math.cos(u) + a[i]*Math.sin(u);
          }
        }
        room = ctx.createBufferSource();
        room.buffer = buf;
        room.loop = true;
        room.loopStart = n/buf.sampleRate;
        room.loopEnd = buf.duration;
        const g = gain(master);
        room.connect(g);
        room.start(0,room.loopStart);
        level(g,.335,.65);
        level(air,.027,.55);
      },()=>{});
    }).catch(()=>{}); // Ventilation stays audible even if the room recording is unavailable.
  }
  function build() {
    const AC = win.AudioContext || win.webkitAudioContext;
    if (!AC) return;
    audio = new AC();
    master = gain(audio.destination);
    const samples = audio.createBuffer(1,64000,24000);
    const channel = samples.getChannelData(0);
    for (let i=0;i<channel.length;i++) channel[i] = rand(-1,1);
    noise = audio.createBufferSource();
    noise.buffer = samples;
    noise.loop = true;
    air = band(650,.52,'lowpass');
    air.gain.value = .169;
    heat = band(473,1.37);
    pump = band(1200,1.82);
    noise.start();
    motor = audio.createOscillator();
    motor.frequency.value = 93;
    motorGain = gain(master);
    motor.connect(motorGain);
    motor.start();
    addRoomSound(audio);
    equipment();
  }
  function refresh() {
    try {
      clearTimeout(stopTimer);
      if (!audio || audio.state === 'closed') {
        if (!gesture || !audible()) return;
        build();
      }
      if (!audio || audio.state === 'closed') return;
      if (audible()) {
        if (audio.state !== 'running') audio.resume()?.catch(()=>{});
        level(master,volume,.09);
      } else {
        level(master,0,.01);
        const pause = () => {
          if (!audible()) audio.suspend()?.catch(()=>{});
        };
        if (doc.hidden || away) pause();
        else stopTimer = setTimeout(pause,75);
      }
      equipment();
    } catch (_) { /* Restricted browsers may keep the simulation silent. */ }
  }
  function unlock() {
    gesture = true;
    if (!audio || audio.state !== 'running') refresh();
  }
  function configure(opts = {}) {
    if (opts.enabled != null) enabled = !!opts.enabled;
    if (Number.isFinite(opts.volume)) volume = Math.max(0,Math.min(1,opts.volume));
    refresh();
  }
  function update(vessel, action = '') {
    const gear = vessel?.gear || [];
    const t = vessel?.s?.temp || 25;
    hot = gear.includes('heater') ? Math.max(0,Math.min(1,(t-28)/48)) : 0;
    cooling = gear.includes('condenser') && hot > .25 && vessel?.sys === 'o';
    if (!audio || !master || audio.state === 'closed') return;
    equipment();
    const now = audio.currentTime;
    if (spinning && (!gear.includes('stirrer') || lastID !== vessel?.id || action === 'wait')) {
      level(motorGain,0,.07);
      spinning = false;
    }
    lastID = vessel?.id;
    if (!audible()) return;
    if (action === 'stir' && gear.includes('stirrer')) {
      spinning = true;
      motor.frequency.cancelScheduledValues(now);
      motor.frequency.setTargetAtTime(rand(143,165),now,.26);
      motor.frequency.setTargetAtTime(76,now+2.1,.4);
      level(motorGain,.041,.26);
      motorGain.gain.setTargetAtTime(0,now+2,.28);
    }
    if (action === 'distill') {
      for (let j=0;j<5;j++) droplet(.18 + j*.37 + rand(0,.08));
    }
    if (action === 'dry') {
      level(air,.235,.26);
      air.gain.setTargetAtTime(room ? .027 : .169,now+1,.41);
    }
  }
  doc.addEventListener('visibilitychange',refresh);
  win.addEventListener('pagehide',()=>{away=true; refresh()});
  win.addEventListener('pageshow',()=>{away=false; refresh()});
  win.Ambient = {unlock,configure,update};
})();
