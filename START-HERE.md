# C6 START HERE

This is the canonical C6 governance entry point. For work inside another C6 product or service repository, read that target repository's root `START-HERE.md` first, then consult this file. For work inside C6-Os, this is the target repository's local entry point.


## Repository-local START-HERE requirement

When entering a C6 product or service repository, read that repository's root `START-HERE.md` first. It contains the project-specific purpose, boundaries, architecture, safe working procedure, verification requirements and current state. Do not require an agent to enter C6-Os merely to discover how the target project works.

Then consult this C6-Os START-HERE and the relevant canonical registries/contracts before implementation. For work inside C6-Os itself, this file is the target repository's local entry point.

Every C6-owned or actively maintained product/service repository must have its own project-specific root `START-HERE.md`. If one is missing, inspect the target repository's README and actual state, then add the local entry point as a scoped documentation deliverable before material implementation work. Do not blindly copy another project's instructions.

Standard: [Repository START-HERE Standard](docs/REPOSITORY-START-HERE-STANDARD.md)  
Template: [Project START-HERE Template](templates/START-HERE.template.md)

## 1. Understand the task

Determine:

- objective;
- repository/product;
- requested capability;
- expected deliverable;
- evidence required to call the work complete.

## 2. Check what C6 has already built

Before designing or implementing anything, read:

- `knowledge/WHAT-WE-ALREADY-BUILT.md` — human-readable existing-capability index;
- `knowledge/ALREADY-BUILT.yaml` — machine-readable duplicate-prevention index;
- `knowledge/LESSONS-LEARNED.md` — prior discoveries, failures and anti-patterns;
- `knowledge/DECISIONS.md` — durable architecture and operating decisions.

**Do not rebuild a capability merely because it is not in the current target repository.** Search the C6 estate first.

## Department views: human vs machine taxonomy

C6 uses two views over one capability registry:

- **Machine view:** the precise Universal Arsenal categories in `agent-arsenal/universal/repository-registry.yaml`. Agents, resolver logic, adapters, and workflows use these categories.
- **Human view:** the seven department presentation layer in `agent-arsenal/registry/departments.yaml`. Prospects, customers, website surfaces, and audit reports use department names.
- **Do not collapse the Universal Arsenal taxonomy to seven departments.**
- **Do not expose the raw 37-category Arsenal taxonomy as the default customer-facing vocabulary.**
- **Categories may map to multiple departments; the department mapping is a presentation/operating view, not a routing replacement.**
## 3. Inspect before building

Do not invent a solution before checking the C6 Arsenal.

Read:

- `agent-arsenal/registry/capabilities.yaml`
- `agent-arsenal/registry/providers.yaml`
- `agent-arsenal/registry/agents.yaml`
- `agent-arsenal/registry/resources.yaml`
- relevant skills;
- relevant workflows;
- relevant product/repository manifests.

## 3A. Repository Nugget Sweep — mandatory, not optional

The Arsenal registry is an index. It is **not** a substitute for inspecting the repositories themselves. A repository can contain valuable capabilities that are invisible at provider/category level.

For every material build, perform a **source-level nugget sweep** on the target repository and the most relevant registered providers before deciding what to build.

Inspect, where present:
- README and product documentation;
- package/module manifests and dependency graphs;
- `docs/`, examples, demos and configuration;
- source entry points, adapters, handlers, services and workers;
- tests, E2E tests, fixtures and test helpers;
- migrations, schemas and data models;
- API/webhook contracts;
- queues, retry, timeout, idempotency and background workers;
- auth, roles, permissions and audit logging;
- CI/CD workflows and operational scripts;
- `.agents/`, agent instructions, acceptance/chaos tests and internal developer tooling;
- feature flags, experimental paths and legacy compatibility layers.

Search by the **job/capability**, not only by repository name. Search terms should include synonyms, implementation names, API routes, event names, data models, provider names and likely failure-path terms.

For each useful nugget capture:
- `REPO`
- `PATH / COMPONENT`
- `CAPABILITY`
- `WHAT IT ACTUALLY DOES`
- `INTEGRATION POINT`
- `DEPENDENCIES`
- `PERMISSIONS / RISK`
- `VERIFICATION EVIDENCE`
- `C6 FIT`
- `ACTION: REUSE / ADAPT / COMPOSE / REGISTER / REJECT / RESEARCH`

**Do not stop at the README. Do not stop at a package manifest. Do not assume a registered provider exposes only the capability named in the registry.**

A provider may contain several independent reusable nuggets. Conversely, a README claim may have no implementation evidence. Source evidence wins.

### Nugget triangulation rule

When a useful capability is discovered in one repository:
1. search C6-Os registries for it;
2. search the C6 estate for an existing implementation;
3. inspect the candidate source component;
4. compare with at least one relevant alternative when the capability is material;
5. choose the smallest sufficient component;
6. register the durable discovery so the next agent does not rediscover it.

**Example:** a WhatsApp provider is not merely "WhatsApp". Its nuggets may include multi-tenancy, role/permission isolation, templates, campaigns, chatbot flows, AI contexts, WebSocket chat, agent transfer, audit logs, queues/workers, webhook management, E2E fixtures and analytics. Only the needed nuggets should be extracted.

**Failure mode this gate prevents:** `registry says provider exists -> agent uses only the headline capability -> hidden reusable implementation remains undiscovered -> C6 rebuilds it elsewhere`.
## 4. Resolve capability

Use the Arsenal resolver/router.

Prefer an existing confirmed capability over new implementation.

## 5. Benchmark external/open-source specialists

For specialist-agent work, benchmark:

- `msitarzewski/agency-agents`
- other registered upstream providers

Do not copy a whole repository when only a capability is required.

Classify each useful capability:

- REUSE
- ADAPT
- NEW
- DUPLICATE
- OUT-OF-SCOPE
- RESEARCH

## 6. Select the execution layer

Use the smallest sufficient layer:

```
SKILL       = reusable capability/procedure
AGENT       = specialist execution identity
WORKFLOW    = ordered multi-step execution
TEAM        = multiple specialists coordinated
PROVIDER    = implementation/source supplying capability
```

Do not create an agent when a skill is sufficient.

Do not create a skill when an existing provider already supplies the capability.

## 7. Execute with minimum permissions

Follow provider/runtime risk and permission metadata.

## 8. Verify

A task is not complete because an agent produced text or changed files.

Require appropriate evidence:

- tests;
- build;
- deployment checks;
- endpoint checks;
- screenshots where relevant;
- logs;
- external confirmation;
- source/repository evidence.

## 9. Register the result

Promote reusable capability knowledge back into the appropriate C6 registry, skill, workflow, agent, evidence contract, and `knowledge/ALREADY-BUILT.yaml` / `knowledge/WHAT-WE-ALREADY-BUILT.md` entry.

## 10. Never reinvent silently

If an existing capability was available but not used, record why.

If a new capability is created, record it in the build-memory files and record:

- why existing capability was insufficient;
- source/provenance;
- permissions;
- dependencies;
- verification;
- maintenance owner/path.

## 11. Build products that can operate like companies

C6 products should be treated as businesses with an embedded digital workforce, not merely software with a chatbot.

When the product requires ongoing business work, map the operating company before adding AI features:

- business outcome;
- customer journey;
- business functions/jobs;
- responsible human or agent;
- systems/providers used;
- permissions and approval boundaries;
- workflow/state transitions;
- evidence required for each material claim or action;
- exception/handoff path;
- measurable business win.

Prefer the smallest sufficient operating layer:

PRODUCT
  -> COMPANY OPERATING MODEL
  -> BUSINESS FUNCTION
  -> CAPABILITY
  -> SKILL / AGENT / WORKFLOW / TEAM
  -> PROVIDER / SYSTEM
  -> EVIDENCE
  -> WIN

Agents are workers, not decoration. A product agent must have a defined job, trigger, inputs, outputs, permissions, handoffs, success criteria, and evidence contract.

Do not add an agent merely because an AI feature sounds useful. First determine whether the job belongs in an existing skill, specialist, workflow, team, or provider.

Human approvals remain mandatory wherever policy, financial, legal, security, safety, or other configured risk controls require them.

## 12. Continuous Gap Intelligence

Before building, while building, and before declaring the work complete, perform a **missing/overlooked sweep**.

For every material claim or capability, map:

**CLAIM → CAPABILITY → AUTHORITY → DEPENDENCIES → EXECUTION PATH → EVIDENCE → FAILURE/RECOVERY → SECURITY BOUNDARY → OWNER → OBSERVABILITY → LIFECYCLE STATE**

Explicitly check for:

- code that exists but is not connected at runtime;
- UI claims that backend/provider evidence cannot prove;
- legacy or duplicate runtimes/integrations;
- payment paths that bypass the authoritative payment boundary;
- webhooks/callbacks without authentication, idempotency or persistence;
- data writes without tenant isolation, recovery or audit;
- agents with permissions exceeding their job;
- secrets crossing browser/log/report boundaries;
- customer journeys that stop at a button, form or payment instruction;
- failure, retry, timeout, duplicate and out-of-order event paths;
- infrastructure/configuration that is named but not exercised;
- monitoring, alerting, backup and restore gaps;
- manual steps silently counted as complete;
- external registrations/licences/compliance claims without external evidence;
- contradictions against approved architecture or prior decisions.

Ask the hidden-gap questions:

1. What did we assume exists but never verify?
2. What exists in code but is not connected?
3. What works only on the happy path?
4. What claim exceeds its evidence?
5. What legacy path can still execute?
6. What happens if the provider disagrees with local state?
7. What happens after restart, duplicate delivery or partial failure?
8. What customer action has no fulfilment path?
9. What can break without an alert?
10. What evidence would convince a skeptical third party?

Classify findings as **CRITICAL / HIGH / MEDIUM / LOW / HUMAN / UNKNOWN**. Never silently convert UNKNOWN, SKIPPED or HUMAN into PASS.

Every major checkpoint reports:

**BUILT / PROVEN / MISSING / OVERLOOKED / BLOCKED / NEXT WIN**

Use the smallest sufficient fix. Do not expand scope merely because a possible enhancement was discovered; surface it and preserve the current objective.

## 13. Definition of done

DONE means:

CAPABILITY RESOLVED
+ IMPLEMENTATION COMPLETE
+ VERIFICATION PASSED
+ EVIDENCE CAPTURED
+ REUSABLE KNOWLEDGE REGISTERED


## 14. Commercial capability claims and entitlement execution

For C6 customer-facing products and solutions, never treat catalogue presence, pricing, a payment link, or UI as proof that the purchased capability can actually execute.

Before exposing or selling a standalone solution, verify the chain:

CLAIM -> SOLUTION CATALOGUE -> EXECUTION CONTRACT -> ACTIVE ENTITLEMENT -> CAPACITY RESERVATION -> REAL PROVIDER/SYSTEM ACTION -> COMPLETION -> CUSTOMER EVIDENCE

Capacity must be consumed only when the authoritative execution boundary accepts the action. Failed provider actions must not consume completed capacity. Purchases, renewals and top-ups must remain isolated by exact purchase/entitlement so capacity cannot leak between grants.

For the C6 Smart Solutions marketplace:
- keep package pricing separate from individual solution pricing;
- use the existing RemotePay/payment boundary rather than creating parallel payment paths;
- mark a solution EXECUTABLE only when a real execution path exists and its boundary is verified;
- mark missing provider/runtime capability NOT_IMPLEMENTED rather than simulating it;
- distinguish EXISTS / WORKS / VERIFIED / LIVE at every checkpoint;
- preserve evidence for reservations, successful execution and failures;
- after every execution wave, update the C6 build-memory registry so future agents do not rebuild the same capability.

Current verified standalone execution wave status is maintained in C6-Os knowledge, not only in chat. The latest application waves made Smart Income, Smart Retention, Smart Funnel executable and routed Smart WhatsApp outbound execution through the C6-registered Whatomate provider. Smart Inbox now has a verified tenant execution core plus inbound provider adapters for BillionMail email, WhatsApp Cloud, Facebook Messenger and Instagram DM, but remains PROVIDER_REQUIRED until live credentials, external webhook registration and real received-message evidence are proven. Smart Reputation and Smart Ads remain NOT_IMPLEMENTED. Remaining gaps must be resolved by capability evidence, not by changing labels.

## 15. Wave completion and memory-update gate

Every material build wave must finish with all four actions:
1. BUILT — implementation merged or otherwise recorded.
2. PROVEN — tests/build/runtime evidence captured at the level actually available.
3. REGISTERED — reusable capability and current status added to knowledge/WHAT-WE-ALREADY-BUILT.md and knowledge/ALREADY-BUILT.yaml.
4. LESSON/DECISION — any new anti-pattern, boundary, provider dependency, or durable architecture decision added to knowledge/LESSONS-LEARNED.md or knowledge/DECISIONS.md.

If the implementation repository and C6-Os disagree, reconcile the C6-Os memory rather than allowing agents to work from stale chat context.

A wave is not memory-complete until C6-Os has been updated.

## GitAgent execution layer — mandatory admission boundary

When a GitAgent-style repository is used as an agent execution source, treat it as an execution artifact, not an authority plane.

Before admission, run:

```bash
node agent-arsenal/runtime/admit-gitagent.mjs /path/to/agent-repo
```

The bundle must declare identity, rules, duties, runtime/risk, C6 capability, permissions, evidence contract and provenance. GitAgent mechanisms such as memory, tools, plugins, MCP, scheduling, Git sessions and learning may be reused, but they never grant tenant, entitlement, payment, production-credential or unrestricted infrastructure authority. Those remain C6-governed.

Admission status is structural only: READY is not WORKS, VERIFIED or LIVE. Runtime evidence must still be captured through the normal C6 evidence ladder.


## 16. Final 19-gap control gate

Before declaring C6 production-ready, reconcile `agent-arsenal/registry/final-gap-registry.yaml`.

Structural controls now include:
- `agent-arsenal/runtime/validate-claim-evidence.mjs`
- `agent-arsenal/runtime/validate-provider-pins.mjs`

These controls prevent silent claim/evidence drift and identify registered production VPS providers without immutable pins.

The final gap register distinguishes:
- CLOSED = repository/control-plane work complete;
- BLOCKED_EXTERNAL = requires real provider/account/runtime evidence;
- PARTIAL = implementation exists but production contract remains incomplete;
- NOT_IMPLEMENTED = capability has not been built and must not be sold as executable.

**Never promote a CLOSED structural control to LIVE without direct production evidence.**



---

## 17. C6 Agent Estate — canonical repository grouping

This section is the working map for finding, reusing and connecting agent capabilities across the C6 GitHub estate. It is a routing guide, **not a claim that every listed repository or agent is running in production**.

### 17.1 The architecture: one governed workforce, multiple capability sources

Use this logical separation:

```text
C6 HUMAN AUTHORITY / BOARD
          |
          v
C6 SaaS Core
(identity, tenant boundary, authorization, entitlements,
 agent register, evaluation, evidence and audit authority)
          |
          v
C6-Os — CANONICAL AGENT CONTROL PLANE
(Agent Arsenal, capability/provider registries, policies,
 specialist contracts, workforce catalogue, extraction rules)
          |
          +-------------------------------+
          |                               |
          v                               v
C6Group.AiOS                         PROJECT FIRE
(Mission Control,                    (mission parsing,
workforce adapters,                  capability search,
Win Ledger, bounded                  lazy team assembly,
execution/evidence)                  workflow/evaluation patterns)
          |                               |
          +---------------+---------------+
                          |
                          v
                 APPROVED EXECUTION
                 AND INTEGRATION LAYERS
           +--------------+-------------------+
           |              |                   |
           v              v                   v
      CRM agent       n8n / DIESEL        Approved specialist
      runtime         workflow engines    and tool providers
           |              |                   |
           +--------------+-------------------+
                          |
                          v
                 PRODUCT / CUSTOMER SYSTEMS
          C6 Website, CRM, Mail, RemotePay,
          Ubernie and other approved products
                          |
                          v
              TASK EVIDENCE / PERFORMANCE /
                  WIN LEDGER / AUDIT
```

**Authority rule:** C6-Os discovers and governs capabilities; it does not replace the SaaS Core authorization boundary. C6Group.AiOS is an existing Mission Control/runtime surface, not a second registry. PROJECT FIRE is a mission/team-assembly capability source, not a replacement authority plane. Product repositories consume approved capabilities through explicit contracts.

### 17.2 Repository groups and what each is for

| Group | Repository / source | Primary responsibility | Reuse decision |
|---|---|---|---|
| Canonical governance | [C6-Os](https://github.com/HloniHypnotiseMe/C6-Os) | Agent Arsenal, provider/capability registries, C6 workforce definitions, specialist contracts, permissions, evidence and extraction governance | **Canonical** for C6 capability discovery and reusable agent governance |
| Mission Control / runtime | [C6Group.AiOS](https://github.com/HloniHypnotiseMe/C6Group.AiOS) | Existing Mission Control, external workforce adapter contract, Win Engine, bounded Win Executor and evidence progression | Extend the existing runtime; do not create another control room |
| Mission and team assembly | [PROJECT_FIRE](https://github.com/HloniHypnotiseMe/PROJECT_FIRE) | Agent-library indexing, capability search, mission parsing, lazy team materialization, workflow and GO/REVISE/NO-GO evaluation | Reuse focused search, mission and evaluation patterns after tests and dependency review |
| General-purpose AI OS | [Agent-OS](https://github.com/HloniHypnotiseMe/Agent-OS) | JARVIS interface, broad agent examples, skills, memory, tools and workflow concepts | Reference/extraction source; **not an automatic production execution authority** |
| Specialist library | [Agency-Agents](https://github.com/msitarzewski/agency-agents) and C6's controlled copy | Role-specific specialist definitions and team patterns | Select only the required specialist; preserve source and licence provenance; adapt to C6 contracts |
| Customer product surface | [C6-Group-Final-Website](https://github.com/HloniHypnotiseMe/C6-Group-Final-Website) | Public business experience, product catalogue, customer dashboard, website agent manifest and current lightweight orchestrator | Product integration surface; do not make its prompt YAML a second workforce registry |
| CRM intelligence/runtime | C6-controlled `crm` repository (see repository registry) | CRM-specific agent task execution and customer/sales workflows | Use for CRM-owned intelligence; inspect current branch, task contract, bridge and deployment before connecting |
| Workflow automation | C6-controlled `n8n`, `n8n-workflows`, and [DIESEL CONNECT](https://github.com/HloniHypnotiseMe/diesel-connect) | Event-driven workflows, integrations, schedules and repeatable automation | Workflow execution layer; not a substitute for agent identity, authorization or performance governance |
| Memory/context providers | OpenViking, Context-Hub and approved Goose/context capabilities in the Arsenal | Retrieval, context and agent memory patterns | Provider capabilities only; check tenant scoping, retention and permissions before use |
| Specialist execution providers | ClawTeam, MetaGPT, CrewAI examples, Goose, OpenSandbox, Page-Agent, HeadlessX and other registered providers | Multi-agent coordination, coding, browser and sandbox execution | Registered does not mean installed, pinned, secure, healthy or production-ready |

### 17.3 Existing C6 workforce assets already found

The canonical C6 workforce registry is `agent-arsenal/registry/c6-ai-workforce.yaml`. It defines C6 Group's company hierarchy and specialist roles across executive, strategy, operations, finance, sales, marketing, product, technology, customer success and risk/compliance.

Treat those entries as **role and workforce catalogue records**, not proof of execution. A role becomes an admitted AI Staff member only after its definition, provider, routing, permissions, runtime, evaluation and evidence requirements have been verified.

C6 already has five documented Agency-Agents extractions in `agent-arsenal/workforce/c6-group/AGENCY-EXTRACTION-MANIFEST.yaml`:

- SEO Analyst
- Content Manager
- Social Manager
- Outbound Strategist
- Growth Experimenter

The manifest explicitly records that these adapted definitions exist but their runtime execution has not yet been exercised. Do not sell them as fully operational employees until that gate is passed.

C6 also has three governed internal specialist definitions in `agent-arsenal/registry/specialist-agents.yaml`:

- Repository Drift Forensics
- Workflow Architect
- Evidence QA

Their contracts define triggers, skills, deliverables, permissions, evidence and handoffs. A registry lifecycle label such as `active` must still be checked against executable routing and runtime evidence.

### 17.4 Important implementation findings and boundaries

**C6Group.AiOS**
- `mission_control/workforce.py` defines explicit external worker registration and adapter execution.
- `win_engine.py` records objectives, evidence, outcomes and next wins in a persistent Win Ledger.
- `win_executor.py` permits only a small set of explicitly registered internal actions and requires idempotency keys.
- These are useful existing components to extend. Inspect their tests, persistence and actual runtime wiring before claiming end-to-end workforce execution.

**PROJECT FIRE**
- `fire/registry.py` parses Markdown agent definitions into a searchable registry and supports lazy/on-demand selection.
- Its README describes a mission-to-team-to-workflow-to-evaluation path and a test suite.
- Reuse the search and selection pattern where it improves C6 routing. Run the actual tests and inspect the exact agent-library source before treating its agent count, coverage or runtime claims as verified.

**Agent-OS**
- The README describes JARVIS, specialist agents, memory and workflows, but its own architecture document lists important layers as next implementation priorities.
- `tools/tool_registry.py` labels code execution as simulated, includes placeholder web-search results, and writes files directly. Its dangerous-tool flag currently prints a warning rather than enforcing a security boundary.
- Therefore, do not connect its generic tool registry to customer data, production credentials or consequential actions without a separate security and execution review. Use its prompts and skills as source material only after capability-level inspection.

**Website orchestrator**
- `orchestrator/agents.yaml` currently defines seven simple prompt roles: business audit, content, SEO, support, sales, voice receptionist and WhatsApp receptionist.
- `orchestrator/main.py` loads those definitions and forwards prompts to Ollama through a FastAPI `/run` endpoint.
- The inspected bridge does not itself demonstrate tenant authorization, per-agent permissions, tool contracts, task ownership, performance records or customer-level audit. The Dockerfile binds the service to `0.0.0.0`; do not expose it as a customer-facing AI Staff runtime until authentication, tenant isolation, network controls, rate limits, audit and approval boundaries are implemented and verified.
- The website's `app/public/agent-manifest.json` currently marks agent readiness as `EXISTS`. It allows discovery, comparison, information requests and human review as supported actions; lead creation, quote requests and checkout require runtime verification, and checkout requires scoped authorization.

**CRM and automation**
- The repository registry identifies the CRM as a controlled fork with a dedicated agent execution layer. Keep CRM intelligence in that agent layer; do not move it into the API or create a parallel C6 website agent runtime.
- n8n and DIESEL CONNECT coordinate workflows and integrations. Their workflow credentials and action permissions must remain scoped; workflow existence is not proof that a customer journey completes.

### 17.5 The AI Staff product model

C6 AI Staff must be built as a governed digital workforce, not a gallery of names and avatars.

Keep these concepts separate:

1. **Persona** — customer-facing identity, name, voice, role and professional presentation.
2. **Job contract** — mission, responsibilities, inputs, outputs, KPIs, targets, review period, minimum sample size, evidence source and escalation rules.
3. **Agent definition** — executable instructions, skills, workflow, model/provider requirements and version.
4. **Runtime assignment** — customer/tenant, permitted tools, data scope, capacity, schedule and authorization.
5. **Performance record** — assigned tasks, outcomes, evidence, quality, latency, cost, exceptions, customer feedback and human overrides.
6. **Employment lifecycle** — candidate, admission, probation, active, performance watch, improvement plan, restricted, suspended, retired or replaced.

The target chain is:

```text
AI STAFF CATALOGUE
  -> PERSONA + JOB CONTRACT
  -> C6 AGENT / SKILL / WORKFLOW
  -> APPROVED PROVIDER + RUNTIME
  -> TENANT / ENTITLEMENT / AUTHORIZATION
  -> TASK EXECUTION
  -> EVIDENCE + KPI LEDGER
  -> REVIEW / IMPROVEMENT / LIFECYCLE DECISION
```

Every KPI must define its calculation, target, measurement window, minimum sample size, source of truth and whether the agent can control the outcome. Measure controllable execution and quality separately from external outcomes such as a prospect choosing not to buy. Do not dismiss an agent solely because external revenue is low.

Immediate suspension is required for hard-stop events such as unauthorized consequential actions, falsified evidence, fabricated payment status or material security-boundary violations, regardless of its aggregate score. Customer-facing financial, legal, security and other consequential actions remain subject to the human approval and C6 SaaS Core authorization rules.

### 17.6 Repository selection and handoff rules

For any agent-related task:

1. Start here and inspect the target repository's current branch/HEAD and local instructions.
2. Resolve the business job/capability in the C6 Arsenal; inspect providers, permissions, runtime and pin status.
3. Search the grouped repositories above for existing implementations, skills, agent definitions, workflows and tests.
4. Choose the smallest sufficient component. Do not merge repositories or duplicate registries.
5. Route identity, tenant, entitlements, authorization, evaluation and audit through C6 SaaS Core contracts.
6. Use C6Group.AiOS Mission Control/Win Ledger where its existing interfaces fit; use workflow engines for bounded automation; use specialist libraries for role definitions.
7. Record source, version, licence, dependencies, adaptation and excluded components for every extraction.
8. Test the real integration path, including denied permissions, duplicate tasks, retries, timeouts, provider failures and human escalation.
9. Register reusable discoveries and evidence in C6-Os knowledge and workforce records.

**Do not build a second agent marketplace, second agent registry, second Mission Control, or a new workforce runtime inside the website simply because an existing component is not yet connected.**

### 17.7 Current estate status — evidence-based

| Capability | Repository evidence | Status to use |
|---|---|---|
| C6 agent catalogue and capability/provider registries | C6-Os registry files present | EXISTS |
| C6 Group role catalogue | `c6-ai-workforce.yaml` present | EXISTS |
| Five Agency specialist adaptations | Extraction manifest and definitions present; runtime not exercised per manifest | EXISTS |
| Three C6 governance specialists | Specialist contracts present; route/runtime must be checked | EXISTS / execution unproven |
| Mission Control workforce adapter and Win Ledger | C6Group.AiOS source files present | EXISTS; verify runtime wiring |
| PROJECT FIRE search and mission assembly | Source and README present | EXISTS; run tests before relying on it |
| Agent-OS JARVIS and broad agent system | Source and README present; some tools explicitly simulated/placeholders | EXISTS; not production-certified |
| Website seven prompt agents and Ollama bridge | YAML and FastAPI source present | EXISTS; not customer-ready AI Staff proof |
| CRM agent execution | Registered controlled-fork capability | Inspect current branch and prove task dispatch before claiming |
| Provider/runtime health and production readiness | Not established by these repository reads | UNKNOWN until directly verified |

### 17.8 The next consolidation sequence

Do this in order; do not begin by rewriting every agent:

1. **Canonical source reconciliation:** confirm the authoritative C6-Os checkout and compare duplicate local trees before editing either.
2. **Agent inventory:** build a source-linked inventory of each agent, skill, workflow, provider, runtime, tests, permissions and evidence.
3. **Runtime map:** prove which definitions route into C6Group.AiOS, CRM, PROJECT FIRE, website bridge or n8n today.
4. **Admission gate:** validate identity, tenant scope, tools, permissions, provenance, runtime and evidence before an agent is sellable.
5. **AI Staff contracts:** add job descriptions, fair KPIs, targets, probation/review rules and suspension/retirement policy.
6. **Product integration:** expose only admitted staff and verified actions in the C6 website and customer workspaces.
7. **Performance loop:** capture task evidence and cost/value, review against fair benchmarks, then improve, restrict, suspend or replace.

**Consolidation definition of done:** one canonical capability catalogue; one authoritative identity/authorization boundary; clearly assigned execution runtimes; no duplicate workforce registries; every sellable AI Staff member has a job contract, permission boundary, reproducible task evidence and measurable performance record.


## Payment architecture and repository-wide invariants

C6-Os is the canonical governance and capability-contract source; it is not a payment processor, provider adapter, settlement system or authoritative payment ledger. Each product/service repository must document its own payment responsibility and must not create a competing payment truth.

### Cross-repository payment rules

1. **One payment authority per integration:** where RemotePay is the approved provider boundary, RemotePay's verified ledger is payment truth. Product databases and C6 SaaS Core may keep intents/mirrors/evidence but cannot override provider truth.
2. **Server-side trust:** no browser, redirect, screenshot, client callback, customer assertion or AI agent may mark an order paid. Provider credentials stay server-side.
3. **Authoritative pricing:** calculate prices, discounts, fees and currency in the owning product's trusted server-side catalogue. Use positive integer minor units and an explicitly supported ISO currency. Never trust client totals.
4. **Idempotency:** bind stable request identities to immutable request fingerprints. Exact retries reuse the same key; changed payloads conflict; uncertain outcomes require reconciliation, not a new checkout.
5. **Fail closed:** do not fulfil, activate entitlements, release capacity or report revenue as paid until authenticated provider evidence is matched to the exact order, amount, currency, merchant and brand.
6. **Webhook trust:** event IDs provide replay protection, not sender authentication. Verify the provider's documented signature/authentication contract at the actual trust boundary. Do not invent provider headers or signature schemes.
7. **Monotonic state:** verified PAID cannot regress from stale or out-of-order events. Refunds, reversals, chargebacks and settlement are distinct, evidence-backed transitions.
8. **Reconciliation:** every uncertain provider outcome must remain visible and recoverable. Record source evidence, operator/action, before/after state and reason for manual repair.
9. **Atomic activation:** product-specific subscription/entitlement/fulfilment activation must be idempotent, audited and tied to the verified payment identity. Payment truth and fulfilment truth remain separate.
10. **Manual EFT:** if approved, use a unique reference and authorised verification against actual bank records. A screenshot is not proof; customers cannot self-confirm payment.
11. **Proof standard:** tests, mocks, payment URLs and redirects prove neither a live provider account nor settlement. A LIVE claim requires controlled external transaction evidence and end-to-end product fulfilment proof.
12. **Change control:** payment code, migrations, provider credentials, webhooks and production configuration require scoped review, tests, backups/rollback and the repository's release approval boundary.

Every product/service repository that creates, routes, verifies or fulfils payments must add a repository-specific section to its own root `START-HERE.md`: identify what that repository owns, the upstream payment authority, its trust boundary, idempotency/reconciliation contract, activation/fulfilment rule, tests and live verification gate. Do not copy one generic START-HERE across repositories or claim that a shared document substitutes for local instructions.

