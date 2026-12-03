import { parseVersion } from '../setup/utils.js'

describe('latest version', () => {
  test('ranks a new major version above a two-digit minor version', () => {
    const newMajor = parseVersion('cmor1-2.0.0.json')
    const twoDigitMinor = parseVersion('cmor1-1.10.0.json')

    expect(newMajor).toBeGreaterThan(twoDigitMinor)
  })

  test('ranks a two-digit minor version above a single-digit one', () => {
    const twoDigitMinor = parseVersion('cmor1-1.10.0.json')
    const singleDigitMinor = parseVersion('cmor1-1.9.0.json')

    expect(twoDigitMinor).toBeGreaterThan(singleDigitMinor)
  })

  test('ranks a new minor version above a two-digit patch version', () => {
    const newMinor = parseVersion('wbd1_26-1.1.0.json')
    const twoDigitPatch = parseVersion('wbd1_26-1.0.10.json')

    expect(newMinor).toBeGreaterThan(twoDigitPatch)
  })
})
