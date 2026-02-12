---
title: Update Quantity
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / updateQuantity

# Function: updateQuantity()

> **updateQuantity**(`itemId`, `quantity`, `locale`): `Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

Defined in: [amerta/theme/utilities/cart.client.ts:101](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.client.ts#L101)

Updates the quantity of a cart item or removes it if quantity is less than or equal to zero.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `itemId` | `string` | The ID of the item to update. |
| `quantity` | `number` | The new quantity. |
| `locale` | `string` | The locale string. |

## Returns

`Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

The updated cart or an error object.

## Example

```ts
const res = await updateQuantity("123", 3, "en-US");
```
