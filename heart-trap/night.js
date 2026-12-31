/* Optional episodes. Keep the main run, wallet and evidence untouched.
   The age acknowledgement and these branch choices last only for the open page. */
const Night=(()=>{
 const info={
  a:['假戏真吻','长街酒店','20:23','「今晚，哪个吻算真的？」','waltz'],
  b:['第二把钥匙','她的公寓','23:07','「今晚留下来，好不好？」','stay'],
  c:['暗房关灯前','冲印暗房','22:31','「关掉相机，再靠近一点。」','redlight']
 };
 const films={
  waltz:['假戏真吻','林晚','night/a1',7],
  stay:['第二把钥匙','沈知遥','night/b1',7],
  redlight:['暗房关灯前','许橙','night/c1',7],
  lamplight:['灯熄以后','沈知遥','night/room',10]
 };
 const beat=(pic,at,desc,line,opts,film=null)=>({pic,at,desc,line,opts,film});
 const end=(pic,title,desc,line)=>({pic,title,desc,line});
 const script={
  a0:beat('a0','20:23','红酒还没开。林晚把你领到雨窗前，伸出手。刚才那张写着台词的纸条，还硌在你的西装口袋里。','男朋友，敢不敢跟我跳一支没排练过的舞？',[
   ['接住她的手，跟她走进舞池','a1'],['「先说好，今晚只跳舞。」','a2'],['「我想知道纸条是谁写的。」','a3']]),
  a1:beat('a1','20:25','她搭着你的肩，脚尖不小心踩上你的皮鞋。两个人都笑了。乐声慢下来，她的目光落在你唇上。','前任的事先放一边。我现在想吻你，可以吗？',[
   ['「可以。」低下头回应她','a4'],['「先这样抱着，行吗？」','a2'],['松开手，问她是谁在拍照','a3']]),
  a2:beat('a1','20:27','她说了声好，手仍搭在你的肩上。一曲结束，玻璃里映出一个举着手机的服务生。你们退开一步，他也放下了手机。','不好意思，我应该早点告诉你。今晚的照片，店里想拿去做宣传。',[
   ['请他当面删掉照片，再问谁订的桌','a3'],['让他删掉，陪林晚去门外透气','a7']]),
  a3:beat('a3','20:29','她从戒指盒里抽出一张折得很小的单据。七号桌，双人庆典，预订时间比你们见面早了近半小时。','你要是还想跟我坐一会儿，咱们换家店。戒指就留在这里。',[
   ['「那，去街对面吃碗面？」','a7'],['记下预订时间，叫经理过来','a8']]),
  a4:beat('a2','20:28','吻结束时，她的手还在你颈后。手机第二次震动，她才松开你。屏幕上只写了一个「8」。','要是待会儿我让你帮个忙，你会不会觉得，刚才那个吻也是安排好的？',[
   ['「吻归吻。先说说七号桌。」','a3'],['「我更想知道，刚才你在想谁？」','a5'],['「别回那条消息了。出去走走？」','a7']],'waltz'),
  a5:beat('a1','20:30','林晚半晌没说话，忽然抬手抹掉你唇边的口红。她在你耳边报了个数，一万二千八。','我在想，要是你付了这笔钱，明天我还好不好意思约你。',[
   ['「我不买单。但明天可以再见。」','a7'],['「你们到底按什么算提成？」','a8'],['替她付了这笔模拟账单','a6']]),
  a6:end('a2','没有署名的吻','第二天，你等来的只有一张酒店电子小票。再点进她的头像，昨晚那张合影已经成了酒廊的新广告。','她撤回过一句话。你只在通知栏里看见了开头。对不起。'),
  a7:end('a0','卸了妆以后','林晚把戒指还给前台，在面馆洗掉了口红。你们聊了一个小时，谁都没再提买单。临走，她在餐巾上留下了一个名字。','「下回，用这个名字叫我。」'),
  a8:end('a3','第一个问题','经理取来预订单，背面写着推广人的编号。你没有替她付款。她离开前，又把那张小抄塞回了你的口袋。','纸条背面多了一行手写字。跳舞是我自己想的。'),

  b0:beat('b0','23:07','去看新画廊的前一晚，沈知遥第一次把家门钥匙放进你掌心。半开的鞋柜里，多了一双你的尺码。','交往三个月了。今晚留下来，试试明早在同一张床上醒来？',[
   ['「好啊。现在能吻你吗？」','b1'],['「想留下，不过今晚只想抱着你。」','b5'],['「这把钥匙，是想让我搬来吗？」','b4']]),
  b1:beat('b1','23:09','她点点头，说「我也想」。你们的额头碰在一起。厨房烧水的壶刚好跳了，两个人都吓了一跳。','你每次紧张就去倒水。这次，能不能先亲我？',[
   ['吻她，留下过夜','b2'],['笑着抱住她，先聊聊天','b5'],['「我今晚还没准备好。」','b8']]),
  b2:beat('b2','23:24','两杯茶凉在床头。她把发簪放在钥匙旁，放下头发，翻过身认真地看着你。','我想和你做爱。你呢？只想睡在一起也可以。',[
   ['「我也想。我们用安全套。」','b3'],['「我们先说清楚，今晚意味着什么？」','b9'],['「今天只抱着睡，好吗？」','b5']],'stay'),
  b3:beat('eyes','23:31','她点头，把未拆封的安全套放在床头。你们都把手机调成了静音。你问她，还有什么想说的。','灯先留着。谁想停，我们就停。你还愿意吗？',[
   ['「愿意。」牵起她的手，播放动画','b6'],['「我改主意了，抱抱就好。」','b5'],['停下来，今晚回家','b8']]),
  b4:beat('b1','23:13','厨房里，冰箱上贴着一张两个人的采购清单。她说可以把书房腾给你，房租一人一半。最后一行却写着「画廊筹备款」。','我们要是真的一起生活，钱是不是也该放在一起了？',[
   ['「房租可以分摊，画廊得另算。」','b9'],['「先把账列清楚，今天我回家。」','b8']]),
  b5:beat('room','23:42','「当然可以。」她把手放在你手心，你们躺着听完了一整张唱片。快睡着的时候，她突然问你醒着没。','明天去看画廊，要是你不喜欢，可以直接告诉我吗？',[
   ['「好。咱们先从一起吃早餐开始。」','b7'],['「我会实话实说，也想先看看合同。」','b10']]),
  b6:beat('hands','06:42','天亮时，她还牵着你的手。你以为她睡着了，刚想抽身去做早餐，她轻轻捏了捏你的手指。','昨晚你答应了留下。那把钥匙，你也愿意一直带着吗？',[
   ['「愿意。但画廊的钱，咱们分开谈。」','b10'],['「先把周末留给彼此，好不好？」','b7']],'lamplight'),
  b9:beat('b1','23:26','她想了一会儿，把钥匙推到桌子中间。「我怕你明天一说不投资，就又把钥匙还给我。」你告诉她，交往和合伙是两件事。','那我重新问一次。今晚你想和我更亲密一点吗？',[
   ['「想。先说好要用安全套。」','b3'],['「我想先抱着你，好好睡一觉。」','b5'],['把钥匙留下，给彼此一点时间','b8']]),
  b7:end('b3','两份早餐','她把煎得最好看的那个鸡蛋拨进你盘里，第一次跟你讲起她开画廊失败的那一年。出门时，你们把钥匙挂回了玄关。','「下个星期六，早餐换你做。」'),
  b8:end('b0','门外的晚安','她送你到电梯口，没有追问。到家时你收到两条消息，第一条说晚安，第二条是明天见面的地址。','钥匙留在她家。你们还有时间想清楚。'),
  b10:end('b3','钥匙和账本','她同意把生活费和生意分开。早餐后，你问起那笔筹备款，她发来一张转账截图。照片下边缘恰好切在「交易状态」上方。','一起醒来的约定兑现了。那笔钱，还要再查。'),

  c0:beat('c0','22:31','老桥拍照那天的两周后，许橙约你来冲印合照。安全灯亮着。第一张照片里，你看向镜头，她却在看你。','这张我藏了两周。你猜，按下快门之前我想做什么？',[
   ['「猜不出来，你可以示范一下。」','c1'],['「我想拍一张只给彼此的照片。」','c2'],['「让我看看另外那张。」','c5']]),
  c1:beat('c1','22:36','她绕过晾照片的细绳，离你只剩半步。你低头看了眼相机。她笑了，伸手把电源拨到关。','那天就想吻你了。现在可以吗？',[
   ['「可以。」靠近她','c3'],['「先让我缓缓，牵手可以吗？」','c5']]),
  c2:beat('c2','22:35','你提议把两个人依偎的样子拍下来。她拿起相机，却没按快门。暗房里只有水滴落进托盘的声音。','我想和你亲近，但不想留下亲密照。哪怕只有我们两个能看。',[
   ['「好，收起相机。你刚才想说什么？」','c1'],['「明白。那拍两个人的影子呢？」','c6'],['「那就不拍。我们去散步吧。」','c7']]),
  c3:beat('c1','22:39','吻到一半你们撞上晾片绳，水珠落了一脖子。她笑着把毛巾递给你。你的手机响了，发消息的又是那个同头像的账号。','「有人拍下了你们刚才的事。」……后面还有什么？',[
   ['读完消息，先别点开附件','c4'],['问她这里还有谁能进来','c8']],'redlight'),
  c4:beat('c2','22:40','对方发来一张模糊的背影，说付钱就删掉原片。许橙指了指照片里的人。那件外套袖口还破着洞。','去年江边展览的废片。你看，连路灯的位置都没变。',[
   ['把旧照片和消息一起留存','c9'],['不回复，牵着她去江边吹风','c7']]),
  c5:beat('c0','22:37','她从水里夹起第二张相纸。风吹乱了两个人的头发，你的手悬在她肩膀上方，像在等一句允许。','那天你要是问，我会说可以。今天也可以。要不要牵手？',[
   ['握住她的手，走到路灯下','c7'],['「好。能把我们的影子拍下来吗？」','c6']]),
  c8:beat('c2','22:40','许橙把门推开，门外的走廊亮了灯。你们一起把那张所谓的偷拍照放大。画面里根本没有暗房，只有一盏熟悉的路灯。','你还记得老桥那本手册吗？我去把它找出来。',[
   ['对照手册，保存这段威胁消息','c9'],['「等会儿再找。陪我吹吹风吧。」','c7']]),
  c6:end('c3','两道影子','她点头同意了。你们在路灯下挪了好几次位置，终于让两道影子在旧砖墙上轻轻碰到了一起。','「这张，可以挂在我们的客厅吗？」'),
  c7:end('c3','没有底片的夜晚','她把相机锁进柜子。沿江走了两公里，你们在每个红灯前都故意慢下脚步。','「别走太快。这次我没带相机，得靠自己记。」'),
  c9:end('c0','旧照片，新谎言','许橙找到同一张底片。你们留存了威胁消息，向平台举报了冒名账号。深夜，她第一次从自己的号码打来电话。','「我还是想听你亲口说一声晚安。」')
 };
 const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.3A9.4 9.4 0 0 1 9.7 3a9.4 9.4 0 1 0 11.3 11.3Z"/><path d="M17 3v6m-3-3h6"/></svg>';
 const landing=()=>act('night',moon+'深夜番外 <small>18+</small>','nightEntry');
 const selection=new Set(),seen=new Set();
 let admitted=false,active=false,at='',stack=[],current='',pending='';
 const world=()=>$('#nightWorld');
 function open(to=''){
   if(active)return;
   pending=['a','b','c','lamplight'].includes(to)?to:'';
   if(admitted){enter();return}
   panel(pending==='lamplight'?'灯熄以后':'深夜番外',
    '<div class="nightWarning"><div>'+moon+'<span>18+</span></div><h3>'+(pending==='lamplight'?'沈知遥 · 卧室篇':'三个夜晚，三段私密故事')+'</h3><p>仅限满 18 岁的玩家。含亲吻、留宿和性话题，角色均为虚构成年人。番外独立游玩，不改变主线存档。</p></div><div class="buttons nightActions">'+act('close','返回')+act('admit','进入成人番外','btn red grow')+'</div>');
 }
 function songTo(file){song.pause();song.setAttribute('src',file);song.load();music()}
 function enter(){
   dismiss();admitted=true;active=true;$('#frame').hidden=true;world().hidden=false;$('#tip').className='';
   songTo('afterhours.mp3');
   if(pending)start(pending);else shelf()
 }
 function exit(){
   if(!active)return;
   active=false;at='';stack=[];current='';world().innerHTML='';world().hidden=true;
   $('#frame').hidden=false;songTo('nocturne.mp3');window.scrollTo(0,0)
 }
 function put(html){
   world().innerHTML=html;
   window.scrollTo(0,0);
   world().focus({preventScroll:true})
 }
 function shelf(){
   at='';stack=[];current='';
   let cards=chapters.map((c,i)=>{
    const [title,loc,time,intro]=info[c.id],n=Object.keys(script).filter(k=>k[0]===c.id&&script[k].title&&seen.has(k)).length;
    return act('nstart:'+c.id,'<img src="night/'+c.id+'0.webp" alt=""><div><small>'+c.name+'　/　'+c.age+' 岁</small><h3>'+title+'</h3><p>'+intro+'</p><span>结局 '+n+' / 3</span></div>'+I('play'),'nCard n'+c.id);
   }).join('');
   put('<section class="nightIndex"><header class="spread"><div class="nIndexTitle"><small>'+moon+'心动暗局　/　18+</small><h1>深夜番外</h1></div><div class="row controls">'+soundButton()+round('nexit','x',run?'返回主线':'返回主界面')+'</div></header>'+
    '<div class="nCards">'+cards+'</div>'+act('nstart:lamplight','<img src="night/room.webp" alt=""><span><small>沈知遥　/　手绘动画</small><b>灯熄以后</b></span><i>'+I('play')+'卧室篇</i>','nSpecial')+
    '<footer class="spread"><small>本页记录 '+seen.size+' / 9 个结局，刷新后清空</small>'+act('nexit',I('back')+(run?'返回主线':'返回首页'),'textbtn')+'</footer></section>');
 }
 function start(id){
   if(!active)return;
   current=id;stack=[];show(id==='lamplight'?'b3':id+'0',true)
 }
 function show(id,forward){
   const n=script[id];if(!n||!active)return;
   at=id;const k=id[0],c=ch(k),[title,loc]=info[k],final=!!n.title;
   const clip=n.film;
   if(final)seen.add(id);
   if(clip)selection.add(clip);
   let prompt=final?'<small class="nEnd">番外结局　/　'+c.name+'</small><h2>'+n.title+'</h2>':
    '<div class="when">'+I('pin')+(id==='b3'||id==='b6'||id==='b5'?'卧室':loc)+'<time>'+n.at+'</time>'+(clip?act('nreplay',I('play')+(db.autoplay===false?'播放短剧':'重播短剧'),'filmReplay'):'')+'</div>';
   let choices=final?'<div class="buttons">'+act('nstart:'+current,I('history')+'重玩','btn red')+act('nshelf','其他番外')+'</div>':
    '<div class="opts">'+n.opts.map(([label,target],i)=>act('nchoose:'+i,'<i>'+String.fromCharCode(65+i)+'</i><span>'+label+'</span>'+(script[target].film?I('play'):''),'opt')).join('')+'</div>';
   put('<article class="nightBeat"><div class="nFrame"><img class="nArt art-'+n.pic+'" alt="" src="night/'+n.pic+'.webp"></div><header class="spread"><div class="row">'+round('nshelf','menu','番外目录')+'<div><small>深夜番外　/　'+c.name+'</small><h2>'+(id==='b3'||id==='b6'?'灯熄以后':title)+'</h2></div></div><div class="row controls">'+soundButton()+round('nexit','x',run?'返回主线':'退出番外')+'</div></header>'+
    '<div class="nBody'+(final?' nClosing':'')+'">'+prompt+'<p class="nDesc">'+n.desc+'</p><p class="nQuote">'+(final?n.line:'“'+n.line+'”')+'</p>'+choices+'</div>'+
    '<footer class="spread">'+act('nback',I('back')+(stack.length?'上一步':'番外目录'),'textbtn')+
    '<small>'+(final?'已收录':'选择你的回应')+'</small>'+act('nshelf',I('chapters')+'换一篇','textbtn')+'</footer></article>');
   if(clip&&forward&&(db.autoplay!==false||clip==='lamplight'))play();
 }
 function choose(i){
   const dest=script[at]?.opts?.[i]?.[1];if(!dest)return;
   stack.push(at);show(dest,true)
 }
 function back(){if(stack.length)show(stack.pop(),false);else shelf()}
 function play(){
  const id=script[at]?.film;
  if(id&&active&&selection.has(id))Cinema.open(id,false)
 }
 function key(e){
  if(e.key==='Escape'){if(at)shelf();else exit()}
  else if(/^[123]$/.test(e.key))choose(+e.key-1)
 }
 function movie(id){if(active&&script[at]?.film===id)return films[id]}
 return {open,landing,enter,exit,shelf,start,choose,back,key,play,movie,active:()=>active};
})();
