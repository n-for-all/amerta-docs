---
title: Theme Shop Features Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopFeaturesBlock

# Interface: ThemeShopFeaturesBlock

Defined in: [payload-types.ts:1953](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1953)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopFeaturesBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:2000](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2000)

***

### blockType

> **blockType**: `"themeShopFeaturesBlock"`

Defined in: [payload-types.ts:2001](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2001)

***

### features

> **features**: \{ `description?`: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`; `id?`: `string` \| `null`; `title?`: `string` \| `null`; \}[]

Defined in: [payload-types.ts:1980](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1980)

#### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

#### id?

> `optional` **id**: `string` \| `null`

#### title?

> `optional` **title**: `string` \| `null`

***

### headline?

> `optional` **headline**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1965](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1965)

Use Bold for 'Dimmed' text and Italic for 'Serif' text.

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:1957](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1957)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:1999](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1999)

***

### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:1961](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1961)

Image displayed on the left side. Recommended aspect ratio: 1:1 or 4:5.
