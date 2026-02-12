---
title: Auth Result
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/auth/types](../README.md) / AuthResult

# Type Alias: AuthResult

> **AuthResult** = \{ `status`: `"success"`; `tokens?`: \{ `accessToken?`: `string`; `idToken?`: `string`; \}; `user`: \{ `avatar?`: `string`; `email`: `string`; `id?`: `string`; `name?`: `string`; \}; \} \| \{ `cookiesToSet?`: \{ `name`: `string`; `options?`: \{ `httpOnly?`: `boolean`; `maxAge?`: `number`; `secure?`: `boolean`; \}; `value`: `string`; \}[]; `status`: `"redirect"`; `url`: `string`; \} \| \{ `message`: `string`; `status`: `"error"`; \}

Defined in: [amerta/payload/auth/types/index.d.ts:2](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/auth/types/index.d.ts#L2)
