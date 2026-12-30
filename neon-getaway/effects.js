// Continuous vehicle Foley and short, non-musical arcade feedback.
// No audio work or autoplay attempts before an explicit user gesture.
export function makeEffects(){
  let ctx,master,noise,engineA,engineB,road,air,rubber,siren;
  let enabled=false,offTimer,gear=0,lastTick=-10,lastShift=-10,previousCar=false,previousAlert=0;
  const hits=Object.create(null), {sin,min,max,random}=Math;
  function gain(to){
    const amp=ctx.createGain();amp.gain.value=0;amp.connect(to);
    return amp
  }
  function voice(kind,freq,q=0){
    const source=kind==='noise'?ctx.createBufferSource():ctx.createOscillator();
    const amp=gain(master);let pitch;
    if(kind==='noise'){
      source.buffer=noise;source.loop=true;
      const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=q;
      f.frequency.value=freq;pitch=f.frequency;source.connect(f);f.connect(amp)
    }else{
      if(typeof kind==='string')source.type=kind;
      else source.setPeriodicWave(kind);
      pitch=source.frequency;pitch.value=freq;source.connect(amp)
    }
    source.start();
    return (frequency,volume,lag=.055)=>{
      pitch.setTargetAtTime(frequency,ctx.currentTime,lag);
      amp.gain.setTargetAtTime(volume,ctx.currentTime,lag)
    }
  }
  function setup(){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    ctx=new Audio({latencyHint:'interactive'});master=gain(ctx.destination);
    noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=2*random()-1;
    // An uneven pair of exhaust banks. Low harmonics carry the idle, 4th and 6th read on a phone speaker.
    const spectrum=Float32Array.of(0,.64,.89,.24,.52,.15,.33,.12,.12,.073,.051,.025,.015);
    const motor=ctx.createPeriodicWave(new Float32Array(spectrum.length),spectrum);
    engineA=voice(motor,40);engineB=voice(motor,41);
    road=voice('noise',168,.8);air=voice('noise',520,.65);rubber=voice('noise',1300,11);
    siren=voice('sine',700)
  }
  function enable(on){
    enabled=!!on;
    if(!ctx&&enabled){
      try{setup()}catch(_){enabled=false;ctx=null;return}
    }
    if(!ctx)return;
    clearTimeout(offTimer);
    if(on){
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      master.gain.setTargetAtTime(.72,ctx.currentTime,.025)
    }else{
      master.gain.setTargetAtTime(0,ctx.currentTime,.012);
      offTimer=setTimeout(()=>{if(!enabled)ctx.suspend().catch(()=>{})},120)
    }
  }
  document.addEventListener('visibilitychange',()=>{
    if(!enabled||!ctx)return;
    master.gain.setTargetAtTime(document.hidden?0:.72,ctx.currentTime,.03)
  });
  function update(t,car,speed=0,throttle=false,skid=false,stars=0){
    if(!enabled||!ctx||ctx.state!=='running')return;
    const now=ctx.currentTime;
    if(now-lastTick<.026&&car===previousCar&&stars===previousAlert)return;
    lastTick=now;previousCar=car;previousAlert=stars;
    const v=car?min(70,Math.abs(speed)):0;
    const shifts=[9,16,24,33,45,75];
    if(!car||v<1){gear=0;lastShift=-10}
    else if(now-lastShift>.19){
      if(v>shifts[gear]){gear++;lastShift=now}
      else if(gear&&v<shifts[gear-1]-2.3){gear--;lastShift=now}
    }
    const power=throttle&&car?1:0,drive=min(1,v/40);
    const load=min(1,(now-lastShift)/.15);
    const rpm=37+v/shifts[gear]*91+power*(14+10*load);
    const level=car?(.084+.044*drive+.062*power)*(.5+.5*load):0;
    engineA(rpm+sin(21*t)*.72+sin(71*t)*.29,level,.068);
    engineB(rpm*1.016-.68+sin(15*t)*.53,level*.58,.091);
    road(145+rpm*.88,car?.11+.23*drive+.085*power:0);
    air(480+drive*660,drive*.127);
    rubber(1080+250*drive+105*sin(27*t)+37*sin(61*t),
      car&&skid&&v>2?.12+.24*drive:0,.027);
    const wail=sin(3.83*t+.55*sin(1.49*t));
    siren(834+259*wail+38*sin(7.69*t),stars>0?(.017+.004*min(5,stars))*(.77+.22*sin(2.4*t)):0,.077)
  }
  function hit(name){
    if(!enabled||!ctx||document.hidden)return;
    const now=ctx.currentTime;
    if(now-(hits[name]??-10)<(name==='crash'?.185:.04))return;
    hits[name]=now;
    // Filtered noise or one descending resonator; release nodes as each sound ends.
    function impulse(start,end,volume,duration,delay=0,q=0,attack=.004){
      const at=now+delay,amp=gain(master),source=q?ctx.createBufferSource():ctx.createOscillator();
      let pitch;
      if(q){
        const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=q;pitch=f.frequency;
        source.buffer=noise;source.connect(f);f.connect(amp)
      }else{
        source.type='sine';pitch=source.frequency;source.connect(amp)
      }
      pitch.setValueAtTime(start,at);
      pitch.exponentialRampToValueAtTime(end,at+duration);
      amp.gain.setValueAtTime(0,at);
      amp.gain.linearRampToValueAtTime(volume,at+attack);
      amp.gain.exponentialRampToValueAtTime(.0001,at+duration);
      source.start(at);source.stop(at+duration+.02);
      source.onended=()=>{source.disconnect();amp.disconnect()}
    }
    switch(name){
      case 'click':
        impulse(1280,410,.074,.046);impulse(2640,750,.076,.045,0,.9);break;
      case 'punch':
        impulse(560,190,.31,.13,0,.71,.019);
        impulse(183,49,.38,.182,.032);impulse(1680,530,.41,.085,.036,.63);break;
      case 'crash':
        impulse(139,32,.39,.37);
        impulse(1560,122,.68,.41,0,.71);
        impulse(3620,620,.24,.23,.046,1.8);
        impulse(373,67,.36,.28,.1,.93);break;
      case 'cash':
        impulse(1740,2160,.15,.12,0,.86);
        impulse(2734,2639,.042,.17,.019);
        impulse(3648,3511,.032,.23,.02);
        impulse(3260,1240,.19,.13,.084,1.6);
        impulse(2932,2814,.037,.25,.095);break;
      case 'door':
        impulse(422,110,.32,.109,0,1.37);
        impulse(1930,620,.18,.069,.027,.85);
        impulse(116,47,.31,.253,.063);
        impulse(447,124,.52,.25,.057,.83);break;
      case 'ping':
        impulse(1510,1240,.077,.234);
        impulse(3576,2934,.026,.19);break;
      case 'boost':
        impulse(280,2210,.41,.93,0,.84,.21);
        impulse(1800,250,.32,.78,.17,.64,.072);
        impulse(184,53,.24,.56,.02,0,.039);break;
      case 'beat':
        impulse(160,44,.28,.23);impulse(2010,895,.108,.071,0,1.1);break;
    }
  }
  return {enable,update,hit}
}
