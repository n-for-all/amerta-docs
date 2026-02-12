---
title: Fetch Cart
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / fetchCart

# Function: fetchCart()

> **fetchCart**(`locale`): `Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md) \| `null`; `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

Defined in: [amerta/theme/utilities/cart.client.ts:237](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.client.ts#L237)

Fetches the current cart from the server (uses cartId cookie automatically).

## Parameters

| Parameter | Type |
| ------ | ------ |
| `locale` | `string` |

## Returns

`Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md) \| `null`; `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

The current cart or an error object.

## Example

```ts
const res = await fetchCart();
```
