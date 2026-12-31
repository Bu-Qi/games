// Exercises the Worker handler through JSON Requests. No external service is used.
// Run from the project root with Node 22.13+ via node --test test/room.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { randomBytes } from 'node:crypto'
import { handle } from '../worker/rooms.mjs'

// The same migrations and conditional SQL updates used by the hosted D1 binding.
function localDB(t) {
  const sqlite = new DatabaseSync(':memory:')
  t.after(() => sqlite.close())
  const dir = new URL('../drizzle/', import.meta.url)
  for (const file of readdirSync(dir).filter(name => name.endsWith('.sql')).sort()) {
    sqlite.exec(readFileSync(new URL(file, dir), 'utf8'))
  }
  function prepare(sql, args = []) {
    const stmt = sqlite.prepare(sql)
    return {
      bind: (...values) => prepare(sql, values),
      async first(column) {
        const row = stmt.get(...args)
        return row && column ? row[column] : row ?? null
      },
      async run() {
        const { changes, lastInsertRowid } = stmt.run(...args)
        return { success: true, meta: { changes, last_row_id: lastInsertRowid } }
      },
      async all() {
        return { success: true, results: stmt.all(...args) }
      }
    }
  }
  return {
    prepare,
    async batch(stmts) {
      sqlite.exec('BEGIN')
      try {
        const results = []
        for (const stmt of stmts) results.push(await stmt.run())
        sqlite.exec('COMMIT')
        return results
      } catch (err) {
        sqlite.exec('ROLLBACK')
        throw err
      }
    }
  }
}

const seats = [0, 1, 2, 3]
async function table(t, mode, size = 4) {
  const db = localDB(t)
  const clients = Array.from({ length: 5 }, (_, i) => ({
    token: randomBytes(32).toString('hex'), name: '牌友' + (i + 1), avatar: i
  }))
  let code, now = Date.now()
  async function send(i, op, fields = {}) {
    const request = new Request('https://mahjong.test/api/room', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...clients[i], code, op, ...fields })
    })
    const response = await handle(request, db, now)
    const raw = await response.text()
    for (const client of clients) assert.equal(raw.includes(client.token), false, 'Leaked player token')
    const data = JSON.parse(raw)
    assert.ok(response.status < 500, op + ' returned a server error: ' + data.error)
    if (!response.ok) assert.ok(data.error && !data.room, 'Rejected request returned room data')
    return { ok: response.ok, data }
  }
  async function get(i, op = 'poll', fields) {
    const { ok, data } = await send(i, op, fields)
    assert.ok(ok, op + ' failed for ' + i + ': ' + data.error)
    const room = data.room
    assert.equal(room.seat, i)
    assert.equal(room.members.length, 4)
    if (code) assert.equal(room.code, code)
    const g = room.game
    if (g) {
      for (const key of ['wall', 'choices', 'claim']) assert.equal(key in g, false)
      const own = g.players[i]
      assert.equal(own.hand.length, own.count)
      if (g.phase !== 'end') for (const j of seats) {
        if (i === j) continue
        const p = g.players[j]
        assert.deepEqual(p.hand, [])
        assert.equal(p.drawn, null)
        for (const m of p.melds) {
          if (m.type === 'angang') assert.deepEqual(m.tiles, [-1, -1, -1, -1])
        }
      }
    }
    return room
  }
  const created = await get(0, 'create', { mode, options: {} })
  code = created.code
  assert.match(code, /^\d{6}$/)
  assert.equal(created.host, 0)
  for (let i = 1; i < size; i++) await get(i, 'join')
  return { get, send, advance: ms => { now += ms } }
}

test('Membership, host privileges, hidden hands, seat resumption and move validation', async t => {
  const { send, get } = await table(t, 'classic')
  assert.equal((await send(4, 'join')).ok, false)
  assert.equal((await send(1, 'start')).ok, false)
  const { game, seq } = await get(0, 'start')
  assert.equal(game.phase, 'turn')
  const i = game.turn, j = (i + 1) % 4
  const current = (await get(i)).game
  assert.equal(current.players[i].hand.length, 14)
  assert.equal((await get(j)).game.players[j].hand.length, 13)
  const action = current.actions.find(a => a.type === 'discard')
  assert.equal((await send(4, 'poll')).ok, false)
  assert.equal((await send(4, 'play', { seq, action })).ok, false)
  assert.equal((await send(j, 'play', { seq, action, seat: i })).ok, false)
  assert.equal((await send(i, 'play', { seq, action: { type: 'discard', tile: 100 } })).ok, false)
  const resumed = await get(i)
  assert.equal(resumed.seq, seq)
  assert.deepEqual(resumed.game.players[i].hand, current.players[i].hand)
  assert.deepEqual(resumed.game.actions, current.actions)
})

test('Two concurrent taps cannot duplicate a discard', async t => {
  const { get, send } = await table(t, 'classic')
  const { game } = await get(0, 'start')
  const owner = game.turn, r = await get(owner)
  const action = r.game.actions.find(a => a.type === 'discard')
  const results = await Promise.all([1, 2].map(() => send(owner, 'play', { action, seq: r.seq })))
  assert.ok(results.some(reply => reply.ok))
  const after = await get(owner)
  assert.deepEqual(after.game.players[owner].discards, [action.tile])
  assert.equal(after.game.players[owner].hand.length, 13)
  assert.equal(after.game.remaining, game.remaining - Number(after.game.phase === 'turn'))
})

for (const mode of ['sc', 'ne', 'classic']) {
  test('Four human clients complete a round and redeal: ' + mode, async t => {
    const { get, send, advance } = await table(t, mode)
    let r = await get(0, 'start')
    const round = r.round, seen = new Set()
    assert.equal(r.game.mode, mode)
    assert.ok(r.members.every(p => p && !p.bot))
    for (let n = 0; r.game.phase !== 'end'; n++) {
      assert.ok(n < 500, 'Round stalled in ' + r.game.phase)
      seen.add(r.game.phase)
      if (!r.game.actions.length) {
        for (const i of seats) {
          r = await get(i)
          if (r.game.actions.length) break
        }
      }
      assert.ok(r.game.actions.length, 'No client can act')
      const action = r.game.actions.find(a => a.type === 'hu') ?? r.game.actions[0]
      advance(450)
      r = await get(r.seat, 'play', { seq: r.seq, action })
    }
    assert.ok(seen.has('turn'))
    if (mode === 'sc') assert.ok(seen.has('exchange') && seen.has('lack'))
    const final = await Promise.all(seats.map(i => get(i)))
    for (const view of final) {
      assert.deepEqual(view.game.players, r.game.players)
      assert.deepEqual(view.game.wins, r.game.wins)
      assert.equal(view.game.players.reduce((sum, p) => sum + p.score, 0), 0)
    }
    assert.equal((await send(3, 'again')).ok, false)
    const next = await get(0, 'again')
    assert.equal(next.round, round + 1)
    assert.notEqual(next.game.phase, 'end')
    assert.deepEqual(next.game.wins, [])
    assert.ok(next.game.players.every(p => p.score === 0 && !p.discards.length))
  })
}

test('Bots fill vacant seats and the idle player cannot stall the round', async t => {
  const { get, advance } = await table(t, 'classic', 1)
  const { game, members } = await get(0, 'start')
  assert.equal(members.filter(m => m.bot).length, 3)
  advance(120_000)
  const now = (await get(0)).game
  assert.ok(now.phase === 'end' || now.remaining < game.remaining ||
    now.players.some(p => p.discards.length || p.melds.length))
})

test('An unused room expires after 24 hours', async t => {
  const { advance, send } = await table(t, 'sc', 1)
  advance(24 * 60 * 60 * 1000 + 1)
  assert.equal((await send(0, 'poll')).ok, false)
  assert.equal((await send(1, 'join')).ok, false)
})

test('Parallel exchanges, then parallel missing suits, share a decision number', async t => {
  const {get}=await table(t,'sc')
  await get(0,'start')
  for(const phase of ['exchange','lack']) {
    const all=await Promise.all(seats.map(i=>get(i)))
    assert.ok(all.every(r=>r.game.phase===phase && r.seq===all[0].seq))
    await Promise.all(all.map(r=>get(r.seat,'play',{action:r.game.actions[0],seq:r.seq})))
  }
  assert.equal((await get(0)).game.phase,'turn')
})

test('Joining via the same browser token returns the same seat, leaving hands off hosting', async t=>{
  const {send,get}=await table(t,'ne',2)
  const current=await get(1,'join')
  assert.equal(current.members.filter(Boolean).length,2)
  assert.equal((await send(0,'leave')).ok,true)
  const updated=await get(1)
  assert.equal(updated.host,1)
  const started=await get(1,'start')
  assert.ok(started.members[0].bot)
  assert.equal((await send(0,'join')).ok,false)
  assert.equal((await send(0,'poll')).ok,false)
})

test('Choice of rules, text-only CORS requests and quick chat are enforced',async t=>{
  const {send,get}=await table(t,'ne',2)
  const start=await get(0,'start')
  assert.equal(start.game.options.open,true)
  assert.equal(start.game.options.strict,true)
  assert.equal((await send(1,'say',{text:'<b>html</b>'})).ok,false)
  await get(1,'say',{text:'好牌！'})
  assert.equal((await get(0)).say.text,'好牌！')
  const response=await handle(new Request('https://mahjong.test/api/room',{method:'OPTIONS'}),null)
  assert.equal(response.headers.get('Access-Control-Allow-Origin'),'*')
})

