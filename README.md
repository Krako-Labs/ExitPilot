# ExitPilot

> **Submission update — December 3, 2026, 12:15 KST:** Initial DoraHacks submission completed: [Build 53038](https://dorahacks.io/build/53038) · [Current demo video](https://youtu.be/C8mOe5U2yQw).
> Selection, judging and award outcomes remain unconfirmed. Statements below about unsubmitted status, private visibility or excluded video work describe earlier checkpoints.
> Controlled-input exit decisions and read-only quotes; no actual position was sold, no swap was submitted, and no mainnet deployment was completed.
> Implementation evidence remains at [a773dbd](https://github.com/Krako-Labs/ExitPilot/commit/a773dbde75b759a99123f361111246a9e68fea2a). This documentation update did not rerun tests.
> **Public access update — December 3, 2026, 12:33 KST:** The repository is PUBLIC. Unauthenticated requests for repository metadata, README.md and core.mjs returned HTTP 200.

Compare a fixed-stop baseline with a bounded exit decision. Healthy fixture → sell proposal; stale data or low liquidity → HOLD.

HSK Chain Horizon Hackathon Seoul 2026 · Trading · Team Krako.

**Start here:** Node.js 26, `node preview.mjs` → open the printed loopback URL. This is a fixture-only preview that runs real local project code, not a live transaction. Public HSKSwap mainnet quote reads and local AI review were previously recorded; HashKey Testnet RPC was verified. No swap or actual position.

- [Judge preview](PREVIEW.md) — isolated scenario execution
- [Submission preparation](SUBMISSION_DRAFT.md) — entry draft, evidence limits and approval gates
- [Current evidence](CURRENT_STATUS.md) — reproducible checks and current blockers
- [Private preview export](JUDGE_BUNDLE.md) — portable allowlisted fixture candidate

<br />

## Development history (dated checkpoints)


Bounded exit decision on a risky holding; no action on stale, invalid, costly or insufficient liquidity data.

HSK Seoul 2026, Track 1 Trading. Local decision spike only: not a production service, not live payment/trading. Run `node --test core.test.mjs`. See run card, concept comparison, capability ledger and evidence. Reject stale/noisy input; bounded sell proposal on a controlled synthetic drawdown. Real HSKSwap quote/execution, LLM, wallet and performance remain pending.

## Interactive local demo (December 2)

Run `node interactive.mjs` and open the loopback URL printed in your terminal. Select a scenario and press **Run scenario**. The server runs the existing local workflow again on every request; the result is not a prerecorded HTML snapshot. Inputs are controlled fixtures, not wallet or live transaction inputs. ActionPay reads local filesystem capacity only. No HSP, actual payment, wallet, AI inference or deployment is claimed by this demo.

Run the full local suite with `node --test --test-reporter=tap *.test.mjs`. Prior live-read evidence is under `evidence/`; its observations are timestamped, not current live prices. The four contest projects use a common contest-authored presentation and loopback transport pattern; business logic and test scenarios are separate. Eligibility of common helper code remains to be confirmed.

## Additional local proof (December 2, 06:00)

Snapshot guard: same block identity, time, feed and requested-size checks before an exit proposal. `node --test snapshot.test.mjs`. Read-only probe evidence/snapshot-06.json; hypothetical position, no trade.

## Additional interactive proof cases

Run the loopback demo with `node interactive.mjs`. The new scenarios exercise the latest proof module through the actual HTTP endpoint, not prerecorded outcomes. All trading inputs here are synthetic; no wallet or transaction. Payment examples use local mock receipts or signed fixtures, not HSP. ActionPay reads only the fixed contest artifact and each scenario uses an isolated order. See `evidence/browser-07.json` and `evidence/tests-07.log`.

## Reproduce the browser proof (December 2, 08:00)

Run node qa-browser.mjs with Node 26 and Chrome (standard macOS path or CHROME_BIN). The browser checks all scenarios and verifies visible evidence mode. Read-only HSK quote and block evidence: evidence/snapshot-06.json. No transaction or fresh executable route.

The internal evidence/demo-08.mp4 is a silent edited slideshow of actual browser captures, not continuous footage or a final submission. See evidence/browser-08.json and evidence/tests-08.log. Common contest-authored UI and QA patterns are disclosed; permission for common helpers remains unconfirmed.

## 09:00 checkpoint

Run `node snapshot-report.mjs` for the bounded evidence workflow. No wallet or HSP calls. See evidence/run-09.json and stderr; observations may fail closed.

### Read-only size diagnostic (Dec 2)

Run `node route-diagnostic.mjs`. Compares quotes at fixed sizes and checks public aggregate timestamp; no wallet or execution, no oracle substitution.

### 12/2 11:00 KST — read-only supported-token route discovery

Run `node stable-exit-scan.mjs`. Evidence: `evidence/run-11.json`. Official token addresses: https://docs.hskchain.net/docs/Build-on-HashKey-Chain/Token-Contracts ; factory and quoter address facts from @hskswap/sdk-core 1.0.3 (MIT metadata, no imported package source). No trade execution, wallet or HSP.

## Local AI scenario inspection (12:00 KST)

Run `node ai-inspect.mjs` with the existing local Ollama gemma3:4b model. The model selects a predefined diagnostic, not a transaction, payment, or device command. Deterministic fixture guards remain authoritative. Evidence: evidence/ai-12.json. Common small local inference adapter; separate scenario logic. Not live autonomous execution.

The initial AI diagnostic benchmark had classification errors. The revised prompt and CLI report a nonzero exit for a wrong fixture selection. The selector is not a verified user intent or decision-maker; manual selection remains the deterministic baseline. No new UI integration. See evidence/ai-12b.json for the revised results.

<br />

## Bounded workflow (local/read-only)

Run `node route-size-guard.mjs` and inspect `evidence/run-13.json` and its exit status. This is not a completed onchain trade or HSP payment.

## Current evidence in the browser (December 2, 14:00)

Run `node interactive.mjs`, open the printed loopback URL, and select **Compare live exit routes**. Read current same-block 1 and 10 WHSK quotes. Size bound only; never submits a trade. The server starts the current workflow on every accepted request, rather than loading an old JSON file. The raw result is shown separately from fixture scenarios. A failed request displays unavailable, not fabricated evidence. Reproduce via `node qa-current.mjs`; no wallet or HSP access.

## 15:00 read-only agent checkpoint

Actual same-block route data and oracle freshness feed local AI risk review. USDT independent valuation, gas and position remain unverified; hard HOLD even on model disagreement.

Run: `node market-agent.mjs`. See `evidence/agent-15.json` and stderr.

### Current workflow update (December 2)

Browser now invokes actual market-agent, showing AI agreement/rejection and mandatory HOLD reasons. No execution or wallet.

## Native gas evidence (2026-12-02)

Current workflow reads public HSK gas price and shows a 2x Quoter gas-unit scenario in native HSK wei. This is not a wallet-specific transaction estimate, USD conversion or permission to trade. Final action remains HOLD.

## 17:00 checkpoint — approval-gated preparation

Current live workflow includes a same-route gas-to-USDT proxy. This is not independent valuation or execution permission.


## Current verification checkpoint

The current market workflow also checks the quoted block hash and timestamp across two public RPC endpoints after the AI run. A mismatch, stale block or unavailable endpoint remains HOLD. No trade is authorized.


## 20:00 KST regression checkpoint

Reject malformed/noncanonical RPC block timestamps before using freshness evidence. No execution. Reproduce with node --test *.test.mjs. Evidence: evidence/tests-2000.tap. No wallet use, order, signing, submission or settlement.


## Submission preparation

See [submission draft and video outline](SUBMISSION_DRAFT.md). Initial submission testnet and later mainnet requirements are separate. No actual transaction or payment is claimed.

Run `node testnet-preflight.mjs` for public HashKey testnet chain/block/gas verification; not a DEX route or execution.


## 22:00 KST checkpoint

Use the **Check testnet** button in the local demo to run a fresh Chain 133 public RPC preflight. It does not execute a swap or verify a DEX route. The separate existing market workflow uses mainnet read-only quotes.

<br />

## Judge walkthrough (December 2, 23:00 KST)

Run `node interactive.mjs` and select the scenarios shown in the recorded walkthrough. The app runs actual local code for each click. The comparison uses controlled inputs; it is not evidence of an on-chain swap or HSP payment. The silent browser recording is `evidence/judge-2300.mp4` and the checked scenario outcomes are `evidence/judge-2300.json`. Reproduce the recording with `CAPTURE_DIR=/path/to/empty/folder node judge-record.mjs` (Chrome and Node 26). No final public video URL is claimed.

<br />

## Isolated judge preview

Run `node preview.mjs` for a fixture-only, loopback demo with operator routes removed. See [preview architecture and limits](PREVIEW.md). No external deployment or settlement is claimed.
