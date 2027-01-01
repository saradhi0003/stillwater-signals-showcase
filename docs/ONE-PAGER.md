# Stillwater · one-page overview

A stock study and trading-signal workbench · public showcase · paper trading only

Visual one-pager: [one-pager.png](one-pager.png) · source: [one-pager.html](one-pager.html)

## What it is

Stillwater studies stocks with technical indicators and chart patterns, checks trading setups, adds research context, and requires a risk check and human approval before any paper trade.

This repository is a **public-safe showcase** on synthetic daily bars for fictional tickers. Paper trading only. **Not investment advice.**

## The idea

A chart setup is not a trade. Stillwater keeps study, signal checks, research context, a risk gate, and **human approval** in one path, and it does not trade with real money. The public demo lets anyone inspect that idea on synthetic bars, with no keys and no broker connection.

## How it works in 4 steps

1. **Market data** — Provider data, with sample data when keys are missing.
2. **Analyze** — Indicators, patterns and strategy checks.
3. **Risk gate** — Each idea is checked against risk limits.
4. **Approve** — A person approves before a paper order.

In this showcase, step 1 is synthetic bars generated in the page. The risk gate and approval step are described in the UI; the private app's implementation is not in this repo.

## Key features

- Candlestick charts with moving averages
- Standard indicators: RSI, MACD, ATR and more
- Explained signal checks
- Paper trading, approvals and a trade journal

This demo also shows four fictional symbols, a paper replay of one simple rule, and a decision-flow panel. Checks in the demo are simplified and illustrative.

## Tech stack

- Next.js and TypeScript web app, plus a mobile companion
- Market-data provider adapters
- Background worker and private database
- This repo: a browser demo on synthetic bars (plain HTML, CSS and JavaScript)

## Demo link

**Live demo:** coming soon

Run the showcase locally from the repository root:

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## What's live vs next

**LIVE:** Stock studies, strategy checks, risk gate, approval queue and paper broker.

**NEXT:** A public demo on synthetic bars that anyone can explore without keys.

This repository is the public-safe local showcase. A hosted live demo is coming soon.
