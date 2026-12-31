# SCR2 — Manage scrub and open habitat mosaics

[Guidance on GOV.UK](https://www.gov.uk/find-funding-for-land-or-farms/scr2-manage-scrub-and-open-habitat-mosaics)

Configured in `configurations/land-grants/actions_config/SCR2/`. 3 version(s) documented, newest first.

## Version 1.2.0

### Configuration

| Field                   | Value                                 |
| ----------------------- | ------------------------------------- |
| Code                    | SCR2                                  |
| Description             | Manage scrub and open habitat mosaics |
| Semantic version        | 1.2.0                                 |
| Enabled                 | Yes                                   |
| Returned by Parcels API | No                                    |
| Unit of measurement     | ha                                    |
| Duration (years)        | 3                                     |
| Start date              | 2026-10-18                            |
| Display order           | 0                                     |
| Group ID                | —                                     |
| Availability            | partial                               |
| Payment                 | £350 per ha                           |
| Payment method          | default-calculation                   |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`maximumIntersectionPercent`: 0<br>`tolerancePercent`: 10 | —              |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "code": "SCR2",
  "description": "Manage scrub and open habitat mosaics",
  "display": false,
  "displayOrder": 0,
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "payment": {
    "ratePerUnitGbp": 350
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 350
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "layerName": "moorland",
        "maximumIntersectionPercent": 0,
        "tolerancePercent": 10
      },
      "description": "The parcel should not be on the moorland",
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer"
    },
    {
      "description": "Has the total or partial available area been applied for?",
      "name": "applied-for-total-or-partial-available-area"
    }
  ],
  "semanticVersion": "1.2.0",
  "startDate": "2026-10-18",
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/scr2-manage-scrub-and-open-habitat-mosaics",
  "availability": {
    "type": "partial"
  }
}
```

</details>

## Version 1.1.0

### Configuration

| Field                   | Value                                 |
| ----------------------- | ------------------------------------- |
| Code                    | SCR2                                  |
| Description             | Manage scrub and open habitat mosaics |
| Semantic version        | 1.1.0                                 |
| Enabled                 | Yes                                   |
| Returned by Parcels API | Yes                                   |
| Unit of measurement     | ha                                    |
| Duration (years)        | 3                                     |
| Start date              | 2026-10-18                            |
| Display order           | 0                                     |
| Group ID                | —                                     |
| Availability            | partial                               |
| Payment                 | £350 per ha                           |
| Payment method          | default-calculation                   |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`maximumIntersectionPercent`: 0<br>`tolerancePercent`: 10 | —              |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "code": "SCR2",
  "description": "Manage scrub and open habitat mosaics",
  "display": true,
  "displayOrder": 0,
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "payment": {
    "ratePerUnitGbp": 350
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 350
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "layerName": "moorland",
        "maximumIntersectionPercent": 0,
        "tolerancePercent": 10
      },
      "description": "The parcel should not be on the moorland",
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer"
    },
    {
      "description": "Has the total or partial available area been applied for?",
      "name": "applied-for-total-or-partial-available-area"
    }
  ],
  "semanticVersion": "1.1.0",
  "startDate": "2026-10-18",
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/scr2-manage-scrub-and-open-habitat-mosaics",
  "availability": {
    "type": "partial"
  }
}
```

</details>

## Version 1.0.1

### Configuration

| Field                   | Value                                 |
| ----------------------- | ------------------------------------- |
| Code                    | SCR2                                  |
| Description             | Manage scrub and open habitat mosaics |
| Semantic version        | 1.0.1                                 |
| Enabled                 | Yes                                   |
| Returned by Parcels API | Yes                                   |
| Unit of measurement     | ha                                    |
| Duration (years)        | 3                                     |
| Start date              | 2026-10-18                            |
| Display order           | 0                                     |
| Group ID                | —                                     |
| Availability            | —                                     |
| Payment                 | £350 per ha                           |
| Payment method          | default-calculation                   |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`maximumIntersectionPercent`: 0<br>`tolerancePercent`: 10 | —              |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "code": "SCR2",
  "description": "Manage scrub and open habitat mosaics",
  "display": true,
  "displayOrder": 0,
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "payment": {
    "ratePerUnitGbp": 350
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 350
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "layerName": "moorland",
        "maximumIntersectionPercent": 0,
        "tolerancePercent": 10
      },
      "description": "The parcel should not be on the moorland",
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer"
    },
    {
      "description": "Has the total or partial available area been applied for?",
      "name": "applied-for-total-or-partial-available-area"
    }
  ],
  "semanticVersion": "1.0.1",
  "startDate": "2026-10-18"
}
```

</details>
