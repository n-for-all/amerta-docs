---
title: Batch Translate
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [AI Translate](../README.md) / batchTranslate

# Function: batchTranslate()

> **batchTranslate**(`items`, `targetLocale`): `Promise`\<`any`\>

Defined in: [amerta/theme/utilities/ai-translate.ts:85](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/ai-translate.ts#L85)

Translates all values in a JSON object to the specified target language using Gemini AI.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `items` | `Record`\<`string`, `string`\> | A record object with string keys and string values to translate. |
| `targetLocale` | `string` | The target language code (e.g., 'fr', 'de'). |

## Returns

`Promise`\<`any`\>

A promise resolving to the translated JSON object with the same structure.

## Example

```ts
const translated = await batchTranslate({ greeting: "Hello", farewell: "Goodbye" }, "fr");
```
