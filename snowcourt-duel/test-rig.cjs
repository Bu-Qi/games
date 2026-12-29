'use strict';
// Usage: node test-rig.cjs [--full] [--details]
// No drawing, files or browser required. Probe the actual CPU -> GPU mesh queue.
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const args=process.argv.slice(2),dir=__dirname;
const p=require(path.join(dir,'roster.js'));
const get=filename=>fs.readFileSync(path.join(dir,filename),'utf8');
const scripts=[...get('index.html').matchAll(/<script src="([^"?]+\.js)/g)].map(m=>m[1]);
const stack=scripts.slice(scripts.indexOf('heads.js'),scripts.indexOf('forge.js')+1);
let src=stack.map(get).join('\n;\n');
const patch=(match,replacement)=>{assert(src.includes(match),match);src=src.replace(match,replacement)};
patch('gpu=forgeStage()','gpu=probe');
patch('built.set(id,part)','probe.tag(part);built.set(id,part)');
let pose,meshNames=new WeakMap(),vertices=0,transforms=0,poses=0,partCount=0;
let note='',stats={},perMode={},idles={},unit,group,heroInfo=[];
const finite=(x,s)=>{if(!Number.isFinite(x))throw Error(note+' '+s+' '+x)};
function range(b,k,x){
  finite(x,k);
  let s=b[k]??=( {min:Infinity,max:-Infinity,n:0} );s.n++;
  if(s.min>x){s.min=x;s.low=note}
  if(s.max<x){s.max=x;s.high=note}
}
function measure(k,v){range(stats,k,v);range(perMode[group]??={},k,v)}
const probe={
 tag(part){
   for(const [key,m] of Object.entries(part)){
     meshNames.set(m,key);assert(m.v.length>0&&m.v.length%3===0&&m.ix.length%4===0,key);
     for(const x of m.v)finite(x,key+' vertex');
     if(m.st)for(const x of m.st)finite(x,key+' UV');
     for(let i=0;i<m.ix.length;i++)if((i&3)!==3&&!(m.ix[i]+2<m.v.length&&m.ix[i]%3===0))throw Error('bad index '+key);
     vertices+=m.v.length/3;partCount++;
   }
 },
 queue(mesh,mat){
   const k=meshNames.get(mesh);
   if(!k||mat.length!==12||!mat.every(Number.isFinite))throw Error('invalid '+k+' '+note);
   (pose[k]??=[]).push({mesh,m:mat});
   transforms++;
 },
 render(){},dispose(){}
};
// Suppress canvas pixel reads while retaining production head topology.
const ctx={translate(){},scale(){},fillRect(){},getImageData:()=>({data:new Uint8ClampedArray(4)})};
const Forge=new Function('art','profiles','document','probe',src+'\nreturn Forge')({},p,{createElement:()=>({getContext:()=>ctx})},probe);
function dist(a,b){return Math.hypot(a[9]-b[9],a[10]-b[10],a[11]-b[11])}
function bone(m){return Math.hypot(m[3],m[4],m[5])}
function jointGap(m,t){return Math.hypot(m[9]+m[3]-t[9],m[10]+m[4]-t[10],m[11]+m[5]-t[11])}
function poleGap(m,h){let dx=h[9]-m[9],dy=h[10]-m[10],dz=h[11]-m[11],u=(dx*m[3]+dy*m[4]+dz*m[5])/bone(m)**2;
 return Math.hypot(dx-u*m[3],dy-u*m[4],dz-u*m[5]);}
function bounds({mesh,m},axis){
 let low=Infinity,high=-Infinity;
 const v=mesh.v;
 for(let j=0;j<v.length;j+=3){
   const a=m[axis]*v[j]+m[axis+3]*v[j+1]+m[axis+6]*v[j+2]+m[axis+9];
   low=Math.min(low,a);high=Math.max(high,a);
 }
 return [low,high]
}
function inspect(u,frame,spacing){
 const legs=['thigh','shin'],arms=['arm','brace'];
 if(group==='idle'&&frame===0&&spacing===0){
   const head=pose.head[0].m,body=pose.body[0].m,scale=bone(head),h=55*scale+head[10];
   heroInfo.push({id:u.id,name:u.name,heads:(h/(scale*103)),standingHeight:h,waistHeight:body[10],shoulder:dist(...pose.arm.map(el=>el.m)),thigh:bone(pose.thigh[0].m),arm:bone(pose.arm[0].m)});
   measure('headUnitsIdle',h/(scale*103));
   measure('idleHipPct',100*body[10]/h)
 }
 let planted=Infinity;
 for(let i=0;i<2;i++){
   const at=k=>pose[k][i].m;
   for(let key of legs.concat(arms)){
     const length=bone(at(key));measure(key,length);
     if(group==='idle'&&!frame&&!spacing)idles[key+i]=length;
     measure(key+'Pct',100*length/idles[key+i]);
   }
   for(const [a,b] of [['thigh','shin'],['shin','boot'],['arm','brace'],['brace','hand']]){
     measure(a+'Gap',jointGap(at(a),at(b)))
   }
   const reach=dist(at('arm'),at('hand'));
   measure('reach',reach);
   measure('reachPct',100*reach/(bone(at('arm'))+bone(at('brace'))));
   if(['spear','ji','guandao','axe','hammer'].includes(u.type)&&!(u.show&&u.id===36)){
     const gap=poleGap(pose.weapon[0].m,at('hand'));measure('shaftGap',gap);
     if(gap>.05)throw Error(note+' shaft gap '+gap)
   }
   const sole=bounds(pose.boot[i],1)[0];
   planted=Math.min(planted,sole);
   if(group==='walk'&&(u.walk*355/9/(182*Forge.stature(u.id)/335)+.75+(i?0:.5))%1<=.5){measure('walkContact',sole)}
   if(['idle','attack','special','block','show','dash','windup'].includes(group)&&i===1){
     measure('frontSoleY',sole);
     if(spacing===1&&['idle','attack','block'].includes(group))measure('mirrorToeGap',134-2*1.045*bounds(pose.boot[i],0)[1]);
   }
 }
 if(!['pursue','fall'].includes(group))measure('plantedSoleY',planted);
}
const n=args.includes('--full')?32:16;

for(const hero of p){
 for(let [state,len,chain=1] of [['idle',.9],['show',.9],['walk',182*Forge.stature(hero.id)/335/355],['block',.9],['attack',.315],['attack',.315,2],['attack',.51,3],['special',hero.form.recovery||({flurry:.64,crush:.65,rush:.43,launch:.48,pull:.42,counter:.58})[hero.kind]||.55],['pursue',.48],['hurt',.265],['fall',.76],['windup',.56],['dash',.27]]){
   group=state;
   const show=state==='show',mode=show?'idle':state;
   for(let spacing of show?[0]:args.includes('--full')?[0,.5,1]:[0,1]){
     for(let j=0;j<=n;j++){
       const t=len*j/n;
       unit={...hero,i:0,hp:700,h:mode==='pursue'?83:0,face:1,show,mode,len,chain,walk:t*9,t};
       note=[hero.name,state==='attack'?'attack'+chain:state,j+'/'+n,'spacing='+spacing].join(' ');
       pose={};Forge.draw({},unit,0,0,1,show?.64:.937,2.13*t,false,spacing);poses++;inspect(unit,j,spacing)
     }
   }
 }
}
function within(key,target,tol=1e-5){
 const {min,max,low,high}=stats[key];
 assert(min>=target-tol,low+' '+key+' min '+min);
 assert(max<=target+tol,high+' '+key+' max '+max)
}
assert.equal(heroInfo.length,p.length);
for(const bone of ['thigh','shin','arm','brace']){
 within(bone+'Pct',100);
 within(bone+'Gap',0)
}
for(const metric of ['frontSoleY','plantedSoleY','walkContact','shaftGap'])within(metric,0);
assert(stats.mirrorToeGap.min>=0,stats.mirrorToeGap.low+' feet overlap');
assert(stats.reachPct.max<=100.001,stats.reachPct.high+' reach');
const fmt=n=>Number(n.toFixed(4));
console.log({dir,heroes:p.length,partCount,vertices,poses,transforms});
for(const [key,{min,max,n,low,high}] of Object.entries(stats)){
 console.log(key,fmt(min),fmt(max),n,low,' -> ',high)
}
console.table(Object.fromEntries(Object.entries(perMode).map(([k,b])=>[k,Object.fromEntries(['thighPct','shinPct','armPct','bracePct','reach','shaftGap','frontSoleY','mirrorToeGap'].map(m=>[m,b[m]?fmt(b[m].min)+'–'+fmt(b[m].max):'-']))])));
if(args.includes('--details'))console.table(heroInfo.map(obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,typeof v==='number'?fmt(v):v]))));
