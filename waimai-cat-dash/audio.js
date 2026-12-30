'use strict';
// The one local soundtrack follows the round. UI and collision sounds are
// short mono samples rendered once, then replayed with one node per event.
const Sounds=(()=>{
  let enabled=false,playing=false,unlocked=false,ctx,master,music,volume;
  const samples=new Map(),voices=new Set(),recent=new Map();
  const length={click:.047,start:.29,switch:.12,jump:.32,coin:.18,food:.22,
    drop:.31,turbo:.56,bump:.34,miss:.23,end:.48,buy:.29,smash:.27};
  const available=()=>enabled&&unlocked&&!document.hidden;
  function sync(){
    if(!music)return;
    const on=available();
    if(master)master.gain.value=on?1:0;
    music.muted=!on;
    if(!on){
      for(const v of voices)v.stop();
      voices.clear();recent.clear()
    }
    if(!on||!playing){
      if(!music.paused)music.pause();
      if(volume){
        volume.gain.cancelScheduledValues(ctx.currentTime);
        volume.gain.value=.28
      }
    }else if(music.paused){
      try{music.play()?.catch(()=>{})}catch{}
    }
  }
  function unlock(){
    if(!enabled||document.hidden)return;
    unlocked=true;
    if(!music){
      music=new Audio();
      music.preload='none';
      music.loop=true;
      music.volume=.28;
      music.src='dash.mp3';
      const Mixer=window.AudioContext||window.webkitAudioContext;
      if(Mixer)try{
        ctx=new Mixer();
        master=ctx.createGain();master.connect(ctx.destination);
        // iOS can ignore HTMLMediaElement.volume, so mix at the graph.
        const channel=ctx.createGain();channel.gain.value=.28;
        channel.connect(master);
        ctx.createMediaElementSource(music).connect(channel);
        volume=channel;music.volume=1
      }catch{}
    }
    if(ctx&&ctx.state!=='running')try{ctx.resume()?.catch(()=>{})}catch{}
    sync()
  }
  function sample(key){
    if(samples.has(key))return samples.get(key);
    const rate=24000,n=Math.ceil(rate*length[key]);
    const buffer=ctx.createBuffer(1,n,rate),data=buffer.getChannelData(0);
    const sin=Math.sin,exp=Math.exp,pi=Math.PI;
    let low=0,mid=0;
    for(let i=0;i<n;i++){
      const t=i/rate,q=i/n,z=1-q,w=2*pi*t;
      const noise=Math.random()*2-1;
      low+=.045*(noise-low);mid+=.45*(noise-mid);
      const grit=noise-mid,air=mid-low;
      let s=0;
      switch(key){
        case 'click': // A small plastic switch.
          s=(sin(w*(1080-420*q))+.47*grit)*exp(-q*7);break;
        case 'start': // Scooter ignition.
          s=(sin(w*(78+94*q))+.41*sin(w*(151+188*q))+air)*sin(pi*q);break;
        case 'switch':
          s=(1.8*air+.56*low)*sin(pi*q);break;
        case 'jump':
          s=(.62*sin(w*(242+332*q))+.95*air)*sin(pi*Math.sqrt(q));break;
        case 'coin': // The partials of a small piece of metal ring together.
          s=(.70*sin(w*1590)+.35*sin(w*3051)+.14*sin(w*4844)+.3*grit*exp(-q*32))*exp(-q*4.8);break;
        case 'food':
          s=(sin(w*(320+560*q))+.8*grit)*exp(-q*4.6)+.36*air*sin(pi*q);break;
        case 'drop':
          s=(.8*sin(w*1137)+.38*sin(w*2682)+.16*sin(w*3930)+.42*air*exp(-q*22))*exp(-q*3.65);break;
        case 'turbo':
          s=(2.1*low+.98*air+.42*sin(w*(97+185*q)))*sin(pi*Math.sqrt(q));break;
        case 'bump':
          s=(1.2*sin(w*(139-58*q))+1.6*air*exp(-q*6)+low)*exp(-q*4);break;
        case 'miss':
          s=(.75*Math.tanh(3*sin(w*(278-105*q)))+.4*air)*z*z;break;
        case 'end':
          s=(.6*sin(w*(147-61*q))+.5*air+2.2*low)*Math.sqrt(z);break;
        case 'buy':
          s=(.68*sin(w*1261)+.39*sin(w*3213))*exp(-q*4.8)+air*(.5+.5*Math.cos(w*32))*z;break;
        case 'smash':
          s=(1.7*air+1.2*grit+.81*sin(w*(195-86*q)))*exp(-q*3.6);break;
      }
      data[i]=.32*Math.tanh(s)*Math.min(1,i/35,(n-i)/200)
    }
    samples.set(key,buffer);return buffer
  }
  function play(key){
    if(!available()||!master||!Object.prototype.hasOwnProperty.call(length,key))return;
    const now=ctx.currentTime;
    if(now-(recent.get(key)??-1)<.046)return;
    recent.set(key,now);
    const node=ctx.createBufferSource();
    node.buffer=sample(key);node.connect(master);
    if(voices.size>=5){
      const old=voices.values().next().value;
      old.stop();voices.delete(old)
    }
    node.onended=()=>{voices.delete(node);node.disconnect()};
    voices.add(node);node.start();
    if(volume&&playing&&(key==='bump'||key==='smash')){
      const gain=volume.gain;
      gain.cancelScheduledValues(now);gain.setValueAtTime(gain.value,now);
      gain.linearRampToValueAtTime(.09,now+.022);
      gain.setTargetAtTime(.28,now+.15,.11)
    }
  }
  document.addEventListener('visibilitychange',sync);
  return {
    init(on){enabled=!!on;sync()},
    unlock,
    set(on){enabled=!!on;if(enabled)unlock();else sync()},
    run(on){playing=!!on;sync()},
    play
  }
})();
