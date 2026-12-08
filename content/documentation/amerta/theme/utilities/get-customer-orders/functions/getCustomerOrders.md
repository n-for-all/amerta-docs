---
title: Get Customer Orders
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/theme/utilities/get-customer-orders](../README.md) / getCustomerOrders

# Function: getCustomerOrders()

> **getCustomerOrders**(`customerId`, `options?`): `Promise`\<`PaginatedDocs`\<[`Order`](../../../../../payload-types/interfaces/Order.md)\>\>

Defined in: [amerta/theme/utilities/get-customer-orders.ts:4](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/get-customer-orders.ts#L4)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `customerId` | `string` |
| `options?` | \{ `limit?`: `number`; `page?`: `number`; `sort?`: `string`; \} |
| `options.limit?` | `number` |
| `options.page?` | `number` |
| `options.sort?` | `string` |

## Returns

`Promise`\<`PaginatedDocs`\<[`Order`](../../../../../payload-types/interfaces/Order.md)\>\>
