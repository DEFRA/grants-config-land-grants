# CSAM3 — Herbal leys

[Guidance on GOV.UK](https://www.gov.uk/find-funding-for-land-or-farms/csam3-herbal-leys)

Configured in `configurations/land-grants/actions_config/CSAM3/`. 5 version(s) documented, newest first.

## Version 1.4.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | CSAM3               |
| Description             | Herbal leys         |
| Semantic version        | 1.4.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | No                  |
| Unit of measurement     | ha                  |
| Duration (years)        | 3                   |
| Start date              | 2025-01-01          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | partial             |
| Payment                 | £224 per ha         |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`maximumIntersectionPercent`: 0<br>`tolerancePercent`: 10 | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "availability": {
    "type": "partial"
  },
  "code": "CSAM3",
  "description": "Herbal leys",
  "display": false,
  "displayOrder": 0,
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/csam3-herbal-leys",
  "payment": {
    "ratePerUnitGbp": 224
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 224
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rotationType": "rotational",
  "rules": [
    {
      "description": "Has the total or partial available area been applied for?",
      "name": "applied-for-total-or-partial-available-area"
    },
    {
      "config": {
        "layerName": "moorland",
        "maximumIntersectionPercent": 0,
        "tolerancePercent": 10
      },
      "description": "The parcel should not be on the moorland",
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer"
    }
  ],
  "semanticVersion": "1.4.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 1.3.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | CSAM3               |
| Description             | Herbal leys         |
| Semantic version        | 1.3.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | ha                  |
| Duration (years)        | 3                   |
| Start date              | 2025-01-01          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | partial             |
| Payment                 | £224 per ha         |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`maximumIntersectionPercent`: 0<br>`tolerancePercent`: 10 | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "availability": {
    "type": "partial"
  },
  "code": "CSAM3",
  "description": "Herbal leys",
  "display": true,
  "displayOrder": 0,
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/csam3-herbal-leys",
  "payment": {
    "ratePerUnitGbp": 224
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 224
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rotationType": "rotational",
  "rules": [
    {
      "description": "Has the total or partial available area been applied for?",
      "name": "applied-for-total-or-partial-available-area"
    },
    {
      "config": {
        "layerName": "moorland",
        "maximumIntersectionPercent": 0,
        "tolerancePercent": 10
      },
      "description": "The parcel should not be on the moorland",
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer"
    }
  ],
  "semanticVersion": "1.3.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 1.2.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | CSAM3               |
| Description             | Herbal leys         |
| Semantic version        | 1.2.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | ha                  |
| Duration (years)        | 3                   |
| Start date              | 2025-01-01          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | partial             |
| Payment                 | £224 per ha         |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`tolerancePercent`: 10<br>`maximumIntersectionPercent`: 0 | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "CSAM3",
  "description": "Herbal leys",
  "payment": {
    "ratePerUnitGbp": 224
  },
  "rules": [
    {
      "name": "applied-for-total-or-partial-available-area",
      "description": "Has the total or partial available area been applied for?"
    },
    {
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer",
      "config": {
        "layerName": "moorland",
        "tolerancePercent": 10,
        "maximumIntersectionPercent": 0
      },
      "description": "The parcel should not be on the moorland"
    }
  ],
  "applicationUnitOfMeasurement": "ha",
  "durationYears": 3,
  "startDate": "2025-01-01",
  "semanticVersion": "1.2.0",
  "displayOrder": 0,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 224
    },
    "version": "1.0.0"
  },
  "enabled": true,
  "display": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/csam3-herbal-leys",
  "availability": {
    "type": "partial"
  }
}
```

</details>

## Version 1.1.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | CSAM3               |
| Description             | Herbal leys         |
| Semantic version        | 1.1.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | ha                  |
| Duration (years)        | 1                   |
| Start date              | 2025-01-01          |
| Display order           | 8                   |
| Group ID                | 4                   |
| Availability            | —                   |
| Payment                 | £224 per ha         |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`tolerancePercent`: 10<br>`maximumIntersectionPercent`: 0 | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "CSAM3",
  "description": "Herbal leys",
  "payment": {
    "ratePerUnitGbp": 224
  },
  "rules": [
    {
      "name": "applied-for-total-or-partial-available-area",
      "description": "Has the total or partial available area been applied for?"
    },
    {
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer",
      "config": {
        "layerName": "moorland",
        "tolerancePercent": 10,
        "maximumIntersectionPercent": 0
      },
      "description": "The parcel should not be on the moorland"
    }
  ],
  "applicationUnitOfMeasurement": "ha",
  "durationYears": 1,
  "startDate": "2025-01-01",
  "semanticVersion": "1.1.0",
  "displayOrder": 8,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 224
    },
    "version": "1.0.0"
  },
  "enabled": true,
  "display": true,
  "groupId": 4
}
```

</details>

## Version 1.0.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | CSAM3               |
| Description             | Herbal leys         |
| Semantic version        | 1.0.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | ha                  |
| Duration (years)        | 1                   |
| Start date              | 2025-01-01          |
| Display order           | 8                   |
| Group ID                | 4                   |
| Availability            | —                   |
| Payment                 | £224 per ha         |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                                         | Description                                               | Configuration                                                                      | Caveat message |
| ------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `applied-for-total-or-partial-available-area`                | Has the total or partial available area been applied for? | —                                                                                  | —              |
| `parcel-intersection-does-not-exceed-maximum-for-data-layer` | The parcel should not be on the moorland                  | `layerName`: moorland<br>`tolerancePercent`: 10<br>`maximumIntersectionPercent`: 0 | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "CSAM3",
  "description": "Herbal leys",
  "payment": {
    "ratePerUnitGbp": 224
  },
  "rules": [
    {
      "name": "applied-for-total-or-partial-available-area",
      "description": "Has the total or partial available area been applied for?"
    },
    {
      "name": "parcel-intersection-does-not-exceed-maximum-for-data-layer",
      "config": {
        "layerName": "moorland",
        "tolerancePercent": 10,
        "maximumIntersectionPercent": 0
      },
      "description": "The parcel should not be on the moorland"
    }
  ],
  "applicationUnitOfMeasurement": "ha",
  "durationYears": 1,
  "startDate": "2025-01-01",
  "semanticVersion": "1.0.0",
  "displayOrder": 8,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 224
    },
    "version": "1.0.0"
  },
  "enabled": true,
  "display": true,
  "groupId": 4
}
```

</details>
