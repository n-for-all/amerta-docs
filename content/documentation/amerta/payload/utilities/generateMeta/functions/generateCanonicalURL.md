---
title: Generate Canonical URL
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/utilities/generateMeta](../README.md) / generateCanonicalURL

# Function: generateCanonicalURL()

> **generateCanonicalURL**(`__namedParameters`): `Promise`\<\{ `canonicalURL`: `string`; `languages`: `Record`\<`string`, `string`\>; \}\>

Defined in: [amerta/payload/utilities/generateMeta.ts:57](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/generateMeta.ts#L57)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `isFrontPage`: `boolean` \| `null`; `settings`: [`Settings`](../../../../../payload-types/interfaces/Settings.md); `slug`: `string`; `type`: [`DocType`](../../getPathSegment/type-aliases/DocType.md); \} |
| `__namedParameters.isFrontPage` | `boolean` \| `null` |
| `__namedParameters.settings` | [`Settings`](../../../../../payload-types/interfaces/Settings.md) |
| `__namedParameters.slug` | `string` |
| `__namedParameters.type` | [`DocType`](../../getPathSegment/type-aliases/DocType.md) |

## Returns

`Promise`\<\{ `canonicalURL`: `string`; `languages`: `Record`\<`string`, `string`\>; \}\>
