---
title: Get Cached Redirects
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [amerta/payload/utilities/getRedirects](../README.md) / getCachedRedirects

# Function: getCachedRedirects()

> **getCachedRedirects**(): () => `Promise`\<`Redirect`[]\>

Defined in: [amerta/payload/utilities/getRedirects.ts:23](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/getRedirects.ts#L23)

Returns a unstable_cache function mapped with the cache tag for 'redirects'.

Cache all redirects together to avoid multiple fetches.

## Returns

> (): `Promise`\<`Redirect`[]\>

### Returns

`Promise`\<`Redirect`[]\>
