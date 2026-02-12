---
title: Calculate Time To Read
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/calculate-time-to-read](../README.md) / calculateTimeToRead

# Function: calculateTimeToRead()

> **calculateTimeToRead**(`content`): `number`

Defined in: [amerta/theme/utilities/calculate-time-to-read.ts:8](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/calculate-time-to-read.ts#L8)

Calculates the estimated time to read the provided content.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `content` | `any` | The content object containing a root with children nodes. |

## Returns

`number`

The estimated time to read in minutes.

## Example

```ts
const minutes = calculateTimeToRead(myContent);
```
