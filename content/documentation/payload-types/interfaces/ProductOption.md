---
title: Product Option
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ProductOption

# Interface: ProductOption

Defined in: [payload-types.ts:2338](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2338)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "product-options".

## Properties

### colors?

> `optional` **colors**: \{ `color`: `string`; `id?`: `string` \| `null`; `label`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2352](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2352)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2366](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2366)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:2368](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2368)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2339](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2339)

***

### images?

> `optional` **images**: \{ `id?`: `string` \| `null`; `image`: `string` \| [`ProductMedia`](ProductMedia.md); `label`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2345](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2345)

***

### label

> **label**: `string`

Defined in: [payload-types.ts:2340](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2340)

***

### name

> **name**: `string`

Defined in: [payload-types.ts:2341](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2341)

***

### options?

> `optional` **options**: \{ `id?`: `string` \| `null`; `label?`: `string` \| `null`; `option`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2359](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2359)

***

### showInFilter?

> `optional` **showInFilter**: `boolean` \| `null`

Defined in: [payload-types.ts:2343](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2343)

***

### showInSearch?

> `optional` **showInSearch**: `boolean` \| `null`

Defined in: [payload-types.ts:2344](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2344)

***

### type

> **type**: `"text"` \| `"image"` \| `"color"` \| `"dropdown"` \| `"radio"`

Defined in: [payload-types.ts:2342](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2342)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2367](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2367)
