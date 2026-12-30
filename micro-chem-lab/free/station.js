(()=>{
'use strict';
const D=Desk,{view,fmt,active,clone}=D,{recipes,step}=Pathways,{assay}=Samples;
const key='micro.chem.samples.v3',tabs=[['route','路线'],['process','后处理'],['product','产物'],['spectrum','谱图']];
function create({state,open,btn,cell,html,icon,pair,formulas,commit,choose,stock,notify,fit}){
 let cases=[],sample=-1,selected='',before=false,feedback='';
 try{cases=JSON.parse(localStorage.getItem(key))||[]}catch{}
 const current=()=>active(state()),$=q=>document.querySelector(q),row=(...b)=>'<div class="row">'+b.join('')+'</div>';
 const stamp=(k,t,id,extra='')=>'<button data-do="'+k+'" data-id="'+html(id)+'" '+extra+'>'+t+'</button>';
 const note=t=>'<div class="note">'+t+'</div>',fine=t=>'<p class="fine">'+t+'</p>';
 const flow=(a)=>'<div class="route-line">'+html(a).split(' → ').map(q=>'<b>'+q+'</b>').join('<span>›</span>')+'</div>';
 const track=a=>a.trail?.length?'<details class="methods"><summary>实际操作 · 最近 '+a.trail.length+' 步</summary><ol>'+a.trail.map(t=>'<li>'+html(t)+'</li>').join('')+'</ol></details>':'';
 function browse(){
   const list=ids=>'<div class="grid">'+ids.map(i=>{const r=recipes[i];return cell('idea',i,r.name,r.desc,'',i===current().recipe)}).join('')+'</div>';
   open('ideas','实验路线 · '+recipes.length+' 组','bulb',
    (current().recipe!=null?btn('station','继续 · '+recipes[current().recipe].name,true,'route'):'')+
    '<p>从第一步开始，或直接模拟到反应结束，再自己分离、收样和鉴定。</p>'+
    '<h3>有机合成与分离</h3>'+list([11,12,16,17,18,19,13,14,15,24])+
    '<h3>固体的制备与洗涤</h3>'+list([20,21,22,23])+
    '<h3>无机与分析化学</h3>'+list([...Array(11).keys()])+btn('collection','我的样品 · '+cases.length),true)
 }
 const details=r=>'<div class="principle"><small>'+r.tag+'　·　路线原理</small>'+formulas(r.eq.split('\n'))+'<p>'+html(r.why)+'</p></div>';
 const path=r=>'<h3>建议后处理路径</h3>'+flow(r.path)+'<p>预期状态　'+html(r.end)+'</p>';
 const steps=(r,n)=>'<div class="recipe">'+r.steps.map((q,i)=>'<div class="'+(i<n?'done':i===n?'now':'')+'"><em>'+(i<n?'✓':i+1)+'</em><span>'+html(step(q))+'</span></div>').join('')+'</div>';
 function idea(i){
    const r=recipes[i];
    open('idea',r.name,'bulb','<p class="lead">'+r.desc+'</p>'+details(r)+
    '<h3>虚拟实验步骤</h3>'+steps(r,0)+path(r)+
    fine('任一开始方式都会重新布置台面，可撤销。仅用于游戏，装置、用量与操作不作为现实实验规程。')+
    row(btn('startIdea','从第一步开始',false,i),btn('batch','模拟反应全程',true,i))+btn('ideas','返回路线库'),true)
 }
 function begin(id,all){
    const r=recipes[id];
    commit(x=>({...Pathways.start(x,id,all),planned:true}),'reset');
    const list=r.steps.filter(q=>q.id).map(q=>q.id);stock(list,r.steps[1]?.amount);
    if(all){feedback='已模拟 '+r.steps.length+' 步。'+r.desc;show('process')}
 }
 function route(a){
   const r=recipes[a.recipe],c=a.cursor;
   if(!r){
     const rows=state().log.slice().reverse(),cut=rows.findIndex(t=>t.desc.startsWith('准备台面')||t.desc==='重新布置台面'||(t.id===a.id&&(t.desc.startsWith('新增')||t.desc==='清洗容器')));
     const recent=rows.slice(0,cut<0?rows.length:cut).find(t=>t.id===a.id&&t.equations?.length);
     return '<h3>自由实验 · '+html(view(a).label)+'</h3>'+track(a)+
     (recent&&a.sys&&a.trail?.length?formulas(recent.equations):'')+
     '<p>打开路线库查看反应原理、各步操作与建议后处理路径。也可以直接处理当前样品。</p>'+btn('ideas','选择实验路线',true)+btn('inspect','分析当前物料')
   }
   let next=c==null?'<p class="lead">已转入自由操作。下方步骤供对照。</p>':c<r.steps.length?'<p class="lead">下一步　'+html(step(r.steps[c]))+'</p>'+row(btn('advance','执行下一步',true),btn('finish','模拟余下步骤')):note('参考步骤已完成。可继续处理样品或直接查看结果。')+btn('jump','查看后处理',true,'process');
   return '<h3>'+r.name+'</h3>'+next+details(r)+steps(r,c??-1)+path(r)+track(a)+btn('ideas','更换路线')
 }
 function advance(all){
    const res=commit(x=>({...Pathways.advance(active(x),all),planned:true}));
    const a=current();feedback=res.message;show(a.cursor===recipes[a.recipe].steps.length?'process':'route')
 }
 function vial(a,m){
   const v=m.v,w=m.w,liquid=!!v.vol&&!(w.dry&&w.filtered);
   const color=liquid?v.color:'#00000000',solid=v.metal?'#c67643':v.precipColor;
   const y=liquid?Math.round(112-29-34*Math.sqrt(Math.min(1,v.vol/v.capacity))):112;
   const top=v.layer?Math.max(4,Math.round((112-y)*v.layer)):0;
   let dots='';
   if(v.precip&&w.filtered)dots='<path d="M13 110V98Q21 95 29 97T45 94T63 98V110Q38 114 13 110" fill="'+solid+'" opacity=".84"/>';
   if(v.precip||v.metal)for(let j=0;j<105;j++){
     const x=14+((j*31+j*j*13)%193)/4,b=((j*873+j*j*71)%499)/499;
     const py=v.float&&liquid&&!w.filtered?y+3+b*12:109-b*(w.filtered||!liquid?20:Math.max(8,(112-y)*(1-v.settle*.72)));
     dots+='<circle cx="'+x+'" cy="'+py+'" r="'+(1.1+j%3*.51)+'" fill="'+solid+'" opacity=".84"/>'
   }
   return '<svg class="sample-vial" viewBox="0 0 76 132" aria-label="样品外观示意"><defs><linearGradient id="gv"><stop stop-color="#91ddec" stop-opacity=".42"/><stop offset=".12" stop-color="#e1ffff" stop-opacity=".12"/><stop offset=".38" stop-color="#bcfaff" stop-opacity=".025"/><stop offset=".84" stop-color="#7fdbff" stop-opacity=".2"/><stop offset="1" stop-color="#bdedff" stop-opacity=".45"/></linearGradient><linearGradient id="cap"><stop stop-color="#12545a"/><stop offset=".31" stop-color="#58dfc4"/><stop offset=".8" stop-color="#209f94"/><stop offset="1" stop-color="#165961"/></linearGradient></defs><ellipse cx="38" cy="118" rx="34" ry="5" fill="#01121e" opacity=".7"/><path d="M21 20v11Q9 37 9 43v65Q9 116 17 116h42Q67 116 67 108V43Q67 37 55 31V20Z" fill="url(#gv)" stroke="#b3dbe7" stroke-opacity=".85"/>'+
    (liquid?'<rect x="12" y="'+y+'" width="52" height="'+(112-y)+'" rx="3" fill="'+color+'" opacity="'+Math.max(.3,v.opacity)+'"/><rect x="12" y="'+y+'" width="52" height="'+top+'" fill="'+v.layerColor+'" opacity=".68"/><ellipse cx="38" cy="'+y+'" rx="26" ry="3" fill="'+(top?v.layerColor:color)+'" opacity=".77"/>':'')+dots+
    '<rect x="16" y="39" width="3" height="68" rx="1.5" fill="#e7fcff" opacity=".6"/><path d="M60 41v68M14 111q24 6 48 0" stroke="#c6ffff" fill="none" opacity=".59"/><rect x="17" y="6" width="42" height="18" rx="4" fill="url(#cap)"/><path d="M19 10h38M19 20h38" stroke="#e1fffa" opacity=".4"/></svg>'
 }
 function hero(a,m){
    const v=m.v;
    return '<div class="specimen">'+vial(a,m)+'<div><small>'+html(a.id)+' 号　/　'+html(m.state)+'</small><strong>'+html(m.phase)+'</strong>'+
    (m.phase!==m.appearance?'<span>'+html(m.appearance)+'</span>':'')+
    '<small>'+(m.w.filtered&&m.w.dry?'已除去表面水分':fmt(v.vol)+' mL')+'　·　'+v.temp+' °C'+(v.ph!=null?'　·　pH '+v.ph:'')+'</small></div></div>'
 }
 function process(a,m){
   const w=m.w,ops=Workup.list(a),id=Samples.next(a),r=recipes[a.recipe];
   const title=id?'下一步建议':w.distilled||w.dry?'已取得样品':'样品判断';
   const pending=r&&a.cursor!=null&&a.cursor<r.steps.length;
   const action=q=>stamp('perform','<b>'+icon(q.id==='filter'?'gear':q.id==='settle'?'clock':q.id==='distill'?'heat':q.id==='separate'?'move':'drop')+q.name+'</b><small>'+html(q.desc)+'</small>'+(q.reason?'<span>'+html(q.reason)+'</span>':''),q.id,'class="cell operation '+(q.id===id?'on':'')+'" '+(q.reason?'disabled':''));
   const other=ops.filter(q=>q.id!==id).sort((a,b)=>!!a.reason-!!b.reason);
   const ready=id?'<div class="opnext">'+action(ops.find(q=>q.id===id))+'</div>':note(w.dry||w.distilled?'可查看产物组成，或切换至其他容器比较分出的物料。':'没有推荐的分离步骤。可直接留样、检查组成，或回台面继续反应。');
   return hero(a,m)+(pending?note('参考反应还未完成，可先执行余下步骤。')+row(btn('jump','返回路线',false,'route'),btn('finish','完成反应',true)):'')+
    (r?flow(r.path):'')+'<h3>'+title+'</h3>'+ready+
    row(btn('jump','产物报告',!id,'product'),btn('jump','查看谱图',false,'spectrum'))+
    (other.length?'<h3>其他操作</h3><div class="grid">'+other.map(action).join('')+'</div>':'')+
    fine('后处理自动配套分离器具。点击操作立即执行，可撤销。副份保存在台面其他容器里。')+track(a)+btn('limits','查看模型与资料')
 }
 const pct=x=>x<.01?'＜0.01%':x>99.99&&x<99.999999?'＞99.99%':(+x.toFixed(2))+'%';
 const val=n=>n>0&&n<.001?'＜0.001':fmt(n);
 const mass=mg=>mg>=1000?val(mg/1000)+' g':val(mg)+' mg';
 function product(a,m){
   const {items,target:t,v,w}=m;
   const list=v.contents.map(q=>pair(q.name,q.value)).join('');
   const metrics=(k,x)=>'<div><small>'+k+'</small><b>'+html(x)+'</b></div>';
   let block='';
   if(t){
     block='<h3>跟踪组分</h3><select id="substance" aria-label="跟踪组分">'+items.map(x=>'<option value="'+x.key+'" '+(x===t?'selected':'')+'>'+x.name+'　·　'+x.formula+'</option>').join('')+'</select>'+
     '<div class="metrics">'+metrics('物质的量',val(t.n)+' mmol')+metrics('组分质量',mass(t.mg))+
      (m.fraction!=null?metrics('模型质量分数',pct(m.fraction)):'')+(m.ratio!=null?metrics('处理前后量比（后 / 前）',pct(m.ratio)):'')+
      (m.theoretical?metrics('理论质量上限',mass(m.theoretical.mmol*t.m))+metrics('本份模拟收率',pct(m.reactionYield)):'')+'</div>'+
      (m.theoretical?'<details class="math"><summary>如何计算模拟收率</summary>'+html(m.theoretical.rule)+' 原始投料最多生成 '+val(m.theoretical.mmol)+' mmol。本份目标物的量除以这个上限得到模拟收率，其他瓶中的份额另计。</details>':'')+
      fine((m.fraction!=null?'质量分数按全部已跟踪成分计算，包括水。':'质量按所选固体的化学式折算，不含附着液和其他固体。')+(m.before?'处理前有 '+val(m.before)+' mmol，比例仅比较这两份样品，反应仍可能继续。':'')+'仅为模型估算，不代表实测纯度或实际收率。');
   }
   return hero(a,m)+block+
    (w.removedWaterMl?fine('累计移去约 '+val(w.removedWaterMl)+' mL 水。'):'')+
    (w.filtered&&!w.washed?note('尚未洗涤，样品可能夹带母液中的可溶物。'):'')+
    row(btn('jump','查看谱图',false,'spectrum'),sample<0?btn('keep','保存样品',true):btn('collection','返回样品柜',true))+
    '<h3>当前组成</h3>'+(list||'<p>暂无物料。</p>')+track(a)+btn('collection','样品柜 · '+cases.length)
 }
 function show(page){
   const frozen=sample!==-1,a=frozen?cases[sample]?.a:current();
   if(!a)return collection();
   const m=assay(a,selected),opts=frozen?tabs.slice(2):tabs;
   const menu='<div class="station-tabs">'+opts.map(([id,label])=>stamp('jump',label,id,'class="'+(id===page?'on':'')+'"')).join('')+'</div>';
   let nav=frozen?row(btn('collection','样品柜'),btn('station','返回实验台样品',false,'product')):state().parts.length>1?'<div class="samples-nav">'+state().parts.map(x=>stamp('container',html(x.id+' · '+(Workup.state(x).role||view(x).label)),x.id,'class="'+(x.id===a.id?'on':'')+'"')).join('')+'</div>':'';
   const notice=feedback?'<div class="station-alert" role="status">'+html(feedback)+'</div>':'';
   feedback='';
   const body=!a.sys&&page!=='route'?note('这件仪器是空的。请选择有样品的容器，或先完成一条反应路线。')+btn('ideas','打开路线库',true):
    page==='route'?route(a):page==='process'?process(a,m):page==='product'?product(a,m):
    (a.before?'<div class="before">'+stamp('compare','处理前','old',before?'class="on"':'')+stamp('compare','当前样品','now',before?'':'class="on"')+'</div>':'')+
    '<div id="pattern"></div>'+btn('ideas','浏览实验路线');
   open('station',frozen?'留样 · '+cases[sample].label:'实验分析 · '+a.id+' 号','scope',menu+nav+notice+body,true);
   $('#inside').dataset.tab=page;
   $('.samples-nav .on')?.scrollIntoView({block:'nearest',inline:'nearest'});
   if($('#pattern'))Spectra.render($('#pattern'),before&&a.before?a.before:a);
   if($('#substance'))$('#substance').onchange=e=>{selected=e.target.value;show('product')}
 }
 function collection(){
   open('collection','样品柜 · '+cases.length+' / 18','shelf',fine('本机留样保存当时的物质组成与操作轨迹，后续改变实验台不会影响留样。')+
   (cases.map((x,i)=>'<div class="note"><b>'+html(x.label)+'</b><small>'+html(x.time)+' · '+html(assay(x.a).phase)+'</small>'+row(btn('recall','查看报告',true,i),btn('recallSpec','谱图',false,i),btn('removeCase','删除',false,i))+'</div>').join('')||note('还没有留样。在「产物」里保存一份样品，之后可以返回查看报告和谱图。'))+
    btn('station','查看台面样品',true,'product'))
 }
 function persist(next){try{localStorage.setItem(key,JSON.stringify(next));cases=next}catch{throw Error('浏览器存储空间不足，未能更新样品柜。')}}
 function run(k,id){
   switch(k){
    case 'ideas':browse();break;
    case 'idea':idea(+id);break;
    case 'startIdea':case 'batch':sample=-1;selected='';before=false;begin(+id,k==='batch');break;
    case 'advance':case 'finish':advance(k==='finish');break;
    case 'station':selected='';before=false;sample=-1;show(id);break;
    case 'jump':before=false;show(id);break;
    case 'container':{const page=$('#inside').dataset.tab;choose(id);selected='';before=false;show(page);break}
    case 'perform':{
      const r=commit(x=>Samples.process(x,id));
      fit();feedback=r.message;selected='';show('process');break}
    case 'compare':before=id==='old';show('spectrum');break;
    case 'keep':{
      if(cases.length>=18)throw Error('样品柜已满，请先移除旧样品。');
      const a=clone(current());if(!a.sys)throw Error('请先选择有物料的样品。');
      const m=assay(a,selected);
      const label=m.target?.name||m.phase;
      persist([{a,label,selected,time:new Date().toLocaleString('zh-CN')},...cases]);sample=0;
      feedback='已保存到本机样品柜。';show('product');break}
    case 'collection':collection();break;
    case 'recall':case 'recallSpec':sample=+id;selected=cases[sample].selected;before=false;show(k==='recallSpec'?'spectrum':'product');break;
    case 'removeCase':open('confirm','删除这份样品？','clean',note(html(cases[id].label)+' · '+html(cases[id].time))+row(btn('collection','取消'),btn('forgetCase','确认删除',false,id)));break;
    case 'forgetCase':persist(cases.filter((_,i)=>i!==+id));sample=-1;collection();break;
    default:return false
   }
   return true
 }
 return {run}
}
globalThis.Station={create};
})();
