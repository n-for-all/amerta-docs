---
title: Payload Preference
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / PayloadPreference

# Interface: PayloadPreference

Defined in: [payload-types.ts:3523](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3523)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payload-preferences".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3545](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3545)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3524](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3524)

***

### key?

> `optional` **key**: `string` \| `null`

Defined in: [payload-types.ts:3534](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3534)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3544](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3544)

***

### user

> **user**: \{ `relationTo`: `"customers"`; `value`: `string` \| [`Customer`](Customer.md); \} \| \{ `relationTo`: `"users"`; `value`: `string` \| [`User`](User.md); \}

Defined in: [payload-types.ts:3525](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3525)

***

### value?

> `optional` **value**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3535](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3535)
