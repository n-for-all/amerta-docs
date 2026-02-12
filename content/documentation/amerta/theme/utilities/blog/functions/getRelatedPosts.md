---
title: Get Related Posts
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getRelatedPosts

# Function: getRelatedPosts()

> **getRelatedPosts**(`postId`, `limit?`, `locale?`): `Promise`\<[`Post`](../../../../../payload-types/interfaces/Post.md)[]\>

Defined in: [amerta/theme/utilities/blog.ts:121](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L121)

Retrieves related posts for a given post based on shared categories, with shuffled results.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `postId` | `string` | `undefined` | The ID of the current post. |
| `limit` | `number` | `4` | Maximum number of related posts to return. |
| `locale?` | `string` | `undefined` | Optional locale code for localization. |

## Returns

`Promise`\<[`Post`](../../../../../payload-types/interfaces/Post.md)[]\>

Array of related posts.

## Example

```ts
const related = await getRelatedPosts("post123", 4, "en");
```
