# Stillwater

Public-safe showcase of a stock study and trading-signal workbench: synthetic daily bars, explained signal checks, and paper-only replay, with no keys and no broker connection.

[![CI](https://github.com/saradhi0003/stillwater-signals-showcase/actions/workflows/ci.yml/badge.svg)](https://github.com/saradhi0003/stillwater-signals-showcase/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/demo-coming%20soon-lightgrey.svg)](#live-demo)

## Live demo

**Live demo:** coming soon

This repository is a **public-safe showcase**. Run it locally with the [Quickstart](#quickstart) below. GitHub Pages is not enabled.

## Walkthrough

[![Walkthrough poster](docs/demo/walkthrough-poster.png)](https://github.com/saradhi0003/stillwater-signals-showcase/blob/main/docs/demo/walkthrough.mp4)

Recorded from the public demo (synthetic data). It shows a stock study on synthetic price bars with candles, 20-day and 50-day averages and indicators, signal checks explained in plain words, and switching between sample tickers.

![Stillwater demo with synthetic bars](docs/screenshot.png)

## The idea / problem

Studying a stock usually means jumping between charts, indicator readouts, and a handwritten note about whether a setup is even worth considering. A signal that looks interesting on a chart still needs a risk check and a person to approve it before any order, including a paper order.

Stillwater is a stock study and trading-signal workbench. It computes technical indicators, checks a set of trading setups, adds research context, and sends every idea through a risk gate and **human approval** before a **paper** trade. It does not trade with real money.

This repository is a **public-safe showcase**: a static demo on synthetic daily bars for fictional tickers. It needs no keys, connects to no broker, and is **not investment advice**. The private strategy library, decision-pipeline prompts, and tuned thresholds are not in this repo.

## Architecture

The diagram below matches the code in this showcase. Bars are generated in the browser (or in Node for tests). There are no network calls.

```mermaid
flowchart LR
  data["Synthetic daily bars<br/>data/sample-bars.js"] --> ind["Indicators<br/>js/indicators.js"]
  ind --> sig["Signal checks and paper replay<br/>js/signals.js"]
  sig --> ui["Static UI<br/>index.html, js/app.js"]
```

High-level flow of the private app, as described in this showcase (implementation is not in this repo):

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

## Features

What this demo shows:

- Four fictional sample symbols (`SMPL`, `DEMO`, `TEST`, `MOCK`) with 260 synthetic daily bars each
- Candlestick chart of the last 120 sessions, with 20-day and 50-day moving averages and volume
- Indicator cards: close, SMA 20, SMA 50, RSI 14, MACD histogram, ATR 14, volatility
- Five simplified signal checks, each with a plain-language reason: trend following, pullback in an uptrend, breakout, range / mean reversion, momentum
- A decision-flow panel that describes the private app path from data to paper trade
- A paper replay of one simple rule, with return, max drawdown, and the trade list

| Included | Left out or replaced |
|---|---|
| Standard indicators: SMA, EMA, RSI, MACD, ATR, Bollinger bands | The private strategy library, decision-pipeline prompts and tuned thresholds |
| Simplified, illustrative signal checks | Broker connections, account details and credentials |
| Paper-only replay | Database schema, auth and approval internals |
| High-level architecture | Market-data API keys, local paths and personal details |

## Quickstart

No install and no keys. From the repository root:

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

The same server is also available as:

```bash
npm start
```

Tests (Node 18 or newer):

```bash
npm test
```

## Tech stack

**Private app (high level):** Next.js and TypeScript web app, a companion mobile app, market-data provider adapters, a background worker, a private database, and local or hosted language models for research notes.

**This demo:** plain HTML, CSS and JavaScript, synthetic bars, Node's built-in test runner. No network calls.

## Testing

`npm test` runs Node's built-in test runner (`node --test`) against `tests/signals.test.js`. The suite checks:

- SMA and EMA against hand-computed values
- RSI on a rising series and on sample bars
- ATR positivity and Bollinger band ordering
- Deterministic, valid OHLC sample bars on business days, with fictional symbol names
- Five explained checks for every sample symbol
- Paper replay trades labeled as paper, with a reported drawdown

There is no separate lint script in `package.json`. CI runs `npm test` on push and pull request.

## Security & privacy

This showcase uses **sample / synthetic data only**. Daily bars are generated from fixed seeds for fictional tickers. They are not market data.

- No API keys, broker credentials, or account details
- No network calls from the demo
- No personal data
- Paper trading only
- **Not investment advice**

Do not paste real account data, live quotes, or private strategy code into issues or pull requests.

## Roadmap

- Keep this public-safe showcase limited to synthetic bars and illustrative checks
- Hosted live demo: coming soon
- Walkthrough recording of the real app: pending
- Private-app work (strategy library, risk gate internals, broker connections) stays out of this repository

## One-pager

- Markdown: [docs/ONE-PAGER.md](docs/ONE-PAGER.md)
- Visual: [docs/one-pager.png](docs/one-pager.png) (source: [docs/one-pager.html](docs/one-pager.html))

![Stillwater one-page overview](docs/one-pager.png)

## License

MIT. See [LICENSE](LICENSE).
