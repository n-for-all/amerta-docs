---
title: Remove From Cart
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / removeFromCart

# Function: removeFromCart()

> **removeFromCart**(`itemId`, `locale`): `Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

Defined in: [amerta/theme/utilities/cart.client.ts:59](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.client.ts#L59)

Removes a product from the cart.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `itemId` | `string` | The ID of the item to remove. |
| `locale` | `string` | The locale string. |

## Returns

`Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

The updated cart or an error object.

## Example

```ts
const res = await removeFromCart("123", "en-US");
```
