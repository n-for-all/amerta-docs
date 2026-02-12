---
title: Payload Preference
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / PayloadPreference

# Interface: PayloadPreference

Defined in: [payload-types.ts:3559](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3559)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payload-preferences".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3581](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3581)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3560](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3560)

***

### key?

> `optional` **key**: `string` \| `null`

Defined in: [payload-types.ts:3570](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3570)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3580](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3580)

***

### user

> **user**: \{ `relationTo`: `"customers"`; `value`: `string` \| [`Customer`](Customer.md); \} \| \{ `relationTo`: `"users"`; `value`: `string` \| [`User`](User.md); \}

Defined in: [payload-types.ts:3561](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3561)

***

### value?

> `optional` **value**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3571](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3571)
