# C6 Product Engineering Governance

Status: CROSS-REPOSITORY SPECIFICATION AND RUNTIME GATES IMPLEMENTED ON FEATURE BRANCH; DEPLOYMENT CONFIGURATION BLOCKED.

This package defines the governed build gate for new C6 products and material product changes. It extends the canonical C6 Build Entry workflow and the existing C6Group.AiOS Mission Control runtime.

## Required specification pack

1. [Product Requirements Document](PRD.md)
2. [Technical Requirements Document](TRD.md)
3. [Application Flow](APP-FLOW.md)
4. [UI Design Guide](UI-DESIGN-GUIDE.md)
5. [Backend Schema](BACKEND-SCHEMA.md)
6. [Implementation Plan](IMPLEMENTATION-PLAN.md)
7. [Requirements Traceability Matrix](REQUIREMENTS-TRACEABILITY-MATRIX.yaml) — required companion to the six documents.

## Approval and execution boundaries

- Structural validation proves file/metadata/RTM structure only; it does not approve meaning.
- Cross-document review must resolve critical contradictions.
- Product Owner approval must be authenticated and bound to the exact specification-set hash, source commit, C6-Os specification repository/ref and C6Group.AiOS runtime repository/ref.
- Approval identity must come from verified Mission Control authentication context, never from request-body identity or an agent-supplied record.
- Changing any required artifact, RTM, approved scope, specification target ref or runtime target ref changes the hash and invalidates prior approval.
- Mission Control's existing MissionPlan hash approval remains a separate, later gate.
- Specification approval never authorizes production deployment or bypasses STOP_ALL, action allowlists or evidence requirements.

## Implementation delivered

- `validate-specification-set.mjs`: deterministic artifact/RTM structural and traceability validator with SHA-256 manifest.
- `test-validate-specification-set.mjs`: valid package, content mutation, missing artifact, duplicate requirement ID and malformed YAML tests.
- `validate-specification-approval.mjs`: server-side helper contract that constructs and validates approval records against a separately supplied verified authentication principal.
- `specification-approval.schema.json`: strict versioned approval-record schema.
- `test-validate-specification-approval.mjs`: approval identity, role, authentication, stale hash/ref, reject decision and unauthenticated-principal tests.
- C6 Build Entry v2 integration: invalid specifications return `BLOCKED_SPECIFICATION`; a structurally valid pack returns `AWAITING_SPECIFICATION_APPROVAL`, never execution-ready.
- GitHub Actions workflow includes structural, approval-record and Build Entry tests.

## Verification state

- Structural validator, approval-record helper and Build Entry tests: PASS in latest GitHub Actions run [50014626771](https://github.com/HloniHypnotiseMe/C6-Os/actions/runs/50014626771) on commit `8e5b4845d31706db0f0ed519340dfe6ad410773d`, with the exact GitHub source commit supplied to validation.
- Approval-record helper and tests: IMPLEMENTED; latest C6-Os CI run 50014626771 passed after adding runtime repository/ref binding.
- Mission Control runtime identity and admission: IMPLEMENTED ON C6Group.AiOS FEATURE BRANCH; not deployed. C6 Group /api/v1/auth/me is used for active-user introspection; Product Owner is a server-side allowlist of C6 Group ADMIN user IDs.
- Runtime API, approval ledger, MissionPlan linkage and existing Mission Control UI: implemented and CI-verified on runtime branch `feature/c6-peg-runtime-rebased`, commit `0e29fcb9e45dff5540fed87dff9f02d778601141`, run [50014706945](https://github.com/HloniHypnotiseMe/C6Group.AiOS/actions/runs/50014706945) (74 tests including current-main tenant persistence and dual-repository target-scope checks plus dashboard JavaScript syntax check).
- Production configuration, C6-Os read-only mount/source pin, real identity API access, persistent volume/backup and deployment: NOT VERIFIED.

## Ownership

- C6-Os: canonical governance contract, templates, validator and capability resolution.
- C6Group.AiOS: runtime admission, Mission Control integration, dashboard and execution evidence.
- Product Owner: business intent and human specification approval.
- Independent QA: verification status and evidence quality.
