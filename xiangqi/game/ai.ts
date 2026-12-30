import { type Board, type Side, legal, hasMove, inCheck, other } from "./rules"

type Move = [number, number]
type Candidate = { move: Move, gain: number, order: number }
const mate = 1e6
const worth: Record<string, number> = {
  R: 920, H: 421, C: 449, A: 202, E: 205, P: 96, K: 15000,
}

// Material and positional value, measured from each piece's own back rank.
function positional(kind: string, file: number, rank: number) {
  const center = 4 - Math.abs(file-4)
  switch (kind) {
    case "P": return [0,0,0,0,15,75,82,95,89,39][rank] + center*(rank>=5 ? 11 : 3)
    case "H": return center*8 + [0,6,21,25,34,39,46,35,12,-5][rank] - (center===0 ? 18 : 0)
    case "R": return center*3 + [0,14,15,15,18,20,21,26,20,12][rank]
    case "C": return center*4 + (center===4 ? 13 : 0) + [0,4,8,5,3,2,3,1,4,3][rank]
    case "E": return center===4 ? 12 : 0
    case "A": return center===4 ? 8 : 0
    default: return (center===4 ? 8 : -5) - 11*rank
  }
}
const values: Record<string, number[]> = {"": Array(90).fill(0)}
for (const side of ["r","b"]) {
  for (const kind of Object.keys(worth)) {
    values[side+kind] = Array.from({length:90},(_,i)=>{
      const y=Math.floor(i/9)
      return worth[kind]+positional(kind,i%9,side==="r" ? 9-y : y)
    })
  }
}

function candidates(b: Board, side: Side, onlyCaptures: boolean, best?: Move) {
  const options: Candidate[]=[]
  for (let from=0; from<90; from++) {
    const p=b[from]
    if (p[0]!==side) continue
    for (const to of legal(b,from,onlyCaptures)) {
      const taken=values[b[to]][to]
      const gain=taken+values[p][to]-values[p][from]
      const order=best && best[0]===from && best[1]===to ? mate
        : taken ? 3000+taken*10-worth[p[1]]/10 : gain
      options.push({move:[from,to],gain,order})
    }
  }
  return options.sort((a,b)=>b.order-a.order)
}

// Iterative deepening always leaves a completed answer if a phone runs out of time.
// Captures and forced replies extend the search past the ordinary horizon.
export function chooseMove(board: Board, side: Side, level: number): Move|null {
  const easy=level<=1
  const depthLimit=easy ? 2 : level===2 ? 4 : 6
  const extra=easy ? 1 : level===2 ? 4 : 6
  const end=performance.now()+(easy ? 65 : level===2 ? 210 : 590)
  const b=board.slice()
  const choices=candidates(b,side,false)
  if (choices.length<2) return choices[0]?.move ?? null
  let best=choices[0].move
  let nodes=0
  const timeout = Symbol()
  const killers: Move[]=[]
  const start=b.reduce((total,p,i)=>total+(p[0]===side ? 1 : -1)*values[p][i],0)

  function search(turn: Side, depth: number, ply: number, score: number, alpha: number, beta: number): number {
    if ((++nodes & 31)===0 && performance.now()>=end) throw timeout
    const quietSearch=depth<=0 && !inCheck(b,turn)
    if (depth<=-extra) return hasMove(b,turn) ? score : -mate+ply
    if (quietSearch) {
      if (score>=beta) return hasMove(b,turn) ? score : -mate+ply
      alpha=Math.max(alpha,score)
    }
    const moves=candidates(b,turn,quietSearch,killers[ply])
    if (!moves.length) return quietSearch && hasMove(b,turn) ? score : -mate+ply
    let value=quietSearch ? score : -mate
    for (const {move,gain} of moves) {
      const [from,to]=move, captured=b[to]
      b[to]=b[from]
      b[from]=""
      const result = -search(other(turn),depth-1,ply+1,-score-gain,-beta,-alpha)
      b[from]=b[to]
      b[to]=captured
      value=Math.max(value,result)
      if (value>=beta) {
        if (!captured) killers[ply]=move
        break
      }
      alpha=Math.max(alpha,value)
    }
    return value
  }

  try {
    for (let depth=1; depth<=depthLimit; depth++) {
      let top=-mate
      let nextBest=best
      for (const c of choices) {
        const [from,to]=c.move, captured=b[to]
        b[to]=b[from]
        b[from]=""
        const score = -search(other(side),depth-1,1,-start-c.gain,-mate,easy ? mate : -top)
        b[from]=b[to]
        b[to]=captured
        const adjusted=score + (easy && Math.abs(score)<mate/2 ? Math.random()*115 : 0)
        c.order=adjusted
        if (adjusted>top) {
          top=adjusted
          nextBest=c.move
        }
        if (top>=mate-1) return nextBest
      }
      best=nextBest
      if (top>mate/2 || performance.now()>=end) break
      choices.sort((a,b)=>b.order-a.order)
    }
  } catch (e) {
    if (e!==timeout) throw e
  }
  return best
}
