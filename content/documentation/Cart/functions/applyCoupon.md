---
title: Apply Coupon
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / applyCoupon

# Function: applyCoupon()

> **applyCoupon**(`code`, `locale`): `Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

Defined in: [amerta/theme/utilities/cart.client.ts:139](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.client.ts#L139)

Applies a coupon code to the cart.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `code` | `string` | The coupon code to apply. |
| `locale` | `string` | - |

## Returns

`Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

The updated cart or an error object.

## Example

```ts
const res = await applyCoupon("SUMMER2024", "en-US");
```
