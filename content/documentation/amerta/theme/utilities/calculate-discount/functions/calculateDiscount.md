---
title: Calculate Discount
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/calculate-discount](../README.md) / calculateDiscount

# Function: calculateDiscount()

> **calculateDiscount**(`subtotal`, `appliedCoupon?`): `number`

Defined in: [amerta/theme/utilities/calculate-discount.ts:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-discount.ts#L11)

Calculates the discount amount based on the coupon and subtotal.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `subtotal` | `number` | The order subtotal before discount. |
| `appliedCoupon?` | [`Coupon`](../../../../../payload-types/interfaces/Coupon.md) \| `null` | The coupon object to apply, or null. |

## Returns

`number`

The discount amount.

## Example

```ts
const discount = calculateDiscount(100, couponObj);
```
