import { execFile } from 'node:child_process'
import {
  cp,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  writeFile
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { getActionConfig } from '../setup/utils.js'

const run = promisify(execFile)

const GENERATE_TIMEOUT_MS = 60_000
const DOCS_DIR = 'docs/actions'
const GENERATOR_FILES = [
  '.prettierrc.js',
  'configurations',
  'package.json',
  'scripts'
]

// The generator writes next to its own location, so running it in a copy leaves the committed docs alone
async function createWorkspace() {
  const workspace = await mkdtemp(path.join(tmpdir(), 'action-docs-'))
  for (const file of GENERATOR_FILES) {
    await cp(file, path.join(workspace, file), { recursive: true })
  }
  await symlink(
    path.resolve('node_modules'),
    path.join(workspace, 'node_modules')
  )
  return workspace
}

const generateDocs = (workspace) =>
  run('npm', ['run', 'docs:generate'], { cwd: workspace })

async function readDocs(workspace) {
  const docsDir = path.join(workspace, DOCS_DIR)
  const docs = {}
  for (const file of await readdir(docsDir)) {
    docs[file] = await readFile(path.join(docsDir, file), 'utf8')
  }
  return docs
}

const pageNameFor = (code) => `${code.toLowerCase()}.md`

function findVersionSection(docs, { code, semanticVersion }) {
  const page = docs[pageNameFor(code)]
  const sections = page.split(/^(?=## Version )/m)
  const heading = `## Version ${semanticVersion}\n`
  return sections.find((section) => section.startsWith(heading))
}

const nameOf = ({ code, semanticVersion }) => `${code} ${semanticVersion}`

describe('action docs', () => {
  let workspace
  let docs

  beforeAll(async () => {
    workspace = await createWorkspace()
    await generateDocs(workspace)
    docs = await readDocs(workspace)
  }, GENERATE_TIMEOUT_MS)

  afterAll(() => rm(workspace, { recursive: true, force: true }))

  test('has an index, a configuration reference and a page for every action', async () => {
    const configs = await getActionConfig()
    const actionPages = new Set(configs.map(({ code }) => pageNameFor(code)))
    const expectedFiles = [
      'README.md',
      'configuration-reference.md',
      ...actionPages
    ]

    const files = Object.keys(docs)

    expect(files.sort()).toEqual(expectedFiles.sort())
  })

  test('has a section for every version of every action', async () => {
    const configs = await getActionConfig()

    const undocumentedConfigs = configs.filter(
      (config) => !findVersionSection(docs, config)
    )

    expect(undocumentedConfigs.map(nameOf)).toEqual([])
  })

  test('has no example output on any page', () => {
    const pages = Object.keys(docs)

    const pagesWithExamples = pages.filter((page) =>
      docs[page].includes('Example output')
    )

    expect(pagesWithExamples).toEqual([])
  })

  test('shows the configuration, eligibility rules and raw config for every version of every action', async () => {
    const configs = await getActionConfig()
    const expectedParts = [
      '### Configuration',
      '### Eligibility rules',
      'Raw config JSON'
    ]

    const incompleteConfigs = configs.filter((config) => {
      const section = findVersionSection(docs, config)
      const isComplete = expectedParts.every((part) => section.includes(part))
      return !isComplete
    })

    expect(incompleteConfigs.map(nameOf)).toEqual([])
  })

  test('shows the payment tiers of an action paid by tier', () => {
    const page = docs['pa3.md']

    expect(page).toContain('**Payment tiers**')
  })

  test('does not describe live examples in the configuration reference', () => {
    const reference = docs['configuration-reference.md']

    expect(reference).not.toMatch(
      /application\/validate|Extending the examples/
    )
  })

  test('explains the enabled and display flags in the configuration reference', () => {
    const reference = docs['configuration-reference.md']

    expect(reference).toContain('## The `enabled` and `display` flags')
  })

  test('gives identical docs when generated again from the same configs', async () => {
    await generateDocs(workspace)
    const regeneratedDocs = await readDocs(workspace)

    expect(regeneratedDocs).toEqual(docs)
  })
})

describe('action docs with a config that is not valid JSON', () => {
  const existingDocs = { 'README.md': '# Existing docs\n' }
  let workspace
  let generation

  beforeAll(async () => {
    workspace = await createWorkspace()
    await mkdir(path.join(workspace, DOCS_DIR), { recursive: true })
    await writeFile(
      path.join(workspace, DOCS_DIR, 'README.md'),
      existingDocs['README.md']
    )
    // The last action to be read, so a page written before every config is checked would show up
    await writeFile(
      path.join(
        workspace,
        'configurations/land-grants/actions_config/WBD2_26/wbd2_26-1.0.0.json'
      ),
      '{ not json'
    )
    generation = await generateDocs(workspace).catch((error) => error)
  }, GENERATE_TIMEOUT_MS)

  afterAll(() => rm(workspace, { recursive: true, force: true }))

  test('exits with a non-zero code', () => {
    expect(generation.code).toBeGreaterThan(0)
  })

  test('leaves the existing docs unchanged', async () => {
    const docs = await readDocs(workspace)

    expect(docs).toEqual(existingDocs)
  })
})
