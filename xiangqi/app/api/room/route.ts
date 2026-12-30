import { env } from "cloudflare:workers"
import { fresh, play, undo, type Room } from "../../../game/match"
import { other, type Side } from "../../../game/rules"

export const dynamic = "force-dynamic"

const TTL = 24 * 3600 * 1000
type State = Pick<Room, "match" | "offer" | "round"> & { r: string; b: string }
type Row = { payload: string; version: number; updated: number }
type Command = { action: string; token: string; code: string; version: number; from: number; to: number }

function json(body: Room | { error: string }, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } })
}

const fail = (error: string, status = 400) => json({ error }, status)
const stale = () => fail("棋局已更新，请同步后再试", 409)

// Only these fields reach the browser. A participant's role always comes from
// their secret, independent of any side, board, or move history in the request.
function view(code: string, version: number, state: State, key: string) {
  const { match, offer, round } = state
  return json({ code, version, side: state.r === key ? "r" : "b", ready: !!state.b, match, offer, round })
}

async function create(db: D1Database, key: string, now: number) {
  // Prune a bounded number per creation; every other request checks TTL too.
  await db.prepare("DELETE FROM rooms WHERE code IN (SELECT code FROM rooms WHERE updated <= ? LIMIT 64)")
    .bind(now - TTL).run()
  const data: State = { r: key, b: "", round: 1, offer: null, match: fresh() }
  for (let i = 0; i < 8; i++) {
    const code = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000)
    const result = await db.prepare(
      "INSERT OR IGNORE INTO rooms (code,version,updated,payload) VALUES (?,1,?,?)"
    ).bind(code, now, JSON.stringify(data)).run()
    if (result.meta.changes) return view(code, 1, data, key)
  }
  return fail("暂时无法创建房间，请稍后再试", 503)
}

function accept(state: State) {
  switch (state.offer?.type) {
    case "rematch":
      [state.r, state.b] = [state.b, state.r]
      state.round++
      state.match = fresh()
      break
    case "undo":
      state.match = undo(state.match)
      break
    case "draw":
      state.match.result = { winner: "draw", reason: "双方议和" }
  }
  state.offer = null
}

function apply(state: State, side: Side, cmd: Command): Response | undefined {
  const { match, offer } = state
  const { action } = cmd
  if (action === "accept" || action === "decline") {
    if (!offer) return fail("当前没有待处理的请求")
    if (action === "decline") state.offer = null
    else if (offer.side === side) return fail("请等待对方回应")
    else accept(state)
    return
  }
  if (action === "rematch") {
    if (!match.result) return fail("本局还未结束")
    if (offer && offer.side !== side) accept(state)
    else state.offer = { type: "rematch", side }
    return
  }
  if (match.result) return fail("棋局已结束")
  switch (action) {
    case "move":
      if (match.turn !== side) return fail("请等待对方走棋")
      try {
        state.match = play(match, cmd.from, cmd.to)
      } catch {
        return fail("这步棋不符合规则")
      }
      state.offer = null
      return
    case "resign":
      match.result = { winner: other(side), reason: side === "r" ? "红方认输" : "黑方认输" }
      state.offer = null
      return
    case "draw":
    case "undo":
      if (offer) return fail("请先处理当前请求")
      if (action === "undo" && (!match.history.length || match.turn === side)) {
        return fail("只能在对方回应上一步棋之前申请悔棋")
      }
      state.offer = { type: action, side }
      return
    default:
      return fail("未知操作")
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json") ||
      Number(request.headers.get("content-length")) > 2048) return fail("请求格式不正确")
  let cmd: Command
  try {
    const text = await request.text()
    if (text.length > 2048) return fail("请求过长")
    cmd = JSON.parse(text)
  } catch {
    return fail("请求格式不正确")
  }
  if (!cmd || typeof cmd.token !== "string" || !/^[A-Za-z0-9_-]{32,96}$/.test(cmd.token)) {
    return fail("玩家凭证无效，请重新进入房间", 401)
  }
  const { code, action } = cmd
  if (action !== "create" && (typeof code !== "string" || !/^[0-9]{6}$/.test(code))) {
    return fail("请输入 6 位房间号")
  }
  try {
    const db = env.DB!
    const now = Date.now()
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(cmd.token))
    const key = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("")
    if (action === "create") return await create(db, key, now)
    const row = await db.prepare("SELECT payload,version,updated FROM rooms WHERE code = ?")
      .bind(code).first<Row>()
    if (!row || row.updated <= now - TTL) return fail("房间不存在或已过期", 404)
    const state: State = JSON.parse(row.payload)
    const side = state.r === key ? "r" : state.b === key ? "b" : null
    if (action === "join") {
      if (side) return view(code, row.version, state, key)
      if (state.b) return fail("房间已满", 403)
      state.b = key
    } else {
      if (!side) return fail("你尚未加入该房间", 403)
      if (action === "sync") return view(code, row.version, state, key)
      if (cmd.version !== row.version) return stale()
      if (action === "close") {
        if (state.b) return fail("对手已加入，无法解散房间")
        const deleted = await db.prepare("DELETE FROM rooms WHERE code=? AND version=? AND updated=?")
          .bind(code, row.version, row.updated).run()
        return deleted.meta.changes ? view(code, row.version, state, key) : stale()
      }
      if (!state.b) return fail("请等待好友加入")
      const error = apply(state, side, cmd)
      if (error) return error
    }
    // A simultaneous join, offer, or move can only win once for this version.
    const saved = await db.prepare(
      "UPDATE rooms SET payload=?, version=version+1, updated=? WHERE code=? AND version=? AND updated=?"
    ).bind(JSON.stringify(state), now, code, row.version, row.updated).run()
    return saved.meta.changes ? view(code, row.version + 1, state, key) : stale()
  } catch (error) {
    console.error("Room operation failed", error instanceof Error ? error.message : "Unknown error")
    return fail("房间服务暂时不可用，请稍后重试", 503)
  }
}
