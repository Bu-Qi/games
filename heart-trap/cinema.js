/* Short films are local assets. The scene stays saved while a film plays. */
const Cinema=(()=>{
 const reel={
  a5:['备注是 8','林晚','linTable',12,''],
  a9:['十点还有一位','林晚','linCall',10,''],
  b4:['最后一页','沈知遥','shenSign',10,''],
  b12:['合伙人的名字','沈知遥','shenGlass',11,''],
  c1:['袖口那朵花','许橙','chengPhoto',12,''],
  c8:['底片放你那儿','许橙','chengDusk',12,''],
  a0:['雨夜来客','林晚','lin',12,''],
  a4:['纪念日快乐','林晚','a0',9,'陪林晚走进酒廊'],
  b0:['那面墙','沈知遥','d2',8,''],
  b9:['最后五分钟','沈知遥','b3',8,'经历画廊的定金风波'],
  c0:['没带手机的人','许橙','c0',13,''],
  c6:['第三盏灯','许橙','c1',11,'核对消息后前往老桥'],
  cE2:['只洗两份','许橙','c1',10,'达成「第二杯咖啡」结局'],
  x1:['那间画廊','林晚','a3',11,'在隐藏终章，听她把话说完']
 };
 const frame=document.getElementById('cinema');
 const rates=[1,1.15,1.25,1.5];
 let playing=null,openedFromShelf=false,delayId,video,playBtn,soundBtn,slider,timeText,cover,buffer;
 const entry=k=>reel[k]&&(!reel[k][4]||db.films[k]||db.archive[k]||Object.values(db.runs).some(r=>r.id===k||r.history?.some(h=>h.at.id===k)));
 const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path fill="currentColor" d="M10 9v6l5-3Z"/></svg>';
 const arrivals=['a5','a9','b4','b12','c1','c8'];
 let resumeShelf=0;
 const fpsChoice=()=>db.filmFps===120?120:60;
 function rateButtons(){
  const rate=fpsChoice();
  return [60,120].map(f=>act('prefFPS:'+f,f+' 帧','prefFPS','aria-pressed="'+(f===rate)+'"')).join('');
 }
 function prefer(n){
  if((n!==60&&n!==120)||playing)return;
  db.filmFps=n;save();
  for(const b of document.querySelectorAll('.prefFPS'))b.setAttribute('aria-pressed',String(b.dataset.act==='prefFPS:'+n));
 }
 function library(restore=false){
  const card=k=>{
    const [title,name,pic,sec,hint]=reel[k],ready=entry(k);
    const text='<div class="thumb"><img loading="lazy" alt="" src="'+pic+'.webp">'+I(ready?'play':'lock')+'<small>0:'+serial(sec)+'</small></div><div class="filmInfo"><span>'+name+'　·　'+(k==='x1'?'终章':chapNO(k[0]))+'</span><strong>'+(ready?title:'未解锁')+'</strong>'+(ready?'':'<p>'+hint+'</p>')+'</div>';
    return ready?act('screen:'+k,text,'filmcard'):'<div class="filmcard lockedFilm">'+text+'</div>'
  };
  panel('剧情短剧',
    '<div class="movieSettings"><div><b>播放帧率</b><small>高刷屏可选 120 帧</small></div><div class="chooseFPS" role="group" aria-label="选择视频帧率">'+rateButtons()+'</div></div>'+
    '<div class="premiereTitle"><h3>短剧精选</h3>'+act('marathon',I('play')+'连播 6 段','marathon')+'</div>'+
    '<div class="film-intro">约 1 分钟，观看不影响存档。'+(rates.includes(db.filmRate)&&db.filmRate!==1?'<button type="button" class="restoreTempo" style="color:#f5c4a9;padding:8px 0;text-decoration:underline">当前 '+db.filmRate+'×，恢复原速</button>':'')+'</div>'+
    '<div class="filmShelf premiere">'+arrivals.map(card).join('')+'</div>'+
    '<h3 class="reelTitle">主线回放</h3><div class="film-intro">三段开场可直接观看，其余随剧情解锁。</div><div class="filmShelf">'+
    Object.keys(reel).filter(k=>!arrivals.includes(k)).map(card).join('')+'</div>'+
    '<small class="bottom">AI 分镜短剧，采用动作补帧。高刷效果取决于屏幕与解码能力，可在播放中切换帧率和倍速。林晚、许橙篇配有普通话和中文字幕。沈知遥篇采用字幕和环境音。</small>',true);
  const resetRate=modal.querySelector('.restoreTempo');
  if(resetRate)resetRate.onclick=()=>{
   db.filmRate=1;save();
   const done=document.createElement('span');
   done.setAttribute('role','status');resetRate.replaceWith(done);done.textContent='已恢复 1× 原速';
  };
  if(restore)modal.scrollTop=resumeShelf;
 }
 function marathon(){if(!playing)open(arrivals[0],true,0)}
 function replay(id){
  return reel[id]?act('replay:'+id,icon+'重播短剧','filmReplay'):''
 }
 function onScene(id,allowPlay){
  if(!reel[id])return;
  if(!db.films[id]){db.films[id]=true;save()}
  if(allowPlay&&db.autoplay!==false)open(id,false)
 }
 const clock=s=>'0:'+serial(Math.max(0,Math.floor(s||0)));
 function showWait(msg,button=false){
  buffer.textContent=msg;cover.hidden=false;
  cover.querySelector('button').hidden=!button
 }
 function blocked(){
  if(!playing||!video)return;
  if(video.retryAt60())return;
  clearTimeout(delayId);showWait('暂时无法播放，可以重试或跳过。',true);setControls()
 }
 function waitForFilm(v){
  const waiting=()=>video===v&&(v.seeking||v.readyState<(v.paused?2:3));
  clearTimeout(delayId);
  delayId=setTimeout(()=>{
   if(!waiting())return;
   showWait('正在载入短剧…');
   delayId=setTimeout(()=>{if(waiting())blocked()},v.highFps?4300:9000)
  },500)
 }
 function setControls(){
  if(!playing)return;
  const paused=video.paused,muted=video.muted;
  playBtn.innerHTML=paused?I('play'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-width="3.8" d="M8 5v14M16 5v14"/></svg>';
  playBtn.setAttribute('aria-label',paused?'播放':'暂停');
  soundBtn.innerHTML=I(muted?'mute':'sound');
  soundBtn.setAttribute('aria-label',muted?'开启短剧声音':'关闭短剧声音')
 }
 function play(){
  if(!video)return;
  const v=video,src=v.src;
  v.needsTap=false;
  if(v.error){v.load();waitForFilm(v)}
  v.play().catch(err=>{
   if(v!==video||v.src!==src||err.name==='AbortError')return;
   if(err.name==='NotAllowedError'){v.needsTap=true;clearTimeout(delayId);showWait('轻触播放，观看剧情短剧',true);setControls()}
   else blocked()
  })
 }
 function toggle(){if(video.paused)play();else video.pause()}
 function close(){
  if(!playing)return;
  const again=openedFromShelf,v=video;
  playing=null;video=null;clearTimeout(delayId);v.pause();v.removeAttribute('src');v.load();
  frame.close();frame.innerHTML='';document.documentElement.classList.remove('inMovie');music();
  if(again)library(true)
 }
 function open(k,fromShelf,part=-1){
  const bonus=Night.movie(k);if(playing||(!bonus&&!entry(k)))return;
  if(fromShelf&&part<1)resumeShelf=modal.scrollTop||0;
  dismiss();playing=k;openedFromShelf=fromShelf;song.pause();$('#tip').className='';
  const [title,who,pic,seconds]=bonus||reel[k];
  frame.innerHTML='<div class="filmBackdrop" style="background-image:url('+pic+'.webp)"></div><div class="projector">'+
   '<video preload="auto" playsinline webkit-playsinline poster="'+pic+'.webp" aria-label="'+title+'，含中文字幕" disablepictureinpicture></video>'+
   '<canvas class="filmStill" hidden aria-hidden="true"></canvas>'+
   '<div class="movieWait" hidden><span></span><button aria-label="点击播放短剧">'+I('play')+'播放短剧</button></div>'+
   '<span class="filmStatus" role="status"></span>'+
   '<div class="cinemaHead spread"><div><small>'+who+'　/　'+(bonus?'深夜番外':part<0?'AI 短剧':(part+1)+' / '+arrivals.length)+'</small><h2 id="mvTitle">'+title+'</h2></div><div class="filmActions"><button class="tempoFilm" title="切换倍速"></button><button class="skipFilm">'+(fromShelf?'返回片单':'跳过')+'</button></div></div>'+
   '<div class="transport"><button class="transportPlay"></button><input aria-label="短剧进度" type="range" min="0" max="1000" value="0" step="1"><time>0:00 / '+clock(seconds)+'</time><button class="fpsFilm" title="切换帧率"></button><button class="transportSound"></button></div></div>';
  const get=s=>frame.querySelector(s);
  const v=video=get('video');playBtn=get('.transportPlay');soundBtn=get('.transportSound');slider=get('input');timeText=get('time');cover=get('.movieWait');buffer=get('.movieWait span');
  v.volume=.94;v.muted=!!db.filmMuted||(!!bonus&&!db.sound);
  const tempo=get('.tempoFilm');
  function setRate(rate){
   v.defaultPlaybackRate=rate;
   v.playbackRate=rate;
   tempo.textContent=rate+'×';
   tempo.setAttribute('aria-label','切换倍速，当前为 '+rate+' 倍速');
  }
  v.preservesPitch=true;
  v.webkitPreservesPitch=true;
  setRate(rates.includes(db.filmRate)?db.filmRate:1);
  tempo.onclick=()=>{
   const rate=rates[(rates.indexOf(v.defaultPlaybackRate)+1)%rates.length];
   setRate(rate);db.filmRate=rate;save()
  };
  const fps=get('.fpsFilm'),still=get('.filmStill'),notice=get('.filmStatus');
  let resumeAt=null,lastTime=0,wantsPlay=true,noticeTimer;
  function switchSource(high,keepTime){
   if(v!==video)return;
   if(keepTime){
    // Keep the last visible frame until the new source reaches the same cue.
    resumeAt=resumeAt??(v.currentTime||lastTime);
    if(still.hidden&&v.readyState>=2&&v.videoWidth){
     try{
      still.width=v.videoWidth;still.height=v.videoHeight;
      still.getContext('2d').drawImage(v,0,0);still.hidden=false
     }catch{}
    }
    v.removeAttribute('poster')
   }
   v.highFps=high;
   const rate=high?120:60;
   fps.textContent=rate+'帧';fps.setAttribute('aria-label','切换帧率，当前每秒 '+rate+' 帧');
   fps.setAttribute('aria-pressed',String(high));
   if(keepTime){db.filmFps=rate;save()}
   cover.hidden=true;
   v.src=(high?'hfr/':'films/')+k+'.mp4?v='+(bonus?5:6);
   if(resumeAt>0){try{v.currentTime=resumeAt}catch{}}
   waitForFilm(v);
   if(wantsPlay)play();else v.pause();
   setControls()
  }
  v.retryAt60=()=>{
   if(v!==video||!v.highFps)return false;
   switchSource(false,true);
   notice.textContent='120 帧暂不可用，已切回 60 帧';
   noticeTimer=setTimeout(()=>{notice.textContent=''},2400);
   return true
  };
  fps.onclick=()=>{
   clearTimeout(noticeTimer);notice.textContent='';
   wantsPlay=!v.paused;
   switchSource(!v.highFps,true)
  };
  get('.skipFilm').onclick=close;playBtn.onclick=toggle;v.onclick=toggle;get('.movieWait button').onclick=play;
  soundBtn.onclick=()=>{v.muted=!v.muted;db.filmMuted=v.muted;save();setControls()};
  const tick=()=>{if(v!==video||resumeAt!==null||!Number.isFinite(v.duration)||!v.duration)return;
   lastTime=v.currentTime;
   let r=v.currentTime/v.duration;
   slider.value=Math.round(r*1000);slider.style.setProperty('--watched',(r*100)+'%');timeText.textContent=clock(v.currentTime)+' / '+clock(Math.ceil(v.duration))
  };
  slider.oninput=()=>{
   if(Number.isFinite(v.duration)){resumeAt=null;v.currentTime=v.duration*slider.value/1000;tick()}
  };
  const ready=()=>{
   if(v!==video||v.seeking||v.readyState<2||v.error)return;
   still.hidden=true;
   if(!v.needsTap&&(v.paused||v.readyState>=3)){cover.hidden=true;clearTimeout(delayId)}
   tick();setControls()
  };
  v.onwaiting=()=>{if(video===v)waitForFilm(v)};
  v.onplaying=v.onseeked=v.onloadeddata=v.oncanplay=ready;
  v.onplay=()=>{if(video===v){wantsPlay=true;setControls()}};
  v.onpause=()=>{if(v===video&&v.paused&&!v.error){wantsPlay=false;setControls()}};
  v.onerror=()=>{if(v===video)blocked()};
  v.ontimeupdate=tick;
  v.onloadedmetadata=()=>{
   if(v!==video)return;
   if(resumeAt!==null){
    const target=Math.min(resumeAt,Math.max(0,v.duration-.02));
    if(Math.abs(v.currentTime-target)>.015)v.currentTime=target;
    resumeAt=null
   }
   v.playbackRate=v.defaultPlaybackRate;tick()
  };
  v.onended=()=>{
   if(video!==v)return;
   if(part<0||!arrivals[part+1]){close();return}
   clearTimeout(delayId);clearTimeout(noticeTimer);
   playing=null;video=null;v.removeAttribute('src');v.load();
   open(arrivals[part+1],true,part+1)
  };
  document.documentElement.classList.add('inMovie');if(!frame.open)frame.showModal();setControls();
  switchSource(db.filmFps===120,false)
 }
 frame.addEventListener('cancel',e=>{e.preventDefault();close()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&video)video.pause()});
 frame.addEventListener('keydown',e=>{if(e.key===' '&&e.target===frame){e.preventDefault();toggle()}});
 return {library,marathon,prefer,onScene,replay,open,active:()=>!!playing};
})();
