---
title: Checkout Context
layout: docs
---

[**amerta**](../../../../../../../README.md)

***

[amerta](../../../../../../../modules.md) / [amerta/theme/components/Checkout/hooks/useCheckout](../README.md) / CheckoutContext

# Variable: CheckoutContext

> `const` **CheckoutContext**: `Context`\<\{ `checkoutState`: \{ `cities`: \{ `id`: `string`; `name`: `string`; \}[]; `deliveryMethods`: `any`[]; `discount`: `number`; `form`: `UseFormReturn`\<[`CheckoutFormValues`](../../../type-aliases/CheckoutFormValues.md), `any`, [`CheckoutFormValues`](../../../type-aliases/CheckoutFormValues.md)\>; `handleCountryChange`: (`countryId`) => `Promise`\<`void`\>; `hasSpecificCities`: `boolean`; `loadingDeliveryMethods`: `boolean`; `loadingTaxes`: `boolean`; `onInvalid`: () => `Promise`\<`void`\>; `onSubmit`: (`values`) => `Promise`\<`void`\>; `orderTaxPercentage`: `number`; `qualifiesForFree`: `any`; `setCart`: `Dispatch`\<`SetStateAction`\<[`CartWithCalculations`](../../../../../types/interfaces/CartWithCalculations.md) \| `null`\>\>; `setShowErrorDialog`: `Dispatch`\<`SetStateAction`\<`boolean`\>\>; `setUseShippingAsBilling`: `Dispatch`\<`SetStateAction`\<`boolean`\>\>; `shippingCost`: `any`; `showErrorDialog`: `boolean`; `subtotal`: `number`; `tax`: `number`; `taxRates`: \{ `code`: `string`; `id`: `string`; `name`: `string`; `rate`: `number`; \}[]; `total`: `any`; `useShippingAsBilling`: `boolean`; \}; `customer`: [`Customer`](../../../../../../../payload-types/interfaces/Customer.md) \| `null`; `data`: \{ `countries`: `any`[]; `paymentMethods`: [`PaymentMethod`](../../../../../types/interfaces/PaymentMethod.md)[]; \}; `deliveryMethods`: `any`[]; `ecommerceSettings`: [`EcommerceSettings`](../../../../../../../payload-types/interfaces/EcommerceSettings.md); `form`: `UseFormReturn`\<[`CheckoutFormValues`](../../../type-aliases/CheckoutFormValues.md)\>; `loadingDeliveryMethods`: `boolean`; `locale`: `string`; `paymentMethodRef`: `MutableRefObject`\<[`PaymentHandle`](../../../../Payment/gateways/types/interfaces/PaymentHandle.md) \| `null`\>; \}\>

Defined in: [amerta/theme/components/Checkout/hooks/useCheckout.tsx:48](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Checkout/hooks/useCheckout.tsx#L48)
