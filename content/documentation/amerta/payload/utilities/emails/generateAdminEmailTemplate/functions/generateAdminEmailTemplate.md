---
title: Generate Admin Email Template
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/generateAdminEmailTemplate](../README.md) / generateAdminEmailTemplate

# Function: generateAdminEmailTemplate()

> **generateAdminEmailTemplate**(`name`): `Promise`\<\{ `getTemplate`: (`__namedParameters`) => `Promise`\<\{ `html`: `string`; `subject`: `string`; `to`: `string`; \}\>; `sendTemplate`: (`__namedParameters`) => `Promise`\<`unknown`\>; \}\>

Defined in: [amerta/payload/utilities/emails/generateAdminEmailTemplate.ts:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/generateAdminEmailTemplate.ts#L12)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `name` | `"new_order"` \| `"cancelled_order"` \| `"failed_order"` \| `"new_account"` |

## Returns

`Promise`\<\{ `getTemplate`: (`__namedParameters`) => `Promise`\<\{ `html`: `string`; `subject`: `string`; `to`: `string`; \}\>; `sendTemplate`: (`__namedParameters`) => `Promise`\<`unknown`\>; \}\>
