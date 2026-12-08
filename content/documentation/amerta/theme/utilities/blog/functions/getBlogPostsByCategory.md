---
title: Get Blog Posts By Category
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getBlogPostsByCategory

# Function: getBlogPostsByCategory()

> **getBlogPostsByCategory**(`limit`): `Promise`\<`PaginatedDocs`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\>\>

Defined in: [amerta/theme/utilities/blog.ts:67](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L67)

Retrieves blog posts filtered by a specific category.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `limit` | \{ `category`: `string`; `filter?`: `Record`\<`string`, `any`\>; `limit?`: `number`; `locale?`: `string`; `page?`: `string`; `sort?`: `string`; \} | Maximum number of posts to return per page. |
| `limit.category` | `string` | - |
| `limit.filter?` | `Record`\<`string`, `any`\> | - |
| `limit.limit?` | `number` | - |
| `limit.locale?` | `string` | - |
| `limit.page?` | `string` | - |
| `limit.sort?` | `string` | - |

## Returns

`Promise`\<`PaginatedDocs`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\>\>

Paginated posts result filtered by category.

## Example

```ts
const posts = await getBlogPostsByCategory({ limit: 10, page: "1", category: "cat123", locale: "en" });
```
