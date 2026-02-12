---
title: Customer
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Customer

# Interface: Customer

Defined in: [payload-types.ts:2556](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2556)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "customers".

## Properties

### \_verificationToken?

> `optional` **\_verificationToken**: `string` \| `null`

Defined in: [payload-types.ts:2581](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2581)

***

### \_verified?

> `optional` **\_verified**: `boolean` \| `null`

Defined in: [payload-types.ts:2580](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2580)

***

### address?

> `optional` **address**: \{ `items?`: [`Address`](../type-aliases/Address.md); \}

Defined in: [payload-types.ts:2568](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2568)

#### items?

> `optional` **items**: [`Address`](../type-aliases/Address.md)

***

### contact\_email?

> `optional` **contact\_email**: `string` \| `null`

Defined in: [payload-types.ts:2561](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2561)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:2573](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2573)

***

### displayName?

> `optional` **displayName**: `string` \| `null`

Defined in: [payload-types.ts:2560](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2560)

***

### email

> **email**: `string`

Defined in: [payload-types.ts:2562](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2562)

***

### firstName?

> `optional` **firstName**: `string` \| `null`

Defined in: [payload-types.ts:2558](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2558)

***

### groups?

> `optional` **groups**: (`string` \| [`CustomerGroup`](CustomerGroup.md))[] \| `null`

Defined in: [payload-types.ts:2571](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2571)

***

### hasAccount?

> `optional` **hasAccount**: `"0"` \| `"1"` \| `null`

Defined in: [payload-types.ts:2574](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2574)

***

### hash?

> `optional` **hash**: `string` \| `null`

Defined in: [payload-types.ts:2579](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2579)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:2557](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2557)

***

### lastName?

> `optional` **lastName**: `string` \| `null`

Defined in: [payload-types.ts:2559](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2559)

***

### lockUntil?

> `optional` **lockUntil**: `string` \| `null`

Defined in: [payload-types.ts:2583](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2583)

***

### loginAttempts?

> `optional` **loginAttempts**: `number` \| `null`

Defined in: [payload-types.ts:2582](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2582)

***

### password?

> `optional` **password**: `string` \| `null`

Defined in: [payload-types.ts:2591](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2591)

***

### phone?

> `optional` **phone**: `number` \| `null`

Defined in: [payload-types.ts:2567](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2567)

***

### phoneCountryCode?

> `optional` **phoneCountryCode**: `string` \| `null`

Defined in: [payload-types.ts:2566](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2566)

Country code (e.g., +1)

***

### resetPasswordExpiration?

> `optional` **resetPasswordExpiration**: `string` \| `null`

Defined in: [payload-types.ts:2577](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2577)

***

### resetPasswordToken?

> `optional` **resetPasswordToken**: `string` \| `null`

Defined in: [payload-types.ts:2576](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2576)

***

### salt?

> `optional` **salt**: `string` \| `null`

Defined in: [payload-types.ts:2578](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2578)

***

### sessions?

> `optional` **sessions**: \{ `createdAt?`: `string` \| `null`; `expiresAt`: `string`; `id`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2584](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2584)

***

### tags?

> `optional` **tags**: (`string` \| [`CustomerTag`](CustomerTag.md))[] \| `null`

Defined in: [payload-types.ts:2572](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2572)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:2575](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2575)
