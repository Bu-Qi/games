/* Simulated spectra. The samples are the same ledgers used by the reaction engine.
   Representative chemical shifts are assigned by functional group, not by peak fitting. */
(() => {
'use strict';
const refs=[
 ['CSB/SJU · 氢谱与碳谱化学位移','https://faculty.csbsju.edu/cschaller/Principles%20Chem/structure%20determination/NMRchart.htm'],
 ['LibreTexts · 裂分和耦合常数','https://chem.libretexts.org/Workbench/LCDS_Organic_Chemistry_OER_Textbook_-_Todd_Trout/13%3A_Structure_Determination_-_Nuclear_Magnetic_Resonance_Spectroscopy/13.07%3A_Spin-Spin_Splitting_in_H_NMR__Spectra'],
 ['密歇根大学 · 去耦碳谱与峰强度','https://public.websites.umich.edu/~chem216/216%20S11-NMR-III.pdf'],
 ['UCLA · 红外吸收区间','https://webspectra.chem.ucla.edu/irtable.html'],
 ['AAPS PharmSciTech · 甘油酯氢谱归属','https://pmc.ncbi.nlm.nih.gov/articles/PMC7716940/'],
 ['Molecules · 脂质与双烯丙位氢谱','https://pmc.ncbi.nlm.nih.gov/articles/PMC6151582/'],
 ['Molecules · 脂肪酸和金属盐的红外吸收','https://pmc.ncbi.nlm.nih.gov/articles/PMC8512802/']
];
const db=Object.create(null);
const splits={s:[1],d:[1,1],t:[1,2,1],q:[1,3,3,1],sept:[1,6,15,20,15,6,1],m:[1,3,5,4,3,1],br:[1]};
const words={s:'单峰',d:'双峰',t:'三重峰',q:'四重峰',sept:'七重峰',m:'多重峰',br:'宽峰'};
const make=(key,name,family,h,c=[],lipid=false)=>{
 const ir=[[lipid?2925:2940,'烷基 C–H',32,.43],[lipid?2854:2870,'烷基 C–H',23,.26]];
 if(family==='醇')ir.push([3350,'醇 O–H 宽带',165,.9],[key==='isopropanol'?1105:1050,'醇 C–O',27,.71]);
 if(family==='羧酸')ir.push([2860,'酸 O–H 宽带',246,.66],[1712,'酸 C=O',19,1],[1285,'酸 C–O',31,.62]);
 if(family==='酯')ir.push([lipid?1745:1740,'酯 C=O',16,1],[key.startsWith('acetic_')?1240:1180,'酯 C–O',24,.84],[1040,'酯 C–O',18,.4]);
 if(family==='羧酸盐')ir.push([1560,'COO⁻ 反对称伸缩',21,.96],[1425,'COO⁻ 对称伸缩',19,.64]);
 if(lipid)ir.push([3010,'烯基 =C–H',11,.14],[1654,'烯基 C=C',13,.12]);
 db[key]={name,family,h,c,ir};
};
// Entries [shift, assignment, proton or carbon count, H multiplicity, J (Hz)].
// IR rows use [wavenumber, assignment, width, qualitative absorbance].
const acids=[
 ['acetic','乙酸',171,178.5,182,
 [[2.05,'CH₃–CO',3,'s']],[[21,'CH₃–CO']]],
 ['propionic','丙酸',174.3,180.4,184,
 [[2.32,'CH₂–CO',2,'q',7.5],[1.14,'末端 CH₃',3,'t',7.5]],[[27.6,'CH₂–CO'],[9.2,'末端 CH₃']]],
 ['butyric','丁酸',173.8,180,183.6,
 [[2.28,'CH₂–CO',2,'t',7.4],[1.64,'β-CH₂',2,'m'],[.94,'末端 CH₃',3,'t',7.4]],[[36.2,'CH₂–CO'],[18.5,'β-CH₂'],[13.7,'末端 CH₃']]]
];
const alcohols=[
 ['ethanol','乙',[[4.12,3.66,'O–CH₂',2,'q',7.1],[1.26,1.19,'CH₃',3,'t',7.1]],[[60.4,58.3,'O–CH₂'],[14.2,18.4,'CH₃']]],
 ['propanol','正丙',[[4.03,3.59,'O–CH₂',2,'t',6.7],[1.65,1.56,'中间 CH₂',2,'m'],[.94,.92,'末端 CH₃',3,'t',7.4]],[[66.1,64.4,'O–CH₂'],[22.1,25.8,'中间 CH₂'],[10.4,10.1,'末端 CH₃']]],
 ['isopropanol','异丙',[[5.01,3.98,'O–CH',1,'sept',6.2],[1.22,1.17,'两个 CH₃',6,'d',6.2]],[[67.7,64.5,'O–CH'],[21.9,25.5,'两个 CH₃',2]]],
 ['butanol','正丁',[[4.07,3.63,'O–CH₂',2,'t',6.7],[1.61,1.54,'O–CH₂–CH₂',2,'m'],[1.38,1.37,'CH₂–CH₃ 中的 CH₂',2,'m'],[.93,.92,'末端 CH₃',3,'t',7.4]],[[64.4,62.8,'O–CH₂'],[30.8,34.8,'C2'],[19.2,19,'C3'],[13.8,13.9,'末端 CH₃']]],
 ['isoamyl','异戊',[[4.09,3.66,'O–CH₂',2,'t',6.8],[1.53,1.44,'O–CH₂–CH₂',2,'m'],[1.7,1.69,'支链 CH',1,'m'],[.93,.92,'两个 CH₃',6,'d',6.6]],[[63.2,60.9,'O–CH₂'],[37.3,41.5,'C2'],[25,24.8,'支链 CH'],[22.4,22.5,'两个 CH₃',2]]]
];
const oh=[2.2,'可交换醇羟基',1,'br'],cooh=[11.5,'可交换酸羟基',1,'br'];
const side=(arr,free)=>arr.map(([est,alc,...r])=>[free?alc:est,...r]);
const prefix=(arr,name)=>arr.map(([delta,label,...r])=>[delta,name+' · '+label,...r]);
for(const [b,title,h,c] of alcohols)make(b,title+'醇','醇',[...side(h,true),oh],side(c,true));
for(const [a,acid,est,free,salt,h,c] of acids){
 make(a,acid,'羧酸',[cooh,...h.map(([x,...r],i)=>[i?x:x+.06,...r])],[[free,'羧基 C=O'],...c]);
 make(a+'_na',acid+'钠','羧酸盐',h.map(([x,...r],i)=>[i?x:x-.13,...r]),[[salt,'COO⁻'],...c.map(([x,...r],i)=>[i?x:x+3,...r])]);
 for(const [b,title,hh,cc] of alcohols)make(a+'_'+b,acid+title+'酯','酯',
  [...prefix(h,'酸侧'),...prefix(side(hh,false),'醇侧')],
  [[est,'酯羰基 C=O'],...prefix(c,'酸侧'),...prefix(side(cc,false),'醇侧')]);
}
make('gly','甘油','醇',[[3.77,'中心 CH',1,'m'],[3.58,'两端 CH₂',4,'m'],[2.5,'可交换羟基',3,'br']],[[72.8,'中心 CH'],[63.1,'两端 CH₂',2]]);
// Each C18 chain has 35 − 2p hydrogens outside COOH for p double bonds.
for(const [k,name,p] of [['triolein','油酸',1],['trilinolein','亚油酸',2],['trilinolenin','亚麻酸',3]]){
 const chain=[[5.35,'烯烃 CH',2*p,'m'],[2.31,'CH₂–CO',2,'t',7.4],[2.04,'烯丙位 CH₂',4,'m'],[1.62,'β-CH₂',2,'m'],[1.3,'长链 CH₂',26-6*p,'m'],[p===3?.97:.88,'末端 CH₃',3,'t',7.1]];
 if(p>1)chain.push([p===2?2.78:2.82,'双烯丙位 CH₂',2*(p-1),'m']);
 make(k,'三'+name+'甘油酯','酯',[[5.26,'甘油中心 CH',1,'m'],[4.29,'甘油端基 CH₂ 的 Hₐ',2,'m'],[4.14,'甘油端基 CH₂ 的 Hᵦ',2,'m'],...chain.map(([x,label,n,...r])=>[x,label,3*n,...r])],[],true);
 make(k+'_fa',name,'羧酸',[cooh,...chain],[],true);
 make(k+'_soap',name+'钠','羧酸盐',chain.map(([x,...r])=>[x===2.31?2.17:x,...r]),[],true);
}
const titles={h:'¹H 氢谱',c:'¹³C 碳谱',ir:'IR 红外'};
const ranges={h:[0,13],c:[0,210],ir:[600,4000]};
const label=(x,type)=>x.toFixed(type==='ir'?0:type==='h'?2:1);
const fmt=x=>x<.001?'＜0.001':String(+x.toFixed(3));
const names={water:'水',cat:'盐酸',base:'氢氧化钠',brine:'氯化钠'};
function inventory(a){
 if(!a?.sys||!a.s?.n)return [];
 const n=a.s.n;
 if(a.sys!=='o')return [];
 return Object.keys(n).filter(k=>n[k]>1e-9).map(k=>({k,amount:n[k],name:db[k]?.name||names[k]||'其他组分'})).sort((a,b)=>b.amount-a.amount);
}
function project(a,type='h',key='*'){
 const all=inventory(a),parts=all.filter(t=>db[t.k]?.[type]?.length);
 const omitted=all.filter(t=>!parts.includes(t));
 const peaks=[];
 for(const part of parts){
  if(key!=='*'&&key!==part.k)continue;
  for(const [x,group,n=1,m,j] of db[part.k][type]){
   const p={...part,x,group,n,m,j};
   if(type==='ir'){p.w=n;p.weight=part.amount*m}
   else if(type==='c'){p.w=.16;p.weight=part.amount*(x>150?.56:1)}
   else {p.w=m==='br'?.039:m==='m'?.005:.0025;p.weight=part.amount*n}
   peaks.push(p);
  }
 }
 peaks.sort((a,b)=>b.x-a.x);
 const sum=peaks.reduce((s,p)=>s+p.weight,0);
 for(const p of peaks)p.fraction=p.weight/sum;
 return {parts,omitted,peaks};
}
function lines(p,type){
 if(type!=='h')return [[p.x,p.weight]];
 const values=splits[p.m],total=values.reduce((a,b)=>a+b);
 return values.map((v,i)=>[p.x+(i-(values.length-1)/2)*(p.j||5.1)/400,v*p.weight/total]);
}
function trace(peaks,type,lo,hi){
 const N=2048,dx=(hi-lo)/N;
 const y=new Float64Array(N+1);
 for(const p of peaks)for(const [center,weight] of lines(p,type)){
  const w=Math.max(p.w,dx*1.3),ir=type==='ir';
  const L=Math.max(0,Math.floor((hi-center-w*45)/dx)),R=Math.min(N,Math.ceil((hi-center+w*45)/dx));
  for(let i=L;i<=R;i++){
   const z=(hi-center-i*dx)/w;
   y[i]+=ir?weight*Math.exp(-.5*z*z):weight/(w*(1+z*z));
  }
 }
 const max=Math.max(1e-30,...y);
 return y.map(v=>v/max);
}
const links=()=>'<details class="spec-refs"><summary>模型与资料</summary><p class="fine">以官能团的典型区间和片段位移生成教学图。忽略溶剂峰、氢键、浓度、温度与相态引起的变化，羟基位移和线宽尤其不确定。脂质长链按环境合并，多重峰线形简化。混合图按整份样品叠加，多相样品建议先分离。不可据此确认结构或推断实际纯度。</p>'+refs.map(([name,url])=>'<a class="source" target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+' ↗</a>').join('')+'</details>';
const pct=x=>x<.0005?'＜0.05%':(x*100).toFixed(1)+'%';
function describe(p,type,mix){
 const bits=type==='ir'?[p.w>100?'宽带':'吸收带']:type==='c'?[p.n+' C','去耦']: [p.n+' H',words[p.m],p.j?'J ≈ '+p.j+' Hz':'',mix?'面积占比 '+pct(p.fraction):''].filter(Boolean);
 return bits.join(' · ');
}
function render(node,vessel){
 node.innerHTML='<section class="spec-panel"></section>';
 const host=node.firstElementChild;
 const inventoryHere=inventory(vessel);
 if(!inventoryHere.some(p=>db[p.k])){
  host.innerHTML='<div class="note"><b>当前样品没有可绘谱的有机组分</b><p>可选择乙酸、乙醇、酯、油脂或皂化产物。无机盐和金属沉淀可回到「分析」查看组成。这里不模拟无机材料的固体核磁或红外吸收。</p></div>'+links();
  return;
 }
 let type='h',key='*',pick=-1,windowRange=null;
 function panel(){
  const available=inventoryHere.filter(p=>db[p.k]);
  if(available.length===1)key=available[0].k;
  const {peaks,parts,omitted}=project(vessel,type,key),mix=key==='*';
  const unit=type==='ir'?'cm⁻¹':'ppm';
  const controls='<div class="spec-modes">'+Object.entries(titles).map(([t,label])=>'<button type="button" data-mode="'+t+'" aria-pressed="'+(t===type)+'">'+label+'</button>').join('')+'</div>'+
   '<select class="spec-target" aria-label="选择混合谱或单个组分">'+(available.length>1?'<option value="*">混合谱 · '+parts.length+' 个可绘组分</option>':'')+
   available.map(p=>'<option value="'+p.k+'" '+(p.k===key?'selected':'')+'>'+p.name+' · '+fmt(p.amount)+' mmol'+(!db[p.k][type].length?'（此谱暂缺）':'')+'</option>').join('')+'</select>';
  const exclude=omitted.length?'<div class="spec-exclude">未绘入此谱　'+omitted.map(p=>p.name+' '+fmt(p.amount)+' mmol').join('、')+'</div>':'';
  const info={h:'模拟 400 MHz 氢谱。每组标出单分子的理论氢数。混合谱面积按物质的量乘氢数加权。可交换氢面积仅供示意。',c:'模拟宽带质子去耦碳谱。C 数表示等效碳数，峰高不用于定量。',ir:'只绘官能团特征带，吸收向下，峰强为示意。未计算完整指纹区。'}[type];
  const body=peaks.length?'<div class="spec-frame"><div class="spec-caption"><span>教学模拟 · '+({h:'¹H NMR',c:'¹³C{¹H} NMR',ir:'IR'})[type]+'</span><strong>'+(type==='ir'?'波数 / ':'δ / ')+unit+'</strong></div><div class="spec-graph"></div><div class="spec-zoom"><span>点峰或峰表查看归属</span><button type="button" data-zoom="in">放大峰组</button><button type="button" data-zoom="out">全谱</button></div></div>'+
   '<div class="spec-focus" aria-live="polite"></div><div class="spec-readings" aria-label="模拟峰表">'+peaks.map((p,i)=>'<button type="button" data-peak="'+i+'"><strong>'+label(p.x,type)+'</strong><span>'+p.group+'<small>'+(mix?p.name+' · ':'')+describe(p,type,false)+'</small></span><span aria-hidden="true">⌖</span></button>').join('')+'</div><p class="fine">'+info+'</p>':
   '<div class="note">这种长链脂质的碳谱暂未建模。切换到氢谱或红外，可查看长链和官能团信号。</div>';
  host.innerHTML=controls+body+exclude+links();
  host.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{type=b.dataset.mode;pick=-1;windowRange=null;panel()});
  host.querySelector('select').onchange=e=>{key=e.target.value;pick=-1;windowRange=null;panel()};
  if(!peaks.length)return;
  const graph=host.querySelector('.spec-graph'),rows=[...host.querySelectorAll('[data-peak]')];
  if(pick<0)pick=peaks.reduce((best,p,i)=>p.weight>peaks[best].weight?i:best,0);
  const zoom=()=>{
   const [min,max]=ranges[type],r=type==='ir'?Math.max(220,peaks[pick].w*2):type==='c'?6:.16;
   const left=Math.max(min,Math.min(max-2*r,peaks[pick].x-r));
   windowRange=[left,left+2*r];
  };
  function draw(){
   const [lo,hi]=windowRange||ranges[type],w=640,h=176,l=35,r=w-l,b=h-30;
   const pos=x=>l+(hi-x)/(hi-lo)*(r-l);
   const y=trace(peaks,type,lo,hi);
   const path=Array.from(y,(v,i)=>(i?'L':'M')+(l+i/(y.length-1)*(r-l)).toFixed(2)+','+(type==='ir'?14+v*122:b-9-v*122).toFixed(2)).join('');
   const dx=(hi-lo)/6,pow=10**Math.floor(Math.log10(dx)),step=pow*[1,2,2.5,5,10].find(v=>pow*v>=dx-1e-9);
   let grid='';
   const decimals=Math.max(0,Math.min(3,Math.ceil(-Math.log10(step))+(String(step).includes('2.5')?1:0)));
   for(let x=Math.ceil(lo/step)*step;x<=hi+1e-8;x+=step){
    const cx=pos(x);
    grid+='<path d="M'+cx+',5V'+(b+3)+'" stroke="#28404b"/><text x="'+cx+'" y="'+(h-6)+'" fill="#bcd1dd" text-anchor="middle" font-size="18">'+String(+x.toFixed(decimals))+'</text>';
   }
   const p=peaks[pick],xx=pos(p.x);
   graph.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+titles[type]+'教学模拟，横轴从 '+hi.toFixed(2)+' 至 '+lo.toFixed(2)+' '+unit+'">'+grid+
   '<path d="M'+l+','+b+'H'+r+'" stroke="#56757f"/><rect x="'+(xx-8)+'" y="4" width="16" height="'+(b-3)+'" fill="#ffbb4829"/>'+
   '<path d="M'+xx+',4V'+b+'" stroke="#f9c671" stroke-dasharray="3 5" stroke-width="1.3"/>'+
   '<path d="'+path+'" fill="none" stroke="#6ef5d6" stroke-width="1.42" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';
   host.querySelector('.spec-focus').innerHTML='<b>'+label(p.x,type)+' '+unit+'　'+p.group+'</b><div>'+p.name+' · '+fmt(p.amount)+' mmol</div><span>'+describe(p,type,mix)+'</span>';
   rows.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===pick));
   const btn=rows[pick],list=btn.parentElement,top=btn.offsetTop;
   if(top<list.scrollTop||top+btn.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=top-(list.clientHeight-btn.offsetHeight)/2;
   host.querySelector('[data-zoom="out"]').disabled=!windowRange;
   host.querySelector('[data-zoom="in"]').disabled=!!windowRange;
   graph.onclick=e=>{
    const box=graph.querySelector('svg').getBoundingClientRect();
    const x=hi-(hi-lo)*((e.clientX-box.left)/box.width*w-l)/(r-l);
    const options=peaks.map((p,i)=>({i,x:p.x})).filter(t=>t.x>=lo&&t.x<=hi);
    options.sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x));
    if(!options.length)return;
    const same=options.filter(q=>q.x===options[0].x);
    pick=same[(same.findIndex(p=>p.i===pick)+1)%same.length].i;draw();
   };
  }
  rows.forEach((btn,i)=>btn.onclick=()=>{pick=i;if(windowRange)zoom();draw()});
  host.querySelector('[data-zoom="in"]').onclick=()=>{zoom();draw()};
  host.querySelector('[data-zoom="out"]').onclick=()=>{windowRange=null;draw()};
  draw();
 }
 panel();
}
globalThis.Spectra={render,project,trace,lines};
})();
