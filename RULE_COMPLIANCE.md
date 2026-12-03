# ExitPilot — rules and implementation review

**Initial submission registered; trading execution remains incomplete.** The public source, demo and HSK read-only integration are present. A proposal is not an executed trade. Demo Day selection and award eligibility are not confirmed.

Reviewed on **December 3, 2026 (KST)** against the official event pages and Q&A. Source baseline: [`32ff4d0`](https://github.com/Krako-Labs/ExitPilot/commit/32ff4d006a5aa6c35879caa7e2bd52e8bf5d023f).

[Submitted Build](https://dorahacks.io/build/53038) · [Demo video](https://youtu.be/C8mOe5U2yQw) · [Public source](https://github.com/Krako-Labs/ExitPilot)

## Find what you need

- [Initial submission and later requirements](#initial-submission-and-later-requirements) — what the rules require at each stage.
- [Implemented behavior and limits](#implemented-behavior-and-limits) — code, actual observations and missing execution.
- [Development roadmap](#development-roadmap) — concrete work still needed.
- [Originality, shared code and licensing](#originality-shared-code-and-licensing) — provenance and limits of this audit.
- [Verification and sources](#verification-and-sources) — reproduce the checks and read the official rules.

<br />

## Initial submission and later requirements

This table maps the [official rules](https://dorahacks.io/hackathon/hskchainseoul/detail) and [organizer Q&A](https://dorahacks.io/hackathon/hskchainseoul/q&a) to the current evidence.

| Rule or clarification | Current status |
| --- | --- |
| New or rebuilt work during the event; original project | The visible [repository history](https://github.com/Krako-Labs/ExitPilot/commits/main/) starts on December 2, within the November 20–December 5 event. Originality is subject to organizer review. |
| Build on the HSK ecosystem | Actual HSKSwap read-only testnet evidence is recorded. This establishes an integration, not swap execution. |
| Initial materials: Git link, demo and basic information; pitch deck optional (Q31) | The linked public repository, video and submitted Build provide these materials. |
| Testnet allowed for the initial submission (Q18) | The recorded sponsor-chain evidence uses chain 133. Mainnet deployment is not claimed. |
| Multiple projects per team and both tracks allowed (Q26) | This Build is registered under AI Agent Trading. Other Team Krako projects remain separate entries. |
| No minimum transaction count (Q27); returns are not the judging metric (Q28) | No transaction or investment return is presented as evidence. These clarifications do not establish that the trading product is complete. |
| Mainnet deployment for selected Demo Day teams and prize receipt | **Not performed.** Existing sponsor contracts and public mainnet reads are not this project's deployment. |

The Trading track describes AI analysis, automatic execution, risk controls and interactive position information as development goals. The current prototype implements only part of that scope. The track gives HSKSwap as a DEX example, and recommended ecosystem products can earn bonus points. The reviewed rules do not state a separate mandatory APRO integration. AI is part of the track's purpose and the separate AI workflow is disclosed below.

The official submission cutoff was **December 3, 2026, 13:00 KST**. This repository continues to develop after submission. Whether a later commit is included in preliminary judging is not confirmed.

<br />

## Implemented behavior and limits

**Decision code.** Freshness, source agreement, route identity, bounded sell size, minimum output and snapshot checks return an exit proposal or HOLD. The local preview uses controlled inputs. See [workflow.mjs](workflow.mjs), [controlled scenarios](demo-cases.mjs) and [preview instructions](PREVIEW.md).

**HSK integration.** [Recorded HSKSwap testnet quotes](evidence/sponsor-0800.json) show actual read-only calls on chain 133. [The adapter](sponsor-chain-check.mjs) verifies contract code, token decimals and a pinned block. Existing mainnet oracle and route reads are separate from this testnet evidence.

**AI integration.** [market-agent.mjs](market-agent.mjs) uses local Gemma 3 4B inference to review public market evidence. Deterministic guards retain HOLD when valuation, gas or position evidence is missing. [Recorded run](evidence/run-1705.json). The default `preview.mjs` demo does not call a model. A recorded model response is not proof of profitable strategy or autonomous trading.

**Execution boundary.** No wallet position was sold. Wallet-specific balance and allowance checks, transaction construction, signing, submission, receipt recovery and a recurring execution loop are not implemented. `NOT_AUTHORIZED` and `NOT_EXECUTED` remain in place. Fixture outputs, quoted output amounts and existing DEX contracts are not receipts for this project's trades.

**This review.** This review closed two proposal-validation defects: missing chain/router values could match each other, and missing snapshot block numbers could match each other. Explicit route identity and canonical block quantities are now required. [Workflow regression](workflow.test.mjs) · [Snapshot regression](snapshot.test.mjs).

<br />

## Development roadmap

1. Bind real account and portfolio evidence to the requested chain, asset, raw amount and fresh quote. Keep independent valuation and complete transaction-cost checks.
2. Build and independently decode an unsigned transaction only after those checks pass. Verify router, recipient, slippage, deadline and policy limits before any separate signing approval.
3. Add persistent submission state and receipt recovery before repeat execution. Unknown outcomes must not cause a duplicate submission.
4. Complete the authorized HSK deployment and publish its real evidence if selected for Demo Day. Do not substitute a placeholder contract or a fixture receipt.

These steps are a roadmap, not implemented capabilities. This audit did not connect a wallet, request a signature, submit a transaction or deploy a contract.

Q13 encourages continued development and public progress through a roadmap, project website and social channels. This repository now publishes the roadmap above. A separate project website and social progress channel were **not verified in this audit**. That expectation is separate from Q31's initial submission materials.

<br />

## Originality, shared code and licensing

The visible initial commit is [`94205b7`](https://github.com/Krako-Labs/ExitPilot/commit/94205b7), dated December 2, 2026. Git history supports the development timeline; it cannot independently prove that every idea or line is original.

Team Krako shares contest-authored presentation and transport patterns across its entries. In the two Trading repositories, the inspected identical source files are `hsk-read.mjs`, `native-gas.mjs`, `quote-block-check.mjs`, `testnet-preflight.mjs` and `qa-current.mjs`. ExitPilot's exit and snapshot rules differ from RebalancePilot's allocation and cost rules. This disclosure does not claim organizer approval of common helpers.

[SPONSOR_CHAIN_CHECK.md](SPONSOR_CHAIN_CHECK.md) identifies the HSKSwap package versions used for address facts. The inspected adapters use Node built-ins and local modules; they do not import copied SDK implementation code. [PREVIEW.md](PREVIEW.md#attribution) records shared preview attribution.

No `LICENSE` file is present at the reviewed baseline, and this patch does not select a license or grant new reuse rights. The official initial-submission rules reviewed here did not specify a software-license choice. Third-party and model usage terms still require review before redistribution.

<br />

## Verification and sources

At **13:08 KST on December 3, 2026**, the full local suite passed **46/46 tests**. These tests use fixtures and loopback servers. They did not run a live swap, sign, deploy, or refresh the historical RPC/model evidence.

```sh
node --test --test-reporter=tap *.test.mjs
```

[Test output](evidence/rule-audit-20261203-tests.tap) · [Review evidence](evidence/rule-audit-20261203.json)

Official sources checked on December 3, 2026:

- [Event details and rules](https://dorahacks.io/hackathon/hskchainseoul/detail).
- [Track descriptions](https://dorahacks.io/hackathon/hskchainseoul/tracks).
- [Organizer Q&A](https://dorahacks.io/hackathon/hskchainseoul/q&a) — Q6/Q13 (initial scope and continued development), Q18 (testnet), Q26 (projects/tracks), Q27/Q28 (transactions and returns), Q31 (materials).
- [Organizer event page](https://luma.com/mwn8lt3q) — event dates, ecosystem, originality, recommended resources and later mainnet requirements.

The rules describe eligibility and judging. This document records the current evidence; it does not announce organizer acceptance, selection or an award.
