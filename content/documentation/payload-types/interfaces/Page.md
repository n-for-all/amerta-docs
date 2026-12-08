---
title: Page
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Page

# Interface: Page

Defined in: [payload-types.ts:813](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L813)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "pages".

## Properties

### \_status?

> `optional` **\_status**: `"draft"` \| `"published"` \| `null`

Defined in: [payload-types.ts:856](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L856)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:854](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L854)

***

### deletedAt?

> `optional` **deletedAt**: `string` \| `null`

Defined in: [payload-types.ts:855](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L855)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:814](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L814)

***

### isFrontPage?

> `optional` **isFrontPage**: `boolean` \| `null`

Defined in: [payload-types.ts:844](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L844)

***

### layout?

> `optional` **layout**: ([`ThemeShopHeroBlock`](ThemeShopHeroBlock.md) \| [`ThemeShopHeroVideoBlock`](ThemeShopHeroVideoBlock.md) \| [`ThemeShopCollectionShowcaseBlock`](ThemeShopCollectionShowcaseBlock.md) \| [`ThemeShopCTAFeatureBlock`](ThemeShopCTAFeatureBlock.md) \| [`ThemeShopGridShowcaseBlock`](ThemeShopGridShowcaseBlock.md) \| [`ThemeShopMediaBlock`](ThemeShopMediaBlock.md) \| [`ThemeShopBannerBlock`](ThemeShopBannerBlock.md) \| [`ThemeShopCodeBlock`](ThemeShopCodeBlock.md) \| [`ThemeShopCallToActionTextBlock`](ThemeShopCallToActionTextBlock.md) \| [`ThemeShopNewsletterBlock`](ThemeShopNewsletterBlock.md) \| [`ThemeShopCollectionArchiveBlock`](ThemeShopCollectionArchiveBlock.md) \| [`ThemeShopFeaturesBlock`](ThemeShopFeaturesBlock.md) \| [`ThemeShopBenefitsBlock`](ThemeShopBenefitsBlock.md) \| [`ThemeShopBlogPostsBlock`](ThemeShopBlogPostsBlock.md) \| [`ThemeShopContactUsBlock`](ThemeShopContactUsBlock.md) \| [`ThemeShopContentBlock`](ThemeShopContentBlock.md) \| [`ThemeShopImageBlock`](ThemeShopImageBlock.md) \| [`ThemeShopSpacerBlock`](ThemeShopSpacerBlock.md))[] \| `null`

Defined in: [payload-types.ts:820](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L820)

***

### meta?

> `optional` **meta**: \{ `description?`: `string` \| `null`; `image?`: `string` \| [`Media`](Media.md) \| `null`; `title?`: `string` \| `null`; \}

Defined in: [payload-types.ts:845](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L845)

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

Defined in: [payload-types.ts:819](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L819)

***

### slug?

> `optional` **slug**: `string` \| `null`

Defined in: [payload-types.ts:842](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L842)

***

### slugLock?

> `optional` **slugLock**: `boolean` \| `null`

Defined in: [payload-types.ts:843](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L843)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:818](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L818)

Title for the page

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:853](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L853)
