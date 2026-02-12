---
title: Get Payment Adapter
layout: docs
---

[**amerta**](../../../README.md)

***

[amerta](../../../modules.md) / [Get Payment Adapters](../README.md) / getPaymentAdapter

# Function: getPaymentAdapter()

> **getPaymentAdapter**(`slug`): [`PaymentAdapter`](../../Types/interfaces/PaymentAdapter.md) \| `undefined`

Defined in: [amerta/payload/payments/index.ts:25](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/index.ts#L25)

Gets a payment adapter by its slug.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | The unique identifier for the payment adapter (e.g., "stripe", "cod") |

## Returns

[`PaymentAdapter`](../../Types/interfaces/PaymentAdapter.md) \| `undefined`

The payment adapter matching the provided slug, or undefined if not found
