---
title: Slugify
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/utilities/slugify](../README.md) / slugify

# Class: slugify

Defined in: [amerta/payload/utilities/slugify/index.ts:3](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/slugify/index.ts#L3)

## Constructors

### Constructor

> **new slugify**(`replacements?`): `slugify`

Defined in: [amerta/payload/utilities/slugify/index.ts:5](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/slugify/index.ts#L5)

#### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `replacements` | `string`[][] | `defaultReplacements` |

#### Returns

`slugify`

## Properties

### replacements

> **replacements**: `string`[][]

Defined in: [amerta/payload/utilities/slugify/index.ts:4](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/slugify/index.ts#L4)

## Methods

### escapeRegExp()

> **escapeRegExp**(`str`): `string`

Defined in: [amerta/payload/utilities/slugify/index.ts:17](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/slugify/index.ts#L17)

Escape characters with special meaning either inside or outside the character sets

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `str` | `any` | The string to escape. |

#### Returns

`string`

- The escaped string.

#### See

 - https://mathiasbynens.be/notes/javascript-escapes
 - https://stackoverflow.com/a/6969486/112731
 - https://stackoverflow.com/a/1144788/112731

***

### generate()

> **generate**(`str`, `delimiter?`): `any`

Defined in: [amerta/payload/utilities/slugify/index.ts:34](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/slugify/index.ts#L34)

Generate a slugified version of the string using the specified delimiter.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `str` | `any` | `undefined` | The string to slugify. |
| `delimiter?` | `string` | `"-"` | The delimiter to use for the slug. |

#### Returns

`any`

- The slugified string.

#### See

 - https://gist.github.com/mathewbyrne/1280286
 - https://stackoverflow.com/a/2955878/112731
