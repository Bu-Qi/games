import {makeClub} from './club.js?v=4'
import {makeBalcony} from './balcony.js?v=4'
import {icon} from './icons.js'

const notes=[
 ['身体会有自己的反应','性唤起时可能出现勃起、阴道润滑等反应。这些反应可以是非自主的，不能据此判断对方愿意。任何时候都能改变主意。','RAINN · 了解同意','https://rainn.org/share-the-facts/consent-101-respect-boundaries-and-building-trust'],
 ['干涩和不舒服','阴道润滑程度会变化，也会受激素等因素影响。如果不舒服，先停下，水基润滑剂有助缓解干涩。反复疼痛或出现性交后出血，建议咨询医生。','NHS · 阴道干涩','https://www.nhs.uk/symptoms/vaginal-dryness/'],
 ['避孕和防护','全程正确使用安全套，可降低意外怀孕和大多数性传播感染的风险，但不能消除所有风险。使用乳胶安全套时，选择水基或硅基润滑剂，避免油性产品。','世界卫生组织 · 安全套','https://www.who.int/zh/news-room/fact-sheets/detail/condoms'],
 ['看上去健康也要沟通','很多性传播感染不会出现明显症状。不能凭外表判断感染情况。可以和伴侣聊聊防护和检测，必要时向医疗机构咨询。','世界卫生组织 · 性传播感染','https://www.who.int/zh/news-room/fact-sheets/detail/sexually-transmitted-infections-%28stis%29'],
 ['紧张时先歇一歇','有时阴道周围的肌肉会不自主地收紧，伴随刺痛或灼痛。即使之前没有疼过，也可能发生。不要勉强继续，反复出现可寻求专业帮助。','NHS · 阴道痉挛','https://www.nhs.uk/conditions/vaginismus/']
]
export function nightlife({T,makePerson,ren,S,save,page,close,exit,fx,music,cinema,radio,returnLabel}){
 const $=id=>document.getElementById(id),state=S.story
 let film=null,mode='talk',room,balcony,elapsed=0,taps=0,record=0,bpm=112,flash=0,pace=1,paused=false,lastHit=-1,result='',style='',routine='',privateChoice=false
 const songs={slow:'海风停在两点',radio:'公路尽头'}
 function reel(ix,speed){
  if(!ren.flat)return
  film=document.createElement('video');film.className='reel';film.muted=true;film.playsInline=true;film.loop=ix===1
  film.poster=ix?'velvet.webp':'suite.webp'
  film.src='./reel'+ix+'.mp4?v=4'
  film.playbackRate=speed
  cinema.prepend(film)
  film.play().catch(()=>{})
 }
 function open(){
  state.visits=(state.visits||0)+1;save()
  music(state.song||'radio',.28)
  style='';routine='';privateChoice=false
  if(state.end)return reunion()
  say('velvet','22:46　·　绯绒夜店','薇拉　/　唱片骑师','她摘下一边耳机，冲你扬扬下巴。\n“林越，车停得挺漂亮。你也会这么踩拍子吗？”',[
   ['“让我试试。你放哪张？”',select],['“我想听你说话，找个安静的角落？”',booth],['只看一眼，回去',exit]])
 }
 function top(tag){
  cinema.insertAdjacentHTML('beforeend','<div id="storyTop"><strong>VELVET　<span>'+tag+'</span></strong><button class="icon" id="leave" aria-label="退出故事">'+icon('close')+'</button></div>')
  $('leave').onclick=exit
 }
 function say(art,when,who,words,choices,note=-1){
  if(film){film.pause();film=null}
  mode='talk';cinema.className='';cinema.innerHTML='<div id="sceneArt" class="'+art+'" style="--art:url(./'+(art==='morning'?'suite':art)+'.webp)"></div>'
  top('♥　'+(state.end||'夜色初遇'))
  const box=document.createElement('article');box.className='dialog'
  box.innerHTML='<small>'+when+'</small><h2>'+who+'</h2><p>'+words+'</p>';cinema.append(box)
  for(const [i,[text,fn]]of choices.entries()){
   const b=document.createElement('button');b.textContent=text
   if(i===0)b.className='rose'
   b.onclick=()=>{fx('click');fn()};box.append(b)
  }
  if(note>=0){
   const b=document.createElement('button');b.className='note';b.textContent='♡　夜间手记 · '+notes[note][0]
   b.onclick=()=>guide(note);box.append(b)
  }
 }
 function guide(i){
  let [title,text,source,link]=notes[i]
  page('夜间手记    /    '+(i+1)+' OF '+notes.length,title,text+'<br><br><a href="'+link+'" target="_blank" rel="noopener noreferrer">'+source+' ↗</a>',[
   ['下一条',()=>guide((i+1)%notes.length)],['回到故事',close,'primary']])
 }
 function select(){
  say('velvet','22:53　·　唱片台','最后一首，听你的','“左手这张适合兜风。右手这张嘛……”她把封套翻过来，背后用金笔写着两个字，慢点。',[
   ['《公路尽头》　112 BPM',()=>dance('radio')],['《海风停在两点》　92 BPM',()=>dance('slow')],['坐下聊聊',booth]])
 }
 function dance(song){
  if(!room&&!ren.flat)room=makeClub(T,makePerson)
  mode='dance';elapsed=taps=flash=0;lastHit=-1;result=''
  bpm=song==='radio'?112:92;state.song=song;save();music(song,.62,true)
  cinema.className='dancing';cinema.innerHTML='<div id="rhythm"><strong id="score">光环重合时，轻点爱心</strong><button id="beat" aria-label="踩拍">'+icon('heart')+'<i></i></button></div><button id="skip">跳过</button>';top('♫　'+songs[song])
  reel(1,bpm/99.313);$('skip').onclick=booth;$('beat').onpointerdown=e=>{e.preventDefault();tap()}
 }
 function tap(){
  if(mode!=='dance')return
  const progress=elapsed*bpm/120,k=Math.round(progress)
  if(k<=0||k>8||lastHit===k)return
  if(Math.abs(progress-k)<.242){
   lastHit=k;flash=1;taps++;fx('beat');result=Math.abs(progress-k)<.105?'完美':'合拍'
  }else result='等光环靠近'
  $('score').textContent=result+'  ·  '+taps+' / 8'
 }
 function afterDance(){
  record=Math.max(taps,state.best||0);state.best=record;save();music(state.song,.3)
  say('velvet','23:12　·　合拍 '+taps+'/8　最佳 '+record,'一曲终了',taps>=6?'她跟你转完最后半圈，手还搭在你肩上。\n“刚才那一下，是不是偷偷练过？”':'你差点踩到她的鞋。她笑得直不起腰，摘下耳机挂在你颈上。“听，等低音进来再迈步。”',[
   ['接过她递来的柠檬水',booth],['“再给我一首歌的时间。”',select]])
 }
 function booth(){
  music(state.song||'slow',.24)
  say('velvet','23:28　·　靠窗的卡座','吧台以外的薇拉','她把杯沿的柠檬片按进水里。“白天我在给一部电影配乐。今晚第一次放自己的曲子，手一直抖。你呢，开那么快，怕什么？”',[
   ['“怕慢下来，会想起离开的人。”',()=>{style='open';secret()}],['“怕再晚一点，你已经下班了。”',()=>{style='tease';secret()}],['聊聊那部电影，送她到门口',friends]])
 }
 function secret(){
  const line=style==='open'?'她安静了一会儿。“我也会。给你听个秘密，曲子开头那声关门，是我爸旧车的声音。”':'她抿了下嘴角。“那我也直说吧。每晚最后一首，我都看着门口。今晚终于等到了。”'
  say('velvet','00:16　·　散场','耳机里的海浪',line+'\n她递给你一边耳机。“要和我上楼听完吗？楼上有台老唱机。”',[
   ['一起去海景套房',suite],['“今晚想慢一点，陪你走走吧。”',stroll],['改天再来',friends]],0)
 }
 function suite(){
  music(state.song||'slow',.21)
  say('morning','00:37　·　海景露台','唱针落下','窗帘擦过你的肩。她松开盘起的长发，摘下金耳环。你们一起弯腰去够唱针，笑着撞到额头。\n“我想吻你。”她停在半步之外。“可以吗？”',[
   ['“可以。过来吧。”',()=>embrace(1)],['“可以，我们慢一点。”',()=>embrace(.65)],['“我现在只想牵手。”',stroll]],0)
 }
 function embrace(speed){
  if(!balcony&&!ren.flat)balcony=makeBalcony(T,makePerson)
  mode='romance';pace=speed;paused=false;elapsed=0
  routine=speed<1?'slow':'close'
  cinema.className='dancing';cinema.innerHTML='<div id="romance"><div id="subline"></div><div id="seek"><i></i></div><div class="row"><button id="slower"></button><button id="wait">暂停</button><button id="stopScene">停下</button><button id="nextScene">跳过</button></div></div>';top('♡　海风与吻')
  reel(0,pace)
  const sync=()=>{if(film){film.playbackRate=pace;if(paused)film.pause();else film.play().catch(()=>{})}$('slower').textContent=pace<1?'正常速度':'慢一点';$('wait').textContent=paused?'继续':'暂停'}
  $('slower').onclick=()=>{pace=pace<1?1:.65;if(pace<1)routine='slow';sync()}
  $('wait').onclick=()=>{paused=!paused;sync()};$('stopScene').onclick=stroll;$('nextScene').onclick=kiss;sync()
 }
 function kiss(){
  say('kiss','00:49　·　窗边','呼吸之间','她的耳环滚到跳舞的唱针旁。你们分开一点，额头还贴着。\n“我喜欢你。今晚我也想和你做爱。”她看着你，“但我想先聊聊我们各自舒服的方式。”',[
   ['“我也想。我们先聊聊。”',talk],['“今晚只想吻你。”',()=>dawn('kiss')],['重看露台动画',()=>embrace(1)]],0)
 }
 function talk(){
  say('morning','00:56　·　关小音乐','说出顾虑','“我第一次跟人谈这个，总有点紧张。以前有过干涩、疼的时候。那时候我不敢说，现在我会叫停。”\n她捏了捏你的手，“你有过这种紧张吗？”',[
   ['“也有过。我们慢慢来，不舒服就停。”',()=>{routine='slow';care()}],['“有，我还担心避孕和感染。”',protect],['“先休息一下吧。”',()=>dawn('rest')]],1)
 }
 function care(){
  say('morning','01:02　·　海浪声','不用赶时间','“好。就算只是抱一会儿，我也喜欢。”她把靠枕挪过来。你们聊到紧张时的身体反应，约好谁说停就停，不用解释。',[
   ['一起确认防护和彼此的意愿',protect],['相拥听完唱片',()=>dawn('rest')]],4)
 }
 function protect(){
  say('morning','01:09　·　露台灯下','说好以后','“我带了安全套。我们都做过检测吗？”你们坦白了各自的情况，又确认了一遍彼此的意愿。\n“我还是想留下来。你呢？”',[
   ['“我也愿意，记得做好防护。”',()=>{privateChoice=true;dawn('night')}],['“我们先约好一起去检测吧。”',()=>dawn('test')],['“现在我更想陪你说说话。”',()=>dawn('rest')]],2)
 }
 function friends(){
  finish('知音','你们在门口交换了号码。她把那张尚未发行的唱片塞进你怀里，封套上有她画的两颗椰子树。','给你的那张唱片，反面还有一首。别告诉别人。')
 }
 function stroll(){
  finish('海边散步','“好，慢慢来。”薇拉牵起你的手。两双鞋晃在她指间，你们沿海边走到第一班渡轮离港。','早。昨晚沙子进了鞋，今天每走一步都想起你。')
 }
 function dawn(which){
  const values={
   night:['共度良宵','她关了落地灯，海面上只剩一条月光。唱片转到尽头。\n清晨，你们分吃了一份烤得太脆的吐司。她用果酱在盘子里画了一颗心。',routine==='slow'?'昨晚谢谢你肯慢下来。下次把早晨也留给我，好吗？':'早，夹克落我这儿了。今晚亲自来拿？'],
   test:['下次见面','你们约好周五去做检测。她把日期记在封套背后，轻轻亲了一下你的脸颊。','周五我来接你。办完事去海边吃早餐？'],
   kiss:['窗边一吻','“那就再吻一次。”她笑着靠在你的肩膀上，指尖跟着鼓点轻轻敲了两下。','刚刚剪完新曲。你猜，我把昨晚哪一秒放了进去？'],
   rest:['听到天亮','你们靠在沙发两头，腿上盖着同一条毯子。她讲了半个电影结局，就先睡着了。','我是不是又讲到一半睡着了？今晚补上大结局。']
  }
  finish(...values[which],which==='test'?3:-1)
 }
 function finish(ending,words,msg,note=-1){
  state.end=ending;state.message=msg;state.memories=[...new Set([...(state.memories||[]),ending])]
  state.tone=style||state.tone;save()
  say(privateChoice?'suite':'morning','次日　08:17　·　'+state.memories.length+' / 6 段回忆',ending,words+'\n薇拉发来短信　“'+msg+'”',[
   [returnLabel(),exit],['下一次见面',reunion]],note)
 }
 function reunion(){
  privateChoice=false
  const track=state.song?'“记得你选的《'+songs[state.song]+'》吗？今天我把它放在了第一首。”':'“这次让你挑一张唱片。”'
  say('velvet','次日晚　·　'+state.memories.length+' / 6 段回忆','又见面了，林越',track+'\n'+(state.tone==='open'?'“上次你说起离开的人，这次我想听完。”':state.message),[
   ['和她再跳一曲',select],['去海景露台赴约',suite],['回到卡座聊聊天',booth]],3)
 }
 function frame(dt){
  const aspect=innerWidth/innerHeight
  if(mode==='dance'){
   elapsed+=dt;flash=Math.max(0,flash-3*dt)
   if(!radio.paused&&radio.currentTime>0&&radio.currentTime<15)elapsed=radio.currentTime
   const f=elapsed*bpm/120
   if(f>8.36){afterDance();return}
   const dist=Math.abs(Math.round(f)-f),progress=f%1
   $('beat').style.background=dist<.24&&f>.5?'#ed387eda':'#201133e6'
   $('beat').firstElementChild.style.transform='scale('+(1+.32*flash)+')'
   $('beat').lastElementChild.style.transform='scale('+(1.9-.9*progress)+')'
   $('beat').lastElementChild.style.opacity=.25+progress*.75
   if(room){room.update(elapsed*bpm/99.313,aspect,flash);ren.render(room.scene,room.camera)}
  }else if(mode==='romance'){
   if(!paused){if(film&&!film.paused)elapsed=film.currentTime;else elapsed+=dt*pace}
   if(elapsed>14){kiss();return}
   const sub=elapsed<3?'“手给我，好吗？”':elapsed<6?'“嗯，靠近一点。”':elapsed<10?'':'“再陪我听完这一面吧。”'
   if($('subline').textContent!==sub)$('subline').textContent=sub
   $('seek').firstElementChild.style.width=elapsed/14*100+'%'
   if(balcony){balcony.update(elapsed,aspect);ren.render(balcony.scene,balcony.camera)}
  }
 }
 function key(code){if(code==='Escape')exit();if(code==='Space'){if(mode==='romance')$('wait').click();else if(mode==='dance')tap()}}
 function stop(){if(film){film.pause();film=null}mode='talk';cinema.innerHTML='';cinema.className=''}
 return {open,frame,key,stop}
}
