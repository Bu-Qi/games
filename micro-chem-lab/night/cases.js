// Replayable challenges. The unknowns are shuffled with the case seed. The existing
// material ledger determines the observations and all acid-base readings.
(()=>{
'use strict';
const D=Desk,active=D.active,ABC=['A','B','C'];
const random=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function shuffled(list,r){const arr=list.slice();for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
const puzzles=[
 {name:'蓝色指纹',desc:'雨水泡掉了三张瓶签。小钴只记得，有一瓶会长出蓝色的云。',rank:1,ids:['naoh','hcl','nacl'],tests:[['cuso4',5]],limit:3,par:2,goal:'拖入硫酸铜或点杯，找出氢氧化钠。',hints:['三瓶里有稀盐酸、氯化钠和氢氧化钠。','硫酸铜本身就是蓝色。找从透明变浑浊的那一杯。','只有含大量 OH⁻ 的样品会产生浅蓝色氢氧化铜沉淀。两瓶清澈时就能推断第三瓶。'],why:'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓。辨认的关键是蓝色絮状沉淀。蓝而透明只能说明液体中仍有铜离子。'},
 {name:'气泡来信',desc:'三位送样人留下三种盐。用气泡和沉淀找回各自的瓶签。',rank:2,ids:['na2co3','cacl2','nacl'],tests:[['hcl',5],['na2co3',5]],limit:6,par:4,goal:'给碳酸钠、氯化钙和氯化钠贴签。每次检验都换新取样。',hints:['选中下面的试剂，再点 A、B 或 C。画面上保留每瓶最近一次取样。','先用稀盐酸找冒气泡的碳酸钠，再用碳酸钠找氯化钙。','氯化钠在两次检验中都没有明显现象。可以用排除法节省试剂。'],why:'碳酸钠遇足量稀盐酸放出 CO₂，氯化钙和碳酸钠产生白色 CaCO₃。用新取样可避免上一次的酸影响沉淀。'},
 {name:'会消失的雪',desc:'一场白色的雪会在过量的碱中消失。另一场会留下来。',rank:2,ids:['alcl3','mgcl2','fecl3'],tests:[['naoh',7.5],['naoh',10]],series:true,limit:6,par:4,goal:'辨认铝盐、镁盐和铁(III)盐。再点同一瓶可追加过量碱。',hints:['第一份碱用来观察沉淀的颜色，第二份碱用来检查沉淀能否溶解。','红褐色属于氢氧化铁。两种白色沉淀中，只需选一瓶继续加碱。','过量碱使氢氧化铝转为可溶的四羟基合铝酸根，氢氧化镁仍沉淀。'],why:'Fe(OH)₃ 为红褐色。Al(OH)₃ + OH⁻ ⇌ [Al(OH)₄]⁻，镁的氢氧化物在本题条件下仍呈白色沉淀。'},
 {name:'第二声气泡',desc:'同样的酸，为什么有的瓶子要等到第二次才冒泡？',rank:3,ids:['nahco3','na2co3','nacl'],tests:[['hcl',2.5],['hcl',2.5]],series:true,limit:6,par:4,goal:'三瓶各含 1 mmol 盐。每次加 1 mmol H⁺，分清两种碳酸盐与食盐。',hints:['三瓶分别是碳酸钠、碳酸氢钠、氯化钠。记录第一次冒气泡的时机。','CO₃²⁻ 先消耗一份酸转为 HCO₃⁻，再遇酸才放出气体。','按模型充分混匀后，首份就产气的是碳酸氢钠，第二份才产气的是碳酸钠。'],why:'CO₃²⁻ + H⁺ → HCO₃⁻，HCO₃⁻ + H⁺ → CO₂↑ + H₂O。本题按逐步反应且均匀混合处理，真实局部过酸可能提早产气。'}
];
function fresh(id,k){
 const a=D.fresh(true).parts[0];a.id=ABC[k];a.x=(k-1)*2.43;a.z=0;
 D.dose(a,id,10);return a
}
function mystery(i,seed){
 const q=puzzles[i],answer=shuffled(q.ids,random(seed)),d=D.fresh(true);
 d.parts=answer.map(fresh);d.cur='B';
 return {d,i,answer,seen:[[],[],[]],n:0,t:0,labels:[],writing:false}
}
function see(s){
 const q=puzzles[s.i],actions=[],rest=q.limit-s.n;
 const stats=ABC.map((a,j)=>[a+' 号',s.seen[j].map(x=>x.text).join('·')||'未检']);
 let goal=q.goal;
 if(s.writing){
   const k=s.labels.length;
   goal=(k?s.labels.map((x,j)=>ABC[j]+'='+D.get(x).name).join('，')+'。':'')+'给 '+ABC[k]+' 号贴上正确的标签。';
   for(const id of q.ids)if(!s.labels.includes(id))actions.push({id:'lab-'+id,label:D.get(id).name,sub:D.get(id).formula,icon:'book'});
   actions.push({id:'back',label:'重新检查',sub:'清除已贴瓶签',icon:'undo'});
 }else{
   const ids=q.series?[0]:q.tests.map((_,j)=>j);
   for(const j of ids){const t=q.tests[j],r=D.get(t[0]);actions.push({id:'test'+j,reagent:r.id,label:r.name,sub:q.series?'点瓶逐次加':s.t===j?'已选 · 可拖动':'点选或拖动',selected:s.t===j,tool:true,disabled:!rest})}
   if(s.i===0)for(const id of ABC)actions.push({id:'pick'+id,label:'选 '+id+' 号',sub:'提交答案',icon:'check',disabled:!s.n});
   else actions.push({id:'write',label:'贴瓶签',sub:'提交推理',icon:'check',primary:true,disabled:s.n<2});
 }
 return {goal,stats,actions,hints:q.hints,bonus:q.par+' 次检验内答对',progress:s.writing?s.labels.length/3:s.seen.filter(v=>v.length).length/3,counter:rest+' 次检验',bottle:true}
}
function solve(s,win){
 const q=puzzles[s.i],list=s.answer.map((id,i)=>ABC[i]+' 号是'+D.get(id).name).join('，');
 return {end:win?'win':'loss',stars:win?(s.n<=q.par?3:s.n<q.limit?2:1):0,msg:win?'瓶签复原，证据吻合！':'瓶签对不上，再试一次。',detail:list+'。'+q.why}
}
function examine(s,id){
 const q=puzzles[s.i];
 if(id==='write'){s.writing=true;s.d.cur='A';return {msg:'先选 A 号的标签，B 号选好后自动推断 C 号。'}}
 if(id==='back'){s.writing=false;s.labels=[];return {msg:'检验结果还在，随时可以重新贴签。'}}
 if(id.startsWith('lab-')){
   s.labels.push(id.slice(4));s.d.cur=ABC[s.labels.length];
   if(s.labels.length===2){s.labels.push(q.ids.find(x=>!s.labels.includes(x)));return solve(s,s.labels.every((x,j)=>s.answer[j]===x))}
   return {msg:'再给 B 号贴签，剩余那张会自动贴给 C 号。'}
 }
 if(id.startsWith('pick'))return solve(s,s.answer[ABC.indexOf(id.at(-1))]===q.ids[0]);
 if(id.startsWith('test')){s.t=+id.at(-1);return {msg:'已选'+D.get(q.tests[s.t][0]).name+'，点瓶或把试剂拖过去。',free:true}}
 const j=ABC.indexOf(id);if(j<0||s.writing)throw Error('请在下方选择瓶签。');
 const hist=s.seen[j],n=q.series?hist.length:s.t;
 if(n>=q.tests.length||hist.some(x=>x.n===n))throw Error('这项已检验，换另一瓶或换试剂。');
 if(s.n>=q.limit)throw Error('试剂已用完，试着用现有线索推理。');
 if(!q.series)s.d.parts[j]=fresh(s.answer[j],j);
 s.d.cur=id;const a=active(s.d),r=D.dose(a,...q.tests[n]),v=D.view(a);
 let text=v.precip?(v.precipColor==='#b3441e'?'红褐':s.i===0?'蓝絮':'白沉淀'):r.effect==='bubbles'?'冒泡':s.i===0?'清蓝':s.i===2?'溶解':s.i===3?'无泡':'不变';
 if(s.i===1)text=(n?'碳':'酸')+'·'+text;
 s.n++;hist.push({n,text});
 let obs=s.i===0?(v.precip?'出现蓝色絮状物，开始向杯底沉降。':'仍清澈，只有硫酸铜的蓝色。'):s.i===2&&!v.precip?'白色沉淀完全溶解了！':r.effect==='bubbles'?'一串气泡升到液面。':v.precip?(n&&s.i===2?'沉淀依旧存在。':'出现'+(text==='红褐'?'红褐色':'白色')+'沉淀。'):'没有明显变化。';
 return {...r,msg:id+' 号 · '+obs+(s.n===q.limit?' 检验用完了，交卷吧。':'')}
}
globalThis.Mystery={levels:puzzles,create:mystery,read:see,act:examine};

const drops=[
 {name:'最后一滴',desc:'透明到浅粉，只有一滴的距离。按住阀门加液，接近终点时单滴微调。',rank:1},
 {name:'翡翠色刻度',desc:'把蓝色变成绿色。指示剂只给你一个很窄的窗口。',rank:2},
 {name:'逆向校准',desc:'从黄色到橙色再到红色。你能在甲基橙的变色区停住吗？',rank:2},
 {name:'三色接力',desc:'同一杯样品连续穿过三个颜色站。顺序不能错，也别把量程用光。',rank:3}
];
function start(i,seed){
 const rand=random(seed),reverse=i===1||i===2;
 const x=+((i===0?10.5:6)+Math.floor(rand()*81)*.05).toFixed(2);
 const d=D.fresh(true),a=active(d);a.kind='flask';a.gear=['burette'];D.dose(a,reverse?'base':'acid',x);
 D.dose(a,['pp','btb','mo','btb'][i],2);
 const targets=[[[9,9.44,'浅粉']],[[6.8,7.2,'绿色']],[[3.5,3.8,'橙色']],[[6.8,7.2,'绿色'],[10,10.3,'蓝色'],[3.7,4,'黄色']]][i];
 return {i,d,x,targets,round:0,used:0,offset:0,repairs:0,miss:0,dir:reverse?-1:1}
}
function dropletRead(s){
 const v=D.view(active(s.d)),[lo,hi,color]=s.targets[s.round],ok=v.ph>=lo&&v.ph<=hi;
 const goal=(s.i===3?'第 '+(s.round+1)+' 棒 · ':'')+'调到'+color+'，pH '+lo+' – '+hi+' 后锁定。';
 const over=s.dir===1?v.ph>hi:v.ph<lo;
 const titrant=s.dir>0?'base':'acid';
 const target=+(s.x+(s.i===0?.05:s.i===2?.4:0)).toFixed(2);
 const dist=Math.abs(((s.i===1||s.i===2)?-s.x:s.x)-s.offset);
 return {goal,stats:[['当前 pH',v.ph.toFixed(2)],[v.label.replace('指示液','')+' · 已加',D.fmt(s.used)+' mL'],['余量',D.fmt(17-s.used)+' mL']],progress:ok?1:Math.min(.95,Math.max(0,1-dist/s.x)),
  gauge:{reading:v.ph,min:lo,max:hi,ok,over,near:dist<.8,estimate:s.round===0?'当量点约 '+D.fmt(s.x)+' mL':'本棒使用'+D.get(titrant).name},
  actions:[{id:'hold',label:'按住加液',sub:D.get(titrant).name,reagent:titrant,hold:true,primary:!ok&&!over},
   {id:'drop',label:'单滴',sub:'0.05 mL',icon:'drop'},{id:'fix',label:'反向微调',sub:'退一滴当量',icon:'swap'},{id:'lock',label:'锁定',sub:ok?'已进入目标':'检查颜色',icon:'check',primary:ok}],
  bonus:'反调不超过 2 滴，锁定零失误',
  hints:['按住连续加液，松开就停。最后用单滴，过头可反向补加等当量试液。','当量点附近 pH 会跃变。开始时两液浓度相同，初始样品为 '+s.x+' mL。',s.i===3?'第一棒精确中和，第二棒再加少量碱。最后换成加酸，越过中性到黄色。':'初次从 '+D.fmt(target)+' mL 附近试起，查看 pH 后逐滴修正。']}
}
function drip(s,id){
 const v=dropletRead(s).gauge;
 if(id==='lock'){
  if(!v.ok){s.miss++;return {msg:v.over?'越过目标了，反向微调一滴。':'还没进入目标区，试试单滴。',bad:true}}
  const ph=v.reading;
  if(s.round+1===s.targets.length)return {end:'win',stars:s.miss===0&&s.repairs<=2?3:s.repairs+s.miss<=7?2:1,msg:'已锁定 pH '+ph.toFixed(2)+'！',detail:'共加入 '+D.fmt(s.used)+' mL，反向微调 '+s.repairs+' 滴。强酸和强碱接近等当量时，少量过量的 H⁺ 或 OH⁻ 就能让 pH 跃变。颜色由指示剂变色区间决定。'};
  s.round++;s.dir=s.round===2?-1:1;
  return {msg:'校准成功！下一棒，'+(s.dir>0?'继续加碱。':'自动换酸，往反方向调。'),combo:s.round}
 }
 const dir=id==='fix'?-s.dir:s.dir;
 if(id==='fix')s.repairs++;
 const dist=Math.abs(((s.i===1||s.i===2)?-s.x:s.x)-s.offset);
 let amount=id==='hold'&&dist>.65&&dir*(((s.i===1||s.i===2)?-s.x:s.x)-s.offset)>0 ? .5 : .05;
 amount=Math.min(amount,+D.fmt(17-s.used));
 if(amount<=0)return {end:'loss',msg:'滴定管量程用尽',detail:'接近当量点时松开阀门，用单滴小步调整。'};
 const res=D.dose(active(s.d),dir>0?'base':'acid',amount);
 s.offset=+D.fmt(s.offset+amount*dir);s.used=+D.fmt(s.used+amount);
 const next=dropletRead(s).gauge;
 if(s.used>=17&&!next.ok)return {end:'loss',msg:'量程用尽',detail:'最后一毫升尽量少反向修正，留意 pH 跃变。'};
 return {...res,msg:next.ok?'快松手，进入目标区了！点「锁定」。':next.over?'越过目标了，可以用反向微调救回来。':next.near?'接近转折点，已经减速。用单滴对准目标。':'阀门开启，观察 pH 和颜色变化。',stop:next.over}
}
globalThis.Titration={levels:drops,create:start,read:dropletRead,act:drip};
globalThis.NightRandom={random,shuffled};
})();
