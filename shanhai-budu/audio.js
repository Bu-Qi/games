const songs=['theme','battle'].map(f=>{const a=new Audio();a.preload='none';a.src=f+'.m4a';a.loop=true;a.volume=.5;return a})
let ac,active=0,started=false
export let muted=false
try{muted=localStorage.getItem('sh-sound')==='off'}catch{}
function play(){
 for(let i=0;i<2;i++){
  const a=songs[i]
  if(i===active&&!muted&&!document.hidden&&started){if(a.paused)a.play().catch(()=>{})}
  else a.pause()
 }
}
export function music(battle=false){active=+battle;play()}
export function unlock(){
 started=true;play()
 try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}
}
export function toggle(){
 muted=!muted;try{localStorage.setItem('sh-sound',muted?'off':'on')}catch{}
 play();if(!muted)sfx('bell')
}
document.addEventListener('visibilitychange',play)
export function sfx(type){
 if(muted||!ac)return
 const t=ac.currentTime
 function voice(freq,end,vol,dur,wave='sine',delay=0){
  let a=ac.createOscillator(),g=ac.createGain(),b=t+delay
  a.type=wave;a.frequency.setValueAtTime(freq,b);a.frequency.exponentialRampToValueAtTime(end,b+dur)
  g.gain.setValueAtTime(.0001,b);g.gain.exponentialRampToValueAtTime(vol,b+.009);g.gain.exponentialRampToValueAtTime(.0001,b+dur)
  a.connect(g);g.connect(ac.destination);a.start(b);a.stop(b+dur+.02)
 }
 switch(type){
  case 'bell':voice(842,838,.037,1.4);voice(1691,1689,.012,.8);voice(2360,2344,.009,.3);break
  case 'slash':case 'ultimate':{
   const L=ac.sampleRate*.43|0,buf=ac.createBuffer(1,L,ac.sampleRate),a=buf.getChannelData(0)
   for(let i=0;i<L;i++)a[i]=Math.random()*2-1
   const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
   src.buffer=buf;f.type='bandpass';f.frequency.setValueAtTime(3400,t);f.frequency.exponentialRampToValueAtTime(240,t+.39)
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.26,t+.16);g.gain.exponentialRampToValueAtTime(.0001,t+.43)
   src.connect(f);f.connect(g);g.connect(ac.destination);src.start()
   voice(2060,1700,.04,.61,'triangle',.16);voice(150,35,.2,.5,'sine',.19)
   if(type==='ultimate'){voice(105,27,.38,1,'sine',.28);voice(2700,870,.035,1,'triangle',.35)}
   break}
  case 'hit':voice(126,32,.23,.45,'triangle');break
  default:voice(600,360,.02,.091)
 }
}
