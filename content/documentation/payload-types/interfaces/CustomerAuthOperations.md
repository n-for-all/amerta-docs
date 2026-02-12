---
title: Customer Auth Operations
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / CustomerAuthOperations

# Interface: CustomerAuthOperations

Defined in: [payload-types.ts:303](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L303)

## Properties

### forgotPassword

> **forgotPassword**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:304](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L304)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### login

> **login**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:308](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L308)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### registerFirstUser

> **registerFirstUser**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:312](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L312)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### unlock

> **unlock**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:316](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L316)

#### email

> **email**: `string`

#### password

> **password**: `string`
