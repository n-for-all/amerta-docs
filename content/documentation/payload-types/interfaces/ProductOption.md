---
title: Product Option
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ProductOption

# Interface: ProductOption

Defined in: [payload-types.ts:2343](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2343)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "product-options".

## Properties

### colors?

> `optional` **colors**: \{ `color`: `string`; `id?`: `string` \| `null`; `label`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2357](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2357)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2371](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2371)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:2373](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2373)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2344](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2344)

***

### images?

> `optional` **images**: \{ `id?`: `string` \| `null`; `image`: `string` \| [`ProductMedia`](ProductMedia.md); `label`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2350](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2350)

***

### label

> **label**: `string`

Defined in: [payload-types.ts:2345](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2345)

***

### name

> **name**: `string`

Defined in: [payload-types.ts:2346](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2346)

***

### options?

> `optional` **options**: \{ `id?`: `string` \| `null`; `label?`: `string` \| `null`; `option`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2364](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2364)

***

### showInFilter?

> `optional` **showInFilter**: `boolean` \| `null`

Defined in: [payload-types.ts:2348](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2348)

***

### showInSearch?

> `optional` **showInSearch**: `boolean` \| `null`

Defined in: [payload-types.ts:2349](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2349)

***

### type

> **type**: `"text"` \| `"image"` \| `"dropdown"` \| `"radio"` \| `"color"`

Defined in: [payload-types.ts:2347](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2347)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2372](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2372)
