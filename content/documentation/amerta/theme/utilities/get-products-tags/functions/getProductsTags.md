---
title: Get Products Tags
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-products-tags](../README.md) / getProductsTags

# Function: getProductsTags()

> **getProductsTags**(`__namedParameters`, `salesChannel`, `enabledOnly?`): `Promise`\<`PaginatedDocs`\<[`ProductTag`](../../../../../payload-types/interfaces/ProductTag.md)\>\>

Defined in: [amerta/theme/utilities/get-products-tags.ts:6](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-products-tags.ts#L6)

## Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `__namedParameters` | \{ `limit?`: `number`; `locale`: `any`; `page`: `any`; \} | `undefined` |
| `__namedParameters.limit?` | `number` | `10` |
| `__namedParameters.locale` | `any` | `undefined` |
| `__namedParameters.page` | `any` | `undefined` |
| `salesChannel` | [`SalesChannel`](../../../../../payload-types/interfaces/SalesChannel.md) | `undefined` |
| `enabledOnly` | `boolean` | `true` |

## Returns

`Promise`\<`PaginatedDocs`\<[`ProductTag`](../../../../../payload-types/interfaces/ProductTag.md)\>\>
