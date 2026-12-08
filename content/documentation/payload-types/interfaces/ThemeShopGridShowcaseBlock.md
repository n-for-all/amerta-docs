---
title: Theme Shop Grid Showcase Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopGridShowcaseBlock

# Interface: ThemeShopGridShowcaseBlock

Defined in: [payload-types.ts:1428](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1428)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopGridShowcaseBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:1515](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1515)

***

### blockType

> **blockType**: `"themeShopGridShowcase"`

Defined in: [payload-types.ts:1516](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1516)

***

### centerImage?

> `optional` **centerImage**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:1452](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1452)

Main hero image in center (square aspect ratio recommended)

***

### className?

> `optional` **className**: `string` \| `null`

Defined in: [payload-types.ts:1513](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1513)

Additional Tailwind classes for custom styling

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:1432](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1432)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:1514](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1514)

***

### leftBackgroundColor?

> `optional` **leftBackgroundColor**: `string` \| `null`

Defined in: [payload-types.ts:1448](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1448)

Hex color code for background

***

### leftDescription?

> `optional` **leftDescription**: `string` \| `null`

Defined in: [payload-types.ts:1440](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1440)

Description text below title

***

### leftImage?

> `optional` **leftImage**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:1444](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1444)

Decorative image (e.g., circle-line pattern)

***

### leftTitle?

> `optional` **leftTitle**: `string` \| `null`

Defined in: [payload-types.ts:1436](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1436)

Main title for the left section

***

### link

> **link**: \{ `appearance?`: `"default"` \| `null`; `label`: `string`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:1468](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1468)

Optional button link for right section

#### appearance?

> `optional` **appearance**: `"default"` \| `null`

Choose how the link should be rendered.

#### label

> **label**: `string`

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

### rightBottomDescription?

> `optional` **rightBottomDescription**: `string` \| `null`

Defined in: [payload-types.ts:1464](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1464)

Description text for bottom right section

***

### rightBottomTitle?

> `optional` **rightBottomTitle**: `string` \| `null`

Defined in: [payload-types.ts:1460](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1460)

Title for the bottom right content

***

### rightTopImage?

> `optional` **rightTopImage**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:1456](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1456)

Top image on right side
