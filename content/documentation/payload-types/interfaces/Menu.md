---
title: Menu
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Menu

# Interface: Menu

Defined in: [payload-types.ts:2798](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2798)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "menu".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2847](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2847)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2799](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2799)

***

### navItems?

> `optional` **navItems**: \{ `id?`: `string` \| `null`; `link`: \{ `label`: `string`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}; \}[] \| `null`

Defined in: [payload-types.ts:2807](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2807)

Use {locale} in custom URLs to have them adapt based on the current locale

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:2803](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2803)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:2801](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2801)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:2802](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2802)

***

### title?

> `optional` **title**: `string` \| `null`

Defined in: [payload-types.ts:2800](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2800)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2846](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2846)
