import { glob, readFile } from 'node:fs/promises'
import path from 'node:path'
import { validateActionConfig } from '@defra/land-grants-rules-schemas'

const VERSION_PATTERN = /-(\d+)\.(\d+)\.(\d+)\.json$/

function parseVersion(file) {
  const match = VERSION_PATTERN.exec(file)
  return match ? match.slice(1).map(Number) : [0, 0, 0]
}

function compareVersions(a, b) {
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] - b[i]
  }
  return 0
}

async function getLatestConfigFiles() {
  const latestByAction = new Map()
  for await (const file of glob('configurations/**/*.json')) {
    const action = path.dirname(file)
    const version = parseVersion(file)
    const current = latestByAction.get(action)
    if (!current || compareVersions(version, current.version) > 0) {
      latestByAction.set(action, { file, version })
    }
  }

  return Promise.all(
    [...latestByAction.values()].map(async ({ file }) => ({
      file,
      config: JSON.parse(await readFile(file, 'utf8'))
    }))
  )
}

describe('action config schema', () => {
  let configFiles

  beforeAll(async () => {
    configFiles = await getLatestConfigFiles()
  })

  test('found config files to validate', () => {
    expect(configFiles.length).toBeGreaterThan(0)
  })

  test('the latest version of every action config matches the schema', () => {
    for (const { file, config } of configFiles) {
      const { error } = validateActionConfig(config)
      expect(error, `${file}: ${error?.message}`).toBeUndefined()
    }
  })
})
