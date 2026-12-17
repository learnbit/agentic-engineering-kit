# Feature-first delivery plan

## Constitution Check

Version 1.0.0. P01–P04: keep existing SDD and acceptance criteria; prioritize
a tested vertical slice and defer speculative work. P05–P07: preserve privacy,
integrity, actual evidence and owner approval. P08–P10: use existing Markdown,
task records and diagnostic mechanisms; bound investigation and review effort.
No conflicts; this operational guidance does not amend the principles.

## Approach

Add one common execution section to AGENTS.md in each of the four repositories.
Align existing spec/plan/task templates and pre-push review only where present.
The reference-price repository has no shared template or constitution; retain
its existing workflow and add the same execution guidance to AGENTS.md.
Do not change active product specs or code.

## Verification

- AC1–AC3: read the policy against ordinary success, an unmet criterion, a
  concrete safety risk, a speculative edge case, an ambiguous business rule,
  and a dependency blocking live activation but not offline acceptance.
- AC4–AC5: compare the complete documentation-only diff to the baseline;
  verify template/review consistency and unchanged existing approval gates.
- Run the existing kit checks when dependencies are available; record actual
  evidence and any limits. Independently verify and review the final candidate.
