---
title: Theme Shop Content Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopContentBlock

# Interface: ThemeShopContentBlock

Defined in: [payload-types.ts:2146](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2146)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopContentBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:2221](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2221)

***

### blockType

> **blockType**: `"themeShopContentBlock"`

Defined in: [payload-types.ts:2222](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2222)

***

### columns?

> `optional` **columns**: \{ `className?`: `string` \| `null`; `enableLink?`: `boolean` \| `null`; `id?`: `string` \| `null`; `link?`: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label`: `string`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}; `richText?`: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`; `size?`: `"1"` \| `"2"` \| `"3"` \| `"4"` \| `"5"` \| `"6"` \| `"7"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"12"` \| `"full"` \| `"twoThirds"` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:2151](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2151)

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:2150](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2150)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:2220](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2220)

***

### removeContainer?

> `optional` **removeContainer**: `boolean` \| `null`

Defined in: [payload-types.ts:2219](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2219)
