// Organic workbench. Amounts in mmol. Partial volumes are illustrative and additive.
// A single material ledger follows individual compounds through reactions and transfers.
(() => {
'use strict';
const eps=1e-9, clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
const fmt=x=>x>0&&x<0.01?'<0.01':String(+x.toFixed(2));
const species={}, items=[], acids=[], alcohols=[], esters=[], fats=[];
const refs=[
  {name:'密歇根大学 · 酯化平衡与投料比',url:'https://public.websites.umich.edu/~chem216/216%20S11-Expt%203.pdf'},
  {name:'杜鲁门州立大学 · 可逆酯化',url:'https://chemlab.truman.edu/physical-chemistry/physical-chemistry-laboratory/k-of-esterification/'},
  {name:'Chemistry LibreTexts · 酯的酸、碱水解',url:'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Supplemental_Modules_%28Organic_Chemistry%29/Esters/Reactivity_of_Esters/The_Hydrolysis_of_Esters'},
  {name:'新泽西理工学院 · 油脂皂化和盐析',url:'https://web.njit.edu/~mitra/green_chemistry/EXP_4.htm'},
  {name:'Meredith College · 冷凝回流',url:'https://chem.libretexts.org/Courses/Meredith_College/Organic_I_Techniques/08%3A_Reflux/8.01%3A_Overview_of_Reflux'},
  {name:'Sewanee · 有机相与盐水',url:'https://chem.libretexts.org/Courses/Sewanee%3A_The_University_of_the_South/Organic_Chemistry_Lab_Textbook/08%3A_Extraction/8.06%3A_Common_Extraction_Washes'},
  {name:'PubChem · 三油酸甘油酯',url:'https://pubchem.ncbi.nlm.nih.gov/compound/5497163'},
  {name:'PubChem · 三亚油酸甘油酯',url:'https://pubchem.ncbi.nlm.nih.gov/compound/5322095'},
  {name:'PubChem · 三亚麻酸甘油酯',url:'https://pubchem.ncbi.nlm.nih.gov/compound/5462874'}
];
const limits='计算 3 种羧酸与 5 种醇的交叉酯化、水解、碱解、中和及 3 种模型油脂的皂化和盐析。乙酸乙酯示例平衡常数 3.38，其他酯沿用该教学值。升温、酸催化和混合影响速率，催化液带入的水也参与平衡。冷凝器减少挥发。忽略活度和体积收缩，时间、相分配、盐析和蒸发为示意。不估计非水或多相体系的 pH。未计酯交换、油脂酸水解及其他副反应。不能据此预测实际产率、纯度或操作条件。';
function substance(key,name,formula,v,prop={}) {
  return species[key]={key,name,formula,v,...prop};
}
function bottle(p,group,detail,color,dose=10,conc=1/p.v,kind='liquid',description='') {
  items.push({id:'o_'+p.key,name:p.name,formula:p.formula,group,detail,unit:'mL',min:.05,max:50,step:.05,dose,color,kind,description,conc});
}
const water=substance('water','水','H₂O',.018,{vap:.35});
const cat=substance('cat','盐酸','HCl',.016);
const base=substance('base','氢氧化钠','NaOH',.017);
const brine=substance('brine','氯化钠','NaCl',cat.v+base.v-water.v);
const glycerol=substance('gly','甘油','C₃H₅(OH)₃',.073);
for(const [key,name,prefix,v,vap] of [
  ['acetic','乙酸','CH₃',.0572,.16],['propionic','丙酸','C₂H₅',.0745,.08],['butyric','丁酸','C₃H₇',.0918,.04]
]) {
  const p=substance(key,name,prefix+'COOH',v,{vap,cosol:true});
  p.salt=substance(key+'_na',name+'钠',prefix+'COONa',v+base.v-water.v).key;
  acids.push(p);
  bottle(p,'羧酸','一元羧酸','#f6ae56',10,1/v,'liquid','与醇可逆酯化，与碱中和。');
}
for(const [key,name,radical,formula,v,vap,sol] of [
  ['ethanol','乙醇','乙','C₂H₅',.0584,.98,0],
  ['propanol','正丙醇','正丙','CH₂CH₂CH₃',.0748,.49,0],
  ['isopropanol','异丙醇','异丙','CH(CH₃)₂',.0766,.85,0],
  ['butanol','正丁醇','正丁','(CH₂)₃CH₃',.0916,.2,.079],
  ['isoamyl','异戊醇','异戊','CH₂CH₂CH(CH₃)₂',.1083,.11,.03]
]) {
  const f=key==='ethanol'?'C₂H₅OH':key==='isopropanol'?'(CH₃)₂CHOH':'HO'+formula;
  const p=substance(key,name,f,v,{vap,sol,cosol:!sol,radical,tail:formula});
  alcohols.push(p);
  bottle(p,'醇',key==='isopropanol'?'仲醇':'伯醇','#49c6a4',10,1/v,'liquid','决定酯中与氧相连的烃基。');
}
for(const [i,a] of acids.entries()) for(const [j,b] of alcohols.entries()) {
  const size=i+[0,1,1,2,3][j];
  const p=substance(a.key+'_'+b.key,a.name+b.radical+'酯',a.formula.slice(0,-1)+b.tail,
    a.v+b.v-water.v,{a:a.key,b:b.key,sol:.095*(.29**size),vap:.98*(.52**size),rate:j===2?.58:1,ester:true});
  esters.push(p);
}
for(const [key,name,fa,formula,r,v] of [
  ['triolein','三油酸甘油酯','油酸','C₅₇H₁₀₄O₆','C₁₇H₃₃',.968],
  ['trilinolein','三亚油酸甘油酯','亚油酸','C₅₇H₉₈O₆','C₁₇H₃₁',.956],
  ['trilinolenin','三亚麻酸甘油酯','亚麻酸','C₅₇H₉₂O₆','C₁₇H₂₉',.945]
]) {
  const p=substance(key,name,formula,v,{fat:true,sol:.00015});
  const sv=(v+3*base.v-glycerol.v)/3;
  p.soap=substance(key+'_soap',fa+'钠',r+'COONa',sv,{soap:true}).key;
  p.acid=substance(key+'_fa',fa,r+'COOH',sv+water.v-base.v,{sol:.0002,lipid:true,salt:p.soap}).key;
  fats.push(p);
  bottle(p,'油脂','模型甘油三酯','#e8bc59',5,1/v,'oil','碱解后产生甘油和'+fa+'钠。');
}
// Explicit stock solutions carry their water with them.
bottle(cat,'辅助试剂','1.0 mol/L · 酸催化','#fb956c',2,1,'liquid','加快正逆反应。加入的水也影响平衡。');
Object.assign(items.at(-1),{name:'酸性催化液'});
bottle(base,'辅助试剂','2.0 mol/L · 碱解','#938df7',10,2,'liquid','先中和酸，剩余碱可消耗酯和油脂。');
bottle(brine,'辅助试剂','5.4 mol/L · 盐析','#65bacd',20,5.4,'liquid','促进有机相分离和皂粒析出。');
Object.assign(items.at(-1),{name:'浓食盐水'});
bottle(water,'辅助试剂','稀释与水解','#93c8ed',20);
Object.assign(items.at(-1),{name:'蒸馏水'});
for(const e of esters) bottle(e,'酯','酯类样品','#ed91c4',3,1/e.v,'liquid','可检验酸催化水解或碱解。');
const acidList=acids.concat(fats.map(p=>species[p.acid]));
const create=()=>({n:{},temp:25,settle:1,disperse:0});
const entries=n=>Object.entries(n).filter(([,v])=>v>eps);
const get=(n,key)=>n[key]||0;
function add(n,key,amount) {
  const x=get(n,key)+amount;
  if (x<=eps) delete n[key]; else n[key]=x;
}
const quantity=(n,key)=>get(n,key)*species[key].v;
const volume=n=>entries(n).reduce((v,[k,m])=>v+m*species[k].v,0);
const sum=(arr,fn)=>arr.reduce((s,p)=>s+fn(p),0);
const total=(n,list)=>sum(list,p=>get(n,p.key));
const result=(message,equations=[],effect='mix')=>({message,equations,effect,error:false});
const fail=message=>({message,equations:[],error:true});
const line=(eq,str)=>{if(!eq.includes(str))eq.push(str)};
const saltAmount=n=>sum(fats,p=>get(n,p.soap));
function neutralize(n,eq) {
  const m=Math.min(get(n,'cat'),get(n,'base'));
  if(m>eps) {
    add(n,'cat',-m);add(n,'base',-m);add(n,'brine',m);add(n,'water',m);
    line(eq,'HCl + NaOH → NaCl + H₂O');
  }
  // Carboxylates with similar acid strength share the available neutralizer.
  for(const useBase of [true,false]) {
    const reagent=useBase?'base':'cat', product=useBase?'water':'brine';
    const avail=sum(acidList,p=>get(n,useBase?p.key:p.salt));
    const frac=avail?Math.min(1,get(n,reagent)/avail):0;
    if(!frac)continue;
    for(const p of acidList) {
      const salt=species[p.salt], [from,to]=useBase?[p,salt]:[salt,p];
      const x=get(n,from.key)*frac;
      if(x<=eps)continue;
      add(n,reagent,-x);add(n,from.key,-x);add(n,to.key,x);add(n,product,x);
      line(eq,from.formula+' + '+species[reagent].formula+' → '+to.formula+' + '+species[product].formula);
    }
  }
}
// Shared stoichiometric ledger for all 15 parallel, reversible reactions.
// A bounded simultaneous step avoids having the first ester consume all of a shared reagent.
function reversible(n,dt,v,changes) {
  const A=total(n,acids), B=total(n,alcohols), E=total(n,esters), W=get(n,'water');
  if(!((A&&B)||(E&&W)))return;
  const strength=get(n,'cat')/v;
  const rate=.0005+.23*strength/(.058+strength);
  const pool=A+B+(E+W)/3.38;
  const scale=-Math.expm1(-rate*dt*pool/v)/pool;
  const dx=esters.map(e=>scale*e.rate*(get(n,e.a)*get(n,e.b)-get(n,e.key)*W/3.38));
  for(let j=0;j<esters.length;++j) {
    const e=esters[j], x=dx[j];
    if(Math.abs(x)<=eps) continue;
    add(n,e.a,-x);add(n,e.b,-x);add(n,e.key,x);add(n,'water',x);
    changes[e.key]=(changes[e.key]||0)+x;
  }
}
function saponify(n,dt,v,changes) {
  const b=get(n,'base'), units=3*total(n,fats)+total(n,esters);
  if(!b||!units)return;
  const extent=Math.min(b,units)*(-Math.expm1(-1.42*dt*Math.max(b,units)/v));
  const fraction=extent/units;
  for(const p of fats.concat(esters)) {
    const x=get(n,p.key)*fraction;
    if(x<=eps)continue;
    add(n,p.key,-x);
    if(p.fat) {
      add(n,'base',-3*x);add(n,p.soap,3*x);add(n,'gly',x);
    } else {
      add(n,'base',-x);add(n,species[p.a].salt,x);add(n,p.b,x);
    }
    changes[p.key]=(changes[p.key]||0)-x;
  }
}
function react(s,dt,reflux,action) {
  const n=s.n, changes={}, eq=[], alkaline=!!n.base;
  const speed=2**((s.temp-60)/12);
  let lost=0;
  for(let i=0;i<12*dt;i++){
    const v=volume(n); if(v<eps)break;
    const contact=action==='stir'?1:action==='heat'?.65+.35*s.disperse:.18+.82*s.disperse;
    const d=speed/12;
    if(alkaline)saponify(n,d*contact,v,changes);
    else reversible(n,d*(.48+.52*contact),v,changes);
    if(!reflux && s.temp>40) {
      for(const [k,mol] of entries(n)) {
        const p=species[k]; if(!p.vap)continue;
        const loss=mol*(-Math.expm1(-.2*p.vap*((s.temp-40)/40)**2/12));
        add(n,k,-loss);lost+=loss*p.v;
      }
    }
  }
  const names=[];
  for(const [k,x] of Object.entries(changes).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))) {
    const p=species[k];
    if(p.fat)line(eq,p.formula+' + 3NaOH → '+glycerol.formula+' + 3'+species[p.soap].formula);
    else if(alkaline)line(eq,p.formula+' + NaOH → '+species[species[p.a].salt].formula+' + '+species[p.b].formula);
    else {
      const left=species[p.a].formula+' + '+species[p.b].formula, right=p.formula+' + H₂O';
      line(eq,x<0?right+' ⇌ '+left:left+' ⇌ '+right);
    }
    if(Math.abs(x)>eps)names.push((p.fat?'皂化':x>0?'生成':'水解')+p.name+' '+fmt(Math.abs(x))+' mmol');
  }
  return {eq,lost,change:names.slice(0,2).join('，')+(names.length>2?'等 '+names.length+' 项':'')};
}
// Pseudo phases. Partitioning changes no amount. Cache the actual cut after a
// separation so that decanting twice cannot silently regenerate another layer.
function phases(s) {
  const n=s.n, v=volume(n);
  if(s.cut)return s.cut;
  const upper={}, solid={};
  const aq=quantity(n,'water')+quantity(n,'brine')+quantity(n,'base')+quantity(n,'cat');
  const salt=clamp(get(n,'brine')/Math.max(eps,5.4*aq));
  const soap=saltAmount(n);
  const insol=aq<eps?1:clamp((salt-.075)*1.75)*(1-.55*clamp((s.temp-25)/55));
  for(const p of fats) if(get(n,p.soap)&&insol)solid[p.soap]=get(n,p.soap)*insol;
  let h=0,solvent=0;
  for(const [k,m] of entries(n)) {
    const p=species[k];
    if(p.sol)h+=p.v*m;
    if(p.cosol)solvent+=p.v*m;
  }
  if(aq<eps||h<eps)return {upper,solid,emulsion:false};
  for(const [k,m] of entries(n)) {
    const p=species[k];if(!p.sol)continue;
    const capacity=(p.sol*aq+solvent*((p.fat||p.lipid) ? .072 : 1.48))/(1+5*salt);
    const f=clamp(1-capacity/h);
    if(f>eps)upper[k]=m*f;
  }
  const organic=volume(upper), other=v-organic;
  const minLayer=Math.max(.002,v*.003);
  if(organic<minLayer||other<minLayer||aq<organic*.012)return {upper:{},solid,emulsion:false};
  const emulsion=s.disperse>.55||(soap>eps&&s.settle<.99&&insol<.5);
  if(emulsion)return {upper:{},solid,emulsion:true};
  // The less dense ester/vegetable oil phase always retains traces of other liquids.
  for(const [k,m] of entries(n)) {
    const p=species[k];
    if(p.cosol)upper[k]=m*clamp(.42*organic/v*(1+salt),0,.68);
    if(k==='water')upper.water=m*clamp(.016*organic/aq/(1+salt),0,.1);
  }
  return {upper,solid,emulsion:false};
}
function checkCoverage(n) {
  if(total(n,fats)&&get(n,'cat'))return '未模拟油脂的酸性水解。';
  if(total(n,fats)&&total(n,alcohols))return '未模拟油脂与醇的酯交换。';
  if(get(n,'gly')&&total(n,acids))return '未模拟甘油的酯化。';
  if(esters.some(e=>n[e.key]&&alcohols.some(p=>p.key!==e.b&&n[p.key]))&&!total(n,acids))return '未单独模拟酯交换。';
  return '';
}
function view(s) {
  const n=s.n,v=volume(n),p=phases(s),up=volume(p.upper),solid=volume(p.solid);
  const oil=total(n,fats)+sum(fats,f=>get(n,f.acid));
  const soap=saltAmount(n),E=total(n,esters),A=total(n,acids),B=total(n,alcohols);
  const soln=entries(n).sort((a,b)=>quantity(n,b[0])-quantity(n,a[0]));
  const main=soln.find(([k])=>k!=='water'),activeEsters=esters.filter(e=>get(n,e.key)>eps);
  const label=p.phase==='upper'?'有机相样品':p.phase==='lower'?'水相样品':
    solid>eps?'盐析皂粒':p.emulsion?'乳浊液':up>eps?(oil?'油相与水相':'有机相与水相'):
    soap?'皂化混合物':E?(activeEsters.length>1?'多酯混合物':(soln.length===1?'':'含')+activeEsters[0].name):A&&B?'酸醇混合物':
    main?species[main[0]].name+(soln.length>1&&main[0]!=='cat'?'溶液':''):v?'水':'空容器';
  const stats=[],contents=[];
  function stat(label,value){stats.push({label,value})}
  if(E>eps)stat('酯总量',fmt(E)+' mmol');
  if(p.phase&&E>eps)stat('酯浓度',fmt(E/v)+' mol/L');
  if(soap>eps)stat('脂肪酸钠',fmt(soap)+' mmol');
  if(solid>eps)stat('析出皂量',fmt(sum(fats,f=>get(p.solid,f.soap)))+' mmol');
  if(up>eps)stat('上层 / 下层',fmt(up)+' / '+fmt(v-up)+' mL');
  if(A&&B)stat('酸 / 醇',fmt(A/B)+' ∶ 1');
  if(n.base)stat('余碱',fmt(n.base)+' mmol');
  if(n.cat)stat('催化酸',fmt(n.cat)+' mmol');
  if(total(n,fats)>eps)stat('甘油三酯',fmt(total(n,fats))+' mmol');
  for(const [k,m] of soln)contents.push({name:species[k].name,value:fmt(m)+' mmol'});
  const cloud=p.emulsion||soap-s.settle*sum(fats,f=>get(p.solid,f.soap))>eps;
  return {label,vol:+v.toFixed(9),temp:s.temp,ph:null,color:cloud?'#fff5ce':oil&&!up?'#ffcb5c':'#e4f8ff',
    opacity:cloud?.67:oil&&!up?.58:.22,precip:solid?clamp(Math.sqrt(solid/Math.max(v,eps))*2.5):0,
    precipColor:'#fff6dd',settle:s.settle,float:true,layer:up/v||0,layerColor:oil?'#ffca54':'#d5eff9',
    stats,contents};
}
function merge(s,sample) {
  if(!sample||!sample.n||s===sample)return fail('请选择另一个有样品的容器。');
  const vs=volume(sample.n),v=volume(s.n);
  if(vs<eps)return fail('没有可加入的样品。');
  if(!v){Object.assign(s,JSON.parse(JSON.stringify(sample)));return result('样品已转入空容器。')}
  const prev=volume(phases(s).solid);
  delete s.cut;
  s.temp=+( (s.temp*v+sample.temp*vs)/(v+vs) ).toFixed(2);
  for(const [k,x] of entries(sample.n))add(s.n,k,x);
  const n=s.n,eq=[];
  neutralize(n,eq);
  s.disperse=.18;s.settle=.15;
  const p=phases(s);
  const solid=volume(p.solid);
  let m='';
  if(eq.length)m+='酸碱发生中和。';
  if(solid>prev+eps)m+='脂肪酸钠的溶解度下降，皂粒析出。';
  else if(solid+eps<prev)m+='部分皂粒重新分散。';
  if(volume(p.upper)>eps)m+='有机相在上，水相在下。';
  else if(p.emulsion)m+='油滴分散，液体呈乳浊状。';
  if(!m)m=n.base&&(total(n,fats)||total(n,esters))?'碱液已接触酯，推进时间可观察水解。':
    total(n,acids)&&total(n,alcohols)?'酸和醇已混合，推进时间可观察酯化平衡。':
    n.water&&total(n,esters)?'酯与水共存，酸催化能加快可逆水解。':'样品已混合，暂未触发已建模的反应。';
  return result(m+checkCoverage(n),eq,solid>prev+eps?'cloud':'mix');
}
function act(s,a) {
  if(a.type==='add') {
    const r=items.find(x=>x.id===a.id), amount=Number(a.amount);
    if(!r||!Number.isFinite(amount)||amount<=0)return fail('该试剂或剂量不在有机模型内。');
    const k=r.id.slice(2), sample=create();
    sample.n[k]=r.conc*amount;
    const solvent=(amount-volume(sample.n))/water.v;
    if(solvent>eps)add(sample.n,'water',solvent);
    const empty=!volume(s.n), res=merge(s,sample);
    if(empty)res.message='已加入'+r.name+' '+fmt(amount)+' mL。';
    return res;
  }
  if(!['heat','cool','wait','stir'].includes(a.type))return fail('此操作尚未建模。');
  if(!volume(s.n))return fail('容器为空，请先加入试剂。');
  const moving=a.type==='stir'||a.type==='heat';
  if(a.type==='heat'||a.type==='cool'){
    const t=a.type==='cool'?25:Number(a.temp??60);
    if(!Number.isFinite(t)||t<0||t>80)return fail('温度超出有机模型范围。');
    s.temp=t;
  }
  const dt=a.dt==null?1:Number(a.dt);
  if(!Number.isInteger(dt)||dt<1||dt>1000)return fail('请使用正整数模拟时段。');
  const before=volume(phases(s).solid);
  delete s.cut;
  const res=react(s,dt,!!a.reflux,a.type);
  s.disperse=moving?1:0;s.settle=moving?0:1;
  const p=phases(s),solid=volume(p.solid);
  let m=res.change?res.change+'。':'';
  if(res.lost>eps)m+='敞口挥发约 '+fmt(res.lost)+' mL。';
  if(a.reflux&&s.temp>40&&entries(s.n).some(([k])=>species[k].vap))m+='冷凝器减少挥发损失。';
  if(solid>before+eps)m+='皂粒析出。';
  else if(solid>eps&&!moving)m+='皂粒上浮。';
  if(p.emulsion)m+='有机液滴分散。';
  if(volume(p.upper)>eps)m+='两相分离，上层富含有机物。';
  if(!m)m='已推进 '+dt+' 个时段，模型未显示明显变化。';
  return result(m+checkCoverage(s.n),res.eq,a.type==='stir'?'stir':a.type==='heat'?'heat':solid>before?'cloud':a.type);
}
function split(s,fraction,mode='pour') {
  if(!['pour','filter','upper','lower'].includes(mode)||!Number.isFinite(fraction)||fraction<=0||fraction>1)return fail('请选择有效的移取比例。');
  if(volume(s.n)<eps)return fail('容器中没有样品。');
  const p=phases(s),isLayer=mode==='upper'||mode==='lower';
  if(isLayer&&!volume(p.upper))return fail('没有清晰的两层液体。乳浊液须先静置。');
  if(isLayer&&volume(p.solid)>eps)return fail('液体含皂粒，请先过滤后再分液。');
  const sample=create();sample.temp=s.temp;sample.settle=s.settle;sample.disperse=s.disperse;
  const remaining={upper:{},solid:{},emulsion:p.emulsion},taken={upper:{},solid:{},emulsion:p.emulsion};
  if(p.phase)remaining.phase=taken.phase=p.phase;
  if(isLayer) {
    taken.phase=mode;
    if(fraction===1)remaining.phase=mode==='upper'?'lower':'upper';
  }
  for(const [k,x] of entries(s.n)){
    const up=get(p.upper,k), solid=get(p.solid,k);
    const amount=fraction*(mode==='upper'?up:mode==='lower'?x-up:mode==='filter'?x-solid:x);
    const upperPart=mode==='lower'?0:up*fraction;
    const solidPart=mode==='pour'?solid*fraction:0;
    add(sample.n,k,amount);add(taken.upper,k,upperPart);add(taken.solid,k,solidPart);
    add(remaining.upper,k,up-upperPart);add(remaining.solid,k,solid-solidPart);
  }
  const vol=volume(sample.n);
  if(vol<eps)return fail('没有可移取的液体。');
  for(const [k,m] of entries(sample.n))add(s.n,k,-m);
  for(const [cut,n] of [[taken,sample.n],[remaining,s.n]])if(volume(cut.upper)>=volume(n)-eps)cut.upper={};
  sample.cut=taken;s.cut=remaining;
  if(!volume(s.n)){delete s.cut;Object.assign(s,create())}
  const msg={pour:'移取混合样品',filter:'收集滤液',upper:'移取上层',lower:'移取下层'}[mode];
  return {...result(msg+' '+fmt(vol)+' mL。'+(mode==='filter'&&volume(p.solid)>eps?'皂粒留在原容器。':'')),sample};
}
const a=(id,amount)=>({type:'add',id:'o_'+id,amount});
const heat={type:'heat',temp:70,reflux:true},cool={type:'cool',temp:25},wait={type:'wait'},stir={type:'stir'};
const examples=[
  {name:'酯化与分层',desc:'比较有无冷凝回流时的挥发损失，观察盐水如何影响分层。',steps:[a('acetic',10),a('ethanol',10),a('cat',2),heat,cool,a('brine',20),wait]},
  {name:'竞争酯化',desc:'两种醇共享同一份羧酸，观察生成的两种酯。',steps:[a('propionic',10),a('ethanol',6),a('isoamyl',6),a('cat',2),heat,cool]},
  {name:'逆向水解',desc:'酯遇水后可逆生成酸和醇。观察乙酸与正丁醇的量。',steps:[a('acetic_butanol',3),a('water',20),a('cat',2),heat,cool]},
  {name:'酯的碱解',desc:'对比酸催化水解和碱解。碱解产生羧酸盐并消耗碱。',steps:[a('acetic_ethanol',2),a('base',15),stir,heat,cool]},
  {name:'皂化与盐析',desc:'观察乳化、油脂消耗及皂粒上浮，随后可过滤。',steps:[a('triolein',5),a('base',10),stir,heat,heat,cool,a('brine',20),wait]}
];
function fromAqueous(s){
  const out=create(),n=s.n;out.temp=s.temp;
  for(const [key,val] of Object.entries({base:n.oh,cat:n.h,brine:Math.max(0,n.cl-n.h),acetic:n.hac,acetic_na:n.ac}))add(out.n,key,val);
  const waterVolume=s.vol-volume(out.n);
  if(waterVolume<-1e-7||Math.abs(n.na-(n.oh+n.ac+n.cl-n.h))>1e-6)throw Error('溶液组成超出可换算范围。');
  add(out.n,'water',Math.max(0,waterVolume)/water.v);
  return out;
}
globalThis.Org={species,phases,volume,items,create,fromAqueous,act,view,split,merge,examples,refs,limits};
})();
