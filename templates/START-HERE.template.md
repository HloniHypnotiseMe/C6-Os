# START HERE — [PRODUCT / SERVICE NAME]

**Purpose:** [What this product/service does and the outcome it exists to deliver.]  
**Owner/operator:** [Verified accountable owner.]  
**Repository:** [owner/repository]  
**Default branch:** [Verify; do not assume.]  
**Last reviewed:** [YYYY-MM-DD]  
**Reviewed commit:** [Full or short SHA.]

> This is the mandatory first document for agents and contributors entering this repository. Read it before changing code, data, integrations, infrastructure, or commercial behaviour.

## 1. Project identity and boundaries

### What this project is
[Describe the product/service, audience, customer problem and business outcome.]

### What this repository owns
- [Verified responsibility]
- [Verified responsibility]

### What this repository does not own
- [Authority or capability delegated to another system]
- [Explicit exclusions]

## 2. Read in this order

1. This file.
2. `README.md`.
3. [Exact project-specific architecture / product / implementation documents.]
4. [Relevant security, privacy, API, provider and deployment contracts.]
5. [Canonical C6-Os governance and capability references.]
6. [Agent-OS instructions only when shared agent runtime/orchestration is in scope.]

Do not list a document until its path and current relevance have been verified.

## 3. Architecture and systems of record

| Area | Actual system / path | Authority and boundary | Evidence / unknowns |
|---|---|---|---|
| Frontend / user interface | [Verify] | [Verify] | [Evidence or UNKNOWN] |
| Backend / API | [Verify] | [Verify] | [Evidence or UNKNOWN] |
| Database / persistence | [Verify] | [Verify] | [Evidence or UNKNOWN] |
| Identity / authorization | [Verify] | [Verify] | [Evidence or UNKNOWN] |
| Payments / billing | [Verify or N/A] | [Authority] | [Evidence or UNKNOWN] |
| Mail / messaging | [Verify or N/A] | [Authority] | [Evidence or UNKNOWN] |
| Integrations / providers | [Verify] | [Contract and owner] | [Evidence or UNKNOWN] |
| Hosting / deployment | [Verify] | [Production boundary] | [Evidence or UNKNOWN] |
| Monitoring / backup / recovery | [Verify] | [Owner] | [Evidence or UNKNOWN] |

## 4. Repository map

| Path | Purpose | Important notes |
|---|---|---|
| [path] | [purpose] | [notes] |

## 5. Current state

Record evidence, not assumptions.

- **BUILT:** [What exists in source]
- **PROVEN:** [What has executed successfully]
- **VERIFIED:** [What has test/runtime/external evidence]
- **LIVE:** [What has verified production runtime and external routing]
- **MISSING:** [Known gaps]
- **OVERLOOKED:** [Risks or gaps discovered during review]
- **BLOCKED:** [External dependency, approval or unresolved issue]
- **NEXT WIN:** [Smallest valuable next action]

## 6. Non-negotiable safety and change-control rules

1. Inspect branch, HEAD, working tree, recent commits and relevant files before editing.
2. Preserve all modified and untracked files. Never reset, clean, overwrite unrelated work, or bulk-stage files.
3. Never use `git add .` as a shortcut. Stage only reviewed, explicitly scoped files.
4. Keep credentials and secrets in approved secret storage; never commit them or expose them to browser code, logs or reports.
5. Enforce authorization and data boundaries server-side.
6. Do not infer that code, UI, containers, manifests or CI passing means a capability is live.
7. Do not run migrations, alter production data, restart services, change DNS, deploy, or perform destructive actions without explicit approval.
8. Do not bypass fail-closed controls, provider contracts, approval gates or audit requirements.
9. Reuse existing C6 capabilities only after inspecting their actual implementation, permissions, dependencies and evidence.
10. If instructions conflict or a critical fact is unknown, stop the affected action and report the conflict/unknown.

## 7. Development and verification

**Execution environments:** label every command as LOCAL — Git Bash, LOCAL — Windows CMD, VPS — SSH, CI, or another exact environment.

### Prerequisites
- [Runtime/tool versions]
- [Required local services]
- [Safe test credentials or fixtures; never real secrets]

### Commands
| Purpose | Environment | Exact command | Expected evidence |
|---|---|---|---|
| Install | [Environment] | [Command] | [Expected result] |
| Test | [Environment] | [Command] | [Expected result] |
| Build | [Environment] | [Command] | [Expected result] |
| Run locally | [Environment] | [Command] | [Expected result] |

### Required test coverage
- [Core business journey]
- [Authentication/authorization and isolation]
- [Validation, retries, duplicates, timeouts and provider failures where relevant]
- [Regression/build checks]

## 8. Deployment and operations

- **Approved deployment target:** [Verified or UNKNOWN]
- **Deployment owner:** [Verified]
- **Deployment procedure:** [Exact documented workflow]
- **Health checks:** [Exact checks]
- **Logs and monitoring:** [Exact locations]
- **Backup and restore:** [Verified procedure or UNKNOWN]
- **Rollback:** [Verified procedure or UNKNOWN]

Never treat a proposed target or documented command as proof that production is deployed or healthy.

## 9. Known risks, decisions and approvals

| Item | Severity | Evidence / impact | Owner | Required action / approval |
|---|---|---|---|---|
| [Risk or decision] | [Level] | [Evidence] | [Owner] | [Action] |

## 10. Related repositories and dependencies

| Repository / service | Relationship | Contract / interface | Boundary and evidence |
|---|---|---|---|
| [repo/service] | [Owns / consumes / reference / provider] | [Exact contract] | [Permissions, status, evidence] |

## 11. Completion report

Every material task must report:
- objective and intended business outcome;
- repository, branch and exact commit;
- exact files changed;
- capability reused or reason a new capability was necessary;
- tests, build, runtime checks and results;
- evidence captured;
- what is EXISTS / WORKS / VERIFIED / LIVE;
- remaining gaps, risks and approvals;
- next action.

**No completion claim without evidence.**
