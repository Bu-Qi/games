import {Vector3} from './three.js'
import {points,clamp,distance,bearing,delta} from './mission.js'
const $=x=>document.querySelector(x)
const {abs,sin,cos,PI}=Math,tau=PI*2
const set=(e,text)=>{if(e.textContent!==String(text))e.textContent=text}
const gold='#ffd275',enemy='#ff7051',friend='#8df4e5',paper='#fff9e5'
function dot(c,x,y,r,col,dia=false){
  c.beginPath()
  if(dia){c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath()}
  else c.arc(x,y,r,0,tau)
  c.fillStyle=col;c.fill();c.strokeStyle='#182323bc';c.lineWidth=1.4;c.stroke()
}
function segment(c,x,y,X,Y,col,width){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
function lineText(c,t,x,y,px,col=paper){
  c.fillStyle=col;c.font='bold '+px+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
  c.strokeStyle='#16211caa';c.lineWidth=3;c.strokeText(t,x,y);c.fillText(t,x,y)
}
export class Hud{
  constructor(m){
    this.m=m;this.field=m.fx
    this.o=$('#overlay');this.c=this.o.getContext('2d')
    this.radar=$('#mini canvas').getContext('2d')
    this.map=$('#map canvas').getContext('2d')
    this.v=new Vector3()
    this.resize()
  }
  resize(){
    const d=Math.min(2,devicePixelRatio)
    this.w=innerWidth;this.h=innerHeight;this.o.width=this.w*d;this.o.height=this.h*d
    this.c.setTransform(d,0,0,d,0,0);this.u=parseFloat(getComputedStyle($('#hud')).fontSize)
  }
  toMap(ev){
    const r=this.map.canvas.getBoundingClientRect()
    return this.m.nav.safe(((ev.clientX-r.left)/r.width*600-300)/8.2,((ev.clientY-r.top)/r.height*860-430)/8.2-12)
  }
  cartography(full=false){
    const m=this.m,p=m.hero,c=full?this.map:this.radar,W=c.canvas.width,H=c.canvas.height
    const yaw=full?0:p.yaw,s=full?8.2:4.3,px=full?0:p.x,pz=full?-12:p.z
    c.clearRect(0,0,W,H)
    c.fillStyle=full?'#263939':'#101f22b0';c.fillRect(0,0,W,H)
    c.save();c.translate(W/2,H/2);c.rotate(-yaw);c.scale(s,s);c.translate(-px,-pz)
    for(let i=-65;i<45;i+=5){
      segment(c,-34,i,34,i,'#dee5ba16',.12);segment(c,i,-62,i,38,'#dee5ba16',.12)
    }
    if(full){
      c.strokeStyle='#efcf886f';c.lineWidth=.27;c.strokeRect(-34,-62,68,100)
      c.setLineDash([1.2,.7])
      c.beginPath();c.moveTo(0,30)
      for(const pt of points)c.lineTo(pt.x,pt.z)
      c.strokeStyle='#ffc468b8';c.stroke();c.setLineDash([])
    }
    for(const b of m.nav.blocks){
      c.fillStyle=b.h>2?'#d4b78986':'#bcad9577';c.fillRect(b.x0,b.z0,b.w,b.d)
    }
    for(let i=0;i<3;i++){
      const pt=points[i]
      if(i!==m.stage&&!full)continue
      c.beginPath();c.arc(pt.x,pt.z,4.5,0,tau);c.fillStyle=i<m.stage?'#7bf2c52e':'#ffca5426';c.fill()
      c.strokeStyle=i<m.stage?friend:i>m.stage?'#d4bc9099':gold;c.lineWidth=full?.33:.5;c.stroke()
    }
    if(m.rally){
      segment(c,p.x,p.z,m.rally.x,m.rally.z,'#80ffdba8',.27)
      dot(c,m.rally.x,m.rally.z,1.1,friend,true)
    }
    for(const a of [...m.foes,...m.team])if(a.hp>0){
      const bad=a.kind==='enemy'
      c.save();c.translate(a.x,a.z);c.scale(1/s,1/s)
      dot(c,0,0,bad?(full?9:8):full?7:5.7,bad?enemy:friend,bad)
      c.restore()
    }
    c.translate(p.x,p.z);c.rotate(p.yaw)
    c.beginPath();c.moveTo(0,0);c.arc(0,0,full?7:17,-PI*.66,-PI*.34);c.closePath()
    c.fillStyle='#fff6db33';c.fill()
    c.scale(1/s,1/s)
    c.beginPath();c.moveTo(0,-15);c.lineTo(10,10);c.lineTo(0,6);c.lineTo(-10,10);c.closePath()
    c.fillStyle=paper;c.fill();c.lineWidth=2;c.strokeStyle='#0b1212';c.stroke()
    c.restore()
    if(full){
      points.forEach((t,i)=>lineText(c,(i+1)+'　'+t.name,t.x*s+300,(t.z+12)*s+380,21,i===m.stage?gold:paper))
      lineText(c,'北 ↑',47,45,24)
    }else{
      lineText(c,'北',120-sin(yaw)*103,120-cos(yaw)*103,23)
    }
  }
  project(a,y){
    const v=this.v.set(a.x,y,a.z).project(this.field.cam)
    if(v.z>=1||v.z<=-1||abs(v.x)>1.02||abs(v.y)>1.02)return null
    return {x:this.w*(1+v.x)*.5,y:this.h*(1-v.y)*.5}
  }
  marks(){
    const c=this.c,m=this.m,p=m.hero,u=this.u,X=this.w/2,Y=this.h/2
    if(m.hurt||p.hp<30){
      const fade=clamp(m.hurt*1.9+(p.hp<30?.24:0),0,1)
      c.save();c.scale(this.w,this.h)
      const g=c.createRadialGradient(.5,.5,.27,.5,.5,.67)
      g.addColorStop(0,'#9e1a0e00');g.addColorStop(1,'rgba(167,26,7,'+fade+')')
      c.fillStyle=g;c.fillRect(0,0,1,1);c.restore()
      if(m.hurt){
        const yaw=delta(p.yaw,m.lastFrom)-PI/2
        c.beginPath();c.arc(X,Y,u*9,yaw-.48,yaw+.48);c.lineWidth=u*.61;c.strokeStyle='#ff5936';c.stroke()
      }
    }
    if(X>Y*.94){
      const a=p.yaw*180/PI,sz=u*1.38,mid=Math.round(a/10)*10
      for(let i=mid-50;i<=mid+50;i+=10){
        const x=(i-a)*u*.224
        c.globalAlpha=Math.min(.93,Math.max(0,1.65-abs(x)/(u*6.9)))
        const j=((i%360)+360)%360
        if(j%30===0)lineText(c,({0:'北',90:'东',180:'南',270:'西'})[j]||j,X+x,3.4*u,sz)
        else segment(c,X+x,3.15*u,X+x,3.74*u,'#fff5d4',1.6)
      }
      c.globalAlpha=1
      dot(c,X,5.02*u,.44*u,gold,true)
    }
    const goal=m.rally||m.goal,d=distance(goal,p),pos=this.project(goal,3.4)
    const col=m.rally?friend:gold
    if(!m.wave||d>11||m.rally){
      if(pos&&d>4){
        const x=pos.x,y=Math.max(6.4*u,pos.y-1.3*u)
        if(!m.ads||abs(X-x)>u*8){
          dot(c,x,y,u*1.05,col,true);dot(c,x,y,.35*u,'#4a3814')
          lineText(c,(m.rally?'集结':m.goal.name)+' '+Math.ceil(d)+'m',x,y-u*2.08,1.52*u,col)
        }
      }else if(d>5){
        const a=delta(p.yaw,bearing(p,goal))
        lineText(c,(a<0?'◀ ':'')+(m.rally?'集结':m.goal.name)+' '+Math.ceil(d)+'m'+(a<0?'':' ▶'),a<0?6.3*u:this.w-6.3*u,Y-3*u,1.64*u,col)
      }
    }
    const target=this.field.target()
    for(const a of [...m.team,...m.foes]){
      if(a.hp<=0)continue
      const z=this.project(a,1.98)
      if(!z||!a.model.root.visible)continue
      const bad=a.kind==='enemy',dist=distance(p,a)
      if(bad&&(!m.nav.visible(p,a)||dist>37))continue
      const r=clamp(1.02-dist*.016,.47,1)*u
      if(bad){
        dot(c,z.x,z.y,r*.79,enemy,true)
        if(a.hp<100){
          segment(c,z.x-1.4*u,z.y-r-4,z.x+1.4*u,z.y-r-4,'#231f18ce',3)
          segment(c,z.x-1.4*u,z.y-r-4,z.x-1.4*u+a.hp*.028*u,z.y-r-4,enemy,2)
        }
      }else if(dist>1.35&&dist<32){
        for(const s of [-1,1]){
          segment(c,z.x+s*r,z.y-r,z.x,z.y,'#153e39eb',4)
          segment(c,z.x+s*r,z.y-r,z.x,z.y,friend,2)
        }
      }
    }
    if(m.reload||m.inside&&!m.left&&!m.wave){
      const r=u*2.4,frac=m.reload||m.progress
      c.beginPath();c.arc(X,Y,r,-PI/2,-PI/2+tau*frac);c.strokeStyle=gold;c.lineWidth=3;c.stroke()
      lineText(c,m.reload?'换弹中':'占领中',X,Y+4.3*u,1.52*u)
    }else{
      const col=target?'#ffad82':paper
      if(!m.ads){
        const g=u*(m.fp?.94:1.22)+p.recoil*u
        for(let i=0;i<4;i++){
          const x=cos(i*PI/2),y=sin(i*PI/2)
          for(const k of [3.6,1.6])segment(c,X+g*x,Y+g*y,X+(g+u*1.13)*x,Y+(g+u*1.13)*y,k>2?'#141a1766':col,k)
        }
      }
      dot(c,X,Y,m.ads?1.45:2.25,col)
    }
    if(m.hit){
      for(const x of [-1,1])for(const y of [-1,1])segment(c,X+u*x*.66,Y+u*y*.66,X+u*x*1.52,Y+u*y*1.52,m.killed?'#ff693c':paper,2.55)
      if(m.killed)lineText(c,'击退 +1',X,Y-4.4*u,1.45*u)
    }
  }
  draw(){
    const m=this.m,w=m.weapon,hp=Math.ceil(m.hero.hp)
    this.c.clearRect(0,0,this.w,this.h);this.marks()
    if(!this.nextMap||m.time>=this.nextMap||m.time+.2<this.nextMap){this.cartography();this.nextMap=m.time+.083}
    set($('#objective b'),'0'+(m.stage+1)+'　'+(m.wave?'守住炮楼':m.goal.line))
    set($('#objective small'),m.objective)
    document.querySelectorAll('#objective i').forEach((e,i)=>{const n=i<m.stage?'done':i===m.stage?'here':'';if(e.className!==n)e.className=n})
    set($('#switch span'),m.fp?'切第三人称':'切第一人称')
    set($('#squad'),'突击班  '+m.live+'/4'+(m.rally?' · 集结中':''))
    set($('#hp b'),hp);$('#hp i').style.width=hp+'%';$('#hp i').style.backgroundColor=hp<30?'#ff714c':'#a4e3c8'
    set($('#weapon span'),w?'冲锋枪':'步枪');set($('#weapon b'),m.ammo[w]);set($('#weapon small'),'/ '+m.stock[w])
    set($('[data-action=grenade] b'),m.bombs)
    for(const btn of document.querySelectorAll('#commands button'))btn.classList.toggle('active',btn.dataset.action===m.command)
    $('[data-action=aim]').classList.toggle('active',m.ads)
    $('[data-action=reload]').classList.toggle('active',!!m.reload)
    $('#hint').style.opacity=m.hint>0?'1':'0'
  }
}
