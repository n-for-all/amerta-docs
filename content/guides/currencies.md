---
title: Currencies
description: How Amerta stores currencies, converts prices with sales channel exchange rates, lets shoppers switch currency, and which currency an order is charged in.
layout: docs
---

Amerta keeps every price in one base currency. Shoppers can view the shop in other currencies. The storefront converts prices on the fly with exchange rates that you enter by hand. There is no automatic rate feed.

Three things work together:

| What | Admin location | Purpose |
|---|---|---|
| Currencies | Ecommerce → Currencies | The list of currencies the system knows: code, symbol, display format. |
| Sales channels | Ecommerce → Sales Channels | Which currencies a shop offers, the exchange rate of each, and which one is the default. |
| Payment methods | Ecommerce → Payment Methods | Which currencies a payment gateway can charge in. See [Payments](/guides/payments.md). |

## Currencies

The `currency` collection ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Currencies/index.ts)) describes a currency. It holds no rate.

| Field | Meaning |
|---|---|
| `name` | Display name, e.g. "US Dollar". |
| `code` | ISO code, e.g. `USD`. Used to match currencies everywhere (cookie, gateways, webhooks). The match ignores case. |
| `symbol` | Symbol, e.g. `$`. |
| `symbolNative` | Local symbol. Used when no `format` is set. |
| `decimalDigits`, `rounding`, `raw_rounding` | Stored, but the storefront price formatter does not use them. Prices always show two decimals. |
| `format` | Display pattern. Use `{{amount}}` as the placeholder, e.g. `{{amount}} USD`. |
| `enabled` | Enabled or Disabled. |

`formatPrice` ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/format-price.ts)) multiplies the price by the exchange rate and rounds it to two decimals. Then it puts the result into `format`. If `format` has no `{{amount}}`, it uses `symbolNative` followed by the amount.

## Sales channels

A sales channel ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Store/SalesChannel.ts)) decides which currencies a shop sells in. The storefront always uses **one** channel: the one that is enabled and has `isDefault` checked ([getSalesChannel](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-sales-channel.ts)). If no such channel exists, the storefront throws an error and asks you to add one.

| Field | Meaning |
|---|---|
| `name` | Channel name. |
| `enabled` | Enabled or Disabled. |
| `currencies` | Up to 6 rows. Each row has a `currency`, an `exchangeRate` and an `isDefault` checkbox. |
| `description` | Optional, localized. |
| `isDefault` | Marks the channel the storefront uses. Must be unique. |

On first start, when no store exists yet, Amerta imports its currency list and creates a "Default Sales Channel" with USD as the only and default currency ([seed-data](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/seed-data.ts)).

Rules enforced when you save:

- Exactly one currency row must have `isDefault` checked. Zero or more than one is an error.
- The default currency is the **base currency**. Product prices, shipping costs, cart totals and order totals are all stored in it.

Products, product tags and collections, payment methods and shipping methods also have a sales channel relation. That is how each one is tied to a channel.

## Exchange rates

Each currency row in a sales channel has an `exchangeRate`. Every rate is relative to the same reference currency. The admin hint uses USD: enter `1` for USD, `0.85` for EUR, `3.67` for AED.

`getExchangeRate(fromCurrency, toCurrency, salesChannel)` ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-exchange-rate.ts)) converts between two currencies of the channel:

```ts
// Same code: no conversion
if (fromCurrency.code === toCurrency.code) return 1;

const fromRate = Number(fromRow.exchangeRate || 1);
const toRate = Number(toRow.exchangeRate || 1);
return toRate / fromRate;
```

So the reference currency does not have to be in the channel. Only the ratio between the two rates matters. Examples with the rates above:

| From (base) | To | Result |
|---|---|---|
| USD (1) | AED (3.67) | 3.67 |
| AED (3.67) | EUR (0.85) | 0.85 / 3.67 ≈ 0.2316 |

Edge cases:

- A missing or zero rate counts as `1`, and a warning is logged.
- If either currency is not in the channel, the function throws.
- If the channel has no currencies, the function throws.

Rates are static. Update them in the sales channel when the market moves.

## How the storefront picks a currency

The current currency comes from a cookie named `currency` that holds a currency code ([getCurrentCurrency](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-current-currency.ts)):

1. Read the `currency` cookie.
2. Find a currency with that code in the default sales channel.
3. If there is no cookie, or the code is not in the channel, use the channel's default currency.

The header shows a currency switcher ([CurrencyPopover](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/CurrencyPopover/index.tsx)) listing every currency in the channel. Choosing one sets the `currency` cookie for one year and reloads the page. If the channel has only one currency, the switcher is hidden and the cookie is set to that currency.

The switcher lists the channel's currencies without checking the currency's `enabled` field. Remove a currency from the channel to hide it.

`EcommerceProvider` ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/providers/EcommerceProvider.tsx)) computes the rate from the default currency to the current one. Components read it with `useEcommerce()`:

```tsx
const { currency, exchangeRate } = useEcommerce();
return <span>{formatPrice(product.price, currency, exchangeRate)}</span>;
```

Pass base-currency amounts to `formatPrice`. Never store converted amounts.

## Which currency an order uses

When a shopper places an order, `/api/orders/create` ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/handlers/create-order.ts)) records both currencies:

| Order field | Currency | Value |
|---|---|---|
| `subtotal`, `discountTotal`, `shippingTotal`, `tax`, `total` | Base (channel default) | Calculated on the server. |
| `customerCurrency` | The shopper's currency | From the `currency` cookie. |
| `exchangeRate` | – | Base to shopper currency, at order time. |
| `customerTotal` | The shopper's currency | `total × exchangeRate`. Labeled "Presented Total" in the admin. |
| `salesChannel` | – | The channel used. |

The order's `beforeChange` hook recalculates `customerTotal` from `total` and `exchangeRate` on every save.

### The charged currency

The payment step charges `customerTotal` in `customerCurrency`, if the payment method supports it. Each payment method has a `currencies` list. If the shopper's currency is not in that list, Amerta converts to the **first** currency in the list ([confirm handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts)):

```ts
const exchangeRate = getExchangeRate(customerCurrency, firstSupportedCurrency, salesChannel);
orderAmount = (order.customerTotal * exchangeRate).toFixed(2);
```

A payment method with no currencies set cannot take payments. The handler returns "No currencies are configured for this payment method."

### The payment record

Each payment is saved in the `payments` collection with:

- `amount` and `currency`: the amount paid and the currency the gateway reported.
- `amountInDefaultCurrency`: the order's `total`.
- `defaultCurrency`: the channel's default currency.

For Stripe and Mamo Pay, the webhook converts the paid amount back to the base currency before saving it in `amount`. See [Payments](/guides/payments.md).

## Setting up a second currency

1. Make sure the currency exists in **Currencies**. Fill in `code`, `symbol` and `format`.
2. Open the default **Sales Channel**. Add a row with the currency and its `exchangeRate`, using the same reference as the other rows.
3. Open each **Payment Method**. Add the currency to `currencies` if the gateway can charge in it. If you don't, payments are converted to the first listed currency.
4. Reload the storefront. The currency switcher appears in the header.

## Related guides

- [Payments](/guides/payments.md)
- [Shipping and tax](/guides/shipping-and-tax.md)
- [Orders and emails](/guides/orders-and-emails.md)
