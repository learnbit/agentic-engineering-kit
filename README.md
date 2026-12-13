# Agentic Engineering Kit

Start a project with a written specification, assign work by difficulty and leave a verified checkpoint for the next session. The workflow uses Markdown and Git. The included Codex configuration adds 16 agent profiles.

## Start a project

1. Choose **Use this template → Create a new repository** on GitHub when template mode is enabled. Alternatively, copy the files, including the hidden directories, into a fresh repository.
2. Review [the agent instructions](AGENTS.md) and [the Codex settings](.codex/config.toml) before enabling them. The default conversation language is Spanish. Project documentation is in English.
3. Open the new checkout in your coding assistant and give it a brief. For example:

   > Read AGENTS.md and HANDOFF.md. We need an offline task list. Users must be able to add and complete tasks without a connection. Draft the first spec, plan and acceptance checks. Leave synchronization out of scope.

4. Review the proposed acceptance criteria. After implementation, check the evidence and next action in [HANDOFF.md](HANDOFF.md). Replace this README with your product overview when ready.

## Where context lives

| File | What to keep there |
| --- | --- |
| [PROJECT.md](PROJECT.md) | Product goals, constraints and verified development commands |
| [specs/_template/](specs/_template/) | Copy this folder for each feature to track requirements, design and tasks |
| [HANDOFF.md](HANDOFF.md) | Latest checkpoint, working tree status and next step |
| [docs/progress/](docs/progress/) | Monthly history of results, failures and lessons |
| [docs/decisions/](docs/decisions/) | Decisions, trade-offs and reasons to revisit them |

## Resume in another session

Open the same branch and revision. Transfer any local work separately. GitHub cannot restore uncommitted changes. If your client does not load the instructions automatically, start with this prompt.

> Read AGENTS.md, PROJECT.md and HANDOFF.md. Compare the checkpoint with Git and the active spec. Tell me what is verified, what is missing and what you would do next.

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

The full check runs strict type checking, isolated tests and repository validation. To check only the current routing table and required documents after setup, run `npm --prefix tools/kit run validate`. Validation runs offline and exits with a nonzero status on failure.

To test actual delegation, ask the coordinator to locate the spec template using a read-only agent and report the confirmed profile or fallback. Static checks cannot verify model availability.
