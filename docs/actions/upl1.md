# UPL1 — Moderate livestock grazing on moorland

Configured in `configurations/land-grants/actions_config/UPL1/`. 6 version(s) documented, newest first.

## Version 3.3.0

### Configuration

| Field                   | Value                                  |
| ----------------------- | -------------------------------------- |
| Code                    | UPL1                                   |
| Description             | Moderate livestock grazing on moorland |
| Semantic version        | 3.3.0                                  |
| Enabled                 | Yes                                    |
| Returned by Parcels API | No                                     |
| Unit of measurement     | ha                                     |
| Duration (years)        | 1                                      |
| Start date              | 2025-01-01                             |
| Display order           | 2                                      |
| Group ID                | 2                                      |
| Availability            | total                                  |
| Payment                 | £35 per ha                             |
| Payment method          | default-calculation                    |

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
  "code": "UPL1",
  "description": "Moderate livestock grazing on moorland",
  "display": false,
  "displayOrder": 2,
  "durationYears": 1,
  "enabled": true,
  "groupId": 2,
  "payment": {
    "ratePerUnitGbp": 35
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 35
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
  "semanticVersion": "3.3.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 3.2.0

### Configuration

| Field                   | Value                                  |
| ----------------------- | -------------------------------------- |
| Code                    | UPL1                                   |
| Description             | Moderate livestock grazing on moorland |
| Semantic version        | 3.2.0                                  |
| Enabled                 | Yes                                    |
| Returned by Parcels API | Yes                                    |
| Unit of measurement     | ha                                     |
| Duration (years)        | 1                                      |
| Start date              | 2025-01-01                             |
| Display order           | 2                                      |
| Group ID                | 2                                      |
| Availability            | total                                  |
| Payment                 | £35 per ha                             |
| Payment method          | default-calculation                    |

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
  "code": "UPL1",
  "description": "Moderate livestock grazing on moorland",
  "display": true,
  "displayOrder": 2,
  "durationYears": 1,
  "enabled": true,
  "groupId": 2,
  "payment": {
    "ratePerUnitGbp": 35
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 35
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
  "semanticVersion": "3.2.0",
  "startDate": "2025-01-01"
}
```

</details>

## Version 3.1.0

### Configuration

| Field                   | Value                                  |
| ----------------------- | -------------------------------------- |
| Code                    | UPL1                                   |
| Description             | Moderate livestock grazing on moorland |
| Semantic version        | 3.1.0                                  |
| Enabled                 | Yes                                    |
| Returned by Parcels API | Yes                                    |
| Unit of measurement     | ha                                     |
| Duration (years)        | 1                                      |
| Start date              | 2025-01-01                             |
| Display order           | 2                                      |
| Group ID                | 2                                      |
| Availability            | —                                      |
| Payment                 | £35 per ha                             |
| Payment method          | default-calculation                    |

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
  "code": "UPL1",
  "description": "Moderate livestock grazing on moorland",
  "payment": {
    "ratePerUnitGbp": 35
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
  "semanticVersion": "3.1.0",
  "displayOrder": 2,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 35
    },
    "version": "1.0.0"
  },
  "enabled": true,
  "display": true,
  "groupId": 2
}
```

</details>

## Version 3.0.0

### Configuration

| Field                   | Value                                  |
| ----------------------- | -------------------------------------- |
| Code                    | UPL1                                   |
| Description             | Moderate livestock grazing on moorland |
| Semantic version        | 3.0.0                                  |
| Enabled                 | Yes                                    |
| Returned by Parcels API | Yes                                    |
| Unit of measurement     | ha                                     |
| Duration (years)        | 1                                      |
| Start date              | 2025-01-01                             |
| Display order           | 2                                      |
| Group ID                | 2                                      |
| Availability            | —                                      |
| Payment                 | £20 per ha                             |
| Payment method          | default-calculation                    |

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
  "code": "UPL1",
  "description": "Moderate livestock grazing on moorland",
  "payment": {
    "ratePerUnitGbp": 20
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
  "semanticVersion": "3.0.0",
  "displayOrder": 2,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 20
    }
  },
  "enabled": true,
  "display": true,
  "groupId": 2
}
```

</details>

## Version 2.0.0

### Configuration

| Field                   | Value                                  |
| ----------------------- | -------------------------------------- |
| Code                    | UPL1                                   |
| Description             | Moderate livestock grazing on moorland |
| Semantic version        | 2.0.0                                  |
| Enabled                 | Yes                                    |
| Returned by Parcels API | Yes                                    |
| Unit of measurement     | ha                                     |
| Duration (years)        | 1                                      |
| Start date              | 2025-01-01                             |
| Display order           | 2                                      |
| Group ID                | 2                                      |
| Availability            | —                                      |
| Payment                 | £20 per ha                             |
| Payment method          | default-calculation                    |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                    | Configuration                                                                      | Caveat message                             |
| ----------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------ |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                | `layerName`: moorland<br>`tolerancePercent`: 1<br>`minimumIntersectionPercent`: 50 | —                                          |
| `applied-for-total-available-area`        | Has the total available area been applied for? | —                                                                                  | —                                          |
| `sssi-consent-required`                   | Is the site of special scientific interest?    | `layerName`: sssi<br>`tolerancePercent`: 1                                         | A consent is required from Natural England |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "UPL1",
  "description": "Moderate livestock grazing on moorland",
  "payment": {
    "ratePerUnitGbp": 20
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
      "name": "sssi-consent-required",
      "config": {
        "layerName": "sssi",
        "tolerancePercent": 1,
        "caveatDescription": "A consent is required from Natural England"
      },
      "version": "1.0.0",
      "description": "Is the site of special scientific interest?"
    }
  ],
  "applicationUnitOfMeasurement": "ha",
  "durationYears": 1,
  "startDate": "2025-01-01",
  "semanticVersion": "2.0.0",
  "displayOrder": 2,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 20
    }
  },
  "enabled": true,
  "display": true,
  "groupId": 2
}
```

</details>

## Version 1.0.0

### Configuration

| Field                   | Value                                  |
| ----------------------- | -------------------------------------- |
| Code                    | UPL1                                   |
| Description             | Moderate livestock grazing on moorland |
| Semantic version        | 1.0.0                                  |
| Enabled                 | Yes                                    |
| Returned by Parcels API | Yes                                    |
| Unit of measurement     | ha                                     |
| Duration (years)        | 1                                      |
| Start date              | 2025-01-01                             |
| Display order           | 2                                      |
| Group ID                | 2                                      |
| Availability            | —                                      |
| Payment                 | £20 per ha                             |
| Payment method          | default-calculation                    |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                      | Description                                    | Configuration                                                                      | Caveat message |
| ----------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `parcel-has-intersection-with-data-layer` | Is this parcel on the moorland?                | `layerName`: moorland<br>`tolerancePercent`: 1<br>`minimumIntersectionPercent`: 50 | —              |
| `applied-for-total-available-area`        | Has the total available area been applied for? | —                                                                                  | —              |

<details><summary>Raw config JSON</summary>

```json
{
  "code": "UPL1",
  "description": "Moderate livestock grazing on moorland",
  "payment": {
    "ratePerUnitGbp": 20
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
  "displayOrder": 2,
  "paymentMethod": {
    "name": "default-calculation",
    "config": {
      "ratePerUnitGbp": 20
    }
  },
  "enabled": true,
  "display": true,
  "groupId": 2
}
```

</details>
