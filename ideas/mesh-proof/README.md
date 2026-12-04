# MeshProof — AntSeed Fork

MeshProof is a spec-first idea pack for a superior, faster-scaling fork of the AntSeed protocol: a P2P AI inference marketplace built on Base with DHT/WebRTC discovery, encrypted direct inference, gasless USDC payment channels, and activity-based emissions.

This pack designs improvements over the original AntSeed architecture, targeting higher throughput, lower latency discovery, richer incentive alignment, and broader model-provider surface area.

## Build status (2026-12-04)

A first MVP is built in a separate private repo, `chimera-defi/mesh-proof`, on a local anvil chain only
(no testnet or mainnet deploys, no keys). It covers Foundry contracts for the registry, payment channels and
rewards, a TypeScript SDK with libp2p discovery, an OpenAI-compatible gateway with a demo website, and an
end-to-end local demo. Findings that update this pack:

- The contract prefix is `Mesh`, not `Viem`, to avoid confusion with the `viem` library. `MESH` is still a placeholder ticker.
- A8 (batch claim < 20% of single claims), measured from local Anvil transaction receipts (n=100, 2026-12-04):
  holds for signed per-job vouchers with sequential nonces (19.56%); does not hold for per-job onchain escrow
  (30.96%) or for vouchers with random nonces (42.05%).
- Slashing evidence (Q2) is built for the MVP: a provider-signed EIP-712 inference receipt plus a k-of-n committee
  incident verdict. It proves the committee's verdict, not misconduct itself; the mismatch policy stays offchain.
- x402 interop: x402 v2 HTTP headers with a MeshProof-specific `mesh-voucher` scheme settled by the MeshProof
  channel contract. A local provider HTTP endpoint, a buyer client and a web-buyer gateway are built and tested
  on Anvil. Not built: x402 `upto` and per-token pricing (providers charge a flat price per request).
- AntSeed now ships model fingerprint audits (KBF) and a wash-trading registry. "AntSeed has no model
  attestation" is out of date. MeshProof's difference is stake bonded to a declared model hash.
- x402 `batch-settlement` already does deposit-backed vouchers with batched claims. MeshProof's channel contract
  was compared by issue class (not audited) against it and the x402 Cantina reports (Feb and Mar 2026 on the
  Permit2 proxies, May 2026 on batch settlement).
  Pre-deploy items fixed on 2026-12-02 (mesh-proof PR #3): the withdrawal delay is bounded to 15 min to 30 days,
  `withdrawTo` lets a USDC-blacklisted account exit to another address, and an SDK watcher flushes vouchers on a
  withdrawal request; the withdrawal race is tested on Anvil (`sdk/test/withdrawals.test.ts`). The contracts are
  still unaudited.
- `@libp2p/quic` does not exist; the QUIC transport is `@chainsafe/libp2p-quic`.

Start here:
- [README_REVIEW_GUIDE.md](./README_REVIEW_GUIDE.md)
- [EXECUTIVE_SUMMARY.md](./EXECUTIVE_SUMMARY.md)
- [PRD.md](./PRD.md)
- [SPEC.md](./SPEC.md)
- [TASKS.md](./TASKS.md)
- [RISK_REGISTER.md](./RISK_REGISTER.md)

Key source notes:
- [SOURCE_NOTES.md](./SOURCE_NOTES.md)

Pack contents:
- Product: [PRD.md](./PRD.md), [UX_PRINCIPLES.md](./UX_PRINCIPLES.md), [USER_FLOWS.md](./USER_FLOWS.md), [FRONTEND_VISION.md](./FRONTEND_VISION.md)
- Technical: [SPEC.md](./SPEC.md), [ARCHITECTURE_DIAGRAMS.md](./ARCHITECTURE_DIAGRAMS.md), [ARCHITECTURE_DECISIONS.md](./ARCHITECTURE_DECISIONS.md), [STATE_MODEL.md](./STATE_MODEL.md), [TASKS.md](./TASKS.md), [AGENT_HANDOFF.md](./AGENT_HANDOFF.md)
- Validation: [ACCEPTANCE_TEST_MATRIX.md](./ACCEPTANCE_TEST_MATRIX.md), [VALIDATION_PLAN.md](./VALIDATION_PLAN.md), [RISK_REGISTER.md](./RISK_REGISTER.md), [GO_NO_GO_SCORECARD.md](./GO_NO_GO_SCORECARD.md)
- Governance and iteration: [DECISIONS.md](./DECISIONS.md), [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md), [FIRST_60_MINUTES.md](./FIRST_60_MINUTES.md), [SUBAGENT_PROMPTS.md](./SUBAGENT_PROMPTS.md), [META_LEARNINGS.md](./META_LEARNINGS.md), [MULTIPASS_REVIEW.md](./MULTIPASS_REVIEW.md)
- Market: [COMPETITOR_ANALYSIS.md](./COMPETITOR_ANALYSIS.md)
