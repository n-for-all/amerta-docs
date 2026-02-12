---
title: Payment Gateway Props
layout: docs
---

[**amerta**](../../../../../../../README.md)

***

[amerta](../../../../../../../modules.md) / [amerta/theme/components/Payment/gateways/types](../README.md) / PaymentGatewayProps

# Interface: PaymentGatewayProps

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:9](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L9)

## Properties

### amount

> **amount**: `number`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L12)

***

### countryCode?

> `optional` **countryCode**: `string`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:17](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L17)

***

### currencyCode

> **currencyCode**: `string`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:13](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L13)

***

### locale

> **locale**: `string`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:18](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L18)

***

### method

> **method**: [`PaymentMethod`](../../../../../types/interfaces/PaymentMethod.md)

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:10](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L10)

***

### onError()

> **onError**: (`msg`) => `void`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:15](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L15)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `msg` | `string` |

#### Returns

`void`

***

### onValid()

> **onValid**: () => `void`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:16](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L16)

#### Returns

`void`

***

### orderId?

> `optional` **orderId**: `string`

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L11)

***

### paymentRef

> **paymentRef**: `Ref`\<[`PaymentHandle`](PaymentHandle.md)\>

Defined in: [amerta/theme/components/Payment/gateways/types/index.d.ts:14](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/types/index.d.ts#L14)
