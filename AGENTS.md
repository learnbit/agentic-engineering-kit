# Codex project workflow

At the start of every session, read [CONSTITUTION.md](CONSTITUTION.md) before planning or delegating.
Follow this project's documented conventions and validation commands.
Communicate with the user in Spanish unless they request another language.
Keep model selection within the models and reasoning levels available in
the current client. Use the main conversation for coordination.

## Spec-driven development is required from day one

Apply this workflow to the kit itself and to every project created from it.
Read-only investigation and clarification can happen immediately. Before
writing or delegating implementation code, complete these steps in order.

1. Read PROJECT.md and HANDOFF.md. Capture the user, desired outcome, scope,
   exclusions and constraints from the brief. Identify material unknowns.
2. Select the relevant spec or copy specs/_template to specs/NNN-short-name.
   For work on this kit itself, use docs/kit/specs/NNN-short-name instead.
   Never treat inherited kit records as an active product spec.
3. Write spec.md with observable acceptance criteria (AC1, AC2, …).
   Resolve questions that affect behavior or scope before implementing the
   affected work. Record assumptions and defer independent open questions.
4. Write plan.md with the approach, affected components, risks and a
   reproducible check for each criterion. Complete the Constitution Check
   in new and revised plans using the current constitution. Resolve any
   conflict before starting the affected work. In tasks.md, link each task to
   its criteria. Verify coverage before assigning implementation.
5. Implement one scoped task at a time. Pass its spec path, criteria and
   checks to the assignee. Record actual evidence in tasks.md and refresh
   HANDOFF.md. A failed or skipped check leaves its criterion open.

When scope changes, revise the spec first, then update the plan and tasks.
For a small fix, reuse the applicable spec and add a focused regression
check. Keep all three records brief. If a request is planning-only, stop
after planning. Never invent approvals, test results or user requirements.

## Feature-first delivery and scope control

- Deliver the smallest safe, usable end-to-end slice of the approved feature first. Before implementation, identify the primary scenario, acceptance criteria, required failure paths, and the explicit exclusions. Do not expand scope because a possible edge case was discovered.
- Implement the primary scenario with focused automated tests, essential validation and useful, sanitized logs or diagnostics at relevant boundaries. Reuse existing instrumentation; do not build a new observability or infrastructure layer unless required.
- Fix a finding now only if it blocks an agreed criterion or required check, causes a relevant regression, or presents a concrete security, privacy, data integrity, or harmful side-effect risk for the candidate. Document the evidence and affected criterion or invariant. Required safety and release gates are never optional.
- Defer everything else: speculative business rules, rare non-blocking edge cases, unrelated bugs, refactors, performance tuning, and infrastructure hardening not required by the current slice. Record a brief description, evidence/trigger, impact, and suggested follow-up in existing task or handoff records; do not implement it without an approved scope change.
- After one focused diagnostic pass, reassess against the criteria before continuing. If the finding is non-blocking, record it and return to the feature. If a material blocker needs new scope or an owner decision, contain the affected path, report the decision needed, and continue independent in-scope work. Never invent business rules or disable required protections to make a test pass.
- Distinguish verified local/fixture functionality from live integration and production readiness. An external dependency may block live activation without blocking a separately specified offline slice. Mark unverified criteria open, keep unsafe actions disabled, and request separate approval for live work.
- Stop implementation when the agreed criteria and required checks are satisfied and no blocking finding remains. Report what works, evidence, deferred items and the next action; do not seek additional edge cases or start a new hardening cycle. The same scope and stopping rule applies to QA, review, and corrections; required independent review and publication approvals remain unchanged.

## Delegation

The coordinator plans, assigns substantive work to subagents, verifies results
and makes the final recommendation. Select the model and reasoning effort for
each assignment without asking the owner to choose. Answer simple questions
and do trivial checks directly. Keep delegated work within the current request.

## Notify the user before delegation

- Before each spawn, handoff, retry with a different model or change in effort,
  send a visible progress message in Spanish. Name the task, model, effort
  and short reason. Announce parallel assignments together with one entry each.
  For a switch, include the previous and new model and effort. Do not pause
  for routine model selection. Keep approval requests for restricted actions.
- Example notice — **QA · GPT-6.2 Sol · Medium.** Voy a comprobar el cambio
  con las pruebas aisladas del módulo.
- Announce the selected profile as an intention. Distinguish a requested
  profile from a confirmed execution. Announce any fallback before using it.
  Finish delegated work with a short summary of the roles, models, efforts,
  escalation reasons and gaps. Do not claim an unverified review or model run.

## Model selection

Choose according to reasoning difficulty, cost of a wrong result, context
needed and independent work available. Pick the lowest suitable effort for the
task. Go directly to deeper analysis when risk warrants it. Escalate when
concrete evidence shows a gap, and return to a lighter role for routine work.
Never apply quotas or run through every level automatically.

| Assignment | Agent | Model | Effort |
| --- | --- | --- | --- |
| Planning, architecture and final decisions | Coordinator | gpt-6.3-astra | xhigh |
| Find files, definitions and references | project_locator | gpt-6-luna | low |
| Classify failures and group results | project_classifier | gpt-6-luna | medium |
| Summarize logs and test output | project_summary | gpt-6-luna | high |
| Simple documentation edits | project_docs_simple | gpt-6-luna | high |
| Trivial, low-risk code edits | project_edit_simple | gpt-6.2-sol | low |
| Implementation and routine fixes | project_implementer | gpt-6.2-sol | medium |
| Technical documentation and synthesis | project_docs | gpt-6.2-sol | medium |
| Run tests and diagnose routine failures | project_qa | gpt-6.2-sol | medium |
| Moderate changes across files | project_implementer_sol_high | gpt-6.2-sol | high |
| Write complex regression tests | project_test_author | gpt-6.2-sol | high |
| Diagnose ambiguous failures across components | project_qa_high | gpt-6.3-astra | high |
| Implement concurrency, recovery or cross-component invariants | project_implementer_high | gpt-6.3-astra | high |
| Critical changes to core behavior or data integrity | project_implementer_xhigh | gpt-6.3-astra | xhigh |
| Independent feature and critical review | project_reviewer | gpt-6.3-astra | xhigh |
| Exceptional single algorithmic problem | project_algorithm_max | gpt-6.3-astra | max |
| Exceptional investigation with independent branches | project_investigation_ultra | gpt-6.3-astra | ultra |

- Use Luna for bounded tasks with verifiable outputs. Keep correctness and
  release decisions with the coordinator. Consider gpt-6.1-terra for a
  specialized visual task only when justified. Announce the selected effort.
- Use a named role when possible. Otherwise request its model and effort
  explicitly in a fresh context with a self-contained brief. A change applies
  to a new assignment. It does not change the model of the current chat.
  If a model or effort is unavailable, announce a supported alternative
  before delegating. If delegation is unavailable, disclose that limitation
  and do permitted work directly. Never invent a completed check.
- For Ultra, identify distinct read-only questions first. Use one investigation
  lead only when the client supports that mode and independent workers. The
  coordinator announces the lead and the exact planned worker assignments
  before dispatch. Only that lead may delegate those preannounced checks one
  level further. Do not duplicate them. Otherwise have the coordinator assign
  the checks directly, disclose the fallback and do not label it Ultra.
  No other subagent may delegate. Never use Ultra for a single hard problem.

## Execution and approval

- Give each agent a bounded goal, relevant files, constraints and acceptance
  checks. Keep one writer at a time. Finish or stop the previous assignment
  before handing off edits. Preserve unrelated changes. Use isolated QA
  for substantive validation and investigate failures.
- Before every feature push, follow the [pre-push review](docs/pre-push-review.md).
  Missing independent QA or review blocks publication. Keep the owner in one conversation.
- For every feature, critical change and any implementation by Astra, request a fresh
  independent project_reviewer with the requirements, diff and test evidence.
  The implementer must not be the reviewer. Recheck fixes and affected
  behavior without repeating cosmetic reviews.
- Prioritize demonstrated impact. Fix P0/P1 blockers within scope. Assess P2
  against acceptance criteria. Defer P3 and cosmetic changes. Report unresolved
  safety or data integrity issues, verification and material limitations.
- Only the coordinator may stage, commit or push, and only with explicit owner
  approval for the current changes. Local work may finish pending approval.
  Deployment, remote server access and production changes require separate authorization.

## Session continuity

- At session start, read HANDOFF.md and PROJECT.md. Inspect git status
  --short --branch and git log -1 when available. Confirm the active spec,
  plan, tasks and relevant decisions against the actual checkout. Treat a
  stale checkpoint as a lead. Preserve local work and report discrepancies.
  A previous session's approvals never authorize new remote actions.
- Only the coordinator updates HANDOFF.md. After a meaningful milestone or
  before pausing ongoing edits, replace it with the current state, next
  executable step, relevant paths, unresolved risks and verification evidence.
  Mark local-only work clearly. Use the tested code revision or describe the
  working tree. Never predict the hash of the commit containing this file.
- Append a dated entry to docs/progress/YYYY-MM.md for meaningful outcomes,
  including failed approaches and why they failed. Copy docs/decisions/
  _template.md for durable decisions. Link evidence instead of copying logs.
  Never record secrets, customer data or private transcripts. Do not modify
  files during read-only work. Return a proposed checkpoint in chat instead.
- Use English for project files and code comments. Follow the execution and
  approval rules above. Use Conventional Commits for authorized commits.
- Outside Codex, map assignments by capability and risk using the available
  client. Never assume that a profile, effort or model is supported. If the
  client cannot delegate, perform permitted checks directly and report any
  missing independent review. Do not claim a second review of your own work.
