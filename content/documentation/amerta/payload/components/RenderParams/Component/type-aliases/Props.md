---
title: Props
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/components/RenderParams/Component](../README.md) / Props

# Type Alias: Props

> **Props** = \{ `actions?`: \{ \[K in "error" \| "warning" \| "success" \| "message"\]?: (paramValue: string, type: string) =\> React.ReactNode \}; `className?`: `string`; `message?`: `string`; `onParams?`: (`paramValues`) => `void`; `params?`: `string`[]; \}

Defined in: [amerta/payload/components/RenderParams/Component.tsx:8](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/RenderParams/Component.tsx#L8)

## Properties

### actions?

> `optional` **actions**: \{ \[K in "error" \| "warning" \| "success" \| "message"\]?: (paramValue: string, type: string) =\> React.ReactNode \}

Defined in: [amerta/payload/components/RenderParams/Component.tsx:10](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/RenderParams/Component.tsx#L10)

***

### className?

> `optional` **className**: `string`

Defined in: [amerta/payload/components/RenderParams/Component.tsx:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/RenderParams/Component.tsx#L12)

***

### message?

> `optional` **message**: `string`

Defined in: [amerta/payload/components/RenderParams/Component.tsx:11](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/RenderParams/Component.tsx#L11)

***

### onParams()?

> `optional` **onParams**: (`paramValues`) => `void`

Defined in: [amerta/payload/components/RenderParams/Component.tsx:13](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/RenderParams/Component.tsx#L13)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `paramValues` | (`string` \| `null` \| `undefined` \| `string`[])[] |

#### Returns

`void`

***

### params?

> `optional` **params**: `string`[]

Defined in: [amerta/payload/components/RenderParams/Component.tsx:9](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/RenderParams/Component.tsx#L9)
