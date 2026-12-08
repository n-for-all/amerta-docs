---
title: Payment
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Payment

# Interface: Payment

Defined in: [payload-types.ts:2873](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2873)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payments".

## Properties

### amount

> **amount**: `number`

Defined in: [payload-types.ts:2879](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2879)

Amount paid in the customer currency

***

### amountInDefaultCurrency

> **amountInDefaultCurrency**: `number`

Defined in: [payload-types.ts:2887](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2887)

Amount converted to sales channel's default currency

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2910](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2910)

***

### currency

> **currency**: `string` \| [`Currency`](Currency.md)

Defined in: [payload-types.ts:2883](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2883)

Customer currency used for this payment

***

### defaultCurrency?

> `optional` **defaultCurrency**: `string` \| [`Currency`](Currency.md) \| `null`

Defined in: [payload-types.ts:2891](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2891)

Sales channel's default currency at time of payment

***

### gateway?

> `optional` **gateway**: `string` \| `null`

Defined in: [payload-types.ts:2893](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2893)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2874](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2874)

***

### order

> **order**: `string` \| [`Order`](Order.md)

Defined in: [payload-types.ts:2875](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2875)

***

### paymentMethod

> **paymentMethod**: `string` \| [`PaymentMethod`](PaymentMethod.md)

Defined in: [payload-types.ts:2894](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2894)

***

### rawResponse?

> `optional` **rawResponse**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:2896](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2896)

***

### salesChannel

> **salesChannel**: `string` \| [`SalesChannel`](SalesChannel.md)

Defined in: [payload-types.ts:2908](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2908)

This payment method will only be available in the selected sales channels.

***

### status?

> `optional` **status**: `"success"` \| `"pending"` \| `"failed"` \| `"refunded"` \| `null`

Defined in: [payload-types.ts:2892](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2892)

***

### transactionId?

> `optional` **transactionId**: `string` \| `null`

Defined in: [payload-types.ts:2895](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2895)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2909](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2909)
