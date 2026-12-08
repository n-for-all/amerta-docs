---
title: Orders Select
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / OrdersSelect

# Interface: OrdersSelect\<T\>

Defined in: [payload-types.ts:4489](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4489)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "orders_select".

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` *extends* `boolean` | `true` |

## Properties

### address?

> `optional` **address**: `T` \| \{ `address?`: `T`; `apartment?`: `T`; `building?`: `T`; `city?`: `T`; `country?`: `T`; `countryName?`: `T`; `firstName?`: `T`; `floor?`: `T`; `isDefaultBilling?`: `T`; `isDefaultShipping?`: `T`; `lastName?`: `T`; `lat?`: `T`; `lng?`: `T`; `phone?`: `T`; `phoneCountryCode?`: `T`; `postalCode?`: `T`; `state?`: `T`; `street?`: `T`; `title?`: `T`; `type?`: `T`; \}

Defined in: [payload-types.ts:4527](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4527)

***

### billingAddress?

> `optional` **billingAddress**: `T` \| \{ `address?`: `T`; `apartment?`: `T`; `building?`: `T`; `city?`: `T`; `country?`: `T`; `countryName?`: `T`; `firstName?`: `T`; `floor?`: `T`; `isDefaultBilling?`: `T`; `isDefaultShipping?`: `T`; `lastName?`: `T`; `lat?`: `T`; `lng?`: `T`; `phone?`: `T`; `phoneCountryCode?`: `T`; `postalCode?`: `T`; `state?`: `T`; `street?`: `T`; `title?`: `T`; `type?`: `T`; \}

Defined in: [payload-types.ts:4551](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4551)

***

### couponCode?

> `optional` **couponCode**: `T`

Defined in: [payload-types.ts:4499](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4499)

***

### createdAt?

> `optional` **createdAt**: `T`

Defined in: [payload-types.ts:4576](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4576)

***

### customerCurrency?

> `optional` **customerCurrency**: `T`

Defined in: [payload-types.ts:4504](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4504)

***

### customerTotal?

> `optional` **customerTotal**: `T`

Defined in: [payload-types.ts:4503](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4503)

***

### discountTotal?

> `optional` **discountTotal**: `T`

Defined in: [payload-types.ts:4498](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4498)

***

### exchangeRate?

> `optional` **exchangeRate**: `T`

Defined in: [payload-types.ts:4505](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4505)

***

### isFreeShipping?

> `optional` **isFreeShipping**: `T`

Defined in: [payload-types.ts:4500](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4500)

***

### items?

> `optional` **items**: `T` \| \{ `id?`: `T`; `image?`: `T`; `metaData?`: `T`; `price?`: `T`; `product?`: `T`; `productName?`: `T`; `productSKU?`: `T`; `quantity?`: `T`; `variant?`: `T`; `variantText?`: `T`; \}

Defined in: [payload-types.ts:4513](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4513)

***

### orderCounter?

> `optional` **orderCounter**: `T`

Defined in: [payload-types.ts:4491](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4491)

***

### orderedBy?

> `optional` **orderedBy**: `T`

Defined in: [payload-types.ts:4492](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4492)

***

### orderId?

> `optional` **orderId**: `T`

Defined in: [payload-types.ts:4490](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4490)

***

### orderNote?

> `optional` **orderNote**: `T`

Defined in: [payload-types.ts:4495](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4495)

***

### paidAt?

> `optional` **paidAt**: `T`

Defined in: [payload-types.ts:4512](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4512)

***

### paymentMethod?

> `optional` **paymentMethod**: `T`

Defined in: [payload-types.ts:4507](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4507)

***

### paymentMethodName?

> `optional` **paymentMethodName**: `T`

Defined in: [payload-types.ts:4509](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4509)

***

### salesChannel?

> `optional` **salesChannel**: `T`

Defined in: [payload-types.ts:4493](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4493)

***

### shippingCarrier?

> `optional` **shippingCarrier**: `T`

Defined in: [payload-types.ts:4511](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4511)

***

### shippingMethod?

> `optional` **shippingMethod**: `T`

Defined in: [payload-types.ts:4506](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4506)

***

### shippingMethodName?

> `optional` **shippingMethodName**: `T`

Defined in: [payload-types.ts:4508](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4508)

***

### shippingTotal?

> `optional` **shippingTotal**: `T`

Defined in: [payload-types.ts:4497](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4497)

***

### shippingTrackingNumber?

> `optional` **shippingTrackingNumber**: `T`

Defined in: [payload-types.ts:4510](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4510)

***

### status?

> `optional` **status**: `T`

Defined in: [payload-types.ts:4494](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4494)

***

### subtotal?

> `optional` **subtotal**: `T`

Defined in: [payload-types.ts:4496](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4496)

***

### tax?

> `optional` **tax**: `T`

Defined in: [payload-types.ts:4502](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4502)

***

### total?

> `optional` **total**: `T`

Defined in: [payload-types.ts:4501](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4501)

***

### updatedAt?

> `optional` **updatedAt**: `T`

Defined in: [payload-types.ts:4575](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L4575)
