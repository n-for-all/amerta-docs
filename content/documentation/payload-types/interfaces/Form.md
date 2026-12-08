---
title: Form
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Form

# Interface: Form

Defined in: [payload-types.ts:1695](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1695)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "forms".

## Properties

### confirmationMessage?

> `optional` **confirmationMessage**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:1814](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1814)

***

### confirmationType?

> `optional` **confirmationType**: `"redirect"` \| `"message"` \| `null`

Defined in: [payload-types.ts:1813](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1813)

Choose whether to display an on-page message or redirect to a different page after they submit the form.

***

### createdAt

> **createdAt**: `string`

Defined in: [payload-types.ts:1865](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1865)

***

### emails?

> `optional` **emails**: \{ `bcc?`: `string` \| `null`; `cc?`: `string` \| `null`; `emailFrom?`: `string` \| `null`; `emailTo?`: `string` \| `null`; `id?`: `string` \| `null`; `message?`: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`; `replyTo?`: `string` \| `null`; `subject`: `string`; \}[] \| `null`

Defined in: [payload-types.ts:1835](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1835)

Send custom emails when the form submits. Use comma separated lists to send the same email to multiple recipients. To reference a value from this form, wrap that field's name with double curly brackets, i.e. {{firstName}}. You can use a wildcard {{*}} to output all data and {{*:table}} to format it as an HTML table in the email.

***

### fields?

> `optional` **fields**: (\{ `blockName?`: `string` \| `null`; `blockType`: `"checkbox"`; `defaultValue?`: `boolean` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"country_field"`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"email"`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `placeholder?`: `string` \| `null`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"message"`; `id?`: `string` \| `null`; `message?`: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"number"`; `defaultValue?`: `number` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"select"`; `defaultValue?`: `string` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `options?`: \{ `id?`: `string` \| `null`; `label`: `string`; `value`: `string`; \}[] \| `null`; `placeholder?`: `string` \| `null`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"state"`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"text"`; `defaultValue?`: `string` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `placeholder?`: `string` \| `null`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \} \| \{ `blockName?`: `string` \| `null`; `blockType`: `"textarea"`; `defaultValue?`: `string` \| `null`; `id?`: `string` \| `null`; `label?`: `string` \| `null`; `name`: `string`; `required?`: `boolean` \| `null`; `width?`: `number` \| `null`; \})[] \| `null`

Defined in: [payload-types.ts:1698](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1698)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:1696](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1696)

***

### redirect?

> `optional` **redirect**: \{ `url`: `string`; \}

Defined in: [payload-types.ts:1829](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1829)

#### url

> **url**: `string`

***

### submitButtonLabel?

> `optional` **submitButtonLabel**: `string` \| `null`

Defined in: [payload-types.ts:1809](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1809)

***

### title

> **title**: `string`

Defined in: [payload-types.ts:1697](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1697)

***

### updatedAt

> **updatedAt**: `string`

Defined in: [payload-types.ts:1864](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L1864)
