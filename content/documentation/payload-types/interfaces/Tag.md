---
title: Tag
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Tag

# Interface: Tag

Defined in: [payload-types.ts:1166](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1166)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "tags".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1198](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1198)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1196](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1196)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:1197](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1197)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1169](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1169)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1167](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1167)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1187](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1187)

#### description?

> `optional` **description**: `string` \| `null`

#### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Maximum upload file size: 12MB. Recommended file size for images is <500KB.

#### title?

> `optional` **title**: `string` \| `null`

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:1184](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1184)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1185](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1185)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1186](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1186)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1168](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1168)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1195](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1195)
