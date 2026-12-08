---
title: Media
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Media

# Interface: Media

Defined in: [payload-types.ts:720](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L720)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "media".

## Properties

### alt?

> `optional` **alt**: `string` \| `null`

Defined in: [payload-types.ts:723](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L723)

***

### caption?

> `optional` **caption**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:724](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L724)

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:740](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L740)

***

### filename?

> `optional` **filename**: `string` \| `null`

Defined in: [payload-types.ts:743](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L743)

***

### filesize?

> `optional` **filesize**: `number` \| `null`

Defined in: [payload-types.ts:745](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L745)

***

### focalX?

> `optional` **focalX**: `number` \| `null`

Defined in: [payload-types.ts:748](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L748)

***

### focalY?

> `optional` **focalY**: `number` \| `null`

Defined in: [payload-types.ts:749](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L749)

***

### height?

> `optional` **height**: `number` \| `null`

Defined in: [payload-types.ts:747](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L747)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:721](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L721)

***

### mimeType?

> `optional` **mimeType**: `string` \| `null`

Defined in: [payload-types.ts:744](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L744)

***

### sizes?

> `optional` **sizes**: \{ `large?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `medium?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `og?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `small?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `square?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `thumbnail?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; `xlarge?`: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}; \}

Defined in: [payload-types.ts:750](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L750)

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

#### small?

> `optional` **small**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### small.filename?

> `optional` **filename**: `string` \| `null`

##### small.filesize?

> `optional` **filesize**: `number` \| `null`

##### small.height?

> `optional` **height**: `number` \| `null`

##### small.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### small.url?

> `optional` **url**: `string` \| `null`

##### small.width?

> `optional` **width**: `number` \| `null`

#### square?

> `optional` **square**: \{ `filename?`: `string` \| `null`; `filesize?`: `number` \| `null`; `height?`: `number` \| `null`; `mimeType?`: `string` \| `null`; `url?`: `string` \| `null`; `width?`: `number` \| `null`; \}

##### square.filename?

> `optional` **filename**: `string` \| `null`

##### square.filesize?

> `optional` **filesize**: `number` \| `null`

##### square.height?

> `optional` **height**: `number` \| `null`

##### square.mimeType?

> `optional` **mimeType**: `string` \| `null`

##### square.url?

> `optional` **url**: `string` \| `null`

##### square.width?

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

Defined in: [payload-types.ts:742](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L742)

***

### title?

> `optional` **title**: `string` \| `null`

Defined in: [payload-types.ts:722](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L722)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:739](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L739)

***

### url?

> `optional` **url**: `string` \| `null`

Defined in: [payload-types.ts:741](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L741)

***

### width?

> `optional` **width**: `number` \| `null`

Defined in: [payload-types.ts:746](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L746)
