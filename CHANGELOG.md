# grants-config-land-grants

## 0.43.1

### Patch Changes

- 09e9432: Update rule description on GRH10

## 0.43.0

### Minor Changes

- a2931ea: Add fill-total-base-action-area rule to GRH10

## 0.42.0

### Minor Changes

- 470eb9c: update WBD2 caveat

## 0.41.0

### Minor Changes

- dc0a90c: force deploy

## 0.40.0

### Minor Changes

- b33ebfb: add WBD2, WBD2_26 and update GRH12

## 0.39.2

### Patch Changes

- b8a7704: GSPS-713 reword the GRH7_26 and GRH8_26 base action rule description

## 0.39.1

### Patch Changes

- 2003149: Fix typo in GRH10

## 0.39.0

### Minor Changes

- 502dda5: Add GRH10: lenient grazing supplement

## 0.38.0

### Minor Changes

- 051cd6b: GSPS-713 check GRH7_26 and GRH8_26 against their base action

## 0.37.1

### Patch Changes

- 9d1320e: Reword the WBD1_26 land cover rule description to ask about ponds

## 0.37.0

### Minor Changes

- 125c1ae: remove SSSI, HEFER and moorland rules from the GRH7_26 and GRH8_26 supplements, which take that eligibility from their base action

## 0.36.0

### Minor Changes

- 8573a80: update PA3 config v1.2.0

## 0.35.0

### Minor Changes

- bf51819: add isSupplementalOnly flag to supplementary actions

## 0.34.0

### Minor Changes

- 24edf0d: add GRH8 config

## 0.33.0

### Minor Changes

- dc2e168: Add GRH7 supplemental haymaking action

## 0.32.1

### Patch Changes

- baceb46: Fix spelling of metres in BND2_26 displayUnit(Plural)

## 0.32.0

### Minor Changes

- 1b9b7bd: Add CHRW2 hedgerows action

## 0.31.0

### Minor Changes

- a334e35: add compat matrix with type and supplemental compat matrix

## 0.30.1

### Patch Changes

- f81cb0c: update test data sbis and crn

## 0.30.0

### Minor Changes

- ae1a3ff: Add GRH12_26 1.2.0 with the description corrected to "Manage rough grassland for upland breeding waders"

## 0.29.0

### Minor Changes

- 9dcec4f: Add sidedness data for all linear actions

## 0.28.0

### Minor Changes

- 7d96db6: update the docker image version

## 0.27.0

### Minor Changes

- 427d138: Combine `actions/actions_mapping.csv` and `actions/actions_sidedness.csv` into `actions/actions_eligibility.csv`, which holds each action code's SSSI and HF eligibility and, for linear actions, its sidedness. A land-grants-api without the matching change ignores the new file and keeps the values it already holds, so this can be released before or after it.

## 0.26.0

### Minor Changes

- 7588bed: Publish the sidedness of each linear action code (single-side or both-sides) as `actions/actions_sidedness.csv`. A land-grants-api without the matching change ignores the file, so this can be released before or after it.

## 0.25.0

### Minor Changes

- 243f026: Move action configs to `actions_config/` and publish the action SSSI/HF eligibility mapping as `actions/actions_mapping.csv`, with an explicit row for every configured action. Requires the matching land-grants-api change before release as active.

## 0.24.0

### Minor Changes

- 42b40ba: update BND2_26 config

## 0.23.0

### Minor Changes

- 69f0c01: set BND2 display false

## 0.22.0

### Minor Changes

- d4747e8: Add the applied-for-total-or-partial-available-length rule to BND1_26, maintain dry stone walls

## 0.21.0

### Minor Changes

- 08ee159: Hide the legacy duplicates of the _26 actions: CLIG3, CNUM2, CSAM3, HEF1, SCR2, UPL1, UPL2, UPL3, UPL8, UPL10 and WBD1 are no longer displayed

## 0.20.0

### Minor Changes

- 5f9f36a: Display BND1_26, maintain dry stone walls

## 0.19.0

### Minor Changes

- 07729cb: config for BND2

## 0.18.0

### Minor Changes

- a691545: enable GRH12_26

## 0.17.0

### Minor Changes

- d00ccfa: Remove "manual check required" caveat from HEF1_26

## 0.16.0

### Minor Changes

- 3a7337c: Add applied-for-total-or-partial-available-area rule to HEF1_26

## 0.15.0

### Minor Changes

- a8acbd6: add action config for BND1 and BND1_26, the first linear actions

## 0.14.0

### Minor Changes

- 6c01781: Add applied-for-total-or-partial-available-area rule to HEF1

## 0.13.0

### Minor Changes

- ecef9d1: add _26 action configs for CLIG3, CNUM2, CSAM3, GRH12, HEF1, SCR2, UPL1, UPL2, UPL3, UPL8, UPL10 and WBD1

## 0.12.0

### Minor Changes

- 8f0d324: update WBD1 action config

## 0.11.0

### Minor Changes

- c98e7a1: Add displayUnit and displayUnitPlural to WBD1

## 0.10.0

### Minor Changes

- 05238a2: add config for GRH12

## 0.9.0

### Minor Changes

- 1ed5a4c: Add rotationType to CSAM3 and CNUM2

## 0.8.2

### Patch Changes

- 8c91d5a: Add availability.type = total to UPL10

## 0.8.1

### Patch Changes

- 4f6867f: Add availability.type = total to actions missing it

## 0.8.0

### Minor Changes

- 437260d: Add manual-check-required caveat to HEF1 flagging that buildings must be manually verified as meeting the action criteria

## 0.7.0

### Minor Changes

- 5d190c0: Add HEF1 (Maintain weatherproof traditional farm or forestry buildings) action
  for private beta: £5 per square metre, 3-year duration starting 2026-10-18,
  HEFER consent check. Unit is sqm — payment is calculated directly on the
  square-metre quantity with no ha conversion.

## 0.6.0

### Minor Changes

- e073a7f: Add WBD1 (Manage ponds) action for private beta: £257 per pond per year, 3-year duration,
  HEFER consent check, and the new manual-check-required rule flagging that ponds must be
  manually verified as not on SSSI land.

## 0.5.1

### Patch Changes

- be262a2: Add missing guidanceUrl and availability.type for CNUM2

## 0.5.0

### Minor Changes

- d56ea26: Add CNUM2 action

## 0.4.0

### Minor Changes

- 1b22c23: Adding metadata to CLIG3, CSAM3 and SCR2

## 0.3.1

### Patch Changes

- b663282: Add missing rule to SCR2

## 0.3.0

### Minor Changes

- ce067f8: Add SCR2 action config

## 0.2.2

### Patch Changes

- 405c604: remove test actions

## 0.2.1

### Patch Changes

- 0e50c01: feat(GRAN-8): import configuration from old config repo

## 0.2.0

## Below is copied in from the old config repo, see: https://github.com/DEFRA/land-grants-config

## 0.1.1

### Patch Changes

- f1c49da: add SSSI and HF properties

## 0.1.0

### Minor Changes

- 2db2aa1: Change the duration of PA3 from 10 to 3 years

### Patch Changes

- 855c9cd: add land-grants-api action codes

## 0.0.2

### Patch Changes

- 2383948: GSPS-353: remove redundant/legacy fields

## 0.0.1

### Patch Changes

- c688d98: Setup repository
