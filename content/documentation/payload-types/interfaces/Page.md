---
title: Page
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Page

# Interface: Page

Defined in: [payload-types.ts:819](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L819)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "pages".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:862](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L862)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:860](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L860)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:861](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L861)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:820](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L820)

***

### isFrontPage?

> `optional` **isFrontPage**: `boolean` \| `null`

Defined in: [payload-types.ts:850](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L850)

***

### layout?

> `optional` **layout**: ([`ThemeShopHeroBlock`](ThemeShopHeroBlock.md) \| [`ThemeShopHeroVideoBlock`](ThemeShopHeroVideoBlock.md) \| [`ThemeShopCollectionShowcaseBlock`](ThemeShopCollectionShowcaseBlock.md) \| [`ThemeShopCTAFeatureBlock`](ThemeShopCTAFeatureBlock.md) \| [`ThemeShopGridShowcaseBlock`](ThemeShopGridShowcaseBlock.md) \| [`ThemeShopMediaBlock`](ThemeShopMediaBlock.md) \| [`ThemeShopBannerBlock`](ThemeShopBannerBlock.md) \| [`ThemeShopCodeBlock`](ThemeShopCodeBlock.md) \| [`ThemeShopCallToActionTextBlock`](ThemeShopCallToActionTextBlock.md) \| [`ThemeShopNewsletterBlock`](ThemeShopNewsletterBlock.md) \| [`ThemeShopCollectionArchiveBlock`](ThemeShopCollectionArchiveBlock.md) \| [`ThemeShopFeaturesBlock`](ThemeShopFeaturesBlock.md) \| [`ThemeShopBenefitsBlock`](ThemeShopBenefitsBlock.md) \| [`ThemeShopBlogPostsBlock`](ThemeShopBlogPostsBlock.md) \| [`ThemeShopContactUsBlock`](ThemeShopContactUsBlock.md) \| [`ThemeShopContentBlock`](ThemeShopContentBlock.md) \| [`ThemeShopImageBlock`](ThemeShopImageBlock.md) \| [`ThemeShopSpacerBlock`](ThemeShopSpacerBlock.md))[] \| `null`

Defined in: [payload-types.ts:826](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L826)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:851](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L851)

#### description?

> `optional` **description**: `string` \| `null`

#### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Maximum upload file size: 12MB. Recommended file size for images is <500KB.

#### title?

> `optional` **title**: `string` \| `null`

***

### publishedOn?

> `optional` **publishedOn**: `string` \| `null`

Defined in: [payload-types.ts:825](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L825)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:848](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L848)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:849](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L849)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:824](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L824)

Title for the page

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:859](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L859)
