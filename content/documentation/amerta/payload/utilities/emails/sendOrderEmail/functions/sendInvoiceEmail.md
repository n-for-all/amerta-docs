---
title: Send Invoice Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendInvoiceEmail

# Function: sendInvoiceEmail()

> **sendInvoiceEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:258](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L258)

Sends an order invoice/details email to the customer.

Sends a detailed invoice of the order with payment and shipping information.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer receiving the invoice |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The order object with complete details |

## Returns

`Promise`\<`void`\>

## Async
