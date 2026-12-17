# C6 Product Engineering Governance

Status: IMPLEMENTATION IN PROGRESS — Product Owner direction accepted.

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
- Product Owner approval must be authenticated and bound to the exact specification-set hash and source commit.
- Changing any required artifact, RTM, approved scope or target ref changes the hash and invalidates prior approval.
- Mission Control's existing MissionPlan hash approval remains a separate, later gate.
- Specification approval never authorizes production deployment or bypasses STOP_ALL, action allowlists or evidence requirements.

## Implementation delivered so far

- `validate-specification-set.mjs`: deterministic artifact/RTM structural and traceability validator with SHA-256 manifest.
- `test-validate-specification-set.mjs`: tests for valid package, content mutation, missing artifact, duplicate requirement ID and malformed YAML.
- C6 Build Entry v2 integration: missing/invalid specifications return `BLOCKED_SPECIFICATION`; a structurally valid pack returns `AWAITING_SPECIFICATION_APPROVAL`, never execution-ready.
- Existing Build Entry regression test updated.
- GitHub Actions workflow added for validator and Build Entry tests.

## Current verification state

- Source implementation: committed to feature branch.
- Tests: authored; execution result not yet observed.
- Structural validation: not yet marked PASS.
- Product Owner conversational direction: approved.
- Authenticated Product Owner identity: not yet verified in Mission Control.
- Runtime integration, dashboard UI and production rollout: not yet implemented/verified.

## Ownership

- C6-Os: canonical governance contract, templates, validator and capability resolution.
- C6Group.AiOS: runtime admission, Mission Control integration, dashboard and execution evidence.
- Product Owner: business intent and human specification approval.
- Independent QA: verification status and evidence quality.
