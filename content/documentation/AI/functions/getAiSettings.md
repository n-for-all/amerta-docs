---
title: Get Ai Settings
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [AI Translate](../README.md) / getAiSettings

# Function: getAiSettings()

> **getAiSettings**(): `Promise`\<\{ `apiKey`: `string`; `model`: `string`; \}\>

Defined in: [amerta/theme/utilities/ai-translate.ts:18](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/utilities/ai-translate.ts#L18)

Retrieves AI settings from the Payload CMS global settings.

## Returns

`Promise`\<\{ `apiKey`: `string`; `model`: `string`; \}\>

An object containing the Gemini API key and AI model name.

## Example

```ts
const settings = await getAiSettings();
```
