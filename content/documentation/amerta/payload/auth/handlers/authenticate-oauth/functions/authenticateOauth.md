---
title: Authenticate Oauth
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/auth/handlers/authenticate-oauth](../README.md) / authenticateOauth

# Function: authenticateOauth()

> **authenticateOauth**(`req`): `Promise`\<`NextResponse`\<\{ `error`: `string`; \}\> \| `NextResponse`\<\{ `status`: `string`; `url`: `string`; \}\> \| `NextResponse`\<\{ `status`: `"success"`; `tokens?`: \{ `accessToken?`: `string`; `idToken?`: `string`; \}; `user`: \{ `avatar?`: `string`; `email`: `string`; `id?`: `string`; `name?`: `string`; \}; \}\>\>

Defined in: [amerta/payload/auth/handlers/authenticate-oauth.ts:10](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/handlers/authenticate-oauth.ts#L10)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `req` | `PayloadRequest` |

## Returns

`Promise`\<`NextResponse`\<\{ `error`: `string`; \}\> \| `NextResponse`\<\{ `status`: `string`; `url`: `string`; \}\> \| `NextResponse`\<\{ `status`: `"success"`; `tokens?`: \{ `accessToken?`: `string`; `idToken?`: `string`; \}; `user`: \{ `avatar?`: `string`; `email`: `string`; `id?`: `string`; `name?`: `string`; \}; \}\>\>
