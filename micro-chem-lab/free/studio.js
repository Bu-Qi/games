(() => {
'use strict';
const $=s=>document.querySelector(s),go=name=>$('[data-go="'+name+'"]');
const shapes={
 path:'M7 5h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10M14 16l3 3-3 3M7 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 funnel:'M3 4h18l-7 9v6l-4 2v-8zM7 9h10',
 vial:'M7 3h10v4H7zM8 7v3l-2 2v7q0 2 2 2h8q2 0 2-2v-7l-2-2V7M6 14h12',
 trace:'M2 18h3l1-6 1 6h3l1-14 1 14h3l1-8 1 8h5',
 flask:'M8 3h8M9 3v7L3 20q-.5 1 1 1h16q1.5 0 1-1l-6-10V3M6.5 15q3-2 5.5 0t5.5 0M12 8h2',
 grid:'M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z',
 book:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15M5 9h3.5M15.5 9H19',
 star:'M12 2.5l3.2 6.3 6.9 1-5 4.9 1.2 7L12 18.3l-6.3 3.4 1.2-7-5-4.9 6.9-1z',
 full:'M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5m0 6v5q0 1-1 1h-5m-6 0H4q-1 0-1-1v-5',
 shrink:'M9 3v6H3m12-6v6h6M3 15h6v6m12-6h-6v6',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6',
 chev:'m7 10 5 5 5-5',right:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',
 stir:'m8 15 9.5-12q1.2-1.4 2.7-.3t.2 2.7L10 16M7 12C0 13 0 19 10 20c12 1.4 15-7 5-8M15 16q3-1 4 0l.8 3',
 clock:'M21.5 12A9.5 9.5 0 1 1 12 2.5 9.5 9.5 0 0 1 21.5 12M12 6.5V12l4 2.5',
 heat:'M3 19h18M5 22h14M6 15c5-5-5-5 0-11m6 11c5-6-5-6 0-13m6 13c5-5-5-5 0-11',
 scope:'M6 3l3-1 4 8-4 2zM9 4l2.5-1M12.5 6C21 4 23 19 13 19M4 15h9M2 21h20M10 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
 reset:'M3 10A9 9 0 1 1 5 18M3 4v6h6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14m0-14L5 19',
 add:'M14 6l4-4q2-1 4 1t-1 4l-4 3M12 5l7 7m-3-2L7 19l-5 2 1-5 10-10M6.5 12h6M17 17q-4 5 0 5t0-5Z',
 drop:'M12 2c-2 4-7.5 9-7.5 13a7.5 7.5 0 1 0 15 0C19.5 11 14 6 12 2ZM8 15q0 3 3 3',
 temp:'M9 14V5a3 3 0 1 1 6 0v9a5 5 0 1 1-6 0ZM12 17V9m0 7a1 1 0 1 0 .01 0M18 5h2m-2 4h1',
 check:'m4 12 5 5L20 6',
 bulb:'M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7M12 15v-4m-2-2 2 2 2-2',
 atom:'M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M20 4C15-1-1 15 4 20S25 9 20 4M20 20C25 15 9-1 4 4s11 21 16 16',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v5M12 7v.1',
 next:'M3 12h17m-7-7 7 7-7 7',
 journal:'M5 4h13q2 0 2 2v14H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m7-4v4M8 11h7m-7 4h5'
 ,beaker:'M5 3h14l-2 3v14q0 1-1 1H6q-1 0-1-1zM5 13q3-2 6 0t6 0M5 7h4M5 10h3',
 gear:'m4 4 5-1 1 4-4 1ZM6 9v11M3 21h18M9 12h12m-5-9h4m-3 0v11l-4 4h9l-4-4V4',
 move:'M3 7h17l-4-4m4 4-4 4M21 17H4l4-4m-4 4 4 4',
 clean:'M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15M10 10v7m4-7v7',
 fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M7 12h10m-5-5v10',
 focus:'M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0m-2 6.5 5 5M6.5 10.5h8m-4-4v8',
 more:'M4 11a1 1 0 1 1 0 2 1 1 0 1 1 0-2m8 0a1 1 0 1 1 0 2 1 1 0 1 1 0-2m8 0a1 1 0 1 1 0 2 1 1 0 1 1 0-2',
 shelf:'M3 20h18M4 20v-9l2-2V5h4v4l2 2v9M5 5h6m-7 9h8m2 6V9l1-2V4h4v3l1 2v11m-6-8h6'
};
const icon=k=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>';
const find=k=>$('[data-do="'+k+'"]');
const html=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(k,t,p=false,id='')=>'<button class="'+(p?'primary':'btn')+'" data-do="'+k+'" data-id="'+html(id)+'">'+t+'</button>';
const cell=(k,id,name,desc='',i='',on=false)=>'<button class="cell '+(on?'on':'')+'" data-do="'+k+'" data-id="'+html(id)+'"><b>'+(i?icon(i):'')+html(name)+'</b><small>'+html(desc)+'</small></button>';
const pair=(k,v)=>'<div class="pair"><span>'+html(k)+'</span><b>'+html(v)+'</b></div>';
const formulas=eqs=>eqs?.length?'<div class="formula">'+eqs.map(html).join('<br>')+'</div>':'';
const {catalog,kinds,gear,top,active,get,getSys,view,description,ideas,fmt}=Desk;
const current=()=>active(d);
const dose=$('#dose'),modal=$('#sheet'),panel=$('#inside');
let toast,lastNote='',chosen='naoh',group='',system='all',scene,persistent=true,muted=false,background=.55,foleyOn=true;
const KEY='micro.chem.free3d.1',savedkey=KEY+'.boxes';
let d,boxes=[],quick=['naoh','hcl','cuso4','water','fe','na2co3','o_acetic','o_ethanol','o_cat','o_brine'];
try{
 const backup=JSON.parse(localStorage.getItem(KEY));if(backup?.d&&active(backup.d)){d=backup.d;muted=backup.muted;background=backup.background??.55;foleyOn=backup.foleyOn??true;quick=backup.quick.filter(get);chosen=quick.includes(backup.chosen)?backup.chosen:quick[0]}
 boxes=JSON.parse(localStorage.getItem(savedkey))||[]
}catch(e){persistent=false}
d=d||Desk.fresh();
function save(){
 try{localStorage.setItem(KEY,JSON.stringify({d,muted,quick,chosen,background,foleyOn}))}catch(e){persistent=false}
}
function notify(t){
 if(modal.open){const n=$('#warn');n.textContent=t;n.scrollIntoView({block:'nearest'});return}
 clearTimeout(toast);$('#alert').textContent=t;$('#alert').classList.add('show');toast=setTimeout(()=>$('#alert').classList.remove('show'),3300)
}
function open(k,title,i,body,wide=false){
 modal.classList.toggle('wide',wide);
 panel.dataset.page=k;panel.innerHTML='<div class="head"><h2>'+icon(i)+html(title)+'</h2><button aria-label="关闭" data-do="close">'+icon('close')+'</button></div>'+body+'<div class="warn" id="warn"></div>';
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function vcard(r,all=false){
 const label=all?r.detail:r.formula;
 return '<button class="bottle '+(r.id===chosen?'on':'')+'" data-do="pick" data-id="'+r.id+'" title="'+html(r.name+' · '+r.detail)+'">'+bottle(r)+'<span><b>'+html(r.name)+'</b><small>'+html(label)+'</small>'+(all?'<small>'+html(r.formula)+'</small>':'')+'</span></button>'
}
function shelf(id,quantity){
 chosen=id;const r=get(id);if(!r)return;
 if(!quick.includes(id))quick=[id,...quick.slice(0,11)];
 $('#quick').innerHTML=quick.map(k=>vcard(get(k))).join('');
 const node=$('#quick .on'),rack=$('#quick');
 if(node&&(node.offsetLeft+node.offsetWidth>rack.clientWidth+rack.scrollLeft||node.offsetLeft<rack.scrollLeft))rack.scrollLeft=node.offsetLeft;
 dose.min=r.min;dose.max=r.max;dose.step=r.step;dose.value=quantity||r.dose;measure();save()
}
function measure(){
 const r=get(chosen),n=+dose.value;
 $('#unit').innerHTML=fmt(n)+' <small>'+r.unit+'</small>';
 $('#measure').textContent=r.detail;
 dose.style.setProperty('--pct',100*(n-r.min)/(r.max-r.min)+'%');
 find('less').disabled=n<=r.min;find('more').disabled=n>=r.max;
 $('#add').innerHTML=icon('add')+'加入 '+d.cur+' 号'
}
function nameCard(){
 const a=current(),v=view(a);
 $('#name').innerHTML='<button data-do="switch"><b>'+d.cur+'</b>'+kinds[a.kind][0]+icon('chev')+'</button><p><i class="swatch" style="background:'+(v.precip?v.precipColor:v.color)+'"></i>'+html(Workup.state(a).role||v.label)+(Workup.state(a).dry&&Workup.state(a).filtered?'':' · '+fmt(v.vol)+' mL')+'</p><div class="aux">'+(a.gear.map(id=>gear[id][0]).join(' / ')||'未安装附件')+'</div>';
 const value=(k,val,i)=>'<div class="'+(i?'':'ph')+'">'+(i?icon(i):'')+'<small>'+k+'</small><b>'+val+'</b></div>';
 $('#readings').innerHTML=value('温度',v.temp+' °C','temp')+value('容量',v.capacity+' mL','drop')+(v.ph!=null?value('pH',(+v.ph).toFixed(2)):'');
 find('undo').disabled=!d.history.length;find('sound').innerHTML=icon(muted?'mute':'sound');
 find('sound').title=muted?'打开音效':'关闭音效';
 $('#readout').innerHTML=icon(lastNote?'journal':'info')+'<span>'+html(lastNote||(scene.is3D?'拖动仪器摆放，滑动空白处旋转，双击仪器放大':'当前浏览器未开启 WebGL，使用平面示意模式'))+'</span>';
 measure()
}
function render(mode){
 scene.update(d.parts.map(a=>({...a,title:kinds[a.kind][0],v:view(a)})),d.cur,mode);Ambient.update(current());nameCard();save()
}
function choose(id){
 if(!d.parts.some(a=>a.id===id))return;
 d.cur=id;modal.close();
 const v=view(current());lastNote=description(current())+' · '+v.label+(v.stats.length?'　'+v.stats[0].label+' '+v.stats[0].value:'');
 render()
}
function commit(fn,mode){
 const {d:next,res}=Desk.transaction(d,x=>{const result=fn(x);Samples.record(d,x,result);return result});
 d=next;if(modal.open)modal.close();
 lastNote=res.message||res.desc;
 $('#alert').classList.remove('show');render(mode);
 Ambient.update(current(),['dry','distill'].includes(res.process)?res.process:res.effect);
 if(res.effect){scene.fx(res.effect,res.fx);let name=res.effect;
 if(name==='bubbles')Foley.play(name);
 else if(res.fx){const r=res.fx;Foley.play(r.kind==='metal'?'metal':r.unit==='滴'||(+dose.value<1)?'drop':'pour')}
 else Foley.play(['stir','wait','heat','metal'].includes(name)?name:'click')}
 return res
}
function cabin(){
 system='all';group='';
 open('cabinet','试剂柜 · '+catalog.length+' 种','shelf','<input type="search" id="search" placeholder="搜索试剂或化学式，如 NaOH、乙醇" aria-label="搜索试剂"><div id="systems" class="tabs"></div><div class="chips" id="filters"></div><div class="grid" id="items"></div><p class="fine">选择试剂后可在台面调整用量。水、盐酸、氢氧化钠和氯化钠溶液可在两个体系之间换算。超出范围的组合会提示。</p>',true);
 $('#search').oninput=()=>{group='';system='all';listReagents()};listReagents()
}
function listReagents(){
 const q=$('#search').value.trim(),normalize=s=>s.toLowerCase().replace(/[₀-₉]/g,ch=>String(ch.charCodeAt(0)-8320)).replace(/\s/g,'');
 $('#systems').innerHTML=[['all','全部'],['i','无机与分析'],['o','有机合成']].map(([id,label])=>'<button data-do="system" data-id="'+id+'" class="'+(system===id?'on':'')+'">'+label+'</button>').join('');
 const all=catalog.filter(r=>(system==='all'||system===getSys(r.id))&&normalize(r.name+r.formula+r.group+r.detail).includes(normalize(q)));
 $('#filters').innerHTML=['',...new Set(all.map(r=>r.group))].map(k=>'<button class="'+(k===group?'on':'')+'" data-do="group" data-id="'+k+'">'+(k||'全部分类')+'</button>').join('');
 $('#items').innerHTML=all.filter(r=>!group||r.group===group).map(r=>vcard(r,true)).join('')||'<p>未找到对应试剂。</p>';$('#items').scrollTop=0;
 $('#filters .on')?.scrollIntoView({inline:'nearest',block:'nearest'})
}
function vessels(k='select',exclude=false){
 return d.parts.filter(a=>!exclude||a.id!==d.cur).map(a=>{
  const v=view(a);
  return cell(k,a.id,description(a),v.label+' · '+fmt(v.vol)+' / '+v.capacity+' mL','',a.id===d.cur)
 }).join('')
}
function newMenu(){
 open('new','选择玻璃仪器','beaker','<p>轻点放到台上，再拖动调整位置。当前 '+d.parts.length+' / 8 件。</p><div class="grid">'+Object.entries(kinds).map(([k,[name,cap,desc]])=>cell('create',k,name,cap+' mL · '+desc,k==='beaker'?'beaker':'flask')).join('')+'</div>'+btn('gear','为 '+d.cur+' 号安装附件'))
}
function gearMenu(){
 const a=current();
 open('gear','组装 · '+description(a),'gear','<p>点击附件安装或拆卸。更换瓶口附件会自动卸下原件。</p><div class="grid">'+Object.entries(gear).map(([id,[name,use,ks]])=>{
  const yes=a.gear.includes(id);
  return cell('attach',id,(yes?'✓ ':'')+name,ks.includes(a.kind)?use:'适用 '+ks.map(k=>kinds[k][0]).join('、'),'',yes)
 }).join('')+'</div><p class="fine">已装配　'+(a.gear.map(k=>gear[k][0]).join('、')||'无')+'</p>'+btn('close','返回台面',true))
}
function transfer(){
 const a=current(),v=view(a);
 const opts=d.parts.filter(k=>k.id!==d.cur);
 if(!v.vol){open('move','转移样品','move','<p>'+d.cur+' 号没有可移取的液体。请先选择有液体的供样容器。</p><div class="grid">'+vessels('supply',true)+'</div>');return}
 if(!opts.length){open('move','转移样品','move','<p>只有一件容器，请先添加接收容器。</p>'+btn('new','添加仪器',true));return}
 opts.sort((x,y)=>Number(!!x.sys)-Number(!!y.sys));
 open('move','转移 · '+description(a),'move','<p class="lead">'+v.label+' · '+fmt(v.vol)+' mL</p><h3>接收容器</h3><select id="dest" aria-label="接收容器">'+opts.map(b=>'<option value="'+b.id+'">'+description(b)+' · '+view(b).label+' · 余量 '+fmt(view(b).capacity-view(b).vol)+' mL'+(b.gear.includes('filter')?' · 带过滤漏斗':'')+'</option>').join('')+'</select><h3>操作方式</h3><select id="method" aria-label="操作方式"><option value="pour">按比例移取</option><option value="filter">过滤，收集滤液</option><option value="lower">分液，取下层</option><option value="upper">分液，取上层</option></select><p class="fine" id="how"></p><div class="split"><h3>移取比例</h3><b id="out"></b></div><input type="range" id="percent" min="1" max="100" value="50" aria-label="移取百分比"><div class="row">'+btn('new','再添仪器')+btn('doMove','确认转移',true)+'</div>');
 function preview(){
   const mode=$('#method').value,portion=+$('#percent').value/100,b=d.parts.find(p=>p.id===$('#dest').value);
   const sample=Desk.clone(a.s),r=Desk.C[a.sys].split(sample,portion,mode);
   $('#percent').style.setProperty('--pct',portion*100+'%');
   $('#out').textContent=Math.round(portion*100)+'%'+(r.error?'':' · '+fmt(Desk.C[a.sys].view(r.sample).vol)+' mL');
   $('#how').textContent=mode==='filter'?(b.gear.includes('filter')?'滤液进入接收瓶，滤渣返回供样器。':'确认后为接收瓶安装过滤漏斗，滤渣返回供样器。'):mode==='pour'?'按比例移取混合样品，包括悬浮的固体。':'先在分液漏斗内静置分层。百分比针对所选液层。'
 }
 $('#dest').onchange=()=>{$('#method').value=d.parts.find(p=>p.id===$('#dest').value).gear.includes('filter')?'filter':'pour';preview()};
 $('#method').onchange=preview;$('#percent').oninput=preview;$('#dest').onchange()
}
function temperature(){
 const a=current(),can=gear.heater[2].includes(a.kind);
 open('heat','控温 · '+description(a),'heat','<p class="lead">当前 '+view(a).temp+' °C　·　'+(a.gear.includes('condenser')?'已连接回流冷凝器':'无回流冷凝器')+'</p><p>'+(can?'选择温度，推进一个模拟时段。可重复控温，比较不同温度下的变化。':'这件仪器不支持加热，可将样品转入烧杯或烧瓶。')+'</p><div class="grid">'+[25,...(can?[40,50,60,70,80]:[])].map(t=>cell('temp',t,t+' °C',t===25?'冷却至室温':a.gear.includes('heater')?'恒温一个时段':'安装加热台并控温')).join('')+'</div>'+btn('gear','调整装置'))
}
function inspect(){
 const a=current(),v=view(a);
 const rows=d.log.slice().reverse(),cut=rows.findIndex(t=>t.desc.startsWith('准备台面')||t.desc==='重新布置台面'||(t.id===a.id&&(t.desc.startsWith('新增')||t.desc==='清洗容器')));
 const last=rows.slice(0,cut<0?rows.length:cut).find(t=>t.id===a.id&&t.equations?.length);
 open('inspect','分析 · '+description(a),'scope','<div class="row">'+btn('station','后处理',false,'process')+btn('station','产物',false,'product')+btn('station','核磁与红外',true,'spectrum')+'</div><p class="lead">'+v.label+' · '+fmt(v.vol)+' mL · '+v.temp+' °C</p>'+
 (v.ph!=null?pair('pH（25 °C 近似）',v.ph):'')+v.stats.map(q=>pair(q.label,q.value)).join('')+
 (last?'<h3>本容器最近的反应</h3>'+formulas(last.equations):'')+
 '<h3>模拟组成</h3>'+(v.contents.length?v.contents.map(q=>pair(q.name,q.value)).join(''):'<p>当前容器为空。</p>')+
 '<p class="fine">仅列模型跟踪的物种。不同离子、非水或多相体系不一定有可靠的 pH 估计。</p><div class="row">'+btn('limits','计算范围')+btn('log','实验记录',true)+'</div>')
}
function menu(){
 open('menu','实验室菜单','more','<div class="grid">'+cell('manage','','管理台面','清洗、收起或重置','clean')+cell('storage','','实验存档','保存和恢复整张台面','journal')+cell('help','','操作说明','镜头和实验技巧','info')+cell('limits','','模拟范围','模型说明与参考资料','book')+cell('audio','','声音设置','环境声、设备与操作音效','sound')+cell('collection','','样品柜','留样与谱图','vial')+cell('ideas','','实验路线库','原理、操作与预期状态','path')+(document.fullscreenEnabled?cell('full','',document.fullscreenElement?'退出全屏':'进入全屏','全屏显示','full'):'')+'</div><a class="btn" href="classic.html">返回经典七关</a>')
}
function manage(){
 const a=current();
 open('manage','管理 · '+description(a),'clean','<p class="lead">'+view(a).label+' · '+fmt(view(a).vol)+' mL</p><div class="grid">'+cell('wash','','清洗容器','清空所选容器，保留附件','drop')+cell('remove','','收起仪器','从台面移除所选容器','clean')+cell('blank','','空白台面','从一只空烧杯开始','beaker')+cell('reset','','初始台面','恢复默认三件仪器','reset')+'</div><p class="fine">以上操作可以撤销。开始新台面前，可将当前布置另存。</p>'+btn('storage','保存和读取实验'))
}
function help(){
 open('help','自由实验室','info','<p class="lead">台面能同时放八件容器，点击左上角名称可以切换。</p><h3>控制视角</h3><p>点选仪器，拖动仪器改变位置。在空白处滑动旋转，双指或滚轮缩放。双击仪器单独观察，点取景框恢复全景。</p><h3>配制与观察</h3><p>打开试剂柜，选择试剂，调节用量后加入。点击用量数字可直接输入，装上滴定管后可单滴加入。滑动底部瓶架可以切换常用试剂。选中容器后，点击分析查看物质组成和反应式。</p><h3>自己组装</h3><p>选玻璃仪器后，在组装中添加附件。恒温台和回流冷凝器可以同时装在烧瓶上。接收端装漏斗即可过滤，分液时先把样品转入分液漏斗并静置。</p><h3>开始新的实验</h3><p>点击管理可从空台面开始。在路线库可从第一步入手或模拟整段反应。点「路线」查看原理并逐步推进，手动改动则转为自由操作。</p><h3>后处理与留样</h3><p>选择「后处理」，根据样品分离、洗涤、干燥或分馏。副份可单独选择。点「产物」跟踪组分并保存样品，点「谱图」对比前后。谱图为教学模拟，不能据此鉴别真实样品。</p><p class="fine">仅供教学模拟。游戏中的用量、操作顺序、温控和仪器简图不能用作现实实验规程。</p>'+btn('ideas','查看实验路线',true))
}
function log(){
 open('log','实验记录','journal',(d.idea!=null?btn('idea','查看参考操作 · '+ideas[d.idea].name,true,d.idea):'')+
 '<p class="fine">按最近操作排序，最多保留 200 条。点击分析可查看当前组成。</p>'+
 (d.log.length?d.log.slice().reverse().map(t=>'<div class="note"><b>'+html(t.id+' · '+t.desc)+'</b><p>'+html(t.message)+'</p>'+formulas(t.equations)+'<small>'+html(t.label+' · '+t.values)+'</small></div>').join(''):'<p>操作后会记录实验现象、用量和可用的反应式。</p>')+btn('storage','实验存档'))
}
function storage(){
 open('storage','本地实验存档','journal','<p>'+(persistent?'台面自动保存在此浏览器。另存后可随时返回当前实验，最多保留五份。':'此浏览器不能写入存档，请检查本地存储权限。')+'</p>'+btn('save','另存目前的台面',true)+boxes.map((q,i)=>'<div class="note"><b>'+html(q.name)+'</b><small>'+html(q.time)+'　·　'+q.d.parts.length+' 件容器</small><div class="row">'+btn('load','载入',true,i)+btn('discard','删除',false,i)+'</div></div>').join(''))
}
function enter(){
 const a=current(),v=view(a),r=get(chosen);
 if(!Desk.compatible(a,chosen)){
   open('cross','需要另一件容器','flask','<p>'+description(a)+' 已有'+v.label+'。这里的有机与无机模型分别计算，不能可靠预测这个跨体系组合。</p><p class="lead">将 '+r.name+' 加到空容器</p><div class="grid">'+d.parts.filter(b=>!b.sys).map(b=>cell('emptySelect',b.id,description(b),'可用 '+view(b).capacity+' mL')).join('')+cell('create',getSys(chosen)==='o'?'round':'beaker','新建空容器','保留当前样品','plus')+'</div>');return
 }
 commit(x=>Desk.dose(active(x),chosen,+dose.value))
}
function soundConfig(){
 Foley.mute(muted||!foleyOn);
 Ambient.configure({enabled:!muted,volume:background});
 if(!muted){Ambient.unlock();if(foleyOn)Foley.unlock()}
 nameCard();save()
}
function audioOptions(){
 open('audio','声音设置','sound', '<p class="lead">实验室环境与设备</p><p>通风声、水流与玻璃轻响会循环播放。回流、搅拌和加热会带来相应的设备声。</p>'+
 '<div class="split">背景音量<b id="bgPercent">'+Math.round(background*100)+'%</b></div><input type="range" min="0" max="100" value="'+Math.round(background*100)+'" aria-label="背景音量" id="bgVolume">'+
 '<div class="row">'+btn('sound',muted?'解除静音':'全部静音')+btn('foley',foleyOn?'关闭操作音效':'开启操作音效')+'</div>'+fineAudio()+btn('close','完成',true));
 const slider=$('#bgVolume');
 slider.style.setProperty('--pct',slider.value+'%');
 slider.oninput=()=>{background=+slider.value/100;slider.style.setProperty('--pct',slider.value+'%');$('#bgPercent').textContent=slider.value+'%';soundConfig()}
}
function fineAudio(){return '<p class="fine">'+(muted?'当前全部静音，解除静音后生效。':'将背景音量调至 0 可只保留加料、移液等操作音效。')+'</p>'}
const station=Station.create({state:()=>d,open,btn,cell,html,icon,pair,formulas,commit,choose,notify,fit:()=>scene.fit(false),stock:(ids,qty)=>{
 quick=[...new Set([...ids.slice(1),...ids,...quick])].slice(0,12);shelf(ids[1]||ids[0],qty)
}});
function run(k,id){
 if(station.run(k,id))return;
 const a=current();
 switch(k){
 case 'close':modal.close();break;
 case 'new':newMenu();break;
 case 'create':
  commit(x=>{const b=Desk.add(x,id);return {desc:'新增'+kinds[id][0],message:description(b)+' 已放置。拖动调整位置，双击单独观察。'}});
  scene.fit(false);break;
 case 'switch':open('switch','台面上的仪器','flask','<div class="grid">'+vessels()+'</div>'+btn('new','放置新仪器',true));break;
 case 'gear':gearMenu();break;
 case 'attach':commit(x=>Desk.install(active(x),id));scene.fit(true);break;
 case 'select':case 'emptySelect':choose(id);break;
 case 'supply':choose(id);transfer();break;
 case 'move':transfer();break;
 case 'doMove':{
  const dest=$('#dest').value,how=$('#method').value,pct=+$('#percent').value;
  commit(x=>{
    const b=x.parts.find(p=>p.id===dest);
    if(how==='filter'&&!b.gear.includes('filter'))Desk.install(b,'filter');
    return Desk.move(x,dest,pct,how)
  });scene.fit(false);break}
 case 'amount':{
  const r=get(chosen),ml=r.unit==='mL',one=a.gear.includes('burette')&&ml;
  const presets=ml?[.05,.5,1,5,10,20,25,50]:Array.from({length:r.max},(_,j)=>j+1);
  open('amount','精确用量 · '+r.name,'drop','<p>'+r.detail+'　·　'+r.min+' 至 '+r.max+' '+r.unit+'，步长 '+r.step+' '+r.unit+'</p><input id="exact" type="number" inputmode="decimal" aria-label="精确用量" value="'+dose.value+'" min="'+r.min+'" max="'+r.max+'" step="'+r.step+'"><div class="chips">'+presets.map(n=>'<button data-do="preset" data-id="'+n+'">'+(n===.05?'一滴':n)+'</button>').join('')+'</div>'+(one?btn('oneDrop','滴定管 · 直接加入一滴（0.05 mL）'):'')+btn('setAmount','确定用量',true));
  const el=$('#exact');el.onkeydown=e=>{if(e.key==='Enter')find('setAmount').click()};el.focus();el.select();break
 }
 case 'preset':$('#exact').value=id;break;
 case 'oneDrop':dose.value=.05;measure();modal.close();enter();break;
 case 'setAmount':{
  const inp=$('#exact');if(!inp.value||!inp.checkValidity())throw Error('请按所示范围和步长填写用量。');
  dose.value=inp.value;measure();modal.close();break
 }
 case 'add':enter();break;
 case 'stir':case 'wait':commit(x=>Desk.action(active(x),k));break;
 case 'temp':commit(x=>{
    if(+id>25&&!a.gear.includes('heater'))Desk.install(active(x),'heater');
    return Desk.action(active(x),+id===25?'cool':'heat',+id)
  });break;
 case 'heat':temperature();break;
 case 'inspect':inspect();break;
 case 'cabinet':cabin();break;
 case 'system':system=id;group='';$('#search').value='';listReagents();break;
 case 'group':group=id;listReagents();break;
 case 'pick':modal.close();shelf(id);break;
 case 'less':dose.stepDown();measure();break;
 case 'more':dose.stepUp();measure();break;
 case 'undo':d=Desk.undo(d);lastNote='已撤销上一步操作。';render('reset');break;
 case 'reset':case 'blank':
  commit(x=>{const t=Desk.fresh(k==='blank');x.parts=t.parts;x.cur=t.cur;x.idea=null;
    return {desc:'重新布置台面',message:k==='blank'?'空白台面已就绪。':'恢复初始装置。'}},'reset');shelf('naoh');break;
 case 'wash':
  commit(x=>{const b=active(x);b.sys=null;b.s=null;return {desc:'清洗容器',message:'已清洗 '+x.cur+' 号，附件保留。'}});break;
 case 'remove':
  if(d.parts.length===1)throw Error('至少保留一个容器，请先添加新仪器。');
  commit(x=>{const old=x.cur;x.parts=x.parts.filter(q=>q.id!==old);x.cur=x.parts[0].id;return {desc:'收起 '+old+' 号',message:'容器已收起，可撤销。'}},'reset');break;
 case 'manage':manage();break;
 case 'menu':menu();break;
 case 'sound':muted=!muted;soundConfig();if(!muted)Foley.play('drop');if(modal.open)audioOptions();break;
 case 'audio':audioOptions();break;
 case 'foley':foleyOn=!foleyOn;soundConfig();audioOptions();break;
 case 'full':modal.close();(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notify('当前设备无法进入全屏'));break;
 case 'home':case 'fit':scene.fit(false);break;
 case 'focus':scene.fit(true);break;
 case 'help':help();break;

 case 'log':log();break;
 case 'storage':storage();break;
 case 'save':{
  if(boxes.length>=5)throw Error('已保存五份实验，删除旧存档后可以继续另存。');
  const dupe=Desk.clone(d);dupe.history=[];
  const next=[{name:description(a)+' · '+view(a).label,time:new Date().toLocaleString('zh-CN'),d:dupe},...boxes];
  localStorage.setItem(savedkey,JSON.stringify(next));boxes=next;storage();break}
 case 'discard':open('confirm','删除这份存档？','clean','<p>当前台面不会改变。删除的存档无法恢复。</p><div class="row">'+btn('storage','取消')+btn('delete','确认删除',false,id)+'</div>');break;
 case 'delete':boxes.splice(+id,1);localStorage.setItem(savedkey,JSON.stringify(boxes));storage();break;
 case 'load':open('confirm','恢复已存台面？','journal','<p>当前台面和记录将被替换。可以先取消并另存当前实验。</p><div class="row">'+btn('storage','取消')+btn('restore','恢复',true,id)+'</div>');break;
 case 'restore':d=Desk.clone(boxes[+id].d);modal.close();lastNote='已恢复存档。';render('reset');break;
 case 'limits':open('limits','模拟范围与资料','book','<p class="lead">计算采用教学近似，不能据此判断现实操作的安全性。</p>'+[Inorg,Org,Workup,{limits:'路线与谱图采用教学近似。可展开谱图下方的说明查看各谱的适用范围。',refs:[
 {name:'LibreTexts · 费歇尔酯化机理',url:'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_(Morsch_et_al.)/21%253A_Carboxylic_Acid_Derivatives-_Nucleophilic_Acyl_Substitution_Reactions/21.03%253A_Nucleophilic_Acyl_Substitution_Reactions_of_Carboxylic_Acids'},
 {name:'加州州立大学 · 酯的合成与分离',url:'https://www.csub.edu/chemistry/_files/Lab12_Ester.pdf'},
 {name:'威斯康星大学 · 滤饼洗涤',url:'https://www2.chem.wisc.edu/deptfiles/genchem/lab/labdocs/modules/gravfilt/gravfiltwash.htm'}
 ]}].map((m,i)=>'<h3>'+['无机与分析化学','有机合成','后处理','实验路线与谱图'][i]+'</h3><p>'+html(m.limits)+'</p>'+m.refs.map(r=>'<a class="source" target="_blank" rel="noopener noreferrer" href="'+html(r.url)+'">'+html(r.name)+' ↗</a>').join('')).join('')+btn('close','返回台面'));break;
 }
}
document.querySelectorAll('[data-id]').forEach(el=>{if(el.tagName==='I')el.outerHTML=icon(el.dataset.id)});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b||b.disabled)return;
 try{
   if(!muted){Ambient.unlock();if(foleyOn){Foley.unlock();Foley.play('click')}}
   run(b.dataset.do,b.dataset.id)
 }catch(err){notify(err.message);if(!(err instanceof Error)||err instanceof TypeError)console.error(err)}
});
modal.addEventListener('click',e=>{const b=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close()});
dose.oninput=measure;
$('#quick').onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('#quick').scrollLeft+=e.deltaY}};
scene=BenchScene({choose,notify,place:(id,x,z)=>{
 commit(y=>{const a=y.parts.find(b=>b.id===id);a.x=x;a.z=z;y.cur=id;return {desc:'移动仪器',message:description(a)+' 已重新摆放。'}},'place')
}});
Foley.mute(muted||!foleyOn);Ambient.configure({enabled:!muted,volume:background});
document.addEventListener('pointerup',()=>{if(!muted)Ambient.unlock()},{once:true,passive:true});
$('#total').textContent=catalog.length+' 种';shelf(chosen);render();$('#loading').hidden=true;
// Links open a route preview only. Existing samples stay on the desk until the player chooses to begin.
function linkedRoute(){
 const m=location.hash.match(/^#route-(\d{1,2})$/);
 if(m&&Pathways.recipes[+m[1]])station.run('idea',m[1]);
}
addEventListener('hashchange',linkedRoute);linkedRoute();
})();
