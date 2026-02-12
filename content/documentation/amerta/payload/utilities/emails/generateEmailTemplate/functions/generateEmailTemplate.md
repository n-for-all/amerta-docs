---
title: Generate Email Template
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/generateEmailTemplate](../README.md) / generateEmailTemplate

# Function: generateEmailTemplate()

> **generateEmailTemplate**(`name`): `Promise`\<\{ `getTemplate`: (`__namedParameters`) => `Promise`\<\{ `html`: `string`; `subject`: `string`; \}\>; `sendTemplate`: (`__namedParameters`) => `Promise`\<`unknown`\>; \}\>

Defined in: [amerta/payload/utilities/emails/generateEmailTemplate.ts:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/generateEmailTemplate.ts#L12)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `name` | `"customer_cancelled_order"` \| `"customer_failed_order"` \| `"customer_on_hold_order"` \| `"customer_processing_order"` \| `"customer_completed_order"` \| `"customer_shipped_order"` \| `"customer_refunded_order"` \| `"customer_invoice"` \| `"customer_new_account"` \| `"customer_verify_email"` \| `"customer_reset_password"` |

## Returns

`Promise`\<\{ `getTemplate`: (`__namedParameters`) => `Promise`\<\{ `html`: `string`; `subject`: `string`; \}\>; `sendTemplate`: (`__namedParameters`) => `Promise`\<`unknown`\>; \}\>
