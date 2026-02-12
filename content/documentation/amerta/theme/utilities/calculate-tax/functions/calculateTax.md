---
title: Calculate Tax
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/calculate-tax](../README.md) / calculateTax

# Function: calculateTax()

> **calculateTax**(`country`, `amount`): `Promise`\<`TaxCalculationResult`\>

Defined in: [amerta/theme/utilities/calculate-tax.ts:27](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-tax.ts#L27)

Calculate tax for a given country and amount

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `country` | `string` \| [`Country`](../../../../../payload-types/interfaces/Country.md) | The country to fetch taxes for |
| `amount` | `number` | The taxable amount (subtotal - discount + shipping) |

## Returns

`Promise`\<`TaxCalculationResult`\>

Tax calculation result with rates and amounts
