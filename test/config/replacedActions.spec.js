import { getLatestActionConfig } from '../setup/utils.js'

const REPLACEMENT_SUFFIX = '_26'

// Built at collection time rather than in beforeAll, because test.each needs its cases up front
const replacedActions = await findLatestReplacedActions()

describe('actions replaced by a _26 version', () => {
  test('found replaced actions to check', () => {
    expect(replacedActions.length).toBeGreaterThan(0)
  })

  test.each(replacedActions)(
    '$code is hidden from new applicants',
    (config) => {
      expect(config.display).toBe(false)
    }
  )
})

async function findLatestReplacedActions() {
  const latestConfigs = await getLatestActionConfig()
  const latestCodes = new Set(latestConfigs.map((config) => config.code))
  return latestConfigs.filter((config) =>
    latestCodes.has(`${config.code}${REPLACEMENT_SUFFIX}`)
  )
}
