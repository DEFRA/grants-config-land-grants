import { publishConfig } from '../setup/publish-config.js'
import { apiClient } from '../setup/api-client.js'
import { DEFAULT_PARCEL } from '../setup/parcels.js'
import { getLatestActionConfig } from '../setup/utils.js'

// Built at collection time rather than in beforeAll, because test.each needs its cases up front
const latestConfigs = await getLatestActionConfig()

describe('action config ingest', () => {
  test.each(latestConfigs)(
    '$code@$semanticVersion is ingested and runs every rule',
    async (config) => {
      const { code, semanticVersion } = config

      await publishConfig({ code, semanticVersion })

      const response = await apiClient.post('/api/v2/application/validate', {
        applicationId: `ingest-${code}-${semanticVersion}`,
        requester: 'test-requester',
        applicantCrn: '9000000099',
        sbi: '800000999',
        landActions: [{ ...DEFAULT_PARCEL, actions: [{ code, quantity: 1 }] }]
      })

      const validatedAction = response.body.actions?.find(
        (action) => action.actionCode === code
      )
      const ingested = {
        status: response.status,
        version: validatedAction?.version,
        ruleCount: validatedAction?.rules.length
      }

      expect(ingested).toEqual({
        status: 200,
        version: semanticVersion,
        ruleCount: config.rules.length
      })
    }
  )
})
