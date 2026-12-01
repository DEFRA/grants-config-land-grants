import { getLatestActionConfig } from '../setup/utils.js'
import { EXPECTED_RATES } from './expectedRates.js'

// Built at collection time rather than in beforeAll, because test.each needs its cases up front
const latestConfigs = await getLatestActionConfig()

describe('expected rates', () => {
  test.each(latestConfigs)('$code pays its expected rate', (config) => {
    const expectedRate = EXPECTED_RATES[config.code]

    expect(config.payment).toEqual(expectedRate)
  })

  test('every expected rate belongs to an action config', () => {
    const latestCodes = latestConfigs.map((config) => config.code)

    const staleCodes = Object.keys(EXPECTED_RATES).filter(
      (code) => !latestCodes.includes(code)
    )

    expect(staleCodes).toEqual([])
  })
})
