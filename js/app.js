/* Stillwater showcase UI. Synthetic bars only. Paper trading only. */
(function () {
  const D = window.SWData;
  const I = window.SWIndicators;
  const S = window.SWSignals;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f2 = (n) => (n == null ? '–' : n.toFixed(2));
  const all = D.all();
  let current = D.symbols[0].symbol;

  $('#symbols').innerHTML = D.symbols.map((s) => '<button data-sym="' + s.symbol + '">' + s.symbol + '</button>').join('');
  $('#symbols').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-sym]');
    if (b) { current = b.dataset.sym; render(); }
  });

  function chart(bars) {
    const n = 120;
    const view = bars.slice(-n);
    const closes = bars.map((b) => b.close);
    const s20 = I.sma(closes, 20).slice(-n);
    const s50 = I.sma(closes, 50).slice(-n);
    const W = 1000, H = 360, padL = 50, padR = 10, padT = 10, padB = 50, volH = 50;
    const hi = Math.max(...view.map((b) => b.high)), lo = Math.min(...view.map((b) => b.low));
    const y = (v) => padT + (hi - v) / (hi - lo) * (H - padT - padB - volH);
    const cw = (W - padL - padR) / n;
    const x = (i) => padL + i * cw + cw / 2;
    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Candlestick chart of synthetic daily bars">';
    for (let g = 0; g <= 4; g++) {
      const v = lo + (hi - lo) * g / 4, yy = y(v);
      svg += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy + '" y2="' + yy + '" stroke="#e6ecee"/>';
      svg += '<text x="' + (padL - 6) + '" y="' + (yy + 4) + '" font-size="11" text-anchor="end" fill="#5b7079">' + v.toFixed(1) + '</text>';
    }
    const vmax = Math.max(...view.map((b) => b.volume));
    view.forEach((b, i) => {
      const up = b.close >= b.open;
      const col = up ? '#1f9d55' : '#c2410c';
      svg += '<line x1="' + x(i) + '" x2="' + x(i) + '" y1="' + y(b.high) + '" y2="' + y(b.low) + '" stroke="' + col + '"/>';
      const top = y(Math.max(b.open, b.close)), bot = y(Math.min(b.open, b.close));
      svg += '<rect x="' + (x(i) - cw * 0.32) + '" y="' + top + '" width="' + (cw * 0.64) + '" height="' + Math.max(1, bot - top) + '" fill="' + col + '"/>';
      const vh = b.volume / vmax * volH;
      const volBase = H - 26;
      svg += '<rect x="' + (x(i) - cw * 0.32) + '" y="' + (volBase - vh) + '" width="' + (cw * 0.64) + '" height="' + vh + '" fill="' + col + '" opacity="0.35"/>';
      if (i % 20 === 0) svg += '<text x="' + x(i) + '" y="' + (H - 8) + '" font-size="11" text-anchor="middle" fill="#5b7079">' + b.date.slice(5) + '</text>';
    });
    const line = (arr, col) => {
      const pts = arr.map((v, i) => (v == null ? null : x(i) + ',' + y(v))).filter(Boolean).join(' ');
      return '<polyline points="' + pts + '" fill="none" stroke="' + col + '" stroke-width="2"/>';
    };
    svg += line(s20, '#0f766e') + line(s50, '#7c3aed');
    svg += '<text x="' + (W - 200) + '" y="22" font-size="12" fill="#0f766e">— SMA 20</text><text x="' + (W - 120) + '" y="22" font-size="12" fill="#7c3aed">— SMA 50</text>';
    svg += '</svg>';
    return svg;
  }

  function render() {
    document.querySelectorAll('#symbols button').forEach((b) => b.classList.toggle('active', b.dataset.sym === current));
    const meta = D.symbols.find((s) => s.symbol === current);
    const bars = all[current];
    const ev = S.evaluate(bars);
    const s = ev.snapshot;
    $('#chart-title').textContent = meta.symbol + ' · ' + meta.name;
    $('#stats').innerHTML = [
      ['Close', f2(s.close)], ['SMA 20', f2(s.sma20)], ['SMA 50', f2(s.sma50)],
      ['RSI 14', s.rsi14 == null ? '–' : s.rsi14.toFixed(0)], ['MACD hist', s.macdHist == null ? '–' : s.macdHist.toFixed(2)],
      ['ATR 14', f2(s.atr14)], ['Volatility', ev.volatility.label + ' (' + ev.volatility.atrPct + ')'],
    ].map(([l, v]) => '<div class="card"><div class="label">' + l + '</div><div class="value">' + v + '</div></div>').join('');
    $('#chart').innerHTML = chart(bars);
    $('#checks').innerHTML = '<tr><th>Check</th><th>State</th><th>Why</th></tr>' +
      ev.checks.map((c) => '<tr><td>' + esc(c.name) + '</td><td><span class="tag ' + c.state + '">' + (c.state === 'setup' ? 'Setup' : c.state === 'watch' ? 'Watch' : 'No signal') + '</span></td><td>' + esc(c.reason) + '</td></tr>').join('');
    const setups = ev.checks.filter((c) => c.state === 'setup').length;
    $('#gate').innerHTML = '<b>Demo outcome:</b> ' + (setups ? setups + ' setup' + (setups > 1 ? 's' : '') + ' found. ' : 'No setups today. ') +
      'Volatility is ' + ev.volatility.label.toLowerCase() + '. In the private app, any idea still passes a risk gate and waits for human approval before a paper order.';

    const rp = S.paperReplay(bars);
    $('#replay-stats').innerHTML = [
      ['Start (paper)', '$' + rp.startCash.toLocaleString()], ['End (paper)', '$' + rp.endValue.toLocaleString()],
      ['Return', rp.returnPct + '%'], ['Max drawdown', rp.maxDrawdownPct + '%'], ['Trades', rp.trades.length],
    ].map(([l, v]) => '<div class="card"><div class="label">' + l + '</div><div class="value">' + v + '</div></div>').join('');
    $('#trades').innerHTML = '<tr><th>Date</th><th>Side</th><th class="num">Price</th><th class="num">Shares</th><th class="num">P&L</th></tr>' +
      (rp.trades.map((t) => '<tr><td>' + t.date + '</td><td>' + t.side + '</td><td class="num">' + f2(t.price) + '</td><td class="num">' + t.shares + '</td><td class="num">' + (t.pnl == null ? '' : f2(t.pnl)) + '</td></tr>').join('') || '<tr><td colspan="5">No paper trades for this symbol.</td></tr>');
  }
  render();
})();
