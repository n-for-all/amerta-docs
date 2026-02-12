---
title: Send Refunded Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendRefundedOrderEmail

# Function: sendRefundedOrderEmail()

> **sendRefundedOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:233](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L233)

Sends a refunded order notification email to the customer.

Notifies the customer that their order has been refunded with refund details.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order was refunded |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The refunded order object with refund details |

## Returns

`Promise`\<`void`\>

## Async
