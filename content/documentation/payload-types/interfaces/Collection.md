---
title: Collection
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Collection

# Interface: Collection

Defined in: [payload-types.ts:1204](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1204)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "collections".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1249](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1249)

***

### breadcrumbs?

> `optional` **breadcrumbs**: \{ `doc?`: `string` \| `Collection` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `url?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:1241](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1241)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1231](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1231)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1208](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1208)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1205](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1205)

***

### image?

> `optional` **image**: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`

Defined in: [payload-types.ts:1207](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1207)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1233](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1233)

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

Defined in: [payload-types.ts:1230](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1230)

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:1223](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1223)

***

### salesChannels

> **salesChannels**: (`string` \| [`SalesChannel`](SalesChannel.md))[]

Defined in: [payload-types.ts:1229](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1229)

This collection will only be available in the selected sales channels.

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1224](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1224)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1225](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1225)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1206](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1206)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1232](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1232)
