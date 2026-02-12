---
title: Theme Shop Banner Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopBannerBlock

# Interface: ThemeShopBannerBlock

Defined in: [payload-types.ts:1538](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1538)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopBannerBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:1556](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1556)

***

### blockType

> **blockType**: `"themeShopBanner"`

Defined in: [payload-types.ts:1557](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1557)

***

### content

> **content**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \}

Defined in: [payload-types.ts:1540](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1540)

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

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:1555](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1555)

***

### style

> **style**: `"success"` \| `"error"` \| `"info"` \| `"warning"`

Defined in: [payload-types.ts:1539](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1539)
