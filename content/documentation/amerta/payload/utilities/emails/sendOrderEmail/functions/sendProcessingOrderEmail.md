---
title: Send Processing Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendProcessingOrderEmail

# Function: sendProcessingOrderEmail()

> **sendProcessingOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:158](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L158)

Sends a processing order notification email to the customer.

Notifies the customer that their order is being processed and will be shipped soon.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order is processing |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The processing order object |

## Returns

`Promise`\<`void`\>

## Async
