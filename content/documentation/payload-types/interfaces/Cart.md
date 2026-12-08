---
title: Cart
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Cart

# Interface: Cart

Defined in: [payload-types.ts:2916](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2916)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "cart".

## Properties

### appliedCoupon?

> `optional` **appliedCoupon**: `string` \| [`Coupon`](Coupon.md) \| `null`

Defined in: [payload-types.ts:2969](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2969)

Applied coupon code

***

### appliedRules?

> `optional` **appliedRules**: (`string` \| [`CartRule`](CartRule.md))[] \| `null`

Defined in: [payload-types.ts:2973](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2973)

Applied cart rules

***

### cartId

> **cartId**: `string`

Defined in: [payload-types.ts:2949](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2949)

Unique cart identifier (generated automatically)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2975](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2975)

***

### customer?

> `optional` **customer**: `string` \| [`Customer`](Customer.md) \| `null`

Defined in: [payload-types.ts:2953](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2953)

Customer linked when logged in

***

### expiryDate

> **expiryDate**: `string`

Defined in: [payload-types.ts:2965](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2965)

Date when cart expires and becomes abandoned

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2917](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2917)

***

### items?

> `optional` **items**: \{ `id?`: `string` \| `null`; `price`: `number`; `product`: `string` \| [`Product`](Product.md); `quantity`: `number`; `salePrice?`: `number` \| `null`; `variantOptions?`: \{ `id?`: `string` \| `null`; `option`: `string` \| [`ProductOption`](ProductOption.md); `value`: `string`; \}[] \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:2918](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2918)

***

### sessionId?

> `optional` **sessionId**: `string` \| `null`

Defined in: [payload-types.ts:2957](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2957)

Unique session identifier for anonymous carts

***

### status

> **status**: `"active"` \| `"abandoned"` \| `"completed"`

Defined in: [payload-types.ts:2961](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2961)

Cart status

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2974](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2974)
