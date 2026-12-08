---
title: Shipping and tax
description: How countries, shipping methods, city rates, free shipping and tax rates work in Amerta, and how checkout calculates them.
layout: docs
---

Amerta's shipping model is simple. There are no zones. Each **shipping method** belongs to exactly one country. It charges either one price for the whole country or a price per city. **Tax rates** are percentages, either one default rate or rates for specific countries. Tax is always added on top of prices.

All amounts are in the sales channel's base currency. The storefront converts them for display. See [Currencies](/guides/currencies.md).

## Countries

The `country` collection ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Countries/index.ts)) is a reference list:

| Field | Meaning |
|---|---|
| `name`, `display_name` | Country name. The admin uses `display_name` as the title. |
| `iso_2`, `iso_3`, `num_code` | ISO codes. |
| `active` | Active or Inactive. |

Checkout does not use the `active` flag. It offers the countries that have at least one active shipping method ([getCheckoutData](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-checkout-data.ts)). To sell to a country, create a shipping method for it.

## Shipping methods

Create methods in **Ecommerce → Shipping Methods** (`shipping` collection, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Shipping/index.ts)).

| Field | Meaning |
|---|---|
| `name` | Internal name, e.g. "Standard Shipping". |
| `label` | Name shown to shoppers. Localized. |
| `description` | Optional text. Localized. |
| `country` | The one country this method serves. Required. |
| `citiesType` | `all` (one price for the country) or `specific` (a list of cities). |
| `cost`, `estimatedDaysMin`, `estimatedDaysMax` | Price and delivery time. Shown for `all`. |
| `freeThreshold` | Order amount for free shipping. Shown for `all`. Leave empty for no free shipping. |
| `specificCities` | Shown for `specific`. One row per city (see below). |
| `taxable` | Whether tax is added to the shipping cost. |
| `taxRate` | Shipping tax in percent, e.g. `8.7`. Shown when `taxable` is on. |
| `active` | Turns the method on or off. |
| `salesChannel` | The sales channel. Required. |
| `sortOrder` | Display order at checkout. |

Each `specificCities` row:

| Field | Meaning |
|---|---|
| `city` | City name. Localized. |
| `code` | Code matched against the shopper's city. |
| `cost` | Price for this city. |
| `estimatedDaysMin`, `estimatedDaysMax` | Delivery time for this city. |
| `active` | Enables shipping to this city. |
| `freeThreshold` | Order amount for free shipping to this city. Optional. |

You can create several methods for the same country, e.g. "Standard" and "Express". The shopper picks one at checkout.

### How checkout finds methods

1. The shopper picks a country. The list contains countries with an active shipping method.
2. If the country's method uses `specific` cities, the city field becomes a list of those cities. Otherwise it is free text.
3. The checkout calls `GET /api/shipping/get?country=<id>&city=<city>&locale=<locale>` ([handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Shipping/handlers/get-shipping-methods.ts)). It returns active methods for the country, sorted by `sortOrder`:
   - `all` methods always match, with the method's cost and threshold.
   - `specific` methods match only if the city `code` equals the shopper's city (case-insensitive) and the row is active. The city's cost, days and threshold are returned.
4. The first method is selected by default.

The handler returns an empty list when no `city` is given.

`GET /api/shipping/supported-countries` returns every country with an active method, with its city list. The address book uses it.

### Server-side check

When the order is placed, the server recalculates shipping for the chosen method ([calculateShippingById](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/calculate-shipping-by-id.ts)):

- The method's country must equal the address country.
- For `specific` methods, the city is required. It must match an active row by name or code, ignoring case.
- The result is the base cost, the shipping tax and their total. The order stores the total in `shippingTotal`.

## Free shipping

Shipping is free in two cases:

1. **Threshold.** The cart subtotal is equal to or above the threshold that applies. For `all` methods this is the method's `freeThreshold`. For `specific` methods it is the city's `freeThreshold`. The subtotal is taken before discounts.
2. **Offer.** An offer (cart rule) gives free delivery. See [Offers and coupons](/guides/offers-and-coupons.md).

When shipping is free, its cost and its tax are both 0. The order gets `isFreeShipping: true`. At checkout the method shows its normal price struck through, with a "Free" badge.

## Tax rates

Create rates in **Ecommerce → Tax Rates** (`tax-rate` collection, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/TaxRates/index.ts)).

| Field | Meaning |
|---|---|
| `name` | Name, e.g. "VAT". |
| `taxType` | `default` (Default Tax) or `specific` (Specific Country Tax). |
| `countries` | Shown for `specific`. Only countries that have a shipping method can be picked. |
| `rate` | Percentage, e.g. `5` for 5%. |
| `code` | Optional code. |

Only one `default` rate can exist. Saving a second one fails with "A default tax rate already exists".

### Which rates apply

For the shipping address country ([calculateTax](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/calculate-tax.ts)):

1. Find every `specific` rate that lists the country. If there are any, add their percentages together. Two specific rates of 5% and 2% give 7%.
2. If there are none, use the `default` rate.
3. If there is no default rate either, tax is 0.

A specific rate replaces the default. The two are never combined.

The checkout reads the same rates from `GET /api/tax-rate/get-by-country?country=<id>`.

### How tax is calculated

Tax is **exclusive**: it is added on top of prices. Amerta has no setting for prices that already include tax.

```
order tax    = (subtotal − discount) × sum of rates / 100
shipping tax = shipping cost × method.taxRate / 100     (only if the method is taxable)
order total  = subtotal − discount + shipping cost + shipping tax + order tax
```

- The order tax goes in the order's `tax` field.
- The shipping tax is part of `shippingTotal`, not of `tax`.
- Shipping uses its own `taxRate` from the method, not the country's tax rates.

### Totals must match

The browser calculates the same total and sends it as `cartTotal` when the order is placed. The server recalculates everything. If the two totals differ (compared to one decimal place), the order is refused. The shopper sees "Cart total has changed" and must review the order. This catches prices or rates that changed while the checkout was open.

## Setting up a country

1. Create a **Shipping Method**. Pick the country, choose `all` or `specific` cities, and set costs and free thresholds.
2. Optionally make shipping taxable and set its `taxRate`.
3. Create a **Tax Rate**. Use `default` for a rate that applies everywhere, or `specific` and pick the country.
4. Open the checkout. Pick the country and a city, and check the shipping options and tax line.

## Related guides

- [Currencies](/guides/currencies.md)
- [Offers and coupons](/guides/offers-and-coupons.md)
- [Orders and emails](/guides/orders-and-emails.md)
