---
title: Guest Order Schema
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/validate-guest-order](../README.md) / GuestOrderSchema

# Variable: GuestOrderSchema

> `const` **GuestOrderSchema**: `ZodObject`\<\{ `address`: `ZodObject`\<\{ `address`: `ZodString`; `apartment`: `ZodString`; `building`: `ZodOptional`\<`ZodString`\>; `city`: `ZodString`; `cityName`: `ZodOptional`\<`ZodString`\>; `country`: `ZodString`; `countryName`: `ZodOptional`\<`ZodString`\>; `firstName`: `ZodString`; `floor`: `ZodOptional`\<`ZodString`\>; `id`: `ZodString`; `lastName`: `ZodString`; `phone`: `ZodUnion`\<readonly \[`ZodNumber`, `ZodString`\]\>; `phoneCountryCode`: `ZodString`; `postalCode`: `ZodOptional`\<`ZodString`\>; `state`: `ZodOptional`\<`ZodString`\>; `street`: `ZodString`; \}, `$strip`\>; `cartTotal`: `ZodNumber`; `deliveryMethodId`: `ZodString`; `email`: `ZodEmail`; `paymentMethodId`: `ZodString`; \}, `$strip`\>

Defined in: [amerta/theme/utilities/validate-guest-order.ts:21](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/validate-guest-order.ts#L21)
