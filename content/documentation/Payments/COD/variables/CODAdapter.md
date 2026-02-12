---
title: COD Adapter
layout: docs
---

[**amerta**](../../../README.md)

***

[amerta](../../../modules.md) / [Cash on Delivery Payment Adapter](../README.md) / CODAdapter

# Variable: CODAdapter

> `const` **CODAdapter**: [`PaymentAdapter`](../../Types/interfaces/PaymentAdapter.md)

Defined in: [amerta/payload/payments/gateway/cod.ts:42](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/gateway/cod.ts#L42)

**`Interface`**

Cash on Delivery (COD) Payment Adapter
 CODAdapter

## Remarks

This adapter implements the [PaymentAdapter](../../Types/interfaces/PaymentAdapter.md) interface to handle cash on delivery payments.
It immediately marks orders as paid without requiring external payment processing.

## Features
- No external payment gateway integration
- Immediate payment confirmation
- Customizable instructions for the Thank You page
- Suitable for local or store pickup orders

## Configuration
- **slug**: "cod"
- **label**: "Cash on Delivery"
