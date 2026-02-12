---
title: Check Payment Status
layout: docs
---

[**amerta**](../../../../README.md)

***

[amerta](../../../../modules.md) / [Check Payment Status Handler](../README.md) / checkPaymentStatus

# Function: checkPaymentStatus()

> **checkPaymentStatus**(`req`): `Promise`\<`NextResponse`\<\{ `error`: `string`; \}\> \| `NextResponse`\<\{ `isPaid`: `boolean` \| `undefined`; `paymentAmount`: `number` \| `undefined`; `paymentStatus`: `"success"` \| `"pending"` \| `"failed"` \| `"refunded"` \| `null` \| `undefined`; \}\> \| `NextResponse`\<\{ `message`: `string`; \}\>\>

Defined in: [amerta/payload/collections/Orders/handlers/check-status.ts:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/handlers/check-status.ts#L12)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `req` | `PayloadRequest` |

## Returns

`Promise`\<`NextResponse`\<\{ `error`: `string`; \}\> \| `NextResponse`\<\{ `isPaid`: `boolean` \| `undefined`; `paymentAmount`: `number` \| `undefined`; `paymentStatus`: `"success"` \| `"pending"` \| `"failed"` \| `"refunded"` \| `null` \| `undefined`; \}\> \| `NextResponse`\<\{ `message`: `string`; \}\>\>
