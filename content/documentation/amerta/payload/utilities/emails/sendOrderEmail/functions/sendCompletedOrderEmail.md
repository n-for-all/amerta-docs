---
title: Send Completed Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendCompletedOrderEmail

# Function: sendCompletedOrderEmail()

> **sendCompletedOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:183](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L183)

Sends a completed order notification email to the customer.

Notifies the customer that their order has been completed and is ready.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order is completed |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The completed order object |

## Returns

`Promise`\<`void`\>

## Async
