---
title: Get Cached Redirects
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/utilities/getRedirects](../README.md) / getCachedRedirects

# Function: getCachedRedirects()

> **getCachedRedirects**(): () => `Promise`\<`DataFromCollectionSlug`\<`"posts"` \| `"collections"` \| `"products"` \| `"product-brands"` \| `"product-tags"` \| `"product-options"` \| `"product-media"` \| `"product-reviews"` \| `"pages"` \| `"categories"` \| `"tags"` \| `"translations"` \| `"store"` \| `"sales-channel"` \| `"orders"` \| `"customers"` \| `"customer-groups"` \| `"customer-tags"` \| `"users"` \| `"menu"` \| `"media"` \| `"currency"` \| `"country"` \| `"tax-rate"` \| `"shipping"` \| `"payment-method"` \| `"payments"` \| `"cart"` \| `"cart-rules"` \| `"wishlist"` \| `"coupons"` \| `"email-templates"` \| `"forms"` \| `"form-submissions"` \| `"payload-kv"` \| `"payload-jobs"` \| `"payload-locked-documents"` \| `"payload-preferences"` \| `"payload-migrations"`\>[]\>

Defined in: [amerta/payload/utilities/getRedirects.ts:23](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/getRedirects.ts#L23)

Returns a unstable_cache function mapped with the cache tag for 'redirects'.

Cache all redirects together to avoid multiple fetches.

## Returns

> (): `Promise`\<`DataFromCollectionSlug`\<`"posts"` \| `"collections"` \| `"products"` \| `"product-brands"` \| `"product-tags"` \| `"product-options"` \| `"product-media"` \| `"product-reviews"` \| `"pages"` \| `"categories"` \| `"tags"` \| `"translations"` \| `"store"` \| `"sales-channel"` \| `"orders"` \| `"customers"` \| `"customer-groups"` \| `"customer-tags"` \| `"users"` \| `"menu"` \| `"media"` \| `"currency"` \| `"country"` \| `"tax-rate"` \| `"shipping"` \| `"payment-method"` \| `"payments"` \| `"cart"` \| `"cart-rules"` \| `"wishlist"` \| `"coupons"` \| `"email-templates"` \| `"forms"` \| `"form-submissions"` \| `"payload-kv"` \| `"payload-jobs"` \| `"payload-locked-documents"` \| `"payload-preferences"` \| `"payload-migrations"`\>[]\>

### Returns

`Promise`\<`DataFromCollectionSlug`\<`"posts"` \| `"collections"` \| `"products"` \| `"product-brands"` \| `"product-tags"` \| `"product-options"` \| `"product-media"` \| `"product-reviews"` \| `"pages"` \| `"categories"` \| `"tags"` \| `"translations"` \| `"store"` \| `"sales-channel"` \| `"orders"` \| `"customers"` \| `"customer-groups"` \| `"customer-tags"` \| `"users"` \| `"menu"` \| `"media"` \| `"currency"` \| `"country"` \| `"tax-rate"` \| `"shipping"` \| `"payment-method"` \| `"payments"` \| `"cart"` \| `"cart-rules"` \| `"wishlist"` \| `"coupons"` \| `"email-templates"` \| `"forms"` \| `"form-submissions"` \| `"payload-kv"` \| `"payload-jobs"` \| `"payload-locked-documents"` \| `"payload-preferences"` \| `"payload-migrations"`\>[]\>
