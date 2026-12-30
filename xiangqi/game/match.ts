import { hasMove, inCheck, initial, legal, moved, notation, other, type Board, type Side } from "./rules"

type Ply = { from: number; to: number; name: string; captured: string }
export type Match = {
  board: Board
  turn: Side
  history: Ply[]
  result: null | { winner: Side | "draw"; reason: string }
}

export type Room = {
  code: string
  version: number
  side: Side
  ready: boolean
  match: Match
  offer: null | { type: "draw" | "undo" | "rematch"; side: Side }
  round: number
}

export function fresh(): Match {
  return { board: initial(), turn: "r", history: [], result: null }
}

function unmake(board: Board, ply: Ply) {
  board[ply.from] = board[ply.to]
  board[ply.to] = ply.captured
}

export function undo(match: Match): Match {
  if (!match.history.length) return match
  const board = match.board.slice()
  unmake(board, match.history[match.history.length - 1])
  return { board, turn: other(match.turn), history: match.history.slice(0, -1), result: null }
}

function outcome(board: Board, turn: Side, history: Ply[]): Match["result"] {
  if (!hasMove(board, turn)) {
    return { winner: other(turn), reason: inCheck(board, turn) ? "将死" : "困毙" }
  }
  // Casual draw rules. A capture permanently changes the material, so earlier
  // positions cannot match. Only even distances have the same side to move.
  const prior = board.slice()
  let occurrences = 1
  for (let n = 1; n <= history.length; n++) {
    const ply = history[history.length - n]
    if (ply.captured) break
    unmake(prior, ply)
    if (n % 2 === 0 && prior.every((p, i) => p === board[i]) && ++occurrences === 3) {
      return { winner: "draw", reason: "三次重复局面" }
    }
    if (n === 120) return { winner: "draw", reason: "连续 60 回合未吃子" }
  }
  return null
}

export function play(match: Match, from: number, to: number): Match {
  if (match.result) throw new Error("棋局已结束")
  if (!Number.isInteger(from) || !Number.isInteger(to) || match.board[from]?.[0] !== match.turn ||
      !legal(match.board, from).includes(to)) throw new Error("这步棋不符合规则")
  const ply = { from, to, name: notation(match.board, from, to), captured: match.board[to] }
  const board = moved(match.board, from, to)
  const turn = other(match.turn)
  const history = [...match.history, ply]
  return { board, turn, history, result: outcome(board, turn, history) }
}
