// Unlock the mobile audio context only on the user's first interaction.
export function soundtrack(save) {
 let ctx,master,music,sfx,noise,song,active='dawn',hooves=0,lastSound=0,loading={}
 function level(){
  if(!ctx)return
  for(let [bus,val] of [[master,save.mute?0:1],[music,save.music],[sfx,save.effects]])
   bus.gain.setTargetAtTime(val,ctx.currentTime,.033)
 }
 function wake(){
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    master=ctx.createGain();music=ctx.createGain();sfx=ctx.createGain()
    master.connect(ctx.destination);music.connect(master);sfx.connect(master)
    noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
    const c=noise.getChannelData(0)
    for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1
    level()
   }
   if(ctx.state==='suspended'&&!document.hidden)ctx.resume().catch(()=>{})
   if(song?.name!==active&&!save.mute)play(active)
  }catch{}
 }
 async function play(name){
  active=name
  if(!ctx||song?.name===name||save.mute)return
  try{
   const buffer=await (loading[name]??=fetch('./'+name+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)))
   if(active!==name||song?.name===name||save.mute)return
   const at=ctx.currentTime
   if(song){song.vol.gain.setTargetAtTime(0,at,.24);song.src.stop(at+1.6)}
   const vol=ctx.createGain(),src=ctx.createBufferSource()
   src.buffer=buffer;src.loop=true;vol.gain.value=0;vol.gain.setTargetAtTime(1,at,.12)
   src.connect(vol);vol.connect(music);src.start()
   song={name,vol,src}
  }catch{delete loading[name]}
 }
 function fx(vol,hz,end,time,delay=0,wave='noise',q=.9){
  if(!ctx||save.mute||!save.effects||ctx.state!=='running')return
  const t=ctx.currentTime+delay,g=ctx.createGain()
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+time)
  let src,f
  if(wave==='noise'){
   src=ctx.createBufferSource();src.buffer=noise
   f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=q;src.connect(f);f.connect(g)
  }else{
   src=ctx.createOscillator();src.type=wave;f=src;src.connect(g)
  }
  g.connect(sfx);f.frequency.setValueAtTime(hz,t);f.frequency.exponentialRampToValueAtTime(end,t+time)
  src.start(t,wave==='noise'?Math.random()*.23:0);src.stop(t+time+.02)
 }
 function cue(name){
  if(!ctx||save.mute)return
  if(name==='hoof'){
   const offset=[0,.063,.23,.325]
   offset.forEach((d,i)=>{fx(.32-i*.038,390+i*34,122,.123,d);fx(.17,141-i*11,57,.087,d,'sine');fx(.042,3800,880,.12,d)})
  }else if(name==='hit'||name==='hurt'){
   if(lastSound>ctx.currentTime-.084)return
   lastSound=ctx.currentTime
   fx(.44,218,49,.177,0,'sine');fx(.44,2400,310,.14)
   if(name==='hit')for(let f of [985,1642,3182])fx(.071,f,f*.968,.25,.012,'sine')
   else fx(.29,120,39,.36,.02,'triangle')
  }else if(name==='cut'){
   fx(.24,390,3350,.43,.11,'noise',.75);fx(.25,2000,270,.29,.19,'noise',1.4)
  }else if(name==='bow'){
   fx(.22,800,190,.137,.01,'triangle');fx(.22,5100,920,.215,0)
  }else if(name==='rush'){
   fx(.46,125,44,.57,0,'sine');fx(.36,202,1880,.74,0);fx(.23,2100,656,.65,.24)
  }else if(name==='order'){
   fx(.18,151,102,.42,0,'triangle');fx(.23,191,186,.41,.12,'triangle')
  }else {fx(.16,410,180,.12,0,'sine');fx(.079,2300,1500,.1)}
 }
 return {wake,level,play,cue,tick(dt,speed){hooves-=dt;if(speed>1.34&&hooves<=0){cue('hoof');hooves=1/(1+.105*speed)}},suspend(){ctx?.suspend().catch(()=>{})}}
}
