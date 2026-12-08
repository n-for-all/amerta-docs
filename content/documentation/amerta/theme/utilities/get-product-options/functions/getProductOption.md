---
title: Get Product Option
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-product-options](../README.md) / getProductOption

# Function: getProductOption()

> **getProductOption**(`optionId`): `Promise`\<[`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md) \| `null`\>

Defined in: [amerta/theme/utilities/get-product-options.ts:39](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-product-options.ts#L39)

Fetches a single product option by ID

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `optionId` | `string` | Product option ID |

## Returns

`Promise`\<[`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md) \| `null`\>

ProductOption object or null if not found
