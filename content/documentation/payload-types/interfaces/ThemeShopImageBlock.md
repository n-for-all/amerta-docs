---
title: Theme Shop Image Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopImageBlock

# Interface: ThemeShopImageBlock

Defined in: [payload-types.ts:2228](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2228)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopImageBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:2256](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2256)

***

### blockType

> **blockType**: `"themeShopImageBlock"`

Defined in: [payload-types.ts:2257](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2257)

***

### contentSettings?

> `optional` **contentSettings**: \{ `overlayOpacity?`: `"0"` \| `"20"` \| `"50"` \| `"80"` \| `null`; `position?`: `"center"` \| `"left"` \| `"right"` \| `null`; `text?`: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`; \}

Defined in: [payload-types.ts:2236](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2236)

#### overlayOpacity?

> `optional` **overlayOpacity**: `"0"` \| `"20"` \| `"50"` \| `"80"` \| `null`

#### position?

> `optional` **position**: `"center"` \| `"left"` \| `"right"` \| `null`

#### text?

> `optional` **text**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

***

### enableParallax?

> `optional` **enableParallax**: `boolean` \| `null`

Defined in: [payload-types.ts:2234](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2234)

***

### height?

> `optional` **height**: `"small"` \| `"medium"` \| `"large"` \| `"screen"` \| `null`

Defined in: [payload-types.ts:2235](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2235)

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:2232](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2232)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:2255](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2255)

***

### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:2233](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2233)
