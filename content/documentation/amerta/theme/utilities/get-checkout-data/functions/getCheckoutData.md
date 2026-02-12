---
title: Get Checkout Data
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-checkout-data](../README.md) / getCheckoutData

# Function: getCheckoutData()

> **getCheckoutData**(`locale`): `Promise`\<[`CheckoutData`](../interfaces/CheckoutData.md)\>

Defined in: [amerta/theme/utilities/get-checkout-data.ts:24](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-checkout-data.ts#L24)

Fetch all checkout data (countries and payment methods) at once
Use this for server-side rendering to pass initial data to the Checkout component

## Parameters

| Parameter | Type |
| ------ | ------ |
| `locale` | `string` |

## Returns

`Promise`\<[`CheckoutData`](../interfaces/CheckoutData.md)\>
