/* 微观实验室 · 浏览器内教学模型。体积 mL，物质的量 mmol。所有游戏时段均经过压缩。 */
(function (w) {
'use strict';
const clear='#e4f8ff', mint='#43e4c0', amber='#ffa848', lilac='#9695ff';
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
const rounded=x=>Math.round(x*1e6)/1e6;
const blend=(a,b,f)=>'#'+[1,3,5].map(i=>{
  const x=parseInt(a.slice(i,i+2),16), y=parseInt(b.slice(i,i+2),16);
  return Math.round(x+(y-x)*clamp(f)).toString(16).padStart(2,'0');
}).join('');
const R=(name,formula,detail,color,dose=10,max=20,min=1,step=1,unit='mL',kind='liquid')=>
  ({name,formula,detail,color,dose,max,min,step,unit,kind});
const water=()=>R('蒸馏水','H₂O','稀释用',lilac,5,15);
const acid=()=>R('稀盐酸','HCl','1.0 mol/L',amber);
const brine=(dose,color)=>R('饱和食盐水','NaCl','饱和溶液',color,dose,30);
const ref=(name,url)=>({name,url});
const quiz=(q,options,correct,why)=>({q,options,correct,why});
const labs=[
  {
    title:'氢氧化铜沉淀',type:'无机化学',heat:false,
    intro:'让澄清的硫酸铜溶液出现蓝色絮状物，再让它消失。',
    steps:['生成蓝色沉淀','静置，观察沉降','加稀盐酸溶解沉淀'],
    reagents:[R('氢氧化钠','NaOH','1.0 mol/L',mint),acid(),water()],
    equations:['Cu²⁺ + 2OH⁻ → Cu(OH)₂↓','Cu(OH)₂ + 2H⁺ → Cu²⁺ + 2H₂O'],
    principle:'杯中有 40 mL、0.125 mol/L 的硫酸铜溶液。每 1 mmol 铜离子与 2 mmol 氢氧根生成 1 mmol 浅蓝色氢氧化铜。沉降后，上清液的蓝色深浅取决于剩余的铜离子。加酸先中和过量碱，再溶解沉淀，蓝色回到溶液中。',
    limits:'按恒温、充分混合后的化学计量近似。忽略微量溶解、离子水解及氯离子络合，色深和沉降速度为示意。',
    refs:[
      ref('英国皇家化学会 · Testing salts for anions and cations','https://edu.rsc.org/download?ac=523339#page=3'),
      ref('Chemistry LibreTexts · Characteristic Reactions of Copper Ions','https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Supplemental_Modules_%28Analytical_Chemistry%29/Qualitative_Analysis/Characteristic_Reactions_of_Select_Metal_Ions/Characteristic_Reactions_of_Copper_Ions_%28Cu%29')
    ],
    quiz:quiz('沉淀被稀盐酸溶解后，铜主要去了哪里？',['变成铜单质沉底','以铜离子形式回到溶液中','变成气体逸出'],1,'氢离子与氢氧化铜反应生成水和铜离子。溶液重新变蓝，铜的总量守恒。')
  },
  {
    title:'碳酸钙与酸',type:'无机化学',heat:false,
    intro:'把两种澄清溶液变成白色悬浊液，再观察气泡。',
    steps:['生成白色沉淀','静置，观察沉降','加酸至沉淀消失'],
    reagents:[R('碳酸钠','Na₂CO₃','0.50 mol/L',mint,10,10),acid(),water()],
    equations:['Ca²⁺ + CO₃²⁻ → CaCO₃↓','CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑'],
    principle:'40 mL、0.125 mol/L 的氯化钙溶液含 5 mmol 钙离子。碳酸根与钙离子按 1∶1 结合，生成白色碳酸钙。加酸后，固体不断减少，逸出的二氧化碳形成气泡。静置只能让颗粒下沉。',
    limits:'按敞口、局部酸过量、二氧化碳逸出的总反应估算。忽略碳酸氢根中间平衡和气体溶解。碳酸钠的投料范围限定在钙离子足量的情形。',
    refs:[
      ref('科罗拉多大学博尔德分校 · Precipitation of CaCO₃','https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s130-chemical-rxns-precipitation-cacl2-na2co3-caco3'),
      ref('探索博物馆 · Shell Shifts','https://www.exploratorium.edu/snacks/shell-shifts')
    ],
    quiz:quiz('酸使碳酸钙逐渐消失，气泡的主要成分是什么？',['氧气 O₂','氢气 H₂','二氧化碳 CO₂'],2,'碳酸根与氢离子反应，最终生成水和二氧化碳。钙离子留在溶液中。')
  },
  {
    title:'酸碱滴定',type:'分析化学',heat:false,
    intro:'用酚酞寻找终点，挑战恰好出现的浅粉色。',
    steps:['加入酚酞指示剂','加碱接近等量点','微滴并搅拌至浅粉色'],
    reagents:[R('酚酞','C₂₀H₁₄O₄','指示剂','#ef88b7',2,3,1,1,'滴'),
      R('标准碱液','NaOH','0.010 mol/L',mint,20,20),R('微量碱液','NaOH','0.010 mol/L',lilac,0.05,0.50,0.05,0.05)],
    equations:['H⁺ + OH⁻ → H₂O','H₂In ⇌ 2H⁺ + In²⁻（显色简式）'],
    principle:'40 mL、0.0050 mol/L 的盐酸恰好消耗 20.00 mL、0.010 mol/L 的氢氧化钠溶液。在 25 °C，等量点约为 pH 7，此时酚酞仍无色。再滴少量同浓度碱液，pH 跃升，酚酞在约 8.2 至 10.0 之间由无色变粉。',
    limits:'由强酸强碱的剩余量与水的离子积计算理想 pH。每滴指示剂计 0.05 mL，忽略其耗碱量和空气中二氧化碳的影响。关卡取混匀后 pH 8.2 至 9.3 为浅粉色终点。',
    refs:[
      ref('得克萨斯农工大学 · Acid–Base Titrations','https://www.chem.tamu.edu/class/majors/chem102h/chem/Topic_6H%20-%20Acid-Base%20Titrations.pdf#page=8'),
      ref('威斯康星大学麦迪逊分校 · Common Questions about Titrations','https://www2.chem.wisc.edu/deptfiles/genchem/lab/labdocs/modules/titrate/titrqpink.htm')
    ],
    quiz:quiz('恰好中和时，为什么酚酞还是无色的？',['pH 约为 7，尚未进入酚酞变色范围','盐酸还剩一半','酚酞遇水永久失效'],0,'等量点由反应计量决定。酚酞的变色区偏碱性，所以显色终点略晚于强酸强碱的等量点。')
  },
  {
    title:'铁钉上的铜',type:'无机化学',heat:false,
    intro:'观察铁钉表面析出的红棕色金属和溶液的变色。',
    steps:['放入洁净铁钉','观察红棕色镀层','静置至蓝色褪去'],
    reagents:[R('洁净铁钉','Fe','1 g / 枚','#a7bfcd',1,2,1,1,'枚','metal'),R('硫酸铜','CuSO₄','0.10 mol/L','#52b1fd',10),water()],
    equations:['Fe + Cu²⁺ → Fe²⁺ + Cu','Fe → Fe²⁺ + 2e⁻','Cu²⁺ + 2e⁻ → Cu'],
    principle:'铁钉进入 40 mL、0.10 mol/L 的硫酸铜溶液。铁失去电子，成为浅绿色的亚铁离子，铜离子得到电子，在铁表面析出红棕色的铜。两者按等物质的量转化。初始 4 mmol 铜离子最多生成约 254 mg 铜。',
    limits:'静置和搅拌各推进一段模拟时间。按铁足量、表面洁净估算，忽略钝化、铜脱落和亚铁离子被空气氧化。镀层覆盖率与颜色仅用于比较。',
    refs:[
      ref('印第安纳大学 · Copper Plating a Nail','https://www.chem.indiana.edu/faculty-research/faculty-resources/chemistry-demos/demo/copper-plating-a-nail/'),
      ref('阿姆里塔虚拟实验室 · Iron nail with copper sulphate','https://vlab.amrita.edu/repo/CHE/INC/Type_Of_Reaction_iron_nail_with_copper_new/manual.php')
    ],
    quiz:quiz('铁钉表面的红棕色物质怎样形成？',['铁与水直接生成铁锈','铜离子得到电子变成铜','硫酸根附着在铁上'],1,'铁失去电子而被氧化。铜离子得到这部分电子，被还原为金属铜。')
  },
  {
    title:'乙酸乙酯合成',type:'有机合成',heat:true,
    intro:'在虚拟恒温反应器中探索可逆酯化与液体分层。',
    steps:['加入乙醇和酸催化剂','控温使反应接近平衡','加盐水，静置分层'],
    reagents:[R('乙醇','C₂H₅OH','无水',mint,35,40,5,5),R('酸催化剂','H⁺','催化单元',amber,1,3,1,1,'份','solid'),brine(20,lilac)],
    equations:['CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O'],
    principle:'反应器预置 40 mL 乙酸。乙酸与乙醇可逆地生成乙酸乙酯和水。酸催化剂加快正、逆反应，不改变同温下的平衡常数。反应后，模拟装置自动冷却并移除催化单元。盐水有助于分层，上层富含密度较小的乙酸乙酯，仍可能含杂质。',
    limits:'以示例平衡常数 3.38 估算理想组成，忽略它随温度的变化，温度只影响模拟速率。自动温控、冷凝与后处理用同一观察窗呈现。分层阈值与体积仅为示意，不预测实际收率。',
    refs:[
      ref('杜鲁门州立大学 · K of Esterification','https://chemlab.truman.edu/physical-chemistry/physical-chemistry-laboratory/k-of-esterification/'),
      ref('密歇根大学 · Fischer Esterification','https://public.websites.umich.edu/~chem216/216%20S11-Expt%203.pdf#page=1'),
      ref('得克萨斯基督教大学 · Extraction','https://personal.tcu.edu/jmontchamp/F2019%20files%20for%20lab/Extraction%20handout.pdf#page=5')
    ],
    quiz:quiz('相同温度、相同初始组成下，增加催化剂会怎样？',['缩短达到平衡的时间','只加快正反应','保证乙酸全部转化'],0,'催化剂同时加快正、逆反应。同温下平衡常数不变，平衡时仍有反应物存在。')
  },
  {
    title:'皂化与盐析',type:'有机合成',heat:true,
    intro:'从油水分层开始，制得脂肪酸钠并观察盐析。',
    steps:['加碱并搅拌乳化','控温促使油脂皂化','加盐水，静置析皂'],
    reagents:[R('氢氧化钠','NaOH','2.0 mol/L',mint,16,20),brine(25,amber),water()],
    equations:['(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃'],
    principle:'杯中有 10 mL 模型油脂和 30 mL 水。搅拌让油滴分散，增大与碱液的接触面积。每 1 份甘油三酯消耗 3 份氢氧化钠，生成 3 份脂肪酸钠和 1 份甘油，均按物质的量计。加浓盐水后，皂在水中的溶解度降低，聚集成皂粒。',
    limits:'油脂按约 10.3 mmol 三油酸甘油酯估算。反应时段、乳化、盐析和上浮采用教学近似，自动冷却。盐析产物可能含余碱等杂质，不能据此判断纯度或安全性。',
    refs:[
      ref('新泽西理工学院 · Saponification of Fat','https://web.njit.edu/~mitra/green_chemistry/EXP_4.htm'),
      ref('华盛顿大学 · Saponification','https://chem.washington.edu/lecture-demos/saponification')
    ],
    quiz:quiz('皂化完成后加入饱和食盐水，主要起什么作用？',['把甘油变成肥皂','中和所有剩余的碱','降低皂的溶解度，使它析出'],2,'食盐有助于把已经形成的脂肪酸钠从水相中分离。皂化反应本身由碱促进。')
  }
];

// Independent blind titration. The sample is retained across undo and reload.
labs.push({
  ...labs[2],title:'未知盐酸浓度',type:'盲测挑战',
  intro:'随机抽取一份盐酸样品，从颜色和读数推断它的浓度。',
  steps:['加入酚酞','用标准碱液试探','微滴，搅拌确认终点'],
  reagents:labs[2].reagents.map((r,i)=>i===1?{...r,dose:10}:r),
  principle:'40.00 mL 盐酸的浓度在 3.00 至 7.00 mmol/L 之间。两瓶碱液都是 0.010 mol/L（10 mmol/L）的 NaOH。先粗加，接近终点时改成每次 0.05 mL。超过终点可撤销再试。用终点累计碱液体积估算等量体积，利用酸碱物质的量相等来反推样品浓度。',
  equations:['H⁺ + OH⁻ → H₂O','c(酸) ≈ c(碱) × V(碱) / V(酸)']
});
function challengeQuiz(s){
  const ml=rounded(s.n[1]+s.n[2]),exact=s.eq/4;
  const options=[exact,exact<5?exact+1:exact-1,exact<4.5?exact+1.5:exact-1.5].sort((a,b)=>a-b);
  return quiz('累计消耗 '+ml.toFixed(2)+' mL 碱液。原盐酸浓度最接近哪一项？',options.map(v=>v.toFixed(2)+' mmol/L'),options.indexOf(exact),
  '由 10 × '+ml.toFixed(2)+' ÷ 40.00 得到约 '+(ml/4).toFixed(3)+' mmol/L。样品设定值为 '+exact.toFixed(2)+' mmol/L。酚酞在略过等量点后显色，因此估算值稍高。');
}
const ok=(message,effect)=>({message,effect,error:false});
const no=message=>({message,error:true});
function create(index){
  if(!labs[index]) throw new Error('实验不存在');
  return {index,eq:index===6?(60+Math.floor(Math.random()*81))/5:20,step:0,n:[0,0,0],vol:40,temp:25,settle:0,x:0,mixed:false};
}
const stat=(label,value)=>({label,value});
const finished='目标已达成，查看原理并完成思考题。';
const blue=(m,v)=>blend(clear,'#098cfa',Math.sqrt(clamp((m/v)/0.125)));
function solids(s){
  // n[0] 每毫升提供 1 mmol OH⁻ 或 0.5 mmol CO₃²⁻，酸浓度均为 1 mol/L
  return clamp((s.n[0]-s.n[1])/2,0,5);
}
function solidView(s){
  const cu=s.index===0, x=solids(s), balance=rounded(s.n[0]-s.n[1]);
  const base=cu?'氢氧化钠':'碳酸钠', sediment=cu?'氢氧化铜':'碳酸钙';
  const initial=cu?'硫酸铜溶液':'氯化钙溶液';
  let hint=balance<0?'先有余酸。加'+base+'中和后，再形成沉淀。':'加入 10 mL '+base+'溶液，观察变化。';
  if(s.step===1 && x)hint='点击静置，对比上清液与杯底的颜色。';
  if(s.step===1 && !x)hint='沉淀已溶解，加'+base+'重新生成沉淀。';
  if(s.step===2)hint=balance>20?'碱过量，先加 20 mL 稀盐酸。':'再加 '+balance+' mL 稀盐酸，使沉淀恰好溶解。';
  if((balance>100-s.vol && s.step===2) || (s.step<2&&!x&&100-s.vol<2-balance))hint='杯中空间不足，请撤销多余加液或重置。';
  return {
    hint,label:x?sediment+(s.settle?'沉淀':'悬浊液'):s.n[1]?(cu?'含铜离子溶液':'含钙离子溶液'):initial,
    color:cu?blue(5-x,s.vol):clear,precip:Math.sqrt(x/5),precipColor:cu?'#66c8ff':'#f7fbfd',
    stat:stat('沉淀量',x.toFixed(1)+' mmol')
  };
}
function solidAct(s,a,before){
  const cu=s.index===0, old=solids(before), x=solids(s), balance=s.n[0]-s.n[1];
  if(!cu&&balance>10)return no('碳酸钠超出本关模拟范围，请减少用量。');
  if(a.type==='wait'){
    if(!x)return ok('溶液澄清，静置后没有颗粒沉降。');
    s.settle=.96;s.step=Math.max(s.step,2);
    return ok(cu?(x===5?'蓝色絮状物下沉，上清液接近无色。':'蓝色絮状物下沉，上清液仍含铜离子。'):'白色碳酸钙沉到底部，上清液变澄清。');
  }
  s.settle=0;
  if(a.type==='stir')return ok(x?'颗粒重新分散，沉淀总量不变。':'混合均匀，没有新沉淀。','mix');
  if(a.i===2)return ok(x?'加水稀释，沉淀仍然存在。':'溶液被稀释，离子总量未变。','mix');
  if(x)s.step=Math.max(s.step,1);
  if(!x&&old&&s.step===2)s.step=3;
  if(!cu){
    const gas=(Math.min(...s.n.slice(0,2))-Math.min(...before.n.slice(0,2)))/2;
    if(gas>0)return ok('生成约 '+gas.toFixed(1)+' mmol CO₂，'+(x?'仍有白色沉淀。':'溶液恢复澄清。'),'bubbles');
  }
  if(x>old)return ok(cu?'出现浅蓝色絮状沉淀，溶液变浑浊。':'白色碳酸钙析出，液体呈乳白色。','cloud');
  if(x<old)return ok(x?'部分沉淀溶解，蓝色回到液相。':'沉淀消失，液体恢复澄清的蓝色。','mix');
  if(!cu&&x===5)return ok('钙离子已基本沉淀完全。','mix');
  if(x===5)return ok(a.i===1?'酸先中和多余的碱，沉淀量还没变。':'铜离子已基本沉淀完全，继续加碱无新沉淀。','mix');
  return ok(a.i===0?'碱先与剩余的酸中和，尚未沉淀。':'溶液呈酸性，没有可溶解的沉淀。','mix');
}

function titration(s){
  const added=rounded(s.n[1]+s.n[2]);
  // 剩余强酸或强碱的浓度。借助水的离子积，避免等量点处取 log(0)。
  const residual=(s.eq-added)*.01/s.vol;
  const major=(Math.abs(residual)+Math.hypot(residual,2e-7))/2;
  const ph=residual>=0?-Math.log10(major):14+Math.log10(major);
  const endpoint=ph>=8.2&&ph<=9.3;
  const indicator=s.n[0]>0;
  let hint='向 40 mL 稀盐酸中加入 2 滴酚酞。';
  if(indicator) {
    const short=rounded(s.eq-added);
    if(short>=1)hint='加 '+Math.floor(short)+' mL 标准碱液，接近等量点。';
    else if(short>0)hint='再加 '+Math.min(short,.5).toFixed(2)+' mL 微量碱液。';
    else if(endpoint)hint='搅拌，确认浅粉色能在混匀后保持。';
    else hint='已达等量点，再加 0.05 mL 微量碱液。';
  }
  if(ph>9.3)hint='碱已过量，请撤销上次加碱，改用更小剂量。';
  if(s.index===6&&indicator&&ph<=9.3){
    hint=endpoint?'已显浅粉色，搅拌检验能否保持。':ph>=7?'恰好中和。微滴一滴，让酚酞变色。':ph>=4?'接近等量点，尝试微量碱液，留意颜色。':'自选碱液用量，观察 pH 和颜色，过量可撤销。';
  }
  const pink=indicator&&ph>=8.2;
  const color=pink?blend('#ffe4ef','#f42292',clamp((ph-8.2)/1.8)**1.45):clear;
  return {hint,ph:Number(ph.toFixed(2)),color,endpoint,added,pink,indicator,
    label:!added?'稀盐酸':pink?'酚酞显色液':'滴定混合液',stat:stat('已加碱液',added.toFixed(2)+' mL')};
}
function titrateAct(s,a){
  const v=titration(s),fx=a.type==='wait'?undefined:'mix';
  if(v.indicator)s.step=Math.max(s.step,v.added>=s.eq-.10?2:1);
  if(v.ph>9.3)return ok(v.indicator?'粉色过深，已滴过终点。':'已超过目标范围。酚酞未加入，液体仍无色。',fx);
  if(!v.indicator)return ok(v.added?'未加指示剂，pH 在变，液体仍无色。':'杯中是无色的稀盐酸。',fx);
  if(v.endpoint){
    if(a.type==='stir'){s.step=3;return ok('搅拌后仍有浅粉色，达到指示剂终点。','mix');}
    return ok('溶液呈浅粉色，搅拌确认终点。',fx);
  }
  if(v.added===s.eq)return ok('恰好中和，pH 为 7，酚酞仍无色。',fx);
  return ok(v.added?'酸仍有剩余，酚酞没有变色。':'酸性环境中，酚酞无色。',fx);
}

function ironView(s){
  const [metal,extra]=s.n,total=4+.1*extra, left=total-s.x;
  const color=blend(blue(left,s.vol),'#9ad8b2',clamp((s.x/s.vol)/.10)*.79);
  return {label:!metal?'硫酸铜溶液':left>1e-6?'置换反应液':'硫酸亚铁溶液',metal,
    color,rust:metal?clamp(s.x/(2.5*metal)):0,
    hint:!metal?'将 1 枚洁净铁钉放入硫酸铜溶液。':s.step===1?'搅拌或静置一段时间，观察铁钉表面。':'点击静置，让剩余铜离子继续反应。',
    stat:stat('析出铜',Math.round(s.x*63.546)+' mg')};
}
function ironAct(s,a){
  const [metal,extra]=s.n,total=4+.1*extra;
  if(metal>2)return no('夹具最多固定 2 枚铁钉。');
  if(!metal)return ok(a.i===1?'加入同浓度的硫酸铜溶液，蓝色深浅不变。':a.i===2?'加水后，蓝色变浅。':'没有铁钉，无法置换出铜。',a.type==='wait'?undefined:'mix');
  if(a.i===1||a.i===2)return ok(a.i===1?'补充了铜离子，继续观察反应。':'溶液被稀释，已析出的铜量不变。','mix');
  s.step=Math.max(s.step,1);
  const prev=s.x; // 每次操作推进一段时间。1 g 铁的量大于本杯能容纳的铜离子总量。
  const advance=(a.type==='add'?.20:a.type==='stir'?2.15:1.95)*Math.sqrt(metal)*40/s.vol;
  s.x=Math.min(total,s.x+advance);
  if(s.x>=1)s.step=Math.max(s.step,2);
  if(s.x>=total&&a.type==='wait')s.step=3;
  if(s.x>=total)return ok('溶液呈浅绿色，铁表面附有红棕色金属铜。',prev<s.x?'metal':undefined);
  if(a.type==='add')return ok('铁开始失去电子，表面出现细小铜斑。','metal');
  return ok('铁钉表面的铜逐渐增多，溶液的蓝色变淡。','metal');
}

// CH₃COOH + EtOH ⇌ EtOAc + H₂O。由独立初始投料求平衡反应进度。
// x² = K(A-x)(B-x)，使用有理化后的较小正根，避免相近数相减。
function equilibrium(s){
  const A=40*17.47,B=s.n[0]*17.13,K=3.38;
  return 2*A*B/(A+B+Math.sqrt((A-B)**2+4*A*B/K));
}
function esterView(s){
  const [alcohol,cat,salt]=s.n, eq=equilibrium(s), progress=eq?s.x/eq:0;
  const split=salt>=20&&s.settle>.8;
  let hint='向乙酸中加入 35 mL 乙醇。';
  if(alcohol>0&&alcohol<30)hint='再加 '+(30-alcohol)+' mL 乙醇，使投料达到本关目标。';
  if(alcohol>=30)hint=cat?'控温至 60 °C，推进一段模拟反应时间。':'加入 1 份酸催化剂，加快酯化。';
  if(s.step>=2&&progress>=.9)hint=salt<20?'加入 '+(20-salt)+' mL 饱和食盐水，装置将自动冷却。':'静置，观察上下两层的分界。';
  return {label:split?'上层富含酯':salt?'待分层混合液':s.x?'酯化反应液':alcohol?'乙酸与乙醇':'乙酸',
    hint,cloudy:salt&&!split?.4:0,color:salt&&!split?'#d4e7ed':clear,layer:split?clamp(.088*s.x/s.vol):0,
    layerColor:'#f8f8ed',stat:stat('生成酯',Math.round(s.x)+' mmol')};
}
function esterAct(s,a){
  const [alcohol,cat,salt]=s.n;
  if(alcohol>40)return no('乙醇限量 40 mL，请给后续盐水留出空间。');
  if(cat>3)return no('催化单元最多安装 3 份。');
  if(a.i===2&&(s.step<2||s.x<.9*equilibrium(s)))return no('先让酯化接近平衡，再切换到盐水洗涤阶段。');
  if(salt){
    if(a.type==='heat'||a.i===0||a.i===1)return no('当前已进入冷却分层阶段，若要更改反应请撤销或重置。');
    s.temp=25;s.settle=a.type==='wait'?1:0;
    if(salt>=20&&s.settle){
      s.step=3;return ok('液体分成两层。上层富含乙酸乙酯，下层富含盐水。');
    }
    if(a.type==='stir')return ok('两相暂时分散成细小液滴。','mix');
    return ok(salt<20?'盐水量较少，分界还不明显。':'装置已冷却，盐水和有机物暂时混合。','mix');
  }
  const charged=alcohol>=30&&cat>0;
  if(charged)s.step=Math.max(s.step,1);
  if(a.type==='add'){
    if(s.temp>25)s.temp=25;
    return ok(a.i===1?'酸催化剂已就位，平衡常数不变。':'乙醇和乙酸互溶，液体保持澄清。','mix');
  }
  if(a.type==='heat')s.temp=a.temp;
  const fx=a.type==='heat'?'heat':a.type==='stir'?'mix':undefined;
  if(!alcohol)return ok('尚无乙醇，不能生成乙酸乙酯。',fx);
  const target=equilibrium(s);
  const speed=3*Math.pow(2,(s.temp-60)/15)*(cat||.005);
  const dt=a.type==='heat'?1:a.type==='wait'?.4:.04;
  s.x+=(target-s.x)*(1-Math.exp(-speed*dt));
  if(!cat)return ok('未装催化单元，反应在本时段内很慢。',fx);
  if(!charged)return ok('已生成少量酯，继续补足乙醇。',fx);
  if(s.x>=.90*target){s.step=Math.max(s.step,2);return ok('接近平衡，反应液仍澄清，尚有乙酸和乙醇。',fx);}
  return ok('生成酯的量约达平衡值的 '+Math.round(s.x/target*100)+'%，可继续控温。',fx);
}

// 10 mL 模型油脂按 10.3 mmol 计，足量 2 mol/L NaOH 为 15.45 mL。
function brineNeed(s){return Math.ceil((30+s.n[0]+s.n[2])*.53);}
function soapView(s){
  const [base,salt]=s.n, need=brineNeed(s), enough=salt>=need;
  const split=enough&&s.settle;
  const curds=salt>0?clamp(2.5*(salt/need-.6))*s.x:0;
  let hint=base<16?'再加 '+(16-base)+' mL 氢氧化钠溶液。':'点击搅拌，使油滴与碱液充分接触。';
  if(!base)hint='向油水两层中加入 16 mL 氢氧化钠溶液。';
  if(s.mixed&&base>=16)hint='控温至 60 °C，推进一段模拟反应时间。';
  if(s.step>=2)hint=enough?'静置，观察皂粒在液面附近聚集。':'加入 '+Math.min(30,need-salt)+' mL 饱和食盐水，促进盐析。';
  return {label:split?'盐析皂粒':salt?'皂粒悬液':s.x>=.95?'皂化混合液':s.mixed?'乳浊液':base?'油脂与碱液':'油脂与水',
    hint,cloudy:(!salt&&(s.mixed||s.x>.15))?.86:salt&&!curds?.52:0,color:salt?blend('#f3edcf',clear,curds):s.mixed||s.x>.15?'#faedcc':clear,
    layer:!salt&&!s.mixed&&s.x<.95?10*(1-s.x)/s.vol:0,layerColor:'#f1b74d',
    precip:curds,precipColor:'#fff6de',float:true,stat:stat('皂化率',Math.floor(s.x*100)+'%')};
}
function soapAct(s,a){
  const [base,salt]=s.n,need=brineNeed(s);
  if(40+base+s.n[2]+need>100)return no('需为后续盐析保留空间，请减少这次加液量。');
  if(a.i===1&&s.step<2)return no('先完成皂化，再进入盐析阶段。');
  if(salt){
    if(a.type==='heat'||a.i===0)return no('当前已进入盐析阶段，若要更改反应请撤销或重置。');
    s.temp=25;s.settle=a.type==='wait'?.97:0;
    if(salt>=need&&s.settle){
      s.step=3;return ok('乳白色皂粒聚在上方，下层水相含有甘油。');
    }
    if(a.i===2)return ok('加水使盐水浓度降低，部分皂可能重新溶解。','mix');
    if(salt<need)return ok('盐水浓度还不够，盐析效果不明显。',a.type==='wait'?undefined:'mix');
    return ok('冷却后，食盐使皂的溶解度下降，出现絮状皂粒。','cloud');
  }
  if(a.type==='add'){
    s.temp=25;
    if(base>=16&&s.mixed)s.step=Math.max(s.step,1);
    return ok(a.i===2?'水相体积增大，所需盐水也会增多。':'碱液进入水相，搅拌有助于油脂与碱接触。','mix');
  }
  if(a.type==='stir'){
    s.mixed=true;
    if(base>=16)s.step=Math.max(s.step,1);
    return ok(s.x>.95?'皂化产物均匀分散。':'油滴分散，混合物呈乳浊状。','mix');
  }
  if(a.type==='heat')s.temp=a.temp;
  const fx=a.type==='heat'?'heat':undefined;
  const speed=3.5*Math.pow(2,(s.temp-60)/15)*(s.mixed?1:.025);
  const limit=clamp(2*base/(3*10.3));
  s.x+=(limit-s.x)*(1-Math.exp(-speed*(a.type==='heat'?1:.15)));
  if(a.type==='wait'&&s.x<.15)s.mixed=false;
  if(!base)return ok('油和水会分层。没有碱，本关不发生皂化。',fx);
  if(!s.mixed)return ok('油水接触面小，反应缓慢。请搅拌。',fx);
  if(base<16)return ok('碱不足，油脂不能全部皂化。',fx);
  if(s.x>=.95){s.step=2;return ok('大部分油脂已转化为脂肪酸钠和甘油。',fx);}
  return ok('皂化仍在进行。可增加控温时段。',fx);
}

const handlers=[solidAct,solidAct,titrateAct,ironAct,esterAct,soapAct,titrateAct];
const readers=[solidView,solidView,titration,ironView,esterView,soapView,titration];
function view(s){
  const {step,vol,temp,settle}=s;
  const v={step,vol,temp,settle,ph:null,precip:0,precipColor:'#ffffff',layer:0,layerColor:clear,
    metal:0,rust:0,...readers[s.index](s)};
  if(step===3)v.hint=finished;
  return v;
}
function act(state,input){
  const lab=labs[state.index],type=input&&input.type;
  const s={...state,n:state.n.slice()},a={type};
  // 在副本上运算，拒绝的动作不影响原状态，撤销时只需恢复动作前的快照。
  if(type==='add'){
    const r=lab.reagents[input.i],d=input.amount;
    if(!Number.isInteger(input.i)||!r||!Number.isFinite(d)||d<r.min-1e-8||d>r.max+1e-8||
       Math.abs((d-r.min)/r.step-Math.round((d-r.min)/r.step))>1e-6)return no('请检查加入量。');
    a.i=input.i;a.amount=rounded(d);
    s.n[a.i]=rounded(s.n[a.i]+a.amount);
    s.vol=rounded(s.vol+(r.unit==='mL'?a.amount:r.unit==='滴'?.05*a.amount:0));
    if(s.vol>100)return no('超过 100 mL 容量，请减少加入量或撤销操作。');
    if((s.index===2||s.index===6)&&s.n[0]>3)return no('本关最多用 3 滴酚酞，避免影响终点判断。');
  }else if(type==='heat'){
    if(!lab.heat||![40,50,60,70,80].includes(input.temp))return no('该实验或温度暂不支持控温。');
    a.temp=input.temp;
  }else if(type!=='wait'&&type!=='stir')return no('无法识别的操作。');
  const result=handlers[s.index](s,a,state);
  if(!result.error)Object.assign(state,s);
  return result;
}
w.Chem={labs,create,act,view,challengeQuiz};
})(typeof window!=='undefined'?window:globalThis);
