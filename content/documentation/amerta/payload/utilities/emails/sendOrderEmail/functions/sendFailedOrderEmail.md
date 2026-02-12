---
title: Send Failed Order Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/sendOrderEmail](../README.md) / sendFailedOrderEmail

# Function: sendFailedOrderEmail()

> **sendFailedOrderEmail**(`customer`, `order`): `Promise`\<`void`\>

Defined in: [amerta/payload/utilities/emails/sendOrderEmail.ts:100](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/sendOrderEmail.ts#L100)

Sends a failed order notification email to both admin and customer.

This function sends two emails:
1. An admin notification email to alert site administrators of the failed order
2. A customer notification email informing them of the failure

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) | The customer whose order failed |
| `order` | [`Order`](../../../../../../payload-types/interfaces/Order.md) | The failed order object |

## Returns

`Promise`\<`void`\>

## Async
