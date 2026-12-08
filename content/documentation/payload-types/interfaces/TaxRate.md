---
title: Tax Rate
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / TaxRate

# Interface: TaxRate

Defined in: [payload-types.ts:2853](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2853)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "tax-rate".

## Properties

### code?

> `optional` **code**: `string` \| `null`

Defined in: [payload-types.ts:2865](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2865)

***

### countries?

> `optional` **countries**: (`string` \| [`Country`](Country.md))[] \| `null`

Defined in: [payload-types.ts:2863](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2863)

Select countries from shipping methods

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2866](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2866)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2854](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2854)

***

### name

> **name**: `string`

Defined in: [payload-types.ts:2855](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2855)

***

### rate?

> `optional` **rate**: `number` \| `null`

Defined in: [payload-types.ts:2864](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2864)

***

### taxType

> **taxType**: `"default"` \| `"specific"`

Defined in: [payload-types.ts:2859](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2859)

Choose if this is a default tax rate or specific to certain shipping countries

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2867](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2867)
