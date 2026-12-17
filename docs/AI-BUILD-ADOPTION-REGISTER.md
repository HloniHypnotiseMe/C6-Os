# AI Build Specification Adoption Register

**Purpose:** Track adoption of the six-document AI build specification and project-local START-HERE updates across the C6 product/service estate.  
**Last reconciled:** 2026-12-17  
**Authority:** C6 repository registry plus current GitHub branch/PR evidence. The repository registry itself was last reconciled 2026-09-23 and must be refreshed during this rollout.

## 1. Adoption states

- **PR OPEN:** Six project-specific documents and START-HERE are proposed in an open pull request; not merged.
- **EXISTING DOCS TO MAP:** Project has substantial existing governance/product docs; map equivalent documents and create only genuine gaps.
- **PENDING:** In-scope repository; six-document set and START-HERE alignment not yet completed.
- **SCOPE REVIEW:** Ownership/activity or canonical-repository status must be confirmed before adding files.
- **NOT APPLICABLE:** Only when a document layer genuinely does not apply; keep the document with a clear reason and authority boundary.

A root START-HERE existing does not mean the six-document set has been adopted. A merged PR must be checked on the default branch before marking complete.

## 2. Active/maintained product and service repositories

| Repository | Role / boundary | START-HERE baseline | Six-doc adoption |
|---|---|---|---|
| C6-Os | C6 control plane, Agent Arsenal and governance | Present on main | PR OPEN — C6-Os#34 |
| C6-Group-Final-Website | Public website, acquisition, customer workspace and admin surfaces | Present on main | PR OPEN — C6-Group-Final-Website#94 |
| crm | Controlled CRM fork; C6 lead integration and self-hosted runtime | Missing on release at inspection | PR OPEN — crm#7 |
| RemotePay- | Payment gateway and canonical payment/settlement ledger | Present on main | PR OPEN — RemotePay-#23 |
| Agent-OS | General autonomous AI OS and JARVIS owner interface | Present on main | PENDING |
| c6-saas-core | Shared multi-tenant identity, authorization and SaaS foundation | Present on main | PENDING |
| C6-Mail-Services | Central transactional mail and event API | Present on main | PENDING |
| BillionMail | C6-managed self-hosted mail-server runtime | Present on dev | PENDING; confirm upstream pin/runtime status |
| c6-deploy | C6 deployment/control-room utilities | Present on main | PENDING |
| ubernie | Independent business discovery, directory, marketplace and commerce platform | Present on main | PENDING; reconcile open Ubernie documentation PRs first |
| remote-pay-holdings | Tax, secretarial, compliance and corporate governance services | Present on main | PENDING; preserve existing domain docs |
| C6Group.AiOS | C6 AI operations/Mission Control runtime | Present on main | PENDING |
| C6-Creator-Suite | C6 creative AI toolkit | Present on main | PENDING |
| c6-association-os | Association OS reference architecture | Present on main | EXISTING DOCS TO MAP |
| glta-os | Sovereign GLTA association instance | Present on main | EXISTING DOCS TO MAP |
| thuso-access | Bank-neutral beneficiary financial visibility and lost-card assistance | Present on main | PR OPEN — thuso-access#15 (existing implementation plan retained) |
| wear-your-art | Independent storefront and printing business | Present on main | PENDING; keep product and backend boundaries distinct |
| BBLA-Back-end | RemotePay client backend | Present on main | PENDING; product scope remains to verify |
| Nif | C6/client application repository | Present on main | PENDING; preserve unknown product scope |
| domains-manager | Domain registration management service | Present on main | PENDING |
| PROJECT_FIRE | Agent/automation platform and research base | Present on master | PENDING; confirm current operational role |

## 3. Scope-review repositories

These were surfaced in repository discovery but were not in the current C6-owned registry or had unclear canonical/active status. Do not bulk-add documentation until scope is confirmed.

| Repository | Reason for review |
|---|---|
| c6group-frontend | Minimal README; canonical relationship to C6 website needs confirmation |
| C6-Group-Video-Generator-AI | Appears upstream-derived; current ownership/active-maintenance status needs confirmation |
| ubernie-app | Separate repository surfaced; confirm active vs legacy and canonical relationship to ubernie |

Passive upstream dependencies and controlled forks that C6 does not actively modify, deploy, operate or maintain are not automatically in scope. Controlled forks actively used as product/service components (such as crm) are in scope.

## 4. Previously merged START-HERE rollout

The earlier repository-local START-HERE rollout delivered 14 documentation PRs:
- Agent-OS#13
- C6-Os#32
- BillionMail#1
- BBLA-Back-end#1
- PROJECT_FIRE#1
- c6-deploy#9
- C6-Mail-Services#12
- remote-pay-holdings#3
- domains-manager#2
- Nif#4
- RemotePay-#21
- C6-Creator-Suite#3
- wear-your-art#10
- c6-saas-core#43

These PRs established entry points; they did not automatically create the six product/technical specification documents. Do not count them as six-document adoption.

## 5. Rollout order

1. Canonical standard and templates in C6-Os.
2. Customer acquisition and revenue-critical products: C6 website, CRM, RemotePay, Ubernie.
3. High-risk/regulated or sensitive workflows: Thuso Access, GLTA, RemotePay Holdings.
4. Shared platform authorities: C6 SaaS Core, C6 Mail Services, Agent-OS, C6Group.AiOS.
5. Operational services and remaining active repositories: C6 Deploy, BillionMail, Domains Manager, Wear Your Art, Creator Suite, BBLA, Nif, PROJECT_FIRE, Association OS.
6. Resolve scope-review repositories and refresh the C6 repository registry.

## 6. Completion criteria

A repository is **ADOPTED** only when:
- root START-HERE links the six canonical project documents or maps approved existing equivalents;
- each document contains project-specific, evidence-backed content;
- unknowns and owner decisions are explicit;
- product requirements trace to flows, design/data contracts, implementation tasks and tests;
- security, legal, privacy, tenant, payment, mail and deployment boundaries are preserved;
- a reviewed PR is merged and verified on the default branch.

No documentation rollout PR authorises runtime changes, production migrations, deployment, DNS changes or destructive operations.
