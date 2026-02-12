---
title: Product
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Product

# Interface: Product

Defined in: [payload-types.ts:343](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L343)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "products".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:488](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L488)

***

### barcode?

> `optional` **barcode**: `string` \| `null`

Defined in: [payload-types.ts:395](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L395)

***

### benefits?

> `optional` **benefits**: \{ `description`: `string`; `icon?`: `string` \| `null`; `id?`: `string` \| `null`; `title`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:440](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L440)

***

### brand?

> `optional` **brand**: `string` \| [`ProductBrand`](ProductBrand.md) \| `null`

Defined in: [payload-types.ts:470](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L470)

***

### collections?

> `optional` **collections**: (`string` \| [`Collection`](Collection.md))[] \| `null`

Defined in: [payload-types.ts:468](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L468)

***

### countries?

> `optional` **countries**: (`string` \| [`Country`](Country.md))[] \| `null`

Defined in: [payload-types.ts:482](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L482)

If set, this product will only be available to customers from the selected countries, this will only work if the theme supports it.

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:484](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L484)

***

### description?

> `optional` **description**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:349](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L349)

***

### excerpt?

> `optional` **excerpt**: `string` \| `null`

Defined in: [payload-types.ts:348](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L348)

***

### faqs?

> `optional` **faqs**: \{ `answer`: `string`; `id?`: `string` \| `null`; `question`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:449](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L449)

***

### height?

> `optional` **height**: `number` \| `null`

Defined in: [payload-types.ts:401](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L401)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:344](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L344)

***

### images?

> `optional` **images**: (`string` \| [`ProductMedia`](ProductMedia.md))[] \| `null`

Defined in: [payload-types.ts:346](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L346)

***

### isFeatured?

> `optional` **isFeatured**: `boolean` \| `null`

Defined in: [payload-types.ts:469](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L469)

***

### layout?

> `optional` **layout**: ([`ThemeShopHeroBlock`](ThemeShopHeroBlock.md) \| [`ThemeShopHeroVideoBlock`](ThemeShopHeroVideoBlock.md) \| [`ThemeShopCollectionShowcaseBlock`](ThemeShopCollectionShowcaseBlock.md) \| [`ThemeShopCTAFeatureBlock`](ThemeShopCTAFeatureBlock.md) \| [`ThemeShopGridShowcaseBlock`](ThemeShopGridShowcaseBlock.md) \| [`ThemeShopMediaBlock`](ThemeShopMediaBlock.md) \| [`ThemeShopBannerBlock`](ThemeShopBannerBlock.md) \| [`ThemeShopCodeBlock`](ThemeShopCodeBlock.md) \| [`ThemeShopCallToActionTextBlock`](ThemeShopCallToActionTextBlock.md) \| [`ThemeShopNewsletterBlock`](ThemeShopNewsletterBlock.md) \| [`ThemeShopCollectionArchiveBlock`](ThemeShopCollectionArchiveBlock.md) \| [`ThemeShopFeaturesBlock`](ThemeShopFeaturesBlock.md) \| [`ThemeShopBenefitsBlock`](ThemeShopBenefitsBlock.md) \| [`ThemeShopBlogPostsBlock`](ThemeShopBlogPostsBlock.md) \| [`ThemeShopContactUsBlock`](ThemeShopContactUsBlock.md) \| [`ThemeShopContentBlock`](ThemeShopContentBlock.md) \| [`ThemeShopImageBlock`](ThemeShopImageBlock.md) \| [`ThemeShopSpacerBlock`](ThemeShopSpacerBlock.md))[] \| `null`

Defined in: [payload-types.ts:403](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L403)

***

### length?

> `optional` **length**: `number` \| `null`

Defined in: [payload-types.ts:400](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L400)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:459](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L459)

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

Defined in: [payload-types.ts:457](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L457)

***

### price

> **price**: `number`

Defined in: [payload-types.ts:392](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L392)

***

### productDetails?

> `optional` **productDetails**: \{ `detail`: `string`; `id?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:426](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L426)

***

### productFeatures?

> `optional` **productFeatures**: \{ `feature`: `string`; `id?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:433](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L433)

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:467](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L467)

***

### quantity?

> `optional` **quantity**: `number` \| `null`

Defined in: [payload-types.ts:398](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L398)

***

### rating?

> `optional` **rating**: `number` \| `null`

Defined in: [payload-types.ts:486](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L486)

***

### relatedProducts?

> `optional` **relatedProducts**: (`string` \| `Product`)[] \| `null`

Defined in: [payload-types.ts:458](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L458)

***

### reviewCount?

> `optional` **reviewCount**: `number` \| `null`

Defined in: [payload-types.ts:487](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L487)

***

### salePrice?

> `optional` **salePrice**: `number` \| `null`

Defined in: [payload-types.ts:393](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L393)

***

### salesChannels

> **salesChannels**: (`string` \| [`SalesChannel`](SalesChannel.md))[]

Defined in: [payload-types.ts:478](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L478)

This product will only be available in the selected sales channels.

***

### showBenefits?

> `optional` **showBenefits**: `boolean` \| `null`

Defined in: [payload-types.ts:439](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L439)

***

### showFAQs?

> `optional` **showFAQs**: `boolean` \| `null`

Defined in: [payload-types.ts:448](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L448)

***

### showPairWith?

> `optional` **showPairWith**: `boolean` \| `null`

Defined in: [payload-types.ts:456](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L456)

***

### showProductDetails?

> `optional` **showProductDetails**: `boolean` \| `null`

Defined in: [payload-types.ts:425](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L425)

***

### showProductFeatures?

> `optional` **showProductFeatures**: `boolean` \| `null`

Defined in: [payload-types.ts:432](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L432)

***

### skipSync?

> `optional` **skipSync**: `boolean` \| `null`

Defined in: [payload-types.ts:483](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L483)

***

### sku?

> `optional` **sku**: `string` \| `null`

Defined in: [payload-types.ts:394](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L394)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:472](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L472)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:473](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L473)

***

### stockStatus?

> `optional` **stockStatus**: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`

Defined in: [payload-types.ts:397](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L397)

***

### stores?

> `optional` **stores**: (`string` \| [`Store`](Store.md))[] \| `null`

Defined in: [payload-types.ts:474](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L474)

***

### tags?

> `optional` **tags**: (`string` \| [`ProductTag`](ProductTag.md))[] \| `null`

Defined in: [payload-types.ts:471](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L471)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:345](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L345)

***

### trackInventory?

> `optional` **trackInventory**: `boolean` \| `null`

Defined in: [payload-types.ts:396](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L396)

***

### type?

> `optional` **type**: `"variant"` \| `"simple"` \| `null`

Defined in: [payload-types.ts:347](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L347)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:485](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L485)

***

### variants?

> `optional` **variants**: \{ `barcode?`: `string` \| `null`; `height?`: `number` \| `null`; `id?`: `string` \| `null`; `image?`: `string` \| [`ProductMedia`](ProductMedia.md) \| `null`; `length?`: `number` \| `null`; `price`: `number`; `quantity?`: `number` \| `null`; `requires_shipping?`: `boolean` \| `null`; `salePrice?`: `number` \| `null`; `sku?`: `string` \| `null`; `stockStatus?`: `"in_stock"` \| `"out_of_stock"` \| `"on_backorder"` \| `null`; `trackInventory?`: `boolean` \| `null`; `variant`: \{\[`k`: `string`\]: \{\[`k`: `string`\]: `unknown`; `name`: `string`; `value`: `string`; \}; \}; `weight?`: `number` \| `null`; `width?`: `number` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:364](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L364)

***

### weight?

> `optional` **weight**: `number` \| `null`

Defined in: [payload-types.ts:402](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L402)

***

### width?

> `optional` **width**: `number` \| `null`

Defined in: [payload-types.ts:399](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L399)
