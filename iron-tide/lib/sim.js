// Fixed simulation step. All online commands are checked and resolved on the server.
export const DT=.1, WORLD=2000, LIMIT=42;
export const colors=['#36bfff','#f3574d','#a287ff','#45d998'];
export const bases=[{x:340,y:1660},{x:1660,y:340},{x:340,y:340},{x:1660,y:1660}];
export const ores=bases.flatMap(({x,y})=>[[590,515],[875,265]].map(([u,v])=>({x:x>1000?2000-u:u,y:y>1000?2000-v:v})));
const b=(name,r,hp,cost,secs,watts,desc)=>({name,r,hp,cost,secs,watts,desc,building:true});
const u=(name,r,hp,cost,secs,from,speed,range,damage,cooldown,desc)=>({name,r,hp,cost,secs,from,speed,range,damage,cooldown,desc});
export const spec={
 hq:b('指挥中心',55,2350,0,1,55,'被摧毁即出局'),
 power:b('发电站',36,620,350,5,85,'提供 85 电力'),
 refinery:b('精炼厂',45,870,850,8,-20,'附送一辆矿车'),
 barracks:b('兵营',37,650,460,6,-10,'训练步兵'),
 factory:b('战车厂',45,950,950,9,-35,'生产装甲部队'),
 turret:{...b('炮塔',23,600,550,6,-20,'定点防御'),range:232,damage:44,cooldown:1.05},
 miner:u('采矿车',17,290,420,6,'refinery',69,0,0,0,'自动采矿'),
 rifle:u('步枪兵',9,78,95,2,'barracks',70,115,10,.46,'快速反步兵'),
 rocket:u('火箭兵',10,88,190,3.8,'barracks',57,154,43,1.72,'反装甲'),
 jeep:u('侦察车',14,185,260,4,'factory',121,140,14,.42,'机动扫射'),
 tank:u('主战坦克',18,415,490,6,'factory',66,172,58,1.65,'重甲突击'),
 arty:u('自行火炮',18,205,660,8,'factory',48,300,94,2.65,'远程范围伤害')
};
export const blueprints=['power','factory','turret','barracks','refinery'];
export const recruits=['rifle','rocket','jeep','tank','arty','miner'];
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const d2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
const near=(a,b,r)=>d2(a,b)<r*r;
const face=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
function closest(a,arr,accept){
 let found,dist=Infinity;
 for(let b of arr){const dd=d2(a,b);if(dd<dist&&accept(b)){dist=dd;found=b;}}
 return found
}
const live=e=>e.hp>0&&e.progress>=1;
function add(s,team,type,x,y,complete=true){
 const cfg=spec[type], angle=face({x,y},{x:1000,y:1000});
 const e={id:s.next++,team,type,x,y,hp:cfg.hp,maxHp:cfg.hp,angle,aim:angle,progress:complete?1:0};
 if(['factory','barracks','refinery'].includes(type))e.q=[];
 s.entities.push(e);return e;
}
export function newGame(names,ai=''){
 const s={tick:0,next:1,entities:[],players:[],effects:[],serial:0,winner:-1,point:-1,ai};
 names.forEach((name,i)=>{
  const {x,y}=bases[i],a=x<1000?1:-1,b=y<1000?1:-1;
  s.players.push({name,cash:2200,kills:0,out:false,earned:0});
  const spawn=(t,u,v)=>add(s,i,t,x+a*u,y+b*v);
  spawn('hq',0,0);spawn('barracks',117,-1);spawn('refinery',-57,121);
  spawn('miner',25,145);spawn('tank',116,96);spawn('jeep',171,65);
  spawn('rifle',53,87);spawn('rifle',74,118);spawn('rocket',48,57);
 });
 return s;
}
export function economy(s,i){
 let supply=0,demand=0,count=0,reserved=0;
 for(let e of s.entities){
  if(e.team!==i||e.hp<=0)continue;
  const cfg=spec[e.type];
  if(!cfg.building){count++;continue}
  if(e.q)reserved+=e.q.length;
  if(e.progress<1)continue;
  if(cfg.watts<0)demand-=cfg.watts;else supply+=cfg.watts;
 }
 return {supply,demand,low:supply<demand,count,reserved}
}
export function placement(s,i,type,x,y){
 if(!blueprints.includes(type)||!Number.isFinite(x)||!Number.isFinite(y))return '无效位置';
 const p={x,y},r=spec[type].r;
 if(x<r+20||y<r+20||x>WORLD-r-20||y>WORLD-r-20)return '超出战场';
 if(!s.entities.some(e=>e.team===i&&spec[e.type].building&&live(e)&&near(p,e,255)))return '请靠近己方建筑';
 if(ores.some(o=>near(p,o,58+r))||near(p,{x:1000,y:1000},100+r)) return '请避开矿区和补给点';
 if(s.entities.some(e=>e.hp>0&&near(p,e,spec[e.type].r+r+(spec[e.type].building?14:2))))return '该位置被占用';
 return '';
}
export function producer(s,i,type,chosen=0){
 const from=spec[type]?.from;
 if(!from)return;
 return s.entities.filter(e=>e.team===i&&e.type===from&&live(e)&&e.q.length<6)
 .sort((a,b)=>(b.id===chosen)-(a.id===chosen)||a.q.length-b.q.length)[0];
}
export function command(s,i,c){
 if(!c||!s.players[i]||s.winner!==-1||s.players[i].out)return '对局已结束';
 const p=s.players[i],{op,type,x,y}=c;
 if(op==='surrender'){eliminate(s,i);return ''}
 if(op==='train'||op==='build'){
  if(!(op==='build'?blueprints:recruits).includes(type))return '未知单位';
  const cfg=spec[type];
  if(p.cash<cfg.cost)return '资金不足';
  if(op==='build'){
   const reason=placement(s,i,type,x,y);
   if(reason)return reason;
   if(s.entities.filter(e=>e.team===i&&spec[e.type].building).length>=25)return '已达建筑上限';
   add(s,i,type,x,y,false);
  }else{
   const source=producer(s,i,type,c.source);
   if(!source)return s.entities.some(e=>e.type===cfg.from&&e.team===i&&live(e))?'生产队列已满':'需要建成'+spec[cfg.from].name;
   const eco=economy(s,i);
   if(eco.count+eco.reserved>=LIMIT)return '已达部队上限';
   source.q.push({type,remaining:cfg.secs});
  }
  p.cash-=cfg.cost;return '';
 }
 if(op==='cancel'||op==='repair'||op==='sell'){
  const e=s.entities.find(e=>e.id===c.id&&e.team===i&&spec[e.type].building);
  if(!e)return '请先选择建筑';
  if(op==='cancel'){if(e.q?.length)p.cash+=spec[e.q.pop().type].cost;else return '队列为空'}
  if(op==='repair'){
   const amount=Math.min(e.maxHp-e.hp,300);
   const cost=Math.ceil(amount*.65);
   if(cost<1)return '无需维修';
   if(p.cash<cost)return '资金不足';
   if(e.repairUntil>s.tick)return '维修冷却中';
   p.cash-=cost;e.hp+=amount;e.repairUntil=s.tick+150;
  }
  if(op==='sell'){
   if(e.type==='hq')return '无法出售指挥中心';
   p.cash+=Math.floor(spec[e.type].cost*(e.progress<1?.9:.5))+ (e.q||[]).reduce((n,j)=>n+spec[j.type].cost,0);
   s.entities=s.entities.filter(a=>a!==e);
  }
  return '';
 }
 if(!['march','attack','stop','move'].includes(op)||!Array.isArray(c.ids)||c.ids.length>LIMIT)return '无效指令';
 const units=s.entities.filter(e=>e.team===i&&c.ids.includes(e.id)&&!spec[e.type].building&&e.type!=='miner');
 if(!units.length)return '请选择作战部队';
 const target=op==='attack'&&s.entities.find(e=>e.id===c.target&&e.team!==i&&e.hp>0);
 if(op==='attack'&&!target)return '目标已消失';
 if((op==='march'||op==='move')&&(!Number.isFinite(x)||!Number.isFinite(y)))return '无效目标';
 const cols=Math.ceil(Math.sqrt(units.length)),rows=Math.ceil(units.length/cols);
 units.forEach((e,n)=>{
  e.target=target?target.id:0;
  e.to=(op==='march'||op==='move')?{x:clamp(x+((n%cols)-(cols-1)/2)*36,22,WORLD-22),y:clamp(y+(Math.floor(n/cols)-(rows-1)/2)*36,22,WORLD-22)}:null;
  e.forced=op==='move';
 });return '';
}
function event(s,kind,e,b=e){
 s.effects.push({id:++s.serial,t:s.tick,k:kind,x:e.x,y:e.y,u:b.x,v:b.y,type:e.type,team:e.team});
}
function eliminate(s,i){
 s.players[i].out=true;
 for(let e of s.entities)if(e.team===i)e.hp=0;
 s.entities=s.entities.filter(e=>e.team!==i);
 const active=s.players.filter(p=>!p.out);
 if(active.length<=1)s.winner=active.length?s.players.indexOf(active[0]):-2;
}
function spawn(s,e,type){
 const r=spec[e.type].r+spec[type].r+8;
 for(let n=0;n<20;n++){
  const a=face(e,{x:1000,y:1000})+n*2.4;
  const x=clamp(e.x+Math.cos(a)*(r+n*2),22,1978),y=clamp(e.y+Math.sin(a)*(r+n*2),22,1978);
  if(n===19||!s.entities.some(b=>near(b,{x,y},spec[b.type].r+spec[type].r+1))){return add(s,e.team,type,x,y)}
 }
}
function walk(e,t,buildings){
 const cfg=spec[e.type],dist=Math.sqrt(d2(e,t)),speed=Math.min(cfg.speed*DT,dist);
 if(dist<1)return;
 let a=face(e,t);
 // Steer along a tangent, keeping the same side of an obstacle until past it.
 let obstacle;
 for(const b of buildings){
  if(t.id===b.id||!near(b,e,spec[b.type].r+cfg.r+30))continue;
  const rx=b.x-e.x,ry=b.y-e.y,dx=Math.cos(a),dy=Math.sin(a);
  const dot=rx*dx+ry*dy, cross=rx*dy-ry*dx,avoid=spec[b.type].r+cfg.r+3;
  if(dot<=0||Math.abs(cross)>=avoid||dot>dist)continue;
  obstacle=b.id;
  if(e.around!==b.id)e.side=cross>=0?1:-1;
  a=face(e,b)+e.side*(Math.asin(Math.min(1,avoid/Math.hypot(rx,ry)))+.04);break;
 }
 e.around=obstacle;
 e.x+=Math.cos(a)*speed;e.y+=Math.sin(a)*speed;e.angle=a;e.aim=a;e.moving=true;
}
function harvest(s,e,buildings){
 const full=e.load>=1;
 const dest=full?closest(e,buildings,b=>b.type==='refinery'&&b.team===e.team&&live(b)):closest(e,ores,()=>true);
 if(!dest)return;
 if(!near(e,dest,full?75:31)){walk(e,dest,buildings);return}
 if(full){const p=s.players[e.team];p.cash+=245;p.earned+=245;e.load=0;event(s,'income',e)}
 else e.load=Math.min(1,(e.load||0)+DT/3.5);
}
function shoot(s,e,b){
 const cfg=spec[e.type];e.cd=cfg.cooldown;e.flash=1;event(s,'shot',e,b);
 const hit=(t,factor)=>{
  const soft=t.type==='rifle'||t.type==='rocket';
  if(['jeep','rifle'].includes(e.type)&&!soft)factor*=.46;
  if(['rocket','arty','tank'].includes(e.type)&&soft)factor*=.65;
  t.hp-=Math.round(cfg.damage*factor);
  if(t.hp<=0){s.players[e.team].kills++;event(s,'boom',t)}
 };
 hit(b,1);
 if(e.type==='arty')for(let t of s.entities)if(t!==b&&t.team!==e.team&&t.hp>0&&near(t,b,66))hit(t,.48);
}
function separate(s){
 const arr=s.entities;
 for(let k=0;k<arr.length;k++){
  const e=arr[k],cfg=spec[e.type];
  if(cfg.building)continue;
  for(let j=0;j<arr.length;j++){
   const other=arr[j],c=spec[other.type];
   if(!c.building&&j<=k)continue;
   const r=(c.r+cfg.r)*(c.building?1:.96),x=e.x-other.x,y=e.y-other.y;
   if(Math.abs(x)>=r||Math.abs(y)>=r)continue;
   const d=Math.sqrt(x*x+y*y);
   if(d>=r)continue;
   const m=(r-d)*(c.building?1:.47),dx=d?x*m/d:m,dy=d?y*m/d:0;
   e.x+=dx;e.y+=dy;if(!c.building){other.x-=dx;other.y-=dy}
  }
  e.x=clamp(e.x,18,1982);e.y=clamp(e.y,18,1982)
 }
}
function aiTurn(s){
 const army=s.entities.filter(e=>e.team===1),has=t=>army.some(e=>e.type===t),easy=s.ai==='easy';
 const build=(type,x,y)=>{
  for(let n=0;n<24;n++)if(!command(s,1,{op:'build',type,x:x+Math.cos(n*2.4)*n*9,y:y+Math.sin(n*2.4)*n*9}))return true;
 };
 if(!has('refinery'))build('refinery',1717,461);
 else if(!has('miner'))command(s,1,{op:'train',type:'miner'});
 else if(!has('power'))build('power',1765,290);
 else if(!has('factory'))build('factory',1650,201);
 else if(!has('barracks'))build('barracks',1543,339);
 else if(!has('turret')&&s.tick>400)build('turret',1480,497);
 else if(s.tick%(easy?100:60)===0){
  const type=['rifle','tank','rocket','tank','arty','jeep','rocket'][Math.floor(s.tick/(easy?100:60))%7];
  command(s,1,{op:'train',type});
 }
 const idle=army.filter(e=>!spec[e.type].building&&e.type!=='miner'&&!e.to&&!e.target);
 if(s.tick>=(easy?850:520)&&idle.length>=(easy?6:7)){
  command(s,1,{op:'march',ids:idle.map(e=>e.id),...bases[0]});
 }
}
export function step(s){
 if(s.winner!==-1)return;
 s.tick++;
 s.effects=s.effects.filter(f=>f.t>s.tick-16).slice(-140);
 if(s.ai&&s.tick%20===0)aiTurn(s);
 const eco=s.players.map((_,i)=>economy(s,i));
 const buildings=s.entities.filter(e=>spec[e.type].building);
 const keys=new Map(s.entities.map(e=>[e.id,e]));
 const seen=new Set();
 for(let e of [...s.entities]){
  if(e.hp<=0)continue;
  const cfg=spec[e.type],low=eco[e.team].low;
  e.moving=false;
  if(e.flash)e.flash=Math.max(0,e.flash-.55);
  if(e.progress<1){
   e.progress=Math.min(1,e.progress+DT/cfg.secs*(low&&e.type!=='power'?.45:1));
   if(e.progress===1){event(s,'ready',e);if(e.type==='refinery'&&eco[e.team].count<LIMIT)spawn(s,e,'miner')}
   continue;
  }
  if(e.q?.length){
   const job=e.q[0];job.remaining-=DT*(low?.4:1);
   if(job.remaining<=0&&eco[e.team].count<LIMIT){const v=spawn(s,e,job.type);eco[e.team].count++;e.q.shift();event(s,'ready',v)}
  }
  if(e.type==='miner'){harvest(s,e,buildings);continue}
  if(!cfg.range)continue;
  if(!cfg.building&&near(e,{x:1000,y:1000},120))seen.add(e.team);
  if(e.type==='turret'&&low)continue;
  e.cd=Math.max(0,(e.cd||0)-DT);
  let b=keys.get(e.target);
  if(!b||b.hp<=0){e.target=0;b=null}
  const within=t=>near(e,t,cfg.range+spec[t.type].r);
  if(!b&&(!e.forced||!e.to)){
   b=closest(e,s.entities,t=>t.team!==e.team&&t.hp>0&&within(t)&&spec[t.type].range);
   if(!b)b=closest(e,s.entities,t=>t.team!==e.team&&t.hp>0&&within(t));
  }
  if(b&&within(b)){
   e.aim=face(e,b);
   if(e.type==='rifle'||e.type==='rocket')e.angle=e.aim;
   if(!e.cd)shoot(s,e,b);
  }else if(!cfg.building){
   if(b)walk(e,b,buildings);
   else if(e.to){
    if(near(e,e.to,10)||buildings.some(t=>near(t,e.to,spec[t.type].r+cfg.r)&&near(t,e,spec[t.type].r+cfg.r+15)))e.to=null;
    else walk(e,e.to,buildings);
   }
  }
 }
 separate(s);
 s.point=seen.size===1?[...seen][0]:-1;
 if(s.tick%10===0)s.players.forEach((p,i)=>{if(!p.out){const bonus=i===s.point?23:5;p.cash+=bonus;p.earned+=bonus}});
 for(const b of buildings)if(b.type==='hq'&&b.hp<=0)eliminate(s,b.team);
 s.entities=s.entities.filter(e=>e.hp>0);
}
