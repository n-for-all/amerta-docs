---
title: Sales Channel
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / SalesChannel

# Interface: SalesChannel

Defined in: [payload-types.ts:1250](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1250)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "sales-channel".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1268](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1268)

***

### currencies

> **currencies**: \{ `currency?`: `string` \| [`Currency`](Currency.md) \| `null`; `exchangeRate?`: `number` \| `null`; `id?`: `string` \| `null`; `isDefault?`: `boolean` \| `null`; \}[]

Defined in: [payload-types.ts:1254](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1254)

#### currency?

> `optional` **currency**: `string` \| [`Currency`](Currency.md) \| `null`

#### exchangeRate?

> `optional` **exchangeRate**: `number` \| `null`

Exchange rate relative to USD (Important), it will automatically convert the price in the frontend. E.g., 1 USD = 0.85 EUR, so for EUR enter 0.85, for USD enter 1, for AED enter 3.67 etc...

#### id?

> `optional` **id**: `string` \| `null`

#### isDefault?

> `optional` **isDefault**: `boolean` \| `null`

***

### description?

> `optional` **description**: `string` \| `null`

Defined in: [payload-types.ts:1263](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1263)

***

### enabled

> **enabled**: `"0"` \| `"1"`

Defined in: [payload-types.ts:1253](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1253)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1251](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1251)

***

### isDefault?

> `optional` **isDefault**: `boolean` \| `null`

Defined in: [payload-types.ts:1267](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1267)

Only one sales channel can be marked as default

***

### name

> **name**: `string`

Defined in: [payload-types.ts:1252](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1252)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1269](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1269)
