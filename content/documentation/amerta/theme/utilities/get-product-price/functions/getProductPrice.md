---
title: Get Product Price
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-product-price](../README.md) / getProductPrice

# Function: getProductPrice()

> **getProductPrice**(`product`, `variantOptions?`): \{ `price`: `number`; `salePrice`: `number` \| `null`; `type`: `string`; \}

Defined in: [amerta/theme/utilities/get-product-price.ts:4](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-product-price.ts#L4)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `product` | [`Product`](../../../../../payload-types/interfaces/Product.md) |
| `variantOptions?` | \{ `option`: `string` \| [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md); `value`: `string`; \}[] |

## Returns

\{ `price`: `number`; `salePrice`: `number` \| `null`; `type`: `string`; \}

### price

> **price**: `number`

### salePrice

> **salePrice**: `number` \| `null`

### type

> **type**: `string` = `"simple"`
