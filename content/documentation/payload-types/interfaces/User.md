---
title: User
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / User

# Interface: User

Defined in: [payload-types.ts:1086](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1086)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "users".

## Properties

### collection

> **collection**: `"users"`

Defined in: [payload-types.ts:1108](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1108)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1092](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1092)

***

### email

> **email**: `string`

Defined in: [payload-types.ts:1093](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1093)

***

### hash?

> `optional` **hash**: `string` \| `null`

Defined in: [payload-types.ts:1097](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1097)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1087](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1087)

***

### lockUntil?

> `optional` **lockUntil**: `string` \| `null`

Defined in: [payload-types.ts:1099](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1099)

***

### loginAttempts?

> `optional` **loginAttempts**: `number` \| `null`

Defined in: [payload-types.ts:1098](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1098)

***

### name?

> `optional` **name**: `string` \| `null`

Defined in: [payload-types.ts:1088](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1088)

***

### password?

> `optional` **password**: `string` \| `null`

Defined in: [payload-types.ts:1107](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1107)

***

### resetPasswordExpiration?

> `optional` **resetPasswordExpiration**: `string` \| `null`

Defined in: [payload-types.ts:1095](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1095)

***

### resetPasswordToken?

> `optional` **resetPasswordToken**: `string` \| `null`

Defined in: [payload-types.ts:1094](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1094)

***

### roles?

> `optional` **roles**: (`"admin"` \| `"user"`)[] \| `null`

Defined in: [payload-types.ts:1089](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1089)

***

### salt?

> `optional` **salt**: `string` \| `null`

Defined in: [payload-types.ts:1096](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1096)

***

### sessions?

> `optional` **sessions**: \{ `createdAt?`: `string` \| `null`; `expiresAt`: `string`; `id`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:1100](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1100)

***

### skipSync?

> `optional` **skipSync**: `boolean` \| `null`

Defined in: [payload-types.ts:1090](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1090)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1091](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1091)
