---
title: Cart With Calculations
layout: docs
---

[**amerta**](../../../../README.md)

***

[amerta](../../../../modules.md) / [amerta/theme/types](../README.md) / CartWithCalculations

# Interface: CartWithCalculations

Defined in: [amerta/theme/types/index.d.ts:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L11)

## Properties

### appliedCoupon?

> `optional` **appliedCoupon**: `string` \| [`AppliedCoupon`](AppliedCoupon.md) \| `null`

Defined in: [amerta/theme/types/index.d.ts:17](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L17)

***

### discount

> **discount**: `number`

Defined in: [amerta/theme/types/index.d.ts:15](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L15)

***

### id

> **id**: `string`

Defined in: [amerta/theme/types/index.d.ts:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L12)

***

### items?

> `optional` **items**: \{ `id?`: `string` \| `null`; `price`: `number`; `product`: `string` \| [`Product`](../../../../payload-types/interfaces/Product.md); `quantity`: `number`; `salePrice?`: `number` \| `null`; `variantOptions?`: \{ `id?`: `string` \| `null`; `option`: `string` \| [`ProductOption`](../../../../payload-types/interfaces/ProductOption.md); `value`: `string`; \}[] \| `null`; \}[] \| `null`

Defined in: [amerta/theme/types/index.d.ts:13](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L13)

***

### status

> **status**: `"active"` \| `"completed"` \| `"abandoned"`

Defined in: [amerta/theme/types/index.d.ts:18](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L18)

***

### subtotal

> **subtotal**: `number`

Defined in: [amerta/theme/types/index.d.ts:14](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L14)

***

### total

> **total**: `number`

Defined in: [amerta/theme/types/index.d.ts:16](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/types/index.d.ts#L16)
