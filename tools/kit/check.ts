import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parse } from 'smol-toml'

const requiredDocs = [
  'CONSTITUTION.md', 'HANDOFF.md', 'PROJECT.md', 'specs/_template/spec.md',
  'specs/_template/tasks.md', 'docs/pre-push-review.md',
  'docs/progress/_template.md', 'docs/decisions/_template.md',
]

function readRoutes(markdown: string) {
  const routes = new Map<string, { model: string, effort: string }>()
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.trimStart().startsWith('|')) continue
    const cells = line.trim().slice(1).replace(/\|$/, '').split('|').map(c => c.trim())
    const [, name, model, effort] = cells
    if (name !== 'Coordinator' && !name?.startsWith('project_')) continue
    if (cells.length !== 4 || !model || !effort) throw new Error('Malformed route for ' + name)
    if (routes.has(name)) throw new Error('Duplicate role in AGENTS.md: ' + name)
    routes.set(name, { model, effort })
  }
  return routes
}

export function validate(root: string): number {
  function read(path: string) {
    const text = readFileSync(join(root, path), 'utf8')
    if (!text.trim()) throw new Error('Empty file: ' + path)
    return text
  }
  requiredDocs.forEach(read)
  const plan = read('specs/_template/plan.md')
  if (!/^##[ \t]+Constitution Check[ \t]*$/m.test(plan)) {
    throw new Error('Missing Constitution Check heading in specs/_template/plan.md')
  }
  const instructions = read('AGENTS.md')
  if (!/\[[^\]\r\n]+\]\((?:\.\/)?docs\/pre-push-review\.md\)/.test(instructions)) {
    throw new Error('Missing pre-push review link in AGENTS.md')
  }
  const routes = readRoutes(instructions)

  function checkProfile(path: string, name: string) {
    const text = read(path)
    let data
    try {
      data = parse(text)
    } catch {
      throw new Error('Invalid TOML: ' + path)
    }
    if (name !== 'Coordinator' && (name === '' || data.name !== name ||
        typeof data.developer_instructions !== 'string' || !data.developer_instructions.trim())) {
      throw new Error('Check name and developer_instructions in ' + path)
    }
    const route = routes.get(name)
    if (!route) throw new Error('Missing AGENTS.md route for ' + path)
    if (data.model !== route.model || data.model_reasoning_effort !== route.effort) {
      throw new Error('Routing mismatch in ' + path + ': expected ' + route.model + ' / ' + route.effort)
    }
    routes.delete(name)
  }

  checkProfile('.codex/config.toml', 'Coordinator')
  const dir = '.codex/agents'
  const files = readdirSync(join(root, dir)).filter(f => f.endsWith('.toml'))
  for (const file of files) checkProfile(dir + '/' + file, file.slice(0, -5))
  if (routes.size) throw new Error('Missing profiles: ' + [...routes.keys()].join(', '))
  if (!files.length) throw new Error('No agent profiles found')
  return files.length
}

if (import.meta.main) {
  try {
    const count = validate(resolve(import.meta.dirname, '../..'))
    console.log('OK: coordinator and ' + count + ' profiles match AGENTS.md')
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
