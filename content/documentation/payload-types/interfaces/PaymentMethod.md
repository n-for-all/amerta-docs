---
title: Payment Method
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / PaymentMethod

# Interface: PaymentMethod

Defined in: [payload-types.ts:2723](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2723)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payment-method".

## Properties

### active?

> `optional` **active**: `boolean` \| `null`

Defined in: [payload-types.ts:2777](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2777)

Enable or disable this payment method

***

### codSettings?

> `optional` **codSettings**: \{ `instructions?`: `string` \| `null`; \}

Defined in: [payload-types.ts:2746](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2746)

#### instructions?

> `optional` **instructions**: `string` \| `null`

Instructions shown to user on the Thank You page

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2792](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2792)

***

### currencies?

> `optional` **currencies**: (`string` \| [`Currency`](Currency.md))[] \| `null`

Defined in: [payload-types.ts:2765](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2765)

If the sales channel currency is not supported by the payment method, the currency conversion will be handled at checkout using the first supported currency.

***

### description?

> `optional` **description**: `string` \| `null`

Defined in: [payload-types.ts:2769](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2769)

Internal description of this payment method

***

### icons?

> `optional` **icons**: \{ `id?`: `string` \| `null`; `image`: `string` \| [`Media`](Media.md); \}[] \| `null`

Defined in: [payload-types.ts:2785](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2785)

Images/icons for this payment method

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2724](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2724)

***

### label

> **label**: `string`

Defined in: [payload-types.ts:2732](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2732)

Label visible to customers at checkout

***

### mamoPaySettings?

> `optional` **mamoPaySettings**: \{ `liveApiKey?`: `string` \| `null`; `testApiKey?`: `string` \| `null`; `testMode?`: `boolean` \| `null`; `webhookId?`: `string` \| `null`; \}

Defined in: [payload-types.ts:2752](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2752)

#### liveApiKey?

> `optional` **liveApiKey**: `string` \| `null`

#### testApiKey?

> `optional` **testApiKey**: `string` \| `null`

#### testMode?

> `optional` **testMode**: `boolean` \| `null`

#### webhookId?

> `optional` **webhookId**: `string` \| `null`

***

### name

> **name**: `string`

Defined in: [payload-types.ts:2728](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2728)

Internal name for the payment method (e.g., 'Credit Card', 'PayPal')

***

### order?

> `optional` **order**: `number` \| `null`

Defined in: [payload-types.ts:2781](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2781)

Order of this payment method in the list

***

### publicDescription?

> `optional` **publicDescription**: `string` \| `null`

Defined in: [payload-types.ts:2773](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2773)

Description visible to customers

***

### salesChannels

> **salesChannels**: (`string` \| [`SalesChannel`](SalesChannel.md))[]

Defined in: [payload-types.ts:2761](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2761)

This payment method will only be available in the selected sales channels.

***

### stripeSettings?

> `optional` **stripeSettings**: \{ `publishableKey`: `string`; `secretKey`: `string`; `webhookId?`: `string` \| `null`; `webhookSecret?`: `string` \| `null`; \}

Defined in: [payload-types.ts:2737](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2737)

#### publishableKey

> **publishableKey**: `string`

#### secretKey

> **secretKey**: `string`

Stripe Secret Key (sk_...)

#### webhookId?

> `optional` **webhookId**: `string` \| `null`

#### webhookSecret?

> `optional` **webhookSecret**: `string` \| `null`

***

### type

> **type**: `"stripe"` \| `"cod"` \| `"mamo-pay"`

Defined in: [payload-types.ts:2736](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2736)

Type of payment method

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2791](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2791)
