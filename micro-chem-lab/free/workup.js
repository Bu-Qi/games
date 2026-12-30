// Physical work-up on the same material ledger as the reaction and transfer engines.
// Quantities are mmol, volumes are mL. These illustrative separations are not recipes.
(() => {
'use strict';
const eps=1e-9;
const refs=[
  {name:'Sewanee · 盐水洗涤与有机层除水',url:'https://chem.libretexts.org/Courses/Sewanee%3A_The_University_of_the_South/Organic_Chemistry_Lab_Textbook/08%3A_Extraction/8.06%3A_Common_Extraction_Washes'},
  {name:'LibreTexts · 反应后处理与干燥剂',url:'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/04%3A_Extraction/4.07%3A_Reaction_Work-Ups'},
  {name:'LibreTexts · 分馏原理',url:'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/05%3A_Distillation/5.03%3A_Fractional_Distillation'},
  {name:'西卡罗来纳大学 · 沉淀过滤、洗涤与干燥',url:'https://agora.cs.wcu.edu/~huffman/include/Chapter8.pdf#page=15'},
  {name:'CDI · 皂化后盐水洗涤',url:'https://www.cd3wdproject.net/CD3WD/APPRTECH/H1721E/INDEX.HTM'}
];
const limits='本台自动配套分离器具。滤饼夹带母液、洗涤损失、干燥效率、液液分配和馏分切割按教学比例估算。未求解共沸、蒸气压、固体再溶解或热分解。分出的副份可在台面取用。干燥排出的水按等效体积单独记入操作记录。';
const fmt=x=>x>0&&x<.001?'不足 0.001':Desk.fmt(x);
const rows=n=>Object.entries(n).filter(([,x])=>x>eps);
const signature=a=>JSON.stringify([a.sys,a.s.vol,rows(a.s.n)]);
const level=(a,k)=>a.s.n[k]||0;
const moisture=a=>a.sys==='i'?a.s.vol:level(a,'water')*Org.species.water.v;
function state(a){
  const blank={steps:[],role:'',washed:false,dry:false,filtered:false,separated:false,distilled:false,removedWaterMl:0};
  if(!a?.s||!a.sys)return blank;
  const work=a.s.workup;
  if(work?.sig===signature(a))return {...blank,...work,steps:work.steps.slice()};
  // A conventional manual filter or layer cut may have prepared the same feed.
  const v=Desk.view(a);
  if(a.sys==='i'&&!v.vol&&(v.precip||v.metal))blank.filtered=true;
  if(a.sys==='o'){
    const cut=Org.phases(a.s);
    if(Org.volume(cut.solid)>eps&&v.vol-Org.volume(cut.solid)<1e-7)blank.filtered=true;
    if(cut.phase==='upper')blank.separated=true;
  }
  return blank;
}
function stamp(a,data){
  a.s.workup={...data,steps:data.steps.slice(-24),sig:signature(a)};
}
function organicInfo(a){
  const keys=rows(a.s.n).map(([k])=>k),sp=Org.species;
  const soap=keys.some(k=>sp[k].soap);
  const hydrophobic=keys.some(k=>sp[k].sol>0);
  const eligible=keys.some(k=>sp[k].ester||sp[k].fat||sp[k].lipid||sp[k].radical);
  const blocked=keys.some(k=>['brine','base','cat'].includes(k)||k.endsWith('_na')||sp[k].soap);
  const volatile=keys.filter(k=>sp[k].vap>0);
  return {soap,hydrophobic,eligible,blocked,volatile};
}
function brineAmount(a,v){
  const free=v.capacity-v.vol;
  return Math.floor((Math.min(free,Math.max(1,Math.min(20,v.vol)))+1e-8)*20)/20;
}
function list(a){
  if(!a?.sys||!a.s)return [];
  const w=state(a),v=Desk.view(a),org=a.sys==='o',hot=v.temp>35;
  const {soap,hydrophobic,eligible,blocked,volatile}=org?organicInfo(a):{};
  const solid=!!(v.precip||v.metal),s=a.s;
  const ops=[],add=(id,name,desc,reason)=>ops.push({id,name,desc,reason:reason||''});
  if(!(solid||soap||eligible))return ops;
  const cool=hot?'先冷却样品。':'';
  if(hot&&v.vol)add('cool','冷却至室温','推进一个冷却时段，反应仍可能继续。');
  if(org&&!w.filtered&&(hydrophobic||soap)){
    const x=brineAmount(a,v);
    add('brine',soap?'加浓盐水盐析':'浓盐水洗涤',
      (x>0?'加入 '+fmt(x)+' mL 浓盐水。':'')+(soap?'降低皂在水相中的溶解度。':'促进分层，洗去部分水溶性杂质。水相也可能带走一些酯。'),
      cool||(x<.05?'容器已满，请先分装。':solid?'已有皂粒，先过滤或继续静置。':''));
  }
  const restless=s.settle<.95&&(org?(s.disperse>0||solid||v.layer):v.precip>0);
  if(restless&&!w.filtered)add('settle','静置分离',org?'让乳滴聚并、皂粒上浮，再看是否分层。':'让悬浮颗粒沉降，便于观察上清液。',cool);
  if(org&&hydrophobic&&!w.filtered&&!soap){
    add('separate','分液留上层','用配套分液漏斗把下层收至另一瓶。当前模型的上层富含有机物。',
      cool||(restless?'先静置。':!v.layer?'未见清晰两层。可尝试盐水洗涤，互溶或含量太少时无法分层。':''));
  }
  if(solid||soap){
    add('filter',org?'滤取皂粒':v.metal?'分离金属':'过滤沉淀','原容器保留湿固体，滤液另存。滤饼上会夹带少量母液。',
      cool||(w.filtered?'已收集固体。':!solid?'尚无可滤取的皂粒，请先盐析。':org&&restless?'先静置，等待皂粒上浮。':''));
    add('wash',org?'冷盐水洗皂':'蒸馏水洗涤',org?'冷浓盐水带走残碱和甘油，减少皂的溶解，也会残留少量盐。':'用少量水置换夹带的母液，再次过滤。可重复洗涤。',
      cool||(!w.filtered?'先分离固体。':w.dry?'已完成干燥。':''));
    add('dry','温和干燥','移去表面水分。残留的盐和未反应物仍在样品里。',
      cool||(!w.filtered?'先分离固体。':w.dry?'已完成干燥。':''));
  }else if(org&&eligible){
    const wet=moisture(a),aq=wet/Math.max(v.vol,eps);
    const pre=cool||(v.layer?'先分液。':Org.phases(s).emulsion?'先静置，等乳浊液澄清。':blocked||aq>.07?'当前仍有较多水或离子组分，先分离有机相。':'');
    add('dry','有机相干燥','用配套无水硫酸钠吸收少量溶解水，再滤去干燥剂。不能代替分液。',
      pre||(w.dry?'已用干燥剂处理。':wet<eps?'模型中没有可移除的水。':''));
    if(volatile.length){
      add('distill','分馏收集前段','收集较易挥发的前段馏分，残液另存。挥发性相近的物质仍会一起馏出。',
        pre||(!w.dry&&aq>.0005?'先干燥有机相。':w.distilled?'本次已收集前段馏分。':v.vol<.05?'样品太少。':''));
    }
  }
  return ops;
}
function ensure(r){if(r?.error)throw Error(r.message);return r}
function storeSide(d,a,sys,s,role,steps){
  const ml=Desk.C[sys].view(s).vol;
  if(!Number.isFinite(ml)||ml<=0||ml>150+1e-7)throw Error('分出体积超出可收集范围。');
  let b;
  if(d.parts.length<8)b=Desk.add(d,'flask');
  else b=d.parts.find(p=>p!==a&&!p.sys&&!p.gear.length&&Desk.kinds[p.kind][1]>=ml);
  if(!b)throw Error('需要空位收集'+role+'，请先收起一件仪器。');
  b.sys=sys;b.s=s;stamp(b,{role,steps});d.cur=a.id;
  return role+' '+fmt(ml)+' mL 收在 '+b.id+' 号。';
}
// Preserve an illustrative amount of entrained mother liquor. A small residual
// volume keeps wash efficiency observable even for insoluble hydroxides.
function filter(a,wash){
  const organic=a.sys==='o',s=a.s;
  if(wash){
    if(organic){
      const rinse=Org.create();
      ensure(Org.act(rinse,{type:'add',id:'o_brine',amount:3}));
      // Wash over a retained solid bed, without simulating a further reaction.
      for(const [k,m] of rows(rinse.n))s.n[k]=(s.n[k]||0)+m;
    }else s.vol+=3;
  }
  const free=organic?Org.volume(s.n)-Org.volume(Org.phases(s).solid):s.vol;
  if(free<eps)throw Error('没有可分出的母液。');
  const hold=Math.min(free*.05,organic ? .12 : .08);
  const r=ensure(Desk.C[a.sys].split(s,1-hold/free,'filter'));
  s.settle=1;
  return {sample:r.sample,hold};
}
// Heuristic volatility cut. A common exposure determines every component's
// transferred fraction. Equal volatility weights therefore cannot be resolved.
function fractionate(s){
  const sp=Org.species,keys=rows(s.n).filter(([k])=>sp[k].vap>0);
  const head=Org.create(),tail=Org.create(),goal=keys.reduce((v,[k,x])=>v+x*sp[k].v,0)*.65;
  const part=(k,t)=>-Math.expm1(-(sp[k].vap**1.3)*t);
  let lo=0,hi=1e6;
  for(let j=0;j<65;j++){
    const mid=(lo+hi)*.5,ml=keys.reduce((v,[k,x])=>v+x*sp[k].v*part(k,mid),0);
    if(ml<goal)lo=mid;else hi=mid;
  }
  for(const [k,x] of rows(s.n)){
    let q=sp[k].vap?x*part(k,hi):0;
    if(x-q<eps)q=x;
    if(q<eps)q=0;
    if(q>0)head.n[k]=q;
    if(q<x)tail.n[k]=x-q;
  }
  return {head,tail};
}
function run(d,id){
  const a=Desk.active(d),op=list(a).find(r=>r.id===id);
  if(!op||op.reason)throw Error(op?.reason||'这份样品暂不适用该后处理。');
  const w=state(a),s=a.s,org=a.sys==='o';
  const res={desc:'后处理 · '+op.name,message:'',effect:'mix',equations:[]};
  w.steps.push(id);
  const side=(sample,role)=>storeSide(d,a,a.sys,sample,role,w.steps);
  if(id==='cool'||id==='settle'){
    const r=Desk.action(a,id==='cool'?'cool':'wait',25);
    res.message=r.message;res.effect=r.effect;res.equations=r.equations;
    w.role=Desk.view(a).label;
  }else if(id==='brine'){
    const qty=brineAmount(a,Desk.view(a)),r=Desk.dose(a,'o_brine',qty);
    res.desc+=' '+fmt(qty)+' mL';res.effect='stir';res.equations=r.equations;
    w.role='盐水混合物';w.separated=false;w.distilled=false;w.dry=false;w.washed=true;
    res.message='已加入 '+fmt(qty)+' mL 浓盐水。'+(Desk.view(a).precip?'皂粒开始析出。':'')+'静置后再判断分离情况。';
  }else if(id==='separate'){
    const r=ensure(Org.split(s,1,'lower'));
    w.role='上层有机相';w.separated=true;
    res.message='保留上层 '+fmt(Desk.view(a).vol)+' mL。'+side(r.sample,'下层水相');res.effect='pour';
  }else if(id==='filter'||id==='wash'){
    const wash=id==='wash',r=filter(a,wash);
    w.filtered=true;w.washed=wash;w.role=(wash?'已洗涤的':'湿')+(org?'皂粒':Desk.view(a).metal?'金属样品':'滤饼');
    res.message=(wash?(org?'用 3 mL 冷盐水洗皂。':'用 3 mL 蒸馏水洗涤。'):'')+side(r.sample,wash?'洗液':'滤液')+'固体夹带约 '+fmt(r.hold)+' mL 液体。';
    res.effect='pour';
  }else if(id==='dry'){
    const v=Desk.view(a),before=moisture(a);
    if(org){
      const retain=w.filtered?0:.02;
      if(!retain)delete s.n.water;else s.n.water*=retain;
      if(s.cut?.upper)delete s.cut.upper.water;
    }else s.vol=0;
    w.dry=true;
    w.role=w.filtered?(org?'干燥皂粒':v.metal?'干燥金属样品':'干燥固体'):'干燥有机相';
    const loss=before-moisture(a);w.removedWaterMl+=loss;
    res.message=(w.filtered?'已温和干燥。':'已滤去吸水后的干燥剂。')+(loss>0?'移去约 '+fmt(loss)+' mL 水。':'未跟踪到额外的表面水分。')+(w.filtered&&!w.washed?'未洗涤，可能夹带杂质。':'')+'非挥发性杂质仍会保留。';
    res.effect='wait';
  }else if(id==='distill'){
    const {head,tail}=fractionate(s);a.s=head;
    w.distilled=true;w.role='前段馏分';
    res.message='收集前段 '+fmt(Org.volume(head.n))+' mL。'+side(tail,'蒸馏残液')+'按挥发性估算，未计算共沸。';
    res.effect='heat';
  }
  const v=Desk.view(a);
  if(!a.s||!Number.isFinite(v.vol)||v.vol>v.capacity+1e-7||Object.values(a.s.n).some(q=>!Number.isFinite(q)||q<0))throw Error('本次分离超出计算范围。');
  stamp(a,w);
  return res;
}
globalThis.Workup={list,run,state,refs,limits};
})();
