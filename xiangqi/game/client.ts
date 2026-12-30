import type {Room} from './match'
export const get=(k:string)=>{try{return localStorage.getItem('xq-'+k)||''}catch{return ''}}
export const set=(k:string,v:string)=>{try{localStorage.setItem('xq-'+k,v)}catch{}}
export function uuid(){
 const n=crypto.getRandomValues(new Uint8Array(16))
 return Array.from(n,i=>i.toString(16).padStart(2,'0')).join('')
}
export class RoomError extends Error {
 status:number
 constructor(reason:string,status:number){super(reason);this.status=status}
}
export async function send(action:string,token:string,code?:string,version?:number,from?:number,to?:number):Promise<Room>{
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),11000)
 try{
   const res=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token,code,version,from,to}),signal:controller.signal,cache:'no-store'})
   const data=await res.json() as Room & {error?:string}
   if(!res.ok||!data.match) throw new RoomError(data.error||'连接中断，请重试',res.status)
   return data as Room
 }catch(e){
   if(e instanceof RoomError)throw e
   throw new RoomError('网络连接失败，请检查网络后重试',0)
 }finally{clearTimeout(timer)}
}
let context:AudioContext|undefined
export function enableAudio(){
 try{
   if(!context)context=new AudioContext()
   if(context.state==='suspended') void context.resume()
 }catch{}
}
// A short filtered noise impulse and two damped resonances model a wooden piece.
export function knock(heavy=false){
 const c=context
 if(!c||c.state!=='running')return
 const t=c.currentTime
 const buf=c.createBuffer(1,Math.floor(c.sampleRate*.035),c.sampleRate),d=buf.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=(Math.random()-.5)*Math.exp(-i/(c.sampleRate*.005))*.45
 const src=c.createBufferSource();src.buffer=buf
 const filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=2800
 src.connect(filter).connect(c.destination);src.start()
 for(const f of (heavy?[328,738]:[536,1150])){
   const tone=c.createOscillator(),vol=c.createGain()
   tone.frequency.setValueAtTime(f,t)
   tone.frequency.exponentialRampToValueAtTime(f*.8,t+.055)
   vol.gain.setValueAtTime(f<700?.2:.09,t)
   vol.gain.exponentialRampToValueAtTime(.0001,t+(heavy?.18:.115))
   tone.connect(vol).connect(c.destination);tone.start(t);tone.stop(t+.2)
 }
}
