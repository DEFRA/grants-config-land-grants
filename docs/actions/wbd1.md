# WBD1 — Manage ponds

[Guidance on GOV.UK](https://www.gov.uk/find-funding-for-land-or-farms/wbd1-manage-ponds)

Configured in `configurations/land-grants/actions_config/WBD1/`. 4 version(s) documented, newest first.

## Version 1.3.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | WBD1                |
| Description             | Manage ponds        |
| Semantic version        | 1.3.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | No                  |
| Unit of measurement     | count               |
| Duration (years)        | 3                   |
| Start date              | 2026-10-18          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | —                   |
| Payment                 | £257 per count      |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                               | Description                                                           | Configuration                                           | Caveat message                          |
| -------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- |
| `hefer-consent-required`                           | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0 | A hefer is needed from Historic England |
| `parcel-has-valid-land-cover`                      | Does the site have a compatible land covers?                          | —                                                       | —                                       |
| `pond-check-required<br>(`manual-check-required`)` | Check that ponds on the land meet the action criteria                 | —                                                       | A manual pond check is required         |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "count",
  "code": "WBD1",
  "description": "Manage ponds",
  "display": false,
  "displayOrder": 0,
  "displayUnit": "pond",
  "displayUnitPlural": "ponds",
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/wbd1-manage-ponds",
  "payment": {
    "ratePerUnitGbp": 257
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 257
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "caveatDescription": "A hefer is needed from Historic England",
        "layerName": "historic_features",
        "tolerancePercent": 0
      },
      "description": "Does the site require a Historic Environment Farm Environment Record?",
      "name": "hefer-consent-required"
    },
    {
      "description": "Does the site have a compatible land covers?",
      "name": "parcel-has-valid-land-cover"
    },
    {
      "config": {
        "caveatDescription": "A manual pond check is required"
      },
      "description": "Check that ponds on the land meet the action criteria",
      "name": "pond-check-required",
      "type": "manual-check-required"
    }
  ],
  "semanticVersion": "1.3.0",
  "startDate": "2026-10-18"
}
```

</details>

## Version 1.2.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | WBD1                |
| Description             | Manage ponds        |
| Semantic version        | 1.2.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | count               |
| Duration (years)        | 3                   |
| Start date              | 2026-10-18          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | —                   |
| Payment                 | £257 per count      |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                               | Description                                                           | Configuration                                           | Caveat message                          |
| -------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- |
| `hefer-consent-required`                           | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0 | A hefer is needed from Historic England |
| `parcel-has-valid-land-cover`                      | Does the site have a compatible land covers?                          | —                                                       | —                                       |
| `pond-check-required<br>(`manual-check-required`)` | Check that ponds on the land meet the action criteria                 | —                                                       | A manual pond check is required         |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "count",
  "code": "WBD1",
  "description": "Manage ponds",
  "display": true,
  "displayOrder": 0,
  "displayUnit": "pond",
  "displayUnitPlural": "ponds",
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/wbd1-manage-ponds",
  "payment": {
    "ratePerUnitGbp": 257
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 257
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "caveatDescription": "A hefer is needed from Historic England",
        "layerName": "historic_features",
        "tolerancePercent": 0
      },
      "description": "Does the site require a Historic Environment Farm Environment Record?",
      "name": "hefer-consent-required"
    },
    {
      "description": "Does the site have a compatible land covers?",
      "name": "parcel-has-valid-land-cover"
    },
    {
      "config": {
        "caveatDescription": "A manual pond check is required"
      },
      "description": "Check that ponds on the land meet the action criteria",
      "name": "pond-check-required",
      "type": "manual-check-required"
    }
  ],
  "semanticVersion": "1.2.0",
  "startDate": "2026-10-18"
}
```

</details>

## Version 1.1.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | WBD1                |
| Description             | Manage ponds        |
| Semantic version        | 1.1.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | count               |
| Duration (years)        | 3                   |
| Start date              | 2026-10-18          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | —                   |
| Payment                 | £257 per count      |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                               | Description                                                           | Configuration                                           | Caveat message                          |
| -------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- |
| `hefer-consent-required`                           | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0 | A hefer is needed from Historic England |
| `pond-check-required<br>(`manual-check-required`)` | Check that ponds on the land meet the action criteria                 | —                                                       | A manual pond check is required         |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "count",
  "code": "WBD1",
  "description": "Manage ponds",
  "display": true,
  "displayOrder": 0,
  "displayUnit": "pond",
  "displayUnitPlural": "ponds",
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/wbd1-manage-ponds",
  "payment": {
    "ratePerUnitGbp": 257
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 257
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "caveatDescription": "A hefer is needed from Historic England",
        "layerName": "historic_features",
        "tolerancePercent": 0
      },
      "description": "Does the site require a Historic Environment Farm Environment Record?",
      "name": "hefer-consent-required"
    },
    {
      "config": {
        "caveatDescription": "A manual pond check is required"
      },
      "description": "Check that ponds on the land meet the action criteria",
      "name": "pond-check-required",
      "type": "manual-check-required"
    }
  ],
  "semanticVersion": "1.1.0",
  "startDate": "2026-10-18"
}
```

</details>

## Version 1.0.0

### Configuration

| Field                   | Value               |
| ----------------------- | ------------------- |
| Code                    | WBD1                |
| Description             | Manage ponds        |
| Semantic version        | 1.0.0               |
| Enabled                 | Yes                 |
| Returned by Parcels API | Yes                 |
| Unit of measurement     | count               |
| Duration (years)        | 3                   |
| Start date              | 2026-10-18          |
| Display order           | 0                   |
| Group ID                | —                   |
| Availability            | —                   |
| Payment                 | £257 per count      |
| Payment method          | default-calculation |

See the [configuration reference](./configuration-reference.md) for what each field means.

### Eligibility rules

| Rule                                               | Description                                                           | Configuration                                           | Caveat message                          |
| -------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- |
| `hefer-consent-required`                           | Does the site require a Historic Environment Farm Environment Record? | `layerName`: historic_features<br>`tolerancePercent`: 0 | A hefer is needed from Historic England |
| `pond-check-required<br>(`manual-check-required`)` | Check that ponds on the land meet the action criteria                 | —                                                       | A manual pond check is required         |

<details><summary>Raw config JSON</summary>

```json
{
  "applicationUnitOfMeasurement": "count",
  "code": "WBD1",
  "description": "Manage ponds",
  "display": true,
  "displayOrder": 0,
  "durationYears": 3,
  "enabled": true,
  "groupId": null,
  "guidanceUrl": "https://www.gov.uk/find-funding-for-land-or-farms/wbd1-manage-ponds",
  "payment": {
    "ratePerUnitGbp": 257
  },
  "paymentMethod": {
    "config": {
      "ratePerUnitGbp": 257
    },
    "name": "default-calculation",
    "version": "1.0.0"
  },
  "rules": [
    {
      "config": {
        "caveatDescription": "A hefer is needed from Historic England",
        "layerName": "historic_features",
        "tolerancePercent": 0
      },
      "description": "Does the site require a Historic Environment Farm Environment Record?",
      "name": "hefer-consent-required"
    },
    {
      "config": {
        "caveatDescription": "A manual pond check is required"
      },
      "description": "Check that ponds on the land meet the action criteria",
      "name": "pond-check-required",
      "type": "manual-check-required"
    }
  ],
  "semanticVersion": "1.0.0",
  "startDate": "2026-10-18"
}
```

</details>
