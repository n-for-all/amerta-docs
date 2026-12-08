---
title: Task Schedule Publish
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / TaskSchedulePublish

# Interface: TaskSchedulePublish

Defined in: [payload-types.ts:6360](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6360)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "TaskSchedulePublish".

## Properties

### input

> **input**: \{ `doc?`: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| `null`; `global?`: `string` \| `null`; `locale?`: `string` \| `null`; `type?`: `"publish"` \| `"unpublish"` \| `null`; `user?`: `string` \| [`User`](User.md) \| `null`; \}

Defined in: [payload-types.ts:6361](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6361)

#### doc?

> `optional` **doc**: \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| `null`

#### global?

> `optional` **global**: `string` \| `null`

#### locale?

> `optional` **locale**: `string` \| `null`

#### type?

> `optional` **type**: `"publish"` \| `"unpublish"` \| `null`

#### user?

> `optional` **user**: `string` \| [`User`](User.md) \| `null`

***

### output?

> `optional` **output**: `unknown`

Defined in: [payload-types.ts:6376](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6376)
