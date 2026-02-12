---
title: Generate Password Reset Email
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/generatePasswordResetEmail](../README.md) / generatePasswordResetEmail

# Function: generatePasswordResetEmail()

> **generatePasswordResetEmail**(`customer`, `reset_url`): `Promise`\<\{ `html`: `string`; `subject`: `string`; \}\>

Defined in: [amerta/payload/utilities/emails/generatePasswordResetEmail.ts:4](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/generatePasswordResetEmail.ts#L4)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `customer` | [`Customer`](../../../../../../payload-types/interfaces/Customer.md) |
| `reset_url` | `string` |

## Returns

`Promise`\<\{ `html`: `string`; `subject`: `string`; \}\>
