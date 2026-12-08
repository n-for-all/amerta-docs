---
title: Order
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Order

# Interface: Order

Defined in: [payload-types.ts:2410](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2410)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "orders".

## Properties

### address

> **address**: \{ `address`: `string`; `apartment`: `string`; `building?`: `string` \| `null`; `city`: `string`; `country`: `string` \| [`Country`](Country.md); `countryName?`: `string` \| `null`; `firstName`: `string`; `floor?`: `string` \| `null`; `isDefaultBilling?`: `boolean` \| `null`; `isDefaultShipping?`: `boolean` \| `null`; `lastName`: `string`; `lat?`: `number` \| `null`; `lng?`: `number` \| `null`; `phone?`: `number` \| `null`; `phoneCountryCode?`: `string` \| `null`; `postalCode?`: `string` \| `null`; `state?`: `string` \| `null`; `street`: `string`; `title?`: `string` \| `null`; `type?`: `"0"` \| `"1"` \| `"2"` \| `null`; \}

Defined in: [payload-types.ts:2502](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2502)

#### address

> **address**: `string`

#### apartment

> **apartment**: `string`

#### building?

> `optional` **building**: `string` \| `null`

#### city

> **city**: `string`

#### country

> **country**: `string` \| [`Country`](Country.md)

#### countryName?

> `optional` **countryName**: `string` \| `null`

#### firstName

> **firstName**: `string`

#### floor?

> `optional` **floor**: `string` \| `null`

#### isDefaultBilling?

> `optional` **isDefaultBilling**: `boolean` \| `null`

#### isDefaultShipping?

> `optional` **isDefaultShipping**: `boolean` \| `null`

#### lastName

> **lastName**: `string`

#### lat?

> `optional` **lat**: `number` \| `null`

#### lng?

> `optional` **lng**: `number` \| `null`

#### phone?

> `optional` **phone**: `number` \| `null`

#### phoneCountryCode?

> `optional` **phoneCountryCode**: `string` \| `null`

Country code (e.g., +1)

#### postalCode?

> `optional` **postalCode**: `string` \| `null`

#### state?

> `optional` **state**: `string` \| `null`

#### street

> **street**: `string`

#### title?

> `optional` **title**: `string` \| `null`

#### type?

> `optional` **type**: `"0"` \| `"1"` \| `"2"` \| `null`

***

### billingAddress

> **billingAddress**: \{ `address`: `string`; `apartment`: `string`; `building?`: `string` \| `null`; `city`: `string`; `country`: `string` \| [`Country`](Country.md); `countryName?`: `string` \| `null`; `firstName`: `string`; `floor?`: `string` \| `null`; `isDefaultBilling?`: `boolean` \| `null`; `isDefaultShipping?`: `boolean` \| `null`; `lastName`: `string`; `lat?`: `number` \| `null`; `lng?`: `number` \| `null`; `phone?`: `number` \| `null`; `phoneCountryCode?`: `string` \| `null`; `postalCode?`: `string` \| `null`; `state?`: `string` \| `null`; `street`: `string`; `title?`: `string` \| `null`; `type?`: `"0"` \| `"1"` \| `"2"` \| `null`; \}

Defined in: [payload-types.ts:2527](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2527)

#### address

> **address**: `string`

#### apartment

> **apartment**: `string`

#### building?

> `optional` **building**: `string` \| `null`

#### city

> **city**: `string`

#### country

> **country**: `string` \| [`Country`](Country.md)

#### countryName?

> `optional` **countryName**: `string` \| `null`

#### firstName

> **firstName**: `string`

#### floor?

> `optional` **floor**: `string` \| `null`

#### isDefaultBilling?

> `optional` **isDefaultBilling**: `boolean` \| `null`

#### isDefaultShipping?

> `optional` **isDefaultShipping**: `boolean` \| `null`

#### lastName

> **lastName**: `string`

#### lat?

> `optional` **lat**: `number` \| `null`

#### lng?

> `optional` **lng**: `number` \| `null`

#### phone?

> `optional` **phone**: `number` \| `null`

#### phoneCountryCode?

> `optional` **phoneCountryCode**: `string` \| `null`

Country code (e.g., +1)

#### postalCode?

> `optional` **postalCode**: `string` \| `null`

#### state?

> `optional` **state**: `string` \| `null`

#### street

> **street**: `string`

#### title?

> `optional` **title**: `string` \| `null`

#### type?

> `optional` **type**: `"0"` \| `"1"` \| `"2"` \| `null`

***

### couponCode?

> `optional` **couponCode**: `string` \| `null`

Defined in: [payload-types.ts:2436](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2436)

Coupon code used for discount

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2553](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2553)

***

### customerCurrency

> **customerCurrency**: `string` \| [`Currency`](Currency.md)

Defined in: [payload-types.ts:2456](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2456)

Currency shown to user (e.g. USD)

***

### customerTotal

> **customerTotal**: `number`

Defined in: [payload-types.ts:2452](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2452)

Amount shown to user (e.g. 100.00)

***

### discountTotal?

> `optional` **discountTotal**: `number` \| `null`

Defined in: [payload-types.ts:2432](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2432)

Discount amount applied to this order

***

### exchangeRate

> **exchangeRate**: `number`

Defined in: [payload-types.ts:2460](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2460)

Exchange rate from sales channel currency to customer currency at the time of order

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2411](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2411)

***

### isFreeShipping?

> `optional` **isFreeShipping**: `boolean` \| `null`

Defined in: [payload-types.ts:2440](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2440)

Whether free shipping was applied to this order

***

### items?

> `optional` **items**: \{ `id?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`; `metaData?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `price`: `number`; `product`: `string` \| [`Product`](Product.md); `productName?`: `string` \| `null`; `productSKU?`: `string` \| `null`; `quantity?`: `number` \| `null`; `variant?`: `string` \| `null`; `variantText?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:2474](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2474)

***

### orderCounter?

> `optional` **orderCounter**: `number` \| `null`

Defined in: [payload-types.ts:2416](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2416)

***

### orderedBy

> **orderedBy**: `string` \| [`Customer`](Customer.md)

Defined in: [payload-types.ts:2417](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2417)

***

### orderId?

> `optional` **orderId**: `string` \| `null`

Defined in: [payload-types.ts:2415](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2415)

Automatically generated order ID

***

### orderNote?

> `optional` **orderNote**: `string` \| `null`

Defined in: [payload-types.ts:2423](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2423)

Customer's notes or special instructions for this order

***

### paidAt?

> `optional` **paidAt**: `string` \| `null`

Defined in: [payload-types.ts:2473](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2473)

***

### paymentMethod

> **paymentMethod**: `string` \| [`PaymentMethod`](PaymentMethod.md)

Defined in: [payload-types.ts:2462](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2462)

***

### paymentMethodName?

> `optional` **paymentMethodName**: `string` \| `null`

Defined in: [payload-types.ts:2464](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2464)

***

### salesChannel

> **salesChannel**: `string` \| [`SalesChannel`](SalesChannel.md)

Defined in: [payload-types.ts:2418](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2418)

***

### shippingCarrier?

> `optional` **shippingCarrier**: `string` \| `null`

Defined in: [payload-types.ts:2472](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2472)

Shipping carrier for this order (e.g. UPS, FedEx)

***

### shippingMethod

> **shippingMethod**: `string` \| [`Shipping`](Shipping.md)

Defined in: [payload-types.ts:2461](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2461)

***

### shippingMethodName?

> `optional` **shippingMethodName**: `string` \| `null`

Defined in: [payload-types.ts:2463](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2463)

***

### shippingTotal

> **shippingTotal**: `number`

Defined in: [payload-types.ts:2428](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2428)

***

### shippingTrackingNumber?

> `optional` **shippingTrackingNumber**: `string` \| `null`

Defined in: [payload-types.ts:2468](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2468)

Shipping tracking number for this order

***

### status?

> `optional` **status**: `"pending"` \| `"refunded"` \| `"processing"` \| `"completed"` \| `"shipped"` \| `"cancelled"` \| `"on-hold"` \| `null`

Defined in: [payload-types.ts:2419](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2419)

***

### subtotal

> **subtotal**: `number`

Defined in: [payload-types.ts:2427](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2427)

Automatically calculated from items

***

### tax

> **tax**: `number`

Defined in: [payload-types.ts:2448](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2448)

Taxes applied to this order

***

### total

> **total**: `number`

Defined in: [payload-types.ts:2444](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2444)

Automatically calculated: subtotal - discount + shipping

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2552](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2552)
