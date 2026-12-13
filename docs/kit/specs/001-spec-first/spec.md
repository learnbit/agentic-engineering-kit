# Define the workflow before implementation

## Outcome

A maintainer and an agent starting a new project should agree on the first deliverable and how to verify it before writing implementation code.

## Acceptance criteria

- AC1 — Both the kit and generated projects require a spec, plan and task list before implementation. Kit records must stay separate from the first product spec.
- AC2 — Each task cites a testable acceptance criterion. Completion records the actual result and its evidence.
- AC3 — A change in scope updates the relevant spec first. A small fix can use the existing spec and a focused regression check.
- AC4 — A fresh checkout can start a first feature using Markdown alone. The existing routing table and profiles remain unchanged.

## Scope

This change defines the workflow in documentation and agent instructions. Automated checks for spec quality, provider changes and new approval steps are outside scope.
