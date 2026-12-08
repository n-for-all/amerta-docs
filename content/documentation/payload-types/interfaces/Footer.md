---
title: Footer
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Footer

# Interface: Footer

Defined in: [payload-types.ts:5945](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5945)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "footer".

## Properties

### className?

> `optional` **className**: `string` \| `null`

Defined in: [payload-types.ts:6063](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6063)

Custom CSS classes to apply to the footer element

***

### copyright?

> `optional` **copyright**: `string` \| `null`

Defined in: [payload-types.ts:6059](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6059)

Copyright notice displayed at the bottom of the footer

***

### createdAt?

> `optional` **createdAt**: `string` \| `null`

Defined in: [payload-types.ts:6065](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6065)

***

### description?

> `optional` **description**: `string` \| `null`

Defined in: [payload-types.ts:5966](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5966)

Description text to display under the logo

***

### footerBottomMenu?

> `optional` **footerBottomMenu**: \{ `menu?`: `string` \| [`Menu`](Menu.md) \| `null`; \}

Defined in: [payload-types.ts:6022](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6022)

#### menu?

> `optional` **menu**: `string` \| [`Menu`](Menu.md) \| `null`

Select a menu to display in this footer section

***

### footerButton?

> `optional` **footerButton**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:5967](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5967)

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

### footerForm?

> `optional` **footerForm**: \{ `description?`: `string` \| `null`; `enable?`: `boolean` \| `null`; `form?`: `string` \| [`Form`](Form.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:6028](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6028)

#### description?

> `optional` **description**: `string` \| `null`

Optional description text above the form

#### enable?

> `optional` **enable**: `boolean` \| `null`

Enable a form in the footer (e.g., newsletter signup, contact form)

#### form?

> `optional` **form**: `string` \| [`Form`](Form.md) \| `null`

Select which form to display in the footer

#### title?

> `optional` **title**: `string` \| `null`

Optional custom title for the form section

***

### footerMenus?

> `optional` **footerMenus**: \{ `id?`: `string` \| `null`; `menu?`: `string` \| [`Menu`](Menu.md) \| `null`; `title`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:6009](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6009)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:5946](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5946)

***

### logoClassName?

> `optional` **logoClassName**: `string` \| `null`

Defined in: [payload-types.ts:5962](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5962)

Custom CSS classes to apply to the footer logo element

***

### logoDark?

> `optional` **logoDark**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5958](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5958)

Logo to display in dark mode. SVG recommended for best quality.

***

### logoLight?

> `optional` **logoLight**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5954](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5954)

Logo to display in light mode. SVG recommended for best quality.

***

### socialMedia?

> `optional` **socialMedia**: \{ `id?`: `string` \| `null`; `platform`: `"facebook"` \| `"instagram"` \| `"github"` \| `"youtube"` \| `"twitter"` \| `"linkedin"` \| `"tiktok"` \| `"discord"`; `url`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:6049](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6049)

Add links to your social media profiles to display in the footer

***

### title?

> `optional` **title**: `string` \| `null`

Defined in: [payload-types.ts:5950](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5950)

Optional title to display above the logo

***

### updatedAt?

> `optional` **updatedAt**: `string` \| `null`

Defined in: [payload-types.ts:6064](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6064)
