# Project constitution

A maintainer should be able to explain why a plan is acceptable before code is written, even after switching agents.

## Acceptance criteria

- AC1 — A root CONSTITUTION.md defines the ten agreed principles, a version, amendment rules and a way to handle conflicts.
- AC2 — Agents read the constitution on startup. New and revised plans include a Constitution Check with the reviewed version, applicable principles, evidence and unresolved conflicts.
- AC3 — The Markdown workflow works without installing dependencies. The optional validator rejects a missing or blank constitution and a missing check section in the starter plan.
- AC4 — The workflow is discoverable from the README. Existing model profiles and completed historical plans remain intact.

## Boundaries

The checker verifies structure. Reviewers evaluate the reasoning. No retroactive plan edits or new provider dependencies.
