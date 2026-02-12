---
title: Calculate Shipping By Id
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/calculate-shipping-by-id](../README.md) / calculateShippingById

# Function: calculateShippingById()

> **calculateShippingById**(`shippingMethodId`, `country`, `city`, `orderSubtotal`): `Promise`\<\{ `baseCost`: `number`; `isFree`: `boolean`; `tax`: `number`; `total`: `number`; \}\>

Defined in: [amerta/theme/utilities/calculate-shipping-by-id.ts:14](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-shipping-by-id.ts#L14)

Calculates total shipping cost including tax by shipping method ID.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `shippingMethodId` | `string` | The ID of the shipping method. |
| `country` | `string` \| [`Country`](../../../../../payload-types/interfaces/Country.md) | The country ID or object. |
| `city` | `string` | The city name or code. |
| `orderSubtotal` | `number` | The order subtotal to check for free shipping eligibility. |

## Returns

`Promise`\<\{ `baseCost`: `number`; `isFree`: `boolean`; `tax`: `number`; `total`: `number`; \}\>

Object containing shipping cost breakdown.

## Example

```ts
const cost = await calculateShippingById("ship123", "us", "NYC", 150);
```
