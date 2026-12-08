---
title: Get Blog Post By Handle
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/blog](../README.md) / getBlogPostByHandle

# Function: getBlogPostByHandle()

> **getBlogPostByHandle**(`handle`, `locale?`): `Promise`\<[`Post`](../../../../../payload-types/interfaces/Post.md) \| `null`\>

Defined in: [amerta/theme/utilities/blog.ts:14](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/blog.ts#L14)

Retrieves a single blog post by its slug handle.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `handle` | `string` | The slug of the blog post. |
| `locale?` | `string` | Optional locale code for localization. |

## Returns

`Promise`\<[`Post`](../../../../../payload-types/interfaces/Post.md) \| `null`\>

The blog post or null if not found.

## Example

```ts
const post = await getBlogPostByHandle("my-post", "en");
```
