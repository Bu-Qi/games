// Anonymous, generated spectra from the same fragment library as the free laboratory.
// All public clues are a function of measured values, never the hidden sample label.
(() => {
'use strict';
const modes={ir:'红外',c:'¹³C 碳谱',h:'¹H 氢谱'};
const labels={br:'宽峰',s:'单峰',d:'双峰',t:'三重峰',q:'四重峰',sept:'七重峰',m:'多重峰'};
const compounds={
 ethanol:['乙醇','CH₃CH₂OH'],
 acetic:['乙酸','CH₃COOH'],
 acetic_ethanol:['乙酸乙酯','CH₃COOCH₂CH₃'],
 isopropanol:['异丙醇','(CH₃)₂CHOH'],
 propanol:['正丙醇','CH₃CH₂CH₂OH'],
 butanol:['正丁醇','CH₃(CH₂)₃OH'],
 acetic_isopropanol:['乙酸异丙酯','CH₃COOCH(CH₃)₂'],
 acetic_propanol:['乙酸正丙酯','CH₃COOCH₂CH₂CH₃'],
 propionic_ethanol:['丙酸乙酯','CH₃CH₂COOCH₂CH₃'],
 triolein:['三油酸甘油酯','甘油三酯 · 每链一个双键'],
 trilinolein:['三亚油酸甘油酯','甘油三酯 · 每链两个双键'],
 triolein_soap:['油酸钠','钠皂 · 每链一个双键'],
 trilinolein_soap:['亚油酸钠','钠皂 · 每链两个双键']
};
const pools=[
 ['ethanol','acetic','acetic_ethanol'],
 ['isopropanol','propanol','butanol'],
 ['acetic_isopropanol','acetic_propanol','propionic_ethanol'],
 ['triolein','trilinolein','triolein_soap','trilinolein_soap']
];
const guidance=[
 '先找 1700 cm⁻¹ 附近的羰基，再看是否同时出现宽阔的 O–H 吸收。醇、羧酸和酯的组合都不同。',
 '去耦碳谱中一组等效碳只出一根线，别用峰高数碳。氢谱中两个等效甲基可贡献一个 6 H 的双峰。',
 '乙酰基会给出约 2.05 ppm 的 3 H 单峰。另看与氧相连的氢是 1 H 七重峰、2 H 三重峰还是 2 H 四重峰。',
 '红外的酯羰基和羧酸盐双带可区分油脂与钠皂。再查氢谱中约 2.78 ppm 处是否有夹在两个双键之间的 CH₂。'
];
function signals(k,mode){
 const sample={sys:'o',s:{n:{[k]:1}}};
 // Strip chemical identifiers and detailed structural assignments.
 return Spectra.project(sample,mode).peaks.map(({x,n,m,j,w,weight})=>({x,n,m,j,w,weight}));
}
const fixed=(x,mode)=>x.toFixed(mode==='ir'?0:mode==='h'?2:1);
function describe(p,mode){
 if(mode==='ir')return (p.w>100?'宽带':'吸收带');
 if(mode==='c')return '宽带去耦';
 return p.n+' H · '+labels[p.m]+(p.j?' · J ≈ '+p.j+' Hz':'');
}
function peakInfo(p,t){
 const {x,m,n}=p;
 if(t==='ir'){
  if(x>3200)return '醇羟基可形成氢键，O–H 的伸缩吸收常较宽。';
  if(x===2860)return '非常宽的吸收覆盖烷基区，结合羰基峰判断是否含羧基。';
  if(x>=3000)return '可能来自双键碳上的 C–H。';
  if(x>2800)return '烷基的 C–H 伸缩振动。仅靠它很难区分碳链。';
  if(x>=1730)return '强吸收落在饱和酯的羰基伸缩区。';
  if(x>=1700)return '检查附近是否还有很宽的 O–H 吸收，两者同时出现支持羧酸。';
  if(x>1600)return '烯烃 C=C 伸缩带可能较弱。';
  if(x>1400)return '羧酸根常有两条伸缩带，注意 1560 和 1425 cm⁻¹ 是否成对出现。';
  return '这一带可能有 C–O 伸缩。结合高波数区的羰基和羟基带判断。';
 }
 if(t==='c'){
  if(x>150)return '处于羧酸或酯的羰基碳区。';
  if(x>50)return '很可能是直接连氧的饱和碳。';
  return '烷基碳信号，等效的两个甲基可能只产生一条线。';
 }
 if(x>10)return '低场宽峰常来自羧酸的可交换氢，实际位移受环境影响。';
 if(m==='br')return '可交换氢的峰形与积分容易变化。';
 if(m==='sept')return '与六个近似等效的氢耦合，找一组具有相同 J 值的双峰。';
 if(m==='d'&&n===6)return '两个等效甲基合计 6 H，双峰提示相邻位置上有一个氢。';
 if(x>5.3)return '双键上的氢落在烯氢区。';
 if(x>5.2)return '此位置可见酯化甘油骨架上的次甲基氢。';
 if(x>4.13)return '此区的多重峰可能来自甘油骨架两端的 O–CH₂。';
 if(x>3.4)return '与氧相连的碳上有氢。'+(m==='q'?'四重峰提示邻近一个甲基。':'三重峰提示邻近一个亚甲基。');
 if(x>2.6)return '两个双键之间的亚甲基会在这里出峰。';
 if(m==='s')return '该甲基没有可见邻氢裂分，位移也符合邻近羰基的环境。';
 if(m==='q')return '这组亚甲基与相邻甲基耦合。查看是否有 J 值相同的三重峰。';
 if(x>2.1)return '这个亚甲基可能紧邻羰基。';
 if(x<1.3&&m==='t')return '末端甲基与相邻亚甲基的两个氢耦合。';
 return '不同邻氢的耦合可能叠在一起，需要结合其余峰组判断。';
}
const levels=[
 {name:'无字瓶签',desc:'标签被水浸掉了，靠官能团找回对应的试剂。',rank:1},
 {name:'消失的碳',desc:'库房少算了一个碳，还是两个碳在共享峰位？',rank:1},
 {name:'同式异构',desc:'三份香料酯的分子式相同，辨认酯键两侧的结构。',rank:2},
 {name:'皂化疑云',desc:'工厂的原料和成品混放，查出油脂种类及皂化状态。',rank:3}
];
const hints=[
 ['先比较乙醇、乙酸、乙酸乙酯中各有什么官能团。','红外中酯羰基约在 1740 cm⁻¹，羧酸羰基则在约 1712 cm⁻¹。','同时有羰基和 O–H 宽带选羧酸。只见羰基选酯，只见羟基选醇。'],
 ['用去耦碳谱，数不同碳环境的信号。','直链候选醇的一端有羟基，两端不等效。支链候选醇的两个甲基等效。','在这三种醇中，2、3、4 组碳信号分别对应异丙醇、正丙醇和正丁醇。'],
 ['这三种酯的羰基很像。先测氢谱，找 4 到 5.1 ppm 之间的信号。','与氧相连的 CH 或 CH₂，受邻近 n 个近似等效氢影响会裂分为 n+1 条线。','1 H 七重峰选异丙酯，2 H 四重峰选乙酯，2 H 三重峰选正丙酯。'],
 ['先测红外查官能团，再测氢谱查双键之间的亚甲基。','酯羰基约 1745 cm⁻¹。钠皂的羧酸根在约 1560 与 1425 cm⁻¹ 有一对吸收。','这两类链中，只有亚油酸链在 2.78 ppm 附近有夹在两个双键之间的 CH₂。']
];
const rules=['任选一谱','须测碳谱或氢谱','须测氢谱','须测红外及氢谱'];
const goals=[
 '任选一种谱，找出瓶中的未知物。',
 '三种醇中哪种符合样品？测碳谱或氢谱后，点选试剂提交鉴定。',
 '找出这份 C₅H₁₀O₂ 香料酯的结构，测氢谱后点选答案。',
 '原料还是钠皂？测红外与氢谱，确定油脂或皂的碳链。'
];
const cost={ir:1,c:2,h:3};
const budgets=[4,5,5,4],targets=[1,2,3,4];
const options=[['ir','h','c'],['ir','h','c'],['ir','h','c'],['ir','h']];
const short={
 ethanol:'CH₃CH₂OH',acetic:'CH₃COOH',acetic_ethanol:'乙酸 + 乙醇',
 propanol:'直链 · 3 个碳',butanol:'直链 · 4 个碳',isopropanol:'两个等效甲基',
 acetic_propanol:'乙酸 + 正丙醇',acetic_isopropanol:'乙酸 + 异丙醇',propionic_ethanol:'丙酸 + 乙醇',
 triolein:'三酯·每链1个双键',trilinolein:'三酯·每链2个双键',triolein_soap:'每链 1 个双键',trilinolein_soap:'每链 2 个双键'
};
const target=s=>Object.keys(Desk.active(s.d).s.n)[0];
const used=s=>s.tests.reduce((sum,m)=>sum+cost[m],0);
function valid(i,tests){
 const has=m=>tests.includes(m);
 return [tests.length>0,has('c')||has('h'),has('h'),has('h')&&has('ir')][i];
}
function affordable(s,t){
 const next=[...s.tests,t],balance=budgets[s.i]-used(s)-cost[t];
 if(balance<0)return false;
 if(valid(s.i,next))return true;
 return options[s.i].some(m=>!next.includes(m)&&cost[m]<=balance&&valid(s.i,[...next,m]));
}
function create(i,seed){
 if(!Number.isInteger(i)||!levels[i])throw Error('光谱关卡不存在。');
 const d=Desk.fresh(true),a=Desk.active(d);
 // Draw independently from the order of the candidate buttons.
 let x=(seed+Math.imul(i,12347))>>>0;
 const rng=()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296};
 rng();rng();
 const pool=pools[i].slice(),k=pool[Math.floor(rng()*pool.length)];
 for(let j=pool.length-1;j>0;j--){const idx=Math.floor(rng()*(j+1));[pool[j],pool[idx]]=[pool[idx],pool[j]]}
 a.kind='tube';a.sys='o';a.s=Org.create();a.s.n[k]=10/Org.species[k].v;
 return {d,i,pool,tests:[],miss:[],mode:''};
}
function read(s){
 const {i,tests,miss}=s,done=!!s.result,ready=valid(i,tests);
 const actions=options[i].map(t=>{
  const paid=tests.includes(t),on=s.mode===t,allowed=paid||affordable(s,t);
  return {id:t,label:modes[t],sub:on?'查看样品':paid?'复看 · 免费':allowed?'经费 −'+cost[t]:'预留必测经费',icon:on?'eye':'trace',primary:!ready&&!paid&&allowed,disabled:done||!allowed}
 });
 s.pool.forEach((k,j)=>{
  const excluded=miss.includes(j);
  const label=k==='trilinolein'?'亚油酸甘油酯':k==='triolein'?'油酸甘油酯':compounds[k][0];
  actions.push({id:'guess'+j,label,sub:excluded?'已排除':short[k],icon:excluded?'undo':'target',primary:ready&&!excluded,disabled:done||!ready||excluded})
 });
 return {plot:!!s.mode,goal:goals[i],stats:[['剩余经费',String(budgets[i]-used(s))+' / '+budgets[i]],['取证',ready?'可提交':rules[i]],['鉴定机会',String(Math.max(0,2-miss.length))+' / 2']],
  actions,hints:hints[i].slice(),progress:s.result?.end==='win'?1:ready ? .72 : tests.length ? .36 : 0,
  bonus:'首次答对，花费不超过 '+targets[i]+' 点经费'};
}
function proof(s,k){
 const i=s.i;
 if(i===0){
  if(s.tests.includes('ir'))return {acetic:'羧酸同时出现约 1712 cm⁻¹ 的羰基吸收和非常宽的 O–H 带。',ethanol:'3350 cm⁻¹ 附近有羟基宽带，但没有羰基带，符合醇。',acetic_ethanol:'1740 cm⁻¹ 附近有酯羰基强吸收，且没有羟基宽带。'}[k];
  if(s.tests.includes('h'))return {acetic:'2.11 ppm 处有甲基单峰，11.5 ppm 附近有可交换的羧基氢宽峰。',ethanol:'3.66 ppm 的四重峰和 1.19 ppm 的三重峰来自乙基，还有可交换的羟基氢。',acetic_ethanol:'4.12、2.05、1.26 ppm 的四重峰、单峰和三重峰组成 2∶3∶3 的积分比。'}[k];
  return {acetic:'两组碳信号中，约 178.5 ppm 的信号对应羧基碳。',ethanol:'两组碳信号中，一组直接连氧，且无羰基信号。',acetic_ethanol:'四组碳信号包括羰基、与氧相连的亚甲基和两种不同的甲基。'}[k]
 }
 if(i===1)return s.tests.includes('c')?{isopropanol:'两个甲基等效，与连氧的 CH 合计仅两组碳信号。',propanol:'三个碳环境互不相同，含一个连氧碳。',butanol:'直链两端不同，四个碳有四组信号。'}[k]:
  {isopropanol:'两个等效甲基给出 6 H 双峰，对应中心 CH 的 1 H 七重峰。',propanol:'除交换氢外有三组信号，依次为连氧亚甲基、中间亚甲基和端甲基。',butanol:'除交换氢外有四组信号，包括三个亚甲基和一个末端甲基。'}[k];
 if(i===2)return {acetic_isopropanol:'约 5.01 ppm 的 1 H 七重峰与 1.22 ppm 的 6 H 双峰配对。2.05 ppm 的 3 H 单峰来自乙酰基。',acetic_propanol:'4.03 ppm 的 2 H 三重峰支持 O–CH₂–CH₂，2.05 ppm 的 3 H 单峰来自乙酰基。',propionic_ethanol:'4.12 ppm 和 2.32 ppm 的两组四重峰分别属于连氧亚甲基和羰基旁的亚甲基。'}[k];
 const fat=k.startsWith('trilinolein');
 return (k.endsWith('soap')?'1560、1425 cm⁻¹ 的一对羧酸根吸收表明是钠皂。':'1745 cm⁻¹ 的酯羰基带支持甘油三酯。')+(fat?'2.78 ppm 的双烯丙位 CH₂ 支持亚油酸链。':'没有双烯丙位信号，在候选中对应油酸链。')
}
function act(s,id){
 if(s.result)return {...s.result};
 const a=read(s).actions.find(x=>x.id===id);
 if(!a||a.disabled)return {msg:a?.sub==='已排除'?'这份候选已经排除。':!valid(s.i,s.tests)?'请先完成必测项目。'+rules[s.i]+'。':'这项操作暂不可用。'};
 if(options[s.i].includes(id)){
  const first=!s.tests.includes(id);
  if(first)s.tests.push(id);
  s.mode=s.mode===id?'':id;
  if(!s.mode)return {msg:'样品已放回架上，点已测项目可免费复看。'};
  const n=signals(target(s),id).length;
  return {msg:(first?'已测':'复看')+modes[id]+'，共 '+n+' 组模拟信号。'+(valid(s.i,s.tests)?'点击谱峰读数，选候选物提交。':'还需取证，'+rules[s.i]+'。')};
 }
 const j=Number(id.slice(5)),k=target(s),win=s.pool[j]===k;
 if(!win){
  s.miss.push(j);
  if(s.miss.length===1)return {msg:'已排除'+a.label+'。还可鉴定一次。'+guidance[s.i]};
 }
 const stars=win?(s.miss.length?1:used(s)<=targets[s.i]?3:2):0;
 s.result={msg:'送检样品是'+compounds[k][0]+'。',end:win?'win':'loss',stars,detail:compounds[k][1]+'。'+proof(s,k)};
 return {...s.result};
}
function render(node,s){
 const mode=s.mode;
 if(!s.tests.includes(mode)||!options[s.i].includes(mode)){node.replaceChildren();return}
 const peaks=signals(target(s),mode);
 const [min,max,normal,zoom]=mode==='h'?[0,13,2,.18]:mode==='c'?[0,210,40,8]:[600,4000,500,240];
 const unit=mode==='ir'?'cm⁻¹':'ppm';
 let pick=peaks.reduce((a,p,i)=>p.weight>peaks[a].weight?i:a,0);
 let magnified=false;
 node.innerHTML='<div class="dc-pane"><div class="dc-top"><strong>'+modes[mode]+' · 模拟</strong><span class="dc-cursor"></span><button type="button" aria-label="放大所选信号" class="dc-magnify">局部放大</button></div><div class="dc-graph"></div><div class="dc-slider"><button type="button" aria-label="上一峰组">‹</button><div aria-live="polite"></div><button type="button" aria-label="下一峰组">›</button></div><div class="dc-note"></div></div>';
 const box=node.querySelector('.dc-pane'),chart=box.querySelector('.dc-graph'),nav=box.querySelector('.dc-slider'),mag=box.querySelector('.dc-magnify');
 function draw(){
  const p=peaks[pick],half=mode==='ir'?Math.max(zoom,p.w*2):zoom;
  const lo=magnified?Math.max(min,Math.min(max-2*half,p.x-half)):min,hi=magnified?lo+2*half:max;
  const width=Math.max(260,chart.clientWidth||320),height=Math.max(72,chart.clientHeight||90),L=18,R=width-18,B=height-20,T=8;
  const x=v=>L+(hi-v)/(hi-lo)*(R-L),y=v=>mode==='ir'?T+3+v*(B-T-6):B-3-v*(B-T-6);
  const step=magnified?(mode==='ir'?Math.ceil((hi-lo)/600)*100:mode==='h' ? .1 : 4):normal;
  const coord=f=>f.toFixed(2);
  let grid='<path d="M'+L+','+B+'H'+R+'" stroke="#457077"/>';
  for(let f=Math.ceil(lo/step)*step;f<hi+.0001;f+=step){
   const cx=x(f);
   grid+='<path d="M'+cx+',3V'+B+'" stroke="#29434a"/><text x="'+cx+'" y="'+(height-4)+'" text-anchor="middle" fill="#c5d9e4" font-size="10">'+(+f.toFixed(2))+'</text>';
  }
  const data=Spectra.trace(peaks,mode,lo,hi),xx=x(p.x);
  const path=Array.from(data,(v,i)=>(i?'L':'M')+coord(L+i*(R-L)/(data.length-1))+','+coord(y(v))).join('');
  chart.innerHTML='<svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="未知样品的'+modes[mode]+'，从 '+fixed(hi,mode)+' 至 '+fixed(lo,mode)+' '+unit+'，点击峰组查看信息">'+grid+
    '<rect x="'+(xx-7)+'" y="1" width="14" height="'+(B-1)+'" fill="#ffb64829"/><path d="M'+xx+',1V'+B+'" stroke="#ffca71" stroke-dasharray="3 3"/>'+
    '<path d="'+path+'" fill="none" stroke="#71f9d5" stroke-linejoin="round" stroke-width="1.45" vector-effect="non-scaling-stroke"/></svg>';
  box.querySelector('.dc-cursor').textContent=fixed(p.x,mode)+' '+unit;
  nav.querySelector('div').textContent=(pick+1)+' / '+peaks.length+'　'+describe(p,mode);
  box.querySelector('.dc-note').textContent=peakInfo(p,mode);
  mag.textContent=magnified?'回到全谱':'局部放大';mag.setAttribute('aria-pressed',magnified);mag.setAttribute('aria-label',mag.textContent);
  chart.onclick=e=>{
   const b=chart.querySelector('svg').getBoundingClientRect();
   const cursor=hi-((e.clientX-b.left)*width/b.width-L)*(hi-lo)/(R-L);
   const next=peaks.reduce((a,q,i)=>q.x>=lo&&q.x<=hi&&Math.abs(q.x-cursor)<Math.abs(peaks[a].x-cursor)?i:a,pick);
   if(next===pick)magnified=!magnified;
   pick=next;draw();
  };
 }
 mag.onclick=()=>{magnified=!magnified;draw()};
 const change=delta=>{pick=(pick+delta+peaks.length)%peaks.length;draw()};
 nav.firstElementChild.onclick=()=>change(-1);nav.lastElementChild.onclick=()=>change(1);
 draw();
}
globalThis.Detective={levels,create,read,act,render};
})();
