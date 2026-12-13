# Tasks

- [x] T01 (AC1, AC3) Document the sequence, update rules and separate paths.
- [x] T02 (AC2, AC4) Align the starter brief, checkpoint and templates.
- [x] T03 (AC1–AC4) Exercise a first feature, check a scope change and run regression checks.

## Evidence

- T01 — Reviewed the README and AGENTS.md instructions for a new feature, a scope change and a small fix. The product checkpoint starts without an active kit spec.
- T02 — Copied the template into a temporary specs/001-offline-tasks folder and verified AC1 and AC2 appear across all three documents. Local Markdown links resolved.
- T03 — In that temporary copy, added AC3 to the spec, then the plan, then the tasks. A one-off comparison detected missing coverage until all three sets of IDs matched. This comparison is separate from the kit validator.
- T03 — `npm --prefix tools/kit run check` passed type checking, 10 tests and validation for the coordinator and 16 profiles. The routing table matched the base revision.
