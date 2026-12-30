(()=>{
'use strict';
const D=TycoonDrama;
const page=document.getElementById('showtime');
const speaker=['阿满','阿满','阿满','满总','阿满','阿满','阿满','阿满','阿满','阿满','老板','面馆师傅','阿满','阿满','阿满','阿满','阿满','老板'];
const caption=['','哇！','哈哈哈！','朕！','啊？！','呜哇！','咔嚓！','轰！','我又行了！','喂？','……','加蛋！','救命！','砰！','出发！','自闭中','吸溜！','醒醒！'];
const face=(n,cls='')=>'<span aria-hidden="true" class="cel '+(n>=9?'panelB ':'')+cls+'" style="--x:'+(n%3)*50+'%;--y:'+(Math.floor(n%9/3)*50)+'%"></span>';
const px=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=n=>Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const pl=n=>n==null?'':(n<0?'−':'+')+(n!==0&&Math.abs(n)<.01?'&lt;0.01':fmt(n));
const hue=n=>n==null||n===0?'':n>0?'up':'down';
const polar=n=>n==null||n===0?'neutral':n>0?'positive':'negative';

const sounds={2:new Audio('laugh.mp3'),6:new Audio('snap.mp3')};
const autoKey='coinTycoon_theater_auto';
let pref='full';
try{pref=localStorage.getItem(autoKey)==='small'?'small':'full'}catch{}
let config,episode,frames,index,autoplay,choices,choiceMade,callback,preview,timeout,asideTimer,hiddenPause,currentAudio;
function setPref(){pref=pref==='full'?'small':'full';try{localStorage.setItem(autoKey,pref)}catch{}}
function soundOff(){
 if(currentAudio){currentAudio.pause();currentAudio.currentTime=0;currentAudio=null}
}
function onSound(n){
 soundOff();if(!config.sound())return;
 const a=sounds[n];
 if(a){currentAudio=a;a.volume=n===2?.6:.42;a.play().catch(()=>{});return}
 if([3,14].includes(n))config.beep('got');
 else if([4,7,13].includes(n))config.beep('error');
 else if([0,9,11].includes(n))config.beep('tap');
}
function detail(s){
 if(s.preview)return '剧情试映';
 if(s.live)return '持仓浮动盈亏';
 if(!s.sym)return '本局总盈亏';
 return (Market.symbols.includes(s.sym)?s.sym:'')+' · '+String(s.action).replace(/[^\u4e00-\u9fff×0-9 ]/g,'');
}
function thumb(n){return '<span class="portrait">'+face(n)+'</span>'}
function update(){
 const st=D.state(config.game().d),ep=st.clips[0];
 const b=document.getElementById('showBtn');
 const label=ep?D.name(ep.id):'先看一集';
 const code=[st.mood,label].join();
 if(b.dataset.scene!==code){
   b.dataset.scene=code;
   b.innerHTML=thumb(st.mood)+'<span class="theaterLabel"><b>阿满剧场</b><small>'+label+'</small></span><span class="miniPlay">'+icon('play')+'</span>';
 }
}
function gallery(){
 const st=D.state(config.game().d);
 const real=st.clips.filter(ep=>D.episodes[ep.id]);
 return '<div class="flex playPref"><span>交易剧情</span><button class="mini accent" data-act="switchDrama">'+(pref==='full'?'自动播放':'精简提示')+' · 切换</button></div>'+
  '<p class="hint">'+(pref==='full'?'剧情播放时行情暂停。可以点下一幕、跳过，或切换为精简提示。':'只显示短提示，不打断交易。点下方记录可回放完整剧情。')+'</p>'+
  '<h3>抢先看</h3><div class="trailers">'+[['windfall',3,'赚翻了'],['rage',6,'亏麻了'],['liquidated',7,'爆仓了']].map(([k,n,label])=>'<button data-trailer="'+k+'">'+face(n)+'<b>'+icon('play')+label+'</b></button>').join('')+'</div>'+
  '<div class="flex seasonHead"><h3>本局回放</h3><small>已解锁 '+Object.keys(st.flags).filter(k=>D.episodes[k]).length+' / '+Object.keys(D.episodes).length+' 集</small></div>'+
  (real.length?real.map((ep,i)=>'<button class="rewatch" data-replay="'+i+'">'+thumb(D.face(ep))+'<span><b>'+D.name(ep.id)+'</b><small>'+config.stamp(ep.t)+' · '+detail(ep)+'</small></span><strong class="'+hue(ep.pnl)+'">'+pl(ep.pnl)+'</strong>'+icon('play')+'</button>').join(''):'<p>第一笔成交后，阿满就会给老板打电话。</p>')+
  '<div class="hint">剧情选择只影响后续对白。本局最多保留 60 段回放。</div>';
}
function aside(info){
 clearTimeout(asideTimer);
 const el=document.getElementById('quickScene');
 if(!info){el.hidden=true;return}
 const amount=info.value;
 const quote=info.title||({1:'稳住，先别给老板打电话！',2:'我的私人海滩呢？！',4:'谁把我的钱拿走了？！',5:'这碗面不用加水了……'}[info.frame]);
 el.className=polar(amount);
 el.innerHTML=thumb(info.frame)+'<span><small>'+ (info.title?'阿满剧场':'持仓浮动盈亏')+' <b class="'+hue(amount)+'">'+pl(amount)+(amount!=null?' USDT':'')+'</b></small><b>'+quote+'</b></span>';
 el.hidden=false;
 asideTimer=setTimeout(()=>el.hidden=true,info.title?3000:2400);
}
function fx(n){
 if(px.matches)return '';
 let type=({1:'sparkles',2:'coins',3:'coins',4:'shock',5:'rain',6:'keys',7:'embers',8:'sparkles',11:'sparkles',12:'keys',13:'shock',14:'sparkles',15:'rain',16:'sparkles'})[n];
 if(!type)return '';
 const bits=[];
 for(let i=0;i<(type==='rain'?34:18);i++){
  const loc=(i*37+11)%100,dx=(i%2?1:-1)*(53+(i*29)%200),dy=-42-(i*23)%175,spin=(i%2?1:-1)*(i*97%660+80);
  bits.push('<i style="--loc:'+loc+'%;--lag:'+((i*57)%860)+'ms;--dx:'+dx+'px;--dy:'+dy+'px;--spin:'+spin+'deg;--start:'+((i*47)%95)+'%;--duration:'+(790+(i*133)%750)+'ms">'+(type==='keys'?('QKIBTCSOL↵$!?'.charAt(i%13)):'')+'</i>');
 }
 return '<div class="fx '+type+'" aria-hidden="true">'+bits.join('')+'</div>';
}
function clear(){clearTimeout(timeout);soundOff()}
function leave(cancel=false){
 clear();if(page.open)page.close();
 const done=callback;callback=null;
 if(done&&!cancel)done();
 config.resume();
}
function togglePause(){
 autoplay=!autoplay;
 if(autoplay){if(currentAudio)currentAudio.play().catch(()=>{});waitNext()}
 else {clearTimeout(timeout);currentAudio?.pause()}
 const p=document.getElementById('stagePlay');
 if(p){p.innerHTML=icon(autoplay?'pause':'play');p.setAttribute('aria-label',autoplay?'暂停剧情':'继续剧情')}
 page.classList.toggle('manually',!autoplay);
}
function waiting(){return !choiceMade&&index===frames.length-1&&choices}
function next(){if(index>=frames.length-1)leave();else{index++;drawFrame()}}
function waitNext(){
 clearTimeout(timeout);
 if(!autoplay)return;
 const delay=waiting()?7000:Math.max(2450,frames[index][1].length*112+820);
 const rail=page.querySelector('.timing .now i');
 if(rail){rail.style.animation='none';rail.getBoundingClientRect();rail.style.animation='elapse '+delay+'ms linear forwards'}
 timeout=setTimeout(next,delay);
}
function drawFrame(){
 clear();
 const [n,line,action,who]=frames[index],end=index===frames.length-1;
 const results=episode.pnl!=null?'<b class="'+hue(episode.pnl)+'">'+pl(episode.pnl)+' USDT</b>':'';
 const branch=waiting();
 const count=frames.length;
 page.className=polar(episode.pnl)+(autoplay?'':' manually');
 page.innerHTML='<div class="stageTop"><span>'+icon('candles')+'阿满剧场</span><strong>'+D.name(episode.id)+'</strong><button class="ico" data-film="sound" aria-label="剧情音效">'+icon(config.sound()?'sound':'mute')+'</button><button class="ico" data-film="play" id="stagePlay" aria-label="'+(autoplay?'暂停剧情':'继续剧情')+'">'+icon(autoplay?'pause':'play')+'</button><button class="skipFilm" data-film="skip">跳过</button></div>'+
   '<div class="timing" aria-hidden="true">'+frames.map((v,j)=>'<span class="'+(j<index?'past':j===index?'now':'')+'"><i></i></span>').join('')+'</div>'+
   '<div class="frame f'+n+'" data-film="frame">'+face(n,'sceneArt')+fx(n)+(caption[n]?'<span class="burst" aria-hidden="true">'+caption[n]+'</span>':'')+'</div>'+
   '<div class="dialogue"><div class="stampLine"><span class="cast">'+(who||speaker[n])+'</span><span>'+detail(episode)+'</span>'+results+'</div>'+
   '<div aria-live="polite"><strong class="line">'+line+'</strong><div class="actionText">'+action+'</div></div>'+
   '<div class="filmFoot">'+(branch?choices.map(([text],i)=>'<button class="decision" data-film="choose'+i+'">'+text+'</button>').join(''):
     '<span class="hint">'+(preview?'试映 · 不计入本局':config.stamp(episode.t))+'　'+(index+1)+' / '+count+'</span><button class="forwardFilm" data-film="next">'+(end?(preview?'返回剧场':config.game().d.done&&!config.modal.open?'查看结算':config.modal.open?'返回剧场':'继续游戏'):'下一幕')+icon(end?'check':'next')+'</button>')+
   '</div></div>';
 if(!page.open)page.showModal();
 page.querySelector('.skipFilm').focus({preventScroll:true});
 onSound(n);waitNext();
}
function launch(ep,kind='game',done){
 if(!ep||!D.episodes[ep.id])return;
 config.stop();aside(null);
 episode=ep;frames=[...D.episodes[ep.id].beats];index=0;callback=done;preview=kind==='trailer';choiceMade=false;
 choices=kind==='replay'?null:D.episodes[ep.id].options;
 const branch=D.episodes[ep.id].options?.[ep.choice];
 if(kind==='replay'&&branch)frames.push(branch[2]);
 if(!preview&&Market.symbols.includes(ep.sym)&&frames[0][0]!==17&&ep.id==='phone')frames[0]=[9,'老板！'+ep.sym+' 这单一赚，我就辞职！',frames[0][2]];
 if(ep.boost)frames.push(...D.episodes.rocket.beats);
 if(ep.crash)frames.unshift(...D.episodes.liquidated.beats.slice(1));
 autoplay=true;hiddenPause=false;
 drawFrame();
}
function handle(trades){
 const {episode:ep,aside:small}=D.scan(config.game(),trades);
 if(ep){
  update();
  if(pref==='full'){
    launch(ep,'game',config.game().d.done?config.result:null);
    return true;
  }
  if(!config.game().d.done)aside({frame:D.face(ep),title:D.name(ep.id),value:ep.pnl});
 }else if(small){aside(small);update()}
 return false;
}
page.addEventListener('click',event=>{
 event.stopPropagation();
 const key=event.target.closest('[data-film]')?.dataset.film;
 if(key==='sound'){config.toggleSound();if(!config.sound())soundOff();page.querySelector('[data-film="sound"]').innerHTML=icon(config.sound()?'sound':'mute')}
 else if(key==='skip')leave();
 else if(key==='play')togglePause();
 else if(key==='next'||(key==='frame'&&!waiting()))next();
 else if(key?.startsWith('choose')&&waiting()){
    const i=Number(key.slice(-1));
    if(!preview){D.pick(config.game().d,episode,i);update();config.save()}
    frames.push(choices[i][2]);choiceMade=true;next();
 }
});
page.addEventListener('cancel',e=>{e.preventDefault();leave()});
page.addEventListener('keydown',e=>{
 e.stopPropagation();
 if(e.key==='ArrowRight'&&!waiting()){e.preventDefault();next()}
 if(e.code==='Space'){e.preventDefault();togglePause()}
});
document.addEventListener('visibilitychange',()=>{
 if(!page.open)return;
 if(document.hidden&&autoplay){hiddenPause=true;togglePause()}
 else if(!document.hidden&&hiddenPause){hiddenPause=false;togglePause()}
});
window.Theater={init(c){config=c;update()},handle,update,gallery,setPref,
 get full(){return pref==='full'},get open(){return page.open},
 reset(){if(page.open)leave(true);aside(null);update()},
 replay(i){launch(D.state(config.game().d).clips[i],'replay')},
 trailer(id){launch({id,preview:true},'trailer')}};
})();
