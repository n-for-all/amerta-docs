---
title: Tag
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Tag

# Interface: Tag

Defined in: [payload-types.ts:1161](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1161)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "tags".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1193](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1193)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1191](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1191)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:1192](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1192)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1164](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1164)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1162](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1162)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1182](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1182)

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

Defined in: [payload-types.ts:1179](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1179)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1180](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1180)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1181](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1181)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1163](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1163)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1190](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1190)
