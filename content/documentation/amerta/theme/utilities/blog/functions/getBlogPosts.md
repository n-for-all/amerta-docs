---
title: Get Blog Posts
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getBlogPosts

# Function: getBlogPosts()

> **getBlogPosts**(`limit`): `Promise`\<`PaginatedDocs`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\>\>

Defined in: [amerta/theme/utilities/blog.ts:42](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L42)

Retrieves a paginated list of published blog posts.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `limit` | \{ `filter?`: `Record`\<`string`, `any`\>; `limit?`: `number`; `locale?`: `string`; `page?`: `string`; `sort?`: `string`; \} | Maximum number of posts to return per page. |
| `limit.filter?` | `Record`\<`string`, `any`\> | - |
| `limit.limit?` | `number` | - |
| `limit.locale?` | `string` | - |
| `limit.page?` | `string` | - |
| `limit.sort?` | `string` | - |

## Returns

`Promise`\<`PaginatedDocs`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\>\>

Paginated posts result.

## Example

```ts
const posts = await getBlogPosts({ limit: 10, page: "1", locale: "en" });
```
