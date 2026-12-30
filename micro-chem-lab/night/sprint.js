(()=>{
'use strict';
const D=Desk,{random,shuffled}=NightRandom;
const deck=[
 ['cuso4',20,'让蓝色溶液出现浅蓝沉淀','naoh',10,['nacl','water'],'Cu²⁺ 与 OH⁻ 形成氢氧化铜。'],
 ['fecl3',15,'让黄棕色溶液生成红褐色沉淀','naoh',10,['nacl','water'],'Fe³⁺ 遇足量 OH⁻ 生成 Fe(OH)₃。'],
 ['cacl2',10,'生成白色碳酸钙沉淀','na2co3',10,['water','nacl'],'Ca²⁺ 与 CO₃²⁻ 共同形成碳酸钙。'],
 ['na2co3',10,'让杯中快速冒出二氧化碳','hcl',10,['nacl','cacl2'],'足量酸使碳酸根转化为二氧化碳。'],
 ['nahco3',10,'让液体冒出气泡','hcl',10,['naoh','nacl'],'HCO₃⁻ 遇酸释放 CO₂。'],
 ['naoh',10,'加入指示剂，让液体变粉红','pp',2,['btb','mo'],'酚酞在碱性条件下变红。'],
 ['hcl',10,'用指示剂把样品染红','mo',2,['btb','pp'],'甲基橙在酸性较强时呈红色。'],
 ['acid',10,'用指示剂使液体变黄','btb',2,['pp','mo'],'溴麝香草酚蓝在酸性下呈黄色。'],
 ['iodine',10,'让碘液变成蓝黑色','starch',2,['vitc','water'],'淀粉与多碘离子显蓝黑色。'],
 ['iodine',10,'让碘液彻底褪色','vitc',5,['starch','nacl'],'抗坏血酸还原碘。'],
 ['cuso4',12,'让红棕色的铜附着在金属表面','fe',1,['water','naoh'],'铁置换出红棕色铜。'],
 ['na2co3',10,'析出白色碳酸盐','cacl2',10,['nacl','hcl'],'碳酸根与钙离子生成难溶物。'],
 ['nacl',10,'使中性溶液呈绿色','btb',2,['pp','mo'],'溴麝香草酚蓝在中性附近呈绿色。'],
 ['base',10,'用等体积试剂中和滴定碱液','acid',10,['nacl','water'],'等量氢离子与氢氧根生成水。'],
 ['o_triolein',6,'不加热，加一种液体形成明显的油水两层','o_water',12,['o_trilinolein','o_trilinolenin'],'油脂在水中溶解度很小。']
];
function next(s){
 const r=random((s.seed+Math.imul(s.index+1,1597334677))>>>0);r();r();
 if(!s.todo.length){s.todo=shuffled(deck.map((q,i)=>i),r);if(s.todo[0]===s.card)s.todo.reverse()}
 s.card=s.todo.shift();s.d=D.fresh(true);
 const [id,n,,answer,,others]=deck[s.card];D.dose(D.active(s.d),id,n);
 s.choices=shuffled([answer,...others],r);s.index++;
}
function create(i,seed){const s={seed,d:null,index:0,todo:[],points:0,chain:0,best:0,correct:0,miss:0};next(s);return s}
function read(s){
 const [id,n,q]=deck[s.card];
 return {goal:D.get(id).name+' '+n+' mL · '+q,stats:[['得分',s.points],['连击','×'+s.chain],['答对',s.correct]],
 actions:s.choices.map(k=>({id:k,label:D.get(k).name,sub:D.get(k).formula,reagent:k})),hints:[],bonus:'答得越准，连击分越高。',progress:0}
}
function act(s,id){
 const [,,q,key,n,,why]=deck[s.card],ok=id===key;
 const r=ok?D.dose(D.active(s.d),key,n):null;
 if(ok){s.correct++;s.chain++;s.best=Math.max(s.best,s.chain)}else{s.chain=0;s.miss++}
 const delta=ok?100+Math.min(10,s.chain-1)*20:0;s.points+=delta;
 return {bad:!ok,combo:s.chain,delta,fx:r?.fx,effect:r?.effect,msg:(ok?'+'+delta+'　':'应该选'+D.get(key).name+'。')+why}
}
globalThis.Sprint={create,read,act,next,deck,levels:[{name:'反应闪击',desc:'45 秒内选出正确试剂。每次连击多得 20 分，选错会中断连击。',rank:3}]};
})();
