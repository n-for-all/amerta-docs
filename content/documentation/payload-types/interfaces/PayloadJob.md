---
title: Payload Job
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / PayloadJob

# Interface: PayloadJob

Defined in: [payload-types.ts:3307](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3307)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payload-jobs".

## Properties

### completedAt?

> `optional` **completedAt**: `string` \| `null`

Defined in: [payload-types.ts:3330](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3330)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3393](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3393)

***

### error?

> `optional` **error**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3339](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3339)

If hasError is true, this is the error that caused it

***

### hasError?

> `optional` **hasError**: `boolean` \| `null`

Defined in: [payload-types.ts:3335](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3335)

If hasError is true this job will not be retried

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3308](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3308)

***

### input?

> `optional` **input**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3312](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3312)

Input data provided to the job

***

### log?

> `optional` **log**: \{ `completedAt`: `string`; `error?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `executedAt`: `string`; `id?`: `string` \| `null`; `input?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `output?`: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`; `state`: `"failed"` \| `"succeeded"`; `taskID`: `string`; `taskSlug`: `"schedulePublish"` \| `"inline"`; \}[] \| `null`

Defined in: [payload-types.ts:3351](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3351)

Task execution log

***

### processing?

> `optional` **processing**: `boolean` \| `null`

Defined in: [payload-types.ts:3391](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3391)

***

### queue?

> `optional` **queue**: `string` \| `null`

Defined in: [payload-types.ts:3389](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3389)

***

### taskSlug?

> `optional` **taskSlug**: `"schedulePublish"` \| `"inline"` \| `null`

Defined in: [payload-types.ts:3388](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3388)

***

### taskStatus?

> `optional` **taskStatus**: `string` \| `number` \| `boolean` \| `unknown`[] \| \{\[`k`: `string`\]: `unknown`; \} \| `null`

Defined in: [payload-types.ts:3321](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3321)

***

### totalTried?

> `optional` **totalTried**: `number` \| `null`

Defined in: [payload-types.ts:3331](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3331)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3392](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3392)

***

### waitUntil?

> `optional` **waitUntil**: `string` \| `null`

Defined in: [payload-types.ts:3390](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3390)
