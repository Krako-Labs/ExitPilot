# ExitPilot

**Check liquidity and quote quality before proposing a sale.**

A fixed stop can suggest selling after a price drop even when a quote is stale or liquidity is too thin. ExitPilot checks the inputs and returns a sell proposal within policy limits or **HOLD**, with a reason.

**[Watch the app demo (1:48)](https://youtu.be/C8mOe5U2yQw)** · **[DoraHacks Build](https://dorahacks.io/build/53038)** · **[Run the demo](#run-the-demo)**

HSK Chain Horizon Hackathon Seoul 2026 · AI Agent Trading · Team Krako

<br />

## Find what you need

- [See the decision change](#see-the-decision-change) — the same price drop, with different execution conditions.
- [Run the demo](#run-the-demo) — try the local app without a wallet or model setup.
- [Understand the prototype](#understand-the-prototype) — what is implemented and where it stops.
- [Inspect the evidence](#inspect-the-evidence) — source, recorded checks and development history.

<br />

## See the decision change

The app runs real decision code against **controlled test inputs**. In the main comparison, the price falls from 100 to 80 in both scenarios. Liquidity changes from 1,000 to 1, below the policy minimum of 500.

| Scenario | Fixed-stop baseline | ExitPilot |
| --- | --- | --- |
| Healthy exit | `SELL_PROPOSAL` | `SELL_PROPOSAL`, capped at 4 units |
| Low liquidity | `SELL_PROPOSAL` | `HOLD` — `execution-risk` |
| Stale reference | `SELL_PROPOSAL` | `HOLD` — `stale` |

The eight-scenario menu also covers price disagreement, a normal price and three block/snapshot checks. A proposal is a decision result; it does not sell a position.

The video combines these controlled app scenarios with a separate read-only HashKey Testnet quote request. The testnet clip is labeled NOT_EXECUTED; it does not invoke AI, connect a wallet or submit a swap.

<br />

## Run the demo

You need Git and **Node.js 26**. The preview uses Node's built-in modules, so no package installation is required.

```bash
git clone https://github.com/Krako-Labs/ExitPilot.git
cd ExitPilot
node --version
node preview.mjs
```

1. Open the exact `http://127.0.0.1:<port>` URL printed in the terminal.
2. Choose **Healthy exit**, then click **Run scenario**. Both decisions show `SELL_PROPOSAL`.
3. Choose **Low liquidity** and run it again. The baseline still proposes selling; ExitPilot shows `HOLD` with reason `execution-risk`.
4. Inspect the displayed inputs and result, or try the other scenarios. Press **Ctrl+C** in the terminal to stop the server.

Each click evaluates the selected scenario again. This preview stays on your machine and does not call an RPC endpoint, a model or a wallet. See [preview architecture and scope](PREVIEW.md) for the isolated route design.

<br />

## Understand the prototype

- **Decision guards:** validate input shape, quote age, source agreement, asset and route binding, requested size, slippage and liquidity. Snapshot checks also verify block identity and freshness.
- **Read-only market evidence:** separate operator workflows read public HSKSwap mainnet routes and HashKey Testnet quotes. A quote is a hypothetical output for a specified input; it is not a completed trade or a reliable production price.
- **Local AI review:** a separate workflow uses Ollama with `gemma3:4b` to review public market evidence. Deterministic guards retain control. That workflow currently returns `HOLD` because independent USDT valuation, gas and position evidence remain unverified; a model response cannot override those limits.

The stack is Node.js ES modules, a plain HTML/CSS/JavaScript UI, JSON-RPC reads and optional local Ollama inference. The quick-start preview requires only Node.js.

**Current boundary:** this is a decision and evidence prototype. No actual position was sold, no swap was submitted, and no mainnet trading deployment or investment performance is demonstrated. The repository is public; the initial DoraHacks submission is complete. Selection and judging outcomes remain unconfirmed.

<br />

## Inspect the evidence

The current rules review passed **46/46 regression tests**, including missing route and block identity checks. The earlier implementation checkpoint, [a773dbd](https://github.com/Krako-Labs/ExitPilot/commit/a773dbde75b759a99123f361111246a9e68fea2a), records **16 browser scenario checks** across desktop and mobile widths; those browser checks were not rerun for this guard update.

- [Decision workflow](workflow.mjs), [snapshot guard](snapshot.mjs) and [controlled scenarios](demo-cases.mjs) — the rules behind the comparison.
- [Preview server](preview.mjs) and [app UI](preview.html) — the isolated local demo.
- [Market and AI review](market-agent.mjs) — read-only evidence, mandatory `HOLD` reasons and model reconciliation.
- [Current regression results](evidence/rule-audit-20261203-tests.tap) and [earlier browser results](evidence/browser-0800.json) — 46/46 local tests and the recorded 16/16 browser checks.
- [Earlier testnet quote evidence](evidence/sponsor-0800.json) — the historical 08:00 checkpoint, separate from the fresh request in the current video.
- [Rules and implementation review](RULE_COMPLIANCE.md) — official requirements, current evidence and remaining work.
- [Current status](CURRENT_STATUS.md) — dated implementation and submission checkpoints.
- [Development history](docs/README_HISTORY.md) — the earlier README chronology, preserved as historical context.

Built by **Krako — Albert Kim**, founder and product builder. Shared contest-authored presentation and transport patterns are disclosed in [preview attribution](PREVIEW.md#attribution); organizer acceptance of common helpers remains unconfirmed.
