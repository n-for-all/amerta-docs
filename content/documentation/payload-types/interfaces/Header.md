---
title: Header
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Header

# Interface: Header

Defined in: [payload-types.ts:5865](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5865)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "header".

## Properties

### buttonLink?

> `optional` **buttonLink**: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}

Defined in: [payload-types.ts:5895](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5895)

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

Defined in: [payload-types.ts:5937](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5937)

***

### createdAt?

> `optional` **createdAt**: `string` \| `null`

Defined in: [payload-types.ts:5939](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5939)

***

### defaultTheme?

> `optional` **defaultTheme**: `"dark"` \| `"light"` \| `"system"` \| `null`

Defined in: [payload-types.ts:5894](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5894)

Default theme when users first visit the site

***

### enableThemeSwitch?

> `optional` **enableThemeSwitch**: `boolean` \| `null`

Defined in: [payload-types.ts:5890](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5890)

Allow users to toggle between light and dark mode

***

### id

> **id**: `string`

Defined in: [payload-types.ts:5866](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5866)

***

### logoClassName?

> `optional` **logoClassName**: `string` \| `null`

Defined in: [payload-types.ts:5886](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5886)

Custom CSS classes to apply to the logo element

***

### logoDark?

> `optional` **logoDark**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5882](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5882)

Logo to display in dark mode. SVG recommended for best quality.

***

### logoLight?

> `optional` **logoLight**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5878](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5878)

Logo to display in light mode. SVG recommended for best quality.

***

### menu?

> `optional` **menu**: `string` \| [`Menu`](Menu.md) \| `null`

Defined in: [payload-types.ts:5870](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5870)

Select a menu to display in the header navigation

***

### secondary-menu?

> `optional` **secondary-menu**: `string` \| [`Menu`](Menu.md) \| `null`

Defined in: [payload-types.ts:5874](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5874)

Select a menu to display in the header navigation

***

### updatedAt?

> `optional` **updatedAt**: `string` \| `null`

Defined in: [payload-types.ts:5938](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5938)
