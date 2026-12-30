// Run with Node 24: node --test tests/rooms.mjs
// All clients call the real room handler with a simulated clock. Each test
// applies the shipped migrations to its own database and uses no live service.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readdirSync, readFileSync } from 'node:fs';
import { play } from '../lib/room.js';
import { spec } from '../lib/sim.js';

function setup(t) {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  const dir = new URL('../drizzle/', import.meta.url);
  const files = readdirSync(dir).filter(name => name.endsWith('.sql')).sort();
  assert.ok(files.length > 0, 'Expected SQL migrations');
  for (const file of files) sql.exec(readFileSync(new URL(file, dir), 'utf8'));

  // Async calls also allow overlapping requests to read the same revision
  // before competing writes. The SQLite engine checks each conditional update.
  const db = {
    prepare(query) {
      const stmt = sql.prepare(query);
      return {
        bind(...args) {
          return {
            async first() { return stmt.get(...args) ?? null; },
            async run() { return { meta: { changes: stmt.run(...args).changes } }; },
          };
        },
      };
    },
  };
  let now = 1_800_000_000_000;
  const advance = ms => { now += ms; };
  async function request(input, expected = 200) {
    const { status, body } = await play(db, input, now);
    assert.equal(status, expected, input.op + ': ' + (body.error || 'unexpected response'));
    if (status !== 200) assert.ok(body.error);
    const wire = JSON.stringify(body);
    assert.ok(!wire.includes('"token"'), 'No session tokens on the wire');
    return JSON.parse(wire);
  }
  function client(id) {
    const token = id.toString(16).padStart(32, '0');
    const name = '指挥官' + id;
    return (op, code, cmds, status) => request({ name, op, code, token, cmds }, status);
  }
  const a = client(1), b = client(2);
  async function duel() {
    const { code } = await a('create');
    assert.match(code, /^[A-HJ-NP-Z2-9]{6}$/);
    const guest = await b('join', code.toLowerCase());
    assert.equal(guest.me, 1);
    assert.equal(guest.state, null);
    const opening = await a('start', code);
    assert.equal(opening.me, 0);
    assert.equal(opening.state.players.length, 2);
    assert.equal(opening.state.ai, '');
    assert.deepEqual((await b('sync', code)).state, opening.state);
    return opening;
  }
  return { client, advance, request, a, b, duel };
}

const entity = (s, team, type) => s.entities.find(e => e.team === team && e.type === type);
function issued(seq, ...orders) {
  return orders.map(order => ({ ...order, seq: seq++ }));
}
const train = type => ({ op: 'train', type });

test('two human clients mine, build, train, fight, destroy HQ and see the same final state', async t => {
  const { a, b, duel, advance } = setup(t);
  const { code, state } = await duel();
  const enemyHQ = entity(state, 1, 'hq');
  const blue = await a('sync', code, issued(1,
    { op: 'build', type: 'power', x: 235, y: 1710 },
    { op: 'build', type: 'factory', x: 350, y: 1799 },
    ...Array(4).fill(train('rocket')),
  ));
  assert.equal(blue.notice, '');
  const scout = entity(state, 1, 'jeep');
  const red = await b('sync', code, issued(1,
    train('rifle'), train('rifle'),
    { op: 'march', ids: [scout.id], x: 1000, y: 1000 },
  ));
  assert.equal(red.notice, '');
  assert.equal(entity(red.state, 0, 'factory').progress, 0);
  assert.equal(entity(red.state, 0, 'barracks').q.length, 4);

  // Both clients stay online at one-second intervals, shorter than the
  // simulation's catch-up ceiling, including during each exchange of fire.
  let s = red.state;
  const poll = async () => {
    advance(1000);
    const first = await a('sync', code);
    const second = await b('sync', code);
    assert.equal(first.me, 0);
    assert.equal(second.me, 1);
    assert.deepEqual(first.state, second.state);
    s = second.state;
    for (const fx of s.effects) {
      if (fx.k === 'shot') fired.add(fx.team);
      if (fx.k === 'income') mined.add(fx.team);
      if (fx.k === 'boom' && fx.type === 'hq' && fx.team === 1) destroyed = true;
    }
  };
  const mined = new Set(), fired = new Set();
  let destroyed = false;
  for (let i = 0; i < 26; i++) await poll();
  assert.deepEqual(mined, new Set([0, 1]));
  assert.equal(entity(s, 0, 'factory').progress, 1);
  assert.equal(entity(s, 0, 'barracks').q.length, 0);
  assert.equal(entity(s, 1, 'jeep').x < scout.x, true);
  const order = await a('sync', code, issued(7, train('arty')));
  assert.equal(order.notice, '');
  for (let i = 0; i < 10; i++) await poll();
  assert.ok(entity(s, 0, 'arty'));
  const army = s.entities.filter(e => e.team === 0 && !spec[e.type].building && e.type !== 'miner');
  const march = await a('sync', code, issued(8, {
    op: 'march', ids: army.map(e => e.id), x: enemyHQ.x, y: enemyHQ.y,
  }));
  assert.equal(march.notice, '');
  for (let i = 0; i < 150 && s.winner === -1; i++) await poll();
  assert.deepEqual(fired, new Set([0, 1]));
  assert.ok(destroyed, 'Victory must come from HQ destruction, not a timeout');
  assert.equal(s.winner, 0);
  assert.equal(s.players[1].out, true);
  assert.ok(!entity(s, 1, 'hq'));
  assert.ok(s.players[0].kills > 0);
  advance(5000);
  assert.deepEqual((await b('join', code)).state, s);
  assert.deepEqual((await a('sync', code)).state, s);
  t.diagnostic('Both clients confirmed victory at tick ' + s.tick);
});

test('orders are consecutive, atomic on sequence gaps, and applied once across retries', async t => {
  const { a, b, duel } = setup(t);
  const { code, state } = await duel();
  const rifle = issued(1, train('rifle'));
  await a('sync', code, [...rifle, ...issued(3, train('rocket'))], 409);
  const unchanged = await a('sync', code);
  assert.equal(unchanged.ack, 0);
  assert.deepEqual(unchanged.state, state);
  const responses = await Promise.all([
    a('sync', code, rifle), a('sync', code, rifle), b('sync', code, rifle),
  ]);
  for (const r of responses) assert.equal(r.ack, 1);
  const res = await a('sync', code, [...rifle, ...issued(2, train('rocket'))]);
  assert.equal(res.ack, 2);
  assert.deepEqual(entity(res.state, 0, 'barracks').q.map(j => j.type), ['rifle', 'rocket']);
  assert.equal(res.state.players[0].cash, state.players[0].cash - spec.rifle.cost - spec.rocket.cost);
  assert.equal(res.state.players[1].cash, state.players[1].cash - spec.rifle.cost);
  const again = await b('sync', code);
  assert.equal(again.ack, 1);
  assert.deepEqual(again.state, res.state);
});

test('room capacity survives concurrent joins and only the host can start', async t => {
  const { a, b, client } = setup(t);
  const { code } = await a('create');
  await a('start', code, undefined, 409);
  const guests = [b, client(3), client(4)];
  const joined = await Promise.all(guests.map(player => player('join', code)));
  assert.deepEqual(joined.map(r => r.me).sort(), [1, 2, 3]);
  await client(5)('join', code, undefined, 409);
  await b('start', code, undefined, 403);
  const { state } = await a('start', code);
  assert.equal(state.players.length, 4);
  assert.equal(state.entities.filter(e => e.type === 'hq').length, 4);
  await client(5)('join', code, undefined, 409);
  for (const guest of guests) assert.deepEqual((await guest('sync', code)).state, state);
});

test('unauthorized callers, malformed requests, and cross-room or cross-team orders are rejected', async t => {
  const { request, client, a, b, duel } = setup(t);
  const { code, state } = await duel();
  const outsider = client(3);
  const other = await outsider('create');
  assert.notEqual(other.code, code);
  await request({ op: 'sync', code }, 400);
  await request({ op: 'create', token: 'xyz' }, 400);
  await outsider('sync', code, undefined, 403);
  await outsider('leave', code, undefined, 403);
  await outsider('join', code, undefined, 409);
  await b('start', other.code, undefined, 403);
  await a('sync', other.code, undefined, 403);
  const denied = await a('sync', code, issued(1,
    { op: 'sell', id: entity(state, 1, 'refinery').id },
    { op: 'move', ids: [entity(state, 1, 'tank').id], x: 0, y: 0 },
  ));
  assert.ok(denied.notice);
  assert.equal(denied.ack, 2);
  assert.deepEqual((await b('sync', code)).state, state);
  assert.deepEqual(await outsider('sync', other.code), other);
});

test('reconnecting with the same session restores side, order sequence, and state', async t => {
  const { a, b, client, duel, advance } = setup(t);
  const { code } = await duel();
  const first = issued(1, train('rifle'));
  await b('sync', code, first);
  for (let i = 0; i < 6; i++) { advance(2500); await a('sync', code); }
  const waiting = await a('sync', code);
  assert.equal(waiting.players[1].away, true);
  const reconnected = client(2);
  const back = await reconnected('join', code);
  assert.equal(back.me, 1);
  assert.equal(back.ack, 1);
  assert.deepEqual(back.state, waiting.state);
  assert.equal((await a('sync', code)).players[1].away, false);
  const retried = await reconnected('sync', code, first);
  assert.deepEqual(retried.state, back.state);
  const next = await reconnected('sync', code, issued(2, train('rocket')));
  assert.equal(next.ack, 2);
  assert.equal(next.notice, '');
});

test('lobby leave transfers host, closes empty rooms, and blocks absent players at start', async t => {
  const { a, b, advance } = setup(t);
  const { code } = await a('create');
  await b('join', code);
  advance(13000);
  await a('start', code, undefined, 409);
  await b('join', code);
  assert.deepEqual(await a('leave', code), { left: true });
  await a('sync', code, undefined, 403);
  const host = await b('sync', code);
  assert.equal(host.me, 0);
  assert.equal(host.players.length, 1);
  assert.deepEqual(await b('leave', code), { left: true });
  await a('join', code, undefined, 404);
});

test('leaving a running match surrenders only that side, and a timed-out opponent is eliminated', async t => {
  const { a, b, client, advance } = setup(t);
  const c = client(3);
  const { code } = await a('create');
  await b('join', code);
  await c('join', code);
  await a('start', code);
  assert.deepEqual(await b('leave', code), { left: true });
  const after = await c('sync', code);
  assert.equal(after.me, 2);
  assert.equal(after.state.winner, -1);
  assert.deepEqual(after.state.players.map(p => p.out), [false, true, false]);
  assert.ok(!after.state.entities.some(e => e.team === 1));
  for (let i = 0; i < 34; i++) { advance(3000); await c('sync', code); }
  const ending = await a('sync', code);
  assert.equal(ending.state.winner, 2);
  assert.deepEqual(ending.state.players.map(p => p.out), [true, true, false]);
  assert.deepEqual(ending.state, (await c('sync', code)).state);
});
