# Feature-first delivery

The owner needs agents to deliver usable, tested and observable functionality
without turning implementation or review into open-ended investigation.

## Scope and exclusions

Clarify the existing P01–P07 and P10 principles in project instructions,
new spec templates and independent review. No constitution amendment, product
code, tooling, release-gate removal, new approval mechanism or retrospective
rewrite of active or completed product specs. Adopt the same policy in the
three named P2P projects, preserving their existing workflow and constraints.

## Acceptance criteria

- AC1 — Agents prioritize a smallest safe end-to-end slice, focused tests,
  essential failure handling and existing sanitized diagnostics.
- AC2 — Agents classify findings against approved criteria, required checks,
  relevant regressions and concrete safety/integrity risks; defer non-blockers
  with evidence, impact and a proposed follow-up.
- AC3 — Agents reassess after a focused diagnostic pass, stop at verified
  acceptance and seek approval rather than expand scope or invent business rules.
- AC4 — Templates and review share the same rule; separately specified offline
  acceptance does not waive live/release gates or independent verification.
- AC5 — Existing approval rules, constitution and active product specs remain
  unchanged; all affected repositories receive the same policy.
