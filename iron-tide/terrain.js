// A deterministic, single-pass 2D map painter. All coordinates are in world units.
let cachedMap, mapKey

function canvas(s) {
  const element = document.createElement('canvas')
  element.width = element.height = s
  return element
}

export function makeTerrain(size, ores = []) {
  const key = size + ':' + ores.map(p => p.x + ',' + p.y).join('|')
  if (key === mapKey && cachedMap) return cachedMap
  let seed = 13857
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const range = (a, b) => a + (b - a) * rand()
  const pick = array => array[Math.floor(rand() * array.length)]
  const tau = 2 * Math.PI
  const out = canvas(size), worldSize = 2000
  let c = out.getContext('2d', {alpha:false})
  c.scale(size / worldSize, size / worldSize)
  c.lineJoin = c.lineCap = 'round'
  function dot(x, y, rx, ry, color) {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, tau)
    c.fill()
  }
  function rect(x, y, w, h, color) {
    c.fillStyle = color
    c.fillRect(x,y,w,h)
  }
  function path(points, color, width = 0) {
    c.beginPath()
    c.moveTo(points[0][0], points[0][1])
    for (let i=1; i<points.length; ++i) c.lineTo(points[i][0], points[i][1])
    if (width) {
      c.strokeStyle = color
      c.lineWidth = width
      c.stroke()
    } else {
      c.closePath()
      c.fillStyle = color
      c.fill()
    }
  }
  const line = (x,y,X,Y,w,col) => path([[x,y],[X,Y]],col,w)
  function ring(x, y, r, width, color, a = 0, b = tau) {
    c.lineWidth = width
    c.strokeStyle = color
    c.beginPath()
    c.arc(x,y,r,a,b)
    c.stroke()
  }
  function rosette(x, y, count, r, color) {
    const pts = []
    for (let i=0; i<count; i++) {
      const a = i*tau/count, d = r*range(.6,1.2)
      pts.push([x+d*Math.cos(a), y+d*Math.sin(a)*.84])
    }
    path(pts, color)
  }

  // Mix seven spatial frequencies into a painted grass / loess palette.
  const n = 576
  const field = new Float32Array(n*n)
  for (const [cells,amp] of [[6,.62],[12,.39],[27,.25],[53,.19],[118,.13],[235,.12]]) {
    const stride = cells + 1
    const knots = new Float32Array(stride*stride)
    for (let i=0; i<knots.length; i++) knots[i] = range(-amp,amp)
    const index = new Uint16Array(n), fraction = new Float32Array(n)
    for (let i=0; i<n; i++) {
      const u = i*cells/n
      index[i] = u|0
      const f = u-index[i]
      fraction[i] = f*f*(3-2*f)
    }
    const row = new Float32Array(stride)
    for (let y=0; y<n; y++) {
      const start = index[y]*stride
      for (let j=0;j<stride;j++) {
        const k = start+j
        row[j] = knots[k]+(knots[k+stride]-knots[k])*fraction[y]
      }
      for (let x=0; x<n; x++) {
        const i = index[x]
        field[y*n+x] += row[i] + (row[i+1]-row[i])*fraction[x]
      }
    }
  }
  const palette = [[58,84,56],[70,99,58],[91,116,61],[117,134,67],[142,145,75],[163,151,85],[177,147,88],[193,164,108]]
  const under = canvas(n), uc = under.getContext('2d')
  const pix = uc.createImageData(n,n), px = pix.data
  for (let i=0; i<field.length; i++) {
    const h = field[i], v = Math.min(6.999,Math.max(0,3.24+h*4.5))
    const k = v|0, a = palette[k], b = palette[k+1]
    const slope = i>n+3 ? (field[i-n-2]-h)*36 : 0
    const grain = slope + range(-7,7)
    px[i*4]   = a[0]+(b[0]-a[0])*(v-k)+grain
    px[i*4+1] = a[1]+(b[1]-a[1])*(v-k)+grain
    px[i*4+2] = a[2]+(b[2]-a[2])*(v-k)+grain
    px[i*4+3] = 255
  }
  uc.putImageData(pix,0,0)
  c.drawImage(under,0,0,2000,2000)

  const bases = [[340,340],[1660,340],[340,1660],[1660,1660]]
  const roads = []
  // Smooth the survey waypoints, preserving tangents for parallel wheel marks.
  function road(points, width, major = true) {
    const samples = []
    for (let i=1; i<points.length; i++) {
      const p0=points[Math.max(i-2,0)], p1=points[i-1], p2=points[i], p3=points[Math.min(i+1,points.length-1)]
      const count = Math.ceil(Math.hypot(p1[0]-p2[0],p1[1]-p2[1])/9)
      for (let j=0; j<count; j++) {
        const u = j/count
        const interp = k => p1[k] + .5*u*(p2[k]-p0[k] + u*(2*p0[k]-5*p1[k]+4*p2[k]-p3[k] + u*(3*(p1[k]-p2[k])+p3[k]-p0[k])))
        samples.push([interp(0), interp(1)])
      }
    }
    samples.push(points[points.length-1])
    const normal = samples.map((_,i)=>{
      const a=samples[Math.max(i-1,0)], b=samples[Math.min(i+1,samples.length-1)]
      const l=Math.hypot(b[0]-a[0],b[1]-a[1]) || 1
      return [(a[1]-b[1])/l, (b[0]-a[0])/l]
    })
    const offset = (i,d) => [samples[i][0]+normal[i][0]*d, samples[i][1]+normal[i][1]*d]
    const track = (d, jitter) => samples.map((_,i)=>offset(i,width*(d+range(-jitter,jitter))))
    if (major) roads.push(...samples)
    path(track(0,.06),'#cca76126',width*1.55)
    path(track(0,.04),'#d8b67b3c',width*1.22)
    path(track(0,.06),'#aa7c4a4e',width)
    path(track(0,.025),'#ddba8580',width*.88)
    for (let side of [-1,1]) {
      const d = side*.215
      const rut = track(d,.014)
      path(rut,'#81533139',width*.18)
      path(rut,'#f1d29a6c',width*.1)
      if (major) {
        c.setLineDash([1, 2.6, 1, 2.2])
        path(rut,'#5b482e43',width*.099)
        c.setLineDash([])
        path(track(d*1.56,.02),'#8057313c',width*.033)
        path(track(d*1.37,.01),'#ffdda148',width*.045)
      }
    }
    for (let i=0; i<samples.length; i++) {
      const [x,y]=offset(i,(rand()<.5?1:-1)*range(.32,.71)*width)
      dot(x,y,range(.8,3.2),range(.6,1.6),pick(['#fff0b94a','#65533357','#3a392934']))
      if (major && i%3===0) rosette(x,y,8,range(5,12),'#a0713a20')
    }
  }
  road([[-10,235],[154,244],[340,340],[489,469],[608,652],[799,827],[1000,1000],[1200,1179],[1430,1330],[1500,1490],[1660,1660],[1870,1770],[2010,1879]],48)
  road([[-10,1780],[144,1768],[340,1660],[565,1480],[667,1324],[717,1222],[852,1144],[1000,1000],[1195,816],[1359,623],[1534,510],[1660,340],[1867,262],[2010,186]],44)
  road([[340,340],[593,269],[852,284],[1050,218],[1365,318],[1660,340]],25,false)
  road([[340,1660],[606,1751],[714,1769],[1193,1645],[1358,1684],[1660,1660]],27,false)
  road([[340,340],[250,648],[270,800],[371,1010],[260,1330],[340,1660]],26,false)
  road([[1660,340],[1748,544],[1638,895],[1767,1324],[1660,1660]],26,false)
  for (const p of ores) {
    const [bx,by] = bases.reduce((a,b) => Math.hypot(b[0]-p.x,b[1]-p.y)<Math.hypot(a[0]-p.x,a[1]-p.y) ? b : a)
    if (Math.hypot(p.x-bx,p.y-by)<510) road([[p.x,p.y],[(p.x+bx)/2+range(-35,35),(p.y+by)/2+range(-35,35)],[bx,by]],18,false)
  }
  function apron(x,y,r,isBase) {
    c.save()
    c.translate(x,y)
    const edge = r*.72
    const slab = [[-edge,-r],[edge,-r],[r,-edge],[r,edge],[edge,r],[-edge,r],[-r,edge],[-r,-edge]]
    for (let i=0; i<10; i++) rosette(0,0,20,r*range(1.17,1.78),'#ae8b522e')
    path(slab.map(([X,Y])=>[X+2,Y+3]),'#2d302e80')
    path(slab,'#948f79')
    c.clip()
    const grid=r/3
    for (let i=-3; i<3; i++) for (let j=-3; j<3; j++) {
      const X=i*grid,Y=j*grid
      rect(X,Y,grid,grid,'#49473592')
      rect(X+.8,Y+.8,grid-.8,grid-.8,'#c9c5a6')
      rect(X+1.7,Y+1.7,grid-1.7,grid-1.7,pick(['#929180','#979482','#9c9987','#9c9783','#9b957f']))
      if (rand()<.35) path([[X,Y],[X+6,Y+9],[X+12,Y+7],[X+18,Y+14]],'#564b394c',.9)
    }
    for (let i=0; i<120; i++) rosette(range(-r,r),range(-r,r),6,range(.5,9),'#423f3014')
    c.lineCap='butt'
    for (let i=0;i<4;i++) {
      c.rotate(tau/4)
      rect(-edge,-r+2,edge*2,2,'#cac4a8')
      rect(-edge,-r+4,edge*2,2,'#6c675b')
      rect(-edge,-r+9,edge/2,2,'#efdeb4ce')
      rect(edge/2,-r+9,edge/2,2,'#efdeb4ce')
      if (isBase) {
        rect(-r,-r,.56*r,.56*r,'#353736a8')
        for (let j=0; j<5; j++) rect(-r+j*8,-r,3.5,.56*r,'#edb946d2')
      } else {
        ring(0,0,r*.69,4,'#f5d376c7',.2,Math.PI/2-.2)
        rect(-1,-r*.77,2,11,'#fff0bccf')
        rect(-.85,-r*.46,1.7,8,'#f5e4bc9f')
      }
    }
    ring(0,0,r*.88,4,'#4a463b33',1.8,4.1)
    ring(0,0,r*.64,4,'#4a463b33',1.8,4.1)
    c.restore()
  }
  for (const [x,y] of bases) apron(x,y,71,true)
  apron(1000,1000,67,false)
  // A fine, seamless dither covers the earth, weathered concrete and tracks.
  const texture = canvas(256), g=texture.getContext('2d')
  const noise = g.createImageData(256,256)
  for (let i=0; i<noise.data.length;i+=4) {
    const v = rand()<.48 ? 239 : 18
    noise.data[i]=noise.data[i+1]=v
    noise.data[i+2]=v*.86
    noise.data[i+3]=Math.floor(rand()**2*34)
  }
  g.putImageData(noise,0,0)
  rect(0,0,2000,2000,c.createPattern(texture,'repeat'))

  // Bake small sprites once per variant, then reuse them across the field.
  function sprite(draw) {
    const scene = c
    const image=canvas(84)
    c=image.getContext('2d')
    c.translate(42,42)
    c.scale(1.4,1.4)
    c.lineCap=c.lineJoin='round'
    draw()
    c=scene
    return image
  }
  const stamps = (draw, count) => Array.from({length:count},()=>sprite(draw))
  const stamp = (series,x,y,s) => c.drawImage(pick(series),x-s*30,y-s*30,s*60,s*60)
  const grass = stamps(()=>{
    for (let i=0;i<22;i++) {
      const x=range(-13,13),y=range(-8,8),l=range(1,4)
      line(x,y,x+1,y-l,range(.65,1.45),pick(['#cfd7759c','#dfda8d91','#3d4b238c','#626624bd','#485324a1']))
      if (rand()<.25) dot(x+1,y-l,.9,.68,'#fada8080')
    }
  },8)
  for (let i=0; i<1540; i++) {
    const x=rand()*2000, y=rand()*2000
    if (Math.abs(x-1000)<81 && Math.abs(y-1000)<81) continue
    if (bases.some(([X,Y])=>Math.abs(x-X)<84 && Math.abs(y-Y)<84)) continue
    stamp(grass,x,y,range(.48,1.24))
  }

  const bushes = stamps(()=>{
    dot(2,3,10,6,'#222d2266')
    rosette(0,0,17,9,'#273623')
    const type=pick([['#354929','#4e6429','#78872c','#a6a547'],['#273f26','#416131','#537930','#93a844'],['#4c4526','#776a2a','#998337','#d1bd63']])
    for (let i=0;i<18;i++) {
      const x=range(-7,7),y=range(-5,5)
      rosette(x,y,6,range(1.9,4.6),type[x+y>3?0:x+y>-4?1:2])
      if (x+y<1) dot(x-.8,y-2,range(.8,2.4),1,type[3])
    }
  },12)
  const pines = stamps(()=>{
    const pal=pick([
      ['#1c2d23','#243f29','#335738','#456c36','#769248','#a1ad57'],
      ['#212e26','#293d35','#345744','#457453','#63894c','#93a457'],
      ['#222e26','#334328','#3d592b','#5b783c','#7e963f','#b3b851']
    ])
    dot(1,0,10,6,'#141b177a')
    path([[-7,2],[5,-4],[24,15],[16,13],[17,17],[8,10],[8,12]],'#19201774')
    rect(-1.6,-11,3.2,14,'#453824')
    for (let layer=0; layer<5; layer++) {
      const y=-6-layer*4, r=13-layer*2
      for (let i=0;i<10;i++) {
        const a=tau*i/10+layer*1.73, dx=Math.cos(a), dy=Math.sin(a)
        const x=dx*r*range(.78,1.15), Y=y+r*(.59+dy*.57)
        const tint = dx+.5*dy
        const k = tint<-.3?2:tint>.42?0:1
        path([[0,y-6],[x*.50-dy*4,Y-3],[x,Y],[x*.50+dy*4,Y-3]],pal[k])
        path([[0,y-6],[x,Y-1],[x*.33-1,Y-5]],pal[k+1])
        if (tint<-.2) line(x*.72-.7,Y-2,x-.7,Y-1,1.05,pal[k+2])
      }
    }
    path([[-1,-28],[-5,-16],[0,-19],[5,-16]],pal[2])
    path([[-1,-28],[-4,-18],[0,-20]],pal[4])
    line(-1,-27,-2,-23,1,pal[5])
  },9)
  function stone(x,y,r,gold=false) {
    const col=gold?
      pick([['#663c1a','#995315','#dc8512','#ffbb20','#ffed67'],['#874211','#b05a0c','#ffae16','#ffce33','#fff495']]):
      pick([['#363629','#625844','#897a60','#a39777','#cbbe9b'],['#373528','#524f3f','#767059','#878571','#bab190']])
    const h=r*range(.65,1.15)
    const L=[x-r,y], A=[x-r*.67,y-h*.65], B=[x+r*.12,y-h], C=[x+r*.7,y-h*.69], D=[x+r,y+h*.04], E=[x+r*.56,y+h*.42], F=[x-r*.45,y+h*.36], J=[x+r*.33,y-h*.16], K=[x-r*.52,y-h*.11]
    dot(x+r*.17,y+h*.18,r*1.12,h*.61,'#1e231f69')
    path([L,A,B,C,D,E,F],col[0])
    path([L,A,K,F],col[2])
    path([F,K,J,E],col[1])
    path([J,C,D,E],col[0])
    path([A,B,C,J,K],col[3])
    path([K,A,B,[x,y-h*.6]],col[4])
    path([B,C,J],col[2])
    if (gold) {
      line(K[0],K[1],J[0],J[1],1,'#ffea64')
      line(A[0],A[1],B[0],B[1],1,'#ffffbb')
    }
  }
  const stones=stamps(()=>{
    stone(0,0,range(5,13))
    stone(-7,4,range(2,4))
    stone(4,6,range(2,5))
  },9)
  function clear(x,y) {
    if ((x-1000)**2 + (y-1000)**2<14400) return false
    if (bases.some(([X,Y])=>(X-x)**2+(Y-y)**2<230**2)) return false
    if (ores.some(p=>(p.x-x)**2+(p.y-y)**2<75**2)) return false
    for (let i=0;i<roads.length;i+=4) {
      if ((roads[i][0]-x)**2+(roads[i][1]-y)**2<44**2) return false
    }
    return true
  }
  const objects = []
  for (let i=0; i<345; i++) {
    const X=rand()*2000,Y=rand()*2000
    const edge = Math.min(X,Y,2000-X,2000-Y)<135
    const lush = field[(Y*n/2000|0)*n+(X*n/2000|0)]<-.14
    const kind=rand()<.27 ? stones : edge || (lush && rand()<.64) ? pines : bushes
    const count=kind===pines ? (edge?11:6) : 5
    for (let j=0; j<count; j++) {
      const x=X+range(-37,37), y=Y+range(-30,30)
      if (!clear(x,y)) continue
      const type = rand()<.29 ? bushes : kind
      const s=type===pines?range(.65,1.33):range(.38,1.23)
      if (type===pines) dot(x+3,y,17*s,12*s,'#2731163b')
      objects.push({x,y,type,s})
    }
  }
  objects.sort((a,b)=>a.y-b.y).forEach(({x,y,type,s})=>stamp(type,x,y,s))
  for (let i=0;i<530;i++) {
    const x=rand()*2000,y=rand()*2000
    if (clear(x,y)) stamp(stones,x,y,.36)
  }

  // Remnants of field infrastructure flanking the routes.
  function fence(x,y,a,count) {
    c.save()
    c.translate(x,y)
    c.rotate(a)
    for (let i=0;i<count;i++) {
      const X=17*i
      if (i!==count-1 && rand()<.82) {
        line(X+3,4,X+20,4,3,'#2825165e')
        line(X,0,X+17,0,3,'#4b3f2c')
        line(X,-.8,X+17,-.8,1.3,'#b39a6f')
        line(X,-4,X+17,-4,.9,'#4b3f2c')
      }
      rect(X-1.8,-6,3.6,9,'#4a3d28')
      rect(X-1.8,-7,3.6,3,'#b6a77a')
    }
    c.restore()
  }
  fence(535,350,.08,7)
  fence(950,303,-.4,8)
  fence(1275,697,-.9,6)
  fence(333,1267,-1.17,6)
  fence(1714,1013,1.3,8)
  fence(1157,1710,-.16,7)
  fence(555,1433,-.97,9)
  fence(1457,1590,.81,6)
  function barricade(x,y,a) {
    c.save()
    c.translate(x,y)
    c.rotate(a)
    rect(-12,-4,29,10,'#29281d73')
    rect(-14,-5,28,9,'#4f4c43')
    rect(-14,-6,28,6,'#afa993')
    rect(-13,-5,26,4,'#292c2a')
    for (let i=-12;i<11;i+=6) path([[i,-1],[i+3,-1],[i+5,-5],[i+2,-5]],'#eebc46')
    rect(-13,-6,26,1,'#e1d7b0')
    c.restore()
  }
  for (const [x,y,a] of [[923,977,1.57],[1076,1021,1.57],[1013,923,0],[983,1077,0],[482,398,.61],[505,416,.61],[1511,463,-.74],[506,1579,-.63],[1539,1490,.99]]) {
    barricade(x,y,a)
  }

  // Ore veins: dark spoil heaps, gold facets, bright star-like glints.
  for (const {x,y} of ores) {
    for (let i=0;i<6;i++) rosette(x,y,17,range(42,61),'#92532e3d')
    rosette(x,y,14,40,'#5b472f')
    for (let i=0;i<74;i++) {
      const a = i*2.4, radius=range(27,55)
      const X=x+Math.cos(a)*radius,Y=y+Math.sin(a)*radius*.84
      stone(X,Y,range(1.1,5.6),rand()<.38)
    }
    const lumps = []
    for (let i=0;i<26;i++) {
      const a=i*2.39996, rad=36*Math.sqrt((i+.5)/26)
      lumps.push([x+rad*Math.cos(a),y+rad*Math.sin(a)*.82,range(7,13),rand()<.87])
    }
    lumps.sort((a,b)=>a[1]-b[1]).forEach(([X,Y,R,gold])=>stone(X,Y,R,gold))
    for (const [X,Y,s] of [[x-19,y-15,6],[x+15,y-8,9],[x-5,y+14,5]]) {
      const glow=c.createRadialGradient(X,Y,0,X,Y,s*1.5)
      glow.addColorStop(0,'#fff8acc9')
      glow.addColorStop(1,'#ffcf0000')
      dot(X,Y,s*1.5,s*1.5,glow)
      path([[X,Y-s],[X+1,Y-1],[X+s*.84,Y],[X+1,Y+1],[X,Y+s],[X-1,Y+1],[X-s*.84,Y],[X-1,Y-1]],'#ffffd4')
    }
  }
  mapKey=key
  cachedMap=out
  return out
}
