# Repository START-HERE Standard

**Status:** Proposed C6 engineering standard on a review branch.  
**Applies to:** Every C6-owned product/service repository and every separately maintained product/service repository that C6 is actively building, operating, or maintaining.

## 1. Required outcome

Every in-scope repository MUST contain a root-level `START-HERE.md`.

An agent or contributor entering a project must be able to understand that project's purpose, ownership, architecture, boundaries, current state, safe working procedure, verification requirements, and next actions from the repository itself.

A project must not require an agent to enter C6-Os first merely to discover the project's local operating instructions.

## 2. Entry-point order

For work inside a project repository, use this order:

1. Read the target repository's root `START-HERE.md`.
2. Read the target repository's README and any additional instructions explicitly listed by its START-HERE.
3. Inspect the actual default branch, HEAD, working tree, recent commits, tests, deployment definitions, and relevant runtime before editing.
4. Consult the canonical C6-Os START-HERE, repository registry, capability registry, permissions, and relevant contracts.
5. Consult Agent-OS START-HERE when the task changes Agent-OS itself, shared agent orchestration, or a C6-wide agent execution protocol.
6. Inspect the actual source implementation and evidence in relevant repositories before reusing or replacing a capability.

For work inside C6-Os itself, its own root START-HERE is the target repository entry point. For work inside Agent-OS, its own root START-HERE is the target repository entry point.

If a target repository has no START-HERE.md, do not invent its architecture or start implementation from assumptions. Read its README and repository instructions, inspect the repository state, then add a project-specific START-HERE.md as the first scoped documentation deliverable before material implementation work.

## 3. Scope

This standard applies to:
- C6-owned product and service repositories;
- standalone products operated by C6 or its operating companies;
- repositories under active C6 product development, delivery, maintenance, or production support.

It does not automatically require a new file in every upstream dependency, vendor repository, or passive controlled fork. Add one there when C6 actively maintains, modifies, deploys, or treats that repository as an independently operated component.

A repository being visible in GitHub does not, by itself, prove ownership, active status, or production use. Confirm those facts from the C6 repository registry and current project evidence.

## 4. Required content in every project START-HERE.md

Each file must be specific to its repository and include:

1. **Project identity:** product/service name, purpose, audience, business outcome, canonical repository.
2. **Ownership and authority:** accountable owner/operator and which system is authoritative for identity, payments, mail, customer data, content, or other critical state.
3. **Project boundaries:** what this repository owns and what it explicitly does not own.
4. **Read order:** exact local documents, contracts, manifests, and external canonical standards to consult.
5. **Architecture:** actual applications, services, data stores, integrations, queues, infrastructure and deployment shape; mark unknowns.
6. **Repository map:** important source, tests, schemas, migrations, docs, workflows and configuration paths.
7. **Current state:** BUILT / PROVEN / MISSING / OVERLOOKED / BLOCKED / NEXT WIN, with dates or commit references where possible.
8. **Truth classification:** distinguish EXISTS, WORKS, VERIFIED and LIVE. A file, UI, endpoint, container, manifest, or CI pass alone does not prove a production capability.
9. **Security and permissions:** secrets handling, identity/tenant boundaries, roles, data classification, approval requirements and prohibited actions.
10. **Development procedure:** prerequisites, supported commands, test/build/lint procedures, and safe local setup. Commands must identify their execution environment.
11. **Deployment and operations:** approved target, deployment owner, health checks, logs, backups, restore and rollback procedure. If unknown or unverified, say so.
12. **Change-control rules:** inspect before editing; preserve modified/untracked work; no reset/clean/bulk staging; no migrations, production changes, restarts, destructive actions or deployments without explicit approval.
13. **Known risks and open decisions:** evidence-backed issues, external dependencies, unknowns and human approvals required.
14. **Completion report:** exact branch/commit/files, tests and runtime evidence, claim classification, remaining gaps and next action.

## 5. Shared governance versus project-specific instructions

- C6-Os owns shared C6 capability discovery, reusable governance, permissions, evidence standards, and cross-repository knowledge.
- Each product repository owns its own project identity, architecture, operational instructions, product boundaries, local commands, and current status.
- Agent-OS owns its own runtime/agent-OS instructions and is consulted when that runtime or shared agent execution protocol is in scope.
- Product START-HERE files should link to canonical shared policies rather than copying large policy documents.
- Project-specific instructions must never contradict the canonical security, permissions, payment, mail, identity, or evidence contracts.
- If a conflict is found, stop the affected work, document the conflict, and resolve it with the relevant owner before implementation.

## 6. Maintenance

Update the local START-HERE when a material change affects:
- architecture or deployment topology;
- ownership or system-of-record boundaries;
- security, permissions, secrets or data flows;
- product scope, integrations or commercial claims;
- test/build/deploy procedures;
- production readiness or known risks.

Do not update status language merely because code was merged. Require evidence appropriate to the claim.

## 7. Rollout and compliance

The C6 repository registry should record the presence and review state of each in-scope repository's START-HERE.md.

Rollout sequence:
1. inventory the current C6-owned and actively maintained product/service repositories;
2. classify ownership, active status, default branch and existing entry-point file;
3. preserve and review existing START-HERE files rather than replacing them;
4. add missing project-specific files using the companion template;
5. validate every file against the actual repository and its source;
6. record the file path, reviewed commit, review date and outstanding gaps in the registry.

No mass-copying, blind overwrites, branch switching, cleanup, production deployment, or runtime change is authorized by this documentation standard.

## 8. Companion template

Use `templates/START-HERE.template.md` as a checklist and structure, not as a finished project document. Replace every placeholder with verified project-specific information. Remove sections only when they genuinely do not apply, and state why.
