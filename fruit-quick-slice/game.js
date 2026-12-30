(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const field = $('field'), ctx = field.getContext('2d'), game = $('game');
  const TAU = Math.PI * 2, {sin, cos, min, max, abs, hypot, sqrt, random} = Math;
  const rnd = (low, high) => low + (high - low) * random();
  const clamp = (v, lo, hi) => max(lo, min(hi, v));
  const pick = a => a[Math.floor(random() * a.length)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const names = { classic:'经典模式', rush:'限时挑战' };
  const juice = {melon:'#ff3150',apple:'#ff4046',lemon:'#ffe528',orange:'#ff9514',kiwi:'#a6ed38',dragon:'#ff3389',bomb:'#ff7d13'};
  const kinds = Object.keys(juice).filter(k=>k!=='bomb');
  const sizes = {melon:1.15,apple:.97,lemon:.93,orange:.99,kiwi:.91,dragon:1,bomb:.92};
  const fruits = [], halves = [], drops = [], pops = [], rings = [], queue = [];
  const hands = new Map(), trails = [];
  const state = { view:'home', mode:'classic', score:0, lives:3, time:60, combo:0, frenzy:0 };
  const s = state;
  let W=0, H=0, R=0, scale=1, grav=0, skyTime=0, lastFrame=0, lastHud='', lastCue='';
  const STORE='fruit-quick-slice.v1.';
  function read(key) {try {return Math.max(0,Number(localStorage.getItem(STORE+key))||0)}catch(_){return 0}}
  function write(key,value) {try {localStorage.setItem(STORE+key,String(value))}catch(_){}}
  const best = mode => read('best.'+mode);
  let sound = !read('mute');
  function audioButton(){
    SFX.setEnabled(sound);
    $('audio').querySelector('use').setAttribute('href',sound?'#speaker':'#mute');
    $('audio').setAttribute('aria-label',sound?'关闭音效':'开启音效');
  }
  function resize(){
    const w=game.clientWidth, h=game.clientHeight;
    if(!w || !h) return;
    const dpr=min(window.devicePixelRatio||1,2.5,sqrt(3400000/(w*h)));
    const r=clamp(min(w*.094,h*.068),23,70);
    if(W && H){
      const sx=w/W, sy=h/H;
      if(s.view==='play' && (w>h)!==(W>H)) pause();
      for(const set of [fruits,queue,halves,drops,pops,rings]){
        for(const p of set){
          p.x*=sx; p.y*=sy;
          if('vx' in p){p.vx*=sx; p.vy*=sy}
          if('r' in p) p.r*=r/R;
        }
      }
      clearHands();
    }
    W=w; H=h; R=r; scale=clamp(R/37,.77,1.55); grav=H*1.53;
    field.width=Math.round(W*dpr); field.height=Math.round(H*dpr);
    ctx.setTransform(field.width/W,0,0,field.height/H,0,0);
  }
  function clearHands(){hands.clear();trails.length=0}
  function resetObjects(){
    clearHands();
    for(const a of [fruits,halves,drops,pops,rings,queue])a.length=0;
  }
  function view(name){
    s.view=name; game.dataset.view=name;
    const homeView=name==='home' || name==='rules' || name==='records';
    $('home').hidden=$('records').hidden=$('rules').hidden=$('audio').hidden=!homeView;
    $('scoreBox').hidden=$('pause').hidden=homeView;
    $('lives').hidden=homeView || s.mode!=='classic';
    $('timer').hidden=homeView || s.mode!=='rush';
    $('overlay').hidden=!['rules','records','pause','over'].includes(name);
    $('cue').hidden=true; lastCue=lastHud='';
    game.classList.toggle('hot',!homeView && s.frenzy>0);
    clearHands();
    if(homeView) $('best').textContent=max(best('rush'),best('classic'));
    else hud();
  }
  function hud(){
    const secs=Math.ceil(s.time);
    const sig=[s.score,s.lives,secs,s.energy,s.frenzy>0].join(',');
    if(sig!==lastHud){
      $('score').textContent=s.score;
      $('seconds').textContent=secs;
      $('timer').classList.toggle('warn',secs<=10);
      $('lives').setAttribute('aria-label','剩余 '+s.lives+' 颗心');
      Array.from($('lives').children).forEach((node,i)=>node.classList.toggle('lost',i>=s.lives));
      game.classList.toggle('hot',s.frenzy>0);
      lastHud=sig;
    }
    $('energy').style.transform='scaleX('+(s.frenzy>0?s.frenzy/6:s.energy/15)+')';
    if(s.view!=='play')return;
    let cue=s.ready>0 ? '准备继续' : s.frenzy>0 ? '狂热双倍  ×2  ·  '+Math.ceil(s.frenzy)+'s' :
      s.elapsed<1.85 ? (s.mode==='rush'?'60 秒挑战 · 快切水果':'滑动切水果') :
      s.wave===4 && s.waveAge<1.2 && s.firstBomb ? '小心炸弹！' : '';
    if(cue!==lastCue){
      $('cue').hidden=!cue; $('cue').textContent=cue; lastCue=cue;
    }
  }
  function buttons(list){
    const el=$('options'); el.replaceChildren();
    for(const [text,action,type] of list){
      const button=document.createElement('button');
      button.className=type==='plain'?'plain':'big '+(type||'');
      const caption=document.createElement('span'); caption.textContent=text;
      button.append(caption); button.onclick=()=>{SFX.unlock();SFX.play('tap');action()};
      el.append(button);
    }
  }
  function popup(name,title,markup,list){
    view(name); $('title').textContent=title; $('info').innerHTML=markup; buttons(list);
    $('overlay').scrollTop=0;
    if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  }
  const row=(icon,body)=>'<div class="row"><svg aria-hidden="true"><use href="#'+icon+'"/></svg>'+body+'</div>';
  function rules(){
    popup('rules','怎么玩',[
      row('swipe','<span>滑动切开水果，每个 <b>10 分</b>。快速连切，额外加分。</span>'),
      row('heart','<span><b>经典模式</b><br>漏掉水果或切到炸弹会扣心，三颗心用完就结束。</span>'),
      row('watch','<span><b>限时挑战</b><br>60 秒内尽量多切，漏掉不扣分，切到炸弹扣 5 秒。</span>'),
      row('flame','<span>切满 <b>15 个</b>，开启 6 秒双倍得分，炸弹也会消失。</span>')
    ].join(''),[['知道了',home]]);
  }
  function records(){
    popup('records','本机最高分', ['classic','rush'].map(m=>
      row(m==='classic'?'heart':'watch','<b>'+names[m]+'</b><strong>'+best(m)+'</strong>')).join(''),
      [['返回',home]]);
  }
  function home(){resetObjects();s.frenzy=0;view('home')}
  function start(mode){
    resetObjects();
    Object.assign(s,{mode,score:0,lives:3,time:60,combo:0,chain:0,energy:0,frenzy:0,elapsed:0,
      spawnIn:.23,wave:0,waveAge:0,firstBomb:false,cut:0,maxChain:0,ready:0,invulnerable:0,
      shake:0,flash:0,ending:0,previous:best(mode),record:false});
    lastFrame=performance.now(); view('play'); SFX.unlock();SFX.play('start');
  }
  function pause(){
    if(s.view!=='play')return;
    popup('pause','暂停一下','<small>'+names[s.mode]+'</small><div class="total">'+s.score+'</div>',
      [['继续游戏',resume],[sound?'音效已开 · 点此关闭':'音效已关 · 点此开启',()=>{
        toggleSound();$('options').children[1].firstElementChild.textContent=sound?'音效已开 · 点此关闭':'音效已关 · 点此开启';
      },'sea'],['返回主页',home,'plain']]);
  }
  function resume(){
    if(s.view!=='pause')return;
    s.ready=1; lastFrame=performance.now(); view('play');
  }
  function finish(){
    if(s.view!=='play')return;
    s.ending=.65; s.record=s.score>max(s.previous,best(s.mode));
    if(s.record)write('best.'+s.mode,s.score);
    view('ending');
  }
  function results(){
    const record=max(best(s.mode),s.score);
    SFX.play(s.record?'record':'over');
    popup('over',s.record?'新纪录！':s.mode==='rush'?'时间到！':'本局结束',
      '<small>'+names[s.mode]+' · 本局得分</small><div class="total">'+s.score+'</div>'+
      '<div class="stats"><span>切开水果<b>'+s.cut+'</b></span><span>最高连切<b>'+s.maxChain+'</b></span><span>最高分<b>'+record+'</b></span></div>',
      [['再来一局',()=>start(s.mode)],['返回主页',home,'sea']]);
  }
  function toggleSound(){
    sound=!sound;write('mute',Number(!sound));audioButton();
    if(sound){SFX.unlock();SFX.play('tap')}
  }
  $('classic').onclick=()=>start('classic');
  $('rush').onclick=()=>start('rush');
  $('audio').onclick=toggleSound;
  $('rules').onclick=()=>{SFX.unlock();SFX.play('tap');rules()};
  $('records').onclick=()=>{SFX.unlock();SFX.play('tap');records()};
  $('pause').onclick=()=>{SFX.play('tap');pause()};
  window.addEventListener('keydown',e=>{
    if(e.repeat)return;
    if(e.key==='Escape'||(e.code==='Space'&&e.target.tagName!=='BUTTON')){
      if(s.view==='play')pause();
      else if(s.view==='pause')resume();
      else if(['rules','records','over'].includes(s.view))home();
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('blur',pause);
  window.addEventListener('pagehide',pause);
  window.addEventListener('resize',resize);

  // Generate a volley from its intended apexes, with clear horizontal lanes for bombs.
  function volley(){
    s.wave++; s.waveAge=0;
    const level=clamp(s.elapsed/(s.mode==='rush'?60:85),0,1), hot=s.frenzy>0;
    const area=min(W,H*1.46), maxCount=clamp(Math.floor(area/(2.35*R)),2,5);
    let count=s.wave===1?2:s.wave===2?3:random()<.35+level*.4?3:2;
    let bomb=!hot && s.wave>=4 && (s.wave===4 || random()<.28+level*.23);
    if(hot)count=4;
    else if(level>.55&&random()<.4)count++;
    if(s.mode==='rush' && !bomb && random()<.3 && s.wave>2)count++;
    count=min(count+Number(bomb),maxCount);
    const bIndex=bomb?Math.floor(random()*count):-1;
    if(bomb)s.firstBomb=true;
    const distance=min(area/count, R*rnd(2.58,3.85));
    const span=(count-1)*distance;
    const lean=max(0,area/2-span/2-R*1.23);
    const left=W*.5-span*.5+(s.wave===1?0:rnd(-lean,lean));
    const shared=rnd(.31,.46);
    const bag=[...kinds];
    for(let i=0;i<count;i++){
      const kind=i===bIndex?'bomb':s.wave===1?['melon','orange'][i]:bag.splice(Math.floor(random()*bag.length),1)[0];
      const r=R*sizes[kind]*rnd(.97,1.04);
      const apex=left+i*distance;
      const peak=H*(s.wave===1?.423:clamp(shared+rnd(-.12,.12),.245,.56));
      const travel=sqrt(2*(H+r+5-peak)/grav);
      const drift=min(apex-r,W-apex-r,R*(bomb?.64:1.8));
      const dx=rnd(-max(0,drift),max(0,drift));
      queue.push({kind,x:apex+dx,y:H+r+5,vx:-dx/travel,vy:-grav*travel,
        r,a:rnd(-.9,.9),spin:rnd(-2.2,2.2),wait:s.wave===1?0:i*rnd(.025,.105)});
    }
    s.spawnIn=hot?.97:rnd(1.51,1.84)-level*.47-(s.mode==='rush'?.16:0);
  }
  function pop(x,y,text,color='#fff',size=1){
    const font=clamp(25*scale*size,17,45);
    const margin=min(W*.44,font*(text.length*.37+.36));
    x=clamp(x,margin,W-margin);
    y=clamp(y,91*scale,H-55*scale);
    // Fan out score labels so a multi-fruit cut stays legible.
    for(let j=0;j<4;j++){
      const hit=pops.find(q=>q.life<.48 && abs(q.x-x)<q.margin+margin &&
        abs((q.y-(1-(1-q.life/.75)**2)*55*scale)-y)<1.4*font);
      if(!hit)break;
      y=y>120*scale ? y-font*1.52 : y+font*1.58;
    }
    pops.push({x,y,margin,text,color,font,life:0});
  }
  function damage(x,y,isBomb){
    if(s.view!=='play')return;
    s.combo=s.chain=0;
    if(isBomb){SFX.play('bomb'); s.shake=.29}
    if(s.mode==='rush'){
      if(!isBomb)return;
      s.time=max(0,s.time-5); pop(x,y,'−5 秒','#ffcd73',1.25);
      if(s.time<=0)finish();
    } else {
      if(!isBomb&&s.invulnerable>0)return;
      s.invulnerable=.72; s.lives=max(0,s.lives-1);
      if(!isBomb)SFX.play('miss');
      pop(x,y,isBomb?'炸弹 −1':'漏掉 −1','#ffada7',1);
      if(!s.lives)finish();
    }
    s.flash=.27;
  }
  function frenzy(){
    s.energy=0;s.frenzy=6;SFX.play('freeze');
    for(const list of [fruits,queue])for(let i=list.length-1;i>=0;i--){
      if(list[i].kind==='bomb'){
        const p=list.splice(i,1)[0];
        if(list===fruits)rings.push({x:p.x,y:p.y,r:p.r,life:0,color:'#fff'});
      }
    }
    s.spawnIn=min(.55,s.spawnIn);
  }
  function burst(p,angle){
    const bomb=p.kind==='bomb', amount=reduced?8:bomb?41:23;
    const color=juice[p.kind];
    rings.push({x:p.x,y:p.y,r:p.r,life:0,color:bomb?'#ffce3d':'#fffdd6',bomb});
    for(let i=0;i<amount;i++){
      const a=i<amount*.46||bomb?rnd(0,TAU):angle+(i%2?0:Math.PI)+rnd(-.44,.44);
      const v=p.r*rnd(2.9,bomb?13:10.4);
      drops.push({x:p.x,y:p.y,vx:cos(a)*v+p.vx*.47,vy:sin(a)*v+p.vy*.21-p.r*2,
        r:p.r*rnd(.04,bomb?.25:.179),life:0,ttl:rnd(.28,.77),spark:i%6===0,
        color:bomb?pick(['#ff5930','#ffe647','#fffce7','#3c344f']):i%4===0?'#fff5bd':color});
    }
    if(drops.length>240)drops.splice(0,drops.length-240);
  }
  function slice(p,angle){
    const idx=fruits.indexOf(p);
    if(idx<0||s.view!=='play')return;
    fruits.splice(idx,1);
    burst(p,angle);
    if(p.kind==='bomb'){damage(p.x,p.y,true);return}
    // The exposed faces start along the swipe, then separate along the cut normal.
    angle=Math.atan2(sin(angle),cos(angle));
    if(angle>Math.PI/2)angle-=Math.PI;
    if(angle<-Math.PI/2)angle+=Math.PI;
    for(const side of [-1,1]){
      const nx=-sin(angle)*side, ny=cos(angle)*side;
      halves.push({kind:p.kind,r:p.r,side,x:p.x+nx*p.r*.42,y:p.y+ny*p.r*.42,
        vx:p.vx*.6+nx*p.r*3.7+side*p.r*1.28,vy:p.vy*.27-p.r*4.6+ny*p.r*3.1,
        a:angle,spin:rnd(1.25,3.6)*side,life:0});
    }
    s.cut++;s.combo=s.chain>0?s.combo+1:1;s.chain=.55;
    s.maxChain=max(s.maxChain,s.combo);
    const pts=(10+min(5,s.combo-1)*5)*(s.frenzy>0?2:1);
    s.score+=pts;
    SFX.play('slice',s.combo);
    const multi=s.combo>=2;
    if(multi)SFX.play('combo',s.combo);
    pop(p.x,p.y-p.r*.6,(multi?s.combo+'连切  ':'')+'+'+pts,multi?'#ffed56':'white',multi?1.1:1);
    if(s.frenzy<=0 && ++s.energy>=15)frenzy();
  }

  // Sweep the full segment between samples, even when a fast swipe crosses multiple targets.
  function move(id,x,y,stamp){
    const hand=hands.get(id);
    if(!hand || s.view!=='play')return;
    const dx=x-hand.x,dy=y-hand.y,dist=hypot(dx,dy);
    if(dist<1.2)return;
    const dt=clamp((stamp-hand.stamp)*.001,0,.045);
    const hits=[];
    for(const p of fruits){
      if(p.y-p.r>=H)continue;
      const px=p.x-p.vx*dt-hand.x,py=p.y-p.vy*dt-hand.y;
      const ux=dx-p.vx*dt,uy=dy-p.vy*dt;
      const t=clamp((ux*px+uy*py)/(ux*ux+uy*uy||1),0,1);
      const rad=p.kind==='bomb'?p.r*.90:p.r*1.09+2;
      if((px-ux*t)**2+(py-uy*t)**2<=rad*rad)hits.push({t,p});
    }
    hits.sort((a,b)=>a.t-b.t);
    for(const h of hits)slice(h.p,Math.atan2(dy,dx));
    hand.length+=dist;
    if(hand.length>50*scale){SFX.play('swipe');hand.length=0}
    const now=performance.now();
    if(now-hand.last>115){hand.path=[{x:hand.x,y:hand.y,t:now-25}];trails.push(hand.path)}
    hand.path.push({x,y,t:now});
    if(hand.path.length>32)hand.path.shift();
    hand.x=x;hand.y=y;hand.stamp=stamp;hand.last=now;
  }
  field.addEventListener('pointerdown',e=>{
    if(s.view!=='play'||s.ready>0||e.button>0)return;
    e.preventDefault(); SFX.unlock();
    try{field.setPointerCapture(e.pointerId)}catch(_){}
    const t=performance.now(), x=e.clientX, y=e.clientY;
    const path=[{x,y,t}]; trails.push(path);
    hands.set(e.pointerId,{x,y,stamp:e.timeStamp,path,length:0,last:t});
  });
  field.addEventListener('pointermove',e=>{
    if(!hands.has(e.pointerId))return;
    e.preventDefault();
    const samples=e.getCoalescedEvents?.()||[];
    for(const part of samples)move(e.pointerId,part.clientX,part.clientY,part.timeStamp);
    move(e.pointerId,e.clientX,e.clientY,e.timeStamp);
  },{passive:false});
  field.addEventListener('pointerup',e=>{
    move(e.pointerId,e.clientX,e.clientY,e.timeStamp);hands.delete(e.pointerId);
  });
  for(const type of ['pointercancel','lostpointercapture'])field.addEventListener(type,e=>hands.delete(e.pointerId));
  field.addEventListener('contextmenu',e=>e.preventDefault());
  function prune(arr,fn){
    for(let i=arr.length-1;i>=0;i--)if(fn(arr[i]))arr.splice(i,1);
  }
  function integrate(p,dt,g){
    p.x+=p.vx*dt;p.y+=p.vy*dt+.5*g*dt*dt;p.vy+=g*dt;
  }
  function step(dt){
    if(s.ready>0){s.ready=max(0,s.ready-dt);return}
    if(s.view==='play'){
      s.elapsed+=dt;s.waveAge+=dt;
      s.invulnerable=max(0,s.invulnerable-dt);
      s.chain=max(0,s.chain-dt);
      if(!s.chain)s.combo=0;
      s.frenzy=max(0,s.frenzy-dt);
      if(s.mode==='rush'){
        const old=Math.ceil(s.time);
        s.time=max(0,s.time-dt);
        if(s.time<=0){finish();return}
        if(s.time<10 && old!==Math.ceil(s.time))SFX.play('tick');
      }
      s.spawnIn-=dt;if(s.spawnIn<=0)volley();
      prune(queue,p=>{
        p.wait-=dt;
        if(p.wait>0)return false;
        fruits.push(p);SFX.play('throw');return true;
      });
      prune(fruits,p=>{
        integrate(p,dt,grav);p.a+=p.spin*dt;
        if(p.vy>0&&p.y>H+p.r){
          if(p.kind!=='bomb'&&s.mode==='classic')damage(p.x,H-68*scale,false);
          return true;
        }
        return false;
      });
    }else if(s.view==='ending'){
      s.ending-=dt;if(s.ending<=0){results();return}
    }
    s.flash=max(0,s.flash-dt);s.shake=max(0,s.shake-dt);
    prune(halves,p=>{
      integrate(p,dt,grav*.91);p.a+=p.spin*dt;p.life+=dt;
      return p.y>H+p.r*1.4||p.life>1.26;
    });
    prune(drops,p=>{
      integrate(p,dt,grav*.65);p.life+=dt;return p.life>=p.ttl||p.y>H+p.r;
    });
    prune(pops,p=>(p.life+=dt)>.75);
    prune(rings,p=>(p.life+=dt)>.29);
  }

  function glint(x,y,r,color){
    ctx.fillStyle=color; ctx.beginPath();
    ctx.moveTo(x,y-r);
    ctx.quadraticCurveTo(x+r*.13,y-r*.15,x+r*.85,y);
    ctx.quadraticCurveTo(x+r*.13,y+r*.15,x,y+r);
    ctx.quadraticCurveTo(x-r*.14,y+r*.15,x-r*.85,y);
    ctx.quadraticCurveTo(x-r*.14,y-r*.15,x,y-r);ctx.fill();
  }
  function ambient(){
    if(reduced)return;
    // Twinkle on the sea, leaving the central sky clear.
    for(let i=1;i<=21;i++){
      const shine=sin(skyTime*2.3+i*7.81);
      if(shine<.52)continue;
      const x=W*(.045+.91*((i*.618034)%1)),y=H*(.695+.133*((i*1.237)%1));
      const k=(shine-.52)*2;
      glint(x,y,k*scale*(5+3*(i%2)),'#fffffff0');
    }
  }
  function particles(){
    for(const p of rings){
      const t=p.life/.29;
      ctx.globalAlpha=(1-t)**2;
      ctx.lineWidth=scale*(p.bomb?15:5)*(1-t);ctx.strokeStyle=p.color;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r*(.75+t*(p.bomb?3:.82)),0,TAU);ctx.stroke();
    }
    ctx.globalAlpha=1;
    for(const p of drops){
      const f=1-p.life/p.ttl;
      ctx.globalAlpha=min(1,f*2);
      if(p.spark)glint(p.x,p.y,p.r*2.4*f,'#ffffdc');
      else{
        const r=p.r*sqrt(f);
        ctx.fillStyle=p.color;
        ctx.beginPath();ctx.ellipse(p.x,p.y,r*1.55,r,Math.atan2(p.vy,p.vx),0,TAU);ctx.fill();
        ctx.fillStyle='#ffffffaf';
        ctx.beginPath();ctx.arc(p.x-.27*r,p.y-.28*r,r*.34,0,TAU);ctx.fill();
      }
    }
    ctx.globalAlpha=1;
  }
  function drawTrail(now){
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    const hot=s.frenzy>0;
    prune(trails,path=>{
      while(path.length && now-path[0].t>150)path.shift();
      if(!path.length)return true;
      const end=path[path.length-1], opacity=clamp(1-(now-end.t)/150,0,1);
      if(path.length<2 || !opacity)return false;
      for(let j=0;j<3;j++){
        const width=[19,10,5][j]*scale;
        ctx.strokeStyle=j===2?'#fff':j===1?(hot?'#ffeb65':'#75ffff'):(hot?'#ff7e0b':'#017ff1');
        ctx.globalAlpha=opacity*[.34,.88,1][j];
        for(let i=1;i<path.length;i++){
          const a=path[i-1],b=path[i];
          ctx.lineWidth=max(.5,width*opacity*sqrt(i/(path.length-1)));
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
      glint(end.x,end.y,11*opacity*scale,'#fff');
      return false;
    });
    ctx.restore();
  }
  function render(now){
    ctx.clearRect(0,0,W,H);
    ambient();
    if(s.view==='home'||s.view==='rules'||s.view==='records')return;
    ctx.save();
    if(s.shake>0&&!reduced){
      const f=s.shake*22;
      ctx.translate(rnd(-f,f),rnd(-f,f));
    }
    for(const p of halves){
      ctx.globalAlpha=clamp((1.26-p.life)*3.4,0,1);
      FruitArt.draw(ctx,p.kind,p.x,p.y,p.r,p.a,p.side);
    }
    ctx.globalAlpha=1;
    particles();
    for(const p of fruits){
      if(p.kind==='bomb'){
        const k=p.r*(1.11+.04*sin(now*.022));
        ctx.strokeStyle='#ff453bd6';ctx.lineWidth=3*scale;
        ctx.beginPath();ctx.arc(p.x,p.y,k,0,TAU);ctx.stroke();
      }
      FruitArt.draw(ctx,p.kind,p.x,p.y,p.r,p.a);
      if(p.kind==='bomb'){
        const x=p.x+p.r*(.72*cos(p.a)+1.34*sin(p.a)),y=p.y+p.r*(.72*sin(p.a)-1.34*cos(p.a));
        glint(x,y,p.r*(.38+.16*sin(now*.037)),'#fff892');
      }
    }
    ctx.restore();
    if(s.flash>0){
      ctx.fillStyle='rgba(255,47,26,'+(s.flash*(reduced?.32:.84))+')';ctx.fillRect(0,0,W,H);
    }
    drawTrail(now);
    ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    for(const p of pops){
      const t=p.life/.75, y=p.y-(1-(1-t)**2)*55*scale;
      ctx.globalAlpha=min(1,(1-t)*3);
      ctx.font='900 '+p.font*(1+.16*sin(min(t*4,1)*Math.PI))+'px Arial,"PingFang SC",sans-serif';
      ctx.strokeStyle='#042d61';ctx.lineWidth=5*scale;ctx.strokeText(p.text,p.x,y);
      ctx.fillStyle=p.color;ctx.fillText(p.text,p.x,y);
    }
    ctx.restore();
  }
  function frame(now){
    requestAnimationFrame(frame);
    const dt=max(0,(now-lastFrame)*.001);
    const live=s.view==='play'||s.view==='ending';
    if(!live && dt<(reduced?.5:1/26))return;
    lastFrame=now;
    skyTime+=min(.09,dt);
    if(live){
      // Divide slow frames into small ballistic steps. Hidden tabs pause via visibilitychange.
      let rest=min(dt,.5);
      while(rest>0 && (s.view==='play'||s.view==='ending')){
        const d=min(rest,1/60);step(d);rest-=d;
      }
      hud();
    }
    render(now);
  }
  resize();audioButton();home();requestAnimationFrame(frame);
  const artJobs=[...kinds,'bomb',...kinds,...kinds];
  let n=0;
  function warm(){
    if(n>=artJobs.length)return;
    FruitArt.prepare(artJobs[n],n<7?0:n<13?-1:1);n++;
    requestAnimationFrame(warm);
  }
  requestAnimationFrame(warm);
})();
