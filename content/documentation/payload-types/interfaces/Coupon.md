---
title: Coupon
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Coupon

# Interface: Coupon

Defined in: [payload-types.ts:2981](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2981)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "coupons".

## Properties

### applicability

> **applicability**: `"all"` \| `"specific_customers"` \| `"customer_groups"`

Defined in: [payload-types.ts:3002](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3002)

Who can use this coupon

***

### canCombineWithProductDiscounts

> **canCombineWithProductDiscounts**: `boolean`

Defined in: [payload-types.ts:3018](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3018)

Allow this coupon to be combined with product discounts

***

### code

> **code**: `string`

Defined in: [payload-types.ts:2986](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2986)

Coupon code (e.g., SUMMER20)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3044](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3044)

***

### customerGroups?

> `optional` **customerGroups**: (`string` \| [`CustomerGroup`](CustomerGroup.md))[] \| `null`

Defined in: [payload-types.ts:3010](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3010)

Select customer groups that can use this coupon

***

### customers?

> `optional` **customers**: (`string` \| [`User`](User.md))[] \| `null`

Defined in: [payload-types.ts:3006](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3006)

Select specific customers who can use this coupon

***

### description?

> `optional` **description**: `string` \| `null`

Defined in: [payload-types.ts:2990](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2990)

Internal description of the coupon

***

### discountType

> **discountType**: `"fixed"` \| `"percentage"`

Defined in: [payload-types.ts:2994](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2994)

Type of discount

***

### discountValue

> **discountValue**: `number`

Defined in: [payload-types.ts:2998](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2998)

Discount amount (fixed currency) or percentage (0-100)

***

### expiryDate?

> `optional` **expiryDate**: `string` \| `null`

Defined in: [payload-types.ts:3042](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3042)

Date when coupon expires (leave empty for no expiry)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2982](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2982)

***

### minimumPurchase?

> `optional` **minimumPurchase**: `number` \| `null`

Defined in: [payload-types.ts:3014](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3014)

Minimum cart total to apply coupon (leave empty for no minimum)

***

### startDate

> **startDate**: `string`

Defined in: [payload-types.ts:3038](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3038)

Date when coupon becomes active

***

### status

> **status**: `"active"` \| `"inactive"` \| `"expired"`

Defined in: [payload-types.ts:3034](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3034)

Coupon status

***

### timesUsed

> **timesUsed**: `number`

Defined in: [payload-types.ts:3030](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3030)

Number of times this coupon has been used

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3043](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3043)

***

### usageLimit?

> `optional` **usageLimit**: `number` \| `null`

Defined in: [payload-types.ts:3022](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3022)

Total number of times coupon can be used (leave empty for unlimited)

***

### usagePerCustomer?

> `optional` **usagePerCustomer**: `number` \| `null`

Defined in: [payload-types.ts:3026](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3026)

How many times a single customer can use this coupon
