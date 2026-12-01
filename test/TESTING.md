# Testing approach

## Why this exists

`grants-config-land-grants` ships versioned JSON files (for example `configurations/land-grants/actions_config/UPL1/upl1-3.3.0.json`) that drive grant calculations in `land-grants-api`. Each version is immutable once shipped, because an application validated against one version must keep validating against it for its full lifespan.

The tests here check the config, not `land-grants-api`. Rule behaviour, payment calculation and the choice between versions are tested in `land-grants-api` itself.

## Two suites

`npm run test:unit` runs `test/config/` against the files on disk, with no services. It is fast and runs in the pre-commit hook.

| Spec                                          | Checks                                                                                   |
| --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `actionConfigSchema.spec.js`                  | Every action config file matches the shared schema in `@defra/land-grants-rules-schemas` |
| `expectedRates.spec.js`                       | The latest config of every action pays the rate recorded in `expectedRates.js`           |
| `replacedActions.spec.js`                     | Every action with a `_26` replacement has `display` set to false in its latest config    |
| `paymentRates.spec.js`                        | `payment` and `paymentMethod.config` agree within each config                            |
| `latestVersion.spec.js`                       | Versions are ordered by semantic version when picking the latest config                  |
| per-rule specs (`minMaxParcelSize` and so on) | Each rule's configured values make sense, for every action that uses the rule            |

`npm run test:smoke` runs `test/specs/` against a real `land-grants-api` in Docker Compose. It holds one test, `actionConfigIngest.spec.js`, which runs once for the latest version of every action config. For each one it:

1. publishes the config through the same S3 and SQS path the grants-config broker uses, and waits for the `actions_config` row
2. calls `/api/v2/application/validate` for that action on the default parcel (`SD5649-9215`)
3. checks the response is a 200 with the action at the published version and one rule result per rule in the config

The parcel does not need to suit the action. `land-grants-api` runs every rule even when earlier ones fail, so one parcel is enough to show that every rule in the config can run.

## Adding or changing an action config

1. Add the JSON file at `configurations/land-grants/actions_config/<CODE>/<code>-<semver>.json` and write a changeset with `npm run version`.
2. For a new action, or a changed rate, add or update its row in `test/config/expectedRates.js`. Type the rate from the action's GOV.UK page (its `guidanceUrl`), never from the config or from a failing test's output, otherwise the check proves nothing. Rates are in pounds per unit, so a GOV.UK rate of £27 per 100 metres is `0.27`.
3. If the action replaces a legacy one (`<CODE>_26`), give the legacy action a new version with `display` set to false.

Nothing else. The ingest test and the other specs find new actions and versions themselves.

Don't add tests for rule outcomes, caveats or payment amounts here. They belong in `land-grants-api` or `land-grants-api-tests`.

## How config reaches the API

`land-grants-api` does not accept config over REST. In production the grants-config broker uploads action JSONs to S3 and sends SNS/SQS notifications, which the API consumes before ingesting the files.

The tests replicate that path against `floci`, a LocalStack equivalent already wired into `land-grants-api/compose.yml`:

```
test → PutObject configs-bucket/land-grants/test/actions_config/<CODE>/<file>.json
test → SendMessage grants_config_broker_update
       { "grant": "land-grants", "status": "active", "manifest": [<key>] }
       ↓
API (grants-config-update.handler.js)
       → fetches the S3 object
       → inserts into actions_config (code, version, jsonb config, ...)
```

Before the ingest test runs, `npm run test:configs` publishes `actions/actions_eligibility.csv` and waits until every code in it has an `actions` row. Only that file creates `actions` rows, and a config can only update a row that already exists.

## Service topology

The stack is `land-grants-api/compose.yml`, fetched from the `main` branch on GitHub, plus `test/compose.localoverride.yml`:

| Service                        | Source                                                             | Notes                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `land-grants-backend-postgres` | local override → `defradigital/land-grants-postgres-seeded:latest` | Pre-seeded land data (parcels, covers, SSSI and so on), so no migration or land-data ingest runs in CI    |
| `land-grants-backend`          | upstream, built from source                                        | API on `localhost:3001`; gets `LAND_GRANTS_AUTH_TOKEN` and `LAND_GRANTS_ENCRYPTION_KEY` from the override |
| `floci`                        | upstream                                                           | LocalStack equivalent on `localhost:4566`                                                                 |
| `floci-init`                   | upstream                                                           | Creates `configs-bucket`, the `grants_config_broker_update` queue and an SNS topic                        |

Because the API is built from `land-grants-api` `main`, a config is tested against the latest API code, not the release deployed in any environment.

## Authentication

Every request except `/health` needs an encrypted bearer token. `test/setup/api-client.js` encrypts the shared test token with AES-256-GCM using the same recipe as `land-grants-api/src/features/common/plugins/auth.js`:

```
ciphertext = AES-256-GCM(key = scrypt(ENCRYPTION_KEY, "salt", 32), iv = random(12), plaintext = AUTH_TOKEN)
triple     = base64(iv) + ":" + base64(authTag) + ":" + base64(ciphertext)
Authorization: Bearer base64(triple)
```

The token and key live in `test/setup/env.js` and are mirrored in `compose.localoverride.yml`, so a change to one needs the same change to the other.

## Layout

```
test/
├── compose.localoverride.yml          # swap Postgres for the seeded image; inject auth env
├── docker-compose-smoke-test.sh       # build, up, wait for health, run hook, down
├── run-all-tests.sh                   # entry point: sets the hook to `npm run test:configs`
├── vitest.config.js                   # serial runner (singleFork), 60s timeout, no fetch-mock setup
├── config/                            # test:unit, no services
│   ├── expectedRates.js               # expected rate per action, typed from GOV.UK
│   └── *.spec.js
├── setup/
│   ├── env.js                         # shared constants (URLs, credentials, bucket, queue)
│   ├── api-client.js                  # supertest wrapper and AES-GCM bearer
│   ├── parcels.js                     # DEFAULT_PARCEL, plus curated parcels used by the docs generator
│   ├── publish-actions-eligibility.js # run by test:configs before the specs
│   ├── publish-config.js              # S3 PutObject, SQS SendMessage, wait
│   ├── utils.js                       # finds config files and the latest version of each action
│   └── wait-for.js                    # polls for actions_config or actions rows
└── specs/                             # test:smoke, against the stack
    └── actionConfigIngest.spec.js
```

The suites use `test/vitest.config.js` rather than the root `vitest.config.js`, whose `.vite/setup-files.js` replaces `global.fetch` with `vitest-fetch-mock` and would break the AWS SDK clients.

## Running the tests

Config checks, no services:

```bash
npm run test:unit
```

Ingest test, bringing the stack up and tearing it down afterwards:

```bash
npm run test:smoke
```

To test against a local `land-grants-api` checkout instead of `main`, run `LAND_GRANTS_API_DIR=/path/to/land-grants-api npm run test:smoke`.

`test:smoke` always tears the stack down at the end. To keep it up for poking at, start it yourself from the repo root:

```bash
export COMPOSE_EXPERIMENTAL_GIT_REMOTE=true
docker compose -f 'https://github.com/DEFRA/land-grants-api.git#main:compose.yml' -f test/compose.localoverride.yml pull
docker compose -f 'https://github.com/DEFRA/land-grants-api.git#main:compose.yml' -f test/compose.localoverride.yml up -d
```

Then run the ingest test, or one action from it, against the running stack:

```bash
npm run test:configs
npx vitest run --config test/vitest.config.js test/specs -t "CLIG3_26@"
```

The second command assumes `actions_eligibility.csv` has already been published, either by a previous `test:configs` run or by `node test/setup/publish-actions-eligibility.js`.

Take the stack down with the same `docker compose -f ... -f ...` pair and `down -v`.

## Debugging a failure

1. **Timed out waiting for actions rows**: the API never applied `actions_eligibility.csv`, so no action was tested. Check `docker compose logs land-grants-backend` for ingest errors, and that the `land-grants-api` under test reads that file name.
2. **Timed out waiting for actions_config row**: the API never ingested that config. Check `docker compose logs land-grants-backend` for ingest errors and `docker compose logs floci-init` to confirm the bucket and queue exist.
3. **`401 Unauthorized`**: the token or key in `test/setup/env.js` no longer matches `test/compose.localoverride.yml`.
4. **Wrong version or rule count**: the failure shows status, version and rule count side by side. A missing version usually means the action was not in the response at all; a short rule count means a rule did not run.
5. **Inspect ingested rows**: `psql -h localhost -U land_grants_api -d land_grants_api -c "SELECT code, major_version, minor_version, patch_version FROM actions_config;"` (password `land_grants_api`).

A stale seeded Postgres image can cause failures that have nothing to do with the config. Pull it again before trusting a red run.

## CI

`.github/workflows/check-pull-request.yml` runs `test:unit` and `test:smoke` on every pull request to `main`. A separate check requires a changeset when a pull request changes `configurations/`, and rejects one when it does not.
