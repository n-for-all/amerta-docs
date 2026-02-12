---
title: Auth Provider
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/auth/types](../README.md) / AuthProvider

# Interface: AuthProvider

Defined in: [amerta/payload/auth/types/index.d.ts:27](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L27)

## Properties

### authenticate()

> **authenticate**: (`args`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\>

Defined in: [amerta/payload/auth/types/index.d.ts:35](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L35)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `args` | \{ `cookies`: `Map`\<`string`, `string`\>; `redirectUri`: `string`; `req`: `PayloadRequest`; `searchParams`: `URLSearchParams`; `settings`: `any`; \} |
| `args.cookies` | `Map`\<`string`, `string`\> |
| `args.redirectUri` | `string` |
| `args.req` | `PayloadRequest` |
| `args.searchParams` | `URLSearchParams` |
| `args.settings` | `any` |

#### Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\>

***

### generateAuthUrl()

> **generateAuthUrl**: (`args`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\>

Defined in: [amerta/payload/auth/types/index.d.ts:33](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L33)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `args` | \{ `redirectUri`: `string`; `req`: `PayloadRequest`; `settings`: `any`; \} |
| `args.redirectUri` | `string` |
| `args.req` | `PayloadRequest` |
| `args.settings` | `any` |

#### Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\>

***

### label

> **label**: `string`

Defined in: [amerta/payload/auth/types/index.d.ts:29](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L29)

***

### settingsFields

> **settingsFields**: `Field`[]

Defined in: [amerta/payload/auth/types/index.d.ts:31](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L31)

***

### slug

> **slug**: `string`

Defined in: [amerta/payload/auth/types/index.d.ts:28](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L28)
