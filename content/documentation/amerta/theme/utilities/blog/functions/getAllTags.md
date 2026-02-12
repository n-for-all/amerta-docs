---
title: Get All Tags
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getAllTags

# Function: getAllTags()

> **getAllTags**(`locale?`): `Promise`\<`Tag`[]\>

Defined in: [amerta/theme/utilities/blog.ts:209](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L209)

Retrieves all published tags.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `locale?` | `string` | Optional locale code for localization. |

## Returns

`Promise`\<`Tag`[]\>

Array of all tags.

## Example

```ts
const tags = await getAllTags("en");
```
