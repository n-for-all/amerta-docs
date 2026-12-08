---
title: Product Media
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / ProductMedia

# Interface: ProductMedia

Defined in: [payload-types.ts:488](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L488)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "product-media".

## Properties

### alt?

> `optional` **alt**: `string` \| `null`

Defined in: [payload-types.ts:491](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L491)

***

### caption?

> `optional` **caption**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:492](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L492)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:508](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L508)

***

### filename?

> `optional` **filename**: `string` \| `null`

Defined in: [payload-types.ts:511](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L511)

***

### filesize?

> `optional` **filesize**: `number` \| `null`

Defined in: [payload-types.ts:513](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L513)

***

### focalX?

> `optional` **focalX**: `number` \| `null`

Defined in: [payload-types.ts:516](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L516)

***

### focalY?

> `optional` **focalY**: `number` \| `null`

Defined in: [payload-types.ts:517](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L517)

***

### height?

> `optional` **height**: `number` \| `null`

Defined in: [payload-types.ts:515](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L515)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:489](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L489)

***

### mimeType?

> `optional` **mimeType**: `string` \| `null`

Defined in: [payload-types.ts:512](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L512)

***

### sizes?

> `optional` **sizes**: \{ `large?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `medium?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `og?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `thumbnail?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `xlarge?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; \}

Defined in: [payload-types.ts:518](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L518)

#### large?

> `optional` **large**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### large.filename?

> `optional` **filename**: `string` \| `null`

##### large.filesize?

> `optional` **filesize**: `number` \| `null`

##### large.height?

> `optional` **height**: `number` \| `null`

##### large.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### large.url?

> `optional` **url**: `string` \| `null`

##### large.width?

> `optional` **width**: `number` \| `null`

#### medium?

> `optional` **medium**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### medium.filename?

> `optional` **filename**: `string` \| `null`

##### medium.filesize?

> `optional` **filesize**: `number` \| `null`

##### medium.height?

> `optional` **height**: `number` \| `null`

##### medium.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### medium.url?

> `optional` **url**: `string` \| `null`

##### medium.width?

> `optional` **width**: `number` \| `null`

#### og?

> `optional` **og**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### og.filename?

> `optional` **filename**: `string` \| `null`

##### og.filesize?

> `optional` **filesize**: `number` \| `null`

##### og.height?

> `optional` **height**: `number` \| `null`

##### og.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### og.url?

> `optional` **url**: `string` \| `null`

##### og.width?

> `optional` **width**: `number` \| `null`

#### thumbnail?

> `optional` **thumbnail**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### thumbnail.filename?

> `optional` **filename**: `string` \| `null`

##### thumbnail.filesize?

> `optional` **filesize**: `number` \| `null`

##### thumbnail.height?

> `optional` **height**: `number` \| `null`

##### thumbnail.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### thumbnail.url?

> `optional` **url**: `string` \| `null`

##### thumbnail.width?

> `optional` **width**: `number` \| `null`

#### xlarge?

> `optional` **xlarge**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### xlarge.filename?

> `optional` **filename**: `string` \| `null`

##### xlarge.filesize?

> `optional` **filesize**: `number` \| `null`

##### xlarge.height?

> `optional` **height**: `number` \| `null`

##### xlarge.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### xlarge.url?

> `optional` **url**: `string` \| `null`

##### xlarge.width?

> `optional` **width**: `number` \| `null`

***

### thumbnailURL?

> `optional` **thumbnailURL**: `string` \| `null`

Defined in: [payload-types.ts:510](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L510)

***

### title?

> `optional` **title**: `string` \| `null`

Defined in: [payload-types.ts:490](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L490)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:507](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L507)

***

### url?

> `optional` **url**: `string` \| `null`

Defined in: [payload-types.ts:509](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L509)

***

### width?

> `optional` **width**: `number` \| `null`

Defined in: [payload-types.ts:514](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L514)
