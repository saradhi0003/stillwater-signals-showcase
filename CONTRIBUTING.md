# Contributing

Thanks for looking at Stillwater. This repository is a **public-safe showcase** of a private stock study and trading-signal workbench. Contributions should keep it that way.

## Ground rules

- Use synthetic or clearly fictional sample data only
- Do not add API keys, broker credentials, account details, or personal data
- Do not copy private application code, strategy libraries, prompts, or tuned thresholds into this repo
- Keep the demo paper-only and include the existing investment-advice disclaimer
- Do not enable GitHub Pages or add a live demo URL unless the maintainer asks for it

## Local setup

No install and no keys. From the repository root:

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## Tests

Node 18 or newer:

```bash
npm test
```

Please run the tests before opening a pull request. CI runs the same command.

## Pull requests

1. Fork the repository and create a branch from `main`
2. Keep the change focused
3. Update docs if behavior, commands, or disclaimers change
4. Open a pull request against `main` and fill in the pull request template

## Issues

Use the bug report or feature request templates. Do not paste secrets, real tickers' live quotes, or private source code.
