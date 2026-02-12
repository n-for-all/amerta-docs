---
title: Payment
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Payment

# Interface: Payment

Defined in: [payload-types.ts:2869](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2869)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payments".

## Properties

### amount

> **amount**: `number`

Defined in: [payload-types.ts:2875](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2875)

Amount paid in the customer currency

***

### amountInDefaultCurrency

> **amountInDefaultCurrency**: `number`

Defined in: [payload-types.ts:2883](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2883)

Amount converted to sales channel's default currency

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2906](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2906)

***

### currency

> **currency**: `string` \| [`Currency`](Currency.md)

Defined in: [payload-types.ts:2879](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2879)

Customer currency used for this payment

***

### defaultCurrency?

> `optional` **defaultCurrency**: `string` \| [`Currency`](Currency.md) \| `null`

Defined in: [payload-types.ts:2887](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2887)

Sales channel's default currency at time of payment

***

### gateway?

> `optional` **gateway**: `string` \| `null`

Defined in: [payload-types.ts:2889](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2889)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2870](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2870)

***

### order

> **order**: `string` \| [`Order`](Order.md)

Defined in: [payload-types.ts:2871](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2871)

***

### paymentMethod

> **paymentMethod**: `string` \| [`PaymentMethod`](PaymentMethod.md)

Defined in: [payload-types.ts:2890](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2890)

***

### rawResponse?

> `optional` **rawResponse**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:2892](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2892)

***

### salesChannel

> **salesChannel**: `string` \| [`SalesChannel`](SalesChannel.md)

Defined in: [payload-types.ts:2904](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2904)

This payment method will only be available in the selected sales channels.

***

### status?

> `optional` **status**: `"success"` \| `"pending"` \| `"failed"` \| `"refunded"` \| `null`

Defined in: [payload-types.ts:2888](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2888)

***

### transactionId?

> `optional` **transactionId**: `string` \| `null`

Defined in: [payload-types.ts:2891](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2891)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2905](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2905)
