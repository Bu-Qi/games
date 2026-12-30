// Shared geometry for line of sight, camera collision, and infantry movement.
export class Terrain {
  constructor(blocks){
    this.blocks=blocks.map(b=>({...b,x0:b.x-b.w/2,x1:b.x+b.w/2,z0:b.z-b.d/2,z1:b.z+b.d/2}))
    this.grid=new Uint8Array(69*101)
    this.queue=new Int16Array(this.grid.length)
    this.parents=new Int16Array(this.grid.length)
    for(let i=0;i<this.grid.length;i++) this.grid[i]=this.open(i%69-34,(i/69|0)-62,.45)?1:0
    // Keep only the region reachable from the spawn, including when
    // the user places a rally point inside a building.
    this.bfs(34+92*69,-1)
    for(let i=0;i<this.grid.length;i++) if(!this.parents[i]) this.grid[i]=0
  }
  open(x,z,p=.36){
    if(x < -34 || x>34 || z < -62 || z>38) return false
    for(const b of this.blocks)
      if(x>b.x0-p && x<b.x1+p && z>b.z0-p && z<b.z1+p) return false
    return true
  }
  move(a,x,z){
    if(this.open(a.x+x,a.z,.31))a.x+=x
    if(this.open(a.x,a.z+z,.31))a.z+=z
  }
  // Nearest fraction along A to B, including intersection with the ground.
  trace(x,y,z,X,Y,Z,r=0){
    const ix=1/(X-x||1e-8),iz=1/(Z-z||1e-8),iy=1/(Y-y||1e-8)
    let end=Y<r&&y>=r&&Y<y?(r-y)*iy:1
    for(const b of this.blocks){
      if(y>b.h+r&&Y>b.h+r)continue
      const ax=((ix>0?b.x0-r:b.x1+r)-x)*ix,bx=((ix>0?b.x1+r:b.x0-r)-x)*ix
      if(ax>end||bx<0)continue
      const az=((iz>0?b.z0-r:b.z1+r)-z)*iz,bz=((iz>0?b.z1+r:b.z0-r)-z)*iz
      if(az>end||bz<0||az>bx||ax>bz)continue
      const start=Math.max(0,ax,az,iy<0?(b.h+r-y)*iy:0)
      if(start<=Math.min(bx,bz,end,iy>0?(b.h+r-y)*iy:1))end=start
    }
    return end
  }
  visible(a,b){return this.trace(a.x,1.47,a.z,b.x,1.29,b.z)>.999}
  nearest(x,z){
    let best=Infinity,n=0
    for(let i=0;i<this.grid.length;i++){
      if(!this.grid[i])continue
      const d=(i%69-34-x)**2+((i/69|0)-62-z)**2
      if(d<best){best=d;n=i;if(d<=.5)break}
    }
    return n
  }
  point(i){return {x:i%69-34,z:(i/69|0)-62}}
  safe(x,z){return this.point(this.nearest(x,z))}
  bfs(s,t){
    const {queue:q,parents:p,grid:g}=this
    p.fill(0);q[0]=s;p[s]=-1
    for(let i=0,k=1;i<k;i++){
      const c=q[i],col=c%69
      if(c===t)return true
      for(let j=0;j<4;j++){
        if((!col&&j===0)||(col===68&&j===1))continue
        const n=c+(j===0?-1:j===1?1:j===2?69:-69)
        if(g[n]&&!p[n]){p[n]=c+1;q[k++]=n}
      }
    }
    return false
  }
  waypoint(a,b){
    if(this.trace(a.x,.1,a.z,b.x,.1,b.z,.32)>=1)return b
    let i=this.nearest(a.x,a.z),j=this.nearest(b.x,b.z)
    if(!this.bfs(i,j))return a
    for(;j!==i;j=this.parents[j]-1){
      const t=this.point(j)
      if(this.trace(a.x,.1,a.z,t.x,.1,t.z,.305)>=1)return t
    }
    return this.point(i)
  }
}
