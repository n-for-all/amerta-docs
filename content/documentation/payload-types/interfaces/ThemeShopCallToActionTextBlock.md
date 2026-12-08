---
title: Theme Shop Call To Action Text Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopCallToActionTextBlock

# Interface: ThemeShopCallToActionTextBlock

Defined in: [payload-types.ts:1569](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1569)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopCallToActionTextBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:1637](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1637)

***

### blockType

> **blockType**: `"themeShopCallToActionText"`

Defined in: [payload-types.ts:1638](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1638)

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:1573](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1573)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:1636](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1636)

***

### links?

> `optional` **links**: \{ `id?`: `string` \| `null`; `link`: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label`: `string`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}; \}[] \| `null`

Defined in: [payload-types.ts:1589](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1589)

***

### richText?

> `optional` **richText**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1574](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1574)
