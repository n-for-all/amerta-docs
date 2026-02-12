---
title: Remove Coupon
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / removeCoupon

# Function: removeCoupon()

> **removeCoupon**(`locale`): `Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

Defined in: [amerta/theme/utilities/cart.client.ts:172](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.client.ts#L172)

Removes the applied coupon from the cart.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `locale` | `string` |

## Returns

`Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

The updated cart or an error object.

## Example

```ts
const res = await removeCoupon();
```
