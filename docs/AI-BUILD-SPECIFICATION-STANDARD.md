# AI Build Specification Standard

**Status:** Proposed for repository-wide adoption.  
**Owner:** C6-Os governance.  
**Applies to:** Every C6-owned, operated, maintained, or actively developed product/service repository.  
**Purpose:** Make approved product intent, technical decisions, user journeys, design rules, data contracts, and delivery sequence explicit before AI-assisted implementation.

## 1. Required six-document set

Every in-scope product/service repository MUST maintain these six project-specific documents:

| Document | Canonical path | Governing question |
|---|---|---|
| Product Requirements Document | `docs/PRD.md` | What are we building, for whom, why, and how is success measured? |
| Technical Requirements Document | `docs/TRD.md` | What architecture, stack, interfaces, constraints, security and operations implement the product? |
| App Flow | `docs/APP-FLOW.md` | What routes, screens, states, journeys and actions make up the experience? |
| UI Design Guide | `docs/UI-DESIGN-GUIDE.md` | What visual system and interaction patterns govern the interface? |
| Backend Schema | `docs/BACKEND-SCHEMA.md` | What data entities, relationships, permissions, lifecycle and retention rules exist? |
| Implementation Plan | `docs/IMPLEMENTATION-PLAN.md` | In what dependency-aware sequence will work be delivered and verified? |

The repository root `START-HERE.md` is the mandatory entry point. It MUST link these six documents, state their authority, and tell contributors/agents to read them before material implementation.

Do not create duplicate documents when an existing project document already fulfils a required role. Either adopt its existing canonical path in START-HERE and this register, or consolidate through a reviewed documentation change. Preserve valuable project-specific documents and history.

For a repository with no user interface, no backend, or another inapplicable layer, retain the corresponding document and explicitly mark it **NOT APPLICABLE**, explain why, and identify the actual boundary. Do not fabricate screens, tables, services or requirements to fill a template.

## 2. Rules against invented architecture

1. Documents describe the intended product and verified current reality separately.
2. Use repository source, tests, migrations, API contracts, deployment definitions, runtime evidence and approved decisions as evidence.
3. Mark unknown or unverified facts as `UNKNOWN`, `NOT VERIFIED`, or `DECISION REQUIRED`; never silently guess.
4. Distinguish **TARGET** (approved desired state), **EXISTS** (present in source/configuration), **WORKS** (successful execution), **VERIFIED** (supported by repeatable evidence), and **LIVE** (production runtime and external routing verified).
5. A prototype, mock, fixture, screenshot, manifest, package, container or passing build does not by itself prove a production capability.
6. Do not turn a current implementation limitation into a product requirement without an explicit product decision.
7. Do not turn an aspirational product requirement into a claim that implementation exists.
8. Record evidence references: paths, symbols, test names, migration names, commit SHAs, issue/PR links, runtime checks and dates as appropriate.
9. Record contradictions between approved intent and implementation in a gap/decision register; do not resolve them silently.
10. Preserve product-specific legal, privacy, security, tenant, data sovereignty, payment, messaging and deployment boundaries.

## 3. Minimum content requirements

### 3.1 PRD — product intent and measurable outcome
Must include:
- product name, owner/operator, audience, problem and value proposition;
- user/persona definitions and core jobs-to-be-done;
- scope, explicit exclusions and assumptions;
- functional requirements with stable IDs and priorities;
- non-functional requirements (security, privacy, accessibility, performance, reliability, portability);
- business model or operational outcome where relevant;
- measurable success metrics, baselines, targets and measurement method;
- acceptance criteria and unresolved product decisions.

### 3.2 TRD — technical solution and constraints
Must include:
- current architecture and approved target architecture, clearly distinguished;
- stack, versions and rationale where verified;
- application/service boundaries and systems of record;
- API, webhook, event, queue and provider contracts;
- identity, authentication, authorization, tenant isolation and audit model;
- secrets/configuration, data protection and threat boundaries;
- hosting, networking, deployment, observability, backup and recovery;
- failure modes, retries, idempotency, timeouts and operational limits;
- dependencies, ADRs, risks and technical unknowns.

### 3.3 APP-FLOW — journeys, routes and state transitions
Must include:
- route/screen inventory and access requirements;
- primary user journeys from entry to successful outcome;
- navigation, entry/exit points and deep-link behaviour;
- user actions, system responses, validation and error states;
- loading, empty, success, failure, retry and cancellation states;
- role/permission differences and approval steps;
- API/event touchpoints and ownership of each state transition;
- accessibility and responsive behaviour where applicable.

### 3.4 UI-DESIGN-GUIDE — visual and interaction system
Must include:
- product visual principles and intended emotional/brand character;
- verified brand assets, colour tokens, typography and spacing;
- responsive breakpoints and layout rules;
- component inventory, variants, states and interaction rules;
- navigation, forms, tables, dashboards, feedback and empty/error states;
- accessibility contrast, keyboard, focus and reduced-motion requirements;
- screen-level references or wireframes where available;
- explicit distinction between approved design and prototype/reference material.

### 3.5 BACKEND-SCHEMA — data and authority
Must include:
- entity/table inventory with source paths and migration references;
- fields, types, constraints, indexes and uniqueness rules;
- relationships, cardinality, ownership and tenant boundaries;
- authentication principals, roles, permissions and authorization checks;
- data lifecycle, retention, deletion, export and audit requirements;
- sensitive data classification and encryption/redaction expectations;
- event/outbox/queue schemas and idempotency rules;
- migration/rollback strategy and compatibility constraints;
- clear marking of target schema versus schema actually implemented.

### 3.6 IMPLEMENTATION-PLAN — dependency-aware execution
Must include:
- outcome and definition of done;
- phased sequence with dependency graph and rationale;
- tasks linked to PRD requirement IDs and technical/design/schema sections;
- owner/agent role, affected paths and scope boundaries;
- tests and evidence required at each phase;
- security, data, integration and operational gates;
- rollout, rollback, migration and deployment controls;
- status: not started / in progress / blocked / verified / live;
- risks, blockers, decisions required and next action.

## 4. Traceability contract

Use stable IDs:
- Product requirements: `PR-###`
- Technical requirements: `TR-###`
- Journeys/flows: `FLOW-###`
- UI components/screens: `UI-###`
- Data entities/contracts: `DATA-###`
- Implementation tasks: `TASK-###`
- Acceptance tests/evidence: `TEST-###` / `EVIDENCE-###`

Every material implementation task MUST trace to at least one approved requirement and one verification method. Every critical requirement MUST have an acceptance criterion and a planned verification. The implementation plan must identify gaps with no task or test.

## 5. Approval and change control

- Product owner approves product scope, users, commercial promises and success measures.
- Technical owner approves architecture, interfaces, security and operational decisions.
- Data owner/security authority approves sensitive data, access, retention and cross-tenant boundaries.
- Design owner approves the UI system and screen behaviour.
- An AI agent may draft, inspect, propose and implement within approved scope; it must not invent owner approval or silently change a governing decision.
- Material scope or architecture changes update the affected documents in the same reviewed change as the implementation, or in a preceding documentation change.
- Record decision date, decision owner, rationale and affected requirement IDs.
- Keep the root START-HERE read order synchronized with actual document paths.

## 6. Mandatory AI build sequence

1. Read root `START-HERE.md` and all six project documents.
2. Inspect repository branch, HEAD, working tree, instructions, source, tests, migrations, CI, deployment and relevant runtime.
3. Compare documented TARGET with actual EXISTS / WORKS / VERIFIED / LIVE evidence.
4. Resolve existing C6 capabilities and avoid duplicate systems.
5. Produce a gap list and identify decisions that require an owner.
6. Update/approve requirements and the implementation plan before material work.
7. Implement one bounded phase at a time.
8. Test against acceptance criteria and capture evidence.
9. Update implementation status and relevant documents.
10. Report exact commits, test results, unverified claims, blockers and next action.

## 7. Release claim gate

Use `EXISTS → WORKS → VERIFIED → LIVE`. A release claim must identify:
- exact commit/release;
- test and build evidence;
- integration/provider evidence;
- security and authorization evidence;
- migration and backup/restore evidence where applicable;
- production runtime, routing and monitoring evidence;
- known limitations and rollback path.

CI green is necessary where configured, but does not by itself prove production readiness.

## 8. Repository adoption checklist

- [ ] Project-specific root `START-HERE.md` exists and is current.
- [ ] All six canonical documents exist, or existing equivalent documents are explicitly mapped.
- [ ] Each document is populated from evidence, not generic filler.
- [ ] Unknowns and decision requests are explicit.
- [ ] PRD requirements trace to flows, design/data contracts, implementation tasks and tests.
- [ ] Product-specific security/legal/ownership boundaries are preserved.
- [ ] Current state distinguishes source presence, successful execution, verification and production.
- [ ] Documentation change is reviewed through a scoped branch and pull request.
- [ ] No production deployment or destructive action is implied by documentation adoption.

## 9. Templates

Start from:
- `templates/AI-BUILD/PRD.template.md`
- `templates/AI-BUILD/TRD.template.md`
- `templates/AI-BUILD/APP-FLOW.template.md`
- `templates/AI-BUILD/UI-DESIGN-GUIDE.template.md`
- `templates/AI-BUILD/BACKEND-SCHEMA.template.md`
- `templates/AI-BUILD/IMPLEMENTATION-PLAN.template.md`

Templates are scaffolding only. Project documents must be completed with project-specific facts and evidence before implementation begins.
