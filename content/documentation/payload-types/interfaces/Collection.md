---
title: Collection
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Collection

# Interface: Collection

Defined in: [payload-types.ts:1199](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1199)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "collections".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1244](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1244)

***

### breadcrumbs?

> `optional` **breadcrumbs**: \{ `doc?`: `string` \| `Collection` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `url?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:1236](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1236)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1226](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1226)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1203](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1203)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1200](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1200)

***

### image?

> `optional` **image**: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`

Defined in: [payload-types.ts:1202](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1202)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1228](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1228)

#### description?

> `optional` **description**: `string` \| `null`

#### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Maximum upload file size: 12MB. Recommended file size for images is <500KB.

#### title?

> `optional` **title**: `string` \| `null`

***

### parent?

> `optional` **parent**: `string` \| `Collection` \| `null`

Defined in: [payload-types.ts:1225](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1225)

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:1218](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1218)

***

### salesChannels

> **salesChannels**: (`string` \| [`SalesChannel`](SalesChannel.md))[]

Defined in: [payload-types.ts:1224](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1224)

This collection will only be available in the selected sales channels.

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1219](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1219)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1220](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1220)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1201](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1201)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1227](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1227)
