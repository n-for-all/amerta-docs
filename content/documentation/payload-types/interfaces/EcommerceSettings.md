---
title: Ecommerce Settings
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / EcommerceSettings

# Interface: EcommerceSettings

Defined in: [payload-types.ts:5296](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5296)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ecommerce-settings".

## Properties

### allowOrderNotes?

> `optional` **allowOrderNotes**: `boolean` \| `null`

Defined in: [payload-types.ts:5313](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5313)

Allow customers to add notes to their orders

***

### announcementBar?

> `optional` **announcementBar**: \{ `announcements?`: \{ `id?`: `string` \| `null`; `link?`: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}; `text`: `string`; \}[] \| `null`; `autoRotate?`: `boolean` \| `null`; `direction?`: `"scrollTop"` \| `"scrollLeft"` \| `null`; `enabled?`: `boolean` \| `null`; `showButtons?`: `boolean` \| `null`; `showSocial?`: `boolean` \| `null`; `socialLinks?`: \{ `id?`: `string` \| `null`; `platform`: `"x"` \| `"facebook"` \| `"instagram"` \| `"github"` \| `"youtube"`; `url`: `string`; \}[] \| `null`; `speed?`: `number` \| `null`; \}

Defined in: [payload-types.ts:5314](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5314)

#### announcements?

> `optional` **announcements**: \{ `id?`: `string` \| `null`; `link?`: \{ `appearance?`: `"default"` \| `"link"` \| `"outline"` \| `"destructive"` \| `"ghost"` \| `"secondary"` \| `null`; `label?`: `string` \| `null`; `newTab?`: `boolean` \| `null`; `reference?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| `null`; `size?`: `"default"` \| `"sm"` \| `"lg"` \| `"xs"` \| `null`; `type?`: `"custom"` \| `"reference"` \| `null`; `url?`: `string` \| `null`; \}; `text`: `string`; \}[] \| `null`

#### autoRotate?

> `optional` **autoRotate**: `boolean` \| `null`

#### direction?

> `optional` **direction**: `"scrollTop"` \| `"scrollLeft"` \| `null`

#### enabled?

> `optional` **enabled**: `boolean` \| `null`

#### showButtons?

> `optional` **showButtons**: `boolean` \| `null`

#### showSocial?

> `optional` **showSocial**: `boolean` \| `null`

#### socialLinks?

> `optional` **socialLinks**: \{ `id?`: `string` \| `null`; `platform`: `"x"` \| `"facebook"` \| `"instagram"` \| `"github"` \| `"youtube"`; `url`: `string`; \}[] \| `null`

#### speed?

> `optional` **speed**: `number` \| `null`

***

### createdAt?

> `optional` **createdAt**: `string` \| `null`

Defined in: [payload-types.ts:5378](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5378)

***

### enableGuestCheckout?

> `optional` **enableGuestCheckout**: `boolean` \| `null`

Defined in: [payload-types.ts:5301](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5301)

Allow customers to place orders without creating an account

***

### id

> **id**: `string`

Defined in: [payload-types.ts:5297](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5297)

***

### orderIdTemplate

> **orderIdTemplate**: `string`

Defined in: [payload-types.ts:5305](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5305)

Template for generating order IDs. Available variables: {YYYY} - year, {MM} - month, {DD} - day, {COUNTER} - sequential number

***

### startOrderIdFrom

> **startOrderIdFrom**: `number`

Defined in: [payload-types.ts:5309](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5309)

The starting number for order IDs (e.g., 1000 will start from ORD-20260107-1000)

***

### updatedAt?

> `optional` **updatedAt**: `string` \| `null`

Defined in: [payload-types.ts:5377](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5377)
