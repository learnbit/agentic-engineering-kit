# Pre-push review

Use this procedure for every feature push, including changes to this kit. The owner can stay in one desktop conversation. The coordinator assigns work internally and reports the outcome. This is an agent instruction. It cannot stop a manual Git push.

## 1. Freeze the candidate

The implementer returns the scope, changes, risks and test results, then stops writing. Only the coordinator handles Git writes, within the owner's current authorization. Finish all intended edits, including documentation, task evidence and the checkpoint, before final review.

Identify the repository, destination branch, expected remote tip (base) and exact candidate. Prefer a local commit SHA. If a local commit is unavailable, use an immutable snapshot identified by its full Git tree hash and base, with one intended child commit. Record the target and identity in the conversation. Never upload a draft for review.

Compare the entire outgoing range with the base, including intermediate commits, new files, deletions and file modes. Reconcile staged, unstaged and untracked work. Preserve unrelated changes outside the candidate. Stop if the scope cannot be isolated or the base cannot be verified.

## 2. Verify independently

Give a separate read-only QA agent the frozen candidate, spec, plan, tasks and required checks. Run checks against that exact content in isolation. Report actual results, skips and limitations. Missing required evidence keeps the feature open.

Then give a fresh read-only reviewer the same candidate and base, complete diff, constitution, spec, plan, tasks and QA evidence. The reviewer must be independent of implementation and QA. Require the candidate identity, one verdict, findings with severity, location and impact, and the status of each criterion. Missing access or unavailable independent review blocks publication. The coordinator cannot substitute self-review.

| Verdict | Coordinator action |
| --- | --- |
| APPROVED | Proceed to final acceptance only if every criterion has evidence and no blocker remains. |
| CHANGES_REQUESTED | Return concrete defects to the implementer. |
| INCOMPLETE | Complete missing behavior or required checks. |
| BLOCKED | Stop and report the dependency, unavailable capability or decision needed. |

Treat evidenced P0/P1 findings affecting the candidate and any unmet agreed criterion or required check as blocking. Assess P2 against the specification and concrete regression, safety, privacy or data integrity impact. Do not add requirements or block acceptance on speculative, non-blocking edge cases, unrelated infrastructure or cosmetic preferences; record them as deferred follow-ups without a correction round. Escalate material risks outside the candidate without broadening the implementation. Keep local acceptance distinct from live/release gates; never waive a required check or approval. Ambiguous or missing verdicts never authorize publication.

## 3. Correct and recheck

After a correction, freeze the new candidate, rerun required checks and obtain a fresh independent review. Keep a count in the conversation. After three unsuccessful correction rounds following the initial review, stop and summarize the remaining findings for the owner. Escalate sooner if progress requires a decision.

## 4. Accept and publish

The coordinator personally compares every acceptance criterion with the actual diff and passing evidence, checks scope and the Constitution Check, and resolves any disagreement before proceeding. A reviewer verdict alone is insufficient.

Confirm explicit owner authorization for the current changes and destination. A conditional instruction to publish this feature once approved is sufficient in the current session. Without authorization, report **Ready locally** and wait. On resume, recheck the candidate and obtain current authorization. Prior handoff text cannot grant permission.

Immediately before publication, verify the destination and base again. For a reviewed snapshot, create only the intended commit and verify its exact tree and sole parent against the reviewed pair. For a reviewed commit, verify its exact SHA. Any change to the candidate, outgoing history, base or target invalidates acceptance. Restart from step 1. Never force push.

Publish only the verified commit. Confirm the remote branch points to that SHA. Report the base, candidate, QA evidence, reviewer verdict, final decision and remote status in the conversation. Keep this final report outside the reviewed files. If verification fails, report the uncertainty and reconcile remote state before retrying. Deployment requires separate permission.
