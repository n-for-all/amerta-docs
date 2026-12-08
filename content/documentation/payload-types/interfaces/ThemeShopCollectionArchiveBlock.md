---
title: Theme Shop Collection Archive Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopCollectionArchiveBlock

# Interface: ThemeShopCollectionArchiveBlock

Defined in: [payload-types.ts:1871](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1871)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopCollectionArchiveBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:1946](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1946)

***

### blockType

> **blockType**: `"themeShopCollectionArchive"`

Defined in: [payload-types.ts:1947](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1947)

***

### buttonPrimary?

> `optional` **buttonPrimary**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1880](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1880)

#### appearance?

> `optional` **appearance**: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`

Choose how the link should be rendered.

#### label?

> `optional` **label**: `string` \| `null`

#### newTab?

> `optional` **newTab**: `boolean` \| `null`

#### reference?

> `optional` **reference**: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`

#### size?

> `optional` **size**: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`

Choose how the link size.

#### type?

> `optional` **type**: `"custom"` \| `"reference"` \| `null`

#### url?

> `optional` **url**: `string` \| `null`

use {locale} to insert the current locale code into the URL

***

### collectionObj?

> `optional` **collectionObj**: `string` \| [`Collection`](Collection.md) \| `null`

Defined in: [payload-types.ts:1879](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1879)

Select the collection to display products from

***

### description?

> `optional` **description**: `string` \| `null`

Defined in: [payload-types.ts:1940](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1940)

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:1875](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1875)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:1945](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1945)

***

### limit?

> `optional` **limit**: `number` \| `null`

Defined in: [payload-types.ts:1944](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1944)

Number of products to show

***

### title?

> `optional` **title**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1925](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1925)

Use Bold for 'Dimmed' text and Italic for 'Serif' text.
