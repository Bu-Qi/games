// Bosses telegraph their next action. Calculations are deterministic even after a reload.
const plans=[
 [0,1,2,0,1],
 [2,0,1,1,0,2],
 [1,0,2,1,0,1],
 [0,1,2,1,0,2,1]
]
export const labels=['逐浪','照水','回灯','万剑归潮']
export function start(c){
 return {hp:100,max:[92,128,162,210][c],enemy:[92,128,162,210][c],energy:1,turn:0,cd:0}
}
export function tell(b,c){
 const id=plans[c][b.turn%plans[c].length]
 return {id,dmg:[15+c*2,34+c*4,0][id],name:[['浪涌','雷落','沉鳞'],['剑雨','断岳','凝霜'],['海啸','压城','吞流'],['焚天','蚀日','聚火']][c][id]}
}
export function step(b,c,id){
 if((id===2&&b.cd)||(id===3&&b.energy<3))return
 const t=tell(b,c),guard=id===1,parry=guard&&t.id===1
 let deal=[20,parry?28:6,8,58][id]+(t.id===2&&id!==1?9:0)
 let taken=guard?0:t.dmg
 let gain=id===2?Math.min(100-b.hp,35):0
 b.enemy=Math.max(0,b.enemy-deal)
 if(!b.enemy)taken=0
 b.hp=Math.max(0,b.hp+gain-taken)
 b.energy=Math.min(3,b.energy+[1,parry?2:0,1,-3][id])
 b.cd=id===2?3:Math.max(0,b.cd-1);b.turn++
 return {taken,gain,deal,guard,parry}
}
export function recommend(b,c){
 const t=tell(b,c)
 if(b.energy===3&&b.enemy<=58)return 3
 if(t.id===1)return 1
 if(b.hp<=40&&!b.cd)return 2
 if(b.energy===3)return 3
 return 0
}
