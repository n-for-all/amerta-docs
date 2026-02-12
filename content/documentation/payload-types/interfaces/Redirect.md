---
title: Redirect
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Redirect

# Interface: Redirect

Defined in: [payload-types.ts:3237](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3237)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "redirects".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3267](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3267)

***

### from

> **from**: `string`

Defined in: [payload-types.ts:3239](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3239)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3238](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3238)

***

### to?

> `optional` **to**: \{ `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:3240](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3240)

#### reference?

> `optional` **reference**: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| `null`

#### type?

> `optional` **type**: `"custom"` \| `"reference"` \| `null`

#### url?

> `optional` **url**: `string` \| `null`

***

### type

> **type**: `"301"` \| `"302"`

Defined in: [payload-types.ts:3265](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3265)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3266](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3266)
