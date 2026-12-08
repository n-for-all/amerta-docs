---
title: Get Matched Variant
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-matched-variant](../README.md) / getMatchedVariant

# Function: getMatchedVariant()

> **getMatchedVariant**(`product`, `variantOptions`, `allOptions`): \{ `barcode?`: `string` \| `null`; `height?`: `number` \| `null`; `id?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](../../../../../payload-types/interfaces/ProductMedia.md) \| `null`; `length?`: `number` \| `null`; `price`: `number`; `quantity?`: `number` \| `null`; `requires_shipping?`: `boolean` \| `null`; `salePrice?`: `number` \| `null`; `sku?`: `string` \| `null`; `stockStatus?`: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`; `trackInventory?`: `boolean` \| `null`; `variant`: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}; `weight?`: `number` \| `null`; `width?`: `number` \| `null`; \} \| `undefined`

Defined in: [amerta/theme/utilities/get-matched-variant.ts:4](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-matched-variant.ts#L4)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `product` | [`Product`](../../../../../payload-types/interfaces/Product.md) |
| `variantOptions` | \{ `option`: `string` \| [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md); `value`: `string`; \}[] |
| `allOptions` | [`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md)[] |

## Returns

\{ `barcode?`: `string` \| `null`; `height?`: `number` \| `null`; `id?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](../../../../../payload-types/interfaces/ProductMedia.md) \| `null`; `length?`: `number` \| `null`; `price`: `number`; `quantity?`: `number` \| `null`; `requires_shipping?`: `boolean` \| `null`; `salePrice?`: `number` \| `null`; `sku?`: `string` \| `null`; `stockStatus?`: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`; `trackInventory?`: `boolean` \| `null`; `variant`: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}; `weight?`: `number` \| `null`; `width?`: `number` \| `null`; \}

### barcode?

> `optional` **barcode**: `string` \| `null`

### height?

> `optional` **height**: `number` \| `null`

### id?

> `optional` **id**: `string` \| `null`

### image?

> `optional` **image**: `string` \| [`ProductMedia`](../../../../../payload-types/interfaces/ProductMedia.md) \| `null`

### length?

> `optional` **length**: `number` \| `null`

### price

> **price**: `number`

### quantity?

> `optional` **quantity**: `number` \| `null`

### requires\_shipping?

> `optional` **requires\_shipping**: `boolean` \| `null`

### salePrice?

> `optional` **salePrice**: `number` \| `null`

### sku?

> `optional` **sku**: `string` \| `null`

### stockStatus?

> `optional` **stockStatus**: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`

### trackInventory?

> `optional` **trackInventory**: `boolean` \| `null`

### variant

> **variant**: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}

Map of Option IDs to selected values

#### Index Signature

\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}

### weight?

> `optional` **weight**: `number` \| `null`

### width?

> `optional` **width**: `number` \| `null`

`undefined`
