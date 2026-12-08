---
title: Category
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Category

# Interface: Category

Defined in: [payload-types.ts:1114](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1114)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "categories".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1155](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1155)

***

### breadcrumbs?

> `optional` **breadcrumbs**: \{ `doc?`: `string` \| `Category` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `url?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:1144](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1144)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1153](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1153)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:1154](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1154)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1117](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1117)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1115](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1115)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1135](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1135)

#### description?

> `optional` **description**: `string` \| `null`

#### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Maximum upload file size: 12MB. Recommended file size for images is <500KB.

#### title?

> `optional` **title**: `string` \| `null`

***

### parent?

> `optional` **parent**: `string` \| `Category` \| `null`

Defined in: [payload-types.ts:1143](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1143)

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:1132](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1132)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1133](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1133)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1134](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1134)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1116](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1116)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1152](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1152)
