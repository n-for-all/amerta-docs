---
title: Get Tag By Slug
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getTagBySlug

# Function: getTagBySlug()

> **getTagBySlug**(`slug`, `locale?`): `Promise`\<[`Tag`](../../../../../payload-types/interfaces/Tag.md) \| `null`\>

Defined in: [amerta/theme/utilities/blog.ts:196](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L196)

Retrieves a tag by its slug.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | The slug of the tag. |
| `locale?` | `string` | Optional locale code for localization. |

## Returns

`Promise`\<[`Tag`](../../../../../payload-types/interfaces/Tag.md) \| `null`\>

The tag or null if not found.

## Example

```ts
const tag = await getTagBySlug("javascript", "en");
```
