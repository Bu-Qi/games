(() => {
'use strict';
const $=s=>document.querySelector(s),go=name=>$('[data-go="'+name+'"]');
const shapes={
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
};
const ic=(k,cl='')=>'<svg class="icon '+cl+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>';
document.querySelectorAll('[data-ic]').forEach(x=>x.outerHTML=ic(x.dataset.ic));
go('history').querySelector('svg').outerHTML=ic('journal');
const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const {labs,create,view,act}=Chem;
const pad=n=>String(n).padStart(2,'0');
const key='microlab.v2';
let saved={idx:0,score:labs.map(()=>0),muted:false,runs:{}},persistent=true;
try{
  const raw=JSON.parse(localStorage.getItem(key));
  if(raw&&labs[raw.idx]&&raw.runs&&Array.isArray(raw.score)&&raw.score.length===labs.length)saved=raw
}catch(e){persistent=false}
function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){persistent=false}}
let idx,s,lab,v,run,ri,amount,zoom=false,busy=false,timer,temp=60,ctx='',flashTimer;
const modal=$('#modal'),pop=$('#pop'),range=$('#range');
const mobile=matchMedia('(max-width:850px) and (orientation:portrait)');

function layout(){
  const a=$('#aim').getBoundingClientRect(), stage=$('#stage').getBoundingClientRect(),g=$('#game').getBoundingClientRect();
  const m=mobile.matches;
  let x=a.left+a.width/2,y=a.top+a.height/2;
  let scale=Math.min(a.width/540,a.height/500,g.width/(m?780:1410));
  if(!m&&g.width>=851)scale=Math.min(scale, (g.width/2-315)/252+(g.width<960?.11:0));
  if(zoom){scale=Math.min(g.width/595,(g.height-145)/495);x=g.width*.5;y=g.height*.462}
  scale=Math.max(.23,scale);
  let photo=$('#photo'),top=y-443*scale;
  photo.style.cssText='--photo:'+941*scale+'px;--x:'+x+'px;top:'+top+'px';
  $('#focus').style.cssText='left:'+(x-stage.left-257*scale)+'px;top:'+(top+198*scale-stage.top)+'px;width:'+513*scale+'px;height:'+490*scale+'px';
  const label=$('#tag');
  const dy=Vessel.level(v.vol);
  label.style.top=(top-stage.top+(m?700*scale:((dy+620)*.5)*scale-38))+'px';
  label.style.left=(x-stage.left+(m?0:211*scale+Math.max(18,Math.min(g.width*.03,55))+43))+'px';
}
function msg(s,err=false,ms=2600){
  clearTimeout(flashTimer);
  const el=$('#flash');el.textContent=s;el.className=s?'show'+(err?' warn':''):'';
  if(s)flashTimer=setTimeout(()=>el.className='',ms)
}
function sound(){Foley.mute(saved.muted);go('sound').innerHTML=ic(saved.muted?'mute':'sound');go('sound').setAttribute('aria-label',saved.muted?'打开音效':'关闭音效')}
function stars(){ $('#stars').textContent=saved.score.reduce((n,a)=>n+a,0) }
function load(i){
  idx=saved.idx=i;lab=labs[idx];run=saved.runs[idx]??={s:create(idx),log:[],answer:null};
  s=run.s;if(idx===6)lab.quiz=Chem.challengeQuiz(s);ri=0;amount=lab.reagents[0].dose;temp=60;msg('');
  $('#num').textContent='实验 '+pad(idx+1);$('#category').textContent=lab.type;
  $('#title').textContent=lab.title;
  $('#rack').innerHTML=lab.reagents.map((r,j)=>'<button data-go="pick" data-i="'+j+'" class="vial" aria-label="'+r.name+' '+r.detail+'">'+bottle(r)+'<span><b>'+r.name+'</b><small>'+r.detail+'</small></span><span class="tick">'+ic('check')+'</span></button>').join('');
  go('heat').hidden=!lab.heat;
  render();save()
}
function steps(){
 return lab.steps.map((d,k)=>'<span class="step '+(k===v.step?'active':k<v.step?'done':'')+'"><u>'+(k<v.step?ic('check'):k+1)+'</u>'+d+'<small>实验原理 '+ic('right')+'</small></span>').join('')
}
function getQty(){
  const r=lab.reagents[ri];amount=Number(range.value);
  $('#doseVal').innerHTML=(r.step<1?amount.toFixed(2):r.unit==='mL'?amount.toFixed(1):amount)+' <small>'+r.unit+'</small>';
  range.style.setProperty('--pct',100*(amount-r.min)/(r.max-r.min)+'%');
  go('minus').disabled=amount<=r.min||v.step===3||busy;
  go('plus').disabled=amount>=r.max||v.step===3||busy;
}
function select(){
  const r=lab.reagents[ri],end=v.step===3;
  [...$('#rack').children].forEach((el,j)=>{
    el.classList.toggle('sel',j===ri);el.setAttribute('aria-pressed',j===ri);el.disabled=end||busy
  });
  range.min=r.min;range.max=r.max;range.step=r.step;range.value=amount;range.disabled=end||busy;
  $('#quantityLabel').textContent=r.unit==='枚'?'放入数量':'加入量';
  getQty();$('#add').innerHTML=busy?ic('clock')+'进行中':end?ic('journal')+(run.answer===null?'完成测验':'查看报告'):ic(r.kind==='metal'?'plus':'add')+(r.kind==='metal'?'放入铁钉':'加入试剂');
  $('#add').disabled=busy
}
function reading(name,val,icon,ex=''){return '<div class="reading '+ex+'">'+(icon?ic(icon):'')+'<div><small>'+name+'</small><b>'+val+'</b></div></div>'}
function render(){
  v=view(s);const end=v.step===3;stars();sound();
  $('#steps').innerHTML=steps();$('#steps').classList.toggle('finished',end);
  $('#readings').innerHTML=reading('温度',v.temp+' °C','temp')+reading('体积',(+v.vol.toFixed(2))+' mL','drop')+(v.ph!=null?reading('pH',v.ph.toFixed(2),'','special'):'');
  $('#tag b').textContent=v.label;
  $('#tag small').textContent=(!run.log.length?['CuSO₄ · 0.125 mol/L','CaCl₂ · 0.125 mol/L','HCl · 0.0050 mol/L','CuSO₄ · 0.10 mol/L','CH₃COOH','油脂 10 mL · 水 30 mL','HCl · 浓度未知'][idx]:v.stat.label+' '+v.stat.value);
  $('#caption').textContent=v.label+' · '+v.stat.label+' '+v.stat.value;
  $('#tag b').textContent=mobile.matches&&run.log.length?v.label+' · '+v.stat.label+' '+v.stat.value:v.label;
  $('#hint').innerHTML='<span class="notice">'+ic(end?'check':'bulb')+(end?(run.answer===null?'实验目标已达成，完成测验领取星星。':'本次实验已完成，可在实验目录切换关卡。'):v.hint)+'</span>';
  go('undo').disabled=!run.log.length||busy;
  go('reset').disabled=busy;
  for(const k of ['stir','wait','heat'])go(k).disabled=end||busy;
  select();layout();Vessel.draw(v)
}
function startAction(a){
  if(busy||v.step===3)return;
  const before=JSON.parse(JSON.stringify(s)),r=lab.reagents[ri];
  const result=act(s,a);
  if(result.error){msg(result.message,true);Foley.play('click');return}
  let desc,fx=a.type;
  if(a.type==='add'){
    desc=(r.kind==='metal'?'放入':'加入')+' '+r.name+' '+a.amount+' '+r.unit;
    Object.assign(a,{kind:r.kind,unit:r.unit,blue:idx===3&&ri===1});
    fx=['metal','solid'].includes(r.kind)?r.kind:(r.unit==='滴'||a.amount<1?'drop':'pour')
  }else desc=a.type==='heat'?'控温至 '+a.temp+' °C':a.type==='wait'?'静置观察':'搅拌混合';
  const next=view(s);if(idx===6)lab.quiz=Chem.challengeQuiz(s);
  run.log.push({before,desc,message:result.message,stat:next.stat.label+' '+next.stat.value+(next.ph!=null?' · pH '+next.ph.toFixed(2):''),ri,amount});
  if(run.log.length>100)run.log.shift();
  run.answer=null;save();msg('');
  busy=true;select();for(const k of ['undo','reset','stir','wait','heat'])go(k).disabled=true;
  $('#tag').hidden=true;
  const delay=a.type==='add'?(fx==='drop'?510:fx==='metal'?385:230):0;
  timer=setTimeout(()=>Foley.play(fx),delay);
  if(result.effect==='bubbles')setTimeout(()=>Foley.play('bubbles'),580);
  Vessel.animate(v,next,a,result.effect,()=>{
    busy=false;$('#tag').hidden=false;render();
    msg(result.message,false,2600);
    if(next.step>view(before).step&&navigator.vibrate)navigator.vibrate(22)
  })
}
function undo(){
  const t=run.log.pop();if(!t)return;
  s=run.s=t.before;ri=t.ri;amount=t.amount;run.answer=null;
  msg('已撤销 · '+t.desc,false,1200);save();render()
}
function open(what,icon,title,html){
  ctx=what;
  pop.innerHTML='<div class="head"><h2>'+ic(icon)+title+'</h2><button class="close" aria-label="关闭" data-go="close">'+ic('close')+'</button></div>'+html;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0
}
const btn=(id,label,primary=false)=>'<button data-go="'+id+'" class="btn '+(primary?'primary':'glass')+'">'+label+'</button>';
const rating=(n,big=false)=>'<div class="rating '+(big?'big':'')+'" aria-label="'+n+' 星">'+[0,1,2].map(i=>ic('star',i<n?'lit':'')).join('')+'</div>';
function directory(){
  open('list','grid','实验目录','<p class="lead">已完成 '+saved.score.filter(n=>n>0).length+' / '+labs.length+'　·　任选一项进入实验台</p>'+
    labs.map((l,i)=>'<button class="choice '+(i===idx?'sel':'')+'" data-go="choose" data-i="'+i+'"><span class="cnum">'+pad(i+1)+'</span><div><b>'+l.title+'</b><small>'+l.intro+'</small>'+rating(saved.score[i])+'</div>'+ic('right')+'</button>').join('')+
    '<p class="fine">'+(persistent?'切换实验会在此浏览器保留进度。':'浏览器未允许保存，关闭页面后进度可能丢失。')+'仅供虚拟实验学习，不能作为实际操作规程。</p>')
}
function guide(){
  open('guide','book',lab.title,'<p class="lead">'+lab.intro+'</p>'+steps()+'<h3>反应原理</h3>'+lab.equations.map(e=>'<div class="formula">'+e+'</div>').join('')+
    '<p style="margin-top:10px">'+lab.principle+'</p><h3>模拟范围</h3><p class="fine">'+lab.limits+' 游戏用量、时间和操作只供模拟。真实实验须在专业指导和适当防护下开展。</p><h3>参考资料</h3>'+
    lab.refs.map(r=>'<a href="'+safe(r.url)+'" target="_blank" rel="noopener noreferrer">'+safe(r.name)+' ↗</a>').join('')+btn('close','返回实验台',true))
}
function history(){
  let current=v.label+' · '+v.vol+' mL · '+v.temp+' °C';
  open('history','journal','实验记录','<p class="lead">'+lab.title+'　'+v.step+' / 3</p><div class="formula">'+current+'<br>'+v.stat.label+' '+v.stat.value+(v.ph!=null?'　pH '+v.ph.toFixed(2):'')+'</div>'+
    (run.log.length?run.log.map((e,i)=>'<div class="item"><b>'+pad(i+1)+'　'+safe(e.desc)+'</b><br>'+safe(e.message)+'<small>'+safe(e.stat)+'</small></div>').reverse().join(''):
    '<h3>等待第一次操作</h3><p>选一瓶试剂，拖动滑块调整用量，再点击右下角的操作按钮。实验记录会保留每一步的用量与现象。</p>')+
    '<p class="fine foot">本关最近 100 次操作按时间倒序排列。重置会清空本关记录，最佳星级保留。</p><div class="row">'+btn('guide','实验原理')+btn('close','继续实验',true)+'</div>')
}
function heating(){
  open('heat','temp','虚拟恒温反应器','<p>选择温度，推进一个模拟时段。可重复控温，比较'+(idx===4?'生成酯的量':'皂化率')+'如何变化。</p><div class="temps">'+[40,50,60,70,80].map(t=>'<button data-go="temp" data-i="'+t+'" class="'+(t===temp?'sel':'')+'">'+t+' °C</button>').join('')+'</div><p class="fine">当前 '+v.temp+' °C　·　'+v.stat.label+' '+v.stat.value+'<br>反应装置与控温过程使用简化示意，时间已加速。</p>'+btn('apply','开始控温',true))
}
function quiz(){
  const q=idx===6?(lab.quiz=Chem.challengeQuiz(s)):lab.quiz,chosen=run.answer,done=chosen!==null,got=chosen===q.correct;
  const next=labs.map((_,n)=>(idx+n+1)%labs.length).find(i=>!saved.score[i]);
  open('quiz','star',done?'实验报告':'实验测验',
    '<p class="lead">'+lab.title+'　·　'+run.log.length+' 次操作</p>'+
    (done?rating(got?3:2,true)+'<p>'+safe(run.log.at(-1)?.message||'')+'</p>':'<p class="fine">达成实验目标获得两星，答对思考题再获一星。</p>')+
    '<h3>'+q.q+'</h3><div class="quizlist">'+q.options.map((d,i)=>'<button '+(done?'disabled':'')+' class="'+(done?(i===q.correct?'correct':i===chosen?'wrong':''):'')+'" data-go="answer" data-i="'+i+'"><span>'+('ABC'[i])+'</span>'+d+'</button>').join('')+'</div>'+
    (done?'<p class="lead">'+(got?'回答正确':'再想一想，正确答案是 '+('ABC'[q.correct]))+'</p><p>'+q.why+'</p>'+
    '<div class="row">'+btn('restart',idx===6?'换一份样品':'再做一次')+btn(next===undefined?'list':'next',next===undefined?'返回实验目录':'下一个实验 '+ic('next'),true)+'</div>':''))
}
function magnify(){
  zoom=!zoom;$('#game').classList.toggle('zoom',zoom);
  $('#focus').setAttribute('aria-label',zoom?'退出放大':'放大观察烧杯');layout()
}
async function full(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch(e){msg('此浏览器不支持全屏。点击烧杯可放大观察。')}
}
if(!document.fullscreenEnabled)go('full').hidden=true;
document.addEventListener('fullscreenchange',()=>{go('full').innerHTML=ic(document.fullscreenElement?'shrink':'full')});
range.addEventListener('input',getQty);
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-go]');if(!el||el.disabled)return;
  const key=el.dataset.go,i=Number(el.dataset.i);
  if(busy&&!['sound','full','focus'].includes(key))return;
  if(key==='sound'){saved.muted=!saved.muted;sound();save()}
  if(!saved.muted)Foley.unlock();
  if(!['add','stir','wait','apply','answer'].includes(key))Foley.play('click');
  switch(key){
    case 'list':directory();break;
    case 'choose':modal.close();load(i);break;
    case 'history':history();break;
    case 'guide':guide();break;
    case 'close':modal.close();break;
    case 'full':full();break;
    case 'pick':ri=i;amount=lab.reagents[i].dose;select();break;
    case 'plus':range.stepUp();getQty();break;
    case 'minus':range.stepDown();getQty();break;
    case 'add':if(v.step===3)quiz();else startAction({type:'add',i:ri,amount});break;
    case 'wait':case 'stir':startAction({type:key});break;
    case 'heat':heating();break;
    case 'temp':temp=i;document.querySelectorAll('.temps button').forEach(b=>b.classList.toggle('sel',+b.dataset.i===temp));break;
    case 'apply':modal.close();startAction({type:'heat',temp});break;
    case 'undo':undo();break;
    case 'reset':if(!run.log.length){ri=0;amount=lab.reagents[0].dose;select();msg('已恢复初始用量',false,1200);break}
      open('reset','reset','重新开始本实验？','<p>将清空「'+lab.title+'」的操作记录。'+(idx===6?'重新抽取一份盐酸样品。':'')+'其他实验的进度和最佳星级会保留。</p><div class="row">'+btn('close','继续实验')+btn('restart','重新开始',true)+'</div>');break;
    case 'restart':modal.close();delete saved.runs[idx];load(idx);break;
    case 'focus':magnify();break;
    case 'home':if(zoom)magnify();else msg('点击烧杯可放大观察，点击微观可查看粒子示意。');break;
    case 'scope':
      open('scope','scope','微观观察','<p class="lead">'+v.label+' · '+v.stat.label+' '+v.stat.value+'</p><canvas id="micro" width="840" height="420"></canvas><p id="explain"></p><p class="fine foot">粒子种类、位置和数量为示意，省略部分溶剂与旁观离子。图中符号不代表真实尺寸及分子结构。</p><div class="row">'+btn('guide','反应原理')+btn('close','返回实验台',true)+'</div>');
      $('#explain').textContent=window.showMicro($('#micro'),s,v);break;
    case 'answer':if(run.answer!==null)return;run.answer=i;saved.score[idx]=Math.max(saved.score[idx],i===lab.quiz.correct?3:2);save();stars();select();quiz();Foley.play('win');break;
    case 'next':modal.close();load(labs.map((_,n)=>(idx+n+1)%labs.length).find(k=>!saved.score[k])??((idx+1)%labs.length));break
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&zoom&&!modal.open)magnify()});
load(saved.idx);
window.addEventListener('resize',layout);
mobile.addEventListener('change',()=>{if(!busy)render()});
new ResizeObserver(layout).observe($('#stage'));
})();
