---
title: Save Order Payment
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/save-order-payment](../README.md) / saveOrderPayment

# Function: saveOrderPayment()

> **saveOrderPayment**(`__namedParameters`): `Promise`\<[`Payment`](../../../../../payload-types/interfaces/Payment.md)\>

Defined in: [amerta/theme/utilities/save-order-payment.ts:8](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/save-order-payment.ts#L8)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `amount`: `number`; `currency`: `string`; `gateway`: `string`; `orderId`: `string`; `paymentMethodId`: `string`; `rawResponse`: `any`; `status`: `"success"` \| `"pending"` \| `"failed"` \| `"refunded"`; `transactionId`: `string`; \} |
| `__namedParameters.amount` | `number` |
| `__namedParameters.currency` | `string` |
| `__namedParameters.gateway` | `string` |
| `__namedParameters.orderId` | `string` |
| `__namedParameters.paymentMethodId` | `string` |
| `__namedParameters.rawResponse` | `any` |
| `__namedParameters.status` | `"success"` \| `"pending"` \| `"failed"` \| `"refunded"` |
| `__namedParameters.transactionId` | `string` |

## Returns

`Promise`\<[`Payment`](../../../../../payload-types/interfaces/Payment.md)\>
