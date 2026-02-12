---
title: Send Cancelled Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendCancelledOrderEmail

# Function: sendCancelledOrderEmail()

> **sendCancelledOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:65](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L65)

Sends a cancelled order notification email to both admin and customer.

This function sends two emails:
1. An admin notification email to alert site administrators of the cancellation
2. A customer notification email confirming the order cancellation

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order was cancelled |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The cancelled order object |

## Returns

`Promise`\<`void`\>

## Async
