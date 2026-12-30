// Each transaction is evaluated on a draft. A failed transfer leaves both vessels unchanged.
(() => {
'use strict';
const C={i:Inorg,o:Org};
const catalog=[...Inorg.items,...Org.items],get=id=>catalog.find(r=>r.id===id);
const kinds={
 beaker:['烧杯',100,'混合、加热与滴定'],flask:['锥形瓶',150,'摇匀、接收滤液或回流'],
 round:['圆底烧瓶',100,'有机反应与冷凝回流'],tube:['试管',25,'小剂量对比实验'],
 cylinder:['量筒',50,'量取和转移液体'],separator:['分液漏斗',125,'静置后分取上下层']
};
const vessel=['beaker','flask','round'];
const gear={
 heater:['恒温加热台','可设定温度，推动受热反应',vessel],
 stirrer:['磁力搅拌子','搅拌时连续混合两个时段',vessel],
 condenser:['回流冷凝器','回收挥发组分，减少有机物损失',['flask','round']],
 probe:['数字探针','监测温度，适用时显示 pH',[...vessel,'cylinder']],
 filter:['过滤漏斗','作为接收端过滤转入的样品',['beaker','flask']],
 burette:['滴定管','逐滴加入，每滴 0.05 mL',['beaker','flask']]
};
const top=['condenser','filter','burette','probe'];
const newV=(id,kind,x,z,gear=[])=>({id,kind,x,z,gear,sys:null,s:null});
const clone=x=>JSON.parse(JSON.stringify(x));
const fmt=x=>String(+Number(x).toFixed(3));
const getSys=id=>id.startsWith('o_')?'o':'i';
function view(a){
  const v=a.sys?C[a.sys].view(a.s):C.i.view(C.i.create());
  const capacity=kinds[a.kind][1];
  return {...v,capacity,fill:v.vol>0?Math.min(1,v.vol/capacity):(v.precip||v.metal) ? .036 : 0}
}
function check(a){
  const v=view(a);
  if(!isFinite(v.vol)||v.vol<0||v.vol>v.capacity+1e-7)throw Error(a.id+' 号容量 '+v.capacity+' mL，剩余空间不足。请减少用量或换容器。');
  if(!v.vol&&!v.contents.length&&!v.precip&&!v.metal){a.s=null;a.sys=null}
}
function description(a){return a.id+' · '+kinds[a.kind][0]}
function active(d){return d.parts.find(p=>p.id===d.cur)}
function prepare(a,sys){
 if(a.sys&&a.sys!==sys)throw Error('此容器属于另一反应体系，请选空容器或新建装置。');
 if(!a.sys){a.sys=sys;a.s=C[sys].create()}
}
function checkRes(result){if(result.error)throw Error(result.message);return result}
function install(a,id){
 if(!gear[id]?.[2].includes(a.kind))throw Error('不适用于'+kinds[a.kind][0]+'，请选择'+gear[id][2].map(k=>kinds[k][0]).join('、')+'。');
 const on=a.gear.includes(id);
 if(top.includes(id))a.gear=a.gear.filter(k=>!top.includes(k));
 if(on)a.gear=a.gear.filter(k=>k!==id);else a.gear.push(id);
 return {desc:(on?'拆下':'安装')+gear[id][0],message:on?'附件已拆下。':gear[id][1]+'。'}
}
// Reconcile shared aqueous stocks by composition, never just by the name on the bottle.
function common(s,sys){
 const allowed=sys==='o'?['water','cat','brine','base']:['na','h','oh','cl','hac','ac'];
 return Object.entries(s.n).every(([k,v])=>v<1e-9||allowed.includes(k))
}
function convert(s,sys){
 if(!common(s,sys))throw Error('该跨体系组合尚未建模。请换空容器，原样品已保留。');
 if(sys==='i')return Org.fromAqueous(s);
 const dest=Inorg.create(),{cat=0,base=0,brine=0}=s.n;
 dest.vol=Org.view(s).vol;dest.temp=s.temp;
 Object.assign(dest.n,{na:base+brine,cl:cat+brine,h:cat,oh:base});
 return dest
}
function compatible(a,id){
 if(!a.sys||a.sys===getSys(id)||common(a.s,a.sys))return true;
 return ['water','o_water','base','naoh','acid','hcl','nacl','hac','naac','o_base','o_brine','o_cat'].includes(id)
}
function combine(a,sample,sys){
 if(a.sys&&a.sys!==sys){
   if(common(sample,sys)&&(sys==='o'||!common(a.s,a.sys)))sample=convert(sample,sys);
   else {a.s=convert(a.s,a.sys);a.sys=sys}
 }else prepare(a,sys);
 return checkRes(C[a.sys].merge(a.s,sample))
}
function dose(a,id,amount){
 const r=get(id);if(!r||!Number.isFinite(amount)||amount<r.min-1e-6||amount>r.max+1e-6||Math.abs(Math.round(amount/r.step)-amount/r.step)>1e-6)throw Error('用量不在有效范围。');
 const sys=getSys(id);let res;
 if(a.sys&&a.sys!==sys){
    const sample=C[sys].create();
    checkRes(C[sys].act(sample,{type:'add',id,amount}));
    res=combine(a,sample,sys)
 }else{
    prepare(a,sys);
    res=checkRes(C[sys].act(a.s,{type:'add',id,amount}));
 }
 check(a);
 return {...res,desc:'加入'+r.name+' '+fmt(amount)+' '+r.unit,fx:{...r,attached:a.gear.includes('burette')||a.gear.includes('condenser')}};
}
function action(a,type,temp){
 if(!a.sys)throw Error('容器是空的，请先选择试剂。');
 if(type==='heat'&&!a.gear.includes('heater'))throw Error('请先安装恒温加热台。');
 let repeat=type==='stir'&&a.gear.includes('stirrer')?2:1,results=[];
 for(let i=0;i<repeat;i++)results.push(checkRes(C[a.sys].act(a.s,{type,temp,dt:1,reflux:a.gear.includes('condenser')})));
 check(a);
 return {...results.at(-1),equations:[...new Set(results.flatMap(t=>t.equations||[]))],
 desc:({wait:'静置一个时段',heat:'恒温 '+temp+' °C',cool:'冷却至 25 °C',stir:repeat===2?'磁力搅拌两个时段':'手动混匀'})[type],
 effect:results.some(r=>r.effect==='bubbles')?'bubbles':type}
}
function move(d,id,percent,mode){
 const a=active(d),b=d.parts.find(p=>p.id===id);
 if(!b||b===a)throw Error('请选择另一个接收容器。');
 if(!a.sys||!view(a).vol)throw Error('请先选择有液体的供样容器。');
 if(mode==='filter'&&!b.gear.includes('filter'))throw Error('请在接收端安装过滤漏斗。');
 if(['lower','upper'].includes(mode)&&(a.kind!=='separator'||a.sys!=='o'||!view(a).layer))throw Error('请将两相样品转入分液漏斗，静置后再分液。');
 if(!['lower','upper','filter','pour'].includes(mode))throw Error('操作无效。');
 if(mode!=='filter'&&b.gear.includes('filter'))throw Error('接收端装有过滤漏斗，请改用过滤或先拆下。');
 if(mode==='pour'&&view(a).metal&&percent<100)throw Error('金属不能按比例拆分，请选择过滤转移。');

 const api=C[a.sys],part=checkRes(api.split(a.s,percent/100,mode));
 const ml=api.view(part.sample).vol;
 const res=combine(b,part.sample,a.sys);check(a);check(b);
 d.cur=id;
 return {desc:a.id+' → '+b.id+' '+({filter:'过滤',pour:'移取',upper:'取上层',lower:'取下层'})[mode]+' '+fmt(ml)+' mL',
 message:(mode==='filter'?'已收集滤液，滤渣归还原容器。':part.message)+res.message,
 equations:res.equations||[],effect:res.effect==='bubbles'?'bubbles':'pour',fx:{id:'transfer',color:'#57e7cf',unit:'mL',from:a.id}};
}
function add(d,kind,gear=[]){
 const id=[...'ABCDEFGH'].find(i=>!d.parts.some(p=>p.id===i));
 if(!id)throw Error('台面已有 8 件容器，请先收起一件。');
 let coords=[[0,.45],[-2.63,-.4],[2.63,-.4],[5.28,-.33],[-5.28,-.33],[-1.35,-3.15],[1.35,-3.15],[-4.1,-3.15],[4.1,-3.15],[-3,2.65],[3,2.65],[0,-2.6],[0,3.15],[-5.65,2.7],[5.65,2.7]];
 let pt=coords.find(([x,z])=>d.parts.every(p=>Math.hypot(x-p.x,z-p.z)>2.45));
 if(!pt)throw Error('容器间距不足，请拖动已有仪器腾出空间。');
 const a=newV(id,kind,...pt,gear);d.parts.push(a);d.cur=id;return a
}
function fresh(blank=false){
 const d={cur:'A',parts:[newV('A','beaker',0,.73,blank?[]:['heater'])],log:[],idea:null,history:[]};
 if(!blank){
  d.parts.push(newV('B','flask',-2.63,-.43),newV('C','cylinder',2.5,-.47));
  dose(d.parts[0],'cuso4',40);dose(d.parts[1],'fecl3',45);
 }
 return d
}
const ideas=[...Inorg.examples,...Org.examples];
function stateLog(a,res){
 const v=view(a);
 return {id:a.id,desc:res.desc,message:res.message,equations:res.equations||[],label:v.label,
    values:[fmt(v.vol)+' mL',v.temp+' °C',v.ph!=null?'pH '+fmt(v.ph):'',...v.stats.map(s=>s.label+' '+s.value)].filter(Boolean).join(' · ')}
}
function transaction(old,run){
 const {history,log,...snap}=old,d=clone(snap);
 const res=run(d);
 if(res.error)throw Error(res.message);
 const row=stateLog(active(d),res);
 d.history=[...history.slice(-23),{...snap,logLen:log.length}];
 d.log=[...log,row];if(d.log.length>200){d.log=d.log.slice(-200);d.history=d.history.map(t=>({...t,logLen:t.logLen-1}))}
 return {d,res}
}
function undo(d){
 const old=d.history.at(-1);if(!old)return d;
 const {logLen,...snap}=old;
 return {...snap,history:d.history.slice(0,-1),log:d.log.slice(0,logLen)}
}
globalThis.Desk={C,catalog,get,compatible,kinds,gear,top,view,active,prepare,install,dose,action,move,add,fresh,description,ideas,transaction,undo,fmt,clone,getSys}
})();
