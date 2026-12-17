# Technical Requirements Document (TRD)

**Product/repository:** [Name]  
**Status:** Draft / Approved / Superseded  
**Last reviewed:** [YYYY-MM-DD]  
**Evidence commit:** [SHA]

## 1. Architecture overview
Describe current architecture separately from approved target architecture. Include a diagram where useful.

## 2. Technology inventory
| Layer | Technology/version | Current evidence | Target decision | Rationale |
|---|---|---|---|---|

## 3. Service boundaries and systems of record
| Domain | Authoritative service/data store | Consumers | Forbidden duplicate authority |
|---|---|---|---|

## 4. Interfaces and integrations
| ID | API/event/provider | Contract/path | Auth | Failure/retry/idempotency | Status |
|---|---|---|---|---|---|

## 5. Identity and security
Authentication, authorization, roles, tenant isolation, audit, secrets, encryption, threat model and abuse controls.

## 6. Data and privacy
Classification, minimisation, retention, deletion, residency, backup, restore and access logging.

## 7. Runtime and deployment
Hosting, network topology, ingress/egress, containers/processes, configuration, health/readiness, observability and release process.

## 8. Reliability and performance
SLOs, capacity, latency, timeouts, retries, circuit breakers, queue semantics, graceful shutdown and recovery.

## 9. Dependencies and supply chain
Packages, versions, licences, vulnerability controls and external dependencies.

## 10. Architecture decisions
| ADR | Decision | Alternatives | Owner/date | Consequences |
|---|---|---|---|---|

## 11. Unknowns and risks
| Unknown/risk | Evidence needed | Owner | Gate |
|---|---|---|---|
