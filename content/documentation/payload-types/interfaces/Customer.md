---
title: Customer
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Customer

# Interface: Customer

Defined in: [payload-types.ts:2559](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2559)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "customers".

## Properties

### \_verificationToken?

> `optional` **\_verificationToken**: `string` \| `null`

Defined in: [payload-types.ts:2584](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2584)

***

### \_verified?

> `optional` **\_verified**: `boolean` \| `null`

Defined in: [payload-types.ts:2583](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2583)

***

### address?

> `optional` **address**: \{ `items?`: [`Address`](../type-aliases/Address.md); \}

Defined in: [payload-types.ts:2571](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2571)

#### items?

> `optional` **items**: [`Address`](../type-aliases/Address.md)

***

### collection

> **collection**: `"customers"`

Defined in: [payload-types.ts:2595](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2595)

***

### contact\_email?

> `optional` **contact\_email**: `string` \| `null`

Defined in: [payload-types.ts:2564](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2564)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2576](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2576)

***

### displayName?

> `optional` **displayName**: `string` \| `null`

Defined in: [payload-types.ts:2563](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2563)

***

### email

> **email**: `string`

Defined in: [payload-types.ts:2565](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2565)

***

### firstName?

> `optional` **firstName**: `string` \| `null`

Defined in: [payload-types.ts:2561](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2561)

***

### groups?

> `optional` **groups**: (`string` \| [`CustomerGroup`](CustomerGroup.md))[] \| `null`

Defined in: [payload-types.ts:2574](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2574)

***

### hasAccount?

> `optional` **hasAccount**: `"0"` \| `"1"` \| `null`

Defined in: [payload-types.ts:2577](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2577)

***

### hash?

> `optional` **hash**: `string` \| `null`

Defined in: [payload-types.ts:2582](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2582)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2560](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2560)

***

### lastName?

> `optional` **lastName**: `string` \| `null`

Defined in: [payload-types.ts:2562](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2562)

***

### lockUntil?

> `optional` **lockUntil**: `string` \| `null`

Defined in: [payload-types.ts:2586](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2586)

***

### loginAttempts?

> `optional` **loginAttempts**: `number` \| `null`

Defined in: [payload-types.ts:2585](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2585)

***

### password?

> `optional` **password**: `string` \| `null`

Defined in: [payload-types.ts:2594](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2594)

***

### phone?

> `optional` **phone**: `number` \| `null`

Defined in: [payload-types.ts:2570](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2570)

***

### phoneCountryCode?

> `optional` **phoneCountryCode**: `string` \| `null`

Defined in: [payload-types.ts:2569](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2569)

Country code (e.g., +1)

***

### resetPasswordExpiration?

> `optional` **resetPasswordExpiration**: `string` \| `null`

Defined in: [payload-types.ts:2580](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2580)

***

### resetPasswordToken?

> `optional` **resetPasswordToken**: `string` \| `null`

Defined in: [payload-types.ts:2579](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2579)

***

### salt?

> `optional` **salt**: `string` \| `null`

Defined in: [payload-types.ts:2581](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2581)

***

### sessions?

> `optional` **sessions**: \{ `createdAt?`: `string` \| `null`; `expiresAt`: `string`; `id`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2587](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2587)

***

### tags?

> `optional` **tags**: (`string` \| [`CustomerTag`](CustomerTag.md))[] \| `null`

Defined in: [payload-types.ts:2575](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2575)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2578](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2578)
