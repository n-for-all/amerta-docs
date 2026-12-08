---
title: Payload Job
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / PayloadJob

# Interface: PayloadJob

Defined in: [payload-types.ts:3275](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3275)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payload-jobs".

## Properties

### completedAt?

> `optional` **completedAt**: `string` \| `null`

Defined in: [payload-types.ts:3298](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3298)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3361](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3361)

***

### error?

> `optional` **error**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3307](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3307)

If hasError is true, this is the error that caused it

***

### hasError?

> `optional` **hasError**: `boolean` \| `null`

Defined in: [payload-types.ts:3303](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3303)

If hasError is true this job will not be retried

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3276](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3276)

***

### input?

> `optional` **input**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3280](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3280)

Input data provided to the job

***

### log?

> `optional` **log**: \{ `completedAt`: `string`; `error?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `executedAt`: `string`; `id?`: `string` \| `null`; `input?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `output?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `state`: `"failed"` \| `"succeeded"`; `taskID`: `string`; `taskSlug`: `"schedulePublish"` \| `"inline"`; \}[] \| `null`

Defined in: [payload-types.ts:3319](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3319)

Task execution log

***

### processing?

> `optional` **processing**: `boolean` \| `null`

Defined in: [payload-types.ts:3359](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3359)

***

### queue?

> `optional` **queue**: `string` \| `null`

Defined in: [payload-types.ts:3357](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3357)

***

### taskSlug?

> `optional` **taskSlug**: `"schedulePublish"` \| `"inline"` \| `null`

Defined in: [payload-types.ts:3356](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3356)

***

### taskStatus?

> `optional` **taskStatus**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3289](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3289)

***

### totalTried?

> `optional` **totalTried**: `number` \| `null`

Defined in: [payload-types.ts:3299](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3299)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3360](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3360)

***

### waitUntil?

> `optional` **waitUntil**: `string` \| `null`

Defined in: [payload-types.ts:3358](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3358)
