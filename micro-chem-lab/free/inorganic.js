/* 自由实验室：物料以 mmol 记录。mL × mol/L = mmol。所有操作先在副本上结算。 */
(function(w){
'use strict';
const EPS=1e-9,clear='#d6f2ff',clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h));
const fmt=(x,d=3)=>String(Number(x.toFixed(d)));
const quantity=x=>x>=.001?fmt(x)+' mmol':fmt(x*1e3,4)+' μmol';
const colors=['#23bfae','#ffb46a','#9a93fc','#43a9ff','#f083ad','#c6dbe5','#a6de70','#e79375'];
const items=[],stock={};
function reagent(group,id,name,formula,detail,factor,color,dose=20,unit='mL',kind='liquid'){
  const drop=unit==='滴',metal=kind==='metal';
  items.push({id,name,formula,detail,group,unit,kind,dose,color:colors[color],min:drop||metal?1:.05,max:drop?5:metal?3:100,step:drop||metal?1:.05});
  stock[id]=factor;
}
const salts='金属盐',ab='酸碱与缓冲',mineral='碳酸盐',aux='溶剂与盐',ind='指示剂',redox='金属置换',iod='碘量分析';
reagent(salts,'cuso4','硫酸铜','CuSO₄','0.10 mol/L',{cu:.1,so4:.1},3,40);
reagent(ab,'naoh','氢氧化钠','NaOH','0.40 mol/L',{na:.4,oh:.4},0,10);
reagent(ab,'hcl','稀盐酸','HCl','0.40 mol/L',{h:.4,cl:.4},1,10);
reagent(aux,'water','蒸馏水','H₂O','稀释用',{},5);
reagent(salts,'alcl3','氯化铝','AlCl₃','0.10 mol/L',{al:.1,cl:.3},2);
reagent(salts,'zncl2','氯化锌','ZnCl₂','0.10 mol/L',{zn:.1,cl:.2},5);
reagent(salts,'fecl3','氯化铁','FeCl₃','0.10 mol/L',{fe3:.1,cl:.3},7);
reagent(salts,'feso4','硫酸亚铁','FeSO₄','0.10 mol/L · 新制',{fe2:.1,so4:.1},6);
reagent(salts,'mgcl2','氯化镁','MgCl₂','0.10 mol/L',{mg:.1,cl:.2},0);
reagent(salts,'cacl2','氯化钙','CaCl₂','0.10 mol/L',{ca:.1,cl:.2},3);
reagent(mineral,'na2co3','碳酸钠','Na₂CO₃','0.10 mol/L',{co3:.1,na:.2},0);
reagent(mineral,'nahco3','碳酸氢钠','NaHCO₃','0.10 mol/L',{bicarb:.1,na:.1},5);
reagent(ab,'acid','滴定盐酸','HCl','0.010 mol/L',{h:.01,cl:.01},7);
reagent(ab,'base','滴定碱液','NaOH','0.010 mol/L',{na:.01,oh:.01},0);
reagent(ab,'hac','乙酸','CH₃COOH','0.10 mol/L',{hac:.1},4);
reagent(ab,'naac','乙酸钠','CH₃COONa','0.10 mol/L',{ac:.1,na:.1},2);
reagent(ind,'pp','酚酞','H₂In','无色 → 粉色',{pp:1},4,2,'滴');
reagent(ind,'btb','溴麝香草酚蓝','BTB','黄 → 绿 → 蓝',{btb:1},3,2,'滴');
reagent(ind,'mo','甲基橙','MO','红 → 橙 → 黄',{mo:1},1,2,'滴');
reagent(redox,'fe','铁钉','Fe','约 0.56 g / 枚',{iron:10},5,1,'枚','metal');
reagent(redox,'zn','锌片','Zn','约 0.65 g / 片',{zinc:10},2,1,'片','metal');
reagent(iod,'iodine','稀碘液','I₂ / KI','5 mmol/L · 碘当量',{i2:.005,k:.05,iodide:.05},7,10);
reagent(iod,'starch','淀粉液','淀粉','1% 质量体积浓度',{starch:10},5,2);
reagent(iod,'vitc','维生素 C','C₆H₈O₆','0.010 mol/L',{vit:.01},6,5);
reagent(aux,'nacl','氯化钠','NaCl','0.10 mol/L',{na:.1,cl:.1},5);
const names={
  cu:'Cu²⁺',fe2:'Fe²⁺',fe3:'Fe³⁺',zn:'Zn²⁺',al:'Al³⁺',ca:'Ca²⁺',mg:'Mg²⁺',h:'H⁺ 当量',oh:'OH⁻ 当量',na:'Na⁺',cl:'Cl⁻',so4:'SO₄²⁻',k:'K⁺',
  co3:'CO₃²⁻',bicarb:'HCO₃⁻',caco:'CaCO₃',cuo:'CuO',alate:'[Al(OH)₄]⁻',znate:'[Zn(OH)₄]²⁻',
  cuh:'Cu(OH)₂',fe2h:'Fe(OH)₂',fe3h:'Fe(OH)₃',znh:'Zn(OH)₂',alh:'Al(OH)₃',cah:'Ca(OH)₂',mgh:'Mg(OH)₂',
  copper:'析出铜',iron:'铁',zinc:'锌',pp:'酚酞',mo:'甲基橙',btb:'溴麝香草酚蓝',hac:'乙酸当量',ac:'乙酸根当量',starch:'淀粉',i2:'剩余碘当量',
  iodide:'I⁻ 当量',vit:'抗坏血酸',dha:'脱氢抗坏血酸'
};
// [cation, number of OH, conditional Ksp at 25 °C, optional complex, formation constant]
const metals=[['cu',2,1.6e-19],['fe2',2,4.9e-17],['fe3',3,6.3e-38],['zn',2,3e-17,'znate',4.6e17],['al',3,2e-32,'alate',1.1e33],['ca',2,6.5e-6],['mg',2,1.5e-11]];
const solids={
  cuh:['浅蓝色氢氧化铜','#65c6ff'],cuo:['黑色氧化铜','#141419'],fe2h:['灰绿色氢氧化亚铁','#85aa91'],fe3h:['红褐色氢氧化铁','#b3441e'],
  znh:['白色氢氧化锌','#f6faff'],alh:['白色胶状氢氧化铝','#e8f4ff'],cah:['白色氢氧化钙','#f8f9ff'],mgh:['白色氢氧化镁','#fcfaff'],caco:['白色碳酸钙','#fffefd']
};
const phase=new Set([...Object.keys(solids),'iron','zinc','copper']);
const codes=Object.keys(names),indicators=['pp','btb','mo'];
const create=()=>({vol:0,temp:25,settle:0,n:Object.fromEntries(codes.map(k=>[k,0]))});
const clone=s=>({...s,n:{...s.n}});
const sum=(n,ids)=>ids.reduce((x,key)=>x+n[key],0);
const dot=(n,ids)=>sum(n,ids.split(' '))>EPS;
const hasI=n=>dot(n,'starch i2 vit dha');
const hasCarbon=n=>dot(n,'co3 bicarb caco');
const hasTransition=n=>dot(n,'cu cuh cuo fe2 fe2h fe3 fe3h zn znh znate al alh alate mg mgh');
const hasSalt=n=>hasTransition(n)||dot(n,'ca caco cah');
const bulk=n=>sum(n,Object.keys(solids));
const fail=message=>({error:true,message,equations:[],effect:''});
function valid(s){
  return !!s&&s.n&&Number.isFinite(s.vol)&&s.vol>=0&&Number.isFinite(s.temp)&&codes.every(k=>Number.isFinite(s.n[k])&&s.n[k]>=-EPS);
}
function incompatible(n){
  const dye=indicators.filter(k=>n[k]>EPS),metal=dot(n,'iron zinc copper'),acidbase=dot(n,'h oh'),acetate=dot(n,'ac hac');
  if(dye.length>1)return '同杯多种指示剂的叠色未建模，建议分杯对照。';
  if(hasI(n)&&(hasSalt(n)||dye.length||metal||hasCarbon(n)||acetate||n.oh>EPS||n.h>2*n.dha+EPS))return '碘量体系仅模拟稀碘液、淀粉、维生素 C 与稀释液，请单独使用。';
  if(metal&&(acidbase||acetate||hasCarbon(n)||dye.length||dot(n,'fe3 al alate znate ca mg')||bulk(n)>EPS))return '未模拟金属在酸碱或复杂盐液中的副反应。可将铁钉或锌片单独加入硫酸铜。';
  if((n.iron>EPS&&n.zinc>EPS)||(n.zinc>EPS&&n.fe2>EPS))return '两种活泼金属之间的竞争置换未建模，请分杯观察。';
  if(acetate&&hasSalt(n))return '乙酸根与金属离子的络合未纳入模型。测缓冲作用请选乙酸、乙酸钠和酸碱。';
  if(hasCarbon(n)&&hasTransition(n))return '部分金属会形成碱式盐，碳酸盐沉淀请选氯化钙。';
  if(n.bicarb>EPS&&dot(n,'ca caco cah'))return '未模拟钙盐与碳酸氢根的气液平衡，请用碳酸钠与氯化钙观察沉淀。';
  if(dot(n,'ca caco cah')&&n.so4>EPS)return '钙与硫酸根可能形成微溶硫酸钙，本模型没有计算该平衡。';
  if(dye.length&&(hasSalt(n)||n.so4>EPS))return '金属水解、颜色或硫酸氢根会影响读数。指示剂请用于酸碱、乙酸缓冲或可溶碳酸盐。';
  return '';
}
function note(){
  const messages=[],equations=[];
  let effect='mix';
  const ranks=['mix','heat','cloud','metal','bubbles'];
  return {
    add(message,eq,fx){if(message&&!messages.includes(message))messages.push(message);
      if(eq&&!equations.includes(eq))equations.push(eq);if(ranks.indexOf(fx)>ranks.indexOf(effect))effect=fx;},
    done(fallback){return {error:false,equations,effect,message:messages.length?messages.join('') : fallback};}
  };
}
function trim(n){for(const k of codes)if(Math.abs(n[k])<EPS)n[k]=0;}
function neutralize(s,log){
  const n=s.n;
  function step(left,right,product,eq,message){
    const amount=Math.min(n[left],n[right]);
    if(amount<=EPS)return 0;
    n[left]-=amount;n[right]-=amount;
    if(product)n[product]+=amount;
    if(amount>.0001)log.add(message,eq);
    return amount;
  }
  const neutral=step('h','oh',null,'H⁺ + OH⁻ → H₂O','强酸与强碱中和放热。');
  if(neutral)s.temp+=56.2*neutral/(4.18*s.vol);
  step('hac','oh','ac','CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O','乙酸消耗加入的碱。');
  step('ac','h','hac','CH₃COO⁻ + H⁺ → CH₃COOH','乙酸根结合氢离子。');
  if(n.ac>EPS&&n.hac>EPS&&!hasCarbon(n))log.add('乙酸与乙酸根共存，可缓冲 pH 变化。','CH₃COOH ⇌ CH₃COO⁻ + H⁺');
  if(!hasCarbon(n))return;
  step('oh','bicarb','co3','HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O','碳酸氢根转为碳酸根。');
  step('co3','h','bicarb','CO₃²⁻ + H⁺ → HCO₃⁻','可溶碳酸根先转为碳酸氢根。');
  const x1=step('co3','hac','bicarb','CO₃²⁻ + CH₃COOH → HCO₃⁻ + CH₃COO⁻','碳酸根结合乙酸给出的质子。');
  n.ac+=x1;
  let gas=step('bicarb','h',null,'HCO₃⁻ + H⁺ → CO₂↑ + H₂O','');
  const x2=step('bicarb','hac','ac','HCO₃⁻ + CH₃COOH → CH₃COO⁻ + H₂O + CO₂↑','');
  gas+=x2;
  const dissolve=Math.min(n.caco,n.h/2);
  if(dissolve>EPS){
    n.caco-=dissolve;n.ca+=dissolve;n.h-=2*dissolve;gas+=dissolve;
    log.add('碳酸钙被酸溶解。','CaCO₃ + 2H⁺ → Ca²⁺ + CO₂↑ + H₂O');
  }
  if(gas>EPS)log.add('释放约 '+quantity(gas)+' CO₂。',null,'bubbles');
  // CaCO₃ 比石灰微溶得多，先释放可利用的 Ca²⁺，再让碳酸盐竞争。
  if(n.co3>EPS&&n.cah>EPS){
    const x=Math.min(n.cah,n.co3);n.cah-=x;n.ca+=x;n.oh+=2*x;
  }
  const x=Math.min(n.co3,n.ca);
  if(x>EPS&&n.co3*n.ca>3.4e-9*s.vol*s.vol){
    n.co3-=x;n.ca-=x;n.caco+=x;log.add('出现白色碳酸钙沉淀。','Ca²⁺ + CO₃²⁻ → CaCO₃↓','cloud');
  }
}
// 固定总金属与 OH 当量。对数二分自由 [OH⁻]，同时允许多种金属竞争沉淀。
// free = min(Ctotal/(1+β[OH]⁴), Ksp/[OH]^z)，不强行赋予水解金属盐精确 pH。
function hydroxides(s,log){
  const n=s.n,V=s.vol,old={...n};
  let q=n.oh-n.h;
  const totals=[];
  for(const [key,z,ksp,ate,beta] of metals){
    const solid=key+'h',sx=n[solid]+(key==='cu'?n.cuo:0),complex=ate?n[ate]:0;
    const total=n[key]+sx+complex;
    if(total<=EPS)continue;
    q+=sx*z+complex*4;
    totals.push({key,z,ksp,ate,beta,solid,total});
  }
  if(!totals.length)return;
  function at(oh,write){
    let used=V*oh;
    for(const {key,z,ksp,ate,beta,solid,total} of totals){
      const ratio=ate?beta*oh**4:0;
      const free=Math.min(total/(1+ratio),oh?ksp*V/oh**z:Infinity);
      const cx=free*ratio;
      let ppt=Math.max(0,total-free-cx);
      used+=ppt*z+cx*4;
      if(write){
        n[key]=free;
        if(ate)n[ate]=cx;
        if(key==='cu'){n.cuo=Math.min(ppt,n.cuo);ppt-=n.cuo;}
        n[solid]=ppt;
      }
    }
    return used;
  }
  let lo=-24,hi=2;
  if(q>EPS)for(let i=0;i<80;i++){
    const mid=(lo+hi)/2;if(at(10**mid,false)>q)hi=mid;else lo=mid;
  }
  const oh=q>EPS?10**((lo+hi)/2):0;
  at(oh,true);n.oh=V*oh;n.h=Math.max(0,-q);
  for(const {key,z,ate,solid} of totals){
    const delta=n[solid]-old[solid],cx=ate?n[ate]-old[ate]:0,ion=names[key],p=names[solid];
    const extra=4-z===2?'2':'';
    if(ate&&cx>1e-5)log.add('过量碱生成可溶的 '+names[ate]+'。',p+' + '+extra+'OH⁻ ⇌ '+names[ate]);
    if(ate&&cx<-1e-5)log.add('羟基配离子减少。',names[ate]+' + '+extra+'H⁺ → '+p+'↓ + '+extra+'H₂O');
    if(delta>1e-5){
      log.add('生成'+solids[solid][0]+'。',cx<-.00001?null:ion+' + '+z+'OH⁻ → '+p+'↓','cloud');
    }else if(delta<-1e-5&&cx<1e-5){
      log.add(solids[solid][0]+'减少。',old.h>EPS?p+' + '+z+'H⁺ → '+ion+' + '+z+'H₂O':p+' ⇌ '+ion+' + '+z+'OH⁻');
    }
  }
  if(old.cuo-n.cuo>1e-5)log.add('黑色氧化铜减少。',old.h>EPS?'CuO + 2H⁺ → Cu²⁺ + H₂O':'CuO + H₂O ⇌ Cu²⁺ + 2OH⁻');
}
function react(s,action,log){
  if(!s.vol)return;
  const n=s.n,kind=action.type;
  if(hasI(n)){
    const red=Math.min(n.i2,n.vit);
    if(red>EPS){
      n.i2-=red;n.vit-=red;n.dha+=red;n.iodide+=2*red;n.h+=2*red;
      log.add('抗坏血酸还原了 '+quantity(red)+' 碘。','I₂ + C₆H₈O₆ → 2I⁻ + C₆H₆O₆ + 2H⁺');
    }
    if(n.starch>EPS&&n.i2>EPS)log.add('多碘离子进入淀粉螺旋，呈蓝黑色。','I₂ + I⁻ ⇌ I₃⁻');
    else if(red>EPS&&n.i2<=EPS)log.add('碘的颜色褪去。');
    return;
  }
  if(dot(n,'iron zinc copper')){
    const key=n.iron>EPS?'iron':'zinc',isFe=key==='iron';
    const speed=kind==='stir'?2.5:kind==='wait'?1.8:kind==='heat'?2:.35;
    const x=Math.min(n[key],n.cu,speed*Math.sqrt(n[key]/10)*Math.pow(1.5,(s.temp-25)/25));
    if(x>EPS){
      n[key]-=x;n.cu-=x;n[isFe?'fe2':'zn']+=x;n.copper+=x;
      log.add('金属表面析出 '+fmt(x*63.546,2)+' mg 红棕色铜。',isFe?'Fe + Cu²⁺ → Fe²⁺ + Cu':'Zn + Cu²⁺ → Zn²⁺ + Cu','metal');
      if(n.cu<=EPS)log.add('溶液中的铜离子已耗尽。');
    }
    return;
  }
  neutralize(s,log);
  hydroxides(s,log);
  if(s.temp>=60&&n.cuh>.00001){
    const fraction=clamp((s.temp-50)/30)*(kind==='heat'||kind==='wait'?1:.25);
    const x=n.cuh*fraction;n.cuh-=x;n.cuo+=x;
    log.add('浅蓝色沉淀受热，生成黑色氧化铜。','Cu(OH)₂ → CuO + H₂O（加热）','cloud');
  }
  if(n.fe2h>.00001&&(kind==='wait'||kind==='stir'||kind==='heat')){
    const x=n.fe2h*(kind==='wait'?.65:.25);
    n.fe2h-=x;n.fe3h+=x;
    log.add('接触空气后，灰绿色沉淀逐渐转为红褐色。','4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃');
  }
}

// 可溶碳酸盐、乙酸与强电解质用电荷平衡求 pH。前两种以酸碱当量记账。
function acidity(s){
  const n=s.n,V=s.vol;
  if(!V||hasSalt(n)||hasI(n)||dot(n,'iron zinc copper so4'))return null;
  const A=n.hac+n.ac,C=n.co3+n.bicarb,Q=n.oh-n.h+n.ac+2*n.co3+n.bicarb;
  let lo=-2,hi=16;
  for(let i=0;i<75;i++){
    const ph=(lo+hi)*.5,H=10**-ph,ka=1.8e-5,k1=4.3e-7,k2=5.6e-11;
    const bound=A*ka/(ka+H)+C*k1*(H+2*k2)/(H*H+k1*H+k1*k2);
    if(V*(1e-14/H-H)+bound>Q)hi=ph;else lo=ph;
  }
  return Number(((lo+hi)*.5).toFixed(2));
}
function indicator(n,p){
  if(p===null)return null;
  if(n.pp>EPS)return p<8.2?['无色',clear,.22]:p<9.45?['浅粉色','#ff9acb',.61]:['玫红色','#ec197c',.79];
  if(n.btb>EPS)return p<6?['黄色','#f8dc37',.74]:p<=7.6?['绿色','#44ce78',.64]:['蓝色','#2853e5',.78];
  if(n.mo>EPS)return p<3.2?['红色','#fb3334',.72]:p<=4.4?['橙色','#fd821a',.74]:['黄色','#f6c315',.69];
  return null;
}
function mix(parts){
  const total=parts.reduce((a,p)=>a+p[1],0);
  if(!total)return clear;
  return '#'+[1,3,5].map(i=>Math.round(parts.reduce((a,p)=>a+parseInt(p[0].slice(i,i+2),16)*p[1],0)/total).toString(16).padStart(2,'0')).join('');
}
function view(s){
  const {n,vol,settle}=s,ph=acidity(s),dye=indicator(n,ph),stats=[],contents=[];
  const count=n.iron+n.zinc+n.copper,metal=count>EPS?Math.ceil(count/10-1e-10):0;
  const total=bulk(n),keys=Object.keys(solids).filter(k=>n[k]>EPS).sort((a,b)=>n[b]-n[a]);
  const ions=[['#058bff',n.cu],['#f79315',n.fe3*1.8],['#9bd6ab',n.fe2*.55]];
  const sat=clamp(Math.sqrt((n.cu+n.fe2*.55+n.fe3*1.8)/Math.max(.001,vol*.1)));
  let color=mix([[clear,1-sat],[mix(ions),sat]]),opacity=.22+.47*sat;
  let label=vol?'无色溶液':'空容器';
  if(vol&&!codes.some(k=>n[k]>EPS))label='蒸馏水';
  else if(n.cu>EPS)label='含铜离子溶液';
  else if(n.fe3>EPS)label='含铁(III)溶液';
  else if(n.fe2>EPS)label='含亚铁离子溶液';
  else if(n.alate>1e-5)label='铝酸盐溶液';
  else if(n.znate>1e-5)label='锌酸盐溶液';
  else if(n.ac&&n.hac)label='乙酸缓冲液';
  else if(ph!==null&&ph<6.9)label='酸性溶液';
  else if(ph!==null&&ph>7.1)label='碱性溶液';
  if(dye){label=dye[0]+'指示液';color=dye[1];opacity=dye[2];}
  if(n.i2>EPS){
    const dark=n.starch>EPS;label=dark?'碘淀粉显色液':'稀碘液';
    const k=clamp(Math.sqrt(n.i2/Math.max(vol,.01)/(dark?.0001:.005)));
    color=mix([[clear,1-k],[dark?'#171449':'#943c06',k]]);opacity=.22+.7*k;
  }
  if(total>EPS){
    label=keys.length>1?'混合沉淀':solids[keys[0]][0];
    stats.push({label:'固体',value:quantity(total)});
  }
  if(metal)label=n.copper>EPS?'金属表面析铜':n.iron?'铁钉':'锌片';
  if(n.copper>EPS)stats.push({label:'析出铜',value:fmt(n.copper*63.546,2)+' mg'});
  if(n.cu>EPS)stats.push({label:'Cu²⁺',value:quantity(n.cu)});
  if(n.i2||n.dha)stats.push({label:'剩余碘',value:quantity(n.i2)});
  if(n.alate>1e-5||n.znate>1e-5)stats.push({label:'羟基配离子',value:quantity(n.alate+n.znate)});
  for(const k of [...phase,...codes.filter(k=>!phase.has(k))]){
    if(n[k]<=EPS)continue;
    const value=indicators.includes(k)?fmt(n[k])+' 滴':k==='starch'?fmt(n[k])+' mg':quantity(n[k]);
    contents.push({name:names[k]+(phase.has(k)?' (s)':''),value});
  }
  if(vol&&!contents.length)contents.push({name:'H₂O',value:fmt(vol)+' mL'});
  return {label,vol:Number(vol.toFixed(7)),temp:Number(s.temp.toFixed(1)),ph,color,opacity,settle,
    precip:clamp(Math.sqrt(total/4)),precipColor:total?mix(keys.map(k=>[solids[k][1],n[k]*(k==='cuo'?4:1)])):'#ffffff',
    layer:0,layerColor:clear,metal,rust:count?clamp(n.copper/(count*.38)):0,stats,contents};
}
function merge(state,sample){
  if(!valid(state)||!valid(sample))return fail('样品状态无效。');
  const s=clone(state),log=note();
  if(sample.vol<=EPS&&!codes.some(k=>sample.n[k]>EPS))return fail('没有可转移的物质。');
  const total=s.vol+sample.vol;
  s.temp=total?(s.vol*s.temp+sample.vol*sample.temp)/total:25;
  s.vol=total;s.settle=0;
  for(const k of codes)s.n[k]+=sample.n[k];
  const reason=incompatible(s.n);if(reason)return fail(reason);
  if(hasI(s.n)&&s.temp>40)return fail('碘体系仅在常温附近模拟，请先冷却容器。');
  react(s,{type:'add'},log);trim(s.n);
  if(!valid(s))return fail('超出模型的物料范围。');
  const dye=indicator(s.n,acidity(s));
  if(dye)log.add('指示剂呈'+dye[0]+'。');
  Object.assign(state,s);
  return log.done(s.vol?'已混合，未观察到明显反应。':'已放入金属。');
}
function act(state,a){
  if(!valid(state)||!a)return fail('实验状态无效。');
  if(a.type==='add'){
    const r=items.find(x=>x.id===a.id),amount=a.amount;
    if(!r||!Number.isFinite(amount)||amount<r.min-EPS||amount>r.max+EPS||
      Math.abs(Math.round(amount/r.step)-amount/r.step)>1e-6)return fail('请检查试剂或用量。');
    const sample=create();
    sample.vol=r.unit==='mL'?amount:r.unit==='滴'?amount*.05:0;
    for(const [k,c] of Object.entries(stock[a.id]))sample.n[k]=amount*c;
    return merge(state,sample);
  }
  const s=clone(state),log=note();
  if(!s.vol)return fail('请先加入液体。');
  let text='';
  if(a.type==='heat'||a.type==='cool'){
    const temp=a.temp??(a.type==='cool'?25:60);
    if(![25,40,50,60,70,80].includes(temp))return fail('选择 25 至 80 °C 的预置温度。');
    if(hasI(s.n)&&temp>40)return fail('碘易挥发，碘量体系仅模拟常温显色。');
    if(hasCarbon(s.n)&&s.n.bicarb>EPS&&temp>40)return fail('未模拟碳酸氢根受热分解与逸气平衡。');
    const warming=temp>s.temp;
    s.temp=temp;
    log.add('','',warming?'heat':'mix');
    text='温度调至 '+temp+' °C。';
    if(warming)s.settle=0;
  }else if(a.type==='wait'){
    s.settle=bulk(s.n)>EPS?.97:0;text=s.settle?'颗粒沉降，上清液逐渐澄清。':'静置后没有明显变化。';
  }else if(a.type==='stir'){
    s.settle=0;text=bulk(s.n)>EPS?'沉淀重新悬浮。':'溶液已混匀。';
  }else return fail('无法识别的操作。');
  react(s,a,log);trim(s.n);
  if(!valid(s))return fail('超出模型的物料范围。');
  Object.assign(state,s);return log.done(text);
}
function split(s,fraction,mode='pour'){
  if(!valid(s)||!Number.isFinite(fraction)||fraction<=0||fraction>1||!['filter','pour'].includes(mode))return fail('请检查转移比例。');
  if(!s.vol)return fail('没有可取样的液体。可向滤渣加入液体。');
  const sample=create();sample.temp=s.temp;
  sample.vol=s.vol*fraction;s.vol-=sample.vol;
  for(const k of codes){
    if(mode==='filter'&&phase.has(k))continue;
    sample.n[k]=s.n[k]*fraction;s.n[k]-=sample.n[k];
  }
  trim(s.n);trim(sample.n);
  if(!s.vol&&!codes.some(k=>s.n[k]>EPS))Object.assign(s,create());
  if(bulk(s.n)<=EPS)s.settle=0;
  else if(mode==='filter')s.settle=1;
  else s.settle=0;
  return {sample,error:false,message:mode==='filter'?'滤液已分出，固体留在原容器。':'已按体积比例转移混合物。'};
}
const A=(id,amount)=>({type:'add',id,amount}),wait={type:'wait'},heat={type:'heat',temp:80},cool={type:'cool',temp:25};
const E=(name,desc,...steps)=>({name,desc,steps});
const examples=[
  E('蓝、黑与蓝','铜盐加碱后升温，冷却再加酸，比较固体和溶液的颜色。',A('cuso4',40),A('naoh',20),heat,cool,A('hcl',20)),
  E('两性氢氧化铝','先加适量碱，再加过量碱，最后加酸让沉淀重现。',A('alcl3',20),A('naoh',15),A('naoh',10),A('hcl',10)),
  E('锌盐与过量碱','白色氢氧化锌在足量强碱中转为可溶配离子。',A('zncl2',10),A('naoh',5),A('naoh',20)),
  E('铁沉淀变色','让新生成的灰绿色沉淀接触空气，观察红褐色的出现。',A('feso4',20),A('naoh',10),wait,wait),
  E('白色沉淀与气泡','混合钙盐和碳酸盐，静置后再加入稀盐酸。',A('cacl2',20),A('na2co3',20),wait,A('hcl',10)),
  E('铁钉上的铜','铁会逐渐置换出红棕色的铜。换锌片后再比较溶液颜色。',A('cuso4',40),A('fe',1),{type:'stir'},wait),
  E('最后一滴','等量点时酚酞无色。再多滴入少量稀碱，观察浅粉色。',A('acid',20),A('pp',2),A('base',20),A('base',.05)),
  E('溴麝香草酚蓝','观察从酸性经中性再到碱性的颜色变化。',A('acid',20),A('btb',2),A('base',20),A('base',1)),
  E('乙酸缓冲液','乙酸与乙酸钠等量混合，比较少量酸对缓冲液和水的影响。',A('hac',20),A('naac',20),A('hcl',1)),
  E('蓝黑色的消失','观察碘与淀粉显色，加入维生素 C 后再次观察。',A('water',30),A('starch',2),A('iodine',10),A('vitc',5)),
  E('混合离子竞争','比较少量和足量碱加入混合金属盐后的沉淀颜色。',A('fecl3',5),A('cuso4',20),A('naoh',3),A('naoh',11),wait)
];
const refs=[
  ['英国皇家化学会 · 金属氢氧化物的颜色','https://edu.rsc.org/download?ac=509117#page=3'],
  ['马萨诸塞大学 · 溶度积数据','https://owl.oit.umass.edu/departments/Chemistry/appendix/ksp.html'],
  ['密歇根州立大学 · 羟基配离子平衡','https://www2.chemistry.msu.edu/courses/cem152/Chap17-2026.pdf#page=61'],
  ['LibreTexts · 氢氧化锌的两性','https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Supplemental_Modules_%28Analytical_Chemistry%29/Qualitative_Analysis/Characteristic_Reactions_of_Select_Metal_Ions/Characteristic_Reactions_of_Zinc_Ions_%28Zn%29'],
  ['华盛顿大学 · 锌置换铜','https://chem.washington.edu/lecture-demos/replacement-reaction-copper-zinc'],
  ['Getty · 氢氧化铜受热转化','https://www.getty.edu/vow/AATFullDisplay?find=sign&logic=AND&note=&subjectid=300444016'],
  ['科罗拉多大学 · 碳酸钙沉淀','https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s130-chemical-rxns-precipitation-cacl2-na2co3-caco3'],
  ['得克萨斯农工大学 · 酸碱滴定','https://www.chem.tamu.edu/class/majors/chem102h/chem/Topic_6H%20-%20Acid-Base%20Titrations.pdf#page=8'],
  ['得克萨斯理工大学 · 碘、淀粉和维生素 C','https://www.depts.ttu.edu/chemistry/Faculty/jones/chapter_15.pdf#page=29']
].map(([name,url])=>({name,url}));
const limits='虚拟教学模拟。按体积相加和物质的量守恒计算，pH 及溶度积采用 25 °C 理想近似，金属盐和碘量体系不报 pH。金属氢氧化物按溶度积与铝锌羟基络合竞争分配，忽略逐级水解、离子活度和其他络合。碳酸钙酸溶按局部酸足量、CO₂ 逸出近似。强酸强碱中和估算放热，温控仅影响部分反应。时段、颜色及颗粒大小为示意。倒取按比例转移各成分，过滤将固体留在原杯。模型拒绝的组合不代表现实中不会反应。';
w.Inorg={items,create,act,view,split,merge,examples,refs,limits};
})(globalThis);
