import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test, type TestContext } from 'node:test'
import { validate } from './check.ts'

const coordinator = 'model = "planner"\nmodel_reasoning_effort = "high"'
const agent = 'name = "project_qa"\ndeveloper_instructions = "Run tests"\n' + coordinator
const profile = '.codex/agents/project_qa.toml'
const row = '| QA | project_qa | planner | high |'
const reviewLink = '[pre-push review](docs/pre-push-review.md)'
const table = reviewLink + '\n| Plan | Coordinator | planner | high |\n' + row

function fixture(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'kit-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  function write(path: string, text: string) {
    const file = join(root, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
  for (const path of ['HANDOFF.md', 'PROJECT.md', 'specs/_template/spec.md',
    'specs/_template/plan.md', 'specs/_template/tasks.md',
    'docs/pre-push-review.md', 'docs/progress/_template.md', 'docs/decisions/_template.md']) write(path, '# Test')
  write('CONSTITUTION.md', '# Principles')
  write('specs/_template/plan.md', '## Constitution Check')
  write('AGENTS.md', table)
  write('.codex/config.toml', coordinator)
  write(profile, agent)
  return { root, write }
}

test('accepts a matching routing table with CRLF', t => {
  const { root, write } = fixture(t)
  write('AGENTS.md', table.replaceAll('\n', '\r\n'))
  assert.equal(validate(root), 1)
})

const cases: [string, string, string, RegExp][] = [
  ['empty review procedure', 'docs/pre-push-review.md', '  ', /Empty file: docs\/pre-push-review\.md/],
  ['missing review link', 'AGENTS.md', table.replace(reviewLink, 'docs/pre-push-review.md'), /Missing pre-push review link/],
  ['empty handoff', 'HANDOFF.md', '  ', /Empty file: HANDOFF/],
  ['duplicate role', 'AGENTS.md', table + '\n' + row, /Duplicate role/],
  ['missing route', 'AGENTS.md', table.replace(row, ''), /Missing AGENTS/],
  ['missing profile', 'AGENTS.md', table + '\n' + row.replace('project_qa', 'project_docs'), /Missing profiles: project_docs/],
  ['invalid TOML', profile, 'name = [', /Invalid TOML/],
  ['wrong profile name', profile, agent.replace('project_qa', 'project_other'), /Check name/],
  ['blank instructions', profile, agent.replace('Run tests', ' '), /developer_instructions/],
  ['wrong effort', profile, agent.replace('high', 'low'), /Routing mismatch/],
  ['wrong coordinator', '.codex/config.toml', coordinator.replace('planner', 'other'), /Routing mismatch/],
]
for (const [name, path, content, expected] of cases) {
  test('rejects ' + name, t => {
    const { root, write } = fixture(t)
    write(path, content)
    assert.throws(() => validate(root), expected)
  })
}

test('rejects a missing constitution', t => {
  const { root } = fixture(t)
  rmSync(join(root, 'CONSTITUTION.md'))
  assert.throws(() => validate(root), /CONSTITUTION\.md/)
})

test('rejects an empty constitution', t => {
  const { root, write } = fixture(t)
  write('CONSTITUTION.md', '   ')
  assert.throws(() => validate(root), /Empty file: CONSTITUTION\.md/)
})

test('requires the Constitution Check heading in the starter plan', t => {
  const { root, write } = fixture(t)
  write('specs/_template/plan.md', 'Mention Constitution Check in prose.')
  assert.throws(() => validate(root), /Missing Constitution Check/)
})
