---
title: Payload Locked Document
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / PayloadLockedDocument

# Interface: PayloadLockedDocument

Defined in: [payload-types.ts:3367](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3367)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "payload-locked-documents".

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:3517](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3517)

***

### document?

> `optional` **document**: \{ `relationTo`: `"products"`; `value`: `string` \| [`Product`](Product.md); \} \| \{ `relationTo`: `"collections"`; `value`: `string` \| [`Collection`](Collection.md); \} \| \{ `relationTo`: `"product-brands"`; `value`: `string` \| [`ProductBrand`](ProductBrand.md); \} \| \{ `relationTo`: `"product-tags"`; `value`: `string` \| [`ProductTag`](ProductTag.md); \} \| \{ `relationTo`: `"product-options"`; `value`: `string` \| [`ProductOption`](ProductOption.md); \} \| \{ `relationTo`: `"product-media"`; `value`: `string` \| [`ProductMedia`](ProductMedia.md); \} \| \{ `relationTo`: `"product-reviews"`; `value`: `string` \| [`ProductReview`](ProductReview.md); \} \| \{ `relationTo`: `"pages"`; `value`: `string` \| [`Page`](Page.md); \} \| \{ `relationTo`: `"posts"`; `value`: `string` \| [`Post`](Post.md); \} \| \{ `relationTo`: `"categories"`; `value`: `string` \| [`Category`](Category.md); \} \| \{ `relationTo`: `"tags"`; `value`: `string` \| [`Tag`](Tag.md); \} \| \{ `relationTo`: `"translations"`; `value`: `string` \| [`Translation`](Translation.md); \} \| \{ `relationTo`: `"store"`; `value`: `string` \| [`Store`](Store.md); \} \| \{ `relationTo`: `"sales-channel"`; `value`: `string` \| [`SalesChannel`](SalesChannel.md); \} \| \{ `relationTo`: `"orders"`; `value`: `string` \| [`Order`](Order.md); \} \| \{ `relationTo`: `"customers"`; `value`: `string` \| [`Customer`](Customer.md); \} \| \{ `relationTo`: `"customer-groups"`; `value`: `string` \| [`CustomerGroup`](CustomerGroup.md); \} \| \{ `relationTo`: `"customer-tags"`; `value`: `string` \| [`CustomerTag`](CustomerTag.md); \} \| \{ `relationTo`: `"users"`; `value`: `string` \| [`User`](User.md); \} \| \{ `relationTo`: `"menu"`; `value`: `string` \| [`Menu`](Menu.md); \} \| \{ `relationTo`: `"media"`; `value`: `string` \| [`Media`](Media.md); \} \| \{ `relationTo`: `"currency"`; `value`: `string` \| [`Currency`](Currency.md); \} \| \{ `relationTo`: `"country"`; `value`: `string` \| [`Country`](Country.md); \} \| \{ `relationTo`: `"tax-rate"`; `value`: `string` \| [`TaxRate`](TaxRate.md); \} \| \{ `relationTo`: `"shipping"`; `value`: `string` \| [`Shipping`](Shipping.md); \} \| \{ `relationTo`: `"payment-method"`; `value`: `string` \| [`PaymentMethod`](PaymentMethod.md); \} \| \{ `relationTo`: `"payments"`; `value`: `string` \| [`Payment`](Payment.md); \} \| \{ `relationTo`: `"cart"`; `value`: `string` \| [`Cart`](Cart.md); \} \| \{ `relationTo`: `"cart-rules"`; `value`: `string` \| [`CartRule`](CartRule.md); \} \| \{ `relationTo`: `"wishlist"`; `value`: `string` \| [`Wishlist`](Wishlist.md); \} \| \{ `relationTo`: `"coupons"`; `value`: `string` \| [`Coupon`](Coupon.md); \} \| \{ `relationTo`: `"email-templates"`; `value`: `string` \| [`EmailTemplate`](EmailTemplate.md); \} \| \{ `relationTo`: `"forms"`; `value`: `string` \| [`Form`](Form.md); \} \| \{ `relationTo`: `"form-submissions"`; `value`: `string` \| [`FormSubmission`](FormSubmission.md); \} \| `null`

Defined in: [payload-types.ts:3369](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3369)

***

### globalSlug?

> `optional` **globalSlug**: `string` \| `null`

Defined in: [payload-types.ts:3506](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3506)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:3368](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3368)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:3516](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3516)

***

### user

> **user**: \{ `relationTo`: `"customers"`; `value`: `string` \| [`Customer`](Customer.md); \} \| \{ `relationTo`: `"users"`; `value`: `string` \| [`User`](User.md); \}

Defined in: [payload-types.ts:3507](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L3507)
