---
title: Calculate Coupon Discount
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / calculateCouponDiscount

# Function: calculateCouponDiscount()

> **calculateCouponDiscount**(`coupon`, `subtotal`): `number`

Defined in: [amerta/theme/utilities/cart.ts:13](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.ts#L13)

Calculates the discount amount for a coupon based on the subtotal.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `coupon` | `any` | The coupon object containing discount information. |
| `subtotal` | `number` | The subtotal amount before discount. |

## Returns

`number`

The discount amount to apply.

## Example

```ts
const discount = calculateCouponDiscount(couponObj, 100);
```
