---
title: Calculate Shipping
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/calculate-shipping](../README.md) / calculateShipping

# Function: calculateShipping()

> **calculateShipping**(`shippingMethod`): \{ `cost`: `number`; `tax`: `number`; `total`: `number`; \}

Defined in: [amerta/theme/utilities/calculate-shipping.ts:10](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-shipping.ts#L10)

Calculates the shipping cost, tax, and total for a given shipping method.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `shippingMethod` | [`Shipping`](../../../../../payload-types/interfaces/Shipping.md) | The shipping method object. |

## Returns

\{ `cost`: `number`; `tax`: `number`; `total`: `number`; \}

Object containing cost, tax, and total.

### cost

> **cost**: `number`

### tax

> **tax**: `number`

### total

> **total**: `number`

## Example

```ts
const shipping = calculateShipping(shippingMethodObj);
```
