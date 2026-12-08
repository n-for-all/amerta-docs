---
title: Theme Shop Blog Posts Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopBlogPostsBlock

# Interface: ThemeShopBlogPostsBlock

Defined in: [payload-types.ts:2028](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2028)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopBlogPostsBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:2107](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2107)

***

### blockType

> **blockType**: `"themeShopBlogPosts"`

Defined in: [payload-types.ts:2108](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2108)

***

### buttonPrimary?

> `optional` **buttonPrimary**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:2041](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2041)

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

### category?

> `optional` **category**: `string` \| [`Category`](Category.md) \| `null`

Defined in: [payload-types.ts:2036](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2036)

Select the category to limit posts from

***

### description?

> `optional` **description**: `string` \| `null`

Defined in: [payload-types.ts:2101](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2101)

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:2032](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2032)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:2106](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2106)

***

### limit?

> `optional` **limit**: `number` \| `null`

Defined in: [payload-types.ts:2105](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2105)

Number of posts to show

***

### title

> **title**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \}

Defined in: [payload-types.ts:2086](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2086)

Use Bold for 'Dimmed' text and Italic for 'Serif' text.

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

### type?

> `optional` **type**: `"featured"` \| `"latest"` \| `null`

Defined in: [payload-types.ts:2040](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2040)

Choose to display featured posts or the latest posts
