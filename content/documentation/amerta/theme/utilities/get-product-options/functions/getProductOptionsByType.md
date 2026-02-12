---
title: Get Product Options By Type
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-product-options](../README.md) / getProductOptionsByType

# Function: getProductOptionsByType()

> **getProductOptionsByType**(`type`): `Promise`\<[`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md)[]\>

Defined in: [amerta/theme/utilities/get-product-options.ts:77](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-product-options.ts#L77)

Fetches product options filtered by type

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `"text"` \| `"image"` \| `"dropdown"` \| `"radio"` \| `"color"` | Option type (text, image, dropdown, radio, color) |

## Returns

`Promise`\<[`ProductOption`](../../../../../payload-types/interfaces/ProductOption.md)[]\>

Array of ProductOption objects
