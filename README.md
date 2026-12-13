# Agentic Engineering Kit

Agentic Engineering Kit is an opinionated starter for **Spec-Driven Development (SDD)**. Every project begins with a written definition of success. The same rule applies to changes to the kit itself.

Start with the [project constitution](CONSTITUTION.md). It defines ten principles and how to amend them. Each new or revised plan includes a **Constitution Check** explaining how its design applies those principles.

## How work moves from an idea to verified code

| Step | Record | Question to answer |
| --- | --- | --- |
| 1. Define the problem | [PROJECT.md](PROJECT.md) | Who needs this, and what is out of scope? |
| 2. Specify | [spec.md](specs/_template/spec.md) | What behavior will we observe when it works? |
| 3. Plan | [plan.md](specs/_template/plan.md) | How will we implement and verify each criterion? |
| 4. Break down the work | [tasks.md](specs/_template/tasks.md) | Which task covers each criterion? |
| 5. Implement and verify | [HANDOFF.md](HANDOFF.md) | What passed, what remains open and where should the next session start? |

Write the spec, plan and tasks before implementation. If the scope changes, update them in that order before changing behavior. A small fix can reuse an existing spec with a regression check.

See [the kit’s first workflow spec](docs/kit/specs/001-spec-first/spec.md), [plan](docs/kit/specs/001-spec-first/plan.md) and [tasks](docs/kit/specs/001-spec-first/tasks.md). These are kit records. Your first product spec starts in `specs/001-short-name/`.

## Start a project

1. Choose **Use this template → Create a new repository** on GitHub when template mode is enabled. Alternatively, copy the files, including the hidden directories, into a fresh repository.
2. Review [the agent instructions](AGENTS.md) and [the Codex settings](.codex/config.toml) before enabling them. The default conversation language is Spanish. Project documentation is in English.
3. Open the new checkout in your coding assistant and give it a brief. For example:

   > Read CONSTITUTION.md, AGENTS.md and HANDOFF.md. We need an offline task list. Users must be able to add and complete tasks without a connection. Fill PROJECT.md and draft spec.md, plan.md and tasks.md in specs/001-offline-tasks/. Stop before coding. Leave synchronization out of scope.

4. Review the proposed acceptance criteria. After implementation, check the evidence and next action in [HANDOFF.md](HANDOFF.md). Replace this README with your product overview when ready.

## Where context lives

| File | What to keep there |
| --- | --- |
| [PROJECT.md](PROJECT.md) | Product goals, constraints and verified development commands |
| [specs/_template/](specs/_template/) | Copy this folder for each feature to track requirements, design and tasks |
| [HANDOFF.md](HANDOFF.md) | Latest checkpoint, working tree status and next step |
| [docs/progress/](docs/progress/) | Monthly history of results, failures and lessons |
| [docs/decisions/](docs/decisions/) | Decisions, trade-offs and reasons to revisit them |

## Review a feature before push

In the same desktop conversation, ask the coordinator to manage the [pre-push review](docs/pre-push-review.md). For example:

> Finish the active feature locally. Have QA verify it and a fresh reviewer inspect the entire change. Correct blocking defects, then check every acceptance criterion yourself. Stop before pushing.

To authorize publication, name the feature, repository and branch and make the push conditional on passing those checks. If the client cannot provide independent review, the work stays local. This workflow needs no user-operated CLI, separate chat or API key. It guides agents and does not install a Git hook.

## Resume in another session

Open the same branch and revision. Transfer any local work separately. GitHub cannot restore uncommitted changes. If your client does not load the instructions automatically, start with this prompt.

> Read CONSTITUTION.md, AGENTS.md, PROJECT.md and HANDOFF.md. Compare the checkpoint with Git and the active spec. Tell me what is verified, what is missing and what you would do next.

## Model selection

[AGENTS.md](AGENTS.md) describes how the coordinator chooses an agent and reasoning effort for each assignment. The [Codex profiles](.codex/agents/) request specific models. The coordinator defaults to Astra at `xhigh`. Availability depends on the client and account. Routing applies to new assignments. It does not switch the running chat.

[CLAUDE.md](CLAUDE.md) and [GEMINI.md](GEMINI.md) reference the shared instructions. Check support for imports and configure model selection separately in each client.

## Verify the configuration

The TypeScript validator lives in [tools/kit/](tools/kit/). Its dependencies stay separate from your application's package files. Reading the workflow and using the Markdown templates requires no Node.js installation.

Use Node.js 24.2+ and npm. From the repository root, install the locked dependencies once and run the full check.

```sh
npm --prefix tools/kit ci
npm --prefix tools/kit run check
```

The full check runs strict type checking, isolated tests and repository validation. To check only the current routing table and required documents after setup, run `npm --prefix tools/kit run validate`. The validator checks that the constitution has content and that the starter plan includes a Constitution Check heading. It also checks the review document and its link from AGENTS.md. Reviewers assess the substance of each plan. Validation runs offline and exits with a nonzero status on failure.

To test actual delegation, ask the coordinator to locate the spec template using a read-only agent and report the confirmed profile or fallback. Static checks cannot verify model availability.
