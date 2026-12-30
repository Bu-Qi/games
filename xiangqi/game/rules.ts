// Intersections are numbered left to right as seen by Red. Row 0 is Black's back rank.
export type Board = string[]
export type Side = "r" | "b"

export const other = (side: Side): Side => side === "r" ? "b" : "r"

const names: Record<string, string> = {
  rK: "帅", rA: "仕", rE: "相", rH: "马", rR: "车", rC: "炮", rP: "兵",
  bK: "将", bA: "士", bE: "象", bH: "马", bR: "车", bC: "炮", bP: "卒",
}
export const pieceName = (code: string) => names[code] ?? ""

export function initial(): Board {
  const board: Board = Array(90).fill("")
  for (const side of ["r","b"] as const) {
    const place = (i: number, kind: string) => {
      board[side === "r" ? 89 - i : i] = side + kind
    }
    ;[..."RHEAKAEHR"].forEach((piece,i) => place(i,piece))
    for (const i of [19,25]) place(i,"C")
    for (let i=27; i<=35; i+=2) place(i,"P")
  }
  return board
}

export function moved(board: Board, from: number, to: number): Board {
  const next = board.slice()
  next[to] = next[from]
  next[from] = ""
  return next
}

const row = (i: number) => Math.floor(i/9)
const col = (i: number) => i%9
const inside = (x: number,y: number) => x>=0 && x<9 && y>=0 && y<10
const steps = [[0,-1],[0,1],[-1,0],[1,0]]
const diagonals = [[1,1],[1,-1],[-1,1],[-1,-1]]
const rays = Array.from({length:90}, (_, from) => steps.map(([dx,dy]) => {
  const path: number[] = []
  for (let x=col(from)+dx, y=row(from)+dy; inside(x,y); x+=dx, y+=dy) path.push(y*9+x)
  return path
}))

// Record both a piece's destinations and the attackers of each square.
// 'block' is a horse leg or an elephant eye. Other moves have no intervening point.
type Step = { square: number, block: number, piece: string }
const table = () => Array.from({length:90}, (): Step[] => [])
const attacks = {r: table(), b: table()}
const targets: Record<string, Step[][]> = {}
for (const side of ["r","b"] as const) {
  const ownBank = (y: number) => side === "r" ? y>=5 : y<=4
  const palace = (x: number,y: number) => x>=3 && x<=5 && (side==="r" ? y>=7 : y<=2)
  for (let from=0; from<90; from++) {
    const x=col(from), y=row(from)
    const add = (kind: string, dx: number, dy: number, block=-1) => {
      if (!inside(x+dx,y+dy)) return
      const piece=side+kind, to=from+dx+9*dy
      ;(targets[piece] ??= table())[from].push({square:to,block,piece})
      attacks[side][to].push({square:from,block,piece})
    }
    add("P",0,side==="r" ? -1 : 1)
    if (!ownBank(y)) {
      add("P",1,0)
      add("P",-1,0)
    }
    for (const [dx,dy] of steps) {
      if (palace(x+dx,y+dy)) add("K",dx,dy)
    }
    for (const [dx,dy] of diagonals) {
      if (palace(x+dx,y+dy)) add("A",dx,dy)
      if (ownBank(y+2*dy)) add("E",2*dx,2*dy,from+dx+dy*9)
      add("H",2*dx,dy,from+dx)
      add("H",dx,2*dy,from+dy*9)
    }
  }
}

function threatened(board: Board, king: number, enemy: Side) {
  for (const a of attacks[enemy][king]) {
    if (board[a.square]===a.piece && (a.block<0 || !board[a.block])) return true
  }
  for (let d=0; d<4; d++) {
    let screen=false
    for (const i of rays[king][d]) {
      const p=board[i]
      if (!p) continue
      if (screen) {
        if (p[0]===enemy && p[1]==="C") return true
        break
      }
      if (p[0]===enemy && (p[1]==="R" || (d<2 && p[1]==="K"))) return true
      screen=true
    }
  }
  return false
}

export function inCheck(board: Board, side: Side): boolean {
  const king = board.indexOf(side+"K")
  return king<0 || threatened(board,king,other(side))
}

export function legal(board: Board, from: number, capturesOnly=false): number[] {
  const p = board[from]
  if (!Number.isInteger(from) || from<0 || from>=90 || !p) return []
  const side=p[0] as Side, enemy=other(side), kind=p[1]
  const king=kind==="K" ? from : board.indexOf(side+"K")
  if (king<0) return []
  const options: number[]=[]
  // Test all moves against a scratch board, never mutating the caller's position.
  let test: Board | undefined
  const consider = (to: number) => {
    const taken=board[to]
    if (taken[0]===side || taken[1]==="K" || (capturesOnly && !taken)) return
    if (!test) {
      test=board.slice()
      test[from]=""
    }
    test[to]=p
    if (!threatened(test,kind==="K" ? to : king,enemy)) options.push(to)
    test[to]=taken
  }
  if (kind==="R" || kind==="C") {
    for (const ray of rays[from]) {
      let screen=false
      for (const to of ray) {
        if (!board[to]) {
          if (!screen && !capturesOnly) consider(to)
        } else if (kind==="C" && !screen) {
          screen=true
        } else {
          consider(to)
          break
        }
      }
    }
  } else {
    for (const move of targets[p][from]) {
      if (move.block<0 || !board[move.block]) consider(move.square)
    }
  }
  return options
}

export function hasMove(board: Board, side: Side): boolean {
  for (let from=0; from<90; from++) {
    if (board[from][0]===side && legal(board,from).length) return true
  }
  return false
}

export function notation(board: Board, from: number, to: number): string {
  const p=board[from]
  if (!p) return ""
  const red=p[0]==="r", forward=red ? -1 : 1
  const numeral=(n: number) => red ? "零一二三四五六七八九"[n] : String(n)
  const file=(i: number) => numeral(red ? 9-col(i) : col(i)+1)
  const dy=(row(to)-row(from))*forward
  const verb=dy===0 ? "平" : dy>0 ? "进" : "退"
  const dest=(!dy || "HAE".includes(p[1])) ? file(to) : numeral(Math.abs(dy))
  let name=pieceName(p)+file(from)
  if ("RHCP".includes(p[1])) {
    const files=Array.from({length:9}, (): number[] => [])
    for (let i=0; i<90; i++) {
      const at=red ? i : 89-i
      if (board[at]===p) files[col(at)].push(at)
    }
    const stack=files[col(from)]
    if (stack.length>1) {
      const ordinal=["","","前后","前中后","前二三后","前二三四后"][stack.length][stack.indexOf(from)]
      name=ordinal+(files.filter(f=>f.length>1).length>1 ? file(from) : pieceName(p))
    }
  }
  return name+verb+dest
}
