---
title: Post
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Post

# Interface: Post

Defined in: [payload-types.ts:1035](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1035)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "posts".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:1086](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1086)

***

### authors?

> `optional` **authors**: (`string` \| [`User`](User.md))[] \| `null`

Defined in: [payload-types.ts:1072](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1072)

***

### categories?

> `optional` **categories**: (`string` \| [`Category`](Category.md))[] \| `null`

Defined in: [payload-types.ts:1073](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1073)

***

### content

> **content**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \}

Defined in: [payload-types.ts:1048](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1048)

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

Defined in: [payload-types.ts:1084](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1084)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:1085](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1085)

***

### excerpt?

> `optional` **excerpt**: `string` \| `null`

Defined in: [payload-types.ts:1041](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1041)

A short summary or excerpt of the blog post.

***

### featured?

> `optional` **featured**: `boolean` \| `null`

Defined in: [payload-types.ts:1045](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1045)

Mark this post as featured to highlight it in special sections.

***

### heroImage?

> `optional` **heroImage**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:1046](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1046)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1036](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1036)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1063](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1063)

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

Defined in: [payload-types.ts:1075](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1075)

***

### publishedAt?

> `optional` **publishedAt**: `string` \| `null`

Defined in: [payload-types.ts:1071](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1071)

***

### relatedPosts?

> `optional` **relatedPosts**: (`string` \| `Post`)[] \| `null`

Defined in: [payload-types.ts:1047](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1047)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:1081](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1081)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:1082](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1082)

***

### tags?

> `optional` **tags**: (`string` \| [`Tag`](Tag.md))[] \| `null`

Defined in: [payload-types.ts:1074](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1074)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1037](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1037)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1083](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1083)
