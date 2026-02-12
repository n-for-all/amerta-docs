---
title: Execute Payment Method Confirm Response
layout: docs
---

[**amerta**](../../../../README.md)

***

[amerta](../../../../modules.md) / [Execute Payment Method Action](../README.md) / ExecutePaymentMethodConfirmResponse

# Type Alias: ExecutePaymentMethodConfirmResponse

> **ExecutePaymentMethodConfirmResponse** = \{ `amount?`: `number`; `billingAddress?`: [`Order`](../../../../payload-types/interfaces/Order.md)\[`"billingAddress"`\]; `currency?`: `string`; `error?`: `string`; `redirectTo?`: `string`; \}

Defined in: [amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts:19](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts#L19)

## Properties

### amount?

> `optional` **amount**: `number`

Defined in: [amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts:21](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts#L21)

***

### billingAddress?

> `optional` **billingAddress**: [`Order`](../../../../payload-types/interfaces/Order.md)\[`"billingAddress"`\]

Defined in: [amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts:24](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts#L24)

***

### currency?

> `optional` **currency**: `string`

Defined in: [amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts:22](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts#L22)

***

### error?

> `optional` **error**: `string`

Defined in: [amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts:20](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts#L20)

***

### redirectTo?

> `optional` **redirectTo**: `string`

Defined in: [amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts:23](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts#L23)
