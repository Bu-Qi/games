'use strict';
const $=q=>document.querySelector(q), app=$('#app'),modal=$('#modal'),song=$('#song');
const icons={
play:'<path fill="currentColor" stroke-width="1.2" d="M6 4 Q6 2.7 7.4 3.5L20 11.2Q21.5 12 20 12.8L7.4 20.5Q6 21.3 6 20Z"/>',
chapters:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4M7 12h10"/>',
ends:'<path d="M8 3h8v7a4 4 0 0 1-8 0ZM8 5H3v2a5 5 0 0 0 5 5M16 5h5v2a5 5 0 0 1-5 5M12 14v4M9 18h6l2 3H7Z"/>',
guide:'<path d="M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14"/>',
sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
mute:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6"/>',
gear:'<path d="m9.7 2-.6 2.4-2 .98-2.45-.66L2.4 8.6 4.2 10.4v3.2l-1.8 1.8 2.25 3.88 2.45-.66 2 .98.6 2.4h4.6l.6-2.4 2-.98 2.45.66 2.25-3.88-1.8-1.8v-3.2l1.8-1.8-2.25-3.88-2.45.66-2-.98L14.3 2Z"/><circle cx="12" cy="12" r="3.5"/>',
people:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2m0-17a4 4 0 0 1 0 8m2 3q4 0 4 6"/>',
file:'<path d="M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/><path d="m2 10 20 0"/>',
eye:'<path d="M1.5 12Q12-3 22.5 12 12 27 1.5 12Z"/><circle cx="12" cy="12" r="3"/>',
x:'<path d="m6 6 12 12M6 18 18 6"/>',home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
wallet:'<path d="M5 6h15v14H5q-2 0-2-2V6q0-1 2-1l12-3v4"/><path d="M21 11h-6v5h6Z"/>',
heart:'<path fill="currentColor" d="M12 21 3.5 12C-2 5.8 6 0 12 6.2 18 0 26 5.8 20.5 12Z"/>',
pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
history:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2"/>',
back:'<path d="M4 4v16M20 5 9 12l11 7Z"/>',
check:'<path d="m4 13 5 5L20 6"/>',
fullscreen:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
pen:'<path d="M4 16 17 3l4 4L8 20l-5 1Zm10-10 4 4"/>',
music:'<path d="M9 17V4l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>'
};
function I(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" class="'+k+'">'+icons[k]+'</svg>'}
const act=(k,text,cls='btn',attrs='')=>'<button type="button" class="'+cls+'" data-act="'+k+'" '+attrs+'>'+text+'</button>';
const round=(k,icon,title)=>act(k,I(icon),'round','aria-label="'+title+'" title="'+title+'"');
const tr=(k,icon,text,cls='')=>act(k,I(icon)+text,'textbtn '+cls);
const money=v=>'¥'+v.toLocaleString('en-US'), serial=i=>String(i).padStart(2,'0');
const read=(val,s=run)=>typeof val==='function'?val(s):val;
const key='heart-trap.zh.1';
let db={films:{},autoplay:true,filmMuted:false,sound:true,volume:36,large:false,still:false,archive:{},runs:{},last:null},saved=true;
try{let local=JSON.parse(localStorage.getItem(key)||'null');if(local&&local.archive&&local.runs)Object.assign(db,local)}catch(e){saved=false}
let run=null,menu='home',currentPic='lin',noteTimer,confirmFn,returnTo,audioReady=false,selected=-1;
const secretCount=()=>['a','b','c'].filter(k=>db.archive[k+'E3']).length;
const ch=k=>chapters.find(c=>c.id===k)||{id:'x',name:'许橙',title:'红线尽头',pic:'c3'};
const progress=k=>Object.keys(db.archive).filter(e=>e[0]===k).length;
const chapNO=k=>k==='x'?'隐藏终章':'第'+('一二三'['abc'.indexOf(k)])+'章';
const chapter=()=>ch(run.id[0]);
const completed=()=>Object.keys(db.archive).length;
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{saved=false}}
function notify(t){clearTimeout(noteTimer);let el=$('#tip');el.textContent=t;el.className='show';noteTimer=setTimeout(()=>el.className='',2700)}
function settingsApply(){document.documentElement.classList.toggle('large',db.large);document.documentElement.classList.toggle('still',db.still);song.volume=db.volume/100}
function music(){if(Cinema.active()||!db.sound||document.hidden){song.pause();return}if(audioReady&&song.paused)song.play().catch(()=>{})}
function soundButton(){return round('sound',db.sound?'sound':'mute',db.sound?'关闭音乐':'开启音乐')}
function toggleSound(){db.sound=!db.sound;if(db.sound&&!db.volume)db.volume=36;settingsApply();music();save();document.querySelectorAll('[data-act="sound"]').forEach(b=>b.outerHTML=soundButton())}
document.addEventListener('visibilitychange',music);
function setPhoto(pic,cover=false){
 let el=$('#photos').lastElementChild;
 const cls='photograph'+(cover?' cover':pic==='lin'?' hero':'');
 const positions={lin:76,b2:61,b3:59,d0:55,d2:51,c0:61,c1:56,a0:50,a1:48,a2:54,a3:54};
 const pos=positions[pic]||50;
 if(currentPic===pic){el.className=cls+" loaded";el.style.setProperty('--x',pos+'%');return}
 let photo=new Image();photo.alt='';photo.className=cls;photo.src=pic+'.webp';photo.style.setProperty('--x',pos+'%');photo.style.setProperty('--y',pic==='a1'?'17%':'31%');$('#photos').append(photo);
 photo.onload=()=>{photo.classList.add('loaded');setTimeout(()=>el.remove(),650)};if(photo.complete&&photo.naturalWidth)photo.onload();currentPic=pic;
}
const wave='<svg viewBox="0 0 172 37" aria-hidden="true"><path d="M1 18.5H86l6-6 7 13 8-24 9 34 7-21 5 7 3-3H171"/></svg>';
function home(){
 dismiss();run=null;menu='home';document.body.className='';selected=-1;setPhoto('lin',true);$('#tip').className='';
 const active=db.runs[db.last],resume=active&&scenes[active.id];
 app.innerHTML='<header class="spread"><div class="brand row"><img src="pulse.svg" alt="">情感反诈互动剧</div><div class="controls row">'+soundButton()+round('settings','gear','游戏设置')+'</div></header>'+
 '<section class="mainmenu"><h1><img src="mark.svg" class="logotype" alt="心动暗局"></h1><div class="en" lang="en">'+wave+'HEART TRAP'+wave+'</div>'+
 '<p class="tag">当爱意明码标价，你还敢相信谁？</p><div class="actions">'+act('begin',I('play')+(resume?'继续游戏':'开始游戏'),'mainBtn hot')+act('chapters',I('chapters')+'章节选择','mainBtn')+'</div>'+Night.landing()+'</section>'+
 '<footer class="homeFoot spread"><div class="row footlinks">'+tr('gallery','ends','结局图鉴 <small>'+completed()+' / 13</small>')+'<div class="line"></div>'+tr('films','play','剧情短剧')+'<div class="line"></div>'+tr('guide','guide','玩法说明','homeHelp')+'</div>'+act('cast','<span class="faces">'+chapters.map(c=>'<img alt="" src="'+c.portrait+'.webp">').join('')+'</span><svg style="display:none" viewBox="0 0 24 24">'+icons.people+'</svg>人物档案','textbtn castBtn')+'</footer>';
 window.scrollTo(0,0);
}
function persist(){const k=run.id[0];db.last=k;db.runs[k]=run;save()}
function begin(k,reset=false){
 if(!'abcx'.includes(k)||k==='x'&&secretCount()<3)return;
 if(reset||!db.runs[k]||!scenes[db.runs[k].id]){
   run={id:k+'0',clues:k==='x'?['sig','code','leak']:[],bond:50,cash:30000,spent:0,history:[]};
 }else run=db.runs[k];
 persist();render();if(!saved)notify('浏览器未开放存储，本次进度仅在当前页面保留。');
}
function render(playNew=true){
 dismiss();selected=-1;menu='play';document.body.className='playing';$('#tip').className='';
 const k=run.id[0],node=scenes[run.id],end=endings[run.id];
 setPhoto(node?node.pic:end[2]);
 const hud='<header class="spread"><div class="row hudL">'+round('pause','menu','游戏菜单')+'<div><small>'+chapNO(k)+'</small><h2>'+ch(k).title+'</h2></div></div><div class="row hudR">'+
 (k==='x'?'':act('journal:2','<span class="row">'+I('wallet')+money(run.cash)+'</span><span class="row">'+I('heart')+run.bond+'</span>','status row','aria-label="模拟余额 '+money(run.cash)+'，亲密度 '+run.bond+'，查看账本"'))+soundButton()+'</div></header>';
 const foot='<footer class="playFoot">'+act('undo',I('back')+'上一步','textbtn back',run.history.length?'':'disabled')+tr('journal:1','history','回看')+tr('journal:0','file','线索簿 <b class="count">'+run.clues.length+'</b>','case')+'</footer>';
 app.innerHTML=hud+'<section aria-live="polite" class="stage'+(end?' final':'')+'">'+(node?showScene(node):endingHTML(run.id,true))+'</section>'+foot;
 window.scrollTo(0,0);preload(node);Cinema.onScene(run.id,playNew);
}
function preload(n){
 if(!n)return;
 const ids=(read(n.opts)||[]).map(o=>o.to);
 if(n.doc)ids.push(docs[n.doc].next);
 if(n.proof)ids.push(n.proof.win,n.proof.lose);
 new Set(ids).forEach(id=>{const pic=scenes[id]?.pic||endings[id]?.[2];if(pic){let im=new Image();im.src=pic+'.webp'}});
}
function showScene(n){
 let s='<div class="when">'+I('pin')+n.loc+(n.at?'<time>'+n.at+'</time>':'')+Cinema.replay(run.id)+'</div>';
 if(n.doc)return s+docScreen(n.doc);
 s+='<p class="narr">'+read(n.desc)+'</p><div class="name">'+(n.who||chapter().name)+'</div>';
 if(n.chat)s+='<div class="chat">'+[...n.chat,read(n.line)].map(l=>'<p>'+l+'</p>').join('')+'</div>';
 else s+='<p class="quote">“'+read(n.line)+'”</p>';
 if(n.proof){
  s+='<h3 class="question">'+n.proof.title+'</h3><div class="proofs">'+run.clues.map(c=>act('evidence:'+c,I('file')+clues[c][0],'opt')).join('')+'</div>'+act('skipProof','暂不出示证据','textbtn');
 }else{
  s+='<div class="opts">'+read(n.opts).map((o,i)=>act('pick:'+i,'<i>'+String.fromCharCode(65+i)+'</i><span>'+o.text+'</span>'+(o.pay?'<span class="fee">−'+money(o.pay)+'</span>':''),'opt'+(o.pay?' give':''),o.pay>run.cash?'disabled':'')).join('')+'</div>';
 }return s;
}
function docScreen(k){
 const d=docs[k];return '<p class="narr">'+d.context+'</p><h3 class="question">'+d.title+'</h3><div class="sheet"><div class="spread"><b>'+d.kind+'</b><small>'+d.no+'</small></div>'+
 d.rows.map(([l,r],i)=>act('doc:'+i,'<span>'+l+'</span><b>'+r+'</b>','docrow')).join('')+'</div><div class="hint" id="hint" role="status">点选单据中的一行进行核实</div><div id="docActions">'+act('docSkip','先收起来','textbtn docnext')+'</div>'
}
function inspect(i){
 let k=scenes[run.id].doc,d=docs[k],ok=d.correct===i;
 selected=i;document.querySelectorAll('.docrow').forEach((b,index)=>b.className='docrow'+(i===index?ok?' good':' bad':''));
 $('#hint').textContent=d.hints[i]+(ok?d.after:' 再找找看。');
 $('#docActions').innerHTML=ok?act('take',I('file')+'收录线索 · '+clues[d.clue][0],'btn red docnext'):act('docSkip','先收起来','textbtn docnext');
}
function advance(o){
 const n=scenes[run.id];if(!n||!o||o.pay>run.cash||!(scenes[o.to]||endings[o.to]))return;
 const {history,...old}=run,bonus=o.clue&&!has(run,o.clue),fee=o.pay||0;
 run={...old,id:o.to,clues:bonus?[...old.clues,o.clue]:old.clues,bond:Math.min(100,Math.max(0,run.bond+(o.bond||0))),cash:run.cash-fee,spent:run.spent+fee,
 history:[...history,{at:old,choice:o.text,pay:fee,gain:bonus?o.clue:null}]};
 if(endings[o.to]){
  const prev=db.archive[o.to];db.archive[o.to]={times:(prev?.times||0)+1,spent:run.spent,clues:run.clues.length};
 }
 persist();render();
 if(!endings[o.to]){
  let info=[bonus?'线索入册 · '+clues[o.clue][0]:'',fee?'模拟支出 −'+money(fee):'',run.bond!==old.bond?'亲密度 '+(run.bond>old.bond?'+':'')+(run.bond-old.bond):''].filter(Boolean);
  if(info.length)notify(info.join('　'));
 }
}
function undo(){if(!run?.history.length)return;let h=run.history.slice(),last=h.pop();run={...last.at,history:h};persist();render(false);notify('已回到上一个选择')}
function pick(i){
 const o=read(scenes[run.id].opts)[i];
 if(!o)return;
 if(o.pay)ask('确认剧情选择','<span class="warn">游戏模拟转账</span><p>'+o.text+'</p><div class="bigbill">− '+money(o.pay)+'</div><p>模拟余额将从 '+money(run.cash)+' 变为 '+money(run.cash-o.pay)+'。此操作不会产生真实扣款。</p>','确认转账',()=>advance(o));
 else advance(o)
}
function evidence(k){const p=scenes[run.id].proof;
 ask('出示证据','<h3>'+clues[k][0]+'</h3><p style="margin:13px 0">'+clues[k][1]+'</p><p>'+p.title+'<br>这次只能递交一份。</p>','确认出示',()=>advance(O('出示「'+clues[k][0]+'」',k===p.key&&(!p.requires||has(run,p.requires))?p.win:p.lose)))
}
function endingHTML(id,live){
 const [title,type,pic,desc,analysis,tip]=endings[id],k=id[0],rec=db.archive[id],idx=Object.keys(endings).indexOf(id)+1;
 let out='<div class="endtag"><b>'+type+'</b>结局 '+serial(idx)+' / 13'+(live?Cinema.replay(id):'')+'</div><h2 class="endtitle">'+title+'</h2><p class="narr">'+desc+'</p>'+
 '<div class="review"><b>结局复盘</b><p>'+analysis+'</p><p class="em">'+tip+'</p></div>';
 if(k!=='x')out+='<div class="row stats"><span>模拟支出<b>'+money(live?run.spent:rec.spent)+'</b></span><span>线索<b>'+(live?run.clues.length:rec.clues)+'</b></span><span>已解锁<b>'+completed()+'/13</b></span></div>';
 if(!live)return out;
 const next=secretCount()===3&&!db.archive.xE0&&k!=='x'?'x':k==='a'?'b':k==='b'?'c':null;
 out+='<div class="buttons">'+(next?act('start:'+next,I('play')+(next==='x'?'进入隐藏终章':'下一章'),'btn red'):act('chapters',I('chapters')+'章节选择','btn red'))+act('reset:'+k,'重玩本章')+act('gallery','结局图鉴')+'</div>'+(k!=='x'?act('night:'+k,'观看'+ch(k).name+'的深夜番外　18+','textbtn watchNight'):'');return out
}
function panel(title,body,wide=false,back=null){
 returnTo=back;
 modal.className=wide?'wide':'';modal.innerHTML='<div class="panelHead spread"><h2 id="paneltitle">'+title+'</h2>'+round('close','x','关闭')+'</div><section class="panelBody">'+body+'</section>';
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function dismiss(){if(modal.open)modal.close();confirmFn=null;returnTo=null}
function closePanel(){let back=returnTo;if(back)back();else dismiss()}
function ask(title,body,ok,fn,back=null){confirmFn=fn;panel(title,body+'<div class="buttons">'+act('close','再想想')+act('confirm',ok,'btn red')+'</div>',false,back)}
function chaptersPanel(cast=false){
 const all=chapters.map((c,i)=>{
  const have=db.runs[c.id],status=have&&scenes[have.id]?'继续剧情':progress(c.id)?'重温剧情':'进入剧情';
  return act((cast?'profile:':'start:')+c.id,'<img src="'+c.portrait+'.webp" alt=""><div class="info"><small>'+(cast?c.age+' 岁 · '+c.role:chapNO(c.id)+'　/　'+c.name)+'</small><h3>'+(cast?c.name:c.title)+'</h3><p>'+c.intro+'</p><b>'+(cast?'查看档案':status+'　·　结局 '+progress(c.id)+'/4')+'</b></div>','episode')
 }).join('');
 panel(cast?'人物档案':'章节选择','<div class="episodes">'+all+'</div>'+(cast?'':secretButton())+'<small class="bottom">'+(cast?'人物及其经历均为虚构。':'各章独立存档。集齐三章的「破局」档案，即可进入隐藏终章。')+'</small>',true);
}
function secretButton(){const n=secretCount();return act(n===3?'start:x':'keys','<span>'+I(n===3?'play':'lock')+'隐藏终章'+(n===3?' · 红线尽头':'')+'</span><small>关键档案　'+n+' / 3</small>','secret')}
function showKeys(){const from=$('#paneltitle').textContent;panel('关键档案',chapters.map(c=>item(db.archive[c.id+'E3']?'check':'lock',c.name+' · '+(db.archive[c.id+'E3']?'已归档':'未归档'),db.archive[c.id+'E3']?endings[c.id+'E3'][5]:c.goal)).join(''),false,from.startsWith('结局')?gallery:chaptersPanel)}
function profile(k){let c=ch(k);panel(c.name,'<img class="preview" src="'+c.portrait+'.webp" alt="'+c.name+'"><h3>'+c.age+' 岁 · '+c.role+'</h3>'+item('chapters',c.title,c.intro)+item('search','待解的疑问',c.goal)+'<div class="buttons">'+act('close','其他人物')+act('start:'+k,I('play')+'进入剧情','btn red')+'</div>',false,()=>chaptersPanel(true))}
function gallery(){
 const groups=chapters.map(c=>'<h3>'+c.title+'</h3><div class="group">'+Object.keys(endings).filter(id=>id[0]===c.id).map(badge).join('')+'</div>').join('');
 panel('结局图鉴　'+completed()+' / 13',groups+(db.archive.xE0?badge('xE0'):'')+secretButton(),true);
}
function badge(id){const [title,t,pic]=endings[id],i=serial(Object.keys(endings).indexOf(id)+1),own=db.archive[id];
 return own?act('read:'+id,'<img src="'+pic+'.webp" alt=""><span><small>'+i+'　'+t+'</small>'+title+'</span>','badge'):'<div class="badge locked"><div class="hiddenpic">'+I('lock')+'</div><span><small>'+i+'　'+t+'</small>未解锁</span></div>'
}
function item(icon,title,desc){return '<div class="item"><b>'+I(icon)+title+'</b><p>'+desc+'</p></div>'}
function guide(){panel('玩法说明',
 item('play','选一句你会说的话','每次选择都会推进剧情。红心表示当前亲密度，高亲密度也可能让你更难识破谎言。')+
 item('wallet','花的是模拟余额','每章从 ¥30,000 开始，付款前会再次确认。所有选择都在游戏内完成，不会接入真实支付。')+
 item('search','亲自查证','遇到单据或会话时，点选最可疑的一行。线索会收入线索簿，关键时刻可选择一份证据出示。')+
 item('history','试试另一种选择','点「上一步」可以回退，已收录的结局会保留。进度保存在当前浏览器，每章独立。集齐三份破局档案即可解锁隐藏终章。')+
 '<div class="buttons">'+act('close','知道了','btn red grow')+'</div>',false,run?pause:null)}
function journal(tab=0){
 const tabs=['线索簿','剧情回看','账本'];let body='<div class="tabs">'+tabs.map((v,i)=>act('journal:'+i,v,i===tab?'on':'')).join('')+'</div>';
 if(tab===0)body+=run.clues.length?run.clues.map(k=>item('file',...clues[k])).join(''):'<p>还没发现线索。仔细留意对话和单据中的细节。</p>';
 if(tab===1)body+=run.history.length?run.history.slice().reverse().map(h=>{
  const n=scenes[h.at.id],s=h.at;
  return '<div class="item ledger"><b>'+n.loc+'　<time>'+(n.at||'')+'</time></b><p>'+(n.doc?docs[n.doc].context:read(n.desc,s)+' '+(n.chat||[]).join(' ')+' “'+read(n.line,s)+'”')+'</p><p class="trace">'+h.choice+'</p></div>'
 }).join(''):'<p>这是本章的第一个场景。做出选择后，你可以在这里回看对话。</p>';
 if(tab===2)body+='<p>剩余模拟余额</p><div class="bigbill">'+money(run.cash)+'</div>'+item('wallet','本章起始金额',money(30000))+(run.history.filter(h=>h.pay).map(h=>item('wallet',h.choice,'− '+money(h.pay))).join('')||'<p>尚无支出</p>')+item('heart','当前亲密度　'+run.bond+' / 100','亲密度会影响对话，无法证明对方说的是真话。');
 panel('本章记录',body)
}
function settings(){
 const toggle=(id,label,icon,checked)=>'<div class="setting"><span>'+I(icon)+label+'</span>'+act('toggle:'+id,'','switch','role="switch" aria-label="'+label+'" aria-checked="'+checked+'"')+'</div>';
 panel('游戏设置',toggle('autoplay','自动播放剧情短剧','chapters',db.autoplay)+toggle('sound','背景音乐','sound',db.sound)+'<label class="setting"><span>'+I('music')+'音乐音量</span><input type="range" min="0" max="100" value="'+db.volume+'" aria-label="音乐音量"></label>'+toggle('large','大号正文','guide',db.large)+toggle('still','减少动态效果','eye',db.still)+(document.fullscreenEnabled?'<div class="setting"><span>'+I('fullscreen')+'全屏模式</span>'+act('full',document.fullscreenElement?'退出全屏':'进入全屏')+'</div>':'') + tr('guide','guide','玩法说明','helpLink')+'<small class="bottom">《心动暗局》 · 原创互动剧情<br>本故事纯属虚构，游戏内金额均为模拟。</small>',false,run?pause:null)
}
function pause(){panel('游戏菜单','<p>'+chapNO(run.id[0])+' · '+chapter().title+'　'+(saved?'进度已自动保存':'仅保留本次进度')+'</p><div class="opts">'+
 [['close','play','继续游戏'],['films','play','剧情短剧'],['night','heart','深夜番外 · 18+'],['chapters','chapters','章节选择'],['again','history','重玩本章'],['settings','gear','游戏设置'],['guide','guide','玩法说明'],['home','home','返回主界面']].map(([k,i,t])=>act(k,I(i)+t,'opt')).join('')+'</div>')}
function handle(k,p){
 switch(k){
 case 'close':closePanel();break;
 case 'home':home();break;
 case 'films':Cinema.library();break;
 case 'marathon':Cinema.marathon();break;
 case 'prefFPS':Cinema.prefer(Number(p));break;
 case 'night':Night.open(p);break;
 case 'admit':Night.enter();break;
 case 'nchoose':Night.choose(+p);break;
 case 'nstart':Night.start(p);break;
 case 'nshelf':Night.shelf();break;
 case 'nback':Night.back();break;
 case 'nexit':Night.exit();break;
 case 'nreplay':Night.play();break;
 case 'screen':Cinema.open(p,true);break;
 case 'replay':Cinema.open(p,false);break;
 case 'begin':{const r=db.runs[db.last];if(r&&scenes[r.id])begin(db.last);else if(secretCount()===3&&!db.archive.xE0)begin('x');else begin(chapters.find(c=>!progress(c.id))?.id||'a');break}
 case 'chapters':chaptersPanel();break;
 case 'cast':chaptersPanel(true);break;
 case 'profile':profile(p);break;
 case 'keys':showKeys();break;
 case 'start':begin(p);break;
 case 'reset':begin(p,true);break;
 case 'again':ask('重玩本章','<p>本章将从头开始，已解锁的结局和关键档案都会保留。</p>','重新开始',()=>begin(run.id[0],true),pause);break;
 case 'gallery':gallery();break;
 case 'read':panel('结局回看','<img class="preview" src="'+endings[p][2]+'.webp" alt="">'+endingHTML(p,false)+'<div class="buttons">'+act('close','返回图鉴')+act('start:'+p[0],'进入本章','btn red')+'</div>',false,gallery);break;
 case 'sound':toggleSound();break;
 case 'toggle':if(p==='sound')toggleSound();else{db[p]=!db[p];settingsApply();save()}settings();break;
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(settings).catch(()=>{dismiss();notify('当前浏览器不支持全屏模式')});break;
 case 'settings':settings();break;
 case 'guide':guide();break;
 case 'journal':journal(+p);break;
 case 'undo':undo();break;
 case 'pause':pause();break;
 case 'pick':pick(+p);break;
 case 'doc':inspect(+p);break;
 case 'docSkip':{let d=docs[scenes[run.id].doc];advance(O('收起材料，暂不核实',d.next));break}
 case 'take':{let d=docs[scenes[run.id].doc];if(selected===d.correct)advance(O('核实「'+d.rows[selected][0]+'」',d.next,{clue:d.clue}));break}
 case 'evidence':evidence(p);break;
 case 'skipProof':advance(O('暂不出示证据',scenes[run.id].proof.lose));break;
 case 'confirm':{const fn=confirmFn;dismiss();if(fn)fn();break}
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-act]');if(!btn||btn.disabled||modal.open&&!modal.contains(btn))return;
 const [k,p]=btn.dataset.act.split(':');audioReady=true;if(k!=='sound')music();handle(k,p)
});
modal.addEventListener('input',e=>{if(e.target.type==='range'){db.volume=+e.target.value;db.sound=db.volume>0;song.volume=db.volume/100;music();save();const sw=$('[data-act="toggle:sound"]');if(sw)sw.setAttribute('aria-checked',db.sound);document.querySelectorAll('[data-act="sound"]').forEach(b=>b.outerHTML=soundButton())}});
modal.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}});
document.addEventListener('keydown',e=>{if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||modal.open||Cinema.active())return;if(Night.active()){Night.key(e);return}if(e.key==='Escape'&&run){pause();return}
 if(run&&/^[1234]$/.test(e.key)){let btn=app.querySelectorAll('.opts .opt, .docrow, .proofs .opt')[Number(e.key)-1];btn?.click()}
});
for(let i=0;i<31;i++){let dot=document.createElement('i');dot.style.cssText='left:'+Math.random()*61+'%;animation-delay:-'+Math.random()*24+'s;animation-duration:'+(9+Math.random()*13)+'s;scale:'+(0.4+Math.random()*1.1);$('#embers').append(dot)}
settingsApply();home();
if(location.hash==='#films')Cinema.library();
else if(location.hash==='#night')Night.open();
else if(location.hash==='#lamplight')Night.open('lamplight');
