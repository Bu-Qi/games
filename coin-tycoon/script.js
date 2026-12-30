// 阿满剧场 – story beats never write to the simulated order book or its PRNG.
(() => {
'use strict';
const episodes={};
function scene(id,title,...beats){episodes[id]={title,beats}}
function choice(id,a,b){episodes[id].options=[a,b]}
// Frame, line, action, optional speaker.
scene('phone','辞职热线',
 [9,'老板！这单一赚，我就辞职！','阿满一手下单，一手拨通了电话。'],
 [10,'卖完再打。上回你辞了六次。','电话那头，老板连茶杯都没放下。','老板']);
scene('rocket','十倍的排场',
 [8,'听见没？这是引擎的轰鸣！','阿满把转椅当成了驾驶座。'],
 [12,'刹车呢？我这椅子怎么没刹车？！','转椅原地转了八圈，耳机线拧成了麻花。']);
scene('greed','提前退休',
 [1,'我算过了，照这个速度……','阿满掰着指头算到了下周三。'],
 [2,'哈哈哈哈！我现在就退休！','他一脚蹬开桌子。'],
 [12,'等等！谁帮我把线解一下！','转椅弹了回来，退休生涯持续了三秒。']);
scene('green','金光闪闪',
 [1,'看这根线，这哪是行情？','阿满整张脸贴到了屏幕上。'],
 [14,'这是我新车的海岸线！','他闭上眼，连海风的味道都闻到了。'],
 [0,'……谁把电风扇开这么大？','再睁开眼，手里还握着鼠标。']);
scene('ouch','假装没看见',
 [4,'刚刚那个数字，是带减号吗？','他摘下耳机，倒着看了三遍。'],
 [15,'只要我不露头，它就找不到我。','阿满缩进了被子，只给手机留了个洞。']);
scene('red','室内暴雨',
 [4,'奇怪，屋里怎么有滴水声？','显示器旁边出现了一小摊水。'],
 [5,'快捞！我的空格键漂走了！','阿满的眼泪冲出两道水柱。']);
scene('egg','蛋的自由',
 [1,'师傅！今天给我的面加个蛋！','阿满拍着柜台，声音响彻整条街。'],
 [11,'煎的，还是卤的？','面馆师傅已经把蛋举到半空。','面馆师傅'],
 [4,'我再数数小数点……给我闻一下吧。','他默默撤回了那只碗。']);
scene('firstwin','这回真赚了',
 [1,'到账了！这回可不是浮盈！','阿满把成交记录放大了三倍。'],
 [2,'哈哈哈！这笔钱，我要花在……','他高举双手，转椅发出一声惨叫。']);
scene('windfall','满总登基',
 [2,'哈哈哈！都起来，都起来！','阿满从椅子上蹦了起来，金币漫天飞舞。'],
 [3,'从今天起，请叫我满总！','他戴上金冠，把办公椅封为龙椅。']);
scene('double','连胜发布会',
 [9,'连续赚钱的秘诀？请大家安静！','阿满清了清嗓子，摆好采访姿势。'],
 [3,'记者朋友们，一个一个问！','屋里唯一的听众，是一台电风扇。']);
scene('tinyLoss','调料包保卫战',
 [8,'才亏这么点，我会心疼吗？','阿满面带微笑，缓缓走进厨房。'],
 [5,'这半包调料……明天还能用！','他把调料包对折，眼泪刚好够泡面。']);
scene('loss','谁动了我的钱',
 [4,'这不对啊，我刚才还看见它了！','阿满把显示器翻过来，抖了两下。'],
 [5,'我的钱呢？掉桌子底下了？！','他趴在地上，一边找一边哭。']);
scene('plunge','一夜入冬',
 [4,'等等！刚才谁关了暖气？','屏幕一红，房间里骤降三十度。'],
 [15,'我现在唯一能盖住的，只有这床被子。','他把自己卷成了一根春卷。']);
scene('rage','键盘负全责',
 [0,'我想明白了。每次亏钱都有它！','阿满把目光缓缓移向键盘。'],
 [6,'就是你！给我赔钱！','咔嚓！键帽在房间里下了一场雨。'],
 [7,'……还得再赔一把键盘。','一颗回车键落进了他的泡面里。']);
scene('liquidated','人没事，仓没了',
 [4,'这个红灯怎么还会闪啊？！','警报响起，他慌忙扑向控制台。'],
 [13,'等等！这个按钮到底管什么的？','整个桌面都跟着猛地一震。'],
 [7,'哦……原来是把我这单清空了。','黑烟散去，阿满的头发还在冒烟。']);
scene('sl','紧急制动',
 [13,'停停停！收工！','触到止损线，阿满一掌拍下红按钮。'],
 [15,'我没事。我要跟被子单独待一会儿。','他把房门反锁，还顺手把灯关了。']);
scene('tp','落袋为安',
 [0,'一动不动……来了！','止盈委托成交，阿满屏住了呼吸。'],
 [2,'哈哈哈！这回谁也拿不走啦！','他扑上去抱住了显示器。']);
scene('return','王冠回来了',
 [8,'刚才谁把我的王冠收起来了？','阿满推开被子，终于又赚回了一笔。'],
 [16,'先等等，我把里面的面吃完。','这几天，王冠一直被他当碗用。']);
scene('carLoss','跑车倒带',
 [14,'新车的颜色我都想好了！','阿满还在回味上回的兜风。'],
 [4,'什么？刚刚那单亏了？！','海风戛然而止。'],
 [12,'师傅！麻烦把我送回工位！','阿满连人带椅，原路飞了回去。']);
scene('eggLoss','熟客赊账',
 [11,'满总，今天还是十个蛋？','师傅隔着半条街就认出了阿满。','面馆师傅'],
 [5,'今天……把上回的蛋壳煮点汤吧。','他捧着空碗，泪如泉涌。']);
scene('rebound','销假回城',
 [15,'我说了，谁来也不开门！','被窝里传出一声闷响。'],
 [1,'等一下……这一单赚了？！','阿满从被子里弹了出来。'],
 [8,'快！把灯打开！我又可以了！','他一口气做了三个俯卧撑。']);
scene('keysWin','新键盘基金',
 [7,'上一把键盘，走得很突然。','阿满看着满桌散落的键帽。'],
 [1,'钱到账了？买两把！','他终于敢打开购物车。'],
 [8,'一把用，一把专门拿来掰！','阿满郑重其事地按下仅存的回车键。']);
scene('noChange','不赚不赔',
 [0,'我忙了半天，到底忙了些什么？','阿满对着成交单陷入沉思。'],
 [10,'至少证明了，你今天没在上班。','老板终于放下了茶杯。','老板']);
scene('complete','满总，醒醒！',
 [3,'三十天！朕的江山打下来了！','挑战达标，阿满加冕登基。'],
 [9,'老板！这回我真要退休了！','他再一次拨通了那串熟悉的号码。'],
 [17,'满总，醒醒！午休结束了！','一只手拍了拍趴在键盘上的阿满。','老板']);
scene('almost','差点就辞了',
 [1,'好消息，我赚到了！','阿满的手已经摸到了手机。'],
 [10,'坏消息，离目标还差一点。','老板在旁边默默补了一句。','老板'],
 [11,'先吃个蛋，下回再庆祝。','面馆师傅给阿满端上了热汤。','面馆师傅']);
scene('finished','明天准时',
 [5,'谁能想到，三十天这么快……','阿满从面汤里捞回了那颗空格键。'],
 [9,'老板，还是我。明天我准时到！','他第一次主动给老板报了到。'],
 [8,'等着！下回我连蛋带面一起赢回来！','拼好键盘，阿满又坐直了。']);
scene('flat','整月全勤',
 [0,'三十天过去，本金一分都没少！','阿满盯着账户余额，十分满意。'],
 [10,'满勤奖给你。记得明天继续上班。','老板默默在考勤表上打了勾。','老板']);
const winChoice=[['开跑车兜风','car',[14,'油门踩到底！今天的海风都是甜的！','阿满在脑内绕海岸公路跑了三圈。']],['请全桌吃蛋','egg',[11,'满总，十个煎蛋！还是你一个人吃？','面馆师傅把煎锅抡出了残影。','面馆师傅']]];
const loseChoice=[['质问键盘','keys',[6,'坦白从宽！……哎，怎么断了？！','他刚一用力，键帽就弹到了天花板。']],['躲进被窝','hide',[15,'对外就说，我正在闭关修炼。','阿满一头钻进被窝，手机亮度调到最低。']]];
for(const id of ['firstwin','windfall','double','tp'])choice(id,...winChoice);
for(const id of ['loss','plunge','sl'])choice(id,...loseChoice);
const name=id=>episodes[id]?.title||'阿满剧场';
const face=s=>s.choice!=null&&episodes[s.id]?.options?.[s.choice]?episodes[s.id].options[s.choice][2][0]:episodes[s.id]?.beats.at(-1)[0]??0;
function state(d){
 if(!d.story)d.story={clips:[],mood:0,run:0,flags:{},lastFloat:-100,lastAside:-100,side:0,thread:'',change:0};
 return d.story;
}
const priority={liquidated:100,rage:82,carLoss:74,eggLoss:74,rebound:74,keysWin:74,windfall:70,phone:34,rocket:20};
function scan(game,trades){
 const d=game.d,s=state(d),t=game.t;
 let best=null;
 function add(id,pnl=null,order=null,live=false){
   const ep={id,t:order?.t??t,pnl,sym:order?.sym||'',action:order?.action||'',live};
   s.clips.unshift(ep);s.clips.length=Math.min(60,s.clips.length);
   s.flags[id]=(s.flags[id]||0)+1;
   if(!best||(priority[id]||50)>=(priority[best.id]||50))best=ep;
 }
 if(d.done){
   const lastCrash=trades.filter(o=>o.action.includes('强平')).at(-1);
   if(lastCrash)add('liquidated',lastCrash.profit,lastCrash);
   const v=d.cash-Game.START;
   add(d.cash>=Game.GOAL?'complete':v>.005?'almost':v<-.005?'finished':'flat',v);
   best=s.clips[0];if(lastCrash)best.crash=true;
   s.mood=face(best);return {episode:best};
 }
 for(const o of trades){
   if(o.profit==null){
     const first=!s.flags.phone,zoom=o.action.includes('10×')&&!s.flags.rocket;
     if(zoom)add('rocket',null,o);
     if(first){add('phone',null,o);if(zoom)best.boost=true}
     continue;
   }
   const n=o.profit,dir=n>0?1:n<0?-1:0;
   const previous=s.run;
   s.run=Math.sign(previous)===dir?previous+dir:dir;
   let id;
   if(o.action.includes('强平'))id='liquidated';
   else if(dir===0)id='noChange';
   else if(dir>0){
     if(s.thread==='keys'||s.thread==='hide'){id=s.thread==='keys'?'keysWin':'rebound';s.thread=''}
     else if(previous<0)id='return';
     else if(o.action.includes('止盈'))id='tp';
     else if(n>=300)id='windfall';
     else if(s.run>=2&&s.run%2===0)id='double';
     else if(n<15)id='egg';
     else id='firstwin';
   }else{
     if(s.thread==='car'||s.thread==='egg'){id=s.thread==='car'?'carLoss':'eggLoss';s.thread=''}
     else if(s.run<=-2&&s.run%2===0)id='rage';
     else if(o.action.includes('止损'))id='sl';
     else if(n<=-250)id='plunge';
     else if(n>-15)id='tinyLoss';
     else id='loss';
   }
   add(id,n,o);
 }
 const holdings=Object.entries(d.spot);
 const floating=holdings.reduce((a,[k,h])=>a+h.qty*game.price(k)-h.cost,0)+d.contracts.reduce((a,c)=>a+game.pnl(c),0);
 const basis=holdings.reduce((a,[k,h])=>a+h.cost,0)+d.contracts.reduce((a,c)=>a+c.margin,0);
 const ratio=basis?floating/basis:0,sign=Math.sign(floating);
 let aside=null;
 if(!basis){s.side=0;s.change=0}
 if(!best&&!trades.length&&basis&&Math.abs(ratio)>.002){
   const level=Math.abs(ratio)>=.075||Math.abs(floating)>=450?2:1;
   const major=level===2||Math.abs(ratio)>=.025||Math.abs(floating)>=120;
   const kind=sign>0?(level===2?'green':'greed'):(level===2?'red':'ouch');
   if(major&&!s.flags[kind]&&t-s.lastFloat>=24&&t-(s.clips[0]?.t??0)>=3){
     add(kind,floating,null,true);s.lastFloat=t;
   }else if(t-s.lastAside>=6&&(s.side!==sign||s.change!==level)){
     aside={value:floating,frame:sign>0?(level===2?2:1):(level===2?5:4)};
     s.lastAside=t;s.mood=aside.frame;
   }
   s.side=sign;s.change=level;
 }
 if(best){s.mood=face(best);s.lastAside=t-4}
 return {episode:best,aside};
}
function pick(d,ep,idx){
 const option=episodes[ep.id]?.options?.[idx];
 if(!option)return;
 ep.choice=idx;
 const s=state(d);s.thread=option[1];s.mood=option[2][0];
}
globalThis.TycoonDrama={episodes,face,state,scan,pick,name};
})();
