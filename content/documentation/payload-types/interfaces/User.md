---
title: User
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / User

# Interface: User

Defined in: [payload-types.ts:1092](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1092)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "users".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1098](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1098)

***

### email

> **email**: `string`

Defined in: [payload-types.ts:1099](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1099)

***

### hash?

> `optional` **hash**: `string` \| `null`

Defined in: [payload-types.ts:1103](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1103)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1093](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1093)

***

### lockUntil?

> `optional` **lockUntil**: `string` \| `null`

Defined in: [payload-types.ts:1105](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1105)

***

### loginAttempts?

> `optional` **loginAttempts**: `number` \| `null`

Defined in: [payload-types.ts:1104](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1104)

***

### name?

> `optional` **name**: `string` \| `null`

Defined in: [payload-types.ts:1094](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1094)

***

### password?

> `optional` **password**: `string` \| `null`

Defined in: [payload-types.ts:1113](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1113)

***

### resetPasswordExpiration?

> `optional` **resetPasswordExpiration**: `string` \| `null`

Defined in: [payload-types.ts:1101](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1101)

***

### resetPasswordToken?

> `optional` **resetPasswordToken**: `string` \| `null`

Defined in: [payload-types.ts:1100](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1100)

***

### roles?

> `optional` **roles**: (`"admin"` \| `"user"`)[] \| `null`

Defined in: [payload-types.ts:1095](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1095)

***

### salt?

> `optional` **salt**: `string` \| `null`

Defined in: [payload-types.ts:1102](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1102)

***

### sessions?

> `optional` **sessions**: \{ `createdAt?`: `string` \| `null`; `expiresAt`: `string`; `id`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:1106](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1106)

***

### skipSync?

> `optional` **skipSync**: `boolean` \| `null`

Defined in: [payload-types.ts:1096](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1096)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1097](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1097)
