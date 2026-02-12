---
title: Get All Categories
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getAllCategories

# Function: getAllCategories()

> **getAllCategories**(`locale?`): `Promise`\<`Category`[]\>

Defined in: [amerta/theme/utilities/blog.ts:101](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L101)

Retrieves all published categories.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `locale?` | `string` | Optional locale code for localization. |

## Returns

`Promise`\<`Category`[]\>

Array of all categories.

## Example

```ts
const categories = await getAllCategories("en");
```
