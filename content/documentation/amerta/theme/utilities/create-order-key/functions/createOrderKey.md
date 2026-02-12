---
title: Create Order Key
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/create-order-key](../README.md) / createOrderKey

# Function: createOrderKey()

> **createOrderKey**(`order`): `Promise`\<`string`\>

Defined in: [amerta/theme/utilities/create-order-key.ts:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/create-order-key.ts#L11)

Creates a signed order key for the given order.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `order` | [`Order`](../../../../../payload-types/interfaces/Order.md) | The order object to generate a key for. |

## Returns

`Promise`\<`string`\>

The signed order key as a string.

## Example

```ts
const key = await createOrderKey(orderObj);
```
