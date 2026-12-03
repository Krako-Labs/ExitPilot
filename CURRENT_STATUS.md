# ExitPilot — current evidence, December 3, 2026

## Rules review — December 3, 2026, 13:16 KST

**46/46 local regression tests passed** after integrating the latest README changes. Required explicit chain/router identities and canonical snapshot block values. Matching missing values can no longer produce a proposal.

[Rules and implementation review](RULE_COMPLIANCE.md) · [Test output](evidence/rule-audit-20261203-tests.tap) · [Scope and source hashes](evidence/rule-audit-20261203.json) · [Reviewed commit](https://github.com/Krako-Labs/ExitPilot/commit/6cc21e868f8f165038bd73ddeb1038b388e782d3)

The official Details, Tracks and Q&A were re-read. Initial submissions may use testnet; selected Demo Day teams and prize recipients have later mainnet requirements. The current prototype remains a proposal and read-only evidence workflow. It has no actual trading execution or project mainnet deployment. The tests used fixtures and loopback servers; browser, RPC and model evidence was not refreshed. Treatment of commits after the submission cutoff is unconfirmed.

<br />

## Earlier checkpoints

The records below describe earlier checks and implementation states. The review above and linked rules document are the current reference.

> **Submission update — December 3, 2026, 12:15 KST:** Initial DoraHacks submission completed: [Build 53038](https://dorahacks.io/build/53038) · [Current demo video](https://youtu.be/C8mOe5U2yQw).
> Selection, judging and award outcomes remain unconfirmed. Statements below about unsubmitted status, private visibility or excluded video work describe earlier checkpoints.
> Controlled-input exit decisions and read-only quotes; no actual position was sold, no swap was submitted, and no mainnet deployment was completed.
> Implementation evidence remains at [a773dbd](https://github.com/Krako-Labs/ExitPilot/commit/a773dbde75b759a99123f361111246a9e68fea2a). This documentation update did not rerun tests.
> **Public access update — December 3, 2026, 12:33 KST:** The repository is PUBLIC. Unauthenticated requests for repository metadata, README.md and core.mjs returned HTTP 200.

Compare a fixed-stop baseline with a bounded exit decision. Healthy fixture → sell proposal; stale data or low liquidity → HOLD.

## Reproduce

- `node --test --test-reporter=tap *.test.mjs`
- `node qa-preview.mjs` (Chrome required)
- `node preview.mjs` (loopback only)

Expected demonstration: Healthy exit → stale reference → low liquidity.

Scenario changes clear the previous visible decision and proof; response scenario ID is checked against the selected input. The preview disables scenario changes during a request. No actual transaction is authorized.

Public HSKSwap mainnet quote reads and local AI review were previously recorded; HashKey Testnet RPC was verified. No swap or actual position.

## Artifacts

- [Browser test](evidence/browser-preview-0100.json)
- [Regression test](evidence/tests-0100.tap)
- [Actual local preview screenshot](assets/judge-preview-0100.png)
- [Earlier browser recording](evidence/judge-2300.mp4) — internal sampled-frame capture, not final submission video

## Stage and approvals

Initial submission testnet permitted per prior official Q18. KM 13:00 records organizer confirmation: four distinct projects, two per track, independent prizes including within a track; one existing account. Selected Demo Day teams require mainnet; exact cutoff and current public rules still need verification. No guaranteed award.

Private repository and local preview only. No actual wallet use, funding, signing, HSP payment, mainnet deployment, public transition, or final submission authorized here. Final video filming/editing excluded per recorded 12/2 12:40 founder decision; internal proof capture only. Shared contest-authored preview pattern disclosed; shared-helper permission unresolved. No external runtime package imported by this preview, no new license grant; full license review pending.

