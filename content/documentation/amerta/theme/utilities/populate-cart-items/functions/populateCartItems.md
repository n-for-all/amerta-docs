---
title: Populate Cart Items
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/populate-cart-items](../README.md) / populateCartItems

# Function: populateCartItems()

> **populateCartItems**(`items`, `payload`): `Promise`\<\{ `id?`: `string` \| `null`; `price`: `number`; `product`: `string` \| [`Product`](../../../../../payload-types/interfaces/Product.md); `quantity`: `number`; `salePrice?`: `number` \| `null`; `variantOptions?`: \{ `id?`: `string` \| `null`; `option`: `string` \| [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md); `value`: `string`; \}[] \| `null`; \}[] \| `null` \| `undefined`\>

Defined in: [amerta/theme/utilities/populate-cart-items.ts:6](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/populate-cart-items.ts#L6)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `items` | \{ `id?`: `string` \| `null`; `price`: `number`; `product`: `string` \| [`Product`](../../../../../payload-types/interfaces/Product.md); `quantity`: `number`; `salePrice?`: `number` \| `null`; `variantOptions?`: \{ `id?`: `string` \| `null`; `option`: `string` \| [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md); `value`: `string`; \}[] \| `null`; \}[] \| `null` \| `undefined` |
| `payload` | `BasePayload` |

## Returns

`Promise`\<\{ `id?`: `string` \| `null`; `price`: `number`; `product`: `string` \| [`Product`](../../../../../payload-types/interfaces/Product.md); `quantity`: `number`; `salePrice?`: `number` \| `null`; `variantOptions?`: \{ `id?`: `string` \| `null`; `option`: `string` \| [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md); `value`: `string`; \}[] \| `null`; \}[] \| `null` \| `undefined`\>
