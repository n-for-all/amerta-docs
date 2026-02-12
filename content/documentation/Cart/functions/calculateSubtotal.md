---
title: Calculate Subtotal
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / calculateSubtotal

# Function: calculateSubtotal()

> **calculateSubtotal**(`items`): `number`

Defined in: [amerta/theme/utilities/calculate-subtotal.ts:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-subtotal.ts#L11)

Calculates the subtotal of cart items by summing up product prices times quantities.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `items` | `any`[] | Array of cart items. |

## Returns

`number`

The subtotal amount.

## Example

```ts
const subtotal = calculateSubtotal(cartItems);
```
