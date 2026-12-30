/* Floating-island slingshot simulation. All distances are in world pixels.
   Fixed at 120 Hz so phone refresh rates do not change aiming or scoring. */
(() => {
  'use strict';
  const { Bodies, Body, Composite, Engine, Events } = Matter;
  const HZ = 120, GRAVITY = 980, R = 30;
  const resistance = {wood:430, glass:245, crate:490, tnt:190, enemy:190};
  const density = {wood:.0013, glass:.001, crate:.0012, tnt:.0011, enemy:.0015, dog:.004};

  // Distance to the surface, also for beams that have fallen at an angle.
  function distance(b, x, y) {
    const dx = x - b.position.x, dy = y - b.position.y;
    if (b.circleRadius) return Math.hypot(dx, dy) - b.circleRadius;
    const c = Math.cos(b.angle), s = Math.sin(b.angle);
    return Math.hypot(Math.max(0, Math.abs(c*dx+s*dy) - b.w/2),
                      Math.max(0, Math.abs(c*dy-s*dx) - b.h/2));
  }

  globalThis.SlingSim = class SlingSim {
    constructor(index, portrait, onEvent = () => {}) {
      this.width = portrait ? 834 : 1280;
      this.origin = {x:portrait ? 152 : 232, y:-158};
      this.speed = portrait ? 865 : 1050;
      this.ammo = index < 4 ? 3 : index < 9 ? 4 : 5;
      this.emit = onEvent;
      this.bodies = [];
      this.remaining = 0;
      this.ball = null;
      this.ready = true;
      this.engine = Engine.create({
        gravity:{x:0,y:1,scale:GRAVITY/1e6},
        positionIterations:10, velocityIterations:8
      });
      const cx = portrait ? 595 : 967, base = portrait ? -130 : 0;
      this.floors = [[-1000, portrait ? 238 : 365, 0], [cx-225,cx+225,base]];
      for (const [a,b,y] of this.floors) {
        const floor = Bodies.rectangle((a+b)/2,y+300,b-a,600,
          {isStatic:true,friction:.8,restitution:.06});
        Object.assign(floor,{kind:'ground',w:b-a,h:600});
        Composite.add(this.engine.world, floor);
      }
      this.build(index,cx,base);
      Events.on(this.engine, 'collisionStart', ({pairs}) => this.impact(pairs));
    }

    add(kind,x,y,w,h) {
      const opts = {
        friction:.75, frictionStatic:2, density:density[kind],
        restitution:kind === 'dog' ? .24 : .025,
        frictionAir:kind === 'dog' ? 0 : .008
      };
      const b = kind === 'enemy' || kind === 'dog'
        ? Bodies.circle(x,y,w/2,opts,32) : Bodies.rectangle(x,y,w,h,opts);
      Object.assign(b,{kind,w,h,hp:100,maxHp:100});
      Composite.add(this.engine.world,b);
      this.bodies.push(b);
      if (kind === 'enemy') this.remaining++;
      return b;
    }

    // Level coordinates are horizontal offset and height above the island.
    build(i,cx,y) {
      const at = (k,x,z,w,h=w) => this.add(k,cx+x,y-z-h/2,w,h);
      const imp = (x,z=0) => at('enemy',x,z,54);
      const box = (x,z=0,kind='crate',w=64) => at(kind,x,z,w);
      const bomb = (x,z=0) => box(x,z,'tnt');
      const plank = (x,z,w,kind='wood') => at(kind,x,z,w,24);
      const post = (x,z,h,kind='wood') => at(kind,x,z,28,h);
      const arch = (x,z,w,h,p='wood',roof='wood') => {
        post(x-w/2+24,z,h,p); post(x+w/2-24,z,h,p);
        plank(x,z+h,w,roof);
        return z+h+24;
      };
      switch(i) {
        case 0: // Wide open veranda
          arch(0,0,306,102); post(0,0,102,'glass');
          imp(-66); imp(66); arch(0,126,168,82,'glass'); imp(0,232);
          break;
        case 1: // Twins at different heights
          arch(-115,0,160,82,'glass'); imp(-115); imp(-115,106);
          arch(102,0,166,120); imp(102); box(102,144); imp(102,208);
          break;
        case 2: // Accessible fuse
          bomb(-145); box(-145,64); imp(-145,128);
          arch(50,0,276,94,'glass'); post(50,0,94);
          imp(-9); imp(109); arch(50,118,172,72); imp(50,214);
          break;
        case 3: // Staircase
          box(-156); imp(-156,64);
          arch(-18,0,166,88); imp(-18); bomb(-18,112); imp(-18,176);
          arch(132,0,136,100,'glass'); arch(132,124,136,92);
          imp(132,124); imp(132,240);
          break;
        case 4: // Twin glass balconies
          arch(0,0,380,92); post(0,0,92,'glass');
          imp(-80); imp(80);
          for (const x of [-100,100]) {
            arch(x,116,160,92,'glass'); imp(x,232);
          }
          break;
        case 5: // One long bridge
          for (const x of [-154,154]) {
            box(x); box(x,64);
          }
          arch(0,0,206,104,'glass'); imp(0);
          plank(0,128,388); imp(-150,152); imp(150,152);
          arch(0,152,152,88); bomb(0,152); imp(0,264);
          break;
        case 6: // Crystal spire
          for (const x of [-150,150]) {
            box(x); imp(x,64);
          }
          for (const z of [0,96,192]) {
            arch(0,z,184,72,z===96?'wood':'glass',z===96?'glass':'wood');
            imp(0,z);
          }
          imp(0,288);
          break;
        case 7: // Split forts
          arch(-112,0,166,94); imp(-112); arch(-112,118,166,98,'glass');
          bomb(-112,118); imp(-112,240);
          arch(107,0,180,100,'glass'); imp(107); box(64,124); box(150,124);
          plank(107,188,180); imp(68,212); imp(146,212);
          break;
        case 8: // Overhanging gallery
          box(-50); box(50); plank(0,64,280);
          arch(0,88,244,94,'glass','glass'); imp(0,88);
          plank(0,206,388); imp(-156,230); imp(156,230);
          box(-60,230); bomb(60,230); imp(-60,294);
          imp(-164); imp(164);
          break;
        case 9: // Narrow alleys
          arch(-140,0,132,148); imp(-140); imp(-140,172);
          box(0); box(0,64); bomb(0,128); imp(0,192);
          arch(140,0,132,96,'glass'); imp(140); arch(140,120,132,96);
          imp(140,120); imp(140,240);
          break;
        case 10: // Armoured gateway
          for (const x of [-148,148]) {
            box(x); box(x,64); box(x,128); imp(x,192);
          }
          arch(0,0,194,80); imp(0); arch(0,104,194,86,'glass');
          imp(0,104); box(0,214); imp(0,278);
          break;
        default: // Double-decker citadel
          for (const x of [-107,107]) {
            arch(x,0,196,84); imp(x); arch(x,108,196,80,'glass');
            x<0 ? imp(x,108) : bomb(x,108);
          }
          plank(0,212,394); imp(-150,236); imp(150,236);
          box(0,236,'crate',60); imp(0,296);
      }
    }

    predict(dx,dy) {
      const {x,y} = this.origin, path = [{x,y}];
      const vx = dx*this.speed/HZ, vy = dy*this.speed/HZ;
      for(let t=1;t<=300;t++) {
        const px = x + vx*t, py = y + vy*t + GRAVITY*t*(t+1)/(2*HZ*HZ);
        path.push({x:px,y:py});
        if(px>this.width+R || px<-R || py>200 ||
           this.floors.some(([a,b,z])=> Math.hypot(Math.max(0,a-px,px-b),Math.max(0,z-py))<=R) ||
           this.bodies.some(b=>distance(b,px,py)<=R)) break;
      }
      return path;
    }

    shoot(dx,dy) {
      if(!this.ready || !this.remaining || !Number.isFinite(dx+dy)) return false;
      this.ball = this.add('dog',this.origin.x,this.origin.y,R*2,R*2);
      Body.setVelocity(this.ball,{x:dx*this.speed/60,y:dy*this.speed/60});
      this.ready = false;
      this.time = this.quiet = this.rest = this.contact = this.cleared = 0;
      return true;
    }

    get canBurst() { return !!this.ball; }

    burst() {
      if (!this.ball) return false;
      const dog = this.ball;
      this.remove(dog);
      this.blast(dog);
      return true;
    }

    event(type,b,power=1) {
      this.emit({type,kind:b.kind,x:b.position.x,y:b.position.y,power:Math.min(1,power)});
    }

    remove(b) {
      const i = this.bodies.indexOf(b);
      if(i<0) return;
      this.bodies.splice(i,1);
      Composite.remove(this.engine.world,b);
      if (b===this.ball) this.ball = null;
      if (b.kind==='enemy') this.remaining--;
      b.hp = 0;
    }

    damage(b,dmg) {
      if (!b.hp || !resistance[b.kind]) return;
      b.hp -= dmg;
      if (b.hp<=0) {
        this.remove(b);
        this.event('break',b);
        if (b.kind==='tnt') this.blast(b);
      } else this.event('hit',b,dmg/100);
    }

    blast(source) {
      this.event('burst',source);
      const {x,y} = source.position;
      const reach = source.kind==='dog' ? 168 : 195;
      for(const b of [...this.bodies]) {
        if(!b.hp) continue;
        const d = Math.max(0,distance(b,x,y));
        if (d>=reach) continue;
        const power = 1-d/reach;
        if(b!==this.ball) {
          const amount = b.kind==='enemy' && power>.25 ? 110 : 900*power/resistance[b.kind]*100;
          this.damage(b,amount);
        }
        if(!b.hp) continue;
        const angle = Math.atan2(b.position.y-y,b.position.x-x);
        const v = Body.getVelocity(b);
        Body.setVelocity(b,{x:v.x+Math.cos(angle)*power*13,y:v.y+(Math.sin(angle)-.45)*power*13});
      }
    }

    impact(pairs) {
      for (const pair of pairs) {
        const a = pair.bodyA, b = pair.bodyB;
        if(a.hp===0 || b.hp===0) { pair.isSensor = true; continue; }
        const dog = a===this.ball ? a : b===this.ball ? b : null;
        const n = pair.collision.normal;
        // Body velocities during collisionStart are in pixels per substep.
        const speed = Math.abs(n.x*(a.velocity.x-b.velocity.x)+n.y*(a.velocity.y-b.velocity.y))*HZ;
        if (dog) {
          if(!this.contact) this.contact = this.time;
          const target = dog===a ? b : a;
          if(target.isStatic) {
            if(speed>120) this.event('hit',dog,speed/850);
          } else if(speed>65) {
            this.damage(target, target.kind==='enemy' ? 110 : 125*speed/resistance[target.kind]);
            if(!target.hp) {
              // The projectile punches through a brittle panel, losing momentum.
              pair.isSensor = true;
              const retention = target.kind==='glass' ? .86 : target.kind==='enemy' ? .77 : .65;
              const v = Body.getVelocity(dog);
              Body.setVelocity(dog,{x:v.x*retention,y:v.y*retention});
            }
          }
        } else if (speed>125) {
          for (const obj of [a,b]) {
            if(obj.isStatic || !obj.hp) continue;
            const ratio = speed/resistance[obj.kind];
            if (ratio>.42) this.damage(obj,ratio*ratio*102);
          }
        }
      }
    }

    step() {
      if(this.ready) return;
      this.time++;
      Engine.update(this.engine,1000/HZ);
      for (let i=this.bodies.length-1;i>=0;i--) {
        const b = this.bodies[i];
        const {x,y} = b.position;
        if(y>175 || x>this.width+65 || x<-80) {
          this.remove(b);
          if (b.kind!=='dog') this.event('break',b);
        }
      }
      // Once all targets are gone, allow a short cascade instead of waiting for
      // every remaining plank to stop spinning.
      if (!this.remaining && ++this.cleared >= 70) {
        if (this.ball) this.remove(this.ball);
        this.ready = true;
        return;
      }
      if(this.ball) {
        this.rest = this.ball.speed<1 ? this.rest+1 : 0;
        if(this.rest>=35 || (this.contact && this.time-this.contact>125) || this.time>345)
          this.remove(this.ball);
      }
      if(!this.ball) {
        const moving = this.bodies.some(b => b.speed>.36 || Math.abs(b.angularVelocity)>.02);
        this.quiet = moving ? 0 : this.quiet+1;
        if(this.quiet>=18 || this.time>505) this.ready = true;
      }
    }
  };
})();
