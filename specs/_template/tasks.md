# Tasks

Replace these examples using [the plan](plan.md). Link each task to [the spec](spec.md). Check a task only after its expected behavior has been verified.

- [ ] T01 (AC1) Implement offline creation and test reopening the list.
- [ ] T02 (AC2) Persist completion and test reopening a completed task.

## Evidence

| Task | Criterion | Check or command | Actual result and evidence |
| --- | --- | --- | --- |
| T01 | AC1 | Offline creation check | Pending |
| T02 | AC2 | Offline completion check | Pending |

Record skipped or failed checks and the next action in HANDOFF.md.

## Deferred findings

Record non-blocking findings briefly: description, evidence/trigger, impact and
proposed follow-up. They do not become implementation tasks or block acceptance
without an approved scope change. Keep required criteria and safety gates open
until verified; stop when the agreed slice and required checks are complete.

## Before push

Finish the evidence above before freezing the candidate. Follow `docs/pre-push-review.md` from the repository root. Report the final verdict and exact revision in the coordinator conversation so the reviewed files stay unchanged.
