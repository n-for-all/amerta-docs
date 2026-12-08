---
title: User Auth Operations
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / UserAuthOperations

# Interface: UserAuthOperations

Defined in: [payload-types.ts:315](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L315)

## Properties

### forgotPassword

> **forgotPassword**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:316](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L316)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### login

> **login**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:320](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L320)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### registerFirstUser

> **registerFirstUser**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:324](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L324)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### unlock

> **unlock**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:328](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L328)

#### email

> **email**: `string`

#### password

> **password**: `string`
