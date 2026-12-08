---
title: Theme Shop Contact Us Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopContactUsBlock

# Interface: ThemeShopContactUsBlock

Defined in: [payload-types.ts:2114](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2114)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopContactUsBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:2139](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2139)

***

### blockType

> **blockType**: `"themeShopContactUs"`

Defined in: [payload-types.ts:2140](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2140)

***

### contactDetails?

> `optional` **contactDetails**: \{ `address?`: `string` \| `null`; `email?`: `string` \| `null`; `phone?`: `string` \| `null`; \}

Defined in: [payload-types.ts:2122](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2122)

#### address?

> `optional` **address**: `string` \| `null`

#### email?

> `optional` **email**: `string` \| `null`

#### phone?

> `optional` **phone**: `string` \| `null`

***

### form?

> `optional` **form**: `string` \| [`Form`](Form.md) \| `null`

Defined in: [payload-types.ts:2137](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2137)

Select the form to display in the contact section

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:2118](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2118)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:2138](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2138)

***

### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:2121](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2121)

***

### socialLinks?

> `optional` **socialLinks**: \{ `id?`: `string` \| `null`; `platform`: `"x"` \| `"facebook"` \| `"instagram"` \| `"github"` \| `"youtube"`; `url`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2127](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2127)

***

### titlePrefix

> **titlePrefix**: `string`

Defined in: [payload-types.ts:2119](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2119)

***

### titleSuffix

> **titleSuffix**: `string`

Defined in: [payload-types.ts:2120](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2120)
