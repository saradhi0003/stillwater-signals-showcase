// Synthetic daily price bars for fictional tickers. Generated deterministically.
// Not market data. For demonstration only; not investment advice.
(function (root) {
  function rng(seed) {
    let a = seed;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const symbols = [
    { symbol: 'SMPL', name: 'Sample Industries', seed: 11, start: 80, drift: 0.0012, vol: 0.014, shape: 'trend' },
    { symbol: 'DEMO', name: 'Demo Devices', seed: 23, start: 45, drift: 0.0, vol: 0.018, shape: 'range' },
    { symbol: 'TEST', name: 'Test Materials', seed: 37, start: 120, drift: -0.0006, vol: 0.016, shape: 'pullback' },
    { symbol: 'MOCK', name: 'Mock Energy', seed: 41, start: 30, drift: 0.0004, vol: 0.02, shape: 'breakout' },
  ];

  function businessDays(n, endIso) {
    const out = [];
    const d = new Date(endIso + 'T12:00:00Z');
    while (out.length < n) {
      const wd = d.getUTCDay();
      if (wd !== 0 && wd !== 6) out.push(d.toISOString().slice(0, 10));
      d.setUTCDate(d.getUTCDate() - 1);
    }
    return out.reverse();
  }

  function barsFor(s, n = 260) {
    const rand = rng(s.seed);
    const dates = businessDays(n, '2026-12-31');
    const bars = [];
    let close = s.start;
    for (let i = 0; i < n; i++) {
      const noise = (rand() - 0.5) * 2 * s.vol;
      let drift = s.drift;
      if (s.shape === 'range') drift = Math.sin(i / 9) * 0.004;
      if (s.shape === 'pullback') drift = i < n - 40 ? 0.0015 : i < n - 12 ? -0.004 : 0.003;
      if (s.shape === 'breakout') drift = i < n - 15 ? Math.sin(i / 11) * 0.002 : 0.009;
      const open = close * (1 + (rand() - 0.5) * s.vol * 0.6);
      close = Math.max(1, close * (1 + drift + noise));
      const high = Math.max(open, close) * (1 + rand() * s.vol * 0.7);
      const low = Math.min(open, close) * (1 - rand() * s.vol * 0.7);
      const volume = Math.round(800000 + rand() * 600000 + (s.shape === 'breakout' && i >= n - 15 ? 700000 : 0));
      bars.push({ date: dates[i], open: +open.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2), volume });
    }
    return bars;
  }

  function all() {
    const out = {};
    for (const s of symbols) out[s.symbol] = barsFor(s);
    return out;
  }

  const api = { symbols, barsFor, all };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SWData = api;
})(typeof window !== 'undefined' ? window : globalThis);
