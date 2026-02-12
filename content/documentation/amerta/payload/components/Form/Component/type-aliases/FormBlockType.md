---
title: Form Block Type
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/components/Form/Component](../README.md) / FormBlockType

# Type Alias: FormBlockType

> **FormBlockType** = \{ `blockName?`: `string`; `blockType?`: `"formBlock"`; `enableIntro`: `boolean`; `form`: `FormType`; `introContent?`: `SerializedEditorState`; `renderSubmitButton?`: (`formId`, `label`, `{ isLoading, hasSubmitted }`) => `React.ReactNode`; \}

Defined in: [amerta/payload/components/Form/Component.tsx:16](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L16)

## Properties

### blockName?

> `optional` **blockName**: `string`

Defined in: [amerta/payload/components/Form/Component.tsx:17](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L17)

***

### blockType?

> `optional` **blockType**: `"formBlock"`

Defined in: [amerta/payload/components/Form/Component.tsx:18](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L18)

***

### enableIntro

> **enableIntro**: `boolean`

Defined in: [amerta/payload/components/Form/Component.tsx:19](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L19)

***

### form

> **form**: `FormType`

Defined in: [amerta/payload/components/Form/Component.tsx:20](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L20)

***

### introContent?

> `optional` **introContent**: `SerializedEditorState`

Defined in: [amerta/payload/components/Form/Component.tsx:21](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L21)

***

### renderSubmitButton()?

> `optional` **renderSubmitButton**: (`formId`, `label`, `{ isLoading, hasSubmitted }`) => `React.ReactNode`

Defined in: [amerta/payload/components/Form/Component.tsx:22](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/Component.tsx#L22)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `formId` | `any` |
| `label` | `any` |
| `{ isLoading, hasSubmitted }` | `any` |

#### Returns

`React.ReactNode`
