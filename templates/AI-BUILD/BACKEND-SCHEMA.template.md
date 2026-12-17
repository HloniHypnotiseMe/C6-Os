# Backend Schema and Data Contract

**Product/repository:** [Name]  
**Status:** Draft / Approved  
**Last reviewed:** [YYYY-MM-DD]  
**Evidence commit:** [SHA]

## 1. Data authority and boundaries
[Systems of record, ownership, tenant boundaries and data controllers/processors.]

## 2. Entity and table inventory
| DATA-ID | Entity/table | Source schema/model | Purpose | Current/target |
|---|---|---|---|---|

## 3. Field definitions
| Entity | Field | Type | Required/default | Constraints/index | Classification |
|---|---|---|---|---|---|

## 4. Relationships
[ER diagram and cardinality; include ownership and tenant scope.]

## 5. Identity and authorization
| Principal/role | Resource/action | Policy | Enforcement location | Audit evidence |
|---|---|---|---|---|

## 6. Lifecycle and privacy
Creation, updates, retention, deletion, export, correction, consent, encryption, redaction and audit.

## 7. Events, queues and idempotency
| Event/job | Payload/schema | Producer | Consumer | Deduplication/retry | Authority |
|---|---|---|---|---|---|

## 8. Migrations and compatibility
[Migration paths, ordering, backfill, rollback/forward-fix and compatibility.]

## 9. Sensitive data and threats
[PII, financial, health or other sensitive data; access minimisation and safeguards.]

## 10. Unknowns and decisions
[Separate implemented schema from proposed schema.]
