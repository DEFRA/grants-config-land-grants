# UPL10 — Shepherding livestock on moorland (remove stock for at least 8 months)

Configured in `configurations/land-grants/actions_config/UPL10/`. 3 version(s) documented, newest first.

## Version 1.2.0

### Configuration

| Field                   | Value                                                                  |
| ----------------------- | ---------------------------------------------------------------------- |
| Code                    | UPL10                                                                  |
| Description             | Shepherding livestock on moorland (remove stock for at least 8 months) |
| Semantic version        | 1.2.0                                                                  |
| Enabled                 | Yes                                                                    |
| Returned by Parcels API | No                                                                     |
| Unit of measurement     | ha                                                                     |
| Duration (years)        | 1                                                                      |
| Start date              | 2025-01-01                                                             |
| Display order           | 6                                                                      |
| Group ID                | 3                                                                      |
| Availability            | total                                                                  |
| Payment                 | £102 per ha                                                            |
| Payment method          | default-calculation                                                    |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                                           | Configuration                                                                      | Caveat message                             |
| ----------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------ |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                                       | `layerName`: moorland<br>`minimumIntersectionPercent`: 50<br>`tolerancePercent`: 1 | —                                          |
| `applied-for-total-available-area`        | Has the total available area been applied for?                        | —                                                                                  | —                                          |
| `sssi-consent-required`                   | Is the site of special scientific interest?                           | `layerName`: sssi<br>`tolerancePercent`: 1                                         | A consent is required from Natural England |
| `hefer-consent-required`                  | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0                            | A hefer is needed from Historic England    |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "availability": {
    "type": "total"
  },
  "code": "UPL10",
  "description": "Shepherding livestock on moorland (remove stock for at least 8 months)",
  "display": false,
  "displayOrder": 6,
  "durationYears": 1,
  "enabled": true,
  "groupId": 3,
  "payment": {
    "ratePerUnitGbp": 102
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 102
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "layerName": "moorland",
        "minimumIntersectionPercent": 50,
        "tolerancePercent": 1
      },
      "description": "Is this parcel on the moorland?",
      "name": "parcel-has-intersection-with-data-layer"
    },
    {
      "description": "Has the total available area been applied for?",
      "name": "applied-for-total-available-area"
    },
    {
      "config": {
        "caveatDescription": "A consent is required from Natural England",
        "layerName": "sssi",
        "tolerancePercent": 1
      },
      "description": "Is the site of special scientific interest?",
      "name": "sssi-consent-required"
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
  "semanticVersion": "1.2.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 1.1.0

### Configuration

| Field                   | Value                                                                  |
| ----------------------- | ---------------------------------------------------------------------- |
| Code                    | UPL10                                                                  |
| Description             | Shepherding livestock on moorland (remove stock for at least 8 months) |
| Semantic version        | 1.1.0                                                                  |
| Enabled                 | Yes                                                                    |
| Returned by Parcels API | Yes                                                                    |
| Unit of measurement     | ha                                                                     |
| Duration (years)        | 1                                                                      |
| Start date              | 2025-01-01                                                             |
| Display order           | 6                                                                      |
| Group ID                | 3                                                                      |
| Availability            | total                                                                  |
| Payment                 | £102 per ha                                                            |
| Payment method          | default-calculation                                                    |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                                           | Configuration                                                                      | Caveat message                             |
| ----------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------ |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                                       | `layerName`: moorland<br>`minimumIntersectionPercent`: 50<br>`tolerancePercent`: 1 | —                                          |
| `applied-for-total-available-area`        | Has the total available area been applied for?                        | —                                                                                  | —                                          |
| `sssi-consent-required`                   | Is the site of special scientific interest?                           | `layerName`: sssi<br>`tolerancePercent`: 1                                         | A consent is required from Natural England |
| `hefer-consent-required`                  | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0                            | A hefer is needed from Historic England    |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "ha",
  "availability": {
    "type": "total"
  },
  "code": "UPL10",
  "description": "Shepherding livestock on moorland (remove stock for at least 8 months)",
  "display": true,
  "displayOrder": 6,
  "durationYears": 1,
  "enabled": true,
  "groupId": 3,
  "payment": {
    "ratePerUnitGbp": 102
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 102
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "layerName": "moorland",
        "minimumIntersectionPercent": 50,
        "tolerancePercent": 1
      },
      "description": "Is this parcel on the moorland?",
      "name": "parcel-has-intersection-with-data-layer"
    },
    {
      "description": "Has the total available area been applied for?",
      "name": "applied-for-total-available-area"
    },
    {
      "config": {
        "caveatDescription": "A consent is required from Natural England",
        "layerName": "sssi",
        "tolerancePercent": 1
      },
      "description": "Is the site of special scientific interest?",
      "name": "sssi-consent-required"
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
  "semanticVersion": "1.1.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 1.0.0

### Configuration

| Field                   | Value                                                                  |
| ----------------------- | ---------------------------------------------------------------------- |
| Code                    | UPL10                                                                  |
| Description             | Shepherding livestock on moorland (remove stock for at least 8 months) |
| Semantic version        | 1.0.0                                                                  |
| Enabled                 | Yes                                                                    |
| Returned by Parcels API | Yes                                                                    |
| Unit of measurement     | ha                                                                     |
| Duration (years)        | 1                                                                      |
| Start date              | 2025-01-01                                                             |
| Display order           | 6                                                                      |
| Group ID                | 3                                                                      |
| Availability            | —                                                                      |
| Payment                 | £102 per ha                                                            |
| Payment method          | default-calculation                                                    |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                                           | Configuration                                                                      | Caveat message                             |
| ----------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------ |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                                       | `layerName`: moorland<br>`tolerancePercent`: 1<br>`minimumIntersectionPercent`: 50 | —                                          |
| `applied-for-total-available-area`        | Has the total available area been applied for?                        | —                                                                                  | —                                          |
| `sssi-consent-required`                   | Is the site of special scientific interest?                           | `layerName`: sssi<br>`tolerancePercent`: 1                                         | A consent is required from Natural England |
| `hefer-consent-required`                  | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0                            | A hefer is needed from Historic England    |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "UPL10",
  "description": "Shepherding livestock on moorland (remove stock for at least 8 months)",
  "payment": {
    "ratePerUnitGbp": 102
  },
  "rules": [
    {
      "name": "parcel-has-intersection-with-data-layer",
      "config": {
        "layerName": "moorland",
        "tolerancePercent": 1,
        "minimumIntersectionPercent": 50
      },
      "description": "Is this parcel on the moorland?"
    },
    {
      "name": "applied-for-total-available-area",
      "description": "Has the total available area been applied for?"
    },
    {
      "name": "sssi-consent-required",
      "config": {
        "layerName": "sssi",
        "tolerancePercent": 1,
        "caveatDescription": "A consent is required from Natural England"
      },
      "description": "Is the site of special scientific interest?"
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
  "semanticVersion": "1.0.0",
  "displayOrder": 6,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 102
    },
    "version": "1.0.0"
  },
  "enabled": true,
  "display": true,
  "groupId": 3
}
```

</details>
