---
title: Product
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Product

# Interface: Product

Defined in: [payload-types.ts:337](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L337)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "products".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:482](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L482)

***

### barcode?

> `optional` **barcode**: `string` \| `null`

Defined in: [payload-types.ts:389](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L389)

***

### benefits?

> `optional` **benefits**: \{ `description`: `string`; `icon?`: `string` \| `null`; `id?`: `string` \| `null`; `title`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:434](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L434)

***

### brand?

> `optional` **brand**: `string` \| [`ProductBrand`](ProductBrand.md) \| `null`

Defined in: [payload-types.ts:464](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L464)

***

### collections?

> `optional` **collections**: (`string` \| [`Collection`](Collection.md))[] \| `null`

Defined in: [payload-types.ts:462](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L462)

***

### countries?

> `optional` **countries**: (`string` \| [`Country`](Country.md))[] \| `null`

Defined in: [payload-types.ts:476](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L476)

If set, this product will only be available to customers from the selected countries, this will only work if the theme supports it.

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:478](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L478)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:343](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L343)

***

### excerpt?

> `optional` **excerpt**: `string` \| `null`

Defined in: [payload-types.ts:342](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L342)

***

### faqs?

> `optional` **faqs**: \{ `answer`: `string`; `id?`: `string` \| `null`; `question`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:443](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L443)

***

### height?

> `optional` **height**: `number` \| `null`

Defined in: [payload-types.ts:395](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L395)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:338](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L338)

***

### images?

> `optional` **images**: (`string` \| [`ProductMedia`](ProductMedia.md))[] \| `null`

Defined in: [payload-types.ts:340](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L340)

***

### isFeatured?

> `optional` **isFeatured**: `boolean` \| `null`

Defined in: [payload-types.ts:463](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L463)

***

### layout?

> `optional` **layout**: ([`ThemeShopHeroBlock`](ThemeShopHeroBlock.md) \| [`ThemeShopHeroVideoBlock`](ThemeShopHeroVideoBlock.md) \| [`ThemeShopCollectionShowcaseBlock`](ThemeShopCollectionShowcaseBlock.md) \| [`ThemeShopCTAFeatureBlock`](ThemeShopCTAFeatureBlock.md) \| [`ThemeShopGridShowcaseBlock`](ThemeShopGridShowcaseBlock.md) \| [`ThemeShopMediaBlock`](ThemeShopMediaBlock.md) \| [`ThemeShopBannerBlock`](ThemeShopBannerBlock.md) \| [`ThemeShopCodeBlock`](ThemeShopCodeBlock.md) \| [`ThemeShopCallToActionTextBlock`](ThemeShopCallToActionTextBlock.md) \| [`ThemeShopNewsletterBlock`](ThemeShopNewsletterBlock.md) \| [`ThemeShopCollectionArchiveBlock`](ThemeShopCollectionArchiveBlock.md) \| [`ThemeShopFeaturesBlock`](ThemeShopFeaturesBlock.md) \| [`ThemeShopBenefitsBlock`](ThemeShopBenefitsBlock.md) \| [`ThemeShopBlogPostsBlock`](ThemeShopBlogPostsBlock.md) \| [`ThemeShopContactUsBlock`](ThemeShopContactUsBlock.md) \| [`ThemeShopContentBlock`](ThemeShopContentBlock.md) \| [`ThemeShopImageBlock`](ThemeShopImageBlock.md) \| [`ThemeShopSpacerBlock`](ThemeShopSpacerBlock.md))[] \| `null`

Defined in: [payload-types.ts:397](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L397)

***

### length?

> `optional` **length**: `number` \| `null`

Defined in: [payload-types.ts:394](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L394)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:453](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L453)

#### description?

> `optional` **description**: `string` \| `null`

#### image?

> `optional` **image**: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`

Maximum upload file size: 12MB. Recommended file size for images is <500KB.

#### title?

> `optional` **title**: `string` \| `null`

***

### pairWithProducts?

> `optional` **pairWithProducts**: (`string` \| `Product`)[] \| `null`

Defined in: [payload-types.ts:451](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L451)

***

### price

> **price**: `number`

Defined in: [payload-types.ts:386](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L386)

***

### productDetails?

> `optional` **productDetails**: \{ `detail`: `string`; `id?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:420](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L420)

***

### productFeatures?

> `optional` **productFeatures**: \{ `feature`: `string`; `id?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:427](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L427)

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:461](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L461)

***

### quantity?

> `optional` **quantity**: `number` \| `null`

Defined in: [payload-types.ts:392](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L392)

***

### rating?

> `optional` **rating**: `number` \| `null`

Defined in: [payload-types.ts:480](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L480)

***

### relatedProducts?

> `optional` **relatedProducts**: (`string` \| `Product`)[] \| `null`

Defined in: [payload-types.ts:452](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L452)

***

### reviewCount?

> `optional` **reviewCount**: `number` \| `null`

Defined in: [payload-types.ts:481](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L481)

***

### salePrice?

> `optional` **salePrice**: `number` \| `null`

Defined in: [payload-types.ts:387](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L387)

***

### salesChannels

> **salesChannels**: (`string` \| [`SalesChannel`](SalesChannel.md))[]

Defined in: [payload-types.ts:472](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L472)

This product will only be available in the selected sales channels.

***

### showBenefits?

> `optional` **showBenefits**: `boolean` \| `null`

Defined in: [payload-types.ts:433](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L433)

***

### showFAQs?

> `optional` **showFAQs**: `boolean` \| `null`

Defined in: [payload-types.ts:442](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L442)

***

### showPairWith?

> `optional` **showPairWith**: `boolean` \| `null`

Defined in: [payload-types.ts:450](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L450)

***

### showProductDetails?

> `optional` **showProductDetails**: `boolean` \| `null`

Defined in: [payload-types.ts:419](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L419)

***

### showProductFeatures?

> `optional` **showProductFeatures**: `boolean` \| `null`

Defined in: [payload-types.ts:426](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L426)

***

### skipSync?

> `optional` **skipSync**: `boolean` \| `null`

Defined in: [payload-types.ts:477](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L477)

***

### sku?

> `optional` **sku**: `string` \| `null`

Defined in: [payload-types.ts:388](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L388)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:466](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L466)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:467](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L467)

***

### stockStatus?

> `optional` **stockStatus**: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`

Defined in: [payload-types.ts:391](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L391)

***

### stores?

> `optional` **stores**: (`string` \| [`Store`](Store.md))[] \| `null`

Defined in: [payload-types.ts:468](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L468)

***

### tags?

> `optional` **tags**: (`string` \| [`ProductTag`](ProductTag.md))[] \| `null`

Defined in: [payload-types.ts:465](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L465)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:339](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L339)

***

### trackInventory?

> `optional` **trackInventory**: `boolean` \| `null`

Defined in: [payload-types.ts:390](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L390)

***

### type?

> `optional` **type**: `"variant"` \| `"simple"` \| `null`

Defined in: [payload-types.ts:341](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L341)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:479](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L479)

***

### variants?

> `optional` **variants**: \{ `barcode?`: `string` \| `null`; `height?`: `number` \| `null`; `id?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`; `length?`: `number` \| `null`; `price`: `number`; `quantity?`: `number` \| `null`; `requires_shipping?`: `boolean` \| `null`; `salePrice?`: `number` \| `null`; `sku?`: `string` \| `null`; `stockStatus?`: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`; `trackInventory?`: `boolean` \| `null`; `variant`: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}; `weight?`: `number` \| `null`; `width?`: `number` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:358](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L358)

***

### weight?

> `optional` **weight**: `number` \| `null`

Defined in: [payload-types.ts:396](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L396)

***

### width?

> `optional` **width**: `number` \| `null`

Defined in: [payload-types.ts:393](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L393)
