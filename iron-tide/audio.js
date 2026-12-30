// Short, procedurally synthesized foley for the controls, radio and weapons.
let ctx, master, noise, enabled = false;
const cooldown = Object.create(null);
let nextShot = 0;

export function enableSound(on) {
  enabled = Boolean(on);
  if (!enabled && !ctx) return;
  try {
    if (!ctx || ctx.state === 'closed') {
      const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Context) return;
      ctx = new Context({ latencyHint: 'interactive' });
      master = ctx.createGain();
      master.gain.value = 0;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -13;
      limiter.knee.value = 9;
      limiter.ratio.value = 9;
      limiter.attack.value = .002;
      limiter.release.value = .19;
      master.connect(limiter);
      limiter.connect(ctx.destination);
      // One reusable random source, independently offset for every impact.
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i=0; i<data.length; i++) data[i] = Math.random() * 2 - 1;
      nextShot = 0;
      for (const k in cooldown) delete cooldown[k];
    }
    if (enabled && ctx.state !== 'running') ctx.resume().catch(() => {});
    master.gain.setTargetAtTime(enabled ? .68 : 0, ctx.currentTime, .008);
  } catch {
    // Muted browsers still support all gameplay.
    enabled = false;
  }
}

const gaps = {
  tap:.045, select:.07, order:.08, attack:.09, place:.12, ready:.23, income:.3,
  fail:.22, start:.5, victory:1, defeat:1, boom:.13, tank:.12, jeep:.15,
  rifle:.11, rocket:.18, arty:.23, turret:.14
};
const guns = new Set(['tank','rifle','jeep','rocket','arty','turret']);

export function sound(kind, volume=1) {
  if (!enabled || !ctx || ctx.state !== 'running' || !Object.hasOwn(gaps, kind)) return;
  const t = ctx.currentTime, vol = Math.min(1, volume);
  if (!(vol > 0) || t < (cooldown[kind] || 0)) return;
  if (guns.has(kind)) {
    if (t < nextShot) return;
    nextShot = t + .052;
  }
  cooldown[kind] = t + gaps[kind];
  const pitch = .93 + Math.random() * .14;
  // Each transient owns a finite source; the gain fades to silence before stop.
  function hit(type, delay, duration, amp, hi, lo, attack=.002, q=.75) {
    const start = t + delay, end = start + duration;
    const envelope = ctx.createGain(), gain = envelope.gain;
    gain.setValueAtTime(0, start);
    gain.linearRampToValueAtTime(amp * vol, start + attack);
    gain.exponentialRampToValueAtTime(.00001, end);
    envelope.connect(master);
    const random = type === 'lowpass' || type === 'bandpass';
    const src = random ? ctx.createBufferSource() : ctx.createOscillator();
    let node = src;
    if (random) {
      src.buffer = noise;
      node = ctx.createBiquadFilter();
      node.Q.value = q;
      src.connect(node);
    }
    node.type = type;
    node.frequency.setValueAtTime(hi, start);
    node.frequency.exponentialRampToValueAtTime(lo, end);
    node.connect(envelope);
    if (random) src.start(start, Math.random() * .5);
    else src.start(start);
    src.stop(end + .005);
  }
  const air = (...args) => hit('bandpass', ...args);
  const dusk = (...args) => hit('lowpass', ...args);
  const body = (...args) => hit('sine', ...args);
  const steel = (delay, amp=1) => {
    air(delay,.055,.31*amp,4200,1800);
    body(delay,.05,.095*amp,1260,750);
    body(delay+.006,.073,.038*amp,2277,2232);
  };
  const radio = (delay, a, b) => {
    air(delay,.106,.14,3100,1400);
    hit('triangle',delay+.008,.124,.105,a,b,.009);
    air(delay+.07,.06,.08,1900,2300);
  };
  const thump = (delay, amp=1) => {
    dusk(delay,.195,.45*amp,1200,100);
    body(delay,.18,.24*amp,260,56);
  };
  switch(kind) {
    case 'tap': steel(0,.61); break;
    case 'select': radio(0,1050,1770); break;
    case 'order': radio(0,780,1240); steel(.082,.35); break;
    case 'attack': radio(0,1310,610); steel(.091,.81); break;
    case 'place': thump(0); steel(.067); steel(.143,.48); break;
    case 'ready': steel(0,.76); radio(.063,820,1820); break;
    case 'income': steel(0,.45); body(.019,.14,.05,2400,2360); break;
    case 'fail': hit('triangle',0,.27,.13,313,100); air(0,.17,.075,1100,870); break;
    case 'start':
      air(0,.55,.3,430,3250,.16); thump(.16); steel(.205); radio(.33,1280,725); break;
    case 'victory':
      dusk(0,1.07,.46,530,4300,.28); thump(.25); steel(.3); radio(.53,680,1820); break;
    case 'defeat':
      dusk(0,1.3,.64,1250,130,.025); body(.01,.9,.24,132,32);
      hit('triangle',.19,.74,.083,325,75,.055); break;
    case 'rifle':
    case 'jeep': {
      const heavy = kind === 'jeep';
      for (let i=0; i<(heavy?3:2); i++) {
        const d = i*(heavy?.071:.058);
        air(d,.11,.385,3550*pitch,800);
        dusk(d,.17,heavy?.33:.235,2400*pitch,190);
        body(d,.095,.102,(heavy?293:425)*pitch,108);
      }
      break;
    }
    case 'rocket':
      thump(0,.64); air(.014,.56,.34,830,3500,.055); dusk(.018,.43,.33,1450,340,.015); break;
    case 'boom':
      air(0,.32,.54,2100*pitch,190);
      dusk(.006,1.1,1.04,1470*pitch,120,.013);
      body(.005,.57,.39,130*pitch,34,.008);
      dusk(.113,.83,.62,510,75,.024);
      air(.136,.41,.09,3400,1530,.012); break;
    default: {
      const size = kind==='arty' ? 1.27 : kind==='tank' ? 1 : .8;
      air(0,.145,.48,3410*pitch,700);
      dusk(.004,.53*size,.8,2350*pitch,106);
      body(.002,.33*size,.335,191*pitch/size,47);
      air(.077,.36*size,.224,860,295,.009);
      steel(.096,.27); break;
    }
  }
}
