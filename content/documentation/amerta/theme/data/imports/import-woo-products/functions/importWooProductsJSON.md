---
title: Import Woo Products JSON
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/theme/data/imports/import-woo-products](../README.md) / importWooProductsJSON

# Function: importWooProductsJSON()

> **importWooProductsJSON**(`req`, `products`, `options?`): `Promise`\<\{ `logs`: `string`[]; `success`: `boolean`; \}\>

Defined in: [amerta/theme/data/imports/import-woo-products.ts:391](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/data/imports/import-woo-products.ts#L391)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `req` | `PayloadRequest` |
| `products` | `any`[] |
| `options` | \{ `onProgress?`: (`data`) => `void`; `signal?`: `AbortSignal`; \} |
| `options.onProgress?` | (`data`) => `void` |
| `options.signal?` | `AbortSignal` |

## Returns

`Promise`\<\{ `logs`: `string`[]; `success`: `boolean`; \}\>
