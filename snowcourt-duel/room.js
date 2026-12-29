'use strict';
let room=null;
const isHero=n=>Number.isInteger(n)&&n>=0&&n<profiles.length;
const netKeys=['atk','skill','dash','ult'];
const unitInput=m=>[Math.round(m.x*100),Math.round(m.y*100),+m.atk,+m.guard];
const readInput=v=>Array.isArray(v)&&v.length===4&&v.every(Number.isInteger)&&
 Math.abs(v[0])<=100&&Math.abs(v[1])<=100&&[0,1].includes(v[2])&&[0,1].includes(v[3])?
 {x:v[0]/100,y:v[1]/100,atk:!!v[2],guard:!!v[3]}:null;
const stages=['lobby','fight','pause','done'];
function showNotice(title,desc,retry){
 $('noticeTitle').textContent=title;$('noticeText').textContent=desc;
 $('roomRetry').hidden=!retry;$('roomAlert').hidden=false;
 $('roomExit').onclick=()=>leaveRoom();
 $('roomRetry').onclick=()=>{leaveRoom();enterRoom(retry)}
}
function leaveRoom(){
 const prior=room;room=null;
 if(prior){
   clearInterval(prior.timer);clearInterval(prior.beat);clearTimeout(prior.copied);
   prior.link.close();[hero,opponent,inkMode]=prior.saved
 }
 if(location.hash.startsWith('#room='))history.replaceState(null,'',location.pathname+location.search);
 root.classList.remove('online');
 $('roomAlert').hidden=$('inviteSlot').hidden=$('lag').hidden=true;
 $('selectTitle').textContent='武将选择';$('backPick').textContent='返回主界面';
 $('duelStart').disabled=false;$('duelStart').classList.remove('locked');
 $('duelStart').innerHTML='<i></i>开始对决<i></i>';
 $('invitation').value='';$('copyRoom').textContent='复制邀请链接';
 for(let i=0;i<2;i++){
   const b=$('choose'+i);b.disabled=false;b.parentElement.hidden=false;
   b.querySelector('small').textContent=i?'对手':'玩家'
 }
 home()
}
function enterRoom(ticket=null){
 if(room)return;
 if(!window.isSecureContext||!window.crypto?.subtle||!window.WebSocket){
   showNotice('无法联机','请在新版浏览器中打开游戏的 HTTPS 链接。');return
 }
 if(ticket!==null&&!/^[a-zA-Z0-9_-]{43}$/.test(ticket)){
   showNotice('邀请链接不完整','请让房主重新复制完整链接。');return
 }
 room=new DuelRoom(ticket);room.init()
}
function openInvitation(){
 if(mode==='home'&&location.hash.startsWith('#room='))enterRoom(location.hash.slice(6))
}
class DuelRoom{
 constructor(ticket){
   this.saved=[hero,opponent,inkMode];this.side=ticket?1:0;this.host=!this.side;
   this.link=new CourtLink(ticket,(name,args)=>this.signal(name,args));
   this.started=performance.now();this.lastPulse=this.started;this.sentAt=0;this.lastInput=0;
   this.ready=[false,false];this.round=0;this.rev=0;this.stage='lobby';this.events=[];
   this.remote=empty();this.ping=0;this.stalled=false;this.acked=false;this.closed=false;
   this.wish=null;this.lockUntil=0
 }
 init(){
   inkMode=false;root.classList.add('online');
   const url=new URL(location.href);url.hash='room='+this.link.ticket;
   if(url.hostname.endsWith('.chatgpt.site')){
     url.href='https://bu-qi.github.io/games/snowcourt-duel/'+url.hash
   }
   this.url=url.href;
   $('invitation').value=this.url;$('invitation').onclick=e=>e.target.select();
   $('copyRoom').onclick=()=>this.copy();
   $('shareRoom').hidden=!navigator.share;
   $('shareRoom').onclick=async()=>{
     try{await navigator.share({title:'雪庭争锋',text:'来雪庭争锋选将，和我单挑！',url:this.url})}
     catch(e){if(e.name!=='AbortError')this.copy()}
   };
   $('inviteSlot').classList.toggle('guest',!this.host);
   $('backPick').textContent='退出房间';
   $('choose'+(1-this.side)).disabled=true;
   openSelect();this.ui();
   this.timer=setInterval(()=>this.pulse(),1000/30);
   this.beat=setInterval(()=>this.heartbeat(),1000);
   this.link.start().catch(()=>this.fail('创建连接失败','请使用系统浏览器重新打开游戏。'))
 }
 async copy(){
   const input=$('invitation');
   let done=false;
   try{await navigator.clipboard.writeText(this.url);done=true}
   catch{
     input.focus();input.select();input.setSelectionRange(0,input.value.length);
     try{done=document.execCommand('copy')}catch{}
   }
   if(room!==this)return;
   $('copyRoom').textContent=done?'已复制，发给好友':'请长按下方链接复制';
   clearTimeout(this.copied);this.copied=setTimeout(()=>$('copyRoom').textContent='复制邀请链接',2500)
 }
 signal(name,m){
   if(room!==this||this.closed)return;
   if(name==='message'){this.receive(m);return}
   if(name==='full'){this.fail('房间已满','已有两名玩家在房间内。请联系房主，或稍后再试。');return}
   if(name==='paired'){
     this.stalled=false;this.departed=false;this.firstOpen=performance.now();
     if(this.host)this.sync();else this.link.write(['resync']);
   }
   if(name==='open'){
     if(!this.firstOpen)this.firstOpen=performance.now();
     if(this.link.paired){this.link.write(['resync']);if(this.host)this.sync()}
   }
   this.ui()
 }
 fail(title,desc){
   if(room!==this||this.closed)return;
   this.closed=true;clearInterval(this.timer);clearInterval(this.beat);
   this.link.close(false);release();
   if(mode==='play'||mode==='finish')phase('paused');
   $('lag').hidden=true;showNotice(title,desc,this.host?null:this.link.ticket)
 }
 lost(){
   if(!this.host){this.fail('房主已离开','本次对战已中止。房主重新创建房间后，请使用新链接。');return}
   this.departed=true;this.link.forget();this.ready=[false,false];this.stalled=false;this.ping=0;
   this.change('lobby');openSelect();this.ui()
 }
 heartbeat(){
   if(this.closed)return;
   const l=this.link,now=performance.now();
   if(!l.paired){
     if(l.peer&&now-l.lastSeen>9000)l.forget();
     if(!this.host){
       if(!l.open&&now-this.started>15000)return this.fail('连接失败','请检查网络，使用系统浏览器打开邀请链接。');
       if(now-this.started>18000)return this.fail('未找到房间','请确认房主仍在房间内，或让好友发送新的邀请链接。');
       l.announce()
     }
     if(!l.open&&now-this.started>20000&&!this.firstOpen)return this.fail('房间连接失败','请检查网络后重新创建房间。');
   }else{
     const age=now-l.lastSeen;
     if(age>24000){this.lost();return}
     this.stalled=!l.open||age>3200;
     if(this.stalled)release();
     l.write(['ping',Math.round(now)]);
     if(this.host){this.sync();if(this.stage==='done')this.snapshot()}
     else if(this.wish)this.link.write(this.wish)
   }
   this.ui()
 }
 ui(){
   if(this.closed)return;
   const link=this.link,connected=link.paired;
   const lag=$('lag');lag.hidden=mode!=='play'||(!this.stalled&&!!g.cine);
   lag.classList.toggle('stalled',this.stalled);
   lag.textContent=this.stalled?'连接中断，等待重连…':('P'+(this.side+1)+' · '+(this.ping?this.ping+' ms':'联机'));
   if(mode==='over'||mode==='paused'){
     $('mainBtn').textContent=this.ready[this.side]?'取消准备':mode==='paused'?'准备继续':'再战一局';
     $('altBtn').hidden=false;$('altBtn').textContent='重新选将';
     $('exitBtn').textContent='退出房间';
     $('summary').hidden=false;
     $('summary').textContent=(mode==='over'?this.score+'　·　':'')+
       (this.ready[this.side]?'等待好友确认':this.ready[1-this.side]?'好友已准备':'双方确认后开始');
   }
   if(mode!=='choose')return;
   const editing=this.side;
   $('selectTitle').textContent='双人房间'+(link.code?' · '+link.code:'');
   $('roomStatus').classList.toggle('waiting',!connected||this.stalled||!link.open);
   $('roomStatus').textContent=!link.open?'正在连接…':this.stalled?'正在重连…':connected?('已连接'+(this.ping?' · '+this.ping+' ms':'')):this.host?'等待好友 · 1/2':'正在加入房间';
   $('mySeat').textContent=this.host?'P1 · 我方':'P1 · 好友';
   $('theirSeat').textContent=this.host?(connected?'P2 · 好友':'P2 · 等待加入'):'P2 · 我方';
   $('inviteSlot').hidden=connected;
   $('waitingFor').textContent=this.host?(link.open?(this.departed?'好友已离开':'等待好友加入'):'正在创建房间'):'正在连接房主';
   $('inviteInfo').innerHTML=this.host?(this.departed?'可用原链接再次邀请<br>等待时请保持此页面打开':'把链接发给好友<br>等待时请保持此页面打开'):'正在验证邀请链接<br>请稍候';
   $('inviteActions').hidden=!this.host||!link.open;
   for(let i=0;i<2;i++){
     let btn=$('choose'+i);
     btn.parentElement.hidden=i!==editing&&!connected;
     btn.querySelector('small').textContent=(i===editing?'我方':'好友')+(this.ready[i]?' · 已准备':'')
   }
   const b=$('duelStart');b.disabled=!link.open||this.stalled||(!this.host&&!connected);
   b.classList.toggle('locked',this.ready[editing]);
   b.textContent=this.ready[editing]?'取消准备':this.ready[1-editing]?'好友已就绪 · 准备':'准备对战';
 }
 choose(id){
   if(this.stage!=='lobby'||this.closed||!isHero(id)||this.ready[this.side])return;
   if(this.host){hero=id;this.sync()}else{
     opponent=id;this.sendWish(false)
   }
   look[this.side]=.64;lastTouch[this.side]=0;FX.play('click');refreshPick()
 }
 sendWish(ready){
   this.wish=['wish',this.rev,opponent,ready];this.link.write(this.wish)
 }
 toggle(){
   if(this.closed||this.stalled||!this.link.open||(!this.host&&!this.link.paired)||this.stage==='fight')return;
   if(performance.now()<this.lockUntil)return;
   this.lockUntil=performance.now()+280;
   this.ready[this.side]=!this.ready[this.side];
   if(this.host)this.check();else this.sendWish(this.ready[1]);
   this.ui()
 }
 check(){
   if(!this.host)return;
   if(this.ready[0]&&this.ready[1]&&this.link.paired){
     if(this.stage==='pause'){this.change('fight');phase('play');this.acked=false;this.lastPulse=performance.now()}
     else {this.round++;this.change('fight');this.launch()}
   }
   this.sync();this.ui()
 }
 change(stage){
   this.stage=stage;this.rev++;this.ready=[false,false];this.wish=null;
   this.remote=empty();this.lastInput=0;this.lastControls='';this.stalled=false;
 }
 launch(){
   this.acked=false;this.events=[];this.sentAt=0;this.predicted=0;
   this.lastPulse=performance.now();this.lastControls='';
   play();intro=2.65;this.ui()
 }
 sync(){
   if(!this.host||!this.link.paired)return;
   this.link.write(['sync',this.rev,this.stage,this.round,hero,opponent,...this.ready]);
   if(this.stage==='pause')this.snapshot()
 }
 menu(action){
   if(this.closed)return;
   if(!this.host){this.link.write(['menu',this.rev,action]);return}
   if(action==='pause'&&this.stage==='fight'&&mode==='play'){
     this.change('pause');this.pauseScreen()
   }else if(action==='lobby'&&['pause','done'].includes(this.stage)){
     this.change('lobby');openSelect()
   }else return;
   this.sync();this.ui()
 }
 pauseScreen(){
   phase('paused');$('guide').hidden=true;$('heading').textContent='联机暂停';
   $('summary').hidden=false;this.ui()
 }
 finishRound(){
   if(this.host){this.change('done');this.sync();this.snapshot()}
   finish();this.ui()
 }
 receive(m){
   const [op,a,b,d,x,y,r,s]=m;
   if(op==='bye'){this.lost();return}
   if(op==='ping'&&Number.isSafeInteger(a)){this.link.write(['pong',a]);return}
   if(op==='pong'&&Number.isSafeInteger(a)){
     const n=performance.now()-a;
     if(n>=0&&n<10000)this.ping=Math.round(this.ping?this.ping*.6+n*.4:n);
     if(this.stalled){this.stalled=false;this.ui()}return
   }
   if(op==='resync'){if(this.host){this.sync();this.snapshot()}return}
   if(this.host){
     if(a!==this.rev)return;
     if(op==='wish'&&this.stage!=='fight'&&isHero(b)&&typeof d==='boolean'){
       if(this.stage==='lobby'&&!this.ready[1])opponent=b;
       this.ready[1]=d;
       if(mode==='choose')refreshPick();
       this.check()
     }
     if(op==='menu')this.menu(b);
     if(this.stage!=='fight')return;
     if(op==='ack')this.acked=true;
     if(op==='input'&&!this.stalled){
       const input=readInput(b);if(!input)return;
       this.remote=input;this.lastInput=performance.now();
       if(netKeys.includes(d)&&intro<.34)g.act(d,1)
     }
   }else if(op==='sync'){
     if(!Number.isSafeInteger(a)||a<this.rev||!stages.includes(b)||!Number.isSafeInteger(d)||d<0||
       !isHero(x)||!isHero(y)||typeof r!=='boolean'||typeof s!=='boolean')return;
     const changed=a!==this.rev||this.stage!==b,fresh=d!==this.round;
     if(!fresh&&b!=='lobby'&&this.round&&(hero!==x||opponent!==y))return;
     if(changed){this.wish=null;this.lastControls='';this.remote=empty()}
     this.rev=a;this.stage=b;this.round=d;hero=x;opponent=y;this.ready=[r,s];
     if(this.wish){
       if(this.wish[2]===y&&this.wish[3]===s)this.wish=null;
       else {if(b==='lobby')opponent=this.wish[2];this.ready[1]=this.wish[3]}
     }
     if(b==='lobby'){
       if(mode!=='choose')openSelect();else refreshPick()
     }else if(b==='fight'){
       if(fresh)this.launch();
       else if(changed){phase('play');this.lastPulse=performance.now();this.predicted=0}
       this.link.write(['ack',this.rev])
     }else if(b==='pause'&&changed){if(fresh)reset();this.pauseScreen()}
     else if(b==='done'&&fresh){reset()}
     this.ui()
   }else if(op==='state'&&a===this.rev&&this.stage!=='lobby'){
     if(!Number.isInteger(d)||d<0||d>3000||!Array.isArray(x)||x.length>24||!readInput(y))return;
     if(!Wire.apply(g,b))return;
     intro=d/1000;this.remote=readInput(y);this.predicted=0;debt=0;
     for(const event of x)this.effect(event);
     if(this.stage==='pause'&&mode==='paused')paint(g,'play',0);
     if(this.stage==='done'&&g.done&&!['over','finish'].includes(mode))this.finishRound()
   }
 }
 effect(ev){
   if(!Array.isArray(ev))return;
   const [key,i,arg]=ev;if(i!==0&&i!==1)return;
   if(!['slash','dash','rise','cast','warn','guard','hit','ready','short','miss','skill','cinema','impact'].includes(key))return;
   if(key==='hit'&&(!arg||!Number.isInteger(arg.dmg)||arg.dmg<0||arg.dmg>1000||typeof arg.kind!=='string'))return;
   if(key==='slash'&&typeof arg!=='string')return;
   if(key==='short'&&i!==this.side)return;
   onEvent(key,g.units[i],arg)
 }
 emit(name,u,arg){
   if(!this.host)return;
   if(name==='end'){this.finishRound();return}
   if(this.events.length<24)this.events.push([name,u.i,arg]);
   if(name!=='short'||u.i===0)onEvent(name,u,arg)
 }
 snapshot(){
   if(!this.host||this.stage==='lobby'||!this.link.paired)return;
   if(this.link.write(['state',this.rev,Wire.pack(g),Math.round(intro*1000),this.events,unitInput(controls())])){
     this.events=[];this.sentAt=performance.now()
   }
 }
 input(edge=null){
   if(this.closed||this.stage!=='fight'||this.stalled)return;
   if(this.host){if(edge&&intro<.34)g.act(edge);return}
   const input=unitInput(controls()),key=input.join(','),now=performance.now();
   if(!edge&&key===this.lastControls&&now-this.lastSentInput<180)return;
   if(this.link.write(['input',this.rev,input,edge])){
     this.lastControls=key;this.lastSentInput=now;
     if(edge&&intro<.34)g.act(edge,1)
   }
 }
 pulse(){
   if(this.closed||room!==this)return;
   const now=performance.now(),dt=Math.min(.25,(now-this.lastPulse)/1000);this.lastPulse=now;
   if(mode!=='play'||this.stage!=='fight'||this.stalled||!this.link.open)return;
   if(this.host&&!this.acked)return;
   if(!this.host)this.input();
   if(this.host&&now-this.lastInput>750)this.remote=empty();
   if(this.host||this.predicted<.11){
     this.predicted+=dt;
     if(intro>.34)intro=Math.max(.33,intro-dt);
     else{
       intro=Math.max(0,intro-dt);debt+=dt;
       const local=controls();
       while(debt>=1/60&&mode==='play'){
         if(this.host)g.tick(1/60,local,this.remote);
         else g.tick(1/60,this.remote,local);
         debt-=1/60
       }
     }
   }
   if(this.host&&mode==='play'&&(now-this.sentAt>=48||this.events.length))this.snapshot()
 }
}
window.addEventListener('pagehide',()=>{if(room&&!room.closed)room.link.close()});
window.addEventListener('pageshow',e=>{if(e.persisted&&room){const invite=room.host?null:room.link.ticket;leaveRoom();if(invite)enterRoom(invite)}});
window.addEventListener('hashchange',openInvitation);
