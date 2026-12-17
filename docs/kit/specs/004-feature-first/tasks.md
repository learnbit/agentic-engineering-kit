# Feature-first delivery tasks

- [x] T01 (AC1–AC3) Add one consistent scope-control policy to the four agent instructions.
- [x] T02 (AC4–AC5) Align existing templates and review guidance without changing product behavior.
- [x] T03 (AC1–AC5) Check the complete Markdown diff, decision scenarios and existing kit validation.

## Evidence before independent acceptance

- The four policy blocks match; all three existing template sets and pre-push
  procedures reflect the same delivery boundary. Git blob/tree reconstruction
  verifies the original content and confines the candidate to Markdown paths.
- Kit check on the local candidate: TypeScript check passed, 15 tests passed
  with zero skips or failures, and the coordinator and 16 profiles validated.
- Manual decision scenarios:

| Finding | Expected disposition |
| --- | --- |
| Agreed primary scenario and required checks pass | Stop implementation; proceed to required acceptance |
| Required criterion, relevant regression or concrete safety risk | Fix within scope or contain and escalate |
| Speculative edge case or unrelated hardening | Record deferred follow-up; continue feature |
| Unknown business rule affects required behavior | Ask owner; do not invent behavior |
| Offline slice verified but live dependency absent | Record offline success; keep live gate open |
| All criteria pass but optional review suggestion remains | Record suggestion; no correction cycle |

Independent QA and reviewer verdict, exact candidate and publication status
belong in the coordinator conversation; the verdict does not itself authorize
production activation.
