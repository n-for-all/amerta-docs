---
title: Post
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Post

# Interface: Post

Defined in: [payload-types.ts:1029](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1029)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "posts".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1080](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1080)

***

### authors?

> `optional` **authors**: (`string` \| [`User`](User.md))[] \| `null`

Defined in: [payload-types.ts:1066](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1066)

***

### categories?

> `optional` **categories**: (`string` \| [`Category`](Category.md))[] \| `null`

Defined in: [payload-types.ts:1067](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1067)

***

### content

> **content**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \}

Defined in: [payload-types.ts:1042](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1042)

#### Index Signature

\[`k`: `string`\]: `unknown`

#### root

> **root**: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}

##### root.children

> **children**: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]

###### Index Signature

\[`k`: `string`\]: `unknown`

##### root.direction

> **direction**: `"rtl"` \| `"ltr"` \| `null`

##### root.format

> **format**: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`

##### root.indent

> **indent**: `number`

##### root.type

> **type**: `string`

##### root.version

> **version**: `number`

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1078](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1078)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:1079](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1079)

***

### excerpt?

> `optional` **excerpt**: `string` \| `null`

Defined in: [payload-types.ts:1035](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1035)

A short summary or excerpt of the blog post.

***

### featured?

> `optional` **featured**: `boolean` \| `null`

Defined in: [payload-types.ts:1039](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1039)

Mark this post as featured to highlight it in special sections.

***

### heroImage?

> `optional` **heroImage**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:1040](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1040)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1030](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1030)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1057](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1057)

#### description?

> `optional` **description**: `string` \| `null`

#### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Maximum upload file size: 12MB. Recommended file size for images is <500KB.

#### title?

> `optional` **title**: `string` \| `null`

***

### populatedAuthors?

> `optional` **populatedAuthors**: \{ `id?`: `string` \| `null`; `name?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:1069](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1069)

***

### publishedAt?

> `optional` **publishedAt**: `string` \| `null`

Defined in: [payload-types.ts:1065](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1065)

***

### relatedPosts?

> `optional` **relatedPosts**: (`string` \| `Post`)[] \| `null`

Defined in: [payload-types.ts:1041](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1041)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1075](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1075)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1076](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1076)

***

### tags?

> `optional` **tags**: (`string` \| [`Tag`](Tag.md))[] \| `null`

Defined in: [payload-types.ts:1068](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1068)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1031](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1031)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1077](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1077)
