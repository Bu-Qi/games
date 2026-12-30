// Short synthesized effects are scheduled with the action so rapid shots overlap.
(()=>{
let ctx,master,noise,enabled=true;
function unlock(){
 if(!enabled)return;
 try{
 if(!ctx){
  ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.54;master.connect(ctx.destination);
  noise=ctx.createBuffer(1,ctx.sampleRate*.65,ctx.sampleRate);let arr=noise.getChannelData(0);
  for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1;
 }
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }catch{}
}
function pitch(v,f,final,dur,wave='square',delay=0){
 const t=ctx.currentTime+delay,amp=ctx.createGain(),o=ctx.createOscillator();
 o.type=wave;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(final,t+dur);
 amp.gain.setValueAtTime(v,t);amp.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(amp);amp.connect(master);o.start(t);o.stop(t+dur+.01)
}
function hiss(v,frequency,dur){
 const t=ctx.currentTime,b=ctx.createBufferSource(),amp=ctx.createGain(),filter=ctx.createBiquadFilter();
 filter.type='lowpass';filter.frequency.setValueAtTime(frequency,t);filter.frequency.exponentialRampToValueAtTime(170,t+dur);
 b.buffer=noise; b.connect(filter);filter.connect(amp);amp.connect(master);
 amp.gain.setValueAtTime(v,t);amp.gain.exponentialRampToValueAtTime(.0001,t+dur);
 b.start(t);b.stop(t+dur)
}
function cue(name,param){
 if(!enabled||!ctx||ctx.state!=='running')return;
 switch(name){
 case 'fire':
  if(param==='L')pitch(.11,1060,135,.16,'sawtooth');
  else {pitch(.19,param==='S'?145:230,53,.095,'triangle');hiss(param==='S'?.56:.33,3400,.1)}
  break;
 case 'hurt':pitch(.17,395,55,.31,'sawtooth');hiss(.4,2300,.21);break;
 case 'enemy':pitch(.075,690,168,.16,'triangle');break;
 case 'jump':pitch(.072,param===1?245:400,990,.16);break;
 case 'get':pitch(.084,640,980,.135);pitch(.062,1280,1500,.22,'square',.08);break;
 case 'boom':hiss(param?.8:.61,1750,param?.57:.33);pitch(.24,140,36,.36,'triangle');break;
 case 'bomb':pitch(.32,60,720,.44,'triangle');break;
 case 'warn':case 'boss':pitch(.106,755,425,.23);pitch(.096,776,449,.21,'square',.23);break;
 case 'beam':pitch(.1,1600,170,.29,'sawtooth');hiss(.45,6800,.32);break;
 case 'clear':pitch(.14,365,880,.57,'triangle');break;
 case 'start':pitch(.13,275,1110,.27);break;
 default:pitch(.069,732,433,.11)
 }
}
window.fx={unlock,cue,toggle(v){enabled=v;if(master)master.gain.value=v?.54:0}}
})();
