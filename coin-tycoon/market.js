// Hourly, fictional market for a single-player game. All mutable state lives in m.
(() => {
  'use strict';
  const symbols = Object.freeze(['BTC', 'ETH', 'SOL', 'DOGE', 'XRP', 'BNB', 'QKI', 'PEPE']);
  // Reference price, relative volatility, correlation with broad market, hourly turnover in millions.
  const config = {
    BTC:  [67483.28, 1.00, 1.00, 276],
    ETH:  [3521.74,  1.22, 0.94, 142],
    SOL:  [158.63,   1.74, 0.83,  61],
    DOGE: [0.14628,  2.20, 0.64,  32],
    XRP:  [0.5384,   1.61, 0.71,  41],
    BNB:  [594.62,   1.24, 0.76,  34],
    QKI:  [0.02846,  2.72, 0.41,  1.2],
    PEPE: [0.00001248,3.34,0.54,  23]
  };
  const macro = [
    [ // negative
      '星港基金推迟新一轮募资，买盘暂时退潮',
      '大型做市商缩减库存，多币种卖单堆积',
      '深夜杠杆多单集中平仓，市场波动加剧',
      '星港信贷成本上升，短线资金流出市场',
      '多家量化基金同步减仓，主流币普遍承压',
      '外海清算系统短暂停摆，场内资金趋紧',
      '星港指数调仓临近，大户提前锁定利润',
      '避险情绪升温，多家机构提高现金占比',
      '新一轮代币解锁临近，场内抛压有所上升',
      '跨链桥延长维护时间，流动性短时下降'
    ],
    [ // neutral
      '星港交易大会开幕，交易员等待新消息',
      '多空持仓接近平衡，市场方向仍不明朗',
      '期权即将集中到期，短时波动或将加大',
      '链上转账量创本周新高，资金流向分化',
      '星港新指数将上线，多家基金准备调仓'
    ],
    [ // positive
      '星港基金公布增持计划，主流币买盘升温',
      '大额资金陆续入场，多个交易对买单增加',
      '星港支付网络扩容完成，链上活跃度攀升',
      '空头连续回补，多币种出现集中买单',
      '场外资金回流星港，低位承接力度增强',
      '多家基金提高数字资产配置，买盘走强',
      '头部做市商重返市场，订单深度逐步恢复',
      '星港创新基金获新注资，风险偏好回升',
      '新一批托管账户开放，机构买单持续增加',
      '星港结算升级完成，跨市场资金回流'
    ]
  ];
  const local = [
    ['早期持有者转入大额筹码，卖压增加', '大户分批减仓，短线买单快速消耗',
     '链上活跃账户减少，市场情绪降温', '突破未果，短线持有者集中止盈',
     '流动性池资金流出，盘口支撑减弱', '做市商撤下部分买单，波动风险上升',
     '多头集中平仓，卖单挤压支撑位', '大额卖单现身，场内资金转向观望'],
    ['大额筹码转移，交易员紧盯后续动向', '成交额明显放大，多空分歧加剧',
     '多空双方反复试探，挂单密度上升', '链上出现大笔转账，去向尚不明朗'],
    ['大户连续加仓，场内流通筹码减少', '活跃地址增长，新买盘陆续入场',
     '大额买单反复出现，短线需求升温', '星港托管账户增持，流通供应趋紧',
     '生态基金追加投入，市场信心回升', '连续出现大额提币，场内卖单减少',
     '空头集中回补，短线买盘突然放大', '进入星港精选指数，被动资金流入']
  ];
  const stories = {
    BTC: ['矿池集中转出区块奖励，卖单逐步增加','矿池留存更多区块奖励，流通供应收紧'],
    ETH: ['质押退出量上升，新增筹码流入市场','质押需求明显增加，链上锁仓量攀升'],
    SOL: ['热门应用发生拥堵，短线资金撤出','链游联赛开启，新注册钱包明显增加'],
    DOGE: ['社区热度回落，大额持有者开始减仓','社区打赏节开幕，小额支付量攀升'],
    XRP: ['星港汇款通道延期，相关交易量回落','星港结算试点扩围，跨境需求升温'],
    BNB: ['新项目认购推迟，部分锁定资金撤离','新项目认购升温，锁定筹码持续增加'],
    QKI: ['星港矿工集中兑现奖励，场内卖盘增加','星港矿池提高锁仓量，短线供应趋紧'],
    PEPE: ['社区话题热度回落，短线资金获利离场','像素创作大赛走红，社区买盘活跃']
  };

  // Seeded generator, including its cursor in the save so resuming never changes the tape.
  function rand(m) {
    let n = m.rng = (m.rng + 0x6D2B79F5) >>> 0;
    n = Math.imul(n ^ (n >>> 15), n | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  }
  const roll = (m, n) => Math.floor(rand(m) * n);
  const pick = (m, a) => a[roll(m, a.length)];
  const normal = m => Math.sqrt(-2 * Math.log(1 - rand(m))) * Math.cos(2 * Math.PI * rand(m));
  const clip = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const chooseFresh = (m, titles) => {
    const remaining = titles.filter(t => !m.news.some(e => e.title === t));
    return pick(m, remaining.length ? remaining : titles.slice().sort((a, b) =>
      m.news.findIndex(e => e.title === b) - m.news.findIndex(e => e.title === a)).slice(0, 2));
  };

  function news(m, intro) {
    const used = m.news.slice(0, 3).map(e => e.sym);
    const sym = intro || (used[0] !== 'ALL' && rand(m) < 0.44)
      ? 'ALL' : pick(m, symbols.filter(s => !used.includes(s)));
    const impact = intro ? 1 : pick(m, [-1,-1,-1,-1,0,1,1,1,1]);
    let title;
    if (intro) title = macro[2][0];
    else if (sym === 'ALL') title = chooseFresh(m, macro[impact + 1].filter(t => t !== macro[2][0] || m.t >= 0));
    else {
      const phrase = impact && stories[sym][impact > 0 ? 1 : 0];
      const topic = phrase && sym + ' ' + phrase;
      const variants = local[impact + 1].map(t => sym + ' ' + t);
      title = topic && !m.news.some(e => e.title === topic) && rand(m) < 0.55
        ? topic : chooseFresh(m, variants);
    }
    const event = {t:m.t, sym, title, impact};
    m.news.unshift(event);
    if (m.news.length > 50) m.news.pop();
    m.pulse = {sym, impact, duration: 4 + roll(m, 5), strength: 0.8 + 0.5 * rand(m)};
    return event;
  }

  // Each new headline becomes visible before its pressure affects the next few bars.
  function step(m) {
    m.t++;
    if (m.t >= m.switchAt) {
      m.switchAt = m.t + 14 + roll(m, 31);
      m.bias = pick(m, [-1, -0.75, -0.25, 0, 0.25, 0.75, 1]);
      m.vol = pick(m, [0.63, 0.82, 0.95, 1.08, 1.24, 1.56]);
    }
    const p = m.pulse;
    const age = p ? m.t - m.news[0].t : Infinity;
    const strength = p && age <= p.duration ? p.strength * (1.25 - 0.62 * age / p.duration) : 0;
    const all = strength && p.sym === 'ALL' ? strength : 0;
    const market = m.vol * (0.00395 * normal(m) + 0.00104 * m.bias) + (all ? 0.00235 * p.impact * all : 0);
    for (const sym of symbols) {
      const [anchor, scale, beta, turnover] = config[sym];
      const a = m.asset[sym], bars = m.bars[sym];
      const o = bars.length ? bars[bars.length - 1].c : anchor;
      if (m.t >= a.switchAt) {
        a.switchAt = m.t + 8 + roll(m, 19);
        a.bias = clip(normal(m), -1.8, 1.8);
      }
      const single = strength && p.sym === sym ? strength : 0;
      const activity = m.vol * (1 + 0.18 * all + 0.33 * single);
      const specific = activity * (0.0035 + 0.0025 * (1 - beta)) * normal(m)
        + 0.00064 * a.bias + (single ? single * 0.00365 * p.impact : 0);
      // A mild restoring force, much stronger near the outer edge of the price range.
      const distance = Math.log(o / anchor);
      const pull = 0.00078 * distance + 0.018 * (distance - clip(distance, -0.52, 0.52));
      const move = clip(scale * (market * beta + specific) + 0.13 * a.last - pull, -0.14, 0.14);
      const c = clip(o * Math.exp(move), anchor * 0.2, anchor * 4.5);
      a.last = Math.log(c / o);
      const span = 0.0027 * scale * activity + 0.13 * Math.abs(move);
      const wick = () => span * (0.08 + 0.85 * Math.abs(normal(m)));
      const h = Math.max(o, c) * Math.exp(wick());
      const l = Math.min(o, c) * Math.exp(-wick());
      const v = Math.round(turnover * 1e6 * (0.35 + 0.8 * rand(m))
        * (0.4 + activity * 0.43 + Math.abs(move) * 86 / scale) * (1 + single + all * 0.46));
      bars.push({t:m.t, o, h, l, c, v});
      if (bars.length > 400) bars.shift();
    }
    if (m.t === m.next) {
      const flash = news(m, m.t === 0 && m.seed === 2388);
      m.next = m.schedule && m.schedule.length ? m.schedule.pop() : m.t + 8 + roll(m, 9);
      return flash;
    }
    return null;
  }

  // The first session opens on a curated chart. Only the historical tape is shaped.
  function opening(m) {
    const btc = [
      62043,62396,62261,62512,62867,62419,62528,61964,61835,61471,
      61738,61644,62152,62272,62944,63258,62960,63476,64053,64248,
      64119,64395,63816,63583,63817,63595,64130,64822,64958,65172,
      64896,64539,64854,64206,63880,64285,64153,64584,64288,64436,
      64928.62,65532,65866,65654,66150,66548,66180,66496,66929,66845,
      66280,65943,65809,66269,66154,66484,67427,67295,67962,68143,
      67858,67342,67170,67248,67483.28
    ];
    const pct = {ETH:-1.76,SOL:6.84,DOGE:4.28,XRP:-2.31,BNB:1.37,QKI:9.52,PEPE:-5.46};
    for (const sym of symbols) {
      const bars = m.bars[sym], first = bars.length - (sym === 'BTC' ? btc.length : 25);
      const anchor = config[sym][0];
      const from = (sym === 'BTC' ? btc[0] : anchor / (1 + pct[sym] / 100)) / bars[first].c;
      const to = anchor / bars[bars.length - 1].c;
      let previous = bars[0].o * from;
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i], j = i - first;
        const c = j < 0 ? b.c * from : sym === 'BTC' ? btc[j]
          : j === 24 ? anchor : b.c * from * Math.pow(to / from, j / 24);
        const upper = b.h / Math.max(b.o,b.c) - 1, lower = 1 - b.l / Math.min(b.o,b.c);
        const cap = sym === 'BTC' && j >= 0 ? 0.0066 : 1;
        b.o = previous;
        b.c = c;
        b.h = Math.max(previous,c) * (1 + Math.min(upper,cap));
        b.l = Math.min(previous,c) * (1 - Math.min(lower,cap));
        previous = c;
      }
      m.asset[sym].last = Math.log(anchor / bars[bars.length - 1].o);
    }
  }

  function create(seed = 2388) {
    const m = {seed:seed >>> 0, rng:seed >>> 0, t:-360, bars:{}, news:[], asset:{},
      switchAt:-360, pulse:null, schedule:[0]};
    for (const sym of symbols) {
      m.bars[sym] = [];
      m.asset[sym] = {switchAt:-360, last:0};
    }
    // Generate the pre-game schedule backwards so the opening hour has a fresh headline.
    let prior = 0;
    while ((prior -= 8 + roll(m, 9)) > -360) m.schedule.push(prior);
    m.next = m.schedule.pop();
    while (m.t < 0) step(m);
    delete m.schedule;
    if (m.seed === 2388) opening(m);
    return m;
  }
  globalThis.Market = Object.freeze({symbols, create, step});
})();
