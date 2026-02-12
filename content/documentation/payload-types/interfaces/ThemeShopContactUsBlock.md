---
title: Theme Shop Contact Us Block
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ThemeShopContactUsBlock

# Interface: ThemeShopContactUsBlock

Defined in: [payload-types.ts:2119](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2119)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "ThemeShopContactUsBlock".

## Properties

### blockName?

> `optional` **blockName**: `string` \| `null`

Defined in: [payload-types.ts:2144](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2144)

***

### blockType

> **blockType**: `"themeShopContactUs"`

Defined in: [payload-types.ts:2145](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2145)

***

### contactDetails?

> `optional` **contactDetails**: \{ `address?`: `string` \| `null`; `email?`: `string` \| `null`; `phone?`: `string` \| `null`; \}

Defined in: [payload-types.ts:2127](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2127)

#### address?

> `optional` **address**: `string` \| `null`

#### email?

> `optional` **email**: `string` \| `null`

#### phone?

> `optional` **phone**: `string` \| `null`

***

### form?

> `optional` **form**: `string` \| [`Form`](Form.md) \| `null`

Defined in: [payload-types.ts:2142](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2142)

Select the form to display in the contact section

***

### hideOnFrontend?

> `optional` **hideOnFrontend**: `boolean` \| `null`

Defined in: [payload-types.ts:2123](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2123)

Toggle to hide this section from the live website.

***

### id?

> `optional` **id**: `string` \| `null`

Defined in: [payload-types.ts:2143](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2143)

***

### image?

> `optional` **image**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:2126](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2126)

***

### socialLinks?

> `optional` **socialLinks**: \{ `id?`: `string` \| `null`; `platform`: `"x"` \| `"facebook"` \| `"instagram"` \| `"github"` \| `"youtube"`; `url`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:2132](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2132)

***

### titlePrefix

> **titlePrefix**: `string`

Defined in: [payload-types.ts:2124](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2124)

***

### titleSuffix

> **titleSuffix**: `string`

Defined in: [payload-types.ts:2125](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L2125)
