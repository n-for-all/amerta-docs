---
title: Payment Handle
layout: docs
---

[**amerta**](../../../../../../../README.md)

***

[amerta](../../../../../../../modules.md) / [amerta/theme/components/Payment/gateways/types](../README.md) / PaymentHandle

# Interface: PaymentHandle

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:4](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L4)

## Properties

### confirm()

> **confirm**: (`orderId`) => `Promise`\<`void` \| \{ `redirectUrl`: `string`; `success`: `boolean`; \}\>

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:6](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L6)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `orderId` | `string` |

#### Returns

`Promise`\<`void` \| \{ `redirectUrl`: `string`; `success`: `boolean`; \}\>

***

### validate()

> **validate**: () => `Promise`\<`boolean`\>

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:5](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L5)

#### Returns

`Promise`\<`boolean`\>
