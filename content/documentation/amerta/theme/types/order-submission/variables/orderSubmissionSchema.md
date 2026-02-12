---
title: Order Submission Schema
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/types/order-submission](../README.md) / orderSubmissionSchema

# Variable: orderSubmissionSchema

> `const` **orderSubmissionSchema**: `ZodUnion`\<readonly \[`ZodObject`\<\{ `billingAddressId`: `ZodOptional`\<`ZodString`\>; `cartTotal`: `ZodNumber`; `customerId`: `ZodString`; `deliveryMethodId`: `ZodString`; `guest`: `ZodOptional`\<`ZodLiteral`\<`false`\>\>; `locale`: `ZodString`; `orderNote`: `ZodOptional`\<`ZodString`\>; `paymentMethodId`: `ZodString`; `shippingAddressId`: `ZodString`; `useShippingAsBilling`: `ZodDefault`\<`ZodBoolean`\>; \}, `$strip`\>, `ZodObject`\<\{ `address`: `ZodCustom`\<[`SavedAddress`](../../../components/Checkout/GuestAddressSection/interfaces/SavedAddress.md), [`SavedAddress`](../../../components/Checkout/GuestAddressSection/interfaces/SavedAddress.md)\>; `billingAddress`: `ZodOptional`\<`ZodCustom`\<[`SavedAddress`](../../../components/Checkout/GuestAddressSection/interfaces/SavedAddress.md), [`SavedAddress`](../../../components/Checkout/GuestAddressSection/interfaces/SavedAddress.md)\>\>; `cartTotal`: `ZodNumber`; `deliveryMethodId`: `ZodString`; `email`: `ZodString`; `guest`: `ZodLiteral`\<`true`\>; `locale`: `ZodString`; `orderNote`: `ZodOptional`\<`ZodString`\>; `paymentMethodId`: `ZodString`; `useShippingAsBilling`: `ZodDefault`\<`ZodBoolean`\>; \}, `$strip`\>\]\>

Defined in: [amerta/theme/types/order-submission.ts:54](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/order-submission.ts#L54)
