---
title: Theme Shop Hero Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopHeroBlock

# Interface: ThemeShopHeroBlock

Defined in: [payload-types.ts:565](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L565)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopHeroBlock".

## Properties

### backgroundColor?

> `optional` **backgroundColor**: `string` \| `null`

Defined in: [payload-types.ts:573](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L573)

HEX color code (e.g., #ECFF9F)

***

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:713](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L713)

***

### blockType

> **blockType**: `"themeShopHero"`

Defined in: [payload-types.ts:714](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L714)

***

### buttonPrimary?

> `optional` **buttonPrimary**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:626](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L626)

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

### buttonSecondary?

> `optional` **buttonSecondary**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:668](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L668)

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

### className?

> `optional` **className**: `string` \| `null`

Defined in: [payload-types.ts:711](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L711)

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:569](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L569)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:712](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L712)

***

### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:577](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L577)

Hero image displayed on the right side. Recommended size: 815x987px

***

### logo?

> `optional` **logo**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:623](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L623)

SVG recommended for best quality. PNG, JPG also supported.

***

### logoLink?

> `optional` **logoLink**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:578](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L578)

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

### subtitle?

> `optional` **subtitle**: `string` \| `null`

Defined in: [payload-types.ts:710](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L710)

***

### title?

> `optional` **title**: `string` \| `null`

Defined in: [payload-types.ts:625](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L625)

***

### topTitle?

> `optional` **topTitle**: `string` \| `null`

Defined in: [payload-types.ts:624](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L624)
