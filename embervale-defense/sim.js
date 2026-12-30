// Embervale · deterministic combat. Input and output positions use map coordinates.
(() => {
  'use strict';

  const types = {
    bow: {name:'游侠塔', cost:75, up:[95,130], ranges:[115,127,140],
      damage:[11,18,26], period:[0.56,0.47,0.39], desc:'速射对空，优先截杀快敌'},
    ice: {name:'寒霜塔', cost:95, up:[115,165], ranges:[102,114,125],
      damage:[18,34,56], period:[1.05,0.97,0.88], slow:[0.40,0.48,0.56], desc:'霜弹穿甲，减速地面与空中目标'},
    bomb: {name:'轰炮塔', cost:115, up:[140,185], ranges:[106,116,127],
      damage:[35,63,99], period:[1.65,1.55,1.45], radius:[39,45,51], desc:'范围轰炸，专攻成群地面敌人'},
    guard: {name:'骑士营', cost:85, up:[105,140], ranges:[95,112,130],
      damage:[10,16,24], period:[0.85,0.8,0.75], count:[2,3,3], hp:[75,120,190], respawn:[9,8,7], desc:'派骑士驻守道路，拦截地面敌人'}
  };
  for (const type of Object.values(types)) type.range = type.ranges[0];

  const skills = {
    fire: {name:'流星火雨', cd:31, radius:70},
    reinforce: {name:'援军', cd:21, radius:46, duration:14}
  };
  const foes = {
    goblin: {name:'地精', hp:43, speed:42, armor:0, gold:7, damage:8, leak:1, desc:'成群出没，害怕范围攻击'},
    wolf: {name:'疾风狼', hp:58, speed:68, armor:0, gold:9, damage:14, leak:1, desc:'速度极快，利用寒霜拖住它'},
    orc: {name:'重甲兽人', hp:127, speed:32, armor:0.42, gold:12, damage:20, leak:2, desc:'穿戴重甲，寒霜能穿透护甲'},
    bat: {name:'夜翼蝠', hp:52, speed:56, armor:0, gold:8, damage:0, leak:1, air:true, desc:'飞越骑士和炮火，用游侠或寒霜拦截'},
    golem: {name:'岩石巨像', hp:316, speed:26, armor:0.53, gold:19, damage:38, leak:3, desc:'坚固石甲，行动迟缓'},
    boss: {name:'荒野领主', hp:1650, speed:26, armor:0.25, gold:65, damage:64, leak:20, desc:'抵抗减速，突破防线即失败'}
  };

  // A pack: [unit, count, spawn interval, delay before this pack].
  const G = (n,t=0.88,d=0.6) => ['goblin',n,t,d];
  const W = (n,t=0.78,d=0.8) => ['wolf',n,t,d];
  const B = (n,t=0.72,d=0.7) => ['bat',n,t,d];
  const O = (n,t=1.10,d=0.9) => ['orc',n,t,d];
  const R = (n,t=1.42,d=0.8) => ['golem',n,t,d];
  const K = () => ['boss',1,1,1.2];
  const levels = [
    {
      gold:325, hp:1, growth:0.11, bossHp:1650, delay:10, waves:[
        [G(5,1.1),G(5,0.84,1.8)],
        [G(6,0.65),W(4,1.1,2),G(5,0.73)],
        [O(3,1.5),G(7,0.62),O(2),W(3)],
        [B(5,1.12),G(8,0.58),O(3),B(4)],
        [O(3),R(2),W(6,0.62),G(8,0.5)],
        [R(2),O(4),B(7,0.72),R(2),W(6,0.52)],
        [O(4),R(2),K(),G(7,0.52),B(5),W(5,0.6)]
      ]
    },
    {
      gold:295, hp:1.17, growth:0.28, bossHp:3350, delay:9, waves:[
        [G(5),W(3,1,1.6),G(5,0.7)],
        [O(2,1.54),G(7,0.61),W(6,0.73)],
        [B(5,1),G(6,0.48),O(4),B(4,0.94)],
        [R(2,1.7),W(4),O(5,0.85),W(6)],
        [O(3),B(5),R(2),G(10,0.48),B(6)],
        [R(4,1.38),O(6,0.76),W(9,0.47),R(2)],
        [B(9),O(5,0.88),R(3),B(6,0.56),W(6,0.55)],
        [R(3),O(4),K(),B(8),W(8,0.46),R(2)]
      ]
    },
    {
      gold:305, hp:1.34, growth:0.39, bossHp:5200, delay:8, waves:[
        [G(7),O(2,1.25),W(4,0.88)],
        [W(4),G(6,0.56),B(5,1.1),O(2)],
        [O(4,1.24),W(6),G(8,0.52),R(1)],
        [B(6,0.86),R(2,1.72),O(3),B(6,0.76),W(4)],
        [O(5),R(3,1.48),G(11,0.38),W(6,0.5)],
        [B(8,0.70),R(3),W(5),B(7,0.73),O(6,0.6)],
        [O(7,0.66),R(5,1.18),W(7,0.43),R(3,1.05)],
        [R(4),B(9,0.65),O(6,0.55),W(7,0.49),B(8,0.52)],
        [R(4),O(4),K(),B(9,0.62),W(9,0.5),O(3),R(3)]
      ]
    }
  ];
  const clamp = (a,lo,hi) => Math.max(lo,Math.min(hi,a));
  const sq = (a,b) => (a.x-b.x)**2+(a.y-b.y)**2;
  const active = u => u && u.hp>0;
  function makeTrack(points) {
    const path = [];
    for (let j=0;j<points.length-1;j++) {
      const p=points[Math.max(0,j-1)], a=points[j], b=points[j+1], q=points[Math.min(points.length-1,j+2)];
      const count=Math.max(2, Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.5));
      const blend = (k,t) => a[k]+t*0.5*((b[k]-p[k])+t*((2*p[k]-5*a[k]+4*b[k]-q[k])+t*(3*(a[k]-b[k])+q[k]-p[k])));
      for (let i=0;i<count;i++) path.push({x:blend(0,i/count),y:blend(1,i/count)});
    }
    const [x,y]=points[points.length-1];
    path.push({x,y});
    path[0].d=0;
    for (let i=1;i<path.length;i++) path[i].d=path[i-1].d+Math.sqrt(sq(path[i-1],path[i]));
    return path;
  }
  function walk(u,x,y,by) {
    const dx=x-u.x, dy=y-u.y, d=Math.hypot(dx,dy);
    if (Math.abs(dx)>1) u.dir=Math.sign(dx);
    if (d<=by) {u.x=x; u.y=y;}
    else {u.x+=dx*by/d; u.y+=dy*by/d;}
  }

  class Game {
    constructor(stageIndex,points,spots,emit) {
      this.stage=stageIndex;
      this.level=levels[stageIndex];
      this.emit=emit || (()=>{});
      this.path=makeTrack(points);
      this.length=this.path[this.path.length-1].d;
      this.spots=spots.map(([x,y])=>({x,y}));
      this.towers=spots.map(()=>null);
      this.state='ready';
      this.gold=this.level.gold;
      this.hp=20;
      this.kills=0;
      this.wave=0;
      this.total=this.level.waves.length;
      this.timer=-1;
      this.cd={fire:0,reinforce:0};
      this.enemies=[];
      this.soldiers=[];
      this._queue=[];
      this._shots=[];
      this._serial=0;
      this._spawnIn=0;
      this._clock=0;
    }
    get canCall() { return this.state==='ready' || (this.state==='running' && this.wave<this.total && this.timer>=0); }
    get bonus() { return this.canCall ? Math.max(0,Math.ceil(this.timer*1.75)) : 0; }
    get ended() { return this.state==='won' || this.state==='lost'; }
    nextWave() {
      const count={};
      for(const [type,n] of this.level.waves[this.wave] || []) count[type]=(count[type]||0)+n;
      return count;
    }
    pos(d) {
      const p=this.path;
      d=clamp(d,0,this.length);
      let a=0, b=p.length-1;
      while(b-a>1) {
        const m=(a+b)>>1;
        if (p[m].d<=d) a=m; else b=m;
      }
      const dx=p[b].x-p[a].x, dy=p[b].y-p[a].y;
      const len=p[b].d-p[a].d || 1;
      const f=(d-p[a].d)/len;
      return {x:p[a].x+dx*f,y:p[a].y+dy*f,d,dx:dx/len,dy:dy/len};
    }
    nearest(x,y) {
      let best=Infinity, d=0;
      for(const p of this.path) {
        const q=(p.x-x)**2+(p.y-y)**2;
        if(q<best){best=q; d=p.d;}
      }
      const p=this.pos(d);
      const result=this.pos(d+(x-p.x)*p.dx+(y-p.y)*p.dy);
      result.dist=Math.hypot(result.x-x,result.y-y);
      return result;
    }
    call() {
      if(!this.canCall) return false;
      const bonus=this.bonus;
      this.gold+=bonus;
      this.state='running';
      this.timer=-1;
      const packs=this.level.waves[this.wave++];
      for(const [type,n,interval,wait] of packs) {
        for(let j=0;j<n;j++) this._queue.push({type,wait:j ? interval : wait});
      }
      this._spawnIn=this._queue[0].wait;
      this.emit({kind:'wave', x:this.path[0].x,y:this.path[0].y,wave:this.wave,bonus});
      return true;
    }
    build(i,type) {
      const spot=this.spots[i], def=types[type];
      if(this.ended || !spot || this.towers[i] || !def?.cost || this.gold<def.cost) return false;
      const t={...spot, i,type,lv:1,range:def.range,spent:def.cost,reload:0,dir:1};
      this.towers[i]=t;
      this.gold-=def.cost;
      if(type==='guard') {
        t.rally=this.nearest(t.x,t.y);
        t.slots=[0,0];
        this._guards(t,0);
      }
      this.emit({kind:'build',i,type,x:t.x,y:t.y});
      return true;
    }
    upgrade(i) {
      const t=this.towers[i];
      if(this.ended || !t || t.lv>=3) return false;
      const def=types[t.type], cost=def.up[t.lv-1];
      if(this.gold<cost) return false;
      this.gold-=cost;
      t.spent+=cost;
      t.range=def.ranges[t.lv++];
      if(t.type==='guard') {
        for(const s of this.soldiers) if(s.i===i) {
          s.hp=s.maxHp=def.hp[t.lv-1];
          s.lv=t.lv;
        }
        while(t.slots.length<def.count[t.lv-1]) t.slots.push(0);
        this._guards(t,0);
      }
      this.emit({kind:'upgrade',i,type:t.type,x:t.x,y:t.y,lv:t.lv});
      return true;
    }
    refund(i) {
      const t=this.towers[i];
      return t ? Math.floor(t.spent*(this.state==='ready'?1:0.75)) : 0;
    }
    sell(i) {
      const t=this.towers[i];
      if(this.ended || !t) return false;
      this.gold+=this.refund(i);
      this.towers[i]=null;
      this.soldiers=this.soldiers.filter(s=>{
        if(s.i!==i) return true;
        this._release(s);
        return false;
      });
      this.emit({kind:'sell',i,type:t.type,x:t.x,y:t.y});
      return true;
    }
    rallyPoint(i,x,y) {
      const t=this.towers[i];
      if(t?.type!=='guard') return null;
      const p=this.nearest(x,y);
      return sq(p,t)<=t.range*t.range && p.dist<=48 ? p : null;
    }
    rally(i,x,y) {
      const p=this.rallyPoint(i,x,y);
      if(this.ended || !p) return false;
      this.towers[i].rally=p;
      for(const s of this.soldiers) if(s.i===i) {
        this._release(s);
        s.home=p;
      }
      return true;
    }
    cast(type,x,y) {
      if(this.state!=='running' || !skills[type]?.cd || this.cd[type]>0 || !Number.isFinite(x+y)) return false;
      this.cd[type]=skills[type].cd;
      if(type==='reinforce') {
        const p=this.nearest(x,y);
        this.emit({kind:'cast',type,x:p.x,y:p.y});
        for (let slot=0;slot<3;slot++) this._soldier(p,slot,null);
      } else {
        this.emit({kind:'cast',type,x,y});
        // Staggered impacts cover the centre and both approaches.
        for (const [dx,dy,time,radius,damage] of [[0,0,0.37,70,107],[-23,13,0.71,57,75],[22,-14,1.05,57,75],[0,0,1.38,62,92]]) {
          this._shots.push({type,x:x+dx,y:y+dy,time,radius,damage});
          this.emit({kind:'meteor',x:x+dx,y:y+dy,time,radius});
        }
      }
      return true;
    }
    _release(s) {
      if(s.target?.blocker===s){
        s.target.blocker=null;
        s.target.fighting=false;
      }
      s.target=null;
      s.fighting=false;
    }
    _soldier(home,slot,t) {
      const lv=t ? t.lv : this.stage+1;
      const hp=t ? types.guard.hp[lv-1] : 98+25*this.stage;
      const type=t ? 'soldier' : 'reinforce';
      const s={type,lv,id:++this._serial,home,i:t?.i ?? -1,slot,x:t ? t.x : home.x+10*(slot-1),
        y:t ? t.y : home.y+6*(slot%2),hp,maxHp:hp,dir:1,fighting:false,slow:0,
        reload:0,rest:0,target:null,life:t ? Infinity : skills.reinforce.duration};
      this.soldiers.push(s);
      this.emit({kind:'spawn',type,x:s.x,y:s.y});
    }
    _guards(t,dt) {
      for(let slot=0;slot<t.slots.length;slot++) {
        if((t.slots[slot]-=dt)<=0) {
          this._soldier(t.rally,slot,t);
          t.slots[slot]=Infinity;
        }
      }
    }
    _spawn(type) {
      const f=foes[type], id=++this._serial;
      const progress=(this.wave-1)/(this.total-1);
      const hp=type==='boss' ? this.level.bossHp : Math.round(f.hp*(this.level.hp+progress*this.level.growth));
      const {x,y,dx}=this.pos(0);
      const e={id,type,hp,maxHp:hp,x,y,d:0,lane:type==='boss'?0:((id*17)%11)-5,
        dir:dx<0?-1:1,air:!!f.air,slow:0,slowFactor:0,fighting:false,blocker:null,reload:0.48,reserved:0};
      this.enemies.push(e);
      this.emit({kind:'spawn',type,x,y});
    }
    _shoot(t) {
      const f=types[t.type], k=t.lv-1;
      let target=null, score=-Infinity;
      for(const e of this.enemies) {
        if(!active(e) || (e.air && t.type==='bomb') || sq(e,t)>t.range**2 || e.reserved>=e.hp) continue;
        const priority=e.d+(t.type==='bow' && (e.air || e.type==='wolf') ? 38 : 0)
                           +(t.type==='ice' && e.slow<=0 ? 16 : 0);
        if(priority>score) {score=priority;target=e;}
      }
      if(!target) return;
      const e=target;
      t.reload=f.period[k];
      t.dir=e.x>=t.x?1:-1;
      const x=t.x,y=t.y-(t.type==='bomb'?22:34);
      const speed=t.type==='bow'?565:t.type==='ice'?425:305;
      const time=Math.max(0.10,Math.hypot(e.x-x,e.y-y)/speed);
      const damage=f.damage[k], radius=f.radius?.[k] || 0;
      const reserved=this._damage(t.type,e,damage);
      e.reserved+=reserved;
      this._shots.push({type:t.type,time,damage,target:e,radius,reserved,slow:f.slow?.[k] || 0});
      this.emit({kind:'shot',type:t.type,i:t.i,lv:t.lv,x,y,tx:e.x,ty:e.y,time,target:e});
    }
    _damage(type,e,damage) {
      const armor=foes[e.type].armor;
      const factor=type==='fire'||type==='ice'?1:type==='bomb'||type==='melee'?1-armor*0.35:1-armor;
      return Math.max(1,Math.round(damage*factor));
    }
    _hurt(e,damage) {
      if(!active(e)) return;
      e.hp=Math.max(0,e.hp-damage);
      if(e.hp>0) return;
      if(e.blocker) this._release(e.blocker);
      const gold=foes[e.type].gold;
      this.gold+=gold;
      this.kills++;
      this.emit({kind:'death',type:e.type,x:e.x,y:e.y,gold});
    }
    _impact(shot) {
      const {target:e,type,radius,damage}=shot;
      if(e) e.reserved-=shot.reserved;
      const {x,y}=e||shot;
      this.emit({kind:'impact',type,x,y,radius});
      if(radius) {
        for(const u of this.enemies) {
          if(!active(u) || (type==='bomb' && u.air) || sq(u,{x,y})>radius**2) continue;
          this._hurt(u,this._damage(type,u,damage));
        }
      } else if(active(e)) {
        if(type==='ice') {
          e.slow=1.7;
          e.slowFactor=shot.slow*(e.type==='boss' ? 0.47 : 1);
        }
        this._hurt(e,this._damage(type,e,damage));
      }
    }
    _retire(s) {
      if(s.i>=0) this.towers[s.i].slots[s.slot]=types.guard.respawn[s.lv-1];
      this._release(s);
      s.hp=0;
      this.emit({kind:'death',x:s.x,y:s.y,type:s.type,gold:0});
    }
    _fight(s,dt) {
      if((s.life-=dt)<=0) {this._retire(s);return;}
      s.reload-=dt;
      if(!active(s.target) || sq(s.target,s.home)>55**2) this._release(s);
      if(!s.target || s.target.blocker!==s) {
        s.target=null;
        let best=-Infinity;
        for(const e of this.enemies) {
          if(!active(e) || e.air || sq(e,s.home)>46**2 || sq(e,s)>56**2) continue;
          const score=e.d+(e.blocker?0:150);
          if(score>best){best=score;s.target=e;}
        }
      }
      const e=s.target;
      if(e) {
        const d=Math.sqrt(sq(s,e));
        if(d<=19) {
          if(!e.blocker) e.blocker=s;
          s.fighting=true;
          s.rest=0;
          s.dir=e.x>=s.x?1:-1;
          if(d<13) walk(s,e.x-s.dir*13,e.y+3,36*dt);
          s.dir=e.x>=s.x?1:-1;
          if(s.reload<=0) {
            s.reload=types.guard.period[s.lv-1];
            this.emit({kind:'slash',x:e.x,y:e.y,dir:s.dir,enemy:false});
            this._hurt(e,this._damage('melee',e,types.guard.damage[s.lv-1]));
          }
        } else {
          s.fighting=false;
          walk(s,e.x,e.y,92*dt);
        }
      } else {
        s.fighting=false;
        s.rest+=dt;
        if(s.rest>=3) s.hp=Math.min(s.maxHp,s.hp+dt*6);
        const offsets=[[-11,3],[11,3],[0,-10]][s.slot];
        walk(s,s.home.x+offsets[0],s.home.y+offsets[1],74*dt);
      }
    }
    _advance(e,dt) {
      const f=foes[e.type];
      e.slow=Math.max(0,e.slow-dt);
      e.reload=Math.max(0,e.reload-dt);
      if(active(e.blocker)) {
        const s=e.blocker;
        e.fighting=true;
        e.dir=s.x>=e.x?1:-1;
        if(e.reload<=0) {
          e.reload=e.type==='wolf'?0.77:1.1;
          this.emit({kind:'slash',x:s.x,y:s.y,dir:e.dir,enemy:true});
          s.hp-=f.damage;
          if(s.hp<=0) this._retire(s);
        }
        return;
      }
      e.fighting=false;
      e.d+=dt*f.speed*(e.slow?1-e.slowFactor:1);
      const p=this.pos(e.d);
      e.x=p.x-p.dy*e.lane;
      e.y=p.y+p.dx*e.lane;
      if(Math.abs(p.dx)>0.06) e.dir=p.dx<0?-1:1;
      if(e.d>=this.length) {
        e.hp=0;
        this.hp=Math.max(0,this.hp-f.leak);
        this.emit({kind:'leak',x:e.x,y:e.y,type:e.type,damage:f.leak});
      }
    }
    step(dt) {
      if(!Number.isFinite(dt) || dt<=0) return;
      while(dt>1e-8 && !this.ended) {
        const part=Math.min(dt,1/30);
        this._tick(part);
        dt-=part;
      }
    }
    _tick(dt) {
      if(this.state==='running') {
        this._clock+=dt;
        for(const key of Object.keys(this.cd)) this.cd[key]=Math.max(0,this.cd[key]-dt);
        if(this._queue.length) {
          this._spawnIn-=dt;
          if(this._spawnIn<=0) {
            this._spawn(this._queue.shift().type);
            if(this._queue.length) this._spawnIn+=this._queue[0].wait;
            else if(this.wave<this.total) this.timer=this.level.delay;
          }
        } else if(this.timer>=0) {
          if(!this.enemies.length) this.timer=Math.min(this.timer,4);
          this.timer=Math.max(0,this.timer-dt);
          if(this.timer===0) this.call();
        }
      }
      for(let i=this._shots.length-1;i>=0;i--) if((this._shots[i].time-=dt)<=0) {
        this._impact(this._shots[i]);
        this._shots.splice(i,1);
      }
      for(const t of this.towers) if(t) {
        if(t.type==='guard') this._guards(t,dt);
        else if((t.reload=Math.max(0,t.reload-dt))===0 && this.enemies.length) this._shoot(t);
      }
      for(const s of this.soldiers) if(active(s)) this._fight(s,dt);
      for(const e of this.enemies) if(active(e)) {
        this._advance(e,dt);
        if(this.hp<=0) break;
      }
      if(this.enemies.length) this.enemies=this.enemies.filter(active);
      if(this.soldiers.length) this.soldiers=this.soldiers.filter(active);
      if(this.hp<=0) this.state='lost';
      else if(this.wave===this.total && !this._queue.length && !this.enemies.length) this.state='won';
    }
  }

  globalThis.TD={Game,types,foes,levels,skills};
})();
