'use strict';
// Instrument visual transitions on live Duel fighters. No graphics context required.
// node test-motion.cjs --fps=60 [--ids=2,36] [--details] [--full]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const args=process.argv.slice(2),dir=__dirname;
const opt=(s)=>args.find(a=>a.startsWith('--'+s+'='))?.split('=')[1];
const fps=Number(opt('fps')||60),dt=1/fps,ids=opt('ids')?.split(',').map(Number);
const p=require(path.join(dir,'roster.js')),Duel=require(path.join(dir,'duel.js'));
const get=filename=>fs.readFileSync(path.join(dir,filename),'utf8');
const scripts=[...get('index.html').matchAll(/<script src="([^"?]+\.js)/g)].map(m=>m[1]);
const stack=scripts.slice(scripts.indexOf('heads.js'),scripts.indexOf('forge.js')+1);
let src=stack.map(get).join('\n;\n');
const patch=(match,replacement)=>{assert(src.includes(match),match);src=src.replace(match,replacement)};
patch('gpu=forgeStage()','gpu=probe');patch('built.set(id,part)','probe.tag(part);built.set(id,part)');
let pose,meshNames=new WeakMap(),poses=0;
const probe={
 tag(part){for(const [key,m] of Object.entries(part))meshNames.set(m,key)},
 queue(mesh,m){
   const key=meshNames.get(mesh);assert(key&&m.length===12&&m.every(Number.isFinite),'invalid '+key);
   (pose[key]??=[]).push({mesh,m:m.slice()});
 },
 render(){},dispose(){}
};
const ctx={translate(){},scale(){},fillRect(){},getImageData:()=>({data:new Uint8ClampedArray(4)})};
const Forge=new Function('art','profiles','document','probe',src+'\nreturn Forge')({},p,{createElement:()=>({getContext:()=>ctx})},probe);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const project=(m,[x,y,z]=[0,0,0])=>[
 x*m[0]+y*m[3]+z*m[6]+m[9],
 -.994*(x*m[1]+y*m[4]+z*m[7]+m[10])+.103*(x*m[2]+y*m[5]+z*m[8]+m[11])
];
const displacement=(v,w)=>Math.hypot(v[0]-w[0],v[1]-w[1]);
function minY({m,mesh:{v}}){let r=Infinity;for(let j=0;j<v.length;j+=3)r=Math.min(r,v[j]*m[1]+v[j+1]*m[4]+v[j+2]*m[7]+m[10]);return r}
function axisDot(a,b,k){return (a[k]*b[k]+a[k+1]*b[k+1]+a[k+2]*b[k+2])/(Math.hypot(a[k],a[k+1],a[k+2])*Math.hypot(b[k],b[k+1],b[k+2]))}
const angle=n=>Math.acos(clamp(n,-1,1))*180/Math.PI;
function rotation(a,b){return angle((axisDot(a,b,0)+axisDot(a,b,3)+axisDot(a,b,6)-1)/2)}
const stats={};let note='',tag='';
function measure(k,v){
 assert(Number.isFinite(v),note+' '+k);
 const s=(stats[tag]??={})[k]??={max:-Infinity,total:0,count:0};
 if(v>s.max){s.max=v;s.note=note}
 s.total+=v;s.count++
}
const details=args.includes('--details');
function anchors(frame,hand,kind){
 const a=frame.pose,point=m=>m.slice(9);
 const h=point(a.hand[hand].m),guide=point(a.hand[1-hand].m),w=a.weapon[0].m;
 const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 assert(dist(h,point(w))<.001,note+' main grip');
 if(a.second)assert(dist(guide,point(a.second[0].m))<.001,note+' off hand');
 if(['spear','ji','guandao','hammer','axe'].includes(kind)){
   let y=w.slice(3,6),p=point(w),n=guide.reduce((v,x,i)=>v+y[i]*(x-p[i]),0)/Math.hypot(...y)**2;
   assert(dist(guide,p.map((x,i)=>x+n*y[i]))<.001,note+' shaft guide')
 }
}
function compare(a,b,side){
 let d={};
 for(const k of ['body','head','hand','elbow','knee','boot','arm','brace','weapon']){
   for(let j=0;j<a.pose[k].length;j++){
     let A=a.pose[k][j],B=b.pose[k][j],m=A.m,n=B.m;
     let record=(label,val)=>d[label]=Math.max(val,d[label]||0);
     if(!['arm','brace'].includes(k))record(k,displacement(project(m),project(n)));
     if(['arm','brace','hand','boot','weapon'].includes(k))record(k+'°',rotation(m,n));
     if(k==='arm'||k==='brace')record(k+'Axis°',angle(axisDot(m,n,3)));
     if(k==='weapon'){
       record('tip',displacement(project(m,A.mesh.apex),project(n,B.mesh.apex)));
       record('grip',displacement(project(n),project(b.pose.hand[side].m)));
     }
     if(k==='boot'&&tag.startsWith('walk ')){
       const height=boot=>{
         if(tag!=='walk across')return minY(boot);
         // Recover the local court depth from the ankle's lateral displacement.
         const m=boot.m,x=m[9]*Math.cos(.937)-m[11]*Math.sin(.937);
         const lane=((j?1:-1)*16*Forge.stature(a.id)/335-x)*94/(.8*113);
         return minY(boot)+lane
       };
       if(Math.abs(height(A))>.001||Math.abs(height(B))>.001)continue;
       // Per-frame world slip of the planted ankle centre, in game coordinates.
       const ankle=(u,mat)=>{let q=project(mat);return [u.x+u.face*u.scale*q[0],u.y+u.scale*q[1]]};
       measure('slide',displacement(ankle(a,m),ankle(b,n)));
     }
   }
 }
 for(const [k,v] of Object.entries(d))measure(k,v);
}
function run(hero,dx,dy,action,seconds){
 const game=new Duel(hero.id,1,()=>{},hero.id===36?2:36,true),[u,v]=game.units;
 const duration=Math.round(seconds*fps);
 u.x=dx<0?735:305;v.x=['attack','chain','skill'].includes(action)?u.x+duration*dt*hero.speed*3.55+231:1215;
 if(dy)u.y=-75;
 if(action==='wall')u.x=305; if(action==='chain'||action==='skill')v.inv=10;
 let time=0,prev=null;
 const one=(key,j)=>{
    let x=key==='walk'?dx:0,y=key==='walk'?dy:0;
    if(action==='reverse'&&key==='walk'&&j>=Math.round(duration/2))x=-x;
    if(action==='wall'&&key==='walk')x=-1;
    let input={x,y,guard:key==='block',atk:(key==='attack'&&j===0)||(key==='chain'&&j<fps*.84)};if(key==='skill'&&!j)game.act('skill');
    for(let i=0;i<Math.ceil(60/fps);i++)game.tick(dt/Math.ceil(60/fps),input,{x:0,y:0});
    time+=dt;
    const gap=Math.abs(v.x-u.x),height=Math.abs(v.y-u.y)+Math.max(v.h,u.h);
    const spacing=Math.round(12*clamp((253-gap)/119)*clamp((98-height)/59))/12;
    const scale=1.045+u.y*.00061;
    pose={};Forge.draw({},u,0,0,scale,.937,time,false,spacing);poses++;
    const frame={pose,id:hero.id,x:u.x,y:u.y,face:u.face,scale,mode:u.mode};
    if(prev){
      tag=prev.mode!==u.mode?prev.mode+'→'+u.mode:u.mode==='walk'?(j*dt<=.2?'enter walk':dx>0?'walk forward':dx<0?'walk back':'walk across'):u.mode==='idle'?key==='pre'?'idle':'leave walk':u.mode;
      if(key==='walk'&&j>0&&action==='wall'&&u.x===158)tag='wall stop';
      if(key==='walk'&&action==='reverse'&&j>=Math.round(duration/2))tag='reverse';
      if(key==='chain'||key==='skill')tag=u.mode==='attack'?'attack'+u.chain:u.mode==='special'?u.kind:'recover'; note=[u.name,key,dx,dy,j,seconds,u.t.toFixed(3)].join(' ');
      anchors(frame,hero.type==='bow'?1:0,hero.type);compare(prev,frame,hero.type==='bow'?1:0)
    }
    prev=frame;
 };
 for(let j=0;j<Math.ceil(.2*fps);j++)one('pre',j);
 for(let j=0;j<duration;j++)one('walk',j);
 for(let j=0;j<Math.ceil((action==='chain'?1.43:action==='skill'?.83:action==='attack'?.32:.21)*fps);j++)one(action,j)
}
for(const hero of p){
 if(ids&&!ids.includes(hero.id))continue;
 if(args.includes('--combat')){run(hero,1,0,'chain',.47);run(hero,1,0,'skill',.47);continue}
 for(const [x,y,action,duration] of [[1,0,'idle',.725],[-1,0,'idle',.814],[0,1,'idle',.485],[1,0,'block',.685],[1,0,'attack',.695]])run(hero,x,y,action,duration);
 if(args.includes('--extras'))for(const action of ['wall','reverse'])run(hero,1,0,action,.918);
 if(args.includes('--full'))for(const t of [.43,.51,.57,.64,.743,.813])for(const kind of ['idle','block','attack'])run(hero,1,0,kind,t)
}
// Compare adjacent frames, not just the integrity of each pose in isolation.
if(!args.includes('--combat')&&fps===60) {
 for(const state of ['idle→walk','walk→idle','walk→block','walk→attack']){
   assert(stats[state].hand.max<6,state+' hand discontinuity');
   assert(stats[state]['weapon°'].max<10,state+' weapon rotation');
 }
 for(const state of ['walk forward','walk back']){
   const metrics=stats[state];
   assert(metrics['brace°'].max<28,state+' bracer flip');
   assert(metrics.slide.total/metrics.slide.count<1.1,state+' planted foot drift')
 }
}
if(args.includes("--combat")&&fps===60){
 // Catch a pole flip within one frame, even with both grips still on-axis.
 for(const [state,m] of Object.entries(stats)){
   assert(m["arm°"].max<73,state+" upper arm flip");
   assert(m["brace°"].max<73,state+" forearm flip")
 }
}
const tidy=n=>Number(n.toFixed(2));
console.log({dir,fps,poses});
const summary=(fn)=>Object.fromEntries(Object.entries(stats).map(([k,b])=>[k,Object.fromEntries(Object.entries(b).map(([label,data])=>[label,tidy(fn(data))]))]));
if(args.includes('--brief')){
  const max=summary(d=>d.max),avg=summary(d=>d.total/d.count);
  for(const k in max){
    const b=max[k],a=avg[k];
    console.log(k, ...['hand','arm°','brace°','boot','weapon°','tip','slide'].filter(x=>b[x]!==undefined).map(x=>x+'='+b[x]+'/'+a[x]))
  }
}else{
console.log('Maxima in model units or degrees. slide = planted ankle drift per frame in world units. grip = main hand offset from weapon.');
console.table(summary(d=>d.max));
console.log('Means');console.table(summary(d=>d.total/d.count));
}
if(args.includes('--peaks'))for(const [k,b] of Object.entries(stats)){if(!['enter walk','idle','idle→walk','walk forward'].includes(k))console.log(k,...['elbow','hand','arm°','brace°','weapon°','tip'].map(label=>label+'='+tidy(b[label].max)+' '+b[label].note.split(' ')[0]+'@'+b[label].note.split(' ').pop()))}
if(details)for(const [k,b] of Object.entries(stats)){
 console.log(k, Object.fromEntries(Object.entries(b).filter(([k])=>['tip','hand','brace°','arm°','boot','slide'].includes(k)).map(([label,d])=>[label,[tidy(d.max),d.note]])))
}
