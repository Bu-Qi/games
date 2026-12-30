(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const shapes={
 star:'M12 2l3 6.4 7 .9-5 4.9 1.2 7L12 18l-6.2 3.2 1.2-7-5-4.9 7-.9Z',
 award:'M6 3h12v6c0 8-12 8-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 15v5m-5 1h10',
 settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4v4m9 2v4m-7 2v4',
 bolt:'M13 2 3 14h8l-1 8 11-13h-9z',day:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
 next:'M5 12h14m-6-6 6 6-6 6',back:'m14 5-7 7 7 7',pause:'M8 5v14m8-14v14',close:'M5 5l14 14M5 19 19 5',
 undo:'M9 5 3 10l6 5m-5-5h10a7 7 0 0 1 6 10',hint:'M8 17c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8zM10 21h4',
 book:'M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 3v18m3-13h5m-5 4h4',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M14 10l7-7',
 flask:'M9 3h6M10 3v6L4 19q-1 2 2 2h12q3 0 2-2l-6-10V3M8 14h8',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6M8 10h4m-2-2v4',
 trace:'M2 17h3l1-8 2 8h3l1-14 2 14h2l2-11 1 11h3',
 eye:'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 fit:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M9 12h6m-3-3v6',
 gear:'M6 3v18M3 21h18M6 7h12M13 4h6m-5 1v10h4V5m-2 10v3',
 snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m-6 16 3-3 3 3',
 heat:'M4 17q-2-2 0-5t1-6m6 11q-2-2 0-6t1-8m6 14q-2-2 0-5t1-6M3 21h18',
 drop:'M12 2c-3 5-7 9-7 13a7 7 0 0 0 14 0c0-4-4-8-7-13M9 14q0 3 3 3',
 swap:'M3 8h17l-4-4M21 16H4l4 4',split:'M3 4h18l-8 9v5h-2v-5ZM9 18h6M12 18v4',
 filter:'M3 4h18l-8 9v6l-2 2v-8ZM7 9h10',check:'m4 12 5 5L20 6',stir:'M8 15 19 3l2 2-9 10M8 10c-10 1-8 10 4 10s12-9 5-9M6 14q0 3 8 2',
 wait:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',play:'M7 4v16l13-8z'
};
const icon=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(shapes[k]||shapes.flask)+'"/></svg>';
const stars=n=>'<span class="stars">'+[1,2,3].map(i=>'<i class="'+(i<=n?'earned':'')+'">'+icon('star')+'</i>').join('')+'</span>';
const btn=(k,label,id='',c='btn')=>'<button data-do="'+k+'" data-id="'+esc(id)+'" class="'+c+'">'+label+'</button>';
const commands=[Mystery,Titration,Synthesis,Detective,Sprint],modes=['盲样推理','精准滴定','合成委托','光谱侦探','反应闪击'],glyphs=['search','drop','flask','trace','bolt'];
const chapters=['雨夜来信','失物招领','午夜密钥','终夜验收'];
const total=()=>data.best.reduce((n,x)=>n+x,0),cleared=()=>data.best.filter(Boolean).length;
const date=new Date(Date.now()+28800000).toISOString().slice(0,10),dailySeed=(Number(date.replaceAll('-',''))*48271)>>>0,dailyId=Math.floor(NightRandom.random(dailySeed)()*16);
const mint=()=>Math.floor(Math.random()*4294967296);
const info=n=>commands[n===16?4:n%4].levels[n===16?0:n>>2];
const key='micro.night.1',modal=$('#modal');
let saved=true,data={best:Array(16).fill(0),music:.32,sfx:true,score:0,streak:0,day:'',dailyStars:0,skin:0,save:null};
try{Object.assign(data,JSON.parse(localStorage.getItem(key))||{})}catch{saved=false}
let chapter=0,run=null,game=null,scene=null,meta=null,hold=null,clock=0,deadline=0,remaining=0,actionDelay=0,freeze=false,toaster,particles,drag=null;
const skins=[['深海薄荷','#65f1cf',0],['柑橘电光','#ffbf61',5],['星尘紫','#ceabff',13],['冰川蓝','#7cceff',24],['玫瑰石英','#ffa8c0',36],['极光白','#efffdb',48]];
function skin(){document.documentElement.style.setProperty('--accent',skins[data.skin][1])}
function persist(){
 if(!saved)return;
 try{localStorage.setItem(key,JSON.stringify(data))}catch{saved=false;toast('存储空间不足，本次进度仅本页有效。')}
}
function toast(t){clearTimeout(toaster);$('#toast').textContent=t;$('#toast').hidden=false;toaster=setTimeout(()=>$('#toast').hidden=true,2600)}
function configure(){
 NightAudio.config({music:data.music,sfx:data.sfx});Foley.mute(!data.sfx);Ambient.configure({volume:.21,enabled:data.sfx&&!!run});
}
function sound(){NightAudio.unlock();if(data.sfx){Foley.unlock();if(run)Ambient.unlock()}}
function heading(title,html,locked=false){
 modal.innerHTML='<div class="dialog-head"><b>'+title+'</b>'+(locked?'':btn('close',icon('close'),'','square'))+'</div>'+html;
 if(!modal.open)modal.showModal();modal.scrollTop=0;modal.dataset.lock=locked?'yes':'no'
}
const copy=(t)=>'<p>'+esc(t)+'</p>';
const fold=()=>{modal.close();if(run?.timed&&!run.finished)resumeClock()};
const nextId=()=>{let i=data.best.findIndex(x=>!x);if(i<0)i=data.best.indexOf(Math.min(...data.best));return i};
function lobby(){
 stopHold();endClock();clearTimeout(actionDelay);run=null;freeze=false;modal.close();configure();
 $('#game').hidden=true;$('#lobby').hidden=false;document.body.classList.remove('playing');
 $('#rank').innerHTML=icon('award')+' 已结案 '+cleared()+' / 16';
 $('#award').innerHTML=icon('star')+total()+' / 48';
 $('#record').textContent=data.score?'个人纪录　'+data.score+' 分':'45 秒 · 试剂连击';
 $('#today').textContent=data.day===date?'今日已破案　'+data.dailyStars+' 星':'今日随机委托';
 $('#start').innerHTML=(data.save?'继续 · '+info(data.save.id).name:!cleared()?'开始第一案':cleared()===16?'挑战满星':'下一案 · '+info(nextId()).name)+icon('next');
 paintChapters();window.scrollTo(0,0)
}
function paintChapters(){
 $('.chapters').innerHTML=chapters.map((t,i)=>btn('chapter',t,i,i===chapter?'on':'')).join('');
 $('.jobs').innerHTML=[0,1,2,3].map(k=>{
  const n=chapter*4+k,r=info(n);
  return btn('case','<div class="token g'+k+'">'+icon(glyphs[k])+'</div><div class="job-info"><small>'+String(n+1).padStart(2,'0')+'　'+modes[k]+'</small><b>'+esc(r.name)+'</b></div>'+stars(data.best[n])+icon('next'),n,'job')
 }).join('')
}
function start(id,mode='normal',seed=mint(),restore=null,rival=0){
 if(!restore&&data.save&&id!==16&&mode!=='replace'&&mode!=='confirmed'&&mode!=='confirmedDaily'){
   if(data.save.id===id&&mode==='normal')return start(id,mode,seed,data.save);
   pending={id,mode,seed};
   return heading('切换委托？',copy('「'+info(data.save.id).name+'」还在进行。开始新委托会替换这份进度，已获得的星星和自由台面不变。')+btn('confirmJob','开始新委托','','main')+btn('resume','继续原委托'))
 }
 endClock();clearTimeout(actionDelay);stopHold();freeze=false;modal.close();
 const timed=id===16,k=timed?4:id%4;
 game=commands[k];
 run=restore||{id,k,seed,timed,rival,daily:mode==='daily'||mode==='confirmedDaily',s:game.create(timed?0:id>>2,seed),memo:[],hints:0,undo:0,steps:0,log:[],msg:info(id).desc,finished:false};
 if(!timed){data.save=run;chapter=id>>2}
 document.body.classList.add('playing');$('#game').hidden=false;$('#lobby').hidden=true;
 window.scrollTo(0,0);
 $('#game').dataset.kind=k;$('#game').classList.remove('lastTen');$('#type').textContent=(timed?run.rival?'好友 '+run.rival+' 分':'45 秒':run.daily?'每日悬案':'委托 '+String(id+1).padStart(2,'0'))+(timed?'　/　连击挑战':'　/　'+modes[k]);$('#title').textContent=info(id).name;
 if(!scene)scene=BenchScene({choose(id){if(run?.k===0&&!run.finished&&!modal.open)action(id)},place(){},notify:toast});
 if(!restore&&k===0)run.msg=run.s.i===0?'先检验一杯。注意看，蓝色的液体是透明的，还是出现了絮状物？':'点选试剂，再点瓶子。三瓶的现象会记录在下方。';
 configure();sound();NightAudio.fx('start');render(true);
 if(timed){
    remaining=45000;heading('反应闪击','<div class="emblem">'+icon('bolt')+'</div>'+copy(info(16).desc)+copy('每题选一瓶，也可以把试剂拖到容器上。答错会显示正确试剂。计时从点按开始，暂停不计时。')+btn('close','开始计时','','main')+btn('home','回到委托簿'),true)
 }
}
let pending;
function render(reset=false,skipTray=false){
 const a=Desk.active(run.s.d),blind=run.k===0;
 meta=game.read(run.s);
 $('#goal').textContent=meta.goal;$('#counter').textContent=run.timed?'45.0 s':meta.counter||run.steps+' 步';
 $('.meter i').style.width=(run.timed?100:100*meta.progress)+'%';
 const canUndo=!run.timed&&run.memo.length>0&&run.k!==3;
 $('[data-do=undo]').disabled=!canUndo;$('[data-do=undo]').hidden=run.timed||run.k===3;
 $('[data-do=hint]').hidden=run.timed;
 $('#zoom').hidden=blind||meta.plot;
 $('#labels').hidden=!blind;
 $('#stats').innerHTML=meta.stats.map(([name,value])=>'<div><small>'+esc(name)+'</small><b>'+esc(value)+'</b></div>').join('');
 $('#gauge').hidden=!meta.gauge;
 if(meta.gauge){
   const g=meta.gauge;$('#gauge').innerHTML='<div class="ph"><i style="left:'+g.reading/14*100+'%"></i><em style="left:'+((g.min+g.max)/28*100)+'%"></em></div><span>'+(g.ok?'已在目标区':g.over?'已超过目标':esc(g.estimate))+'</span>';
   $('#gauge').classList.toggle('hit',g.ok);$('#gauge').classList.toggle('over',g.over);
 }
 $('#message').textContent=run.msg;
 if(!skipTray){
   const tray=$('#tray'),acts=meta.actions;
   let cols=acts.length<=4?acts.length:acts.length<=6?3:acts.length<=8?4:5;
   if(acts.length===1)cols=1;
   tray.style.setProperty('--n',cols);tray.dataset.size=acts.length;tray.classList.toggle('dense',acts.length>6);tray.classList.toggle('tall',acts.length<5);
   tray.innerHTML=acts.map(q=>{
    const pic=q.reagent?bottle(Desk.get(q.reagent)):icon(q.icon);
    return '<button data-act="'+esc(q.id)+'" '+(q.disabled?'disabled ':'')+'class="'+(q.primary?'mainact ':'')+(q.selected?'selected ':'')+(q.reagent?'bottleact':'')+'">'+pic+'<strong>'+esc(q.label)+'</strong><small>'+esc(q.sub)+'</small></button>'
   }).join('');
 }else{
   for(const q of meta.actions){const b=$('[data-act="'+q.id+'"]');b?.classList.toggle('mainact',!!q.primary);if(b)b.querySelector('small').textContent=q.sub}
 }
 $('#plot').hidden=!meta.plot;
 if(meta.plot)game.render($('#plot'),run.s);else $('#plot').replaceChildren();
 const parts=blind?run.s.d.parts:[a];
 scene.update(parts.map(x=>({...x,v:Desk.view(x),title:'样品'})),a.id,reset?'reset':'');
 Ambient.update(a);if(!run.timed)persist()
}
function feedback(text,bad=false){
 const t=$('#pop');t.textContent=text;t.className='';void t.offsetWidth;t.className=bad?'show bad':'show'
}
function action(id){
 if(!run||run.finished||modal.open||freeze)return;
 if(run.timed&&clock&&performance.now()>=deadline){clockTick();return}
 const q=meta.actions.find(x=>x.id===id);
 if(q?.disabled)return;
 if(!q&&!(run.k===0&&['A','B','C'].includes(id)))return;
 let prev=Desk.clone(run.s),r;
 try{
   r=game.act(run.s,id);
 }catch(e){run.s=prev;toast(e.message);return}
 if(!r)return;
 if(!r.free&&!run.timed&&!r.end&&run.k!==3&&JSON.stringify(prev)!==JSON.stringify(run.s)){
    run.memo.push({s:prev,msg:run.msg,steps:run.steps,log:run.log.slice(-22)});
    if(run.memo.length>12)run.memo.shift()
 }
 if(!r.free)run.steps++;
 run.msg=r.msg||'';if(!r.free)run.log.push(run.msg);run.log=run.log.slice(-28);
 if(r.end)return finish(r);
 render(false,id==='hold');
 if(r.effect){
  scene.fx(r.effect,r.fx);
  Ambient.update(Desk.active(run.s.d),id==='dry'||id==='distill'?id:r.effect);
  Foley.play(r.effect==='bubbles'?'bubbles':r.fx?id==='hold'||id==='drop'?'drop':'pour':['heat','wait','stir','metal'].includes(r.effect)?r.effect:'drop')
 }else Foley.play('click');
 if(r.bad)NightAudio.fx('fail');
 if(r.combo)NightAudio.fx('combo',r.combo);
 if(r.stop)stopHold();
 if(run.k===1&&meta.gauge.ok&&!Titration.read(prev).gauge.ok){NightAudio.fx('tick');feedback('目标区！')}
 if(run.k===0&&!r.free&&r.effect){const text=meta.stats['ABC'.indexOf(id)][1];feedback(text)}
 if(run.timed){
    freeze=true;feedback(r.bad?'连击中断':'+'+r.delta+'　×'+r.combo,r.bad);
    actionDelay=setTimeout(()=>{if(!run||run.finished||!run.timed)return;Sprint.next(run.s);freeze=false;render()},r.bad?1120:690)
 }
}
function undo(){
 const snap=run.memo.pop();if(!snap)return;
 Object.assign(run,snap);run.undo++;render();toast('已撤销，本关最多得两星。')
}
function clue(){
 if(!run||run.timed)return;
 const visible=meta.hints.slice(0,run.hints);
 heading('小钴的线索','<div class="tip">'+esc(meta.bonus)+'</div>'+copy('第一条线索免费。查看更多线索或使用撤销，本局最高两星。')+visible.map((h,i)=>'<div class="clue">'+(i+1)+'　'+esc(h)+'</div>').join('')+(visible.length<meta.hints.length?btn('moreHint',visible.length?'再看一条线索':'看第一条线索','','main'):'')+btn('close','回到实验'))
}
function clockTick(){
 if(!run?.timed||!clock)return;
 const sec=Math.ceil(remaining/1000);
 remaining=Math.max(0,deadline-performance.now());
 if(remaining<=10000){$('#game').classList.add('lastTen');if(remaining>0&&Math.ceil(remaining/1000)!==sec)NightAudio.fx('tick')}
 $('#counter').textContent=(remaining/1000).toFixed(1)+' s';$('.meter i').style.width=100*remaining/45000+'%';
 if(remaining<=0){
    const s=run.s,record=s.points>data.score;data.score=Math.max(s.points,data.score);data.streak=Math.max(data.streak,s.best);
    finish({end:'win',msg:record?'打破了个人纪录！':'时间到！',detail:'答对 '+s.correct+' 次，失误 '+s.miss+' 次，最高 '+s.best+' 连击。历史最高 '+data.score+' 分。'})
 }
}
function endClock(){clearInterval(clock);clock=0}
function resumeClock(){if(clock)return;deadline=performance.now()+remaining;clock=setInterval(clockTick,70);clockTick()}
function pause(){
 if(!run||run.finished)return;
 stopHold();if(run.timed){clockTick();if(run.finished)return;endClock()}
 heading('值班暂停',copy(meta.goal)+(!run.timed?'<div class="tip">'+esc(meta.bonus)+'。查看至少两条线索或使用撤销，最高两星。</div>':'')+btn('close','继续实验','','main')+btn('retry','从头再来')+btn('settings','声音与主题')+btn('home',run.timed?'退出闪击':'保存并离开'))
}
function confetti(){
 const root=document.createElement('div');root.id='celebrate';
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 modal.append(root);root.innerHTML=Array.from({length:38},(_,i)=>'<i style="--x:'+Math.round(Math.random()*100)+'%;--delay:'+Math.random()*.65+'s;--rot:'+Math.random()*540+'deg;--color:'+['var(--accent)','#ffb555','#fff3c8','#82c9ff'][i%4]+'"></i>').join('');
 clearTimeout(particles);particles=setTimeout(()=>{root.remove()},2600)
}
function finish(r){
 endClock();clearTimeout(actionDelay);stopHold();run.finished=true;
 let score=Math.min(r.stars||0,run.hints>1||run.undo?2:3),won=r.end==='win',bonus='';
 if(!run.timed){
   const prev=total();data.best[run.id]=Math.max(data.best[run.id],score);data.save=null;
   if(run.daily&&won){data.dailyStars=data.day===date?Math.max(score,data.dailyStars):score;data.day=date}
   const unlocked=skins.find(k=>k[2]>prev&&k[2]<=total());
   if(unlocked)bonus='<div class="tip">新主题已解锁 · '+unlocked[0]+'</div>';
 }
 persist();
 const t=run.timed?'<div class="points">'+run.s.points+' <small>分</small></div>':won?stars(score):'<div class="emblem">'+icon('undo')+'</div>';
 run.result=run.timed?run.s.points:score;
 let extra=won&&!run.timed?copy((run.hints>1||run.undo?'本次使用了额外帮助，最高两星。':'')+'三星条件 · '+meta.bonus):'';
 if(run.rival)extra='<div class="tip">好友 '+run.rival+(run.timed?' 分':' 星')+'　·　'+(run.result>run.rival?'你领先了！':run.result===run.rival?'打成平手！':'再试一次，追上好友')+'</div>'+extra;
 const next=run.timed?btn('retry','再冲一次','','main'):won&&run.id<15?btn('next','下一案 · '+esc(info(run.id+1).name),'','main'):btn('reroll',won?'换一组样品':'换一组重试','','main');
 heading(run.timed?'反应闪击':won?'委托完成':'鉴定未通过','<section class="result">'+t+'<h2>'+esc(r.msg)+'</h2>'+copy(r.detail)+bonus+extra+'</section>'+next+
  (!run.timed?btn('retry','原题重试'):btn('reroll','换一组题'))+'<div class="row">'+btn('home','委托簿')+btn('share','挑战好友')+'</div>',true);
 if(won){NightAudio.fx('win');confetti();if(score)for(let i=0;i<score;i++)setTimeout(()=>{if(run?.finished)NightAudio.fx('star',i+1)},300+i*220)}
 else NightAudio.fx('fail')
}
function settings(){
 heading('声音与主题','<label class="range">夜班音乐 <b id="vol">'+Math.round(data.music*100)+'%</b><input type="range" min="0" max="100" id="music" value="'+Math.round(data.music*100)+'"></label>'+btn('sfx',data.sfx?'操作音效与环境声 · 开':'操作音效与环境声 · 关')+
  '<h3>实验室主题</h3><div class="palette">'+skins.map(([title,color,n],i)=>btn('skin','<i style="background:'+color+'"></i>'+title+'<small>'+(total()<n?n+' 星解锁':i===data.skin?'已装备':'可装备')+'</small>',i,data.skin===i?'on':'')).join('')+'</div>'+btn('close',run?'回到挑战':'完成','','main'));
 $('#music').oninput=e=>{data.music=+e.target.value/100;$('#vol').textContent=e.target.value+'%';configure();sound();persist()}
}
function medals(){
 const ranks=['见习调查员','样品猎手','反应专家','首席鉴定师','夜班所长'];
 heading('值班档案','<section class="result"><div class="emblem">'+icon('award')+'</div><h2>'+ranks[Math.floor(cleared()/4)]+'</h2>'+copy('已完成 '+cleared()+' / 16　·　最佳星数 '+total()+' / 48')+'</section>'+
 chapters.map((c,i)=>'<div class="record"><b>'+c+'</b><span>'+data.best.slice(i*4,i*4+4).reduce((a,b)=>a+b,0)+' / 12 '+icon('star')+'</span></div>').join('')+copy('反应闪击最高 '+data.score+' 分　·　'+data.streak+' 连击')+btn('settings','查看已解锁主题','','main')+btn('close','返回'))
}
function how(){
 heading('欢迎来值夜班',copy('雨夜，研究所收到一批标签模糊的样品。助手小钴负责记录，你来找出真相。四章可以自由选择。')+
  ['把试剂拖到三瓶盲样上，或选好试剂再点瓶。第二关起还要给三瓶贴签。','按住阀门快速加液，松手暂停。接近目标后用单滴修正，再锁定读数。','自己决定配比、控温和后处理。按底部按钮，交出符合质量要求的主样。','用有限的经费测谱。点峰查看线索，再猜未知物。谱图采用教学近似。'].map((q,i)=>'<div class="clue"><b>'+modes[i]+'</b>　'+q+'</div>').join('')+
  copy('每案最高三星，累积星星解锁主题。点小钴看记录与评分。进度只存在本机，独立于自由实验台。仅供虚拟游戏，不用于真实操作。')+btn('close','明白了','','main'))
}
async function share(){
 const href=new URL('night.html',location.href);
 if(run){href.searchParams.set('case',run.id+1);href.searchParams.set('seed',run.seed);if(run.result)href.searchParams.set('target',run.result)}
 try{
  if(navigator.clipboard){await navigator.clipboard.writeText(href.href);const b=modal.open?modal.querySelector('[data-do=share]'):$('.bottom [data-do=share]');if(b)b.textContent='已复制链接';toast('挑战链接已复制');return}
 }catch{}
 window.prompt('复制这条挑战链接，同一题目比拼成绩',href.href)
}
function execute(k,id){
 if(k==='close')fold();
 if(k==='chapter'){chapter=+id;paintChapters()}
 if(k==='home'){if(run?.timed&&!run.finished&&!modal.open)pause();else lobby()}
 if(k==='case')start(+id);
 if(k==='daily')start(dailyId,'daily',dailySeed);
 if(k==='sprint')start(16);
 if(k==='play'||k==='resume'){const s=data.save;start(s?s.id:nextId(),'normal',s?.seed??mint(),s)}
 if(k==='confirmJob')start(pending.id,pending.mode==='daily'?'confirmedDaily':'confirmed',pending.seed,null,pending.rival);
 if(k==='next')start(run.id+1,'replace');
 if(k==='retry')start(run.id,run.daily?'confirmedDaily':'replace',run.seed,null,run.rival);
 if(k==='reroll')start(run.id,'replace');
 if(k==='hint')clue();
 if(k==='moreHint'){run.hints++;persist();clue()}
 if(k==='undo')undo();
 if(k==='pause')pause();
 if(k==='fit')scene.fit(false);
 if(k==='select'&&run?.k===0)action(id);
 if(k==='journal'){
    if(run.timed){pause();return}
    heading('小钴的记录','<div class="tip">三星条件 · '+esc(meta.bonus)+'</div>'+copy('第一条线索免费，用过撤销或更多线索则最多两星。')+
     copy(info(run.id).desc)+(run.log.length?run.log.slice().reverse().map((m,i)=>'<div class="clue">'+(run.log.length-i)+'　'+esc(m)+'</div>').join(''):copy('点选试剂或操作开始记录。'))+btn('close','回到实验','','main'))
 }
 if(k==='settings')settings();
 if(k==='sfx'){data.sfx=!data.sfx;persist();configure();sound();settings()}
 if(k==='skin'){if(total()<skins[+id][2]){const b=modal.querySelector('.palette [data-id="'+id+'"] small');if(b)b.textContent='还差 '+(skins[+id][2]-total())+' 星';return}data.skin=+id;skin();settings();persist();NightAudio.fx('star',2)}
 if(k==='award')medals();
 if(k==='how')how();
 if(k==='share')share()
}
let suppressed=0;
function stopHold(){clearTimeout(hold);hold=null;$('#tray [data-act=hold]')?.classList.remove('down')}
function targetAt(x,y){
 const stage=$('#stage').getBoundingClientRect();
 if(x<stage.left||x>stage.right||y<stage.top||y>stage.bottom)return '';
 if(run.k!==0)return 'A';
 const bounds=all('#labels button:not([hidden])').map(el=>{const rect=el.getBoundingClientRect();return {id:el.dataset.id,delta:Math.abs(x-rect.left-rect.width/2)}}).sort((a,b)=>a.delta-b.delta);
 return bounds[0]?.id||ABCAt(x,stage)
}
function ABCAt(x,stage){return 'ABC'[Math.min(2,Math.floor(3*(x-stage.left)/stage.width))]}
function dropEnd(){
 if(drag?.ghost)drag.ghost.remove();drag=null;
 all('.dropTarget').forEach(q=>q.classList.remove('dropTarget'))
}
$('#tray').addEventListener('pointerdown',e=>{
 if(!run||freeze||modal.open||e.button!==0||!e.isPrimary)return;
 suppressed=0;
 const btn=e.target.closest('[data-act]');if(!btn||btn.disabled)return;
 const id=btn.dataset.act,q=meta.actions.find(a=>a.id===id);if(!q)return;
 sound();
 if(q.hold){
    e.preventDefault();stopHold();btn.setPointerCapture(e.pointerId);btn.classList.add('down');
    const repeat=()=>{if(!hold||!run||run.finished)return;action(id);if(hold)hold=setTimeout(repeat,meta.gauge?.near?400:145)};
    hold=setTimeout(repeat,330);action(id);suppressed=performance.now()+450;
 }else if(q.reagent){
   btn.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id,ptr:e.pointerId,btn}
 }
});
document.addEventListener('pointermove',e=>{
 if(!drag||drag.ptr!==e.pointerId)return;
 if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return;
 if(!drag.ghost){
   const el=document.createElement('div');el.id='ghost';el.innerHTML=bottle(Desk.get(meta.actions.find(q=>q.id===drag.id).reagent));
   document.body.append(el);drag.ghost=el
 }
 drag.ghost.style.transform='translate('+(e.clientX-30)+'px,'+(e.clientY-73)+'px) rotate(-20deg)';
 const id=targetAt(e.clientX,e.clientY);all('#labels button').forEach(b=>b.classList.toggle('dropTarget',b.dataset.id===id));
});
document.addEventListener('pointerup',e=>{
 if(hold&&e.isPrimary){stopHold();suppressed=performance.now()+420}
 if(!drag||drag.ptr!==e.pointerId)return;
 if(drag.ghost){
   const target=targetAt(e.clientX,e.clientY),id=drag.id;dropEnd();suppressed=performance.now()+350;
   if(target){if(run.k===0){action(id);action(target)}else action(id)}
 }else dropEnd()
});
document.addEventListener('pointercancel',()=>{stopHold();dropEnd()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 sound();
 if(b.hasAttribute('data-act')){
   if(e.detail&&((performance.now()<suppressed&&b.classList.contains('bottleact'))||b.dataset.act==='hold'))return;
   action(b.dataset.act);return
 }
 if(b.dataset.do){Foley.play('click');execute(b.dataset.do,b.dataset.id)}
});
modal.addEventListener('cancel',e=>{e.preventDefault();if(modal.dataset.lock!=='yes')fold()});
window.addEventListener('blur',()=>{stopHold();dropEnd()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run&&!run.finished&&!modal.open)pause()});
function init(){
 for(const [name,k] of Object.entries({home:'back',undo:'undo',hint:'hint',pause:'pause',fit:'fit',settings:'settings'}))$('[data-do='+name+']').innerHTML=icon(k);
 $('#free').innerHTML=icon('back')+'自由实验台';$('.rush .medal').innerHTML=icon('bolt');$('.daily .medal').innerHTML=icon('day');$('#dialogue i').innerHTML=icon('book');
 chapter=(data.save?.id??nextId())>>2;skin();lobby();
 const args=new URLSearchParams(location.search),id=Number(args.get('case'))-1;
 if(Number.isInteger(id)&&id>=0&&id<=16){
   const seed=args.has('seed')?(Number(args.get('seed'))>>>0):mint();
   const target=Number(args.get('target')),rival=Number.isInteger(target)&&target>0&&target<=(id===16?20000:3)?target:0;
   pending={id,seed,mode:'normal',rival};
   heading('收到一份挑战',copy(info(id).name+' · '+info(id).desc)+(rival?'<div class="tip">好友成绩　'+rival+(id===16?' 分':' 星')+'　·　来挑战同一道题</div>':'')+(data.save&&id!==16?copy('开始后会替换当前挑战进度。'):'')+btn('confirmJob','接受挑战','','main')+btn('close','先看看委托簿'))
 }
 if(!saved)toast('浏览器没有开放本地存档，仅本次游玩有效。')
}
init();
})();
