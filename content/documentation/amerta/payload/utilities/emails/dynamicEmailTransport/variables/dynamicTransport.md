---
title: Dynamic Transport
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/utilities/emails/dynamicEmailTransport](../README.md) / dynamicTransport

# Variable: dynamicTransport

> `const` **dynamicTransport**: \{ `name`: `string`; `sendMail`: (`mailData`) => `Promise`\<`any`\>; `verify`: (`callback`) => `Promise`\<`boolean`\>; `version`: `string`; \}

Defined in: [amerta/payload/utilities/emails/dynamicEmailTransport.ts:6](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/dynamicEmailTransport.ts#L6)

## Type Declaration

### name

> **name**: `string` = `"dynamic-payload-transport"`

### sendMail()

> **sendMail**: (`mailData`) => `Promise`\<`any`\>

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `mailData` | `any` |

#### Returns

`Promise`\<`any`\>

### verify()

> **verify**: (`callback`) => `Promise`\<`boolean`\>

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `callback` | `any` |

#### Returns

`Promise`\<`boolean`\>

### version

> **version**: `string` = `"1.0.0"`
