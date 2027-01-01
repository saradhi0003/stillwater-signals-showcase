// Stillwater showcase: simplified, illustrative signal checks and a paper-only replay.
// The private app has its own strategy library and decision pipeline; this demo keeps
// the checks simple and explains each one in plain words. Not investment advice.
(function (root) {
  const I = root.SWIndicators || (typeof require !== 'undefined' ? require('./indicators.js') : null);

  function snapshot(bars) {
    const closes = bars.map((b) => b.close);
    const s20 = I.sma(closes, 20), s50 = I.sma(closes, 50), e9 = I.ema(closes, 9);
    const r = I.rsi(closes, 14), m = I.macd(closes), a = I.atr(bars, 14);
    const i = bars.length - 1;
    const priorHigh20 = Math.max(...bars.slice(i - 20, i).map((b) => b.high));
    const avgVol20 = bars.slice(i - 20, i).reduce((s, b) => s + b.volume, 0) / 20;
    return {
      date: bars[i].date, close: closes[i], sma20: s20[i], sma50: s50[i], ema9: e9[i],
      rsi14: r[i], macdHist: m.hist[i], atr14: a[i], priorHigh20,
      relVolume: bars[i].volume / avgVol20,
    };
  }

  // Each check returns: name, state ('setup' | 'watch' | 'none'), and a plain-language reason.
  function evaluate(bars) {
    const s = snapshot(bars);
    const pct = (x) => (x * 100).toFixed(1) + '%';
    const checks = [];

    const upTrend = s.sma20 > s.sma50 && s.close > s.sma50;
    checks.push({ name: 'Trend following', state: upTrend ? 'setup' : 'none',
      reason: upTrend ? 'The 20-day average is above the 50-day average and price is above both.' : 'No clear upward trend in the moving averages.' });

    const nearAvg = Math.abs(s.close - s.sma20) / s.sma20 < 0.015;
    checks.push({ name: 'Pullback in an uptrend', state: upTrend && nearAvg ? 'setup' : upTrend ? 'watch' : 'none',
      reason: upTrend && nearAvg ? 'Uptrend, and price has pulled back close to its 20-day average.' : upTrend ? 'Uptrend, but price is not near its 20-day average.' : 'Not in an uptrend.' });

    const broke = s.close > s.priorHigh20;
    checks.push({ name: 'Breakout', state: broke && s.relVolume > 1.2 ? 'setup' : broke ? 'watch' : 'none',
      reason: broke ? 'Close is above the prior 20-day high, with relative volume ' + s.relVolume.toFixed(2) + 'x.' : 'Price is inside its recent 20-day range.' });

    const oversold = s.rsi14 != null && s.rsi14 < 35;
    const overbought = s.rsi14 != null && s.rsi14 > 70;
    checks.push({ name: 'Range / mean reversion', state: !upTrend && oversold ? 'setup' : overbought ? 'watch' : 'none',
      reason: oversold ? 'RSI is low (' + s.rsi14.toFixed(0) + '), price is stretched below its recent average.' : overbought ? 'RSI is high (' + s.rsi14.toFixed(0) + ').' : 'RSI is in a middle range (' + (s.rsi14 == null ? 'n/a' : s.rsi14.toFixed(0)) + ').' });

    const momentum = s.macdHist != null && s.macdHist > 0 && s.close > s.ema9;
    checks.push({ name: 'Momentum', state: momentum ? 'setup' : 'none',
      reason: momentum ? 'MACD histogram is positive and price is above its 9-day average.' : 'Momentum is not confirmed by MACD and the short average.' });

    const atrPct = s.atr14 / s.close;
    const risk = atrPct > 0.03 ? 'Higher' : atrPct > 0.018 ? 'Moderate' : 'Lower';
    return { snapshot: s, checks, volatility: { atrPct: pct(atrPct), label: risk } };
  }

  // Paper-only replay of one simple rule: enter when close > SMA20 > SMA50, exit when close < SMA20.
  // Illustrative, ignores nothing material except that it is not real trading.
  function paperReplay(bars, startCash = 10000) {
    const closes = bars.map((b) => b.close);
    const s20 = I.sma(closes, 20), s50 = I.sma(closes, 50);
    let cash = startCash, shares = 0, entry = 0;
    const trades = [];
    const equity = [];
    for (let i = 50; i < bars.length; i++) {
      const c = closes[i];
      if (!shares && c > s20[i] && s20[i] > s50[i]) {
        shares = Math.floor(cash / c); cash -= shares * c; entry = c;
        trades.push({ date: bars[i].date, side: 'BUY (paper)', price: c, shares });
      } else if (shares && c < s20[i]) {
        cash += shares * c;
        trades.push({ date: bars[i].date, side: 'SELL (paper)', price: c, shares, pnl: +((c - entry) * shares).toFixed(2) });
        shares = 0;
      }
      equity.push({ date: bars[i].date, value: +(cash + shares * c).toFixed(2) });
    }
    const end = equity.length ? equity[equity.length - 1].value : startCash;
    let peak = startCash, maxDd = 0;
    for (const e of equity) { peak = Math.max(peak, e.value); maxDd = Math.max(maxDd, (peak - e.value) / peak); }
    return { trades, equity, startCash, endValue: end, returnPct: +(((end - startCash) / startCash) * 100).toFixed(2), maxDrawdownPct: +(maxDd * 100).toFixed(2), open: shares > 0 };
  }

  const api = { snapshot, evaluate, paperReplay };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SWSignals = api;
})(typeof window !== 'undefined' ? window : globalThis);
