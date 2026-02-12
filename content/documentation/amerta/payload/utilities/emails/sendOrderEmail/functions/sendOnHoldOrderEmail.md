---
title: Send On Hold Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendOnHoldOrderEmail

# Function: sendOnHoldOrderEmail()

> **sendOnHoldOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:133](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L133)

Sends an on-hold order notification email to the customer.

Notifies the customer that their order is on-hold and pending review.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order is on-hold |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The on-hold order object |

## Returns

`Promise`\<`void`\>

## Async
