---
title: Create Cart If Not Exists
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/create-cart-if-not-exists](../README.md) / createCartIfNotExists

# Function: createCartIfNotExists()

> **createCartIfNotExists**(`cartId`): `Promise`\<`Cart` \| `undefined`\>

Defined in: [amerta/theme/utilities/create-cart-if-not-exists.ts:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/create-cart-if-not-exists.ts#L11)

Creates a new cart if one does not already exist for the given cartId.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `cartId` | `any` | The unique identifier for the cart. |

## Returns

`Promise`\<`Cart` \| `undefined`\>

The existing or newly created cart object.

## Example

```ts
const cart = await createCartIfNotExists("abc123");
```
