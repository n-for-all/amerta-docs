---
title: Guest Order Validation Result
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/validate-guest-order](../README.md) / GuestOrderValidationResult

# Interface: GuestOrderValidationResult

Defined in: [amerta/theme/utilities/validate-guest-order.ts:65](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/validate-guest-order.ts#L65)

## Properties

### data?

> `optional` **data**: \{ `address`: \{ `address`: `string`; `apartment`: `string`; `building?`: `string`; `city`: `string`; `cityName?`: `string`; `country`: `string`; `countryName?`: `string`; `firstName`: `string`; `floor?`: `string`; `id`: `string`; `lastName`: `string`; `phone`: `string` \| `number`; `phoneCountryCode`: `string`; `postalCode?`: `string`; `state?`: `string`; `street`: `string`; \}; `cartTotal`: `number`; `deliveryMethodId`: `string`; `email`: `string`; `paymentMethodId`: `string`; \}

Defined in: [amerta/theme/utilities/validate-guest-order.ts:69](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/validate-guest-order.ts#L69)

#### address

> **address**: \{ `address`: `string`; `apartment`: `string`; `building?`: `string`; `city`: `string`; `cityName?`: `string`; `country`: `string`; `countryName?`: `string`; `firstName`: `string`; `floor?`: `string`; `id`: `string`; `lastName`: `string`; `phone`: `string` \| `number`; `phoneCountryCode`: `string`; `postalCode?`: `string`; `state?`: `string`; `street`: `string`; \}

##### address.address

> **address**: `string`

##### address.apartment

> **apartment**: `string`

##### address.building?

> `optional` **building**: `string`

##### address.city

> **city**: `string`

##### address.cityName?

> `optional` **cityName**: `string`

##### address.country

> **country**: `string`

##### address.countryName?

> `optional` **countryName**: `string`

##### address.firstName

> **firstName**: `string`

##### address.floor?

> `optional` **floor**: `string`

##### address.id

> **id**: `string`

##### address.lastName

> **lastName**: `string`

##### address.phone

> **phone**: `string` \| `number`

##### address.phoneCountryCode

> **phoneCountryCode**: `string`

##### address.postalCode?

> `optional` **postalCode**: `string`

##### address.state?

> `optional` **state**: `string`

##### address.street

> **street**: `string`

#### cartTotal

> **cartTotal**: `number`

#### deliveryMethodId

> **deliveryMethodId**: `string`

#### email

> **email**: `string`

#### paymentMethodId

> **paymentMethodId**: `string`

***

### errors?

> `optional` **errors**: \{\[`x`: `string`\]: `string`; \}

Defined in: [amerta/theme/utilities/validate-guest-order.ts:67](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/validate-guest-order.ts#L67)

#### Index Signature

\[`x`: `string`\]: `string`

***

### message?

> `optional` **message**: `string`

Defined in: [amerta/theme/utilities/validate-guest-order.ts:68](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/validate-guest-order.ts#L68)

***

### success

> **success**: `boolean`

Defined in: [amerta/theme/utilities/validate-guest-order.ts:66](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/validate-guest-order.ts#L66)
