---
title: Generate Meta
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/utilities/generateMeta](../README.md) / generateMeta

# Function: generateMeta()

> **generateMeta**(`args`): `Promise`\<`Metadata`\>

Defined in: [amerta/payload/utilities/generateMeta.ts:81](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/generateMeta.ts#L81)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `args` | \{ `doc`: `Partial`\<[`Page`](../../../../../payload-types/interfaces/Page.md)\> \| `Partial`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\> \| `Partial`\<[`Category`](../../../../../payload-types/interfaces/Category.md)\> \| `Partial`\<[`Product`](../../../../../payload-types/interfaces/Product.md)\> \| `Partial`\<[`Collection`](../../../../../payload-types/interfaces/Collection.md)\> \| `null`; `locale`: `string`; `ogType?`: `"product"` \| `OpenGraphType`; `pageNum?`: `number`; `price?`: \{ `amount?`: `number`; `currencyCode?`: `string` \| `null`; \} \| `null`; `type`: [`DocType`](../../getPathSegment/type-aliases/DocType.md); \} |
| `args.doc` | `Partial`\<[`Page`](../../../../../payload-types/interfaces/Page.md)\> \| `Partial`\<[`Post`](../../../../../payload-types/interfaces/Post.md)\> \| `Partial`\<[`Category`](../../../../../payload-types/interfaces/Category.md)\> \| `Partial`\<[`Product`](../../../../../payload-types/interfaces/Product.md)\> \| `Partial`\<[`Collection`](../../../../../payload-types/interfaces/Collection.md)\> \| `null` |
| `args.locale` | `string` |
| `args.ogType?` | `"product"` \| `OpenGraphType` |
| `args.pageNum?` | `number` |
| `args.price?` | \{ `amount?`: `number`; `currencyCode?`: `string` \| `null`; \} \| `null` |
| `args.type` | [`DocType`](../../getPathSegment/type-aliases/DocType.md) |

## Returns

`Promise`\<`Metadata`\>
