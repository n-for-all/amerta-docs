---
title: Orders Select
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / OrdersSelect

# Interface: OrdersSelect\<T\>

Defined in: [payload-types.ts:4525](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4525)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "orders_select".

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` *extends* `boolean` | `true` |

## Properties

### address?

> `optional` **address**: `T` \| \{ `address?`: `T`; `apartment?`: `T`; `building?`: `T`; `city?`: `T`; `country?`: `T`; `countryName?`: `T`; `firstName?`: `T`; `floor?`: `T`; `isDefaultBilling?`: `T`; `isDefaultShipping?`: `T`; `lastName?`: `T`; `lat?`: `T`; `lng?`: `T`; `phone?`: `T`; `phoneCountryCode?`: `T`; `postalCode?`: `T`; `state?`: `T`; `street?`: `T`; `title?`: `T`; `type?`: `T`; \}

Defined in: [payload-types.ts:4561](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4561)

***

### billingAddress?

> `optional` **billingAddress**: `T` \| \{ `address?`: `T`; `apartment?`: `T`; `building?`: `T`; `city?`: `T`; `country?`: `T`; `countryName?`: `T`; `firstName?`: `T`; `floor?`: `T`; `isDefaultBilling?`: `T`; `isDefaultShipping?`: `T`; `lastName?`: `T`; `lat?`: `T`; `lng?`: `T`; `phone?`: `T`; `phoneCountryCode?`: `T`; `postalCode?`: `T`; `state?`: `T`; `street?`: `T`; `title?`: `T`; `type?`: `T`; \}

Defined in: [payload-types.ts:4585](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4585)

***

### couponCode?

> `optional` **couponCode**: `T`

Defined in: [payload-types.ts:4535](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4535)

***

### createdAt?

> `optional` **createdAt**: `T`

Defined in: [payload-types.ts:4610](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4610)

***

### customerCurrency?

> `optional` **customerCurrency**: `T`

Defined in: [payload-types.ts:4540](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4540)

***

### customerTotal?

> `optional` **customerTotal**: `T`

Defined in: [payload-types.ts:4539](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4539)

***

### discountTotal?

> `optional` **discountTotal**: `T`

Defined in: [payload-types.ts:4534](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4534)

***

### exchangeRate?

> `optional` **exchangeRate**: `T`

Defined in: [payload-types.ts:4541](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4541)

***

### isFreeShipping?

> `optional` **isFreeShipping**: `T`

Defined in: [payload-types.ts:4536](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4536)

***

### items?

> `optional` **items**: `T` \| \{ `id?`: `T`; `image?`: `T`; `metaData?`: `T`; `price?`: `T`; `product?`: `T`; `productName?`: `T`; `productSKU?`: `T`; `quantity?`: `T`; `variant?`: `T`; `variantText?`: `T`; \}

Defined in: [payload-types.ts:4547](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4547)

***

### orderCounter?

> `optional` **orderCounter**: `T`

Defined in: [payload-types.ts:4527](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4527)

***

### orderedBy?

> `optional` **orderedBy**: `T`

Defined in: [payload-types.ts:4528](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4528)

***

### orderId?

> `optional` **orderId**: `T`

Defined in: [payload-types.ts:4526](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4526)

***

### orderNote?

> `optional` **orderNote**: `T`

Defined in: [payload-types.ts:4531](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4531)

***

### paidAt?

> `optional` **paidAt**: `T`

Defined in: [payload-types.ts:4546](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4546)

***

### paymentMethod?

> `optional` **paymentMethod**: `T`

Defined in: [payload-types.ts:4543](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4543)

***

### paymentMethodName?

> `optional` **paymentMethodName**: `T`

Defined in: [payload-types.ts:4545](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4545)

***

### salesChannel?

> `optional` **salesChannel**: `T`

Defined in: [payload-types.ts:4529](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4529)

***

### shippingMethod?

> `optional` **shippingMethod**: `T`

Defined in: [payload-types.ts:4542](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4542)

***

### shippingMethodName?

> `optional` **shippingMethodName**: `T`

Defined in: [payload-types.ts:4544](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4544)

***

### shippingTotal?

> `optional` **shippingTotal**: `T`

Defined in: [payload-types.ts:4533](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4533)

***

### status?

> `optional` **status**: `T`

Defined in: [payload-types.ts:4530](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4530)

***

### subtotal?

> `optional` **subtotal**: `T`

Defined in: [payload-types.ts:4532](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4532)

***

### tax?

> `optional` **tax**: `T`

Defined in: [payload-types.ts:4538](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4538)

***

### total?

> `optional` **total**: `T`

Defined in: [payload-types.ts:4537](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4537)

***

### updatedAt?

> `optional` **updatedAt**: `T`

Defined in: [payload-types.ts:4609](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4609)
