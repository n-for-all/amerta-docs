---
title: Get Tax Rates By Country
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/calculate-tax](../README.md) / getTaxRatesByCountry

# Function: getTaxRatesByCountry()

> **getTaxRatesByCountry**(`countryId`): `Promise`\<`Omit`\<`TaxCalculationResult`, `"taxAmount"`\>\>

Defined in: [amerta/theme/utilities/calculate-tax.ts:127](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-tax.ts#L127)

Fetch tax rates for a specific country (without calculating amount)

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `countryId` | `string` | The country ID to fetch taxes for |

## Returns

`Promise`\<`Omit`\<`TaxCalculationResult`, `"taxAmount"`\>\>

Tax rates information
