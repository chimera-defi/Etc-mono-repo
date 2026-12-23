# Ideas

High-level ideas and concepts for future exploration and implementation.

Related persistent memory snapshots: [`../ai_memory/`](../ai_memory/README.md)

## Crypto Project Ideas

- [Monolith / SwanDAO](./monolith-swan-airdrop/README.md) — research intake on stablecoin launch incentives, cohort design, and deposit retention.
- [YieldBasis Stablecoin Derivatives](./yieldbasis-stablecoin-derivatives/README.md) — structured stablecoin vaults and veYB incentives.
- [AgenticUSG](./agentic-usg-v2/README.md) — productive stablecoin with risk tranches and a human-approved agent; written for a hackathon that ended in April 2026.
- [AgentRadar](./agentradar/SPEC.md) — ERC-8004 agent credit and reputation.
- [Mega-ETH liquid staking concept](./mega-eth-liquid-staking-startup.md) and [architecture](./mega-eth-staking-tech-architecture.md) — two notes for one staking concept.
- [Automated Trading System](./automated-trading-system/) — cross-asset research and order management, including crypto and prediction markets.

## Framework Reassessment

Recent extraction/build work on SpecPath and Intelligence Exchange showed that the framework was directionally strong but overweight on document count and underweight on the actual product surface.

What mattered most in practice:
1. Clear end artifact: what exists at the end, for whom, and on which surfaces.
2. UI and interaction contract: main screens, state transitions, failure states, responsive expectations, and a coherent design direction.
3. Deterministic build pack: package/app layout, fixtures, contracts, verification commands, and a first-hour bootstrap.
4. Honest cutlines: explicit non-goals, degraded modes, and demo/deploy boundaries.

What was often useful but should not be mandatory for every idea:
1. `COMPETITOR_ANALYSIS` and `COMPETITOR_MATRIX`
2. `FINANCIAL_MODEL` and `GO_NO_GO_SCORECARD`
3. `META_LEARNINGS` and `MULTIPASS_REVIEW`
4. `RESEARCH_PROMPT`, `NAME_OPTIONS`, and other expansion docs

Default rule:
- strengthen the canonical docs before adding new files
- prefer one stronger `SPEC`, `FIRST_60_MINUTES`, and `FRONTEND_VISION` over three extra meta docs

## Default Ideation Standard

For new idea packs, default to a decision-ready spec stage that is biased toward one-shot buildability, not just completeness.

Required baseline:
1. Core pack: `EXECUTIVE_SUMMARY`, `PRD`, `SPEC`, `ARCHITECTURE_DECISIONS`, `STATE_MODEL`, `TASKS`, `VALIDATION_PLAN`, `RISK_REGISTER`, `DECISIONS`, `OPEN_QUESTIONS`, `AGENT_HANDOFF`.
2. Surface pack: `UX_PRINCIPLES`, `USER_FLOWS`, `FRONTEND_VISION`, `WIREFRAMES` for any human-facing product. If the product is `CLI-only` or `API-only`, say that explicitly and replace GUI assumptions with interface examples.
3. Build pack: `FIRST_60_MINUTES`, `ACCEPTANCE_TEST_MATRIX`, deterministic `fixtures/`, versioned `contracts/` where relevant, exact verification commands, and a target app/package layout.
4. Review ergonomics: include `README_REVIEW_GUIDE.md` with 10-minute and 25-minute read paths.
5. Naming pack (required for externally branded products): `POSITIONING_BRIEF`, `NAMING_VALIDATION`, `NAMING_DECISION`, `GITHUB_NAME_SCAN` (use `ideas/_templates/NAMING_WORKFLOW.md`).
6. Optional expansion docs only when justified by the product or stage: competition analysis, scorecards, financial model, refinements, meta learnings.

Required answers inside the pack:
1. What do we get at the end: docs only, a web app, CLI, desktop app, contract system, or hybrid full-stack product?
2. What is the primary golden path?
3. What is the primary failure path?
4. What is the local verification command set?
5. What is the deploy/demo target: local only, testnet, mainnet, hosted web, desktop, or some combination?

Process expectations:
1. If detail is missing, ask targeted continuation questions instead of ending early.
2. End major iterations with a recap: current thesis, what changed, open decisions, go/no-go posture.
3. Use a guided clarification loop for ambiguous sections (ask, answer, commit to decisions).
4. Keep docs concise and grouped for fast human review.

## Build-Ready Addendum (For Parallel Agent Execution)

To make an idea one-shot buildable by Codex/AgentCon, each mature idea pack should also include:
1. A dependency-ordered `TASKS.md` with named workstreams, explicit cutlines, and done criteria.
2. An `AGENT_HANDOFF.md` with bounded prompts and clear ownership by surface/module.
3. Versioned interface contracts in `SPEC.md` covering schemas, events, errors, invariants, and example payloads.
4. A local-run bootstrap checklist (`FIRST_60_MINUTES.md`) with fixtures, verification checks, and the actual expected repo/app layout.
5. A concrete UI surface contract for human-facing products:
   - main screens
   - golden path
   - failure path
   - design-system notes (component grammar, layout rules, visual tone)
6. A deploy/demo contract that says what will be shown locally, on testnet/mainnet if relevant, and what remains mocked.
7. A merge contract requiring recap + unresolved-question surfacing before each pass closes.

Use `ideas/_templates/` to avoid duplicating boilerplate across idea packs.

## Kiro Spec Bridge (Execution-Ready Format)

To bridge idea packs into Kiro's executable spec workflow, each mature idea should include:

1. **`KIRO_SPEC_BRIDGE.md`** - Maps the idea pack to Kiro's three-file structure
2. **`requirements.md`** - Executable requirements with correctness properties for property-based testing
3. **`design.md`** - Implementation-ready design with component contracts
4. **`tasks.md`** - Dependency-ordered tasks with explicit done criteria and property mappings

**Key differences from idea pack docs:**
- Requirements focus on **executable properties** (for PBT) not just user stories
- Design includes **component contracts** not just architecture diagrams
- Tasks have **done criteria** and **property mappings** for verification
- All three files are **implementation-focused** not planning-focused

Templates available in `ideas/_templates/` (`KIRO_SPEC_BRIDGE.md`, `requirements.md`, `design.md`, `tasks.md`, `ONE_SHOT_BUILD_CHECKLIST.md`, `NAMING_WORKFLOW.md`, `NAMING_DECISION.md`).

### Naming Pack Export

Package naming artifacts for handoff:

```bash
./ideas/scripts/export-naming-pack.sh --source <naming-dir> --slug <project-slug>
```

## OAuth-Based Automated Provider Setup

**Problem**: Manual setup of third-party services (Google Analytics, authentication providers, etc.) requires copying API keys, configuring environment variables, and updating multiple files—a tedious, error-prone process.

**Solution**: Integrate OAuth flow directly into AI coding assistants (Claude, Cursor, etc.) to enable one-click provider setup. When a developer requests integration with a service, the AI presents an OAuth popup/modal. After authentication, the AI automatically:
- Fetches API keys and credentials via OAuth
- Configures environment variables
- Updates configuration files
- Sets up necessary SDKs and dependencies
- Provides verification steps

**Implementation Notes**:
- Extend AI assistant plugins/extensions to support OAuth flows
- Store credentials securely (encrypted, environment-specific)
- Support multiple providers (Google, GitHub, AWS, etc.)

## AgentRadar (ERC-8004 Trust-as-a-Service)
DeFi protocol concept for ERC-8004 agent credit with Ethos vouching + reverse-Kelly interest pricing.

- Spec: `agentradar/SPEC.md`
- Plan: `agentradar/PLAN.md`
- Generate boilerplate code with credentials pre-configured
- Fallback to manual setup if OAuth unavailable

**Benefits**: Reduces setup time from minutes to seconds, eliminates copy-paste errors, improves developer experience.

---

## Self-Hosted Infrastructure Tooling

**Exploration**: Evaluate **Coolify** for self-hosted VPS management and explore self-hosted reseller alternatives.

**Coolify**: Self-hosted PaaS alternative to Heroku/Vercel that runs on your own VPS. Provides:
- One-click deployments
- SSL certificate management
- Database management
- Docker container orchestration
- Git-based deployments

**Use Cases**:
- Cost-effective hosting for side projects
- Full control over infrastructure
- Privacy-focused deployments
- Learning DevOps practices

**Research Areas**:
- Coolify setup and configuration
- Self-hosted reseller platforms (WHMCS alternatives)
- Cost comparison vs. managed services
- Security and maintenance considerations

---

## Mobile-Native AI Agent App

**Concept**: Build a mobile-first AI agent application that leverages native mobile capabilities (camera, location, notifications, offline support) for enhanced AI interactions.

**Key Features**:
- Native mobile UI/UX (not web wrapper)
- Camera integration for visual AI (document scanning, object recognition)
- Location-aware context
- Push notifications for AI responses
- Offline mode with on-device models where possible
- Voice input/output
- Background processing

**Technical Considerations**:
- Framework choice: React Native, Flutter, or native (Swift/Kotlin)
- On-device AI models vs. cloud API calls
- Privacy and data handling
- Cross-platform vs. platform-specific features

**Differentiators**: Native mobile experience with AI capabilities that web apps can't match (camera, offline, notifications).

---

## Idea Validation Bot (Voice → Interview → Adversarial Validation → PRD)

**Concept**: A mobile “idea bot” that transcribes voice and runs a structured interview to refine and validate product ideas, including feasibility analysis and adversarial tests of business model and GTM, then outputs an **agent-ready PRD/spec** for coding agents.

**Documentation**:
- [Idea Validation Bot Overview](./idea-validation-bot/README.md)
- [PRD](./idea-validation-bot/PRD.md)
- [Technical Spec](./idea-validation-bot/SPEC.md)
- [Question Flow](./idea-validation-bot/QUESTION_FLOW.md)
- [Adversarial Tests](./idea-validation-bot/ADVERSARIAL_TESTS.md)

---

## Intelligence Exchange (Compliant AI Capacity Marketplace)

**Concept**: Marketplace for buying/selling **compliant inference execution capacity** (not transferable model credits/subscriptions), with policy-aware routing, metering, and settlement.

**Why now**:
- AI teams face volatile spend and reliability fragmentation.
- Direct credit resale is commonly restricted by provider terms, creating a compliance gap that can be productized.

**Documentation**:
- [Overview](./intelligence-exchange/README.md)
- [PRD](./intelligence-exchange/PRD.md)
- [Technical Spec](./intelligence-exchange/SPEC.md)

## YieldBasis Stablecoin Derivatives

**Concept**: Structured stable derivatives on top of YieldBasis Hybrid Vaults and veYB-linked incentive rails, with explicit handling of TRD, cap rules, emissions, and lock fault domains.

**Documentation**:
- [Overview](./yieldbasis-stablecoin-derivatives/README.md)
- [PRD](./yieldbasis-stablecoin-derivatives/PRD.md)
- [Technical Spec](./yieldbasis-stablecoin-derivatives/SPEC.md)

## AgenticUSG

**Concept**: A stablecoin (`aUSG`) minted against yield-bearing collateral. An agent proposes moves between yield sources, a verified human approves the large ones, and senior, mezz and junior tranches trade yield against lock-up and first loss.

**Status**: Idea only. The pack was written for ETHGlobal Cannes 2026, which ended April 5, 2026.

**Documentation**:
- [Overview](./agentic-usg-v2/README.md)
- [PRD](./agentic-usg-v2/PRD.md)
- [Technical Spec](./agentic-usg-v2/SPEC.md)

## SpecForge (Working Name): Collaborative Spec Workspace

**Concept**: Multiplayer Markdown workspace for humans + AI agents with section-level patch proposals, merge controls, provenance, and a path from approved spec bundle to starter GitHub repo.

**Why now**:
- Collaborative docs are mature, but AI-native spec workflows are still fragmented.
- Teams need auditable, merge-safe agent edits rather than raw chat copy/paste.

**Documentation**:
- [Overview](./collab-markdown-spec-studio/README.md)
- [PRD](./collab-markdown-spec-studio/PRD.md)
- [Technical Spec](./collab-markdown-spec-studio/SPEC.md)
- [Name Options](./collab-markdown-spec-studio/archive/NAME_OPTIONS.md)
- [Naming Pack](./collab-markdown-spec-studio/branding/README.md)
- [GitHub Name + Reuse Scan](./collab-markdown-spec-studio/GITHUB_NAME_REUSE_SCAN_2026-04-08.md)
- [Upstream Reuse Plan](./collab-markdown-spec-studio/UPSTREAM_REUSE_PLAN.md)

---

## Clawdbot Launchpad

**Concept**: A paid launchpad that provisions a persistent VPS or container with Clawdbot or Moltbot pre-installed. Users pay a small monthly fee and manage their bot via a simple dashboard.

**Key Features**:
- One-click deploy (Clawdbot/Moltbot images)
- Shared container tier + dedicated VPS tier
- Basic dashboard (status, logs, restart, update)
- Backups and support as paid add-ons

**Status**: Research phase

**Documentation**:
- [Clawdbot Launchpad Overview](./clawdbot-launchpad/README.md)

---

## Skills Launchpad

**Concept**: A launchpad for coding-agent skills, prompts, MCP tools, and benchmark-backed install flows across Claude Code, Codex, and MCP-native environments.

**Why now**:
- raw GitHub skill repos are weak distribution
- hosted marketplaces prove demand but create lock-in risk
- users need install, verify, update, benchmark, and compatibility proof

**Documentation**:
- [Overview](./skills-launchpad/README.md)
- [Research Notes](./skills-launchpad/RESEARCH_NOTES.md)
- [Competitor Analysis](./skills-launchpad/COMPETITOR_ANALYSIS.md)

---

## Server Management Agent (Open Claw / Clawd Bot)

**Concept**: An AI ops agent that provisions, manages, and maintains servers and fleets. Users control it via web console, CLI, or API, with strict guardrails and audit logs.

**Key ideas**:
- Safe automation (approve/deny sensitive actions)
- Fleet‑level monitoring + incident playbooks
- Reproducible changes + immutable audit trails

**Documentation**:
- [Server Management Agent Overview](./server-management-agent/README.md)

---

## Orbit Pilot

**Concept**: A compliance-first launch ops system that turns one product launch into structured submissions across directories, product databases, company profiles, communities, and official social/content APIs, with manual-first fallbacks where automation is unclear.

**Why now**:
- Founders and operators lose time reformatting the same launch facts for dozens of sites.
- The highest-value workflow is not generic "post everywhere"; it is durable launch distribution with tracked links, asset reuse, auditability, and policy-aware submission modes.

**Implementation (V0 CLI):** [`../apps/orbit-pilot/`](../apps/orbit-pilot/)

**Documentation**:
- [Overview](./orbit-pilot/README.md)
- [PRD](./orbit-pilot/PRD.md)
- [Technical Spec](./orbit-pilot/SPEC.md)
- [Platform Matrix](./orbit-pilot/PLATFORM_MATRIX.md)

---

## Bug Tracking and Review Tools (VoiceBug)

**Concept**: A comparison of bug capture, AI code review, error monitoring and demo tools, plus VoiceBug: describe a bug out loud and get an issue with a screenshot, logs and steps to reproduce.

**Status**: Research from December 2025; some prices rechecked 2026-12-23. No code.

**Documentation**:
- [Overview](./bug-tracking-review-tools/README.md)

---

## Birthday Bot

**Problem**: People frequently forget their friends' and family members' birthdays. Birthday data is scattered across Facebook, Instagram, Google Contacts, phone contacts, and calendar apps, with no unified way to manage, prioritize, and remember them.

**Solution**: A unified birthday management app that aggregates birthdays from multiple sources (phone contacts, Google Contacts, Google Calendar, Facebook), deduplicates conflicting entries, lets users prioritize contacts, and sends reliable notifications.

**Key Features**:
- Multi-source aggregation (phone, Google, Facebook, manual entry)
- Intelligent deduplication with conflict resolution
- Customizable notifications (1 week, 3 days, 1 day before)
- Birthday groups/prioritization
- iOS + Android native apps + web dashboard
- Cloud sync across devices

**Status**: Research phase completed. MVP is feasible in 8-10 weeks.

**Market**: 100-150M potential users globally. Direct competitors exist (Birday, Birthday Sweet, Hip) but are fragmented. Opportunity to differentiate via superior UX and multi-source aggregation.

**Key Challenges**:
- Instagram has no official API for birthday data (requires browser extension workaround)
- Saturated market requires strong differentiation
- Requires monetization strategy to sustain development

**Documentation**:
- [Birthday Bot Main Overview](./birthday-bot/README.md)
- [API Feasibility Analysis](./birthday-bot/01-research/API_FEASIBILITY.md)
- [Market Analysis](./birthday-bot/01-research/MARKET_ANALYSIS.md)
- [Technical Specification](./birthday-bot/02-spec/TECHNICAL_SPEC.md)

---

## Tooling to Explore

- **Coolify**: Self-hosted PaaS for VPS management
- Self-hosted reseller platforms (alternatives to WHMCS)
