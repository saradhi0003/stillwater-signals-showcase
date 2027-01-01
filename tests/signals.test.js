// Stillwater showcase tests. Run: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const I = require('../js/indicators.js');
const D = require('../data/sample-bars.js');
const S = require('../js/signals.js');

test('SMA and EMA match hand-computed values', () => {
  const v = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(I.sma(v, 3), [null, null, 2, 3, 4, 5]);
  const e = I.ema(v, 3);
  assert.equal(e[2], 2);
  assert.equal(+e[3].toFixed(4), 3);
});

test('RSI is 100 for a steadily rising series and bounded otherwise', () => {
  const up = Array.from({ length: 30 }, (_, i) => 10 + i);
  const r = I.rsi(up, 14);
  assert.equal(r[29], 100);
  const bars = D.all().DEMO;
  for (const x of I.rsi(bars.map((b) => b.close))) if (x != null) assert.ok(x >= 0 && x <= 100);
});

test('ATR is positive and Bollinger bands surround the middle', () => {
  const bars = D.all().SMPL;
  const a = I.atr(bars).filter((x) => x != null);
  assert.ok(a.length > 0 && a.every((x) => x > 0));
  for (const b of I.bollinger(bars.map((x) => x.close))) if (b) assert.ok(b.lower <= b.mid && b.mid <= b.upper);
});

test('sample bars are deterministic, valid OHLC, on business days', () => {
  const a = D.all(), b = D.all();
  assert.deepEqual(a, b);
  for (const sym of Object.keys(a)) {
    for (const bar of a[sym]) {
      assert.ok(bar.low <= Math.min(bar.open, bar.close) && bar.high >= Math.max(bar.open, bar.close));
      const wd = new Date(bar.date + 'T12:00:00Z').getUTCDay();
      assert.ok(wd !== 0 && wd !== 6);
    }
  }
  for (const s of D.symbols) assert.match(s.name, /Sample|Demo|Test|Mock/);
});

test('every symbol gets five explained checks', () => {
  for (const bars of Object.values(D.all())) {
    const ev = S.evaluate(bars);
    assert.equal(ev.checks.length, 5);
    for (const c of ev.checks) {
      assert.ok(['setup', 'watch', 'none'].includes(c.state));
      assert.ok(c.reason.length > 10);
    }
  }
});

test('paper replay only produces paper trades and reports drawdown', () => {
  const rp = S.paperReplay(D.all().MOCK);
  for (const t of rp.trades) assert.match(t.side, /\(paper\)$/);
  assert.ok(rp.maxDrawdownPct >= 0);
  assert.equal(typeof rp.returnPct, 'number');
});
