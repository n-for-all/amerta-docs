---
title: Get Product Pricing
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-product-pricing](../README.md) / getProductPricing

# Function: getProductPricing()

> **getProductPricing**(`product`, `currency`): \{ `currency`: [`Currency`](../../../../../payload-types/interfaces/Currency.md); `maxPrice?`: `undefined`; `minPrice?`: `undefined`; `price`: `number`; `quantity`: `number`; `salePrice`: `number` \| `null`; `trackInventory`: `boolean`; `type`: `string`; `variants?`: `undefined`; \} \| \{ `currency`: [`Currency`](../../../../../payload-types/interfaces/Currency.md); `maxPrice?`: `undefined`; `minPrice?`: `undefined`; `price`: `number`; `quantity`: `number`; `salePrice`: `number`; `trackInventory?`: `undefined`; `type`: `string`; `variants`: `never`[]; \} \| \{ `currency`: [`Currency`](../../../../../payload-types/interfaces/Currency.md); `maxPrice`: `number`; `minPrice`: `number`; `price`: `number`; `quantity?`: `undefined`; `salePrice?`: `undefined`; `trackInventory?`: `undefined`; `type`: `string`; `variants`: \{ `barcode`: `string` \| `null` \| `undefined`; `image`: `string` \| [`ProductMedia`](../../../../../payload-types/interfaces/ProductMedia.md) \| `null` \| `undefined`; `price`: `number`; `quantity`: `number`; `salePrice`: `number` \| `null`; `sku`: `string` \| `null` \| `undefined`; `stockStatus`: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"`; `trackInventory`: `boolean`; `variantOptions`: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}; \}[]; \} \| `null`

Defined in: [amerta/theme/utilities/get-product-pricing.ts:3](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-product-pricing.ts#L3)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `product` | [`Product`](../../../../../payload-types/interfaces/Product.md) |
| `currency` | [`Currency`](../../../../../payload-types/interfaces/Currency.md) |

## Returns

\{ `currency`: [`Currency`](../../../../../payload-types/interfaces/Currency.md); `maxPrice?`: `undefined`; `minPrice?`: `undefined`; `price`: `number`; `quantity`: `number`; `salePrice`: `number` \| `null`; `trackInventory`: `boolean`; `type`: `string`; `variants?`: `undefined`; \} \| \{ `currency`: [`Currency`](../../../../../payload-types/interfaces/Currency.md); `maxPrice?`: `undefined`; `minPrice?`: `undefined`; `price`: `number`; `quantity`: `number`; `salePrice`: `number`; `trackInventory?`: `undefined`; `type`: `string`; `variants`: `never`[]; \} \| \{ `currency`: [`Currency`](../../../../../payload-types/interfaces/Currency.md); `maxPrice`: `number`; `minPrice`: `number`; `price`: `number`; `quantity?`: `undefined`; `salePrice?`: `undefined`; `trackInventory?`: `undefined`; `type`: `string`; `variants`: \{ `barcode`: `string` \| `null` \| `undefined`; `image`: `string` \| [`ProductMedia`](../../../../../payload-types/interfaces/ProductMedia.md) \| `null` \| `undefined`; `price`: `number`; `quantity`: `number`; `salePrice`: `number` \| `null`; `sku`: `string` \| `null` \| `undefined`; `stockStatus`: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"`; `trackInventory`: `boolean`; `variantOptions`: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}; \}[]; \} \| `null`
