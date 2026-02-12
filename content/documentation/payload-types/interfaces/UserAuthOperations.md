---
title: User Auth Operations
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / UserAuthOperations

# Interface: UserAuthOperations

Defined in: [payload-types.ts:321](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L321)

## Properties

### forgotPassword

> **forgotPassword**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:322](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L322)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### login

> **login**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:326](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L326)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### registerFirstUser

> **registerFirstUser**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:330](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L330)

#### email

> **email**: `string`

#### password

> **password**: `string`

***

### unlock

> **unlock**: \{ `email`: `string`; `password`: `string`; \}

Defined in: [payload-types.ts:334](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L334)

#### email

> **email**: `string`

#### password

> **password**: `string`
