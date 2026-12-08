---
title: Product Option Delete
layout: docs
---

[**amerta**](../../../../README.md)

***

[amerta](../../../../modules.md) / [Product Option Delete Hook](../README.md) / productOptionDelete

# Variable: productOptionDelete

> `const` **productOptionDelete**: `AfterDeleteHook`

Defined in: [amerta/payload/collections/Products/hooks/productOptionDelete.ts:41](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Products/hooks/productOptionDelete.ts#L41)

Hook executed after a product option is deleted

## Remarks

This hook ensures data integrity by automatically cleaning up all references to a deleted product option
from every product's variants. When a product option is removed, this hook:

1. Finds all products that have variants with option references
2. Iterates through each product's variants
3. Removes the deleted option ID from each variant's option data
4. Updates the product in the database if any variants were modified

## Example Scenario
If you have a "Size" option with ID `option-123` and it's used in variants:
- Before: `variants[0].variant = { option-123: "Large", option-456: "Red" }`
- After deletion: `variants[0].variant = { option-456: "Red" }`

## Performance Considerations
- This hook uses `depth: 0` to minimize query overhead
- Only updates products that actually have the option reference
- Bulk updates happen per product, not per variant

## Param

Hook parameters

## Param

Payload request object with access to the payload API

## Param

The ID of the deleted product option

## Example

```typescript
// Registered as afterDelete hook on the product-option collection
// Automatically triggered when a product option is deleted
```
