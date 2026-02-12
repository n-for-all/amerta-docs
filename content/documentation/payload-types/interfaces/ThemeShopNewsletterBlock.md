---
title: Theme Shop Newsletter Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopNewsletterBlock

# Interface: ThemeShopNewsletterBlock

Defined in: [payload-types.ts:1649](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1649)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopNewsletterBlock".

## Properties

### baseForm?

> `optional` **baseForm**: \{ `description?`: `string` \| `null`; `form?`: `string` \| [`Form`](Form.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1669](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1669)

#### description?

> `optional` **description**: `string` \| `null`

Optional description text above the form

#### form?

> `optional` **form**: `string` \| [`Form`](Form.md) \| `null`

#### title?

> `optional` **title**: `string` \| `null`

***

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:1693](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1693)

***

### blockType

> **blockType**: `"themeShopNewsletterBlock"`

Defined in: [payload-types.ts:1694](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1694)

***

### formText?

> `optional` **formText**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1677](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1677)

***

### headline

> **headline**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \}

Defined in: [payload-types.ts:1654](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1654)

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

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:1653](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1653)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:1692](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1692)
