# Research spec — Monolith / SwanDAO

## Decision

Is snapshot-targeted distribution worth borrowing for a future stablecoin launch? The output is a short research memo with reproducible public data and an explicit keep, park, or drop verdict. No protocol, production integration, wallet, or automated claim flow is proposed at this stage.

## Questions and metrics

| Question | Evidence |
| --- | --- |
| Did the campaign turn eligible addresses into participants? | Reconcile the official snapshot and final qualification counts. Report conversion with both denominators and do not equate addresses with people. |
| Did deposits stick? | Measure 7-, 30-, and 90-day retention by qualified cohort after the qualification cutoff. Separate staking transfers from net withdrawals and mark windows unavailable if they have not elapsed or cannot be reconstructed. |
| Did real borrowing support the stablecoin? | Compare borrow demand, organic fees, liquidity and peg behavior with the incentive period and a comparable non-incentivized cohort where available. Do not infer causality from an uncontrolled comparison. |

## Validation and handoff

1. Freeze the official terms, snapshot, final cohort and event windows. Record source, chain, block range and retrieval date.
2. Reconcile deposits, withdrawals and staking transfers for the public cohort. Keep address-level data out of the idea pack. Report ambiguous transfers and missing observations explicitly.
3. Check that the recommendation survives excluding a few large depositors and accounting for reward emissions separately from fees. If the inputs are incomplete, publish a data gap and park the idea rather than asserting durable growth.

## Open risk questions

Smart-contract and collateral exposure, liquidity and peg stability, incentive concentration, and whether apparent retention reflects continued rewards or actual demand. A live claim window is not an open qualification window.
