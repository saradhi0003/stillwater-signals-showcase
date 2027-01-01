# Stillwater · public showcase

![Stillwater one-page overview](docs/one-pager.png)

Stillwater is a stock study and trading-signal workbench. It computes technical indicators and chart patterns, checks a set of trading setups, adds research context, and sends every idea through a risk gate and **human approval** before a **paper** trade. It does not trade with real money.

This repository is a **public-safe showcase**: a static demo on synthetic daily bars for fictional tickers. It needs no keys, connects to no broker, and is **not investment advice**.

## How it works

High-level only.

```mermaid
flowchart LR
  md["Market data providers, sample data as fallback"] --> ind["Indicators and patterns"]
  ind --> sig["Strategy checks"]
  res["Research notes"] --> dec["Decision draft"]
  sig --> dec
  dec --> risk["Risk gate"]
  risk --> appr["Human approval"]
  appr --> paper["Paper broker and journal"]
```

## What the demo shows

- Four fictional sample symbols with 260 synthetic daily bars each
- Candlestick chart with 20-day and 50-day moving averages and volume
- Indicator cards: close, SMA 20, SMA 50, RSI 14, MACD histogram, ATR 14, volatility
- Five simplified signal checks, each with a plain-language reason: trend following, pullback in an uptrend, breakout, range / mean reversion, momentum
- The decision flow from data to paper trade
- A paper replay of one simple rule, with return, max drawdown and the trade list

## Quick start

No install and no keys.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

Tests (Node 18 or newer):

```bash
npm test
```

## Screenshot

![Stillwater demo with synthetic bars](docs/screenshot.png)

## What's in this showcase

| Included | Left out or replaced |
|---|---|
| Standard indicators: SMA, EMA, RSI, MACD, ATR, Bollinger bands | The private strategy library, decision-pipeline prompts and tuned thresholds |
| Simplified, illustrative signal checks | Broker connections, account details and credentials |
| Paper-only replay | Database schema, auth and approval internals |
| High-level architecture | Market-data API keys, local paths and personal details |

## Tech stack

**Private app (high level):** Next.js and TypeScript web app, a companion mobile app, market-data provider adapters, a background worker, a private database, and local or hosted language models for research notes.

**This demo:** plain HTML, CSS and JavaScript, synthetic bars, Node's built-in test runner. No network calls.

## License

MIT. See [LICENSE](LICENSE).
