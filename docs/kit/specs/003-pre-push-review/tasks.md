# Pre-push review tasks

- [x] T01 (AC1–AC5) Define the coordinator procedure and align the reviewer and task template.
- [x] T02 (AC1, AC2, AC5) Check workflow wiring and run regression tests.
- [x] T03 (AC1–AC5) Verify decision scenarios, links and scope. Keep the final independent verdict in the coordinator conversation.

## Evidence before final review

- T01 — Reviewed the coordinator instructions, task template and read-only reviewer profile against the procedure. Publication stays with the coordinator.
- T02 — Both new negative cases failed before the change. The full kit check passed type checking, 15 tests with no skips and validation of 16 profiles.
- T03 — Walked the procedure against the following cases. Local Markdown links resolved. Scope was limited to the workflow, its SDD records, instructions, template, reviewer and validator tests/code.

| Scenario | Expected decision |
| --- | --- |
| Matching revision, passing checks, independent approval and current authorization | Coordinator may publish after final acceptance |
| No reviewer, missing QA or unresolved blocker | Hold publication |
| An acceptance criterion lacks evidence despite approval | Complete the missing check and review again |
| Candidate or target branch tip changed | Discard approval and restart |
| Three unsuccessful correction rounds | Escalate to the owner |
| Accepted with no authorization | Keep local |

These are manual checks of instructions. The final independent verdict and remote status belong in the conversation.
