---
title: Cash on Delivery Payment Adapter
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / Cash on Delivery Payment Adapter

# Cash on Delivery Payment Adapter

## Title

Cash on Delivery Payment Adapter

## Description

This adapter implements the [PaymentAdapter](../Types/interfaces/PaymentAdapter.md) interface to handle cash on delivery payments.
It immediately marks orders as paid without requiring external payment processing.

## Features
- No external payment gateway integration
- Immediate payment confirmation
- Customizable instructions for the Thank You page
- Suitable for local or store pickup orders

## Configuration
- **slug**: "cod"
- **label**: "Cash on Delivery"

## Adapters

- [CODAdapter](variables/CODAdapter.md)
