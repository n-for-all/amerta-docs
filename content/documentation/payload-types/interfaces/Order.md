---
title: Order
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Order

# Interface: Order

Defined in: [payload-types.ts:2415](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2415)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "orders".

## Properties

### address

> **address**: \{ `address`: `string`; `apartment`: `string`; `building?`: `string` \| `null`; `city`: `string`; `country`: `string` \| [`Country`](Country.md); `countryName?`: `string` \| `null`; `firstName`: `string`; `floor?`: `string` \| `null`; `isDefaultBilling?`: `boolean` \| `null`; `isDefaultShipping?`: `boolean` \| `null`; `lastName`: `string`; `lat?`: `number` \| `null`; `lng?`: `number` \| `null`; `phone?`: `number` \| `null`; `phoneCountryCode?`: `string` \| `null`; `postalCode?`: `string` \| `null`; `state?`: `string` \| `null`; `street`: `string`; `title?`: `string` \| `null`; `type?`: `"0"` \| `"1"` \| `"2"` \| `null`; \}

Defined in: [payload-types.ts:2499](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2499)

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

Defined in: [payload-types.ts:2524](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2524)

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

Defined in: [payload-types.ts:2441](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2441)

Coupon code used for discount

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2550](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2550)

***

### customerCurrency

> **customerCurrency**: `string` \| [`Currency`](Currency.md)

Defined in: [payload-types.ts:2461](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2461)

Currency shown to user (e.g. USD)

***

### customerTotal

> **customerTotal**: `number`

Defined in: [payload-types.ts:2457](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2457)

Amount shown to user (e.g. 100.00)

***

### discountTotal?

> `optional` **discountTotal**: `number` \| `null`

Defined in: [payload-types.ts:2437](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2437)

Discount amount applied to this order

***

### exchangeRate

> **exchangeRate**: `number`

Defined in: [payload-types.ts:2465](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2465)

Exchange rate from sales channel currency to customer currency at the time of order

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2416](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2416)

***

### isFreeShipping?

> `optional` **isFreeShipping**: `boolean` \| `null`

Defined in: [payload-types.ts:2445](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2445)

Whether free shipping was applied to this order

***

### items?

> `optional` **items**: \{ `id?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`; `metaData?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `price`: `number`; `product`: `string` \| [`Product`](Product.md); `productName?`: `string` \| `null`; `productSKU?`: `string` \| `null`; `quantity?`: `number` \| `null`; `variant?`: `string` \| `null`; `variantText?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:2471](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2471)

***

### orderCounter?

> `optional` **orderCounter**: `number` \| `null`

Defined in: [payload-types.ts:2421](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2421)

***

### orderedBy

> **orderedBy**: `string` \| [`Customer`](Customer.md)

Defined in: [payload-types.ts:2422](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2422)

***

### orderId?

> `optional` **orderId**: `string` \| `null`

Defined in: [payload-types.ts:2420](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2420)

Automatically generated order ID

***

### orderNote?

> `optional` **orderNote**: `string` \| `null`

Defined in: [payload-types.ts:2428](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2428)

Customer's notes or special instructions for this order

***

### paidAt?

> `optional` **paidAt**: `string` \| `null`

Defined in: [payload-types.ts:2470](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2470)

***

### paymentMethod

> **paymentMethod**: `string` \| [`PaymentMethod`](PaymentMethod.md)

Defined in: [payload-types.ts:2467](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2467)

***

### paymentMethodName?

> `optional` **paymentMethodName**: `string` \| `null`

Defined in: [payload-types.ts:2469](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2469)

***

### salesChannel

> **salesChannel**: `string` \| [`SalesChannel`](SalesChannel.md)

Defined in: [payload-types.ts:2423](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2423)

***

### shippingMethod

> **shippingMethod**: `string` \| [`Shipping`](Shipping.md)

Defined in: [payload-types.ts:2466](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2466)

***

### shippingMethodName?

> `optional` **shippingMethodName**: `string` \| `null`

Defined in: [payload-types.ts:2468](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2468)

***

### shippingTotal

> **shippingTotal**: `number`

Defined in: [payload-types.ts:2433](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2433)

***

### status?

> `optional` **status**: `"pending"` \| `"refunded"` \| `"processing"` \| `"shipped"` \| `"completed"` \| `"cancelled"` \| `"on-hold"` \| `null`

Defined in: [payload-types.ts:2424](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2424)

***

### subtotal

> **subtotal**: `number`

Defined in: [payload-types.ts:2432](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2432)

Automatically calculated from items

***

### tax

> **tax**: `number`

Defined in: [payload-types.ts:2453](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2453)

Taxes applied to this order

***

### total

> **total**: `number`

Defined in: [payload-types.ts:2449](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2449)

Automatically calculated: subtotal - discount + shipping

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2549](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2549)
