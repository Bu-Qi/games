/* Short films are local assets. The scene stays saved while a film plays. */
const Cinema=(()=>{
 const reel={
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
 function library(){
  panel('剧情短剧', '<div class="film-intro">三段开场可以直接观看，其他片段跟随你的选择解锁。</div><div class="filmShelf">'+Object.keys(reel).map(k=>{
   const [title,name,pic,sec,hint]=reel[k],ready=entry(k);
   const text='<div class="thumb"><img loading="lazy" alt="" src="'+pic+'.webp">'+I(ready?'play':'lock')+'<small>0:'+serial(sec)+'</small></div><div class="filmInfo"><span>'+name+'　·　'+(k==='x1'?'终章':chapNO(k[0]))+'</span><strong>'+(ready?title:'未解锁')+'</strong>'+(ready?'':'<p>'+hint+'</p>')+'</div>';
   return ready?act('screen:'+k,text,'filmcard'):'<div class="filmcard lockedFilm">'+text+'</div>'
  }).join('')+'</div><small class="bottom">AI 分镜短剧 · 每秒 60 帧。轻触右上角的倍速按钮可调节播放速度。林晚、许橙篇配有普通话和中文字幕，沈知遥篇采用字幕和环境音。短剧按需加载，播放不会改变游戏选择。</small>',true);
 }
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
  clearTimeout(delayId);showWait('暂时无法播放，可以重试或跳过。',true);setControls()
 }
 function waitForFilm(v){
  clearTimeout(delayId);delayId=setTimeout(()=>{if(video===v&&v.readyState<3){showWait('正在载入短剧…');delayId=setTimeout(()=>{if(video===v&&v.readyState<3)blocked()},9000)}},500)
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
  const v=video;
  if(v.error){v.load();waitForFilm(v)}
  v.play().catch(err=>{
   if(v!==video||err.name==='AbortError')return;
   if(err.name==='NotAllowedError'){clearTimeout(delayId);showWait('轻触播放，观看剧情短剧',true);setControls()}
   else blocked()
  })
 }
 function toggle(){if(video.paused)play();else video.pause()}
 function close(){
  if(!playing)return;
  const again=openedFromShelf,v=video;
  playing=null;video=null;clearTimeout(delayId);v.pause();v.removeAttribute('src');v.load();
  frame.close();frame.innerHTML='';document.documentElement.classList.remove('inMovie');music();
  if(again)library()
 }
 function open(k,fromShelf){
  const bonus=Night.movie(k);if(playing||(!bonus&&!entry(k)))return;
  dismiss();playing=k;openedFromShelf=fromShelf;song.pause();$('#tip').className='';
  const [title,who,pic,seconds]=bonus||reel[k];
  frame.innerHTML='<div class="filmBackdrop" style="background-image:url('+pic+'.webp)"></div><div class="projector">'+
   '<video preload="auto" playsinline webkit-playsinline poster="'+pic+'.webp" aria-label="'+title+'，含中文字幕" disablepictureinpicture></video>'+
   '<div class="movieWait" hidden><span></span><button aria-label="点击播放短剧">'+I('play')+'播放短剧</button></div>'+
   '<div class="cinemaHead spread"><div><small>'+who+'　/　'+(bonus?'深夜番外':'AI 短剧')+'</small><h2 id="mvTitle">'+title+'</h2></div><div class="filmActions"><button class="tempoFilm" title="切换倍速"></button><button class="skipFilm">'+(fromShelf?'返回片单':'跳过')+'</button></div></div>'+
   '<div class="transport"><button class="transportPlay"></button><input aria-label="短剧进度" type="range" min="0" max="1000" value="0" step="1"><time>0:00 / '+clock(seconds)+'</time><button class="transportSound"></button></div></div>';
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
  get('.skipFilm').onclick=close;playBtn.onclick=toggle;v.onclick=toggle;get('.movieWait button').onclick=play;
  soundBtn.onclick=()=>{v.muted=!v.muted;db.filmMuted=v.muted;save();setControls()};
  const tick=()=>{if(v!==video||!Number.isFinite(v.duration)||!v.duration)return;
   let r=v.currentTime/v.duration;
   slider.value=Math.round(r*1000);slider.style.setProperty('--watched',(r*100)+'%');timeText.textContent=clock(v.currentTime)+' / '+clock(Math.ceil(v.duration))
  };
  slider.oninput=()=>{if(Number.isFinite(v.duration))v.currentTime=v.duration*slider.value/1000;tick()};
  v.onwaiting=()=>{if(video===v)waitForFilm(v)};v.onplaying=()=>{if(v!==video)return;cover.hidden=true;clearTimeout(delayId);setControls()};
  v.onpause=()=>{if(v===video)setControls()};v.onerror=()=>{if(v===video)blocked()};
  v.ontimeupdate=tick;v.onloadedmetadata=tick;
  v.onended=()=>{if(video===v)close()};
  document.documentElement.classList.add('inMovie');frame.showModal();setControls();
  v.src='films/'+k+'.mp4?v=4';waitForFilm(v);play()
 }
 frame.addEventListener('cancel',e=>{e.preventDefault();close()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&video)video.pause()});
 frame.addEventListener('keydown',e=>{if(e.key===' '&&e.target===frame){e.preventDefault();toggle()}});
 return {library,onScene,replay,open,active:()=>!!playing};
})();
