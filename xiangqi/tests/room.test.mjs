import { test, before, after } from "node:test"
import assert from "node:assert/strict"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { randomUUID } from "node:crypto"
import { loadApi, buildClient } from "../local/build.mjs"

const dir = await mkdtemp(join(tmpdir(), "xiangqi-test-"))
let api
before(async () => { api = await loadApi(dir) })
after(async () => {
  api?.closeDatabase()
  await rm(dir, { recursive: true, force: true })
})

function players() {
  const red = randomUUID(), black = randomUUID(), visitor = randomUUID()
  let code, version
  async function call(token, action, extra = {}, status = 200) {
    const response = await api.POST(new Request("http://localhost/api/room", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, token, action, version, ...extra })
    }))
    const text = await response.text()
    assert.equal(response.status, status, action + " " + text)
    for (const secret of [red, black, visitor]) assert(!text.includes(secret))
    const data = JSON.parse(text)
    if (response.ok) {
      code = data.code
      version = data.version
    } else assert(data.error)
    return data
  }
  const move = (token, from, to, status) => call(token, "move", { from, to }, status)
  return { red, black, visitor, call, move }
}

test("浏览器端可以打包", async () => buildClient(dir))

test("创建、恢复和解散等待中的房间", async () => {
  const { red, black, call } = players()
  const first = await call(red, "create")
  assert.match(first.code, /^[0-9]{6}$/)
  assert.equal(first.side, "r")
  assert.equal(first.ready, false)
  assert.deepEqual(await call(red, "join"), first)
  await call(black, "sync", {}, 403)
  await call(red, "close")
  await call(red, "sync", {}, 404)
})

test("满员、错方、非法走法和过期版本均被拒绝", async () => {
  const { red, black, visitor, call, move } = players()
  const first = await call(red, "create")
  await move(red, 54, 45, 400)
  const second = await call(black, "join")
  assert.equal(second.ready, true)
  assert.equal(second.side, "b")
  await call(visitor, "join", {}, 403)
  await call(visitor, "sync", {}, 403)
  await move(visitor, 54, 45, 403)
  await call(red, "close", {}, 400)
  await move(black, 27, 36, 400)
  await move(red, 27, 36, 400)
  await move(red, 54, 43, 400)
  await call(red, "move", { from: 54, to: 45, version: first.version }, 409)
  const after = await move(red, 54, 45)
  assert.equal(after.match.history[0].name, "兵九进一")
  assert.equal(after.match.turn, "b")
  assert.deepEqual((await call(black, "sync")).match, after.match)
})

test("吃子后悔棋、议和、换边和认输", async () => {
  const { red, black, call, move } = players()
  const first = await call(red, "create")
  await call(black, "join")
  const capture = await move(red, 64, 1)
  assert.equal(capture.match.history[0].captured, "bH")
  await call(black, "undo", {}, 400)
  await call(red, "undo")
  await call(red, "accept", {}, 400)
  assert.deepEqual((await call(black, "accept")).match, first.match)
  await move(red, 54, 45)
  await call(red, "undo")
  assert.equal((await move(black, 27, 36)).offer, null)
  await call(red, "draw")
  await call(black, "decline")
  await call(black, "draw")
  assert.equal((await call(red, "accept")).match.result.winner, "draw")
  await move(red, 45, 36, 400)
  await call(red, "rematch")
  const next = await call(black, "accept")
  assert.equal(next.side, "r")
  assert.equal(next.round, 2)
  assert.deepEqual(next.match, first.match)
  assert.equal((await call(red, "sync")).side, "b")
  assert.equal((await call(black, "resign")).match.result.winner, "b")
})

test("重复初始局面三次判和", async () => {
  const { red, black, call, move } = players()
  await call(red, "create")
  await call(black, "join")
  for (let n = 0; n < 2; n++) {
    await move(red, 82, 63)
    await move(black, 1, 18)
    await move(red, 63, 82)
    const back = await move(black, 18, 1)
    if (n === 0) assert.equal(back.match.result, null)
    else assert.equal(back.match.result.winner, "draw")
  }
})
