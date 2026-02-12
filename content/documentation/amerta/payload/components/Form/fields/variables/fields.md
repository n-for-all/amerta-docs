---
title: Fields
layout: docs
---

[**amerta**](../../../../../../README.md)

***

[amerta](../../../../../../modules.md) / [amerta/payload/components/Form/fields](../README.md) / fields

# Variable: fields

> `const` **fields**: \{ `checkbox`: `FC`\<`CheckboxField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `register`: `UseFormRegister`\<`FieldValues`\>; \}\>; `country`: `FC`\<`CountryField` & \{ `control`: `Control`; `errors`: `Partial`\<`FieldErrorsImpl`\>; \}\>; `email`: `FC`\<`EmailField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; \}\>; `message`: `FC`\<\{ `message`: `SerializedEditorState`; \}\>; `number`: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; \}\>; `rating`: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `register`: `UseFormRegister`\<`FieldValues`\>; `setValue`: (`name`, `value`) => `void`; `starSize?`: `number`; \}\>; `select`: `FC`\<`SelectField` & \{ `control`: `Control`; `errors`: `Partial`\<`FieldErrorsImpl`\>; \}\>; `state`: `FC`\<`StateField` & \{ `control`: `Control`; `errors`: `Partial`\<`FieldErrorsImpl`\>; \}\>; `text`: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; \}\>; `textarea`: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; `rows?`: `number`; \}\>; \}

Defined in: [amerta/payload/components/Form/fields.tsx:12](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Form/fields.tsx#L12)

## Type Declaration

### checkbox

> **checkbox**: `FC`\<`CheckboxField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `register`: `UseFormRegister`\<`FieldValues`\>; \}\> = `Checkbox`

### country

> **country**: `FC`\<`CountryField` & \{ `control`: `Control`; `errors`: `Partial`\<`FieldErrorsImpl`\>; \}\> = `Country`

### email

> **email**: `FC`\<`EmailField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; \}\> = `Email`

### message

> **message**: `FC`\<\{ `message`: `SerializedEditorState`; \}\> = `Message`

### number

> **number**: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; \}\> = `Number`

### rating

> **rating**: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `register`: `UseFormRegister`\<`FieldValues`\>; `setValue`: (`name`, `value`) => `void`; `starSize?`: `number`; \}\> = `Rating`

### select

> **select**: `FC`\<`SelectField` & \{ `control`: `Control`; `errors`: `Partial`\<`FieldErrorsImpl`\>; \}\> = `Select`

### state

> **state**: `FC`\<`StateField` & \{ `control`: `Control`; `errors`: `Partial`\<`FieldErrorsImpl`\>; \}\> = `State`

### text

> **text**: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; \}\> = `Text`

### textarea

> **textarea**: `FC`\<`TextField` & \{ `errors`: `Partial`\<`FieldErrorsImpl`\>; `placeholder?`: `string`; `register`: `UseFormRegister`\<`FieldValues`\>; `rows?`: `number`; \}\> = `Textarea`
