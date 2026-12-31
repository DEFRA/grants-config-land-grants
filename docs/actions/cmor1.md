# CMOR1 — Assess moorland and produce a written record

Configured in `configurations/land-grants/actions_config/CMOR1/`. 3 version(s) documented, newest first.

## Version 2.1.0

### Configuration

| Field                   | Value                                        |
| ----------------------- | -------------------------------------------- |
| Code                    | CMOR1                                        |
| Description             | Assess moorland and produce a written record |
| Semantic version        | 2.1.0                                        |
| Enabled                 | Yes                                          |
| Returned by Parcels API | Yes                                          |
| Unit of measurement     | ha                                           |
| Duration (years)        | 1                                            |
| Start date              | 2025-01-01                                   |
| Display order           | 1                                            |
| Group ID                | 1                                            |
| Availability            | total                                        |
| Payment                 | £10.6 per ha                                 |
| Payment method          | default-calculation                          |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                                           | Configuration                                                                      | Caveat message                          |
| ----------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------- |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                                       | `layerName`: moorland<br>`minimumIntersectionPercent`: 50<br>`tolerancePercent`: 1 | —                                       |
| `applied-for-total-available-area`        | Has the total available area been applied for?                        | —                                                                                  | —                                       |
| `hefer-consent-required`                  | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0                            | A hefer is needed from Historic England |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "availability": {
    "type": "total"
  },
  "code": "CMOR1",
  "description": "Assess moorland and produce a written record",
  "display": true,
  "displayOrder": 1,
  "durationYears": 1,
  "enabled": true,
  "groupId": 1,
  "payment": {
    "ratePerAgreementPerYearGbp": 272,
    "ratePerUnitGbp": 10.6
  },
  "paymentMethod": {
    "config": {
      "ratePerAgreementPerYearGbp": 272,
      "ratePerUnitGbp": 10.6
    },
    "name": "default-calculation",
    "version": "2.0.0"
  },
  "rules": [
    {
      "config": {
        "layerName": "moorland",
        "minimumIntersectionPercent": 50,
        "tolerancePercent": 1
      },
      "description": "Is this parcel on the moorland?",
      "name": "parcel-has-intersection-with-data-layer",
      "version": "1.0.0"
    },
    {
      "description": "Has the total available area been applied for?",
      "name": "applied-for-total-available-area",
      "version": "1.0.0"
    },
    {
      "config": {
        "caveatDescription": "A hefer is needed from Historic England",
        "layerName": "historic_features",
        "tolerancePercent": 0
      },
      "description": "Does the site require a Historic Environment Farm Environment Record?",
      "name": "hefer-consent-required"
    }
  ],
  "semanticVersion": "2.1.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 2.0.0

### Configuration

| Field                   | Value                                        |
| ----------------------- | -------------------------------------------- |
| Code                    | CMOR1                                        |
| Description             | Assess moorland and produce a written record |
| Semantic version        | 2.0.0                                        |
| Enabled                 | Yes                                          |
| Returned by Parcels API | Yes                                          |
| Unit of measurement     | ha                                           |
| Duration (years)        | 1                                            |
| Start date              | 2025-01-01                                   |
| Display order           | 1                                            |
| Group ID                | 1                                            |
| Availability            | —                                            |
| Payment                 | £10.6 per ha                                 |
| Payment method          | default-calculation                          |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                                           | Configuration                                                                      | Caveat message                          |
| ----------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------- |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                                       | `layerName`: moorland<br>`tolerancePercent`: 1<br>`minimumIntersectionPercent`: 50 | —                                       |
| `applied-for-total-available-area`        | Has the total available area been applied for?                        | —                                                                                  | —                                       |
| `hefer-consent-required`                  | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0                            | A hefer is needed from Historic England |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "CMOR1",
  "description": "Assess moorland and produce a written record",
  "payment": {
    "ratePerUnitGbp": 10.6,
    "ratePerAgreementPerYearGbp": 272
  },
  "rules": [
    {
      "name": "parcel-has-intersection-with-data-layer",
      "config": {
        "layerName": "moorland",
        "tolerancePercent": 1,
        "minimumIntersectionPercent": 50
      },
      "version": "1.0.0",
      "description": "Is this parcel on the moorland?"
    },
    {
      "name": "applied-for-total-available-area",
      "version": "1.0.0",
      "description": "Has the total available area been applied for?"
    },
    {
      "name": "hefer-consent-required",
      "config": {
        "layerName": "historic_features",
        "tolerancePercent": 0,
        "caveatDescription": "A hefer is needed from Historic England"
      },
      "description": "Does the site require a Historic Environment Farm Environment Record?"
    }
  ],
  "applicationUnitOfMeasurement": "ha",
  "durationYears": 1,
  "startDate": "2025-01-01",
  "semanticVersion": "2.0.0",
  "displayOrder": 1,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 10.6,
      "ratePerAgreementPerYearGbp": 272
    },
    "version": "2.0.0"
  },
  "enabled": true,
  "display": true,
  "groupId": 1
}
```

</details>

## Version 1.0.0

### Configuration

| Field                   | Value                                        |
| ----------------------- | -------------------------------------------- |
| Code                    | CMOR1                                        |
| Description             | Assess moorland and produce a written record |
| Semantic version        | 1.0.0                                        |
| Enabled                 | Yes                                          |
| Returned by Parcels API | Yes                                          |
| Unit of measurement     | ha                                           |
| Duration (years)        | 1                                            |
| Start date              | 2025-01-01                                   |
| Display order           | 1                                            |
| Group ID                | 1                                            |
| Availability            | —                                            |
| Payment                 | £10.6 per ha                                 |
| Payment method          | default-calculation                          |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                    | Configuration                                                                      | Caveat message |
| ----------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                | `layerName`: moorland<br>`tolerancePercent`: 1<br>`minimumIntersectionPercent`: 50 | —              |
| `applied-for-total-available-area`        | Has the total available area been applied for? | —                                                                                  | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "CMOR1",
  "description": "Assess moorland and produce a written record",
  "payment": {
    "ratePerUnitGbp": 10.6,
    "ratePerAgreementPerYearGbp": 272
  },
  "rules": [
    {
      "name": "parcel-has-intersection-with-data-layer",
      "config": {
        "layerName": "moorland",
        "tolerancePercent": 1,
        "minimumIntersectionPercent": 50
      },
      "version": "1.0.0",
      "description": "Is this parcel on the moorland?"
    },
    {
      "name": "applied-for-total-available-area",
      "version": "1.0.0",
      "description": "Has the total available area been applied for?"
    }
  ],
  "applicationUnitOfMeasurement": "ha",
  "durationYears": 1,
  "startDate": "2025-01-01",
  "semanticVersion": "1.0.0",
  "displayOrder": 1,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 10.6,
      "ratePerAgreementPerYearGbp": 272
    }
  },
  "enabled": true,
  "display": true,
  "groupId": 1
}
```

</details>
