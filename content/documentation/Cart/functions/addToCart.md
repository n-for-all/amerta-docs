---
title: Add To Cart
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / addToCart

# Function: addToCart()

> **addToCart**(`product`, `quantity`, `variantOptions`, `locale`): `Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

Defined in: [amerta/theme/utilities/cart.client.ts:16](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.client.ts#L16)

Adds a product to the cart or increments its quantity.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `product` | \{ `id`: `string`; `price`: `number`; `title`: `string`; \} | The product object containing id, title, and price. |
| `product.id` | `string` | - |
| `product.price` | `number` | - |
| `product.title` | `string` | - |
| `quantity` | `number` | The quantity to add. |
| `variantOptions` | \{ `option`: `string`; `value`: `string`; \}[] | Optional array of variant option objects. |
| `locale` | `string` | - |

## Returns

`Promise`\<\{ `cart`: [`CartWithCalculations`](../../amerta/theme/types/interfaces/CartWithCalculations.md); `error?`: `null`; \} \| \{ `cart?`: `null`; `error`: [`ApiError`](../../amerta/theme/types/interfaces/ApiError.md); \}\>

The updated cart or an error object.

## Example

```ts
const res = await addToCart({ id: "123", title: "Shirt", price: 20 }, 2, [], "en-US");
```
