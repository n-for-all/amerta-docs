---
title: Parse Search Filters
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/parse-search-filters](../README.md) / parseSearchFilters

# Function: parseSearchFilters()

> **parseSearchFilters**(`query`, `options`, `allowCollectionFilter?`): \{ `sortQuery`: `any`; `whereQuery`: `any`; \}

Defined in: [amerta/theme/utilities/parse-search-filters.ts:3](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/parse-search-filters.ts#L3)

## Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `query` | \{\[`key`: `string`\]: `string` \| `string`[] \| `undefined`; \} | `undefined` |
| `options` | [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md)[] | `undefined` |
| `allowCollectionFilter` | `boolean` | `true` |

## Returns

\{ `sortQuery`: `any`; `whereQuery`: `any`; \}

### sortQuery

> **sortQuery**: `any`

### whereQuery

> **whereQuery**: `any`
