---
title: Analytics and tracking
description: How Amerta loads Google Tag Manager, handles cookie consent, and pushes GA4 ecommerce events to the dataLayer.
layout: docs
---

Amerta loads **Google Tag Manager** (GTM) on the storefront and pushes GA4-format ecommerce events into the `dataLayer`. Amerta does not send anything to GA4, Meta or TikTok itself. You set up those tags inside your GTM container, and GTM forwards the events.

The code is in [`src/amerta/payload/components/GTM`](https://github.com/n-for-all/amerta/tree/main/src/amerta/payload/components/GTM):

| File | What it does |
|---|---|
| `GTM.tsx` | Server component. Reads the settings and renders the client loader when tracking is on. |
| `GTM.client.tsx` | Loads `gtm.js`, sets consent defaults, updates consent, and exports `trackEcommerce()`. |
| `GTMFooter.tsx` | Renders the cookie consent banner when consent mode is on. |
| `cookies/` | The consent banner, the preferences dialog and the consent store. |

Both `GTM` and `GTMFooter` are rendered by the storefront layout, `src/amerta/theme/routes/(ecommerce)/(default)/layout.tsx`.

## Settings in the admin

Open **Settings → General** and the **Google GTag** tab:

| Field | What it does |
|---|---|
| Enable Google GTag (`gtagEnabled`) | Turns tracking on. Nothing loads while it is off. |
| GTag ID (`gtagId`) | Your **GTM container ID**, e.g. `GTM-XXXXXXX`. Required when tracking is on. |
| Enable Consent Mode (`gtagConsentEnabled`) | Uses Google Consent Mode and shows the cookie banner |
| Consent Privacy Policy URL (`consentPrivacyPolicy`) | The page the banner links to. Required when consent mode is on. |

The field description mentions a GA4 measurement ID, but the value is used as `gtm.js?id=…`. Enter the GTM container ID, not a `G-…` GA4 ID. Add GA4 as a tag inside the container.

The **Integrations** global holds the n8n automation settings. It has no tracking settings.

## Consent mode

Before GTM loads, Amerta sets Google Consent Mode defaults:

- `functionality_storage` and `security_storage` are always `granted`.
- `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` and `personalization_storage` are `denied` when consent mode is on, and `granted` when it is off.
- `url_passthrough` is set to `true`.

When consent mode is on, the footer shows a cookie banner. The visitor's choice is saved in a `cookieConsent` cookie and in `localStorage` (`cookieConsent`, `cookiePreferences`). Amerta then calls `gtag("consent", "update", …)`:

| Banner preference | Consent signal |
|---|---|
| `analytics` | `analytics_storage` |
| `marketing` | `ad_storage` |
| `userData` | `ad_user_data` |
| `adPersonalization` | `ad_personalization` |
| `contentPersonalization` | `personalization_storage` |

## trackEcommerce

`trackEcommerce(event, data, options)` in `GTM.client.tsx` pushes one GA4 ecommerce event:

```ts
trackEcommerce(
  event: "view_item" | "add_to_cart" | "begin_checkout" | "purchase",
  data: {
    currency: string;
    value: number;
    items: TrackItem[];
    transaction_id?: string;
    tax?: number;
    shipping?: number;
    coupon?: string;
  },
  options?: { test?: boolean },
);

type TrackItem = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  item_variant?: string;
};
```

Before it pushes, it:

- upper-cases `currency` (GA4 and Meta need ISO 4217 codes such as `AED`);
- rounds `value`, `tax`, `shipping` and each item `price` to 2 decimals;
- pushes `{ ecommerce: null }` first, to clear the previous ecommerce object;
- adds an `event_id`.

The pushed object looks like this:

```js
{
  event: "purchase",
  event_id: "purchase_1042",
  ecommerce: {
    transaction_id: "1042",
    currency: "AED",
    value: 245.5,
    tax: 11.69,
    shipping: 15,
    coupon: "WELCOME10",
    items: [
      { item_id: "TEE-001", item_name: "Cotton T-shirt", price: 115.25, quantity: 2, item_variant: "M / Blue" }
    ]
  }
}
```

### event_id

When the event has a `transaction_id`, `event_id` is `event_transactionId` (for example `purchase_1042`), so it is the same every time for that order. Otherwise it is the event name plus a timestamp and a random string. Use `event_id` as the Meta Pixel event ID so Meta can match browser events with server (CAPI) events.

### Test orders and test customers

Test traffic is flagged so it stays out of your reports:

- An event is a test when `options.test` is passed, or, if not, when the logged-in customer has **Test customer** ticked.
- The Auth provider sets `window.__amertaTestCustomer` once the customer has loaded, and remembers it in `localStorage` (`amertaTestCustomer`) so events fired early on the next page load are flagged too.
- Test events get `debug_mode: true` and `is_test: true` at the top level of the pushed object. Right after, Amerta pushes `{ debug_mode: undefined, is_test: undefined }` so the flags don't stick to later events.
- Live events don't carry these keys at all.

In GA4, `debug_mode` sends the event to DebugView. Pass `is_test` on to Meta in your GTM tag if you want Meta to treat it as a test event.

## Events Amerta sends

All amounts are in the currency the customer sees. Prices stored in the shop's default currency are multiplied by the current exchange rate.

| Event | Fires | Source |
|---|---|---|
| `view_item` | Once when a product page opens | `src/amerta/theme/components/ProductDetail/ProductContext.tsx` |
| `add_to_cart` | After a product is added to the cart | `src/amerta/theme/components/AddToCartForm/index.tsx` |
| `begin_checkout` | Once when the checkout page opens with items in the cart | `src/amerta/theme/components/Checkout/index.tsx` |
| `purchase` | On the order-received page, once per order, when it is confirmed | `src/amerta/theme/components/OrderReceived/index.tsx` |

### view_item

| Field | Value |
|---|---|
| `currency` | Current currency code |
| `value` | Product price. For products with variants, the lowest variant price (the "from" price). Sale price is used when set. |
| `items` | One item: `item_id` (SKU, or product id), `item_name` (title), `price`, `quantity: 1` |

### add_to_cart

| Field | Value |
|---|---|
| `currency` | Current currency code |
| `value` | Unit price × quantity added |
| `items` | One item: `item_id` (SKU or id), `item_name`, `price` (unit price from the cart line, sale price first), `quantity`, and `item_variant` (chosen option values joined with ` / `) when options were picked |

### begin_checkout

| Field | Value |
|---|---|
| `currency` | Current currency code |
| `value` | Cart total |
| `coupon` | Code of the applied coupon, if any |
| `items` | One item per cart line: `item_id` (SKU or id), `item_name`, `price` (sale price first), `quantity` |

### purchase

| Field | Value |
|---|---|
| `transaction_id` | The order number (`orderId`), or the database id |
| `currency` | The currency the customer paid in (the order's `customerCurrency`) |
| `value` | The order's `customerTotal`, or total × the order's exchange rate |
| `tax` | Order tax × exchange rate |
| `shipping` | Shipping total × exchange rate |
| `coupon` | The order's coupon code, if any |
| `items` | One item per order line: `item_id` (SKU or product id), `item_name`, `price`, `quantity`, `item_variant` when set |
| test flags | Passed as `options.test` from the order's **TEST order** flag |

`purchase` fires only when the order is confirmed: right away for cash on delivery, otherwise when the payment record has status `success`. The page polls the order status until then. A `tracked_purchase_` key per order id in `localStorage` stops a page refresh from sending it again.

## Setting up the GTM container

The repository does not ship a GTM container export. In your container:

1. Create a **Custom Event** trigger for each event name: `view_item`, `add_to_cart`, `begin_checkout`, `purchase`.
2. Add a **GA4 Event** tag for each, with the same event name and "Send Ecommerce data" from the data layer.
3. For a Meta Pixel or TikTok Pixel, add their tags on the same triggers. Read `ecommerce.value`, `ecommerce.currency`, `ecommerce.items` and `event_id` with Data Layer Variables.
4. If consent mode is on, set each tag's consent requirements so it waits for the right signal.

There is no built-in Meta Pixel or TikTok Pixel code in Amerta. Both are added through GTM.

## Tracking your own events

Import `trackEcommerce` in any client component:

```tsx
"use client";
import { trackEcommerce } from "@/amerta/components/GTM/GTM.client";

trackEcommerce("add_to_cart", {
  currency: currency.code,
  value: price * quantity,
  items: [{ item_id: sku, item_name: title, price, quantity }],
});
```

Only the four event names above are accepted by its type. For other events, push to `window.dataLayer` directly.
