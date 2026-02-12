---
title: Send Shipped Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendShippedOrderEmail

# Function: sendShippedOrderEmail()

> **sendShippedOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:208](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L208)

Sends a shipped order notification email to the customer.

Notifies the customer that their order has been shipped with tracking information.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order shipped |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The shipped order object with tracking info |

## Returns

`Promise`\<`void`\>

## Async
