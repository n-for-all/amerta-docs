---
title: Cart
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Cart

# Interface: Cart

Defined in: [payload-types.ts:2912](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2912)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "cart".

## Properties

### appliedCoupon?

> `optional` **appliedCoupon**: `string` \| [`Coupon`](Coupon.md) \| `null`

Defined in: [payload-types.ts:2965](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2965)

Applied coupon code

***

### appliedRules?

> `optional` **appliedRules**: (`string` \| [`CartRule`](CartRule.md))[] \| `null`

Defined in: [payload-types.ts:2969](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2969)

Applied cart rules

***

### cartId

> **cartId**: `string`

Defined in: [payload-types.ts:2945](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2945)

Unique cart identifier (generated automatically)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2971](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2971)

***

### customer?

> `optional` **customer**: `string` \| [`Customer`](Customer.md) \| `null`

Defined in: [payload-types.ts:2949](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2949)

Customer linked when logged in

***

### expiryDate

> **expiryDate**: `string`

Defined in: [payload-types.ts:2961](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2961)

Date when cart expires and becomes abandoned

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2913](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2913)

***

### items?

> `optional` **items**: \{ `id?`: `string` \| `null`; `price`: `number`; `product`: `string` \| [`Product`](Product.md); `quantity`: `number`; `salePrice?`: `number` \| `null`; `variantOptions?`: \{ `id?`: `string` \| `null`; `option`: `string` \| [`ProductOption`](ProductOption.md); `value`: `string`; \}[] \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:2914](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2914)

***

### sessionId?

> `optional` **sessionId**: `string` \| `null`

Defined in: [payload-types.ts:2953](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2953)

Unique session identifier for anonymous carts

***

### status

> **status**: `"active"` \| `"completed"` \| `"abandoned"`

Defined in: [payload-types.ts:2957](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2957)

Cart status

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2970](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2970)
