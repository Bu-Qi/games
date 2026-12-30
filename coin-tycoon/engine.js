/* All prices, balances and events belong to a local single-player simulation. */
(function(){
'use strict';
const START=10000,GOAL=15000,END=720,FEE=.001;
const sum=(a,f)=>a.reduce((r,x)=>r+f(x),0);
const positive=x=>Number.isFinite(x)&&x>0;
const ok=(condition,message)=>{if(!condition)throw new Error(message)};
class Game{
  constructor(seed=2388,data){
    this.d=data||{m:Market.create(seed),cash:START,spot:{},orders:[],contracts:[],log:[],curve:[START],peak:START,dd:0,id:0,done:false,closed:0,wins:0,fees:0,trades:0,best:0,filled:0,unlocked:{},kinds:[],seed};
    this.events=[];
    if(!this.d.daily){
      this.d.daily={};
      for(const sym of Market.symbols){this.d.daily[sym]=[];for(const b of this.d.m.bars[sym])this.addDaily(sym,b)}
    }
  }
  addDaily(sym,b){
    const series=this.d.daily[sym],t=Math.floor(b.t/24)*24,last=series.at(-1);
    if(!last||last.t!==t)series.push({...b,t});
    else{last.c=b.c;last.l=Math.min(last.l,b.l);last.h=Math.max(last.h,b.h);last.v+=b.v}
  }
  get t(){return this.d.m.t}
  bar(sym){return this.d.m.bars[sym].at(-1)}
  price(sym){return this.bar(sym).c}
  change(sym){return 100*(this.price(sym)/this.d.m.bars[sym].at(-25).c-1)}
  free(sym){
    const d=this.d;
    const all=sym?(d.spot[sym]?.qty||0):d.cash;
    let x=all-sum(d.orders,o=>(sym?(o.side==='sell'&&o.sym===sym):o.side==='buy')?o.amount:0);
    return x<1e-12*Math.max(1,all)?0:x;
  }
  pnl(c,p=this.price(c.sym)){return c.dir*c.qty*(p-c.entry)}
  equity(){
    let d=this.d;
    return d.cash+sum(Object.keys(d.spot),s=>this.price(s)*d.spot[s].qty)+sum(d.contracts,c=>Math.max(0,c.margin+this.pnl(c)));
  }
  mark(){
    const d=this.d,n=this.equity();
    d.curve[this.t]=n;d.peak=Math.max(n,d.peak);d.dd=Math.max(d.dd,1-n/d.peak);
    const tests=[d.trades>0,d.kinds.length>=3,d.filled>0,d.wins>=3,d.best>=500,d.peak>=GOAL];
    tests.forEach((v,i)=>{if(v&&!(i in d.unlocked)){d.unlocked[i]=this.t;this.events.push({badge:i})}});
  }
  record(sym,side,action,price,qty,fee,profit){
    const d=this.d;
    if(profit!==undefined){d.closed++;if(profit>0)d.wins++;d.best=Math.max(d.best,profit)}
    d.fees+=fee;d.trades++;
    if(!d.kinds.includes(sym))d.kinds.push(sym);
    const r={t:this.t,sym,side,action,price,qty,fee,profit};
    d.log.unshift(r);if(d.log.length>1000)d.log.pop();
    this.events.push(r);
  }
  trade(sym,side,amount,limit=null){
    let d=this.d;
    ok(!d.done,'本局已结算');ok(Market.symbols.includes(sym)&&['buy','sell'].includes(side),'交易对无效');
    const p=this.price(sym),buy=side==='buy';
    const free=this.free(buy?null:sym);
    ok(free>0,buy?'可用余额不足，请先卖出或撤单':'暂无可卖持仓');
    ok(positive(amount),'请输入交易数量');
    ok(amount<=free*(1+1e-10),buy?'超出可用余额':'超出可卖数量');
    if(amount>free*(1-1e-10))amount=free;
    ok(!buy||amount>=Math.min(free,1),'最低买入 1 USDT');
    if(limit!==null){
      ok(positive(limit)&&limit>p/100&&limit<p*100,'限价需在现价的 0.01 至 100 倍之间');
      if(buy?limit<p:limit>p){
        ok(d.orders.length<40,'最多保留 40 笔委托');
        d.orders.push({id:++d.id,t:this.t,sym,side,amount,limit});
        return 'pending';
      }
    }
    this.fill(sym,side,amount,p,limit===null?'市价':'限价');this.mark();return 'filled';
  }
  cancel(id){this.d.orders=this.d.orders.filter(o=>o.id!==id)}
  fill(sym,side,amount,price,reason){
    const d=this.d;
    if(side==='buy'){
      const fee=amount*FEE,qty=(amount-fee)/price;
      const h=d.spot[sym]||(d.spot[sym]={qty:0,cost:0,tp:0,sl:0});
      h.qty+=qty;h.cost+=amount;d.cash=Math.max(0,d.cash-amount);
      this.record(sym,side,reason+'买入',price,qty,fee);
    }else{
      const h=d.spot[sym],qty=Math.min(amount,h.qty);
      const cost=h.cost*qty/h.qty,fee=qty*price*FEE,net=qty*price-fee;
      d.cash+=net;h.qty-=qty;h.cost-=cost;
      if(h.qty<=1e-12*qty){
        const reserved=sum(d.orders,o=>o.sym===sym&&o.side==="sell"?o.amount:0);
        if(reserved){h.qty=reserved;h.cost=cost*reserved/qty}
        else delete d.spot[sym];
      }
      this.record(sym,side,reason+'卖出',price,qty,fee,net-cost);
    }
    if(reason==='限价')d.filled++;
  }
  open(sym,dir,amount,lev){
    const d=this.d;
    ok(!d.done,'本局已结算');ok(Market.symbols.includes(sym)&&[1,-1].includes(dir)&&[2,3,5,10].includes(lev),'合约参数有误');
    ok(positive(amount)&&amount>=1,'开仓最少需要 1 USDT');
    ok(amount<=this.free()*(1+1e-10),'超出可用余额');
    ok(d.contracts.length<20,'最多同时持有 20 笔合约');
    const entry=this.price(sym),margin=amount/(1+FEE*lev),qty=margin*lev/entry,fee=amount-margin;
    const liq=(entry*dir-margin/qty)/(dir-FEE);
    d.contracts.push({sym,dir,qty,margin,lev,entry,fee,id:++d.id,t:this.t,tp:0,sl:0,liq});
    d.cash=Math.max(0,d.cash-amount);
    this.record(sym,dir>0?'buy':'sell',lev+'× 开'+(dir>0?'多':'空'),entry,qty,fee);this.mark();
  }
  close(id,p,reason='平仓',auto=false){
    const d=this.d,c=d.contracts.find(o=>o.id===id);
    ok(c&&!d.done,'该合约已结束');
    p=p??this.price(c.sym);
    const fee=p*c.qty*FEE,back=Math.max(0,c.margin+this.pnl(c,p)-fee);
    d.cash+=back;d.contracts=d.contracts.filter(o=>o.id!==id);
    this.record(c.sym,c.dir>0?'sell':'buy',c.lev+'× '+reason+(c.dir>0?'多':'空'),p,c.qty,fee,back-c.margin-c.fee);
    if(!auto)this.mark();
  }
  guard(key,tp,sl){
    const d=this.d,c=typeof key==='string'?d.spot[key]:d.contracts.find(o=>o.id===key);
    ok(c&&!d.done,'当前没有持仓');
    const p=this.price(c.sym||key),dir=c.dir||1;
    ok(tp===0||(positive(tp)&&(tp-p)*dir>0),dir>0?'止盈价应高于现价':'空单止盈价应低于现价');
    ok(sl===0||(positive(sl)&&(p-sl)*dir>0),dir>0?'止损价应低于现价':'空单止损价应高于现价');
    ok(!sl||!c.liq||(sl-c.liq)*dir>0,'止损价需要在强平前触发');
    c.tp=tp;c.sl=sl;
  }
  advance(){
    const d=this.d;if(d.done)return;
    const news=Market.step(d.m);
    for(const sym of Market.symbols)this.addDaily(sym,this.bar(sym));
    if(news)this.events.push({news});
    for(const c of [...d.contracts]){
      const b=this.bar(c.sym),long=c.dir>0;
      if(c.sl&&(long?b.l<=c.sl:b.h>=c.sl))this.close(c.id,c.sl,'止损',true);
      else if(long?b.l<=c.liq:b.h>=c.liq)this.close(c.id,c.liq,'强平',true);
      else if(c.tp&&(long?b.h>=c.tp:b.l<=c.tp))this.close(c.id,c.tp,'止盈',true);
    }
    for(const [sym,h] of Object.entries(d.spot)){
      const b=this.bar(sym);
      const stop=h.sl&&b.l<=h.sl,profit=h.tp&&b.h>=h.tp;
      if(stop||profit){
        d.orders=d.orders.filter(o=>o.sym!==sym||o.side!=='sell');
        this.fill(sym,'sell',h.qty,stop?h.sl:h.tp,stop?'止损':'止盈');
      }
    }
    for(const o of [...d.orders]){
      if(!d.orders.includes(o))continue;
      if(o.side==="sell"&&!d.spot[o.sym]){this.cancel(o.id);continue}
      const b=this.bar(o.sym),buy=o.side==='buy';
      if(buy?b.l<=o.limit:b.h>=o.limit){
        this.cancel(o.id);
        this.fill(o.sym,o.side,o.amount,o.limit,'限价');
      }
    }
    if(this.t>=END||this.equity()<.01)this.finish();
    else this.mark();
  }
  finish(){
    const d=this.d;if(d.done)return;
    d.orders=[];
    for(const c of [...d.contracts])this.close(c.id,undefined,'结算',true);
    for(const [sym,h] of Object.entries(d.spot))this.fill(sym,'sell',h.qty,this.price(sym),'结算');
    d.done=true;this.mark();
  }
}
Object.assign(Game,{START,GOAL,END,FEE});
globalThis.Game=Game;
})();
