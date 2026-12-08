---
title: Customer Auth Operations
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / CustomerAuthOperations

# Interface: CustomerAuthOperations

Defined in: [payload-types.ts:297](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L297)

## Properties

### forgotPassword

> **forgotPassword**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:298](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L298)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### login

> **login**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:302](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L302)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### registerFirstUser

> **registerFirstUser**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:306](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L306)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### unlock

> **unlock**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:310](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L310)

#### email

> **email**: `string`

#### password

> **password**: `string`
