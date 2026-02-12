---
title: Evaluate Cart Rules
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [Cart](../README.md) / evaluateCartRules

# Function: evaluateCartRules()

> **evaluateCartRules**(`payload`, `cartItems`, `subtotal`): `Promise`\<\{ `applicableRules`: `any`[]; `freeDelivery`: `boolean`; `freeGifts`: `any`[]; `messages`: \{ `active`: `string`[]; `upsell`: `string`[]; \}; `totalDiscount`: `number`; \}\>

Defined in: [amerta/theme/utilities/cart.ts:73](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/cart.ts#L73)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `payload` | `any` |
| `cartItems` | `any`[] |
| `subtotal` | `number` |

## Returns

`Promise`\<\{ `applicableRules`: `any`[]; `freeDelivery`: `boolean`; `freeGifts`: `any`[]; `messages`: \{ `active`: `string`[]; `upsell`: `string`[]; \}; `totalDiscount`: `number`; \}\>
