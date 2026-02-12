---
title: Get Dashboard Stats
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/stats/handlers/getDashboardStats](../README.md) / getDashboardStats

# Function: getDashboardStats()

> **getDashboardStats**(`request`): `Promise`\<`NextResponse`\<\{ `message`: `string`; \}\> \| `NextResponse`\<\{ `chartData`: \{ `date`: `string`; `payments`: `number`; `sales`: `number`; \}[]; `currency`: [`Currency`](../../../../../../payload-types/interfaces/Currency.md); `metrics`: \{ `customersCount`: `number`; `grossSales`: `number`; `netRevenue`: `number`; `ordersCount`: `number`; `sessions`: `number`; \}; `salesChannelId`: `any`; `topProducts`: \{ `name`: `string`; `quantity`: `number`; `revenue`: `number`; \}[]; \}\>\>

Defined in: [amerta/payload/stats/handlers/getDashboardStats.ts:7](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/stats/handlers/getDashboardStats.ts#L7)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `request` | `PayloadRequest` |

## Returns

`Promise`\<`NextResponse`\<\{ `message`: `string`; \}\> \| `NextResponse`\<\{ `chartData`: \{ `date`: `string`; `payments`: `number`; `sales`: `number`; \}[]; `currency`: [`Currency`](../../../../../../payload-types/interfaces/Currency.md); `metrics`: \{ `customersCount`: `number`; `grossSales`: `number`; `netRevenue`: `number`; `ordersCount`: `number`; `sessions`: `number`; \}; `salesChannelId`: `any`; `topProducts`: \{ `name`: `string`; `quantity`: `number`; `revenue`: `number`; \}[]; \}\>\>
