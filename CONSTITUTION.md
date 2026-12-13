# Project constitution

**Version 1.0.0 · Adopted 2026-12-13**

These principles guide the kit and projects created from it. Each project owns its copy. The [agent instructions](AGENTS.md) describe how to carry them out.

## Principles

### P01 · Spec-driven development first

Define observable success before implementation. Connect each acceptance criterion to a plan, a task and a check. When behavior changes, update the specification first.

### P02 · Simplicity first (KISS)

Choose the simplest design that satisfies the criteria. Explain the concrete failure or maintenance cost that justifies any added layer.

### P03 · Build for current needs (YAGNI)

Every deliverable should serve a current requirement. Record speculative extensions separately and leave them out of the implementation.

### P04 · Testable by design

Give each behavior a reproducible check with inputs and expected outcomes. Include relevant failure paths. Isolate time, network and external state where they affect repeatability.

### P05 · Security and privacy by default

Use the least access and data necessary. Prefer synthetic fixtures. Keep credentials, personal data and private logs out of shared artifacts, including examples and handoffs.

### P06 · Evidence-based decisions

Separate observations from assumptions. Record what ran, what happened and which checks remain open. A skipped check cannot establish success.

### P07 · Human oversight

Keep consequential decisions with the owner. Respect the limits of each authorization and surface unresolved risks before taking affected actions. Preserve a recovery path where feasible.

### P08 · Provider independence

Keep requirements, decisions and evidence readable without a particular AI account. Isolate provider-specific settings and disclose unavailable capabilities or fallback behavior.

### P09 · Persistent project memory

Leave enough context in versioned project files for another contributor to resume. Record the current state, rationale, remaining uncertainty and next action. Verify the checkpoint against the checkout.

### P10 · Cost-aware agent orchestration

Match effort to uncertainty and the cost of an error. Delegate only when the assignment adds value. Escalate with a concrete reason and avoid repeating work without new evidence.

## Applying the principles

Review all ten principles in each new or revised plan. In its **Constitution Check**, record the version reviewed, the relevant IDs, the design choices and how to verify them. Group related principles. Explain material exclusions and identify unresolved conflicts. Revisit the check when scope, risk or the constitution changes.

If a proposal conflicts with a principle, pause the affected work, explain the impact and propose a compliant alternative. If the principle itself must change, follow the amendment process. Continue independent work that remains in scope.

## Amendments

1. Propose the change through the project's SDD workflow. Describe the reason, affected plans, trade-offs and migration steps.
2. Obtain the project owner's explicit approval for the change to the principles.
3. Increment the major version for incompatible changes, the minor version for compatible additions and the patch version for clarifications. Update the header and history together.
4. Align affected instructions, templates and checks. Reassess active plans before resuming affected work. Preserve completed plans as historical records.

## History

- **1.0.0 · 2026-12-13** — Established the ten principles and the plan review process. See the [founding specification](docs/kit/specs/002-constitution/spec.md).
