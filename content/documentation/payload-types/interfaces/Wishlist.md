---
title: Wishlist
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Wishlist

# Interface: Wishlist

Defined in: [payload-types.ts:3167](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3167)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "wishlist".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3189](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3189)

***

### customer?

> `optional` **customer**: `string` \| [`Customer`](Customer.md) \| `null`

Defined in: [payload-types.ts:3176](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3176)

Customer linked when logged in

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3168](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3168)

***

### items?

> `optional` **items**: \{ `addedAt?`: `string` \| `null`; `id?`: `string` \| `null`; `product`: `string` \| [`Product`](Product.md); \}[] \| `null`

Defined in: [payload-types.ts:3181](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3181)

***

### sessionId?

> `optional` **sessionId**: `string` \| `null`

Defined in: [payload-types.ts:3180](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3180)

Session identifier for anonymous wishlists

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3188](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3188)

***

### wishlistId

> **wishlistId**: `string`

Defined in: [payload-types.ts:3172](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3172)

Unique wishlist identifier for anonymous users
