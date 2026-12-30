// Commission contracts are evaluated against the material left in vessel A.
// No step list, imported product or recipe completion flag can satisfy an order.
(()=>{
'use strict';
const D=Desk,W=Workup;
const levels=[
 {name:'墨色修复',desc:'修复师要一批黑色颜料。杯中已有 20 mL 硫酸铜溶液。',rank:1},
 {name:'果香留样',desc:'为调香师分离乙酸异戊酯。烧瓶中已有 6 mL 乙酸。',rank:2},
 {name:'双油配皂',desc:'为样品库制作复配皂。瓶中已有 1 mL 三油酸甘油酯。',rank:2},
 {name:'双酯天平',desc:'两种醇竞争同一份酸。瓶中已有 10 mL 丙酸。',rank:3}
];
const targets=[
 ['cuso4',20],['o_acetic',6],['o_triolein',1],['o_propionic',10]
];
// Reagent stock sizes are discrete game choices, not real-world protocols.
const stock=[
 [['cuso4',10,'硫酸铜'],['naoh',5,'氢氧化钠'],['naoh',10,'氢氧化钠'],['hcl',5,'稀盐酸'],['fecl3',10,'氯化铁']],
 [['o_acetic',4,'乙酸'],['o_isoamyl',4,'异戊醇'],['o_ethanol',4,'乙醇'],['o_cat',1,'酸催化液']],
 [['o_triolein',1,'三油酸甘油酯'],['o_trilinolein',1,'亚油酸甘油酯'],['o_base',2,'氢氧化钠'],['o_base',4,'氢氧化钠']],
 [['o_propionic',4,'丙酸'],['o_ethanol',2,'乙醇'],['o_isoamyl',2,'异戊醇'],['o_cat',1,'酸催化液']]
];
const hints=[
 ['黑色来自氧化铜。先看杯里有没有蓝色氢氧化铜，别让其他沉淀混进成品。','每份铜离子需要两份氢氧根。按浓度乘体积比较两者，盐酸会消耗碱或溶解固体。','加热使蓝色沉淀转成黑色氧化物。分离后，夹在滤饼中的盐需要用水洗去。'],
 ['目标酯的名称给出了酸和醇的线索。换一种醇可能生成另一种酯。','加热与酸催化会加快可逆酯化。催化液也会带入水，过量的醇会影响样品组成。','冷却后检查能否分层。盐水洗涤能除去部分杂质，也会损失酯。前段馏分不一定更富含目标酯。'],
 ['两种油脂分别提供两种脂肪酸根。油酸钠占比按两种皂的质量计算。','每份甘油三酯完全皂化要消耗三份碱。搅拌能改善接触，过多碱会增加洗涤负担。','冷却后用浓盐水降低皂的溶解度。过滤留下的皂粒仍夹带母液，考虑怎样降低残碱。'],
 ['丙酸乙酯和丙酸异戊酯分别来自乙醇与异戊醇。相同体积的两种醇对应不同物质的量。','丙酸乙酯占比的分母是两种酯的质量和，总酯含量的分母是主瓶里所有物质的质量。','盐水洗涤可去掉部分亲水杂质。分馏更容易把较易挥发的丙酸乙酯带入前段，也会损失总量。']
];
function create(i,seed){
 if(!Number.isInteger(i)||!levels[i])throw Error('委托编号无效。');
 const d=D.fresh(true),a=D.active(d);
 a.kind=i?'round':'beaker';a.gear=i?['heater','condenser']:['heater'];
 D.dose(a,...targets[i]);
 return {i,seed:seed>>>0,d,feed:{[targets[i][0]]:targets[i][1]}};
}
const clamp=x=>Math.min(1,Math.max(0,x));
const fixed=(x,p=1)=>Number(x.toFixed(p));
const pct=x=>x==null?'—':fixed(x,2)+'%';
const g=x=>fixed(x,3)+' g';
const micro=x=>x>0&&x<.001?'＜0.001 μmol':fixed(x,3)+' μmol';
const ratio=(a,b)=>b>0?100*a/b:null;
function inspect(s){
 const {i,d}=s,k=s.seed%3,a=D.active(d),w=W.state(a),n=a.s.n;
 const items=Samples.components(a),mass=items.reduce((z,x)=>z+x.mg,0)/1000;
 const amount=key=>(items.find(x=>x.key===key)?.mg||0)/1000;
 const solid=i===0||i===2,done=w.dry&&(solid?w.filtered:w.separated),v=D.view(a);
 let quantity,min,share,lo,hi=100,goal,bonus,stats,points,explain,miss;
 if(i===0){
   quantity=amount('cuo')*1000;min=[200,215,225][k];share=ratio(quantity,mass*1000);lo=90;
   const sodium=n.na*1000;
   goal='交干燥固体，氧化铜 ≥'+min+' mg，且占固体质量 ≥90%';
   stats=[['氧化铜',fixed(quantity,2)+' mg'],['占固体',pct(share)],['残钠',micro(sodium)]];
   bonus='氧化铜 ≥300 mg、残钠 ≤1 μmol 各加一星';
   points=[quantity>=300,sodium<=1];
   explain='氢氧化铜受热脱水转成氧化铜。洗涤可减少母液中的钠盐，不能洗走混入的其他沉淀。';
   miss=['氧化铜不足，检查铜盐、碱和受热程度。','固体中氧化铜占比偏低，检查残留的其他沉淀。'];
 }else if(i===1){
   quantity=amount('acetic_isoamyl');min=[4,4.2,4.4][k];share=ratio(quantity,mass);lo=55;
   goal='交分液干燥后的乙酸异戊酯 ≥'+min+' g，质量分数 ≥55%';
   stats=[['目标酯',g(quantity)],['质量分数',pct(share)],['主样',w.role||v.label]];
   bonus='目标酯 ≥5 g、质量分数 ≥70% 各加一星';
   points=[quantity>=5,share>=70];
   explain='乙酸与异戊醇可逆生成目标酯。洗涤会把部分酸和醇带往水相，反复洗涤也会损失酯。';
   miss=['目标酯不足，检查醇的选择和分离损失。','原料或其他酯过多，试着改变配比和洗涤次数。'];
 }else if(i===2){
   const oleate=amount('triolein_soap'),alkali=(n.base||0)*1000;
   quantity=oleate+amount('trilinolein_soap');min=3;share=ratio(oleate,quantity);lo=[33,43,53][k];hi=lo+14;
   goal='交干燥双皂 ≥3 g，油酸钠占两种皂质量的 '+lo+'–'+hi+'%';
   stats=[['两皂合计',g(quantity)],['油酸钠占比',pct(share)],['余碱',micro(alkali)]];
   bonus='两皂 ≥3.6 g、余碱 ≤1 μmol 各加一星';
   points=[quantity>=3.6,alkali<=1];
   explain='两种油脂决定皂的构成。碱量、加热和混合影响转化，冷盐水洗涤能降低夹带的余碱。';
   miss=['两种皂总量不足，检查油脂和碱的投料及转化。','油酸钠比例不对，调整两种油脂的配比。'];
 }else{
   const ethyl=amount('propionic_ethanol');
   quantity=ethyl+amount('propionic_isoamyl');min=4.5;share=ratio(ethyl,quantity);lo=[41,51,61][k];hi=lo+10;
   const fraction=ratio(quantity,mass);
   goal='交分液干燥后的双酯 ≥4.5 g，丙酸乙酯占两酯质量的 '+lo+'–'+hi+'%';
   stats=[['两酯合计',g(quantity)],['丙酸乙酯占比',pct(share)],['总酯含量',pct(fraction)]];
   bonus='两酯 ≥5.5 g、总酯含量 ≥70% 各加一星';
   points=[quantity>=5.5,fraction>=70];
   explain='两种醇争夺丙酸。分馏会让前段偏向较易挥发的丙酸乙酯，分离前后的比例可能不同。';
   miss=['两种酯总量不足，注意平衡和馏分损失。','丙酸乙酯的质量占比超出委托范围，调整醇比或分离方式。'];
 }
 const qok=quantity>=min,pok=share!=null&&share>=lo&&share<=hi;
 const stars=done&&qok&&pok?1+points.filter(Boolean).length:0;
 const closeness=share==null?0:clamp(1-Math.max(lo-share,share-hi,0)/Math.max(hi-lo,25));
 const progress=stars?1:Math.min(.99,.42*clamp(quantity/min)+.32*closeness+.13*Number(solid?w.filtered:w.separated)+.13*Number(done));
 const mistake=!done?'还未得到符合要求的干燥样品。':!qok?miss[0]:!pok?miss[1]:'';
 return {goal,stats,bonus,stars,progress,mistake,explain,done,w,v};
}
const post={
 cool:['冷却','降到室温','snow'],brine:['浓盐水','洗涤分层','drop'],settle:['静置','让各相分开','wait'],
 separate:['分液','保留上层','split'],filter:['过滤','保留湿固体','filter'],wash:['洗涤','带走母液','drop'],
 dry:['干燥','移去水分','wait'],distill:['分馏','改收前段','gear']
};
function options(s,q){
 const {w,v,stars,done}=q,a=D.active(s.d),i=s.i,actions=[];
 const ops=W.list(a).filter(x=>!x.reason);
 const has=id=>ops.some(x=>x.id===id);
 function process(id){
   if(!has(id))return;
   if(s.d.parts.length>=8&&['brine','wash','distill'].includes(id))return;
   const [label,sub,icon]=post[id];
   actions.push({id,label,sub:id==='brine'&&i===2?'盐析皂粒':sub,icon});
 }
 function button(id,label,sub,icon){actions.push({id,label,sub,icon})}
 if(w.filtered){
   process('wash');process('dry');
 }else if(v.temp>35){
   button('cool','冷却','降到室温','snow');
   button('heat60','恒温','60 °C','heat');button('heat80','恒温','80 °C','heat');
   button('stir','搅拌','改善混合','stir');button('wait','静置','保持温度','wait');
 }else if(w.separated||w.dry){
   process('dry');process('distill');process('brine');
 }else{
   for(const [r,x,title] of stock[i]){
     const total=s.feed?.[r]||0,sub=!i?(['cuso4','fecl3'].includes(r)?'0.1M':'0.4M')+'＋'+x+'mL':total?'已'+total+'＋'+x+'mL':i===2&&r!=='o_base'?'甘油三酯＋1mL':'＋'+x+' mL';
     actions.push({id:r+'_'+x,label:title,sub,reagent:r,disabled:v.vol+x>v.capacity+1e-6});
   }
   button('heat60','恒温','60 °C','heat');button('heat80','恒温','80 °C','heat');
   if(i)button('stir','搅拌','改善混合','stir');
   process('settle');process('filter');process('separate');
   if(!has('filter')&&(!has('settle')||!w.washed))process('brine');
 }
 actions.push({id:'submit',label:'交付样品',sub:stars?'符合委托':done?'未达标会失败':'待分离干燥',icon:'check',disabled:!done,primary:!!stars});
 return actions;
}
function read(s){
 const q=inspect(s);
 return {goal:q.goal,stats:q.stats,actions:options(s,q),hints:hints[s.i].slice(),progress:q.progress,bonus:q.bonus};
}
function act(s,id){
 if(s.closed)return {msg:'这份委托已结算。'};
 const q=inspect(s),choice=options(s,q).find(x=>x.id===id);
 if(!choice||choice.disabled)return {msg:id==='submit'?'请先完成分离和干燥。':'当前不能这样操作。'};
 if(id==='submit'){
   s.closed=true;
   return {end:q.stars?'win':'loss',stars:q.stars,msg:q.stars?'样品通过验收。':q.mistake,detail:q.mistake+q.explain};
 }
 try{
   const result=D.transaction(s.d,d=>{
     const a=D.active(d);
     if(choice.reagent)return D.dose(a,choice.reagent,Number(id.split('_').at(-1)));
     if(id==='cool')return D.action(a,'cool');
     if(id==='heat60'||id==='heat80')return D.action(a,'heat',Number(id.slice(4)));
     if(id==='stir'||id==='wait')return D.action(a,id);
     return W.run(d,id);
   });
   // The campaign owns undo and persistence. Keep only the latest lab observation.
   result.d.history=[];result.d.log=result.d.log.slice(-1);s.d=result.d;
   const {res}=result,next=inspect(s);
   let msg=res.message||res.desc;
   if(choice.reagent){
     const key=choice.reagent;
     s.feed??={[targets[s.i][0]]:targets[s.i][1]};
     s.feed[key]=(s.feed[key]||0)+Number(id.split('_').at(-1));
     msg=D.get(key).name+'累计投入 '+s.feed[key]+' mL。'+(msg.split('。').find(Boolean)||next.v.label)+'。';
   }else if(next.done)msg=next.stars?'样品达到委托要求，现可交付。':next.mistake;
   else if(id==='cool')msg='冷却至室温。'+next.v.label+'，可检查分离条件。';
   else if(id==='brine')msg=s.i===2?'盐水已加入，静置后观察皂粒。':'盐水已加入，静置后观察分层。';
   else if(id==='filter')msg='湿固体已收集，仍夹带少量母液。';
   else if(id==='separate')msg='已分出水相。比较主样的质量和组成。';
   else if(id==='wash')msg='已洗去部分母液，可继续洗涤或干燥。';
   else if(msg.length>44)msg=next.v.label+'。'+msg.split('。').find(Boolean)+'。';
   return {msg,effect:res.effect||'mix',fx:res.fx};
 }catch(e){return {msg:e.message}}
}
globalThis.Synthesis={levels,create,read,act};
})();
