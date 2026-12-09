# C6 Repository Nugget Register

Purpose: preserve source-level discoveries that are easy to miss when a repository is represented only by a provider/category entry.

Rule: a repository is a container of capabilities, not one capability. These entries are source-evidenced discoveries; they are not approval to deploy the source repository wholesale.

## 2026-10-02 — Whatomate

Repository: `HloniHypnotiseMe/whatomate`

Status: **SOURCE-INSPECTED / CANDIDATE COMPONENT SOURCE**

README and repository tree establish a self-hostable WhatsApp Business Platform with:
- multi-tenant organizations with isolated data/configuration;
- granular resource/action permissions and custom roles;
- WhatsApp Cloud API integration;
- real-time chat/WebSocket support;
- Meta-approved template management;
- bulk campaigns with retry support;
- keyword chatbot automation;
- branching conversation flows;
- AI-powered responses via OpenAI, Anthropic and Google;
- canned responses and dynamic placeholders;
- voice calling/IVR, transfers, hold music and call recording;
- analytics;
- API/webhook surfaces;
- audit-log surfaces;
- background queue/worker implementation;
- E2E coverage for chatbot, flows, campaigns, permissions, webhooks, templates and analytics.

Important source paths inspected from the repository tree:
- `internal/handlers/chatbot.go`
- `internal/handlers/chatbot_graph_runner.go`
- `internal/handlers/chatbot_processor.go`
- `internal/handlers/agent_transfers.go`
- `internal/handlers/webhook.go`
- `internal/handlers/webhook_dispatch.go`
- `internal/handlers/webhooks.go`
- `internal/audit/audit.go`
- `internal/queue/queue.go`
- `internal/queue/pubsub.go`
- `internal/worker/worker.go`
- `pkg/whatsapp/message.go`
- `pkg/whatsapp/template.go`
- `pkg/whatsapp/flow.go`
- `pkg/whatsapp/webhook.go`
- `frontend/e2e/tests/chatbot/*`
- `frontend/e2e/tests/campaigns/*`
- `frontend/e2e/tests/settings/permissions.spec.ts`
- `frontend/e2e/tests/settings/webhooks.spec.ts`
- `frontend/e2e/tests/settings/audit-logs.spec.ts`

C6 fit:
- **ADAPT / COMPOSE** for Smart WhatsApp and Smart Inbox capability work where a specific Whatomate component is smaller or more complete than a new implementation.
- Do **not** replace the C6 tenant/evidence/payment authority with Whatomate.
- Do **not** copy the whole application merely to obtain WhatsApp features.
- Provider credentials and authoritative commercial/entitlement state remain behind C6 boundaries.

Nuggets requiring targeted follow-up before reuse:
- exact Meta webhook verification and signature handling in source;
- outbound message retry/idempotency behaviour;
- queue durability/recovery;
- AI context storage and provider abstraction;
- agent transfer/team routing;
- campaign rate limits and retry semantics;
- audit event schema and retention.

## 2026-10-02 — LobeHub

Repository: `HloniHypnotiseMe/lobehub`

Status: **SOURCE-INSPECTED / HIGH-VALUE RESEARCH SOURCE**

The fork contains substantially more than the headline "agent workspace" capability. Source/package inspection identified:
- heterogeneous agent runtime and agent gateway machinery;
- MCP integration;
- agent spawn/working-directory and transcript handling;
- context-engine pipeline;
- model runtime/provider abstraction with OpenAI, Anthropic, Google, Azure, Bedrock, Hugging Face, Ollama and Replicate support;
- tool runtime;
- memory/user-memory components;
- agent builder and agent management tools;
- agent groups and group management;
- task/scheduling/project/workspace surfaces;
- knowledge-base tooling;
- browser/web tools;
- Python interpreter and sandbox tooling;
- verification and acceptance tooling;
- self-iteration and skill-maintainer tooling;
- observability/OpenTelemetry and LLM tracing;
- internal `.agents/acceptance` and `.agents/chaos` test/operational infrastructure.

Source evidence inspected includes:
- `packages/model-runtime/package.json`
- `packages/tool-runtime/package.json`
- `packages/heterogeneous-agents/package.json`
- `packages/context-engine/package.json`
- `.agents/acceptance/*`
- `.agents/chaos/*`
- `.agents/scripts/check/*`

C6 fit:
- **ADAPT / COMPOSE / RESEARCH** for the Agent Company execution layer.
- Potentially valuable mechanisms include agent gateway, heterogeneous-agent spawning, context pipelines, transcript/provenance handling, model/provider abstraction, group coordination, acceptance/chaos testing, verification, self-iteration controls and observability.
- C6-Os remains the authority/governance layer. LobeHub-derived runtime mechanisms must not become an independent financial, entitlement, customer-data or production-control plane.

## Registry gap discovered

Before this sweep:
- `repository-registry.yaml` listed `whatomate` and `lobehub`.
- `providers.yaml` did **not** contain provider entries for either.
- `capabilities.yaml` did **not** map their source-level capabilities.

This is a concrete START-HERE failure mode: the universal inventory knew the repositories existed, but the detailed provider/capability layer did not force or preserve their internal nuggets.

## Follow-up status

1. **DONE** — Whatomate and LobeHub registered as detailed providers with risk/permission metadata.
2. **DONE** — source-level capabilities mapped in capabilities.yaml.
3. **ONGOING** — re-inspect source when capability or version changes; this register is a memory aid, not a substitute for source inspection.
4. **ACTIVE RULE** — candidate nuggets remain EXISTS/CANDIDATE until C6-side implementation and evidence promote them to WORKS/VERIFIED/LIVE.


## 2026-10-02 — Second-wave source sweep

### GSD Core
The registered C6 fork GET-SHIT-DONE is an archived redirect. Active source is Open GSD's GSD Core.

Source-level nuggets:
- adversarial assumptions analysis;
- project/codebase/domain research roles;
- integration checker that treats cross-phase wiring as broken until traced;
- goal-backward verifier that distrusts summaries and verifies actual code;
- documentation verification;
- security auditor;
- debugging/session management;
- MemPalace ship-time curation with idempotent diary/KG/tunnel handling;
- explicit test matrices, audit commands and workflow/phase state machinery.

C6 action: **ADAPT / COMPOSE**. GSD Core should be treated as the active source for the existing project-execution capability. Its adversarial verifier/integration-checker patterns are particularly valuable for C6's repository forensics and production-reality checks.

### OpenViking
Source-level inspection exposed a deeper agent context stack:
- virtual-filesystem context database for knowledge, memory and skills;
- typed memory categories including events, entities, preferences, cases, experiences and trajectories;
- experience-memory retrieval for subtasks;
- background subagent manager with concurrency limit and isolated focused prompts;
- sandbox-aware workspace identity;
- context builder combining bootstrap files, memory and skills;
- remote skill loading;
- cron/background execution and outcome evaluation in the bot layer;
- dedicated security tests for gateway/API keys, traversal, sandbox access and restart behaviour.

C6 action: **ADAPT / COMPOSE**. The strongest fit is durable agent experience/trajectory memory, bounded context assembly, subagent execution controls and memory-aware task continuation.

### n8n
Source-level inspection exposed reusable engineering-control nuggets beyond workflow automation:
- repository-native agent review rules for DB migration safety, workflow safety, endpoint protection and credential handling;
- workflow required-check gates and least-privilege permissions;
- path-filter coverage checks;
- credential scope enforcement and secret non-disclosure rules;
- instance AI evaluation cases with schema validation, real-build calibration and durable evaluation suites;
- telemetry registry with typed event schemas, duplicate-event prevention and additive property evolution.

C6 action: **ADAPT / COMPOSE**. These patterns should strengthen C6 CI/review gates, AI evaluation, telemetry and production workflow safety. Do not import n8n's proprietary/fair-code product layer merely to obtain these patterns.

### Goose
Source-level inspection exposed:
- operation/state-machine abstraction with persisted operation notes so replayed pipelines reach the same conclusion;
- explicit yielded/applied/not-applicable operation results;
- conversation turn/error helpers;
- context compaction as a reusable caller-owned input/output contract;
- structured summaries and token estimation;
- MCP memory extension with local-vs-global scope, categories/tags and path validation.

C6 action: **ADAPT / COMPOSE / RESEARCH** for agent state/replay semantics, context compaction and scoped memory. C6 should retain its own authority and evidence semantics.

### Agency-Agents
Source-level inspection exposed useful specialist definitions and testing patterns:
- Agentic Identity & Trust Architect: zero-trust agent identity, scoped delegation, credential lifecycle, tamper-evident evidence and fail-closed authorization;
- Evidence Collector: screenshot + assertion/trace evidence distinction, reproducible issue reporting and explicit untested coverage;
- Data Consolidation Agent: freshness, aggregation and staleness-aware reporting patterns;
- Report Distribution Agent: recipient/territory isolation, per-recipient delivery logging and retry/continue-on-failure behaviour;
- engineering/security/testing specialist agents and installer/orchestration test scripts.

C6 action: **ADAPT / REGISTER** as specialist-agent knowledge and acceptance criteria, not wholesale agent runtime.

### Documenso
Source-level inspection exposed:
- webhook secret verification using constant-time comparison;
- explicit reject/log/do-not-process behaviour on verification failure;
- signing workflow state model;
- signer/approver/viewer/assistant/CC roles;
- parallel vs sequential signing;
- identity verification options;
- sealed completed PDF + audit trail.

C6 action: **ADAPT / RESEARCH** for document-signing workflows, webhook verification and evidence/audit semantics. External provider verification remains required.

### listmonk
Source-level inspection exposed:
- role/permission model;
- event broadcast mechanism;
- bounce/complaint webhook normalization;
- constant-time Basic Auth verification for a provider webhook;
- provider-specific bounce classification and campaign metadata capture.

C6 action: **ADAPT / COMPOSE** for outbound email operations, delivery/bounce handling and webhook evidence patterns; BillionMail remains C6's mail server boundary.


## 2026-10-02 — transcribe-anything

Repository: `HloniHypnotiseMe/transcribe-anything`

Status: **SOURCE-INSPECTED / HIGH-VALUE CAPABILITY SOURCE**

This is not merely a transcription CLI. The fork exposes a reusable local/self-hosted speech-processing capability layer:
- local-file and URL/media ingestion via yt-dlp + audio normalization;
- multiple isolated transcription backends: Whisper, insanely-fast-whisper, WhisperX, SenseVoice, Intel XPU and Apple MLX;
- speaker diarization and `speaker.json` output where supported;
- forced alignment and word-level timestamps;
- subtitle/text/JSON/VTT/SRT artifact generation;
- Python API;
- persistent FastAPI daemon with authenticated HTTP API;
- bounded background job queue and single-worker concurrency control;
- job status, artifact retrieval, artifact ZIP and deletion;
- health/readiness endpoints;
- Prometheus metrics;
- authenticated realtime WebSocket streaming with monotonic revisions, cancellation, busy-session protection and bounded duration;
- optional terminal-job webhooks;
- secret/token redaction in client-visible errors;
- daemon-locked device/token settings and bounded client overrides;
- lazy/eager model prefetch and writable cache handling;
- Docker/Nix/self-host deployment paths;
- extensive unit/API/stream/backend regression tests and CI workflows.

Important source paths inspected:
- `src/transcribe_anything/api.py`
- `src/transcribe_anything/server_app.py`
- `src/transcribe_anything/server_config.py`
- `src/transcribe_anything/cli_serve.py`
- `src/transcribe_anything/stream_backend.py`
- `src/transcribe_anything/whisperx.py`
- `src/transcribe_anything/insane_align.py`
- `src/transcribe_anything/generate_speaker_json.py`
- `tests/test_server_app.py`
- `tests/test_stream_protocol.py`
- `tests/test_api.py`

C6 fit:
- **ADAPT / COMPOSE** for a shared C6 speech/transcription capability used by Smart Inbox, Smart WhatsApp, meeting/call intelligence, document/content processing, agent memory ingestion and future voice products.
- The daemon/API, job lifecycle, streaming protocol, artifact model, redaction, readiness/metrics and isolated-backend pattern are especially reusable architectural nuggets.
- Do not expose this directly as an unauthenticated public service. Tenant identity, authorization, quotas/entitlements, durable business records and product billing must remain C6-controlled.

Known limitation from the source README: the daemon's v1 non-goals include multi-tenant identity, persistent job queue across restarts and multi-GPU scheduling. Those are therefore C6/platform responsibilities if this becomes a shared production capability.

## Capability implication

**YES — we need the capabilities.** The correct action is not to deploy the repository wholesale. Register its reusable speech capabilities and evaluate/adapt the smallest sufficient components into the C6 platform.

## 2026-10-02 — GitAgent

Repository: `HloniHypnotiseMe/gitagent`

Status: **SOURCE-INSPECTED / HIGH-VALUE AGENT EXECUTION SOURCE**

This fork is a C6-owned MIT fork of `open-gitagent/gitagent`. It is more than a CLI: the source implements a git-native agent model where identity, rules, memory, tools and skills live as version-controlled repository artifacts.

Source-level inspection covered:
- `src/agents.ts` — local sub-agent discovery and prompt exposure;
- `src/context.ts` — memory, session summary, recent chat and mood context assembly;
- `src/knowledge.ts` — indexed knowledge with always-load and on-demand documents;
- `src/learning/reinforcement.ts` — skill confidence/outcome tracking and negative-example retention;
- `src/hooks.ts` / `src/sdk-hooks.ts` — lifecycle/tool gating and modification hooks;
- `src/plugins.ts` / `src/plugin-sdk.ts` — plugin-provided tools, hooks, prompts and memory layers;
- `src/mcp/manager.ts` — MCP server discovery, namespacing, timeout, fail-soft startup and cleanup;
- `src/sandbox.ts` — isolated execution boundary;
- `src/schedules.ts` / `src/schedule-runner.ts` — declarative scheduled agent execution;
- `src/session.ts` — local repository sessions and resumable Git-backed work;
- `src/audit.ts` / `src/compliance.ts` — tool-invocation audit and compliance configuration;
- `src/telemetry.ts` — OpenTelemetry agent/tool/model execution tracing;
- `src/sdk.ts` — composition of manifests, tools, plugins, MCP, hooks, sandbox, sessions, cancellation and telemetry;
- `src/tool-loader.ts` — JSON-schema-to-TypeBox conversion and declarative executable tools;
- `test/*` and `src/**/__tests__/*` — tests for MCP, SDK, telemetry, memory, sandbox-memory, skill learning and task tracking.

Concrete reusable nuggets:
- git-native agent definition: `agent.yaml` + `SOUL.md` + `RULES.md` + `memory/`;
- declarative tool manifests with JSON-schema inputs and executable adapters;
- composable skills with scripts;
- lifecycle hooks capable of allow/block/modify decisions;
- plugin manifests capable of adding tools, hooks, prompts and memory layers;
- MCP client with namespaced tool registration, pagination, timeouts, fail-soft connection handling and cleanup;
- local repo mode with session branches and resumable agent work;
- explicit compliance fields including human-in-the-loop/data classification/recordkeeping concepts;
- audit JSONL for tool invocation traces;
- OpenTelemetry spans/metrics for agent sessions, model calls and tool execution;
- scheduled agent runs;
- skill learning with success/failure/partial outcomes, confidence adjustment and capped negative examples;
- bounded context assembly from memory, session summary, recent chat and knowledge;
- sub-agent discovery and delegation.

C6 fit:
- **ADAPT / COMPOSE** for the Agent Company execution layer, repository-native worker definitions, reusable skill/tool packaging, MCP exposure, lifecycle gating, auditable agent sessions, scheduling and learning loops.
- Particularly strong fit with the existing C6 principle that `START-HERE` and agent operating rules should be durable, versioned and visible to every execution agent.
- GitAgent should not become C6's authority plane. C6-Os remains responsible for tenant identity, authorization, entitlement, payment/economic state, production evidence and consequential-action governance.
- Git-backed memory must not automatically become the authoritative C6 memory/evidence store; treat it as an execution artifact/cache unless promoted through C6 evidence rules.
- Sandbox, GitHub PAT/token handling, local-repo writes and automated commits are consequential permissions and require C6 authorization boundaries before production use.

Important provenance:
- Fork license: MIT.
- Fork parent: `open-gitagent/gitagent`.
- Fork snapshot inspected: default branch `main`, source pushed 2026-08-20; immutable production pin not yet recorded.


## 2026-12-09 — FIRESTORM public-web intelligence foundation

Repository: `HloniHypnotiseMe/PROJECT_FIRE`

Status: **EXISTS / DRAFT PR #2 / FOCUSED CI PASS; LIVE CRAWL NOT VERIFIED**

FIRESTORM is an isolated public-web intelligence subsystem under `fire/webintel`. It deliberately keeps PROJECT FIRE as the mission/orchestration/evaluation/memory layer and does not create a competing C6 capability registry.

Source-level nugget sweep and decisions:
- `HloniHypnotiseMe/Scrapling`: inspected README, `pyproject.toml`, `scrapling/fetchers/__init__.py`, `scrapling/fetchers/requests.py`, `scrapling/spiders/engine.py` inventory, spider checkpoint/cache/request/result/robots modules inventory, and LICENSE. Its BSD-3-Clause package offers adaptive selectors, HTTP fetchers, browser fetchers, spider concurrency/checkpoint/cache/robots components. **ADAPT / COMPOSE** through a governed provider adapter after exact pin and runtime/security verification; do not enable stealth fetchers as an evasion default.
- `HloniHypnotiseMe/firecrawl`: inspected README, API package manifest and LICENSE. It exposes search/scrape/crawl/map/batch/interact/agent features and a distributed worker/queue architecture. Its repository LICENSE is AGPL-3.0. **RESEARCH / EXTERNAL SERVICE ADAPTER ONLY** pending a deliberate AGPL/commercial deployment decision; no source was copied into FIRESTORM.
- `HloniHypnotiseMe/crawlee`: inspected README. Useful queue/storage/retry/hooks and HTTP/browser crawler patterns; Apache-2.0 stated in README. **RESEARCH / ADAPT PATTERNS**, not a Python runtime dependency.
- `HloniHypnotiseMe/scrapy`: license inspected (BSD-style); source README retrieval was unavailable during this sweep. **RESEARCH**, not selected as an implementation dependency.
- `browser-use`: inspected README and `pyproject.toml`; AI browser-agent interaction and tool/model integration, MIT license declared in package metadata. **ADAPT** later behind explicit browser permission and per-domain policy; not part of v0.1 execution.
- `C6-Os`: existing canonical capability registry already lists `web_scraping` via Scrapling, browser automation, sandbox execution, security and permission contracts. C6-Os remains the authority for capability promotion and permissions.
- `PROJECT_FIRE`: existing mission kernel, capability search, append-only event memory, Reality Engine and CLI are retained as the orchestration/evidence path.

Implemented in PROJECT_FIRE draft PR #2, branch `feat/firestorm-web-intelligence`, latest commit `8722cf14ee2548f7d9435bb4d4ec57d0f2f735a7`:
- bounded same-host breadth-first crawl with max-page budgets counting failed fetches as well as successful pages;
- robots.txt checks, per-host delay, page/depth/timeout/response-size limits;
- HTTP(S), public-IP, redirect and cross-host redirect guards;
- dependency-free HTML extraction for metadata, headings, links, text and JSON-LD;
- JSONL output and `fire webintel` CLI integration;
- optional Scrapling CSS-selector adapter for already-fetched HTML (pinned optional package `scrapling==0.4.15`); network policy remains in FIRESTORM;
- optional SQLite persistence and FTS5 full-text search (`fire websearch`), with LIKE fallback when FTS5 is unavailable;
- focused GitHub Actions unit workflow passed.

Remaining gates: live public-site crawl tests, DNS-rebinding hardening, Scrapling fetcher/spider integration, provider adapter pins, durable distributed queue/storage, richer structured extraction schemas, browser-rendered pages, distributed workers, performance/load tests, deployment and production health. No claim of LIVE or production readiness is made.

License/provenance: no upstream implementation code is copied. FIRESTORM v0.1 is new PROJECT FIRE code; upstream integrations remain adapters/dependencies subject to exact immutable pinning and their licenses.


## 2026-12-09 — Extended FIRESTORM provider sweep

Additional C6-owned repository nuggets inspected after the initial FIRESTORM baseline:

- `HloniHypnotiseMe/crawl4ai`: README, `pyproject.toml`, `crawl4ai/async_webcrawler.py`, `crawl4ai/async_dispatcher.py` and source inventory for `async_database.py`, `adaptive_crawler.py`, `antibot_detector.py`. Concrete capabilities: async browser crawler lifecycle, single/many URL execution, cache, markdown/extraction strategies, deep crawling, URL seeding, domain mapping, memory-adaptive dispatch and per-domain exponential backoff. Apache-2.0, but the manifest brings a large Playwright/Patchright/stealth/LLM/data dependency stack. **RESEARCH / ADAPT AFTER SECURITY REVIEW**, not selected for v0.1.
- `HloniHypnotiseMe/stagehand`: README, workspace manifest and Python SDK README. Concrete nuggets: async browser lifecycle, act/observe, deterministic Playwright-style locators, Pydantic-model extraction, iframe/shadow-DOM handling, and network-level security. MIT. **PREFERRED CANDIDATE** for a separate, permissioned JS/browser adapter; not activated yet.
- `HloniHypnotiseMe/Scrapegraph-ai`: README, MIT LICENSE and `scrapegraphai/graphs/base_graph.py`. Concrete nugget: directed node/edge execution graph, configurable entry point, conditional nodes and LLM callback manager for schema-oriented extraction. **ADAPT / COMPOSE** after prompt-injection, cost, schema-validation and evidence-linking controls.
- `HloniHypnotiseMe/deepcrawl`: README, root/package manifests and worker-v0 manifest. Concrete nuggets: Cloudflare Worker API, Puppeteer, HTML parsing, Markdown conversion, rate limiting, Redis, D1 and hierarchical link-tree context. README explicitly warns against production use during rapid development. **RESEARCH ONLY** until stable release and security review.
- `HloniHypnotiseMe/ArchiveBox`: README, `pyproject.toml` and `archivebox/core/models.py`. Concrete nuggets: crawl/snapshot models, plugin discovery, worker queues, self-hosted preservation, HTML/PDF/WARC/SQLite output. MIT; inspected branch requires Python >=3.13. **OPTIONAL ARCHIVE SINK**, separate service; do not import its full Django application into FIRE.
- `HloniHypnotiseMe/wayback-machine-scraper`: README, setup.py and `wayback_machine_scraper/mirror_spider.py`. Concrete nugget: Scrapy middleware-based retrieval of historical Wayback snapshots with timestamped content. ISC. **ADAPT** for historical evidence ingestion as a separate source; never treat archive snapshots as current live data.
- `HloniHypnotiseMe/Agent-Reach`: README, `pyproject.toml`, `agent_reach/core.py`, config/doctor and backend inventory. It is primarily an installer/health-check layer for upstream platform tools (search, social, video, browser/cookie integrations), not a unified scraper runtime. MIT. Cookie/session and platform-specific connectors require explicit authorization and secret isolation. **RESEARCH / SELECTIVE TOOL DISCOVERY**, not a core dependency.
- `HloniHypnotiseMe/apify-mcp-server`: README and package manifest. Dynamic actor discovery, actor input schemas, execution and structured dataset results; marketplace model. **OPTIONAL CONNECTOR** with actor provenance, pricing and data-use policy checks.
- `HloniHypnotiseMe/firecrawl-mcp-server`: README and package manifest. Search, scrape, map, crawl, browser interaction, monitor and research tools. MCP package declares MIT but depends on the Firecrawl package; core Firecrawl repo is AGPL-3.0. **EXTERNAL ADAPTER ONLY** until dependency-license obligations are deliberately accepted.
- `HloniHypnotiseMe/brightdata-mcp`, `serpapi-mcp`, `exa-mcp-server`: README review shows hosted search/extraction/browser services with credentials, quotas and usage cost. **OPTIONAL PROVIDER ADAPTERS**, never assumed free or default.
- `HloniHypnotiseMe/open-seo` and `seo-audit-skill`: README and package manifest review shows keyword/rank/backlink/site-audit workflows and SEOmator's 332-rule technical audit, JS rendering, CWV and AI/GEO checks. Existing `open-seo-mcp-skills` already provides SEO skill workflows. **REUSE SELECTED AUDIT RULES / SKILLS**, account for DataForSEO costs and do not rebuild the SEO product.
- `HloniHypnotiseMe/Antibot-Detector`: README review shows DOM/network/payload/fingerprint detection for Cloudflare, Akamai, DataDome and CAPTCHA presence. **DIAGNOSTICS ONLY**: use block detection to stop/escalate, not to evade.
- `HloniHypnotiseMe/camofox-browser`, `CloakBrowser`, `camoufox`: anti-detection/fingerprint manipulation focus. **NOT ENABLED** in FIRESTORM; no stealth or access-control bypass path is authorized.

The full provider decision matrix and phased plan is documented in `PROJECT_FIRE/docs/FIRESTORM-PROVIDERS.md` on draft PR #2. Current FIRESTORM latest commit: `8722cf14ee2548f7d9435bb4d4ec57d0f2f735a7`. The crawl-budget regression test and full focused CI workflow pass. Focused unit CI remains successful; live crawling and production provider activation remain unverified.
