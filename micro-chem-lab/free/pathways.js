// All routes run the same reagent and time-step engine as free play.
(()=>{
'use strict';
const D=Desk,add=(id,amount)=>({type:'add',id,amount}),hold={type:'wait'},cold={type:'cool',temp:25},warm={type:'heat',temp:70,reflux:true};
const prep=(name,desc,steps)=>({name,desc,steps});
const ester=(name,acid,alc,desc)=>prep(name,desc,[add('o_'+acid,10),add('o_'+alc,12),add('o_cat',2),warm,cold]);
const extra=[
 ester('乙酸异戊酯','acetic','isoamyl','跟踪支链醇进入酯，比较盐水洗涤前后的分层。'),
 ester('丁酸乙酯','butyric','ethanol','比较馏分和釜残液中酯的分布，看看哪一瓶更富集。'),
 ester('丙酸正丁酯','propionic','butanol','在核磁氢谱中找出连氧亚甲基和靠近羰基的亚甲基。'),
 ester('乙酸异丙酯','acetic','isopropanol','寻找异丙基的两组特征氢，比较原料与酯的化学位移。'),
 prep('分离白色碳酸钙','在加酸之前截取产物，洗去可溶性盐。',[add('cacl2',20),add('na2co3',20),hold]),
 prep('制取黑色氧化铜','利用受热转化，再分离铜的黑色氧化物。',[add('cuso4',40),add('naoh',20),{type:'heat',temp:80},cold,hold]),
 prep('蓝色氢氧化铜','保留浅蓝色沉淀，与受热后的黑色固体作对照。',[add('cuso4',40),add('naoh',20),hold]),
 prep('红褐色氢氧化铁','观察含水胶状沉淀，比较滤液和洗液。',[add('fecl3',20),add('naoh',15),hold]),
 prep('亚油酸钠的盐析','换一种油脂。追踪母液中的甘油和固体中的脂肪酸盐。',[add('o_trilinolein',5),add('o_base',10),{type:'stir'},warm,warm,cold,add('o_brine',20),hold])
];
D.ideas.push(...extra);
const solid='静置 → 过滤 → 洗涤滤饼 → 温和干燥 → 检查固体';
const liquid='冷却 → 盐水洗涤 → 静置分液 → 有机相除水 → 比较馏分和残液';
const soap='皂化 → 冷却盐析 → 过滤 → 冷盐水洗涤 → 干燥';
const estMech='酸催化使羰基更易受进攻。醇氧与羰基碳成键，形成四面体中间体。经质子转移、脱水和去质子化后生成酯，催化剂再生。反应可逆，水会影响平衡。';
const soapMech='氢氧根进攻酯键，甘油三酯逐步水解成甘油和脂肪酸盐。提高盐浓度会降低皂在水相中的溶解度，促使皂粒析出。';
const soapEntry=(key,acid)=>['油脂皂化',Org.species[key].formula+' + 3NaOH → C₃H₅(OH)₃ + 3'+Org.species[key+'_soap'].formula,soapMech,soap,acid+'钠为主的浅色皂粒，可能夹带盐和油脂。',key+'_soap'];
const esterEntry=(acid,alc)=>{const p=Org.species,a=p[acid],b=p[alc],e=p[acid+'_'+alc];return ['可逆酯化',a.formula+' + '+b.formula+' ⇌ '+e.formula+' + H₂O',estMech,liquid,'富含'+e.name+'的无色液体。残余醇、酸或水仍可能存在，分馏不保证得到纯品。',e.key]};
const cards=[
 ['沉淀及转化','Cu²⁺ + 2OH⁻ → Cu(OH)₂↓\nCu(OH)₂ → CuO + H₂O\nCuO + 2H⁺ → Cu²⁺ + H₂O','氢氧化铜受热脱水，氧化铜可被酸溶解。加酸前后取样能得到不同的铜物种。','加酸前过滤留黑色固体，或加酸后保留溶液','蓝色含铜溶液。若要分离氧化铜，先停在黑色沉淀阶段。'],
 ['两性与配位','Al³⁺ + 3OH⁻ → Al(OH)₃↓\nAl(OH)₃ + OH⁻ ⇌ [Al(OH)₄]⁻','过量碱促使两性氢氧化物转成可溶羟基配离子。适量加酸降低碱度，沉淀重现。',solid,'白色胶状氢氧化铝。含水量会影响称量。','alh'],
 ['两性与配位','Zn²⁺ + 2OH⁻ → Zn(OH)₂↓\nZn(OH)₂ + 2OH⁻ ⇌ [Zn(OH)₄]²⁻','强碱能使氢氧化锌配位溶解。碱量决定物料留在固相还是液相。','出现白色沉淀时可过滤，过量碱后检查溶液','以羟基配离子为主的无色溶液。'],
 ['空气氧化','4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃','空气中的氧将二价铁氧化为三价铁，沉淀由灰绿色逐渐转成红褐色。转化未必完全。',solid,'两种氧化态共存的含铁沉淀。','fe3h'],
 ['沉淀与逸气','Ca²⁺ + CO₃²⁻ → CaCO₃↓\nCaCO₃ + 2H⁺ → Ca²⁺ + CO₂↑ + H₂O','加酸消耗碳酸根，碳酸钙溶解并放出气体。','加酸前可分离固体，完全酸溶后检查液相','含钙溶液，气态二氧化碳已离开体系。'],
 ['置换反应','Fe + Cu²⁺ → Fe²⁺ + Cu','铁失去电子，铜离子在铁表面还原。铁钉通常还未耗尽。','静置 → 分离金属和溶液 → 检查铜沉积量','表面析出红棕色铜的金属，不能将整枚铁钉视为纯铜。','copper'],
 ...['酚酞的变色区间偏碱性。恰好中和时仍无色，微量碱过量就可能使其呈粉色。','溴麝香草酚蓝酸式偏黄、碱式偏蓝，接近中性时呈绿色。'].map((s,i)=>['指示剂滴定','H⁺ + OH⁻ → H₂O',s,'比较当量点前后 pH → 记录终点读数',i?'略有碱过量的蓝色指示液。':'浅粉色指示液。颜色终点与化学计量点有差别。']),
 ['缓冲平衡','CH₃COO⁻ + H⁺ ⇌ CH₃COOH','共轭碱消耗一部分加入的酸，减弱 pH 变化。缓冲容量有限。','测 pH → 与同体积水作对照 → 记录反应后酸碱组成','含乙酸和乙酸根的均相缓冲液。'],
 ['氧化还原显色','I₂ + C₆H₈O₆ → 2I⁻ + C₆H₆O₆ + 2H⁺','淀粉与多碘离子形成蓝黑色复合物。抗坏血酸还原碘后，颜色褪去。','观察显色 → 检查剩余碘 → 留样对照','褪色的水溶液，颜色消失不能说明溶质全被除去。'],
 ['竞争沉淀','Fe³⁺ + 3OH⁻ → Fe(OH)₃↓\nCu²⁺ + 2OH⁻ → Cu(OH)₂↓','两种金属离子共用有限的氢氧根。沉淀量取决于用量和溶度积。',solid,'含铜和铁的混合固体，洗涤只能减少可溶性杂质。'],
 esterEntry('acetic','ethanol'),
 ['竞争酯化','丙酸 + 乙醇 ⇌ 丙酸乙酯 + 水\n丙酸 + 异戊醇 ⇌ 丙酸异戊酯 + 水','两种醇竞争同一种羧酸。改变两种醇的比例，比较两种酯的量。'+estMech,liquid,'多组分混合液。比较不同馏分中的两种酯，注意重叠峰。','propionic_ethanol'],
 ['酸催化水解','CH₃COO(CH₂)₃CH₃ + H₂O ⇌ CH₃COOH + HO(CH₂)₃CH₃','水进攻质子化的羰基。经过四面体中间体释放醇，这是酸催化酯化的逆过程。','冷却 → 静置 → 若分层则保留两相 → 对照谱图','含正丁醇、乙酸和剩余酯的混合物。','butanol'],
 ['酯的碱解','CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH','氢氧根进攻羰基碳。四面体中间体分解后经酸碱反应得到羧酸根，逆向酯化受到抑制。','冷却 → 检查剩余酯和碱 → 查看水相组成','含乙酸钠与乙醇的水溶液，可能仍有余碱。','acetic_na'],
 soapEntry('triolein','油酸'),
 ...extra.slice(0,4).map(e=>esterEntry(...e.steps.slice(0,2).map(s=>s.id.slice(2)))),
 ['沉淀分离','Ca²⁺ + CO₃²⁻ → CaCO₃↓','离子积超过溶度积时，白色沉淀析出。可溶性旁观离子主要留在母液中。',solid,'白色碳酸钙粉末。','caco'],
 ['沉淀热转化','Cu²⁺ + 2OH⁻ → Cu(OH)₂↓\nCu(OH)₂ → CuO + H₂O','氢氧化铜受热脱水。若转化不完全，滤饼里仍会夹带蓝色氢氧化铜。',solid,'黑色氧化铜固体。','cuo'],
 ['氢氧化物沉淀','Cu²⁺ + 2OH⁻ → Cu(OH)₂↓','氢氧根与铜离子形成难溶固体。避免在分离过程中用加热代替温和除水。',solid,'浅蓝色氢氧化铜固体。','cuh'],
 ['氢氧化物沉淀','Fe³⁺ + 3OH⁻ → Fe(OH)₃↓','含水的铁(III)沉淀容易吸附杂质。模型以 Fe(OH)₃ 化学式计量，不解析具体含水结构。',solid,'红褐色含水固体，质量按氢氧化铁当量表示。','fe3h'],
 soapEntry('trilinolein','亚油酸')
];
const recipes=D.ideas.map((e,i)=>{const [tag,eq,why,path,end,target]=cards[i];return {...e,tag,eq,why,path,end,target,i}});
const step=x=>x.type==='add'?D.get(x.id).name+' '+x.amount+' '+D.get(x.id).unit:x.type==='cool'?'冷却至 25 °C':x.type==='stir'?'搅拌':x.type==='wait'?'静置':'恒温 '+x.temp+' °C'+(x.reflux?' · 回流':'');
// Theoretical limits apply only to single-target recipes with known initial charges.
function limit(i){
 const r=recipes[i];
 if(!r)return null;
 const amount=id=>r.steps.filter(s=>s.id===id).reduce((sum,s)=>sum+s.amount,0);
 const charge=id=>amount('o_'+id)*D.get('o_'+id).conc;
 const key=r.target,p=Org.species[key];
 let mmol,rule;
 if(p?.ester&&i!==12){
   mmol=Math.min(charge(p.a),charge(p.b));rule='酸与醇按 1 ∶ 1 计，取较小的投料物质的量。'
 }else if(p?.soap){
   mmol=Math.min(3*charge(key.split('_')[0]),charge('base'));rule='每份甘油三酯最多产生三份脂肪酸钠，还受碱量限制。'
 }else if([20,21,22,23].includes(i)){
   const calcium=i===20;
   mmol=Math.min(.1*amount(calcium?'cacl2':i===23?'fecl3':'cuso4'),calcium ? .1*amount('na2co3'):.4*amount('naoh')/(i===23?3:2));
   rule=calcium?'钙离子与碳酸根按 1 ∶ 1 计。':'按金属离子与氢氧根的反应系数核对限量试剂，每份金属离子对应一份目标固体。'
 }else return null;
 return {key,mmol,rule}
}
function start(d,i,all=false){
 const r=recipes[i],ids=r.steps.filter(s=>s.type==='add').map(s=>s.id);
 const org=D.getSys(ids[0])==='o',hot=r.steps.some(s=>s.type==='heat');
 d.parts=[];d.idea=i;
 const a=D.add(d,org?'round':'beaker',hot?(org?['heater','condenser']:['heater']):ids.includes('pp')?['burette']:[]);
 a.recipe=i;a.cursor=0;a.trail=[];
 const res=advance(a,all);
 return {...res,desc:'准备台面 · '+r.name+' · '+res.desc,message:all?r.name+' · '+D.view(a).label+'。请检查样品后选择处理方式。':'已加入首份'+D.get(ids[0]).name+'。打开路线可按步推进或自由改动。',effect:''}
}
function advance(a,all=false){
 const r=recipes[a.recipe];let t,eq=[],done=[];
 if(!r||a.cursor==null||a.cursor>=r.steps.length)throw Error('当前没有待执行的参考步骤。');
 do{
   const s=r.steps[a.cursor];
   if(s.reflux&&!a.gear.includes('condenser'))throw Error('这一步需要回流冷凝器，请先组装。');
   t=s.type==='add'?D.dose(a,s.id,s.amount):D.action(a,s.type,s.temp);
   a.trail.push(t.desc);done.push(t.desc);eq=eq.concat(t.equations||[]);a.cursor++;
 }while(all&&a.cursor<r.steps.length);
 if(a.cursor===r.steps.length)a.limit=limit(a.recipe);
 return {...t,desc:done.join(' → '),equations:[...new Set(eq)]}
}
globalThis.Pathways={recipes,step,start,advance,limit};
})();
