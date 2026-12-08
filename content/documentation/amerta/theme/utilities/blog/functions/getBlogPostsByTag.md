---
title: Get Blog Posts By Tag
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getBlogPostsByTag

# Function: getBlogPostsByTag()

> **getBlogPostsByTag**(`limit`): `Promise`\<`PaginatedDocs`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\>\>

Defined in: [amerta/theme/utilities/blog.ts:235](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L235)

Retrieves blog posts filtered by a specific tag.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `limit` | \{ `limit?`: `number`; `locale?`: `string`; `page?`: `string`; `tag`: `string`; \} | Maximum number of posts to return per page. |
| `limit.limit?` | `number` | - |
| `limit.locale?` | `string` | - |
| `limit.page?` | `string` | - |
| `limit.tag` | `string` | - |

## Returns

`Promise`\<`PaginatedDocs`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\>\>

Paginated posts result filtered by tag.

## Example

```ts
const posts = await getBlogPostsByTag({ limit: 10, page: "1", tag: "tag123", locale: "en" });
```
