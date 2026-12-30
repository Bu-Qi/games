(()=>{
'use strict';
const {view,active,clone,fmt}=Desk;
const atomicMass={H:1.008,C:12.011,O:15.999,Na:22.99,Cl:35.45};
function weight(formula){
 const f=formula.replace(/[₀-₉]/g,c=>c.charCodeAt(0)-8320).replace(/\(([A-Za-z0-9]+)\)(\d*)/g,(_,s,n)=>s.repeat(Number(n||1)));
 return Array.from(f.matchAll(/([A-Z][a-z]?)(\d*)/g)).reduce((x,m)=>x+atomicMass[m[1]]*Number(m[2]||1),0)
}
const solids={cuh:['氢氧化铜','Cu(OH)₂',97.56],cuo:['氧化铜','CuO',79.545],caco:['碳酸钙','CaCO₃',100.09],znh:['氢氧化锌','Zn(OH)₂',99.39],alh:['氢氧化铝','Al(OH)₃',78],fe2h:['氢氧化亚铁','Fe(OH)₂',89.86],fe3h:['氢氧化铁','Fe(OH)₃',106.87],mgh:['氢氧化镁','Mg(OH)₂',58.32],cah:['氢氧化钙','Ca(OH)₂',74.09],copper:['析出铜','Cu',63.546],iron:['余铁','Fe',55.845],zinc:['余锌','Zn',65.38]};
function components(a){
 if(!a?.s)return [];
 const org=a.sys==='o',r=[];
 for(const [key,n] of Object.entries(a.s.n)){
   if(n<1e-9)continue;
   const p=org?Org.species[key]:null;
   if(!org&&!solids[key])continue;
   const [name,formula,m]=org?[p.name,p.formula,weight(p.formula)]:solids[key];
   const priority=org?(p.ester||p.soap?3:['base','cat','brine','water'].includes(key)?0:1):(['iron','zinc'].includes(key)?0:1);
   r.push({key,name,formula,m,n,mg:n*m,priority})
 }
 return r.sort((a,b)=>b.priority-a.priority||b.mg-a.mg)
}
function assay(a,key){
 const v=view(a),w=Workup.state(a),org=a.sys==='o',r=Pathways.recipes[a.recipe],items=components(a),target=items.find(q=>q.key===(key||r?.target))||items[0];
 const before=target&&a.before?.sys===a.sys?a.before.s.n[target.key]||0:0;
 const mass=items.reduce((x,q)=>x+q.mg,0),solid=!!(v.precip||v.metal);
 let state=!a.sys?'空容器':w.filtered&&w.dry?'固体 · 已干燥':w.filtered?'湿固体':solid?(v.vol?'固液混合物':'固体'):v.layer?'分层液体':v.label==='乳浊液'?'乳浊液':'液体';
 const phase=w.role||v.label;
 let appearance=v.precip?v.label+(w.filtered?'':' · '+(v.settle>.8?(org?'皂粒上浮':'沉淀下沉'):'颗粒悬浮')):v.metal?v.label:v.layer?'上层富有机物，下层为水相':!org?v.label:v.label==='乳浊液'?'乳白色液滴分散':v.color==='#ffcb5c'?'淡黄色油状液体':'近无色液体';
 if(!org&&!solid&&a.sys==='i'&&!a.s.n.i2&&!a.s.n.pp&&!a.s.n.btb&&!a.s.n.mo)appearance=(a.s.n.cu>1e-5?'蓝色':a.s.n.fe3>1e-5?'黄棕色':a.s.n.fe2>1e-5?'浅绿色':'无色')+'溶液';
 const fraction=org&&mass>0?100*target.mg/mass:null;
 const theoretical=a.limit&&a.limit.key===target?.key?a.limit:null;
 const reactionYield=theoretical?100*target.n/theoretical.mmol:null;
 const ratio=before>1e-8?100*target.n/before:null;
 return {v,w,items,target,state,phase,appearance,fraction,ratio,before,theoretical,reactionYield}
}
function copySample(a){const {id,kind,sys,s,gear,recipe}=a;return clone({id,kind,sys,s,gear,recipe})}
function record(old,d,res){
 const a=active(d),b=old.parts.find(x=>x.id===a.id);
 if(['重新布置台面','清洗容器'].includes(res.desc)||res.desc.startsWith('新增')){
    if(res.desc==='清洗容器'){for(const k of ['recipe','cursor','trail','before','limit'])delete a[k]}
    return
 }
 if(res.planned||res.desc.startsWith('收起')||res.desc==='移动仪器')return;
 if(!a?.sys&&!a?.s)return;
 const note=(x,t)=>x.trail=[...(x.trail||[]),t].slice(-36);
 if(res.process){
   a.before=b.before||copySample(b);a.cursor=null;
   note(a,res.desc);
   for(const x of d.parts){
    if(!x.sys||x.id===a.id||old.parts.find(q=>q.id===x.id)?.sys)continue;
    x.before=clone(a.before);x.limit=a.limit;x.recipe=a.recipe;x.cursor=null;x.trail=a.trail.slice();note(x,'从 '+a.id+' 号分出'+Workup.state(x).role)
   }
   return
 }
 if(res.fx?.from){
    const from=res.fx.from,orig=old.parts.find(x=>x.id===from),src=d.parts.find(x=>x.id===from);
    if(!b?.sys){a.limit=orig.limit;a.recipe=orig.recipe;a.trail=orig.trail?.slice()||[];a.before=orig.before||copySample(orig)}
    else {delete a.before;delete a.limit}
    src.cursor=null;
    if(src.sys){note(src,res.desc);src.before=orig.before||copySample(orig)}
    else for(const k of ['recipe','trail','before','limit'])delete src[k];
    a.cursor=null
 }else if(res.fx?.id||res.desc.startsWith('加入')){delete a.before;delete a.limit}
 if(a.cursor!=null&&!/^(安装|拆下)/.test(res.desc)){
   const step=Pathways.recipes[a.recipe]?.steps[a.cursor];
   const matched=step&&(step.type==='add'?step.id===res.fx?.id&&res.desc==='加入'+Desk.get(step.id).name+' '+fmt(step.amount)+' '+Desk.get(step.id).unit:
    step.type==='heat'?res.desc==='恒温 '+step.temp+' °C'&&(!step.reflux||a.gear.includes('condenser')):step.type===res.effect);
   a.cursor=matched?a.cursor+1:null;
   if(a.cursor===Pathways.recipes[a.recipe]?.steps.length)a.limit=Pathways.limit(a.recipe)
 }
 note(a,res.desc)
}
function process(d,id){const r=Workup.run(d,id);return {...r,process:id}}
function next(a){
 const w=Workup.state(a),v=view(a),ops=Workup.list(a);
 if(!ops.length||w.distilled||w.filtered&&w.dry)return '';
 const solid=!!(v.precip||v.metal),isSoap=a.sys==='o'&&Object.keys(a.s.n).some(k=>Org.species[k]?.soap);
 const path=solid||isSoap?['cool','settle',w.filtered?'':solid?'filter':'brine',w.washed?'':'wash','dry']:['cool','settle',v.layer?'separate':'','dry','distill',w.separated||w.washed?'':'brine'];
 return path.find(id=>id&&ops.some(q=>q.id===id&&!q.reason))||''
}
globalThis.Samples={weight,components,assay,record,process,next};
})();
