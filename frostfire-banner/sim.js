/* 霜火战旗 · local skirmish simulation. Coordinates in world pixels, time in seconds. */
(() => {
  'use strict';
  const W=2400, H=1350, WATER_L=1070, WATER_R=1290, BRIDGES=[365,905], HALF=50;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const sq=v=>v*v, dist2=(a,b)=>sq(a.x-b.x)+sq(a.y-b.y);
  const dist=(a,b)=>Math.sqrt(dist2(a,b));
  const onBridge=(y,r)=>Math.abs(y-BRIDGES[0])<=HALF-r || Math.abs(y-BRIDGES[1])<=HALF-r;
  const params={
    easy:{first:74,cycle:68,income:.82,train:1.25,attack:3,upgrade:164,hp:.82},
    normal:{first:56,cycle:57,income:1,train:1,attack:4,upgrade:108,hp:1},
    hard:{first:44,cycle:50,income:1.18,train:.88,attack:6,upgrade:78,hp:1.08}
  };
  const defs={
    // gold, lumber, seconds, supply
    worker:   {cost:[52,0,8,1],  hp:95,r:12,speed:78, label:'工匠'},
    guard:    {cost:[70,10,9,1], hp:235,r:15,speed:76,damage:22,rate:1.10,reach:14,label:'步兵'},
    archer:   {cost:[85,30,11,1],hp:140,r:13,speed:79,damage:19,rate:1.22,reach:155,label:'弓手'},
    knight:   {cost:[140,45,16,2],hp:455,r:19,speed:106,damage:39,rate:1.16,reach:22,label:'骑士'},
    hero:     {cost:[0,0,0,2],   hp:610,r:20,speed:91,damage:42,rate:1.04,reach:24,label:'英雄'},
    keep:     {hp:3600,r:79,damage:23,rate:1.35,reach:156,cap:10,label:'主堡'},
    barracks: {cost:[145,95,17,0],hp:1350,r:59,label:'兵营'},
    tower:    {cost:[125,85,14,0],hp:940,r:38,damage:45,rate:1.3,reach:210,label:'箭塔'},
    farm:     {cost:[65,65,9,0],hp:775,r:47,cap:6,label:'农场'},
    gold:     {r:48}, wood:{r:56}
  };
  const buildingTypes=['barracks','tower','farm'];
  const maxTech=3, maxLevel=6, maxSupply=46;
  const isAlive=e=>e && e.hp>0;
  function makeCost([gold,wood,time,pop]){return {gold,wood,time,pop};}
  const buildError='此处空间不足，请移至空地';

  // A small navigation grid is shared by everyone. Rebuilt only on construction/destruction.
  // Direct lines and smoothed waypoints keep paths independent of screen size and zoom.
  const CS=30, COLS=W/CS, ROWS=H/CS, N=COLS*ROWS;
  const cx=i=>(i%COLS+.5)*CS, cy=i=>(Math.floor(i/COLS)+.5)*CS;
  const dirs=[1,-1,COLS,-COLS,COLS+1,COLS-1,1-COLS,-COLS-1];
  class Navigation {
    constructor(battle){
      this.b=battle;
      this.free=new Uint8Array(N);
      this.prev=new Int32Array(N);
      this.g=new Float32Array(N);
      this.f=new Float32Array(N);
      this.state=new Uint8Array(N);
      this.version=0;
      this.refresh();
    }
    refresh(){
      this.version++;
      this.obstacles=[...this.b.nodes,...this.b.buildings.filter(isAlive)];
      for(let i=0;i<N;i++){
        const x=cx(i),y=cy(i);
        this.free[i]=!(x<82 || x>W-82 || y<132 || y>H-132 || x>WATER_L-17 && x<WATER_R+17 && !onBridge(y,17))
          && !this.obstacles.some(o=>sq(x-o.x)+sq(y-o.y)<sq(o.r+18));
      }
    }
    cell(x,y){
      const n=clamp(Math.floor(y/CS),0,ROWS-1)*COLS+clamp(Math.floor(x/CS),0,COLS-1);
      if(this.free[n])return n;
      let best=Infinity, which=n;
      for(let dr=-5;dr<=5;dr++)for(let dc=-5;dc<=5;dc++){
        const i=n+dr*COLS+dc;
        if(!this.free[i])continue;
        const d=sq(cx(i)-x)+sq(cy(i)-y);
        if(d<best){best=d;which=i;}
      }
      return which;
    }
    clear(x,y,X,Y,r){
      const dx=X-x,dy=Y-y,dd=dx*dx+dy*dy;
      if(Math.min(x,X)<WATER_R+r && Math.max(x,X)>WATER_L-r){
        const y1=dx?y+dy*clamp((WATER_L-r-x)/dx,0,1):y;
        const y2=dx?y+dy*clamp((WATER_R+r-x)/dx,0,1):Y;
        if(!onBridge(y1,r) || !onBridge(y2,r) || Math.abs(y1-y2)>2*HALF)return false;
      }
      if(dd<.001)return true;
      for(const o of this.obstacles){
        const t=clamp(((o.x-x)*dx+(o.y-y)*dy)/dd,0,1);
        if(sq(x+t*dx-o.x)+sq(y+t*dy-o.y)<sq(o.r+r-1))return false;
      }
      return true;
    }
    project(p,r){
      p.x=clamp(p.x,65+r,W-65-r);
      p.y=clamp(p.y,115+r,H-115-r);
      if(p.x>WATER_L-r && p.x<WATER_R+r && !onBridge(p.y,r)){
        const middle=Math.abs(p.y-BRIDGES[0])<Math.abs(p.y-BRIDGES[1])?BRIDGES[0]:BRIDGES[1];
        const shore=p.x<W/2?WATER_L-r:WATER_R+r;
        if(Math.abs(p.y-middle)-HALF+r<Math.abs(shore-p.x))
          p.y=clamp(p.y,middle-HALF+r,middle+HALF-r);
        else p.x=shore;
      }
      for(const o of this.obstacles){
        const R=o.r+r, dx=p.x-o.x,dy=p.y-o.y;
        const dd=dx*dx+dy*dy;
        if(dd>=R*R)continue;
        const factor=R/(Math.sqrt(dd)||1);
        p.x=o.x+(dd?dx*factor:R);
        p.y=o.y+dy*factor;
      }
      return p;
    }
    path(u,p){
      const start=this.cell(u.x,u.y), end=this.cell(p.x,p.y);
      const ex=cx(end),ey=cy(end),open=[start];
      const {prev,g,f,state,free}=this;
      state.fill(0);g[start]=0;f[start]=0;state[start]=1;
      while(open.length){
        let j=0;
        for(let k=1;k<open.length;k++)if(f[open[k]]<f[open[j]])j=k;
        const i=open[j];open[j]=open[open.length-1];open.pop();
        if(i===end){
          const path=[];
          for(let n=end;n!==start;n=prev[n])path.push({x:cx(n),y:cy(n)});
          return path;
        }
        state[i]=2;
        for(let k=0;k<8;k++){
          const n=i+dirs[k];
          if(!free[n] || state[n]===2 || Math.abs(cx(i)-cx(n))>CS)continue;
          const score=g[i]+(k<4?1:1.414);
          if(state[n] && score>=g[n])continue;
          prev[n]=i;g[n]=score;
          f[n]=score+Math.sqrt(sq(cx(n)-ex)+sq(cy(n)-ey))/CS;
          if(!state[n]){state[n]=1;open.push(n);}
        }
      }
      return [];
    }
    waypoint(u,goal){
      const r=u.r;
      if(this.clear(u.x,u.y,goal.x,goal.y,r)){
        u.path=null;
        return goal;
      }
      // A neighbour can push a unit off its original line at a bridge entrance.
      const next=u.path?.[u.path.length-1];
      if(next && this.b.time>=(u.repath||0) && dist2(u,next)>sq(2*CS)
        && !this.clear(u.x,u.y,next.x,next.y,r)){
        u.path=null;
        u.repath=this.b.time+.45;
      }
      if(!u.path || u.nav!==this.version || dist2(goal,u.goal)>sq(50)){
        u.goal=goal;
        u.path=this.path(u,goal);
        u.nav=this.version;
      }
      const path=u.path;
      while(path.length && dist2(u,path[path.length-1])<sq(16))path.pop();
      if(!path.length)return goal;
      // Skip corners that are no longer between us and the destination.
      for(let k=Math.max(0,path.length-5);k<path.length-1;k++){
        const p=path[k];
        if(this.clear(u.x,u.y,p.x,p.y,r)){path.length=k+1;break;}
      }
      return path[path.length-1];
    }
  }

  class Battle {
    constructor(difficulty='normal'){
      if(typeof difficulty==='number')difficulty=['easy','normal','hard'][difficulty];
      this.difficulty=params[difficulty]?difficulty:'normal';
      this.cfg=params[this.difficulty];
      this.time=0;this.winner=null;this.id=0;
      this.buildings=[];this.units=[];this.nodes=[];this.events=[];
      this.stats={kills:0,lost:0,trained:0,built:0,gold:0,wood:0};
      this.level=1;this.xp=0;this.nextXp=80;this.respawn=0;
      this.wave=0;this.waveIn=this.cfg.first;
      this.cd={frost:0,heal:0};this.cooldowns={frost:14,heal:24};this.radii={frost:155,heal:185};
      this.sides=[0,1].map(team=>({team,gold:350,wood:170,tech:0,respawn:0,level:1}));
      this.brain=1;this.upgradeAt=this.cfg.upgrade;this.warning=0;
      this.shrine={x:923,y:359,r:115,team:-1,claim:-1,progress:0};
      this.shrineIncome=0;this.fireCD=0;
      for(const side of this.sides){
        const t=side.team;
        const pos=(x,y)=>t?[W-x,H-y]:[x,y];
        const create=(type,x,y)=>this._structure(t,type,...pos(x,y),true);
        const spawn=(type,x,y)=>this._unit(t,type,...pos(x,y));
        const node=(type,x,y)=>{
          const [nx,ny]=pos(x,y);
          const e={id:++this.id,x:nx,y:ny,type,r:defs[type].r,kind:'node',team:-1};
          this.nodes.push(e);return e;
        };
        side.keep=create('keep',445,775);
        create('barracks',657,658);create('tower',850,755);create('farm',348,620);
        side.mine=node('gold',232,827);side.forest=node('wood',195,672);
        side.hero=spawn('hero',600,843);
        spawn('guard',776,797);spawn('guard',798,866);
        spawn('archer',699,808);spawn('archer',718,885);
        this._assign(spawn('worker',312,801),side.mine);
        this._assign(spawn('worker',343,854),side.mine);
        this._assign(spawn('worker',293,715),side.forest);
        this._assign(spawn('worker',354,722),side.forest);
      }
      this.keep=this.sides[0].keep;this.enemyKeep=this.sides[1].keep;
      this.hero=this.sides[0].hero;this.enemyHero=this.sides[1].hero;
      this.nav=new Navigation(this);
    }
    get gold(){return Math.floor(this.sides[0].gold);}
    get wood(){return Math.floor(this.sides[0].wood);}
    get pop(){return this._pop(0);}
    get cap(){return this._cap(0);}
    get tech(){return this.sides[0].tech;}
    _pop(t){
      let n=2;
      for(const u of this.units)if(u.team===t && u.type!=='hero' && u.hp>0)n+=defs[u.type].cost[3];
      for(const b of this.buildings)if(b.team===t && b.hp>0)for(const q of b.queue)n+=defs[q.type].cost[3];
      return n;
    }
    _cap(t){
      let n=0;
      for(const b of this.buildings)if(b.team===t && b.hp>0 && b.progress>=1)n+=defs[b.type].cap||0;
      return Math.min(maxSupply,n);
    }
    cost(type,team=0){
      const n=this.sides[team].tech;
      if(type==='upgrade')return makeCost([145+n*85,85+n*60,0,0]);
      return makeCost(defs[type]?.cost||[0,0,0,0]);
    }
    _event(type,e,extra){
      if(this.events.length<320)this.events.push({type,x:e.x,y:e.y,team:e.team,...extra});
    }
    _alert(text,e=this.keep){this._event('alert',e,{text});}
    _structure(team,type,x,y,complete){
      const d=defs[type],maxHp=Math.round(d.hp*(team?this.cfg.hp:1));
      const b={id:++this.id,kind:'building',team,type,x,y,r:d.r,hp:complete?maxHp:Math.ceil(maxHp*.2),
        maxHp,progress:complete?1:0,queue:[],face:team?-1:1,attack:0,wait:0,target:null};
      this.buildings.push(b);
      if(!complete)this.nav.refresh();
      return b;
    }
    _unit(team,type,x,y){
      const d=defs[type],side=this.sides[team];
      const maxHp=Math.round((d.hp*(1+side.tech*.13)+(type==='hero'?80*(side.level-1):0))*(team?this.cfg.hp:1));
      const u={id:++this.id,kind:'unit',team,type,x,y,r:d.r,hp:maxHp,maxHp,face:team?-1:1,
        moving:false,attack:0,wait:0,target:null,goal:null,order:null,focus:null,cargo:null,node:null,
        slow:0,work:0,scan:0,rest:0,path:null};
      if(this.nav)this.nav.project(u,u.r);
      this.units.push(u);
      return u;
    }
    _pay(side,c){
      if(side.gold<c.gold)return '金币不足';
      if(side.wood<c.wood)return '木材不足';
      side.gold-=c.gold;side.wood-=c.wood;return '';
    }
    train(type,building=null){return this._train(0,type,building);}
    _train(team,type,building=null){
      if(!['guard','archer','worker','knight'].includes(type))return '无法训练此单位';
      const from=type==='worker'?'keep':'barracks';
      const options=this.buildings.filter(b=>b.team===team&&b.type===from&&b.progress>=1&&b.hp>0);
      const b=options.includes(building)?building:options.sort((a,b)=>a.queue.length-b.queue.length)[0];
      if(!b)return '请先建成'+defs[from].label;
      if(b.queue.length>=5)return '训练队列已满';
      const c=this.cost(type,team),cap=this._cap(team);
      if(this._pop(team)+c.pop>cap)return cap>=maxSupply?'已达到人口上限':'人口不足，请建造农场';
      const error=this._pay(this.sides[team],c);
      if(error)return error;
      b.queue.push({type,progress:0});return '';
    }
    canBuild(type,x,y,team=0){
      if(!buildingTypes.includes(type))return '无法建造';
      const r=defs[type].r,side=this.sides[team];
      if(!Number.isFinite(x+y)||x<r+106||x>W-r-106||y<r+156||y>H-r-156||(x>WATER_L-r-52&&x<WATER_R+r+52))return buildError;
      if(dist2({x,y},side.keep)>sq(685))return '请在主堡附近建造';
      if(dist2({x,y},this.shrine)<sq(r+60))return '请避开祭坛';
      for(const o of this.nav.obstacles)if(sq(x-o.x)+sq(y-o.y)<sq(o.r+r+49))return buildError;
      if(type==='farm' && this.buildings.filter(b=>b.team===team&&b.type==='farm').length>=6)return '农场已达上限';
      if(this.buildings.filter(b=>b.team===team).length>=22)return '建筑已达上限';
      const c=this.cost(type,team);
      return side.gold<c.gold?'金币不足':side.wood<c.wood?'木材不足':'';
    }
    build(type,x,y){return this._build(0,type,x,y);}
    _build(team,type,x,y){
      const err=this.canBuild(type,x,y,team);
      if(err)return err;
      this._pay(this.sides[team],this.cost(type,team));
      const site=this._structure(team,type,x,y,false);
      this._event('build',site);
      return '';
    }
    upgrade(){return this._upgrade(0);}
    _upgrade(team){
      const side=this.sides[team];
      if(side.tech>=maxTech)return '军械已满级';
      const error=this._pay(side,this.cost('upgrade',team));
      if(error)return error;
      side.tech++;
      for(const u of this.units)if(u.team===team && u.hp>0){
        const gain=Math.round(defs[u.type].hp*.13*(team?this.cfg.hp:1));
        u.hp+=gain;u.maxHp+=gain;
      }
      if(side.hero.hp<=0)side.hero.maxHp+=Math.round(defs.hero.hp*.13*(team?this.cfg.hp:1));
      this._event('level',side.keep);return '';
    }
    cast(type,x,y){
      const hero=this.hero;
      if(!(type in this.cd))return '技能不可用';
      if(hero.hp<=0)return '英雄正在复活';
      if(this.cd[type]>0)return '技能冷却中';
      if(type==='frost'){
        if(!Number.isFinite(x+y))return '请选择目标区域';
        this._event(type,{x,y,team:0});
        for(const e of this.units)if(e.team===1 && isAlive(e) && dist2(e,{x,y})<=sq(this.radii.frost+e.r)){
          e.slow=3.5;
          this._damage(hero,e,125+17*this.level);
        }
        for(const e of this.buildings)if(e.team===1 && isAlive(e) && dist2(e,{x,y})<=sq(this.radii.frost+e.r*.5))
          this._damage(hero,e,48+8*this.level);
      }else{
        this._event(type,hero);
        for(const u of this.units)if(!u.team && u.hp>0 && dist2(u,hero)<=sq(this.radii.heal+u.r)){
          u.hp=Math.min(u.maxHp,u.hp+145+22*this.level);
          this._event('spark',u);
        }
      }
      this.cd[type]=this.cooldowns[type];
      return '';
    }
    _assign(u,node){
      u.node=node;u.work=0;u.target=null;u.order=null;u.focus=null;u.path=null;
    }
    order(units,x,y,target=null,moveOnly=false){
      const list=units.filter(u=>u?.kind==='unit' && u.team===0 && isAlive(u));
      if(!list.length)return '请先选择部队';
      if(!Number.isFinite(x+y))return '请点击地图';
      if(target?.kind==='node'){
        const workers=list.filter(u=>u.type==='worker');
        if(!workers.length)return '请选择工匠采集';
        for(const u of workers)this._assign(u,target);
        return '';
      }
      if(target?.team===1 && !list.some(u=>u.type!=='worker'))return '工匠无法作战';
      this._send(list,x,y,target,moveOnly);
      return '';
    }
    _send(list,x,y,target=null,moveOnly=false){
      const line=Math.ceil(Math.sqrt(list.length));
      let i=0;
      for(const u of list){
        if(u.type==='worker' && target?.team!==undefined)continue;
        const col=i%line,row=Math.floor(i/line);
        const dx=(col-(Math.min(line,list.length-row*line)-1)*.5)*36;
        const dy=(row-(Math.ceil(list.length/line)-1)*.5)*34;
        this._assign(u,null);
        u.order=this.nav.project({x:x+dx,y:y+dy,moveOnly},u.r+1);
        if(target && target.team===1-u.team && target.hp>0)u.focus=u.target=target;
        u.scan=0;i++;
      }
    }
    halt(units){
      const list=units.filter(u=>u?.kind==='unit' && !u.team && u.hp>0);
      if(!list.length)return '请先选择部队';
      for(const u of list){
        this._assign(u,null);u.moving=false;u.scan=.6;
      }
      return '';
    }
    _levelUp(value){
      if(this.level>=maxLevel)return;
      this.xp+=value;
      if(this.xp<this.nextXp)return;
      this.xp-=this.nextXp;
      this.level++;this.sides[0].level=this.level;
      this.nextXp=60+this.level*20;
      if(this.level===maxLevel)this.xp=this.nextXp;
      this.hero.maxHp+=80;
      if(isAlive(this.hero)){
        this.hero.hp=Math.min(this.hero.maxHp,this.hero.hp+175);
        this._event('level',this.hero);
      }
    }
    _damage(attacker,e,power){
      if(!isAlive(e) || this.winner!==null)return;
      e.hp=Math.max(0,e.hp-power);e.rest=5;
      if(e.kind==='unit' && !e.target && !e.order?.moveOnly && e.type!=='worker' && dist2(e,attacker)<sq(260+attacker.r))
        e.target=attacker;
      const extra={id:e.id,damage:power};
      this._event('hit',e,extra);
      if(!e.team && e.kind==='building' && this.warning<=0){
        this.warning=10;this._alert('基地遭到攻击！',e);
      }
      if(e.hp>0)return;
      e.target=null;
      const building=e.kind==='building';
      this._event(building?'collapse':'death',e,extra);
      if(e.team===1){
        this._levelUp(building?35:e.type==='hero'?50:e.type==='worker'?5:15);
        if(!building)this.stats.kills++;
      }else if(!building)this.stats.lost++;
      if(e.type==='hero'){
        const side=this.sides[e.team];
        side.respawn=e.team===0?22:35;
        if(!e.team){this.respawn=side.respawn;this._alert('英雄倒下，22 秒后复活',e);}
      }
      if(e.type==='keep')this.winner=1-e.team;
    }
    _strike(u,e){
      const d=defs[u.type],side=this.sides[u.team];
      u.face=e.x>=u.x?1:-1;
      if(u.wait>0)return;
      u.wait=d.rate;u.attack=.34;
      const effect=u.type==='archer'?'arrow':u.kind==='building'?'bolt':'swing';
      this._event(effect,u,{tx:e.x,ty:e.y,id:u.id,targetId:e.id});
      const dmg=(d.damage+(u.type==='hero'?7*(side.level-1):0))*(1+side.tech*.15);
      this._damage(u,e,Math.round(dmg*(u.team===1 && this.difficulty==='easy'?.83:1)));
    }
    _seek(u){
      const artillery=u.kind==='building';
      const radius=artillery?defs[u.type].reach+u.r:(u.type==='archer'?238:205);
      let best=null,score=Infinity;
      for(const e of this.units){
        if(u.team===e.team || e.hp<=0)continue;
        const dd=dist2(u,e);
        if(dd>sq(radius+e.r))continue;
        const s=dd+(e.type==='worker'?28000:0);
        if(s<score){score=s;best=e;}
      }
      if(!artillery && !best){
        for(const e of this.buildings){
          if(e.team===u.team || e.hp<=0)continue;
          const dd=dist2(u,e);
          if(dd>sq(radius+e.r))continue;
          const s=dd-(e.type==='tower'?21000:0);
          if(s<score){score=s;best=e;}
        }
      }
      return best;
    }
    _walk(u,p,dt){
      if(dist2(u,p)<1)return;
      const next=this.nav.waypoint(u,p);
      const dx=next.x-u.x,dy=next.y-u.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<.001)return;
      const step=defs[u.type].speed*dt*(u.slow>0?.38:1);
      u.x+=dx*Math.min(1,step/d);u.y+=dy*Math.min(1,step/d);
      if(Math.abs(dx)>1)u.face=dx>0?1:-1;
      u.moving=true;
    }
    _work(u,dt){
      const side=this.sides[u.team],obj=u.cargo?side.keep:u.node;
      u.target=obj;
      const delta=obj.r+u.r;
      if(dist2(u,obj)>sq(delta+15)){
        const t=(delta+4)/dist(u,obj);
        this._walk(u,{x:obj.x+(u.x-obj.x)*t,y:obj.y+(u.y-obj.y)*t},dt);
        return;
      }
      u.face=obj.x>u.x?1:-1;
      if(u.cargo){
        const amount=u.cargo==='gold'?15:10;
        side[u.cargo]+=amount*(u.team?this.cfg.income:1);
        if(!u.team){
          this.stats[u.cargo]+=amount;
          this._event('gather',u,{text:'+'+amount,resource:u.cargo});
        }
        u.cargo=null;u.work=0;u.path=null;
      }else{
        u.work+=dt;
        if(u.wait<=0){u.attack=.34;u.wait=1.1;}
        if(u.work>=3.4){
          u.cargo=obj.type;u.work=0;u.path=null;
        }
      }
    }
    _updateUnit(u,dt){
      u.attack=Math.max(0,u.attack-dt);u.wait-=dt;u.moving=false;
      u.slow=Math.max(0,u.slow-dt);u.rest-=dt;
      const home=this.sides[u.team].keep;
      if(u.rest<0 && u.hp<u.maxHp){
        const regen=(u.type==='hero'?3:0)+(dist2(u,home)<sq(310)?6:0);
        if(regen)u.hp=Math.min(u.maxHp,u.hp+dt*regen);
      }
      if(u.type==='worker'){
        if(u.node){this._work(u,dt);return;}
      }else if(!u.order?.moveOnly){
        if(!isAlive(u.focus))u.focus=null;
        if(!isAlive(u.target) || (!u.focus && dist2(u,u.target)>sq(355+u.target.r)))u.target=null;
        u.scan-=dt;
        if(!u.focus && u.scan<=0){
          u.scan=.24+(u.id%8)*.015;
          if(!u.target || u.target.kind==='building' || u.target.type==='worker'){
            const found=this._seek(u);
            if(found)u.target=found;
          }
        }
        const e=u.target;
        if(e){
          const range=u.r+e.r+defs[u.type].reach;
          if(dist2(u,e)<=sq(range)){
            this._strike(u,e);return;
          }
          const t=(e.r+u.r+3)/dist(u,e);
          const p=this.nav.project({x:e.x+(u.x-e.x)*t,y:e.y+(u.y-e.y)*t},u.r+1);
          this._walk(u,p,dt);
          return;
        }
      }
      if(!u.order)return;
      if(dist2(u,u.order)<=sq(13)){u.order=null;u.path=null;return;}
      this._walk(u,u.order,dt);
    }
    _updateBuilding(b,dt){
      if(b.progress<1){
        const initial=b.progress;
        b.progress=initial+dt/defs[b.type].cost[2];
        if(b.progress>=1-1e-8)b.progress=1;
        b.hp=Math.min(b.maxHp,b.hp+(b.progress-initial)*.8*b.maxHp);
        if(b.progress===1){
          b.hp=Math.round(b.hp);
          if(!b.team)this.stats.built++;
          this._event('build',b);
        }
        return;
      }
      b.wait-=dt;b.attack=Math.max(0,b.attack-dt);
      if(defs[b.type].damage && b.wait<=0){
        const target=this._seek(b);
        if(target)this._strike(b,target);
      }
      const q=b.queue[0];
      if(!q)return;
      q.progress+=dt/(defs[q.type].cost[2]*(b.team?this.cfg.train:1));
      if(q.progress<1-1e-8)return;
      b.queue.shift();
      const dir=b.team?-1:1;
      const u=this._unit(b.team,q.type,b.x+dir*(b.r+25),b.y+dir*30);
      if(!b.team)this.stats.trained++;
      if(q.type==='worker'){
        const side=this.sides[b.team];
        const miners=this.units.filter(w=>w.team===b.team && w.node===side.mine).length;
        const loggers=this.units.filter(w=>w.team===b.team && w.node===side.forest).length;
        this._assign(u,miners<loggers*2+1?side.mine:side.forest);
      }else{
        const offset=(u.id%5-2)*33;
        this._send([u],b.x+dir*(135+offset),b.y+dir*(85+(u.id%3)*36));
      }
      this._event('spawn',u);
    }
    _separate(dt){
      const arr=this.units;
      for(let i=0;i<arr.length;i++){
        const a=arr[i];
        if(a.hp<=0)continue;
        for(let j=i+1;j<arr.length;j++){
          const b=arr[j],r=(a.r+b.r)*.96;
          if(b.hp<=0 || Math.abs(a.x-b.x)>r || Math.abs(a.y-b.y)>r)continue;
          const dd=dist2(a,b);
          if(dd>=r*r)continue;
          const d=Math.sqrt(dd);
          const f=(r-d)/(d||1)*Math.min(.5,dt*11);
          const fx=(dd?a.x-b.x:1)*f,fy=(a.y-b.y)*f;
          a.x+=fx;a.y+=fy;b.x-=fx;b.y-=fy;
        }
        this.nav.project(a,a.r);
      }
    }
    _enemyPlan(){
      const t=this.time,s=this.sides[1];
      const owned=this.buildings.filter(b=>b.team===1 && isAlive(b));
      const barracks=owned.filter(b=>b.type==='barracks');
      const farms=owned.filter(b=>b.type==='farm');
      const troops=this.units.filter(u=>u.team===1 && isAlive(u));
      const workers=troops.filter(u=>u.type==='worker').length;
      const near=troops.filter(u=>u.type!=='worker' && !u.raid);
      const invader=this.units.find(u=>!u.team && u.type!=='worker' && dist2(u,s.keep)<sq(490));
      if(invader){
        for(const u of near)if(!u.target)this._send([u],invader.x,invader.y);
      }else{
        if(dist2(s.hero,s.keep)>sq(515) && !s.hero.target && !s.hero.raid)
          this._send([s.hero],s.keep.x-150,s.keep.y+70);
        if(!barracks.length)this._build(1,'barracks',1743,692);
        if(t>(this.difficulty==='easy'?175:100) && barracks.length<2 && s.gold>325)this._build(1,'barracks',1730,885);
        if(t>125 && owned.filter(b=>b.type==='tower').length<2 && s.gold>250)
          this._build(1,'tower',1680,365);
      }
      if(workers+s.keep.queue.length<6)this._train(1,'worker');
      if(this._cap(1)-this._pop(1)<4 && farms.length<6 && farms.every(f=>f.progress>=1)){
        for(const [x,y] of [[2095,719],[2180,325],[1985,307],[2130,945],[1995,1085],[2238,763]]){
          if(!this._build(1,'farm',x,y))break;
        }
      }
      if(t>=this.upgradeAt && s.tech<maxTech){
        if(!this._upgrade(1))this.upgradeAt=t+this.cfg.upgrade;
        else if(near.length>3)return;
      }
      for(const b of barracks)if(b.progress>=1 && b.queue.length<1){
        const type=troops.length%3===0?'archer':(t>90 && this.id%4===1?'knight':'guard');
        this._train(1,type,b);
      }
    }
    _attackWave(){
      this.wave++;this.waveIn=this.cfg.cycle;
      const s=this.sides[1];
      const candidates=this.units.filter(u=>u.team && u.type!=='worker' && u.type!=='hero' && !u.raid && u.hp>0);
      const size=this.cfg.attack+Math.floor((this.wave-1)*1.5);
      const wave=candidates.slice(0,Math.min(size,Math.max(0,candidates.length-1)));
      if(this.wave%3===0 && !s.hero.raid && s.hero.hp>0)wave.push(s.hero);
      if(!wave.length)return;
      for(const u of wave)u.raid=true;
      this._send(wave,this.keep.x,this.keep.y);
      if(this.wave%2===0 && this.shrine.team!==1){
        const scouts=wave.slice(0,Math.ceil(wave.length*.5));
        for(const u of scouts)u.scout=true;
        this._send(scouts,this.shrine.x,this.shrine.y);
      }
      this._alert('第 '+this.wave+' 波敌军来袭',wave[0]);
    }
    _altar(dt){
      const s=this.shrine;
      let friendly=false,hostile=false;
      for(const u of this.units){
        if(u.hp<=0 || u.type==='worker' || dist2(s,u)>sq(s.r))continue;
        if(u.team===0)friendly=true;
        else hostile=true;
      }
      const challenger=friendly?0:1;
      if(friendly!==hostile && challenger!==s.team){
        if(s.claim!==challenger){s.progress=0;s.claim=challenger;}
        s.progress+=dt/5;
        if(s.progress>=1-1e-8){
          s.team=challenger;s.progress=0;s.claim=-1;this.shrineIncome=0;
          this._alert(s.team?'敌军占领了祭坛':'占领祭坛，金币和木材收入增加',s);
        }
      }else if(!friendly || !hostile){
        s.progress=Math.max(0,s.progress-dt/4);
        if(!s.progress)s.claim=-1;
      }
      if(s.team<0)return;
      const side=this.sides[s.team];
      side.gold+=2*dt;side.wood+=dt;
      if(s.team===0){
        this.shrineIncome+=dt;
        if(this.shrineIncome>=5){
          this.shrineIncome-=5;
          this.stats.gold+=10;this.stats.wood+=5;
          this._event('gather',s,{text:'+10',resource:'gold'});
          this._event('gather',{...s,x:s.x+46},{text:'+5',resource:'wood'});
        }
      }else{
        for(const u of this.units)if(u.scout){
          u.scout=false;
          this._send([u],this.keep.x,this.keep.y);
        }
      }
    }
    _fireBurst(dt){
      this.fireCD-=dt;
      const hero=this.enemyHero;
      if(this.fireCD>0 || !isAlive(hero))return;
      const targets=this.units.filter(u=>!u.team && u.hp>0 && dist2(u,hero)<=sq(this.radii.frost+u.r));
      if(targets.length<2 && targets[0]!==this.hero)return;
      this.fireCD=18;
      this._event('frost',hero);
      for(const u of targets)this._damage(hero,u,85);
    }
    _respawn(side,dt){
      if(side.respawn<=0)return;
      side.respawn=side.respawn>dt+1e-8?side.respawn-dt:0;
      if(!side.team)this.respawn=side.respawn;
      if(side.respawn>0)return;
      const u=side.hero,b=side.keep,dir=side.team?-1:1;
      this._assign(u,null);
      Object.assign(u,{hp:u.maxHp,x:b.x+dir*119,y:b.y+dir*80,moving:false,raid:false,scout:false,slow:0,scan:0,attack:0});
      this.nav.project(u,u.r);
      this.units.push(u);this._event('spawn',u);
      if(!side.team)this._alert('英雄已复活',u);
    }
    step(seconds){
      if(!Number.isFinite(seconds))return;
      // Substep long frames to avoid walking through narrow bridges or missing attacks.
      while(seconds>1e-7 && this.winner===null){
        const dt=Math.min(seconds,1/24);
        this._tick(dt);seconds-=dt;
      }
    }
    _tick(dt){
      this.time+=dt;this.waveIn-=dt;this.warning-=dt;this.brain-=dt;
      for(const key of ['frost','heal'])this.cd[key]=this.cd[key]>dt+1e-8?this.cd[key]-dt:0;
      for(const side of this.sides){
        this._respawn(side,dt);
        side.gold+=dt*(side.team?1.1*this.cfg.income:.85);
        side.wood+=dt*.35;
      }
      if(this.brain<=0){this.brain=1;this._enemyPlan();}
      if(this.waveIn<=1e-8)this._attackWave();
      this._altar(dt);
      if(this.difficulty==='hard')this._fireBurst(dt);
      for(const b of this.buildings)if(b.hp>0)this._updateBuilding(b,dt);
      for(const u of this.units)if(u.hp>0)this._updateUnit(u,dt);
      if(this.buildings.some(b=>b.hp<=0)){
        this.buildings=this.buildings.filter(isAlive);
        this.nav.refresh();
      }
      if(this.units.some(u=>u.hp<=0))this.units=this.units.filter(isAlive);
      this._separate(dt);
    }
  }
  window.Battle=Battle;
})();
