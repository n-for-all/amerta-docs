---
title: Get Category By Slug
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getCategoryBySlug

# Function: getCategoryBySlug()

> **getCategoryBySlug**(`slug`, `locale?`): `Promise`\<[`Category`](../../../../../payload-types/interfaces/Category.md) \| `null`\>

Defined in: [amerta/theme/utilities/blog.ts:88](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L88)

Retrieves a category by its slug.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | The slug of the category. |
| `locale?` | `string` | Optional locale code for localization. |

## Returns

`Promise`\<[`Category`](../../../../../payload-types/interfaces/Category.md) \| `null`\>

The category or null if not found.

## Example

```ts
const category = await getCategoryBySlug("tech", "en");
```
