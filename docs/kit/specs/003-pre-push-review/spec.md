# Independent acceptance before push

The owner can request a feature in one desktop conversation. The coordinator manages implementation, QA, review and corrections locally before any publication.

## Acceptance criteria

- AC1 — The implementer stops before publication. A separate QA pass and a fresh read-only reviewer examine the same complete candidate, including new files and all feature commits.
- AC2 — The reviewer reports APPROVED, CHANGES_REQUESTED, INCOMPLETE or BLOCKED with evidence. Missing independent review, unresolved blockers and missing required checks prevent push.
- AC3 — Corrections return to implementation, testing and fresh review. Escalate after three unsuccessful correction rounds or sooner if blocked. Cosmetic preferences alone do not trigger retries.
- AC4 — The coordinator independently checks every criterion and owner authorization. Changes to reviewed content or publication scope invalidate approval. Only the approved revision may be pushed to the authorized destination.
- AC5 — Desktop users need no CLI, additional conversation, external API or hook. Explain the limits of instruction-based enforcement and how to resume without reusing authorization.

## Scope

Use the existing coordinator, QA and reviewer roles. No deployment, changes to Git permissions, provider configuration changes or additional services.
