---
title: Translate String
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [AI Translate](../README.md) / translateString

# Function: translateString()

> **translateString**(`text`, `targetLang`): `Promise`\<`string`\>

Defined in: [amerta/theme/utilities/ai-translate.ts:65](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/ai-translate.ts#L65)

Translates a plain string to the specified target language using Gemini AI.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The text to translate. |
| `targetLang` | `string` | The target language code (e.g., 'fr', 'de'). |

## Returns

`Promise`\<`string`\>

The translated string.

## Example

```ts
const translated = await translateString("Hello", "fr");
```
