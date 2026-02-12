---
title: Payment Methods
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/theme/components/Checkout/PaymentMethods](../README.md) / PaymentMethods

# Function: PaymentMethods()

> **PaymentMethods**(`__namedParameters`): `Element`

Defined in: [amerta/theme/components/Checkout/PaymentMethods.tsx:8](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Checkout/PaymentMethods.tsx#L8)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `currency`: \{ `code?`: `string` \| `null`; \}; `exchangeRate`: `number`; `form`: `UseFormReturn`\<[`CheckoutFormValues`](../../type-aliases/CheckoutFormValues.md)\>; `locale`: `string`; `paymentMethodRef`: `RefObject`\<[`PaymentHandle`](../../../Payment/gateways/types/interfaces/PaymentHandle.md) \| `null`\>; `paymentMethods`: [`PaymentMethod`](../../../../types/interfaces/PaymentMethod.md)[]; `total`: `number`; \} |
| `__namedParameters.currency` | \{ `code?`: `string` \| `null`; \} |
| `__namedParameters.currency.code?` | `string` \| `null` |
| `__namedParameters.exchangeRate` | `number` |
| `__namedParameters.form` | `UseFormReturn`\<[`CheckoutFormValues`](../../type-aliases/CheckoutFormValues.md)\> |
| `__namedParameters.locale` | `string` |
| `__namedParameters.paymentMethodRef` | `RefObject`\<[`PaymentHandle`](../../../Payment/gateways/types/interfaces/PaymentHandle.md) \| `null`\> |
| `__namedParameters.paymentMethods` | [`PaymentMethod`](../../../../types/interfaces/PaymentMethod.md)[] |
| `__namedParameters.total` | `number` |

## Returns

`Element`
