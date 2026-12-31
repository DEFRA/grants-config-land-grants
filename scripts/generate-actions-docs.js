// Generates browsable markdown documentation for every land-grants action
// config version under configurations/land-grants/actions_config.
//
// For each version it renders:
//   - the GOV.UK guidance link
//   - how to configure it (a field table + the raw JSON, plus a link to the
//     shared configuration reference)
//
// Everything comes from the config files, so no services need to be running.
//
// Output is written to docs/actions/ and is deterministic (no timestamps), so
// re-running with unchanged config produces no diff.

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
const ACTIONS_DIR = path.join(
  REPO_ROOT,
  'configurations',
  'land-grants',
  'actions_config'
)
const OUT_DIR = path.join(REPO_ROOT, 'docs', 'actions')

/** Compare two semantic version strings ascending. */
function compareSemver(a, b) {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0)
  }
  return 0
}

/** Discover every action config file, grouped by code, versions ascending. */
async function discoverActions() {
  const codes = (await readdir(ACTIONS_DIR, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()

  const actions = []
  for (const code of codes) {
    const dir = path.join(ACTIONS_DIR, code)
    const files = (await readdir(dir)).filter((f) => f.endsWith('.json')).sort()
    const versions = []
    for (const file of files) {
      const raw = await readFile(path.join(dir, file), 'utf8')
      const config = JSON.parse(raw)
      versions.push({
        version: config.semanticVersion,
        file,
        raw: raw.trimEnd(),
        config
      })
    }
    versions.sort((a, b) => compareSemver(a.version, b.version))
    actions.push({ code, versions })
  }
  return actions
}

const yesNo = (v) => (v ? 'Yes' : 'No')
const cell = (v) => (v === undefined || v === null ? '—' : String(v))

/** Short human summary of an action's payment model, for the index table. */
function paymentSummary(config) {
  const rate = config.payment?.ratePerUnitGbp
  if (typeof rate === 'number') {
    return `£${rate} per ${config.applicationUnitOfMeasurement ?? 'unit'}`
  }
  if (config.paymentMethod?.config?.tiers) return 'Tiered'
  return '—'
}

function renderConfigTable(config) {
  const rows = [
    ['Code', config.code],
    ['Description', config.description],
    ['Semantic version', config.semanticVersion],
    ['Enabled', yesNo(config.enabled)],
    ['Returned by Parcels API', yesNo(config.display)],
    ['Unit of measurement', config.applicationUnitOfMeasurement],
    ['Duration (years)', config.durationYears],
    ['Start date', config.startDate],
    ['Display order', config.displayOrder],
    ['Group ID', config.groupId],
    ['Availability', config.availability?.type],
    ['Payment', paymentSummary(config)],
    ['Payment method', config.paymentMethod?.name]
  ]
  const lines = ['| Field | Value |', '| --- | --- |']
  for (const [k, v] of rows) lines.push(`| ${k} | ${cell(v)} |`)
  return lines.join('\n')
}

function renderPaymentTiers(config) {
  const tiers = config.paymentMethod?.config?.tiers
  if (!tiers) return null
  const lines = [
    '**Payment tiers**',
    '',
    '| Lower limit (ha) | Upper limit (ha) | Flat rate (£) | Rate per unit (£) |',
    '| --- | --- | --- | --- |'
  ]
  for (const t of tiers) {
    lines.push(
      `| ${cell(t.lowerLimitHa)} | ${cell(t.upperLimitHa)} | ${cell(t.flatRateGbp)} | ${cell(t.ratePerUnitGbp)} |`
    )
  }
  return lines.join('\n')
}

function renderRulesSection(config) {
  const rules = config.rules ?? []
  if (rules.length === 0) return '_No eligibility rules configured._'
  const lines = [
    '| Rule | Description | Configuration | Caveat message |',
    '| --- | --- | --- | --- |'
  ]
  for (const rule of rules) {
    const conf = { ...(rule.config ?? {}) }
    const caveat = conf.caveatDescription ?? '—'
    delete conf.caveatDescription
    const confText = Object.keys(conf).length
      ? Object.entries(conf)
          .map(([k, v]) => `\`${k}\`: ${v}`)
          .join('<br>')
      : '—'
    const name = rule.type ? `${rule.name}<br>(\`${rule.type}\`)` : rule.name
    lines.push(
      `| \`${name}\` | ${cell(rule.description)} | ${confText} | ${caveat} |`
    )
  }
  return lines.join('\n')
}

function renderVersionSection({ version, raw, config }) {
  const parts = [`## Version ${version}`, '']
  parts.push('### Configuration', '')
  parts.push(renderConfigTable(config))
  const tiers = renderPaymentTiers(config)
  if (tiers) parts.push('', tiers)
  parts.push(
    '',
    'See the [configuration reference](./configuration-reference.md) for what each field means.'
  )

  parts.push('', '### Eligibility rules', '')
  parts.push(renderRulesSection(config))

  parts.push('', '<details><summary>Raw config JSON</summary>', '')
  parts.push('```json', raw, '```', '', '</details>')
  return parts.join('\n')
}

function renderActionPage(action) {
  const latest = action.versions[action.versions.length - 1].config
  const parts = [`# ${action.code} — ${latest.description}`, '']
  if (latest.guidanceUrl) {
    parts.push(`[Guidance on GOV.UK](${latest.guidanceUrl})`, '')
  }
  parts.push(
    `Configured in \`configurations/land-grants/actions_config/${action.code}/\`. ${action.versions.length} version(s) documented, newest first.`,
    ''
  )

  const descending = [...action.versions].reverse()
  for (const v of descending) {
    parts.push(renderVersionSection(v))
    parts.push('')
  }
  return parts.join('\n').trimEnd() + '\n'
}

function renderIndex(actions) {
  const parts = [
    '# Land grants actions',
    '',
    'Auto-generated reference for every land-grants action and config version.',
    '',
    '> Do not edit these files by hand — they are regenerated from',
    '> `configurations/land-grants/actions_config/` by `npm run docs:generate` and',
    '> committed automatically on merge to `main`. See',
    '> [configuration-reference.md](./configuration-reference.md) for how to configure an action.',
    '',
    '| Action | Description | Latest version | Unit | Payment | Guidance |',
    '| --- | --- | --- | --- | --- | --- |'
  ]
  for (const action of actions) {
    const latest = action.versions[action.versions.length - 1].config
    const guidance = latest.guidanceUrl
      ? `[GOV.UK](${latest.guidanceUrl})`
      : '—'
    parts.push(
      `| [${action.code}](./${action.code.toLowerCase()}.md) | ${cell(latest.description)} | ${latest.semanticVersion} | ${cell(latest.applicationUnitOfMeasurement)} | ${paymentSummary(latest)} | ${guidance} |`
    )
  }
  return parts.join('\n') + '\n'
}

function renderConfigurationReference() {
  return `# Action configuration reference

Each land-grants action is defined by a JSON file at
\`configurations/land-grants/actions_config/<CODE>/<code>-<version>.json\`. Files are
**immutable once published** — changes ship as a new \`semanticVersion\`. The
land-grants-api validates each file against
\`src/features/grants-config/schema/action-config.schema.js\` and additional
fields are permitted (\`allowUnknown\`).

## Top-level fields

| Field | Type | Notes |
| --- | --- | --- |
| \`code\` | string (required) | Stable action identifier, e.g. \`CLIG3\`. |
| \`semanticVersion\` | string (required) | \`MAJOR.MINOR.PATCH\`. Immutable per file. |
| \`description\` | string | User-facing action name. |
| \`applicationUnitOfMeasurement\` | string | e.g. \`ha\`, \`count\`. |
| \`durationYears\` | number | Agreement length. |
| \`startDate\` | ISO date | When the action becomes available. |
| \`displayOrder\` | number | Sort order in the UI. |
| \`groupId\` | integer \\| null | Action grouping. |
| \`enabled\` | boolean (required) | Whether the action is switched on (see [the flags](#the-enabled-and-display-flags)). |
| \`display\` | boolean (required) | Whether an enabled action is returned by the Parcels API (see [the flags](#the-enabled-and-display-flags)). |
| \`guidanceUrl\` | URI | Link to the GOV.UK guidance. |
| \`availability\` | \`{ type: 'total' \\| 'partial' }\` \\| null | Whether the whole parcel or a subset can be applied for. |
| \`payment\` | object \\| null | Legacy flat-rate field (\`ratePerUnitGbp\`). |
| \`paymentMethod\` | object | Calculation strategy, e.g. \`default-calculation\` or \`wmp-calculation\` (with \`tiers\`). |
| \`landCoverClassCodes\` | string[] | Land cover classes the action applies to. |
| \`rules\` | object[] | Eligibility rules — see below. |

## The \`enabled\` and \`display\` flags

Switching an action off, via the \`enabled\` flag, stops it being offered, e.g. via the Parcels API; applications that already include it can still be validated and paid.

Configurations cannot be deleted or changed once published, so to prevent an action from being offered, publish a new version with \`enabled\` set to false.

The \`display\` flag decides whether an enabled action is listed among the
actions an applicant can choose for a parcel.

Set \`display\` to false for an action that must stay switched on for another
purpose without appearing in that list (such as the Woodland Management Plan
action \`PA3\`).

| \`enabled\` | \`display\` | Intended for |
| --- | --- | --- |
| true | true | An action applicants can choose for a parcel. |
| true | false | An action that must not be returned by the Parcels API, either because it is needed for another purpose (such as \`PA3\`) or because it is being withdrawn ahead of being switched off. |
| false | either | An action that is switched off, since \`display\` only matters when \`enabled\` is true. |

## Rules

Each entry in \`rules\` names a rule executor implemented in the land-grants-api
rules engine (\`src/features/rules-engine/rules/<version>/\`). The executor is
resolved as \`\${rule.type ?? rule.name}-\${version}\`, so a generic executor (e.g.
\`manual-check-required\`) can be reused under an action-specific \`name\` (e.g.
\`pond-check-required\`) via the \`type\` field.

| Rule field | Notes |
| --- | --- |
| \`name\` | Rule name (also the executor key unless \`type\` is set). |
| \`type\` | Optional executor override. |
| \`description\` | Human-readable purpose. |
| \`config.layerName\` | Spatial layer to test against (e.g. \`moorland\`, \`sssi\`). |
| \`config.tolerancePercent\` / \`minimumIntersectionPercent\` / \`maximumIntersectionPercent\` | Intersection thresholds. |
| \`config.caveatDescription\` | Text attached as a caveat when a manual check / consent is required. |
`
}

async function main() {
  const actions = await discoverActions()

  await mkdir(OUT_DIR, { recursive: true })
  await writeFile(path.join(OUT_DIR, 'README.md'), renderIndex(actions))
  await writeFile(
    path.join(OUT_DIR, 'configuration-reference.md'),
    renderConfigurationReference()
  )
  for (const action of actions) {
    const md = renderActionPage(action)
    await writeFile(path.join(OUT_DIR, `${action.code.toLowerCase()}.md`), md)
  }

  console.log(
    `Generated docs for ${actions.length} actions in ${path.relative(REPO_ROOT, OUT_DIR)}`
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
