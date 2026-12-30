// Short, dry transients with baked outdoor reflections. Mono assets are made
// once so a burst of nearby fire only needs one source and one panner per shot.
const SR = 24000, TAU = Math.PI * 2
const clip = (x, a, b) => Math.max(a, Math.min(b, Number.isFinite(x) ? x : 0))
const rand = (a,b) => a + Math.random() * (b-a)
const samples = t => Math.round(t * SR)
const lp = hz => 1 - Math.exp(-TAU*hz/SR)

function buildBank(ctx) {
  const bank = Object.create(null)
  let a
  function begin(sec) { a = new Float32Array(samples(sec)) }
  function save(key, drive=1, far=false) {
    let peak = 0, low = 0
    const b = ctx.createBuffer(1, a.length, SR), data = b.getChannelData(0)
    for(let i=0; i<a.length; i++) {
      const x = a[i]*drive
      low += .3 * (x - low)
      const v = far ? low : x
      data[i] = v / (1+Math.abs(v)) * Math.min(1,(a.length-i)/250)
      peak = Math.max(peak,Math.abs(data[i]))
    }
    for(let i=0; i<data.length; i++) data[i] /= peak || 1
    bank[key] = b
  }
  // Moving average difference, exponential decay and an optional soft onset.
  function noise(t, decay, gain, lo, hi, fade=.00025) {
    let l=0, h=0, amp=gain, f=1
    const L=lp(lo), H=lp(hi), d=Math.exp(-1/(SR*decay)), u=Math.exp(-1/(SR*fade))
    const end=Math.min(a.length,samples(t+decay*7))
    for(let i=samples(t); i<end; i++) {
      h += H*(Math.random()*2-1-h)
      l += L*(h-l)
      a[i] += (h-l)*amp*(1-f)
      amp*=d; f*=u
    }
  }
  function knock(t, decay, gain, startHz, endHz=startHz) {
    const d=Math.exp(-1/(SR*decay)), end=Math.min(a.length,samples(t+decay*7))
    let p=0, e=1
    for(let i=samples(t); i<end; i++) {
      p += TAU*(endHz+(startHz-endHz)*e*e)/SR
      a[i] += Math.sin(p)*e*gain
      e *= d
    }
  }
  function echo(t, length, gain, cutoff) {
    const delay=samples(t), end=Math.min(samples(length), a.length-delay), k=lp(cutoff)
    let y=0
    for(let i=0; i<end; i++) {
      y+=k*(a[i]-y)
      a[i+delay]+=gain*y*Math.min(1,(end-i)/350)
    }
  }
  function bolt(t, gain=1) {
    noise(t,.006,1.4*gain,800,10500)
    knock(t,.009,.30*gain,740,630)
    knock(t,.016,.2*gain,2720)
    noise(t+.019,.023,.55*gain,700,5200)
    knock(t+.048,.008,.44*gain,410,290)
    noise(t+.048,.009,.95*gain,1000,8600)
  }
  for (let w=0;w<2;w++) {
    const len = w ? .65 : 1.08
    begin(len)
    // Pressure front, high crack, powder report and lower air column.
    knock(0,.005,1.4,1150,180)
    noise(0,.007,4.5,980,10700,.00006)
    noise(.002,w?.024:.045,3.8,210,4100)
    knock(.004,w?.035:.059,1.25,w?225:182,w?87:66)
    noise(.006,w?.047:.083,5,48,840)
    noise(.032,w?.095:.17,2.1,140,1900,.015)
    noise(.05,w?.10:.20,2.25,55,450,.02)
    echo(.068,.075,.22,3100)
    echo(.146,.12,.14,1700)
    echo(.248,.16,.09,920)
    save('far'+w,1.25,true)
    if (!w) {
      bolt(.295,.41)
      noise(.37,.045,.2,700,7500)
      bolt(.511,.34)
    } else bolt(.053,.22)
    save('shot'+w,1.1)
    begin(1.4)
    bolt(.005,.7)
    noise(.13,.15,.35,160,3050,.06)
    if (w) {
      knock(.28,.026,.65,240,130)
      bolt(.31,.55)
      noise(.61,.057,.63,420,6400)
      knock(.75,.028,.85,335,110)
      bolt(.76)
    } else {
      for (let n=0;n<4;n++) {
        const t=.26+.155*n
        noise(t,.03,.36,770,8000)
        knock(t+.02,.022,.22,3280+n*52)
        bolt(t+.032,.48)
      }
    }
    bolt(.98,.84)
    knock(1.02,.029,.45,240,120)
    save('reload'+w)
  }
  begin(2.3)
  noise(0,.02,3.2,800,8400)
  noise(.003,.12,4.2,110,2200)
  knock(.005,.18,1.3,138,38)
  noise(.03,.38,6.5,32,340,.02)
  noise(.2,.35,1.3,180,1350,.07)
  echo(.18,.38,.29,970)
  echo(.43,.55,.17,580)
  for(let i=0;i<28;i++) noise(rand(.11,1.15),.009,rand(.03,.28),1300,6500)
  save('rumble',1,true); save('boom',1.2)

  for(let n=0;n<3;n++) {
    begin(.29)
    knock(.008,.035,.65,rand(110,145),58)
    noise(0,.041,2,85,910,.005)
    noise(.046,.046,.55,870,6700,.011)
    for(let j=0;j<16;j++) noise(rand(.02,.136),.006,rand(.05,.26),900,8000)
    save('step'+n)
  }
  begin(.33)
  noise(0,.021,1.25,480,7500)
  knock(0,.014,.74,430,205)
  knock(.015,.022,.13,1870)
  save('hit')
  noise(.038,.03,.64,1800,8700)
  knock(.036,.065,.29,2480)
  knock(.036,.042,.28,3520)
  save('kill')
  begin(.76)
  noise(0,.074,2,45,1400)
  knock(.003,.09,.89,185,50)
  noise(.1,.13,.63,270,2600,.068)
  knock(.25,.075,.56,98,46)
  save('hurt')
  begin(.12)
  bolt(0,.7)
  save('click')
  // Short, fluttering field-whistle signal.
  begin(.4)
  noise(.002,.1,.49,1300,6200,.012)
  for(let i=0;i<samples(.29);i++) {
    const t=i/SR
    const air=Math.min(1,t*45,(.29-t)*9)
    a[i]+=.42*air*(.8+.2*Math.sin(TAU*42*t))*Math.sin(TAU*(2200*t+80*t*t)+.6*Math.sin(179*t))
  }
  echo(.078,.3,.15,4000)
  save('order')

  // Two seamless wind beds with independently drifting gusts.
  const wind=ctx.createBuffer(2,samples(8),SR)
  for(let c=0;c<2;c++) {
    const b=wind.getChannelData(c)
    let high=0, low=0, gust=0
    for(let i=0;i<b.length+2400;i++) {
      const x = Math.random()*2-1
      high+=.162*(x-high)
      low+=.032*(high-low)
      gust+=.0005*(x-gust)
      const y=(high-low)*(.56+clip(gust*8,-.25,.25)) + .06*high
      const j=i<b.length?i:i-b.length
      if(i<b.length) b[j]=y
      else b[j] += (y-b[j])*(1-j/2400)
    }
  }
  bank.wind=wind
  return bank
}

export class BattleAudio {
  constructor() {
    this.muted=false
    this.paused=false
    this.voices=new Set()
    this.foot=0
  }
  init() {
    try {
      if (!this.ctx) {
        const Context = window.AudioContext || window.webkitAudioContext
        if(!Context) return
        const ctx=this.ctx=new Context({latencyHint:'interactive'})
        this.master=ctx.createGain()
        this.master.gain.value=0
        // Near-linear at normal volumes, with a soft ceiling for overlapping blasts.
        const limiter=ctx.createWaveShaper()
        limiter.curve=Float32Array.from({length:1025},(_,i)=>.95*Math.tanh((i/512-1)*1.72))
        this.master.connect(limiter).connect(ctx.destination)
        this.bank=buildBank(ctx)
        const air=ctx.createBufferSource(), level=ctx.createGain()
        air.buffer=this.bank.wind
        air.loop=true
        level.gain.value=.105
        air.connect(level).connect(this.master)
        air.start()
      }
      if(this.ctx.state!=='running') this.ctx.resume().catch(()=>{})
      this._sync()
    } catch {
      this.bank=null
    }
  }
  mute(value) { this.muted=!!value; this._sync() }
  pause(value) { this.paused=!!value; this._sync() }
  _sync() {
    if(!this.bank) return
    const off=this.muted || this.paused
    this.master.gain.setTargetAtTime(off?0:.69,this.ctx.currentTime,.015)
    if(off) {
      clearTimeout(this.distant)
      this.distant=null
      for(const v of this.voices) v.stop(this.ctx.currentTime+.06)
      this.voices.clear()
    } else if (!this.distant) this._distant()
  }
  _distant() {
    this.distant=setTimeout(()=>{
      if(this.muted||this.paused||!this.bank) return
      if(this.ctx.state==='running') {
        const p=rand(-.88,.88)
        if(Math.random()<.55) this._play('rumble',.075,p,rand(.63,.83))
        else for(let i=0;i<3;i++) this._play('far1',rand(.025,.045),p,rand(.69,.82),i*.117)
      }
      this._distant()
    },rand(4300,9200))
  }
  _play(name, volume, pan=0, rate=1, delay=0) {
    if(!this.bank || this.muted || this.paused || !this.bank[name]) return
    if(this.voices.size>=20 && volume<.21) return
    const ctx=this.ctx, source=ctx.createBufferSource(), level=ctx.createGain()
    source.buffer=this.bank[name]
    source.playbackRate.value=rate
    level.gain.value=volume
    source.connect(level)
    if(pan && ctx.createStereoPanner) {
      const p=ctx.createStereoPanner()
      p.pan.value=clip(pan,-1,1)
      level.connect(p).connect(this.master)
    } else level.connect(this.master)
    this.voices.add(source)
    source.onended=()=>this.voices.delete(source)
    source.start(ctx.currentTime+delay)
  }
  step(speed) {
    this.foot=(this.foot+1)%6
    this._play('step'+this.foot%3,.079+.075*clip(speed,0,1),this.foot%2?.23:-.23,rand(.87,1.1))
  }
  shot(weapon,side,distance=0,pan=0) {
    const w=weapon?1:0, d=clip(distance,0,160)
    if(side==='hero') this._play('shot'+w,w?.63:.84,0,rand(.976,1.025))
    else this._play((d>10?'far':'shot')+w,(side==='enemy'?.43:.31)/(1+d*.066),pan,rand(.91,1.09),d*.0027)
  }
  boom(distance=0,pan=0) {
    const d=clip(distance,0,160)
    this._play(d>25?'rumble':'boom',.95/(1+d*.057),pan,rand(.9,1.04),d*.0027)
  }
  hit(kill) { this._play(kill?'kill':'hit',kill?.39:.28,0,rand(.97,1.04),.055) }
  hurt() { this._play('hurt',.52,0,rand(.91,1.07)) }
  reload(weapon) { this._play('reload'+(weapon?1:0),.32,.14) }
  click() { this._play('click',.19) }
  order() { this._play('order',.143,0,rand(.96,1.01)) }
  win(success) {
    this._play('rumble',.37,0,success?.97:.66)
    if(success) this._play('order',.17,.09,1,.24)
    else this._play('hurt',.36,0,.67,.21)
  }
}
