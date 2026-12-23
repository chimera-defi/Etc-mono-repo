# AgenticUSG

AgenticUSG is a hackathon-oriented idea for an autonomous productive stablecoin system that mints `aUSG` against yield-bearing collateral and uses a human-backed AI agent to rotate yield sources, rebalance tranches, and defend the peg. The tranche layer now also carries explicit liquidity commitments: senior exits faster with lower upside, while junior acts as sticky first-loss capital through longer locks or ve-style escrow.

> **Dated pack (checked 2026-12-23):** written around 2026-03-31 for ETHGlobal Cannes 2026, which ran April 3 to 5, 2026. The event is over, so read the prize tracks, judge flow and "MVP for 36 hours" as the original plan. The stablecoin, tranche and agent-approval design does not depend on the event. This repo has no code for it.

- Status: idea; needs a decision on whether to continue without the hackathon
- Written for: ETHGlobal Cannes 2026 (past)
- Proposed implementation path: `apps/agentic-usg-v2/` (not created)
- Core hook: productive CDP + prediction-yield rotation + agentic risk management
- Prize focus: World, 0G, Arc, then stackable AI/infra prizes

Start here:
- [README_REVIEW_GUIDE.md](./README_REVIEW_GUIDE.md)
- [EXECUTIVE_SUMMARY.md](./EXECUTIVE_SUMMARY.md)
- [PRD.md](./PRD.md)
- [SPEC.md](./SPEC.md)
- [TASKS.md](./TASKS.md)
- [YIELD_SOURCE_NOTES.md](./YIELD_SOURCE_NOTES.md)

Pack contents:
- Product: [PRD.md](./PRD.md), [UX_PRINCIPLES.md](./UX_PRINCIPLES.md), [USER_FLOWS.md](./USER_FLOWS.md), [FRONTEND_VISION.md](./FRONTEND_VISION.md), [WIREFRAMES.md](./WIREFRAMES.md)
- Technical: [SPEC.md](./SPEC.md), [ARCHITECTURE_DIAGRAMS.md](./ARCHITECTURE_DIAGRAMS.md), [ARCHITECTURE_DECISIONS.md](./ARCHITECTURE_DECISIONS.md), [FIRST_60_MINUTES.md](./FIRST_60_MINUTES.md), [TASKS.md](./TASKS.md), [AGENT_HANDOFF.md](./AGENT_HANDOFF.md)
- Integration detail: [YIELD_SOURCE_NOTES.md](./YIELD_SOURCE_NOTES.md), [YieldBasis idea pack](../yieldbasis-stablecoin-derivatives/README.md)
- Fixtures: [fixtures/README.md](./fixtures/README.md)
- Decision and validation: [STATE_MODEL.md](./STATE_MODEL.md), [ACCEPTANCE_TEST_MATRIX.md](./ACCEPTANCE_TEST_MATRIX.md), [ADVERSARIAL_TESTS.md](./ADVERSARIAL_TESTS.md), [VALIDATION_PLAN.md](./VALIDATION_PLAN.md), [RISK_REGISTER.md](./RISK_REGISTER.md), [FINANCIAL_MODEL.md](./FINANCIAL_MODEL.md), [FEASIBILITY_ANALYSIS.md](./FEASIBILITY_ANALYSIS.md), [ADVERSARIAL_REVIEW.md](./ADVERSARIAL_REVIEW.md), [DECISIONS.md](./DECISIONS.md), [GO_NO_GO_SCORECARD.md](./GO_NO_GO_SCORECARD.md), [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md)
- Demo and prize fit: [PRIZE_MAPPING.md](./PRIZE_MAPPING.md), [DEMO_SCRIPT.md](./DEMO_SCRIPT.md)
- Market: [COMPETITOR_ANALYSIS.md](./COMPETITOR_ANALYSIS.md), [COMPETITOR_MATRIX.md](./COMPETITOR_MATRIX.md)
- Iteration record: [META_LEARNINGS.md](./META_LEARNINGS.md), [MULTIPASS_REVIEW.md](./MULTIPASS_REVIEW.md), [SUBAGENT_PROMPTS.md](./SUBAGENT_PROMPTS.md)

Source note:
- Prize targeting is based on the user-provided ETHGlobal Cannes 2026 prompt, stated as aligned to the live prizes page as of March 31, 2026. It was not rechecked against the final prize list.
- Event dates are from the [event page](https://ethglobal.com/events/cannes2026), read 2026-12-23.
