---
title: Tax Rate
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / TaxRate

# Interface: TaxRate

Defined in: [payload-types.ts:2849](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2849)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "tax-rate".

## Properties

### code?

> `optional` **code**: `string` \| `null`

Defined in: [payload-types.ts:2861](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2861)

***

### countries?

> `optional` **countries**: (`string` \| [`Country`](Country.md))[] \| `null`

Defined in: [payload-types.ts:2859](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2859)

Select countries from shipping methods

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2862](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2862)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2850](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2850)

***

### name

> **name**: `string`

Defined in: [payload-types.ts:2851](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2851)

***

### rate?

> `optional` **rate**: `number` \| `null`

Defined in: [payload-types.ts:2860](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2860)

***

### taxType

> **taxType**: `"default"` \| `"specific"`

Defined in: [payload-types.ts:2855](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2855)

Choose if this is a default tax rate or specific to certain shipping countries

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2863](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2863)
