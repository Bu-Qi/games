(() => {
'use strict';
const $=id=>document.getElementById(id),modal=$('modal'),KEY='coinTycoon_game_v1',HISTORY='coinTycoon_records_v1';
const set=(id,txt)=>{if($(id).textContent!==String(txt))$(id).textContent=txt};
const html=(id,markup)=>{if($(id).innerHTML!==markup)$(id).innerHTML=markup};
const all=s=>[...document.querySelectorAll(s)];
const mark=(attr,val,cls)=>all('[data-'+attr+']').forEach(el=>{const yes=el.dataset[attr]===String(val);el.classList.toggle(cls,yes);el.setAttribute('aria-pressed',yes)});
const read=(key,def=null)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
let saveFailed=false,dirty=false,started=false,marketOrigin='';
function write(key,val){
  try{localStorage.setItem(key,JSON.stringify(val))}
  catch{if(!saveFailed){saveFailed=true;set('saveLabel','本机存档不可用');toast('无法保存，进度仅在当前页面有效','error')}}
}
const M=Market.symbols, decimals={BTC:2,ETH:2,SOL:2,BNB:2,DOGE:5,QKI:5,XRP:4,PEPE:8};
let old=read(KEY),game;
try{game=new Game(2388,old?.data);if(!Number.isFinite(game.equity())||!M.every(s=>game.price(s)>0))throw Error()}
catch{old=null;game=new Game()}
let records=read(HISTORY,[]),sym=M.includes(old?.sym)?old.sym:'BTC',speed=old?.speed||1,sound=old?.sound??true;
let playing=false,timer,audioCtx,mode='spot',side='buy',type='market',lev=3,pct=0,interval=1,ma=true,tab='hold',sorting=0;
let bars=[],inspected=null,view='',guardKey,guardCtx,historyLimit=60;
const nf={},num=(n,k=2)=>(nf[k]??=new Intl.NumberFormat('en-US',{maximumFractionDigits:k,minimumFractionDigits:k})).format(n);
const price=(n,s=sym)=>num(n,decimals[s]),raw=(n,s=sym)=>n.toFixed(decimals[s]);
const qty=x=>x===0?'0':Math.abs(x)>=10000?num(x,2):Math.abs(x)>=10?num(x,4):Math.abs(x)<1e-8?'<0.00000001':num(x,8).replace(/\.?0+$/,'');
const signed=(n,k=2)=>(n<-.5*10**-k?'−':'+')+num(Math.abs(n),k);
const tone=n=>n<0?'down':'up',pad=n=>String(n).padStart(2,'0'),day=t=>Math.min(30,Math.floor(t/24)+1);
const time=t=>t>=720?'24:00':pad(t%24)+':00',stamp=t=>'第 '+day(t)+' 天 '+time(t);
const amountEl=$('amount'),priceEl=$('price');
const compact=n=>n>=1e8?num(n/1e8,2)+' 亿':num(n/1e4,1)+' 万';
const badges=[
 ['初次出手','完成第一笔交易','exchange'],['多线出击','交易 3 个不同的币种','bars'],['守株待兔','完成一次限价交易','check'],
 ['三次凯旋','完成 3 笔盈利卖出或平仓','star'],['大显身手','单笔落袋盈利达到 500 USDT','trend'],['币圈大亨','总资产曾达到 15,000 USDT','trophy']
];
function save(){write(KEY,{data:game.d,sym,speed,sound});dirty=false}
function flush(){if(dirty)save()}
window.addEventListener('storage',event=>{
 if(event.key===HISTORY){records=read(HISTORY,records);return}
 if(event.key!==KEY||!event.newValue)return;
 try{
   const copy=read(KEY),fresh=new Game(2388,copy.data);
   if(!Number.isFinite(fresh.equity())||!M.every(s=>fresh.price(s)>0))return;
   if(playing)run(false);
   dirty=false;
   game=fresh;Theater.reset();records=read(HISTORY,records);
   if(modal.open)dismiss();
   if(!available()&&pct)clearSize();
   render();
 }catch{}
})
function enableAudio(){
  if(!sound)return;
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioCtx??=new AC();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}
}
function beep(kind='tap'){
  if(!sound||!audioCtx||audioCtx.state!=='running')return;
  const notes={tap:[520],buy:[620,940],sell:[880,660],news:[710,710],got:[660,880,1320],error:[230,155]}[kind]||[540];
  notes.forEach((hz,i)=>{
    const t=audioCtx.currentTime+i*.072,o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type='sine';o.frequency.value=hz;o.connect(g);g.connect(audioCtx.destination);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.13);
    o.start(t);o.stop(t+.15);
  });
}
function toast(msg,cls=''){
  const node=document.createElement('div');node.className='toast '+cls;
  node.innerHTML=icon(cls==='error'?'info':cls==='got'?'trophy':'check');node.append(document.createTextNode(msg));
  const parent=$('messages');while(parent.childElementCount>=3)parent.firstChild.remove();parent.append(node);
  setTimeout(()=>node.remove(),3000);
}
function report(msg){
  beep('error');if(modal.open){set('err',msg);$('err')?.scrollIntoView({block:'nearest'})}else toast(msg,'error');
}
function spark(s){
  const v=game.d.m.bars[s].slice(-35).map(b=>b.c),min=Math.min(...v),max=Math.max(...v);
  const d=v.map((x,i)=>(i?'L':'M')+(i*80/(v.length-1)).toFixed(1)+','+(28-24*(x-min)/(max-min||1)).toFixed(1)).join('');
  const color=game.change(s)<0?'#ff587d':'#24d9a1';
  return '<svg class="spark" viewBox="0 0 80 32" preserveAspectRatio="none" aria-hidden="true"><path fill="'+color+'" opacity=".075" d="'+d+'L80 32H0Z"/><path fill="none" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke="'+color+'" stroke-width="1.55" d="'+d+'"/></svg>';
}
function marketList(){
  return [...M].sort((a,b)=>sorting*(game.change(b)-game.change(a))).map(s=>{
    const n=game.change(s);
    return '<button data-sym="'+s+'" class="market '+(s===sym?'chosen':'')+'"><span class="identity">'+coin(s)+'<b>'+s+'</b></span>'+spark(s)+'<span class="marketNum"><b class="'+(s==='PEPE'?'small':'')+'">'+price(game.price(s),s)+'</b><span class="'+tone(n)+'">'+signed(n)+'%</span></span></button>';
  }).join('');
}
function label(n){return n>0?'利好':n<0?'利空':'中性'}
function headline(){
  const e=game.d.m.news[0];set('when',time(e.t));set('headline',e.title);set('impact',label(e.impact));$('impact').className=e.impact?tone(e.impact):'';
}
function clock(){
  set('day',day(game.t));set('hour',time(game.t));
  const text=game.d.done?'结算':playing?'暂停':game.t||game.d.trades||game.d.orders.length?'继续':'开始';
  html('play',icon(game.d.done?'trophy':playing?'pause':'play')+text);
  $('play').setAttribute('aria-label',text+'模拟');
  mark('speed',speed,'sel');html('sound',icon(sound?'sound':'mute'));$('sound').setAttribute('aria-pressed',sound);
}
function assets(){
  const n=game.equity(),pl=n-Game.START;
  set('total',num(n));$('total').classList.toggle('long',n>=1000000);
  set('profit',signed(pl)+'  ('+signed(pl/100)+'%)');$('profit').className=tone(pl);
  $('progress').style.width=Math.min(100,n/Game.GOAL*100)+'%';set('percent',num(n/Game.GOAL*100,1)+'%');
}
const chart=new TradingChart($('chart'),b=>{inspected=b;legend()});
function aggregate(s,i){
  const series=game.d.m.bars[s];
  if(i===1)return series;
  if(i===24&&game.d.daily?.[s])return game.d.daily[s];
  const a=[];
  for(const b of series){
    const t=Math.floor(b.t/i)*i;
    let p=a.at(-1);
    if(!p||p.t!==t)a.push({...b,t});
    else{p.c=b.c;p.h=Math.max(p.h,b.h);p.l=Math.min(p.l,b.l);p.v+=b.v}
  }
  return a;
}
function legend(){
  $('legend').classList.toggle('inspect',!!inspected||!ma);
  if(!bars.length)return;
  const b=inspected||bars.at(-1),avg=n=>bars.length<n?'—':price(bars.slice(-n).reduce((t,x)=>t+x.c,0)/n);
  const ohlc=['开','高','低','收'].map((label,i)=>'<span>'+label+' <b class="'+tone(b.c-b.o)+'">'+price(b['ohlc'[i]])+'</b></span>').join('');
  html('legend',(!inspected&&ma?'<span class="a">MA7　'+avg(7)+'</span><span class="b">MA25　'+avg(25)+'</span>':ohlc)+'<span class="vol">成交额　'+compact(b.v)+'</span>');
}
function renderChart(){
  const n=game.change(sym),p=game.price(sym),a=game.d.m.bars[sym].slice(-24);
  const pair=coin(sym)+'<span>'+sym+'<small> / USDT</small></span>'+icon('down');
  html('pair',pair);html('mobilePair',pair+'<b class="'+tone(n)+'">'+price(p)+'　'+signed(n)+'%</b>');
  set('last',price(p));$('last').className=tone(n)+(sym==='PEPE'?' long':'');set('delta',signed(n)+'%');$('delta').className=tone(n);
  set('high',price(Math.max(...a.map(x=>x.h))));set('low',price(Math.min(...a.map(x=>x.l))));set('vol',compact(a.reduce((v,x)=>v+x.v,0)));
  document.querySelector('.stats').classList.toggle('stack',sym==='PEPE');
  bars=aggregate(sym,interval||1);
  chart.update({bars,interval:interval||1,mode:interval?'candle':'line',format:x=>price(x),markers:game.d.log.filter(r=>r.sym===sym),ma,asset:sym});
  legend();
}
const future=()=>mode==='futures',buy=()=>side==='buy',limit=()=>!future()&&type==='limit',usesCash=()=>future()||buy();
const available=()=>game.free(usesCash()?null:sym),amount=()=>pct?available()*pct/100:Number(amountEl.value);
function clearSize(){pct=0;amountEl.value='';mark('pct',0,'on')}
function setType(){
  clearSize();
  mark('mode',mode,'on');mark('type',type,'on');mark('side',side,'chosen');mark('lev',lev,'on');
  $('trade').classList.toggle('sell',!buy());
  $('types').hidden=future();$('leverage').hidden=!future();$('liquidation').hidden=!future();
  set('amountLabel',future()?'投入':buy()?'金额':'数量');set('unit',usesCash()?'USDT':sym);
  priceEl.readOnly=!limit();priceEl.value=limit()?raw(game.price(sym)):'';
  $('current').hidden=!limit();set('priceLabel',limit()?'限价':'价格');
  set('estimateLabel',future()?'合约价值':buy()?'预计买入':'预计到账');
  set('feeLabel',future()?'开仓费 (0.1%)':'手续费 (0.1%)');
  all('[data-side]').forEach(el=>el.textContent=el.dataset.side==='buy'?(future()?'做多':'买入'):(future()?'做空':'卖出'));
  updateForm();
}
function updateForm(){
  const free=available(),p=limit()?Number(priceEl.value):game.price(sym);
  if(!limit())priceEl.value='市价成交';
  set('available',usesCash()?num(free)+' USDT':qty(free)+' '+sym);
  if(pct)amountEl.value=usesCash()?(free*pct/100).toFixed(2):String(+(free*pct/100).toFixed(9));
  const a=amount(),valid=a>0&&p>0&&isFinite(a)&&isFinite(p),size=future()?a*lev/(1+lev*Game.FEE):buy()?a:a*p,fee=size*Game.FEE;
  set('fee',valid?(fee<.01?'<0.01':num(fee))+' USDT':'0.00 USDT');
  set('estimate',!valid?'— '+(!future()&&buy()?sym:'USDT'):future()?num(size)+' USDT':buy()?qty((a-fee)/p)+' '+sym:num(size-fee)+' USDT');
  if(future()){const dir=buy()?1:-1;set('liq',price(p*(dir-1/lev)/(dir-Game.FEE))+' USDT')}
  set('submit',game.d.done?'查看结算':(future()?lev+'× '+(buy()?'做多':'做空'):(limit()?'限价':'')+(buy()?'买入':'卖出'))+' '+sym);
}
function select(s,scroll=false){
  if(!M.includes(s))return;
  sym=s;inspected=null;chart.clear();chart.reset();setType();render();save();
  if(scroll&&mobile()&&!$('graph').classList.contains('big'))$('graph').scrollIntoView({block:'start',behavior:'smooth'});
}
const cell=(title,v,c='')=>'<div><small>'+title+'</small><span class="'+c+'">'+v+'</span></div>';
const holder=(s,title)=>'<button class="holder" data-pick="'+s+'">'+coin(s)+'<span>'+s+'<small>'+title+'</small></span></button>';
const mini=(attr,val,str,active=false)=>'<button class="mini '+(active?'accent':'')+'" data-'+attr+'="'+val+'">'+str+'</button>';
function holding(h,k){
  const c=!!h.sym,s=h.sym||k,p=game.price(s),cost=c?h.margin:h.cost,pl=c?game.pnl(h):h.qty*p-cost;
  const ord=c?h.lev+'× '+(h.dir===1?'多单':'空单'):'现货';
  const tp=h.tp||h.sl?'<small>'+(h.tp?'盈 '+price(h.tp,s):'')+(h.sl?' 损 '+price(h.sl,s):'')+'</small>':'';
  return '<div class="row">'+holder(s,ord)+cell(c?'保证金':'持仓数量',c?num(cost):qty(h.qty))+cell(c?'开仓价':'成本均价',price(c?h.entry:h.cost/h.qty,s)+tp)+cell(c?'强平价':'当前市值',c?price(h.liq,s):num(h.qty*p))+cell('浮动盈亏',signed(pl)+' ('+signed(100*pl/cost)+'%)',tone(pl))+'<div class="rowEnd">'+mini('guard',k,'止盈止损',h.tp||h.sl)+mini(c?'close':'sell',k,c?'平仓':'卖出',true)+'</div></div>';
}
function rows(){
  const d=game.d,spots=Object.entries(d.spot),n=spots.length+d.contracts.length;
  set('holdCount',n);set('orderCount',d.orders.length);set('dot',n||d.orders.length?n+d.orders.length:'');
  let out='';
  if(tab==='hold')out=spots.map(([s,h])=>holding(h,s)).join('')+d.contracts.map(c=>holding(c,c.id)).join('');
  if(tab==='orders')out=d.orders.slice().reverse().map(o=>'<div class="row">'+holder(o.sym,o.side==='buy'?'限价买入':'限价卖出')+cell('委托时间',stamp(o.t))+cell('委托价',price(o.limit,o.sym))+cell('当前价',price(game.price(o.sym),o.sym))+cell('已冻结',o.side==='buy'?num(o.amount)+' USDT':qty(o.amount)+' '+o.sym)+'<div class="rowEnd">'+mini('cancel',o.id,'撤单')+'</div></div>').join('');
  if(tab==='history')out=d.log.slice(0,historyLimit).map(o=>'<div class="row">'+holder(o.sym,'<span class="'+(o.side==='buy'?'up':'down')+'">'+o.action+'</span>')+cell('成交时间',stamp(o.t))+cell('成交价',price(o.price,o.sym))+cell('成交数量',qty(o.qty))+cell('手续费',num(o.fee,4))+'<div class="rowEnd">'+cell('已实现盈亏',o.profit==null?'—':signed(o.profit),o.profit==null?'weak':tone(o.profit))+'</div></div>').join('')+(historyLimit<d.log.length?'<button data-act="more" class="secondary">加载更多</button>':'');
  if(!out)out='<div class="empty">'+icon(tab==='hold'?'box':'list')+({hold:'暂无持仓',orders:'暂无待成交的限价委托',history:'暂无成交记录'}[tab])+'</div>';
  html('rows',out);
}
function switchTab(t){tab=t;historyLimit=60;mark('tab',tab,'on');rows();$('rows').scrollTop=0}
function render(){
  clock();assets();headline();html('markets',marketList());renderChart();updateForm();rows();
}
function handleEvents(){
  let ev=game.events.splice(0),trades=ev.filter(e=>e.action),badgesEarned=ev.filter(e=>e.badge!==undefined);
  const movie=Theater.handle(trades);
  if(game.d.done)return movie;
  const t=trades.at(-1);
  if(t&&!movie){
    const extra=trades.length>1?'等 '+trades.length+' 笔成交':t.profit!=null?'　盈亏 '+signed(t.profit):'　'+qty(t.qty)+' 枚';
    toast(t.sym+' '+t.action+extra,t.action.includes('强平')?'error':'');beep(t.side);
  }
  if(badgesEarned.length&&!movie){toast('成就解锁 · '+badges[badgesEarned.at(-1).badge][0],'got');beep('got')}
  if(!movie&&ev.some(e=>e.news)){beep('news');document.querySelector('.news').animate?.([{background:'#42315d'},{background:'#191931'}],{duration:1200})}
}
function submit(){
  if(game.d.done)return show('result');
  const a=amount(),first=!started&&game.t===0&&!game.d.trades&&!game.d.orders.length;
  if(pct===0&&amountEl.value&&!/^([0-9]+(\.[0-9]*)?|\.[0-9]+)$/.test(amountEl.value.trim()))return report('请输入有效的正数');
  if(!a&&available()>0)return amountEl.focus(),report('输入'+(usesCash()?'金额':'数量')+'或选择下单比例');
  const r=future()?game.open(sym,buy()?1:-1,a,lev):game.trade(sym,side,a,limit()?Number(priceEl.value):null);
  if(r==='pending'){switchTab('orders');toast('限价委托已挂出，触价后自动成交');beep('tap')}
  else switchTab('hold');
  clearSize();handleEvents();render();save();amountEl.blur();priceEl.blur();
  if(first&&!playing)run(true);
}
function run(v){playing=!!v&&!game.d.done;if(playing)started=true;clock();schedule()}
function schedule(){
  clearTimeout(timer);
  if(playing&&!modal.open&&!Theater.open&&!document.hidden)timer=setTimeout(()=>{advance(1);schedule()},1800/speed);
}
function advance(n){
  if(game.d.done)return show('result');
  dirty=true;for(let i=0;i<n&&!game.d.done;i++)game.advance();
  const sceneOpen=handleEvents();render();
  if(game.d.done){
    run(false);
    const d=game.d;
    records.unshift({cash:d.cash,dd:d.dd,trades:d.trades,seed:d.seed,peak:d.peak});records=records.slice(0,30);
    write(HISTORY,records);save();if(!sceneOpen){beep(d.cash>=Game.GOAL?'got':'sell');show('result')}
  }else if(Theater.open||n>1||game.t%4===0)save();
}
function stats(){
 const d=game.d,n=game.equity(),pl=n-Game.START;
 return '<div class="numbers">'+[
 ['总资产 (USDT)',num(n)],['总盈亏',signed(pl)+' ('+signed(pl/100)+'%)',tone(pl)],
 ['资产峰值',num(d.peak)],['最大回撤',num(d.dd*100)+'%'],['成交笔数',d.trades],['平仓胜率',d.closed?num(d.wins/d.closed*100,1)+'%':'—'],
 ['手续费合计',num(d.fees)],['最佳单笔盈利',num(d.best)]].map(([k,v,c])=>'<div><small>'+k+'</small><b class="'+(c||'')+'">'+v+'</b></div>').join('')+'</div>';
}
function curve(){
 const a=game.d.curve,lo=Math.min(...a)-100,hi=Math.max(...a)+100;
 const y=n=>(102-92*(n-lo)/(hi-lo)).toFixed(1),pts=a.map((v,i)=>(i?'L':'M')+(i*350/(a.length-1||1)).toFixed(1)+' '+y(v)).join(' ');
 const c=a.at(-1)>=10000?'#24d9a1':'#ff587d';
 return '<svg class="curve" viewBox="0 0 360 130" role="img" aria-label="从开局到现在的资产变化"><g transform="translate(5)"><path stroke="#414962" stroke-dasharray="4 4" d="M0 '+y(10000)+'h350"/><path d="'+pts+'" fill="none" stroke="'+c+'" stroke-width="2"/><circle cx="'+(a.length>1?350:0)+'" cy="'+y(a.at(-1))+'" r="3.5" fill="'+c+'"/><g fill="#a8b0c7" font-size="12"><text x="0" y="124">开局 10,000</text><text x="350" y="124" text-anchor="end">'+stamp(game.t)+'</text></g></g></svg>';
}
const primary=(act,label)=>'<button class="primary" data-act="'+act+'">'+label+'</button>';
const line=(act,label)=>'<button class="action" data-act="'+act+'">'+label+icon('chevron')+'</button>';
const msg=(key,str)=>'<h3>'+key+'</h3><p>'+str+'</p>';
function show(which){
  view=which;clearTimeout(timer);
  const d=game.d,n=game.equity(),earned=Object.keys(d.unlocked).length;
  let title,body;
  switch(which){
   case 'cinema':title='阿满剧场';body=Theater.gallery();break;
   case 'markets':title='选择交易币种';body='<div class="markets">'+marketList()+'</div>';break;
   case 'news':
    title='市场快讯';
    body='<p class="hint">模拟消息会影响随后几小时的行情，市场也可能反向波动。点选单币快讯可切换图表。</p>'+
     d.m.news.filter(e=>e.t>=0).map(e=>{
      const tag=e.sym==='ALL'?'div':'button';
      return '<'+tag+' class="item flash" '+(e.sym!=='ALL'?'data-sym="'+e.sym+'"':'')+'><time><span class="pill '+(e.impact?tone(e.impact):'')+'">'+label(e.impact)+'</span>'+stamp(e.t)+'</time><div>'+e.title+'</div></'+tag+'>';
     }).join('');break;
   case 'stats':
    title='资产曲线';body=stats()+curve()+'<p class="hint">按模拟小时记录总资产，虚线是初始本金。持仓按最新价估值，累计盈亏包含手续费。</p>'+line('scores','我的战绩');break;
   case 'scores':
    title='我的战绩';
    body='<div class="scoreTitle"><img src="cup.svg" alt=""><strong>30 天挑战</strong><span>结算目标 15,000 USDT · '+(n>=15000?'已达标，保持到结算':'还差 '+num(15000-n)+' USDT')+'</span></div>'+
     line(d.done?'result':'stats',d.done?'查看本局结算':'资产曲线与交易统计')+
     '<h3>本局成就　'+earned+' / '+badges.length+'</h3>'+
     badges.map(([k,v,i],j)=>'<div class="item '+(j in d.unlocked?'':'lock')+'"><div class="badge">'+icon(i)+'</div><div><b>'+k+'</b><small>'+v+'</small></div><label>'+(j in d.unlocked?'第 '+day(d.unlocked[j])+' 天':'未解锁')+'</label></div>').join('')+
     '<h3>最近战绩</h3>'+(records.length?records.map((r,i)=>'<div class="item"><b>'+(i?'前 '+i+' 局':'最近一局')+'</b><span>'+num(r.cash)+' USDT</span><label class="'+tone(r.cash-10000)+'">'+signed((r.cash-10000)/100)+'%</label></div>').join(''):'<p>完成首局后，战绩会保存在本机。</p>')+line('settings','挑战设置');break;
   case 'result':
    title='本局结算';
    body='<div class="scoreTitle"><img src="'+(n>=15000?'cup':'coin')+'.svg" alt=""><strong>'+(n>=15000?'挑战成功！':n<.01?'资金耗尽':n>10000?'盈利收官，尚未达标':'本次挑战未达标')+'</strong><span>最终资产 '+num(n)+' USDT · 解锁 '+earned+' 项成就</span></div>'+
    stats()+curve()+line('cinema','阿满剧场 · 本局回放')+primary('new','再来一局')+'<button class="secondary" data-act="scores">查看战绩</button>';break;
   case 'settings':
    title='游戏设置';
    body='<div class="flex"><b>交易音效</b>'+mini('act','toggle',sound?'已开启':'已关闭',sound)+'</div>'+
    line('cinema','阿满剧场 · '+(Theater.full?'自动播放':'精简提示'))+line('help','玩法说明')+line('scores','战绩与成就')+
    '<h3>30 天挑战</h3><p>当前进度　'+stamp(game.t)+'<br>离开页面时暂停，返回后可继续。存档保留在当前浏览器。</p>'+
    (d.done?primary('new','开启新一局'):'<button class="secondary" data-act="step">前进 1 小时并暂停</button><button class="danger" data-act="reset">重新开局</button>');break;
   case 'reset':title='重新开局？';body='<p>本局进度将被清除。新一局有全新的行情和 10,000 USDT 本金，已结算的战绩会保留。</p><div class="flex"><button class="secondary" data-act="dismiss">取消</button><button class="danger" data-act="new">确认重开</button></div>';break;
   case 'help':title='玩法说明';
    body=msg('30 天赚到 15,000 USDT','你有 10,000 USDT 模拟本金。第 30 天结束时，系统撤销委托、卖出所有现货并平掉合约，扣费后达到目标即可通关。')+
    msg('第一笔交易','点币种切换行情，选择买入或卖出，再输入金额或点比例。第一笔下单后自动开盘，也能点顶部的「开始」先观察。卖出和止盈止损在「我的持仓」中操作。')+
    msg('阿满剧场','第一笔成交就能解锁剧情。盈亏、止盈止损、连胜连亏和强平都会影响阿满的反应。剧情中的选择不影响交易结果。点顶部的「阿满剧场」可回放或改成精简提示。')+
    msg('掌控时间','1× 时每 1.8 秒走过 1 小时，可暂停或切换到 2×、5×。倍速右边的快进键会走到下一天，期间挂单、止损和强平均正常执行。查看弹窗时行情暂停。')+
    msg('读懂行情','每根 K 线对应一个周期。绿色代表收涨，红色代表收跌。MA7 和 MA25 是近 7 和 25 根 K 线的收盘均价。按住图表可看开高低收，B 和 S 标记买卖位置。')+
    msg('虚拟市场','价格和快讯由游戏生成，与真实市场无关。所有 USDT 都是游戏积分，无法充值或提现。')+line('rules','交易与结算规则')+primary('dismiss','知道了');break;
   case 'rules':title='交易规则';
    body=msg('现货','市价单按最新价成交，买入金额包含 0.1% 手续费，卖出按成交额扣除 0.1%。卖出比例按可用币数计算。持仓成本包含买入手续费。')+
    msg('限价委托','低于现价买入或高于现价卖出时，系统冻结相应资金或币数。K 线触及委托价后按该价成交。可立即成交的委托按当前更优价格成交。撤单可解除冻结。')+
    msg('逐仓合约','做多在价格上涨时盈利，做空在下跌时盈利。投入包含保证金和开仓费，开平仓都收名义成交额的 0.1%。保证金不足支付亏损和费用时强平，单仓最多损失这笔投入。游戏不计资金费率。')+
    msg('止盈止损','在持仓里设置触发价，触价后全额退出该仓位。现货会一并撤销同币卖单。每小时先处理已有仓位的止损、强平、止盈，再处理限价单。同根 K 线触及两端时按不利方向优先。')+
    msg('结算与存档','所有持仓以最新价计算浮动盈亏，平仓后才扣退出手续费。游戏记录最近 1,000 笔成交和 30 局战绩。')+primary('dismiss','知道了');break;
   case 'guard':{
    let c=typeof guardKey==='string'?d.spot[guardKey]:d.contracts.find(x=>x.id===guardKey);
    if(!c){schedule();return toast('该持仓已结束','error')}
    guardCtx={s:c.sym||guardKey,p:game.price(c.sym||guardKey),dir:c.dir||1};
    const {s,p,dir}=guardCtx;
    title=s+' 止盈止损';body='<p>当前价 <b>'+price(p,s)+'</b> USDT'+(c.liq?'<br>强平价 '+price(c.liq,s):'')+'</p>'+
    ['tp','sl'].map((k,i)=>'<div class="input"><label for="'+k+'">'+(i?'止损价':'止盈价')+'</label><input autocomplete="off" id="'+k+'" inputmode="decimal" placeholder="'+(dir*(i?-1:1)>0?'高于现价':'低于现价')+'" value="'+(c[k]?raw(c[k],s):'')+'"><span>USDT</span></div><div class="sizing">'+[2,5,8].map(v=>'<button data-guardpct="'+k+v+'">'+((i?-1:1)*dir>0?'+':'−')+v+'%</button>').join('')+'<button data-guardpct="'+k+'0">清除</button></div>').join('')+
    '<p class="hint">相对现价设置，留空则取消。触价时将退出全部'+(c.sym?'本笔合约。':s+' 现货并撤销该币卖单。')+'</p>'+primary('setguard','保存设置');break;
   }
   default:schedule();return;
  }
  set('modalTitle',title);html('content',body+'<div id="err" role="alert"></div>');
  $('content').scrollTop=0;if(!modal.open)modal.showModal();
}
function dismiss(){if(modal.open)modal.close();view='';schedule()}
function mobile(){return matchMedia('(max-width:750px)').matches}
function full(on){
 $('graph').classList.toggle('big',on);html('big',icon(on?'shrink':'expand'));
 $('big').title=on?'收起图表':'展开图表';$('big').setAttribute('aria-label',$('big').title);
}
function jump(id){
 if($('graph').classList.contains('big'))full(false);
 $(id).scrollIntoView({block:'start',behavior:'smooth'});mark('jump',id==='graph'?'top':id,'on');
}
function fresh(){
 dismiss();run(false);game=new Game(Math.floor(Math.random()*4294967295));
 Theater.reset();started=false;sym='BTC';speed=1;sorting=0;mode='spot';side='buy';type='market';lev=3;interval=1;ma=true;
 mark('int',1,'sel');$('ma').classList.add('active');$('ma').setAttribute('aria-pressed','true');html('sort','24h 涨跌'+icon('sort'));
 switchTab('hold');select('BTC');jump('top');beep('tap');toast('新的 30 天挑战已开启');
}
function soundToggle(){sound=!sound;enableAudio();beep('tap');clock();save()}
const actions={
 switchDrama:()=>{Theater.setPref();show('cinema')},
 play:()=>game.d.done?show('result'):run(!playing),skip:()=>advance(24-game.t%24),
 step:()=>{run(false);dismiss();advance(1);save()},
 sort:()=>{sorting=sorting===0?1:sorting===1?-1:0;html('sort',(sorting===1?'涨幅优先':sorting===-1?'跌幅优先':'24h 涨跌')+icon('sort'));html('markets',marketList())},
 big:()=>full(!$('graph').classList.contains('big')),
 ma:()=>{ma=!ma;$('ma').classList.toggle('active',ma);$('ma').setAttribute('aria-pressed',ma);renderChart()},
 in:()=>chart.zoom(1.28),out:()=>chart.zoom(1/1.28),
 fillPrice:()=>{priceEl.value=raw(game.price(sym));updateForm()},
 submit,sound:()=>{soundToggle();toast(sound?'音效已开启':'音效已关闭')},toggle:()=>{soundToggle();show('settings')},
 dismiss,new:fresh,more:()=>{historyLimit+=60;rows()},
 setguard:()=>{
   game.guard(guardKey,Number($('tp').value),Number($('sl').value));
   dismiss();rows();save();toast('止盈止损设置已更新');
 }
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 enableAudio();
 const a=b.dataset;
 try{
  if(a.act){if(a.act==='markets')marketOrigin=b.id;if(Object.hasOwn(actions,a.act))actions[a.act]();else show(a.act)}
  else if(a.trailer)Theater.trailer(a.trailer);
  else if(a.replay!=null)Theater.replay(+a.replay);
  else if(a.speed){speed=+a.speed;clock();schedule();save()}
  else if(a.jump){if(a.jump==='records')switchTab('hold');jump(a.jump)}
  else if(a.sym){const scroll=modal.open&&(view==='news'||marketOrigin!=='mobilePair');dismiss();select(a.sym,scroll)}
  else if(a.pick){select(a.pick);jump('graph')}
  else if(a.int){interval=+a.int;inspected=null;chart.reset();mark('int',interval,'sel');renderChart()}
  else if(a.mode){mode=a.mode;setType()}
  else if(a.side){if(side!==a.side){side=a.side;setType()}}
  else if(a.type){type=a.type;setType()}
  else if(a.lev){lev=+a.lev;mark('lev',lev,'on');updateForm()}
  else if(a.pct){pct=+a.pct;mark('pct',pct,'on');updateForm()}
  else if(a.tab)switchTab(a.tab);
  else if(a.sell){mode='spot';type='market';side='sell';select(a.sell);pct=100;mark('pct',pct,'on');updateForm();if(mobile())jump('trade');else $('trade').scrollIntoView({block:'nearest',behavior:'smooth'})}
  else if(a.cancel){game.cancel(+a.cancel);save();render();toast('已撤单，冻结资产已释放')}
  else if(a.close){game.close(+a.close);handleEvents();render();save()}
  else if(a.guard){guardKey=M.includes(a.guard)?a.guard:+a.guard;show('guard')}
  else if(a.guardpct){const k=a.guardpct.slice(0,2),v=Number(a.guardpct.slice(2)),{p,dir,s}=guardCtx;$(k).value=v?raw(p*(1+(k==='tp'?1:-1)*dir*v/100),s):''}
 }catch(err){report(err.message)}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(!el.matches('input'))return;
 if(el===amountEl){pct=0;mark('pct',0,'on')}
 if(el===amountEl||el===priceEl)updateForm();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open)full(false);
 if(e.key==='Enter'&&e.target.matches('input'))e.target.blur();
});
modal.addEventListener('close',()=>{view='';schedule()});
modal.addEventListener('click',e=>{
 const rect=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))dismiss();
});
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();schedule()});
window.addEventListener('scroll',()=>{
 if(!mobile())return;
 let at='top';
 const pos=window.innerHeight*.44;
 if($('trade').getBoundingClientRect().top<pos)at='trade';
 if($('records').getBoundingClientRect().top<pos)at='records';
 mark('jump',at,'on');
},{passive:true});
Theater.init({game:()=>game,sound:()=>sound,toggleSound:soundToggle,beep,save,stamp,modal,stop:()=>clearTimeout(timer),resume:schedule,result:()=>show('result')});
setType();render();if(!old)save();
if(new URLSearchParams(location.search).get('theater')==='1')show('cinema');
else if(game.d.done)show('result');
})();
