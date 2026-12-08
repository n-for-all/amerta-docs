---
title: Apps
description: How Amerta's app system works, what the bundled CJ Dropshipping, Google Merchant and Loyalty apps do, and how to write a new app.
layout: docs
---

An **app** is an optional feature that the shop owner turns on or off in the admin. An app can add admin pages and API endpoints, react to order and customer events, and show widgets on the storefront. Amerta ships three apps: **CJ Dropshipping**, **Google Merchant** and **Loyalty & VIP Circle**.

All app code lives in [`src/amerta/apps`](https://github.com/n-for-all/amerta/tree/main/src/amerta/apps):

```
src/amerta/apps/
├── index.ts                   ← availableApps: the list of every app
├── types.ts                   ← AmertaApp, AmertaAppHooks, StorefrontExtension
├── globals.ts                 ← the "apps" global (active apps + settings)
├── appHooks.ts                ← calls app hooks from Orders and Customers
├── storefront-extensions.ts   ← storefront widgets, by slot target
├── components/
│   ├── AppSlot.tsx            ← renders widgets on the storefront
│   ├── AppLinks.tsx           ← admin sidebar links for active apps
│   └── ...
├── cj-dropshipping/
├── google-merchant/
└── loyalty/
```

## Turning apps on and off

In the admin, open **Apps → Settings**. This is the `apps` global ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/globals.ts)). It has two fields:

| Field | What it holds |
|---|---|
| `activeApps` | The apps that are switched on. One option per app in `availableApps`. |
| `appSettings` | A JSON store for every app's settings. The key is the app's slug; the value is that app's settings object. |

After you save, the admin reloads so the sidebar shows the links of the apps you turned on. Each app's own settings page writes into `appSettings`, so you rarely edit that JSON by hand.

Server code reads an app's settings with `getAppSettings(slug)` from [`src/amerta/core/utilities/get-app-settings.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-app-settings.ts).

## The app definition

Each app exports one object of type `AmertaApp` ([types.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/types.ts)):

| Property | Required | What it does |
|---|---|---|
| `name` | yes | Name shown in the admin |
| `slug` | yes | Unique id, e.g. `loyalty`. Also the key in `appSettings`. |
| `description` | yes | Short description |
| `version` | yes | Version string |
| `adminNavigation` | no | `label` and `path` of a link in the admin sidebar's **Apps** group. Shown only while the app is active. |
| `hooks` | no | Lifecycle hooks, see below |
| `storefrontExtensions` | no | Declared in the type, but not read by `AppSlot`. Register widgets in `storefront-extensions.ts` instead. |
| `extendConfig` | no | A function that receives the Payload config and returns a changed one. Apps use it to add endpoints and admin views. |

`withAmerta()` runs `extendConfig` for **every** app in `availableApps` when the config is built, whether the app is active or not. So an app's endpoints and admin views always exist; switching the app off hides its sidebar link, stops its hooks and hides its storefront widgets. Endpoints that should do nothing while the app is off must check that themselves.

## Lifecycle hooks

`hooks` can contain any of these functions:

| Hook | Called when | Arguments |
|---|---|---|
| `onOrderPaid` | An order is created with, or changes to, a paid status (`processing`, `completed`, `shipped`) from a status that was not paid | `order`, `previousOrder`, `payload` |
| `onOrderCancelled` | An order changes to `cancelled` or `refunded` from another status. Also when an order that is not already cancelled or refunded is deleted (then `previousOrder` is the deleted order). | `order`, `previousOrder`, `payload` |
| `onOrderCreated` | An order is created | `order`, `payload` |
| `onCustomerCreated` | A customer is created (including guest customers) | `customer`, `payload` |

[`appHooks.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/appHooks.ts) attaches these to the collections:

- `processAppOrderHooks` runs in the `orders` collection's `afterChange`.
- `processAppOrderDeleted` runs in the `orders` collection's `afterDelete`.
- `processAppCustomerHooks` runs in the `customers` collection's `afterChange`.

Each one reads `activeApps` from the `apps` global and calls only the hooks of active apps. An error in one app is logged and does not stop the others or the save.

`processAppOrderHooks` also does work that is not tied to any app: when an order becomes paid it reduces stock and counts one use of the order's offers and coupon; when it is cancelled or refunded it gives both back. The order's `stockReduced` flag makes sure this happens only once.

## Storefront widgets and AppSlot

`AppSlot` ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/components/AppSlot.tsx)) is a client component that you place in the theme with a `target` name:

```tsx
import { AppSlot } from "@/amerta/apps/components/AppSlot";

<AppSlot target="product.price.after" />
```

It looks up the widgets registered for that target in [`storefront-extensions.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/storefront-extensions.ts), keeps those whose app is active (from `activeApps` in `useEcommerce()`), and renders them. When there is nothing to show it renders nothing. The parent passes no data; each widget gets what it needs from hooks such as `useCart`, `useAuth` and `useEcommerce`.

Each widget is wrapped in a `div` with `data-app` and `data-app-slot` attributes, so a theme can restyle it without touching the app:

```scss
[data-app="loyalty"][data-app-slot="product.price.after"] > div {
  border-color: #f0983a;
}
```

### Slot targets in the theme

| Target | Where | File |
|---|---|---|
| `product.price.after` | Product page, under the price (not for products that are not sold separately) | `src/amerta/theme/components/ProductDetail/ProductContext.tsx` |
| `checkout.order_summary.before_totals` | Checkout order summary, above the totals | `src/amerta/theme/components/Checkout/OrderSummary.tsx` |
| `account.dashboard.cards` | Customer account dashboard, under the summary cards | `src/amerta/theme/components/Account/AccountDashboard/index.tsx` |

A theme that overrides one of these components should keep the `AppSlot`, or the apps lose their widget there. A theme can also add `AppSlot` with a new target anywhere.

## Bundled apps

### CJ Dropshipping

Find products on CJ Dropshipping and import them into the shop. Slug: `cj-dropshipping`. Admin page: **Apps → CJ Dropshipping** (`/admin/cj-dropshipping-settings`). [Source](https://github.com/n-for-all/amerta/tree/main/src/amerta/apps/cj-dropshipping).

The page has five tabs:

- **Search & Import Catalog**: search CJ's catalog by keyword and category, preview a product with its variants and estimated shipping, then import one product or several at once.
- **Imported Products**: products already imported from CJ.
- **Pricing Rules**: how the retail price is worked out from CJ's cost.
- **Shipping Rules**: rules that allow, block or warn about an import, and add a shipping buffer.
- **Settings**: account and import defaults.

An import creates the product in `products`, its images in `product-media`, its options in `product-options`, and, if needed, the collection it belongs to.

Settings (stored under `appSettings["cj-dropshipping"]`):

| Setting | What it does |
|---|---|
| CJ account email, CJ API key | Used to get an access token from the CJ API. The token and its expiry are stored too. |
| Markup strategy and value | `multiplier` (cost × value), `percentage` (cost + value %), or `fixed` (cost + value) |
| Round to .99 | Round retail prices to end in .99 |
| Minimum retail price floor (USD) | Rule 1: never price a product below this amount |
| Tiered markup (USD threshold, multiplier) | Rule 2: use a different multiplier for products cheaper than the threshold |
| Shipping buffer (USD) | Extra amount added to cover shipping |
| Shipping & import protection rules | Each rule has a field (`all`, `weight`, `weight_not_set`, `cost`, `variants_count`), an operator, a value, an action (`allow`, `block`, `warning`) and an optional buffer |
| Auto publish | Publish imported products straight away instead of as drafts |
| Default variant stock quantity | Stock set on imported variants |
| Default sales channel | Sales channel the products are added to |
| Default shipping country | Used for shipping estimates and pricing |
| Category / collection assignment | `auto_create` (create collections from CJ categories) or `single_collection` (put everything in one collection) |

The app has no order hooks. Orders are not sent to CJ.

### Google Merchant

Send the shop's products to Google Merchant Center. Slug: `google-merchant`. Admin page: **Apps → Google Merchant** (`/admin/google-merchant-settings`). [Source](https://github.com/n-for-all/amerta/tree/main/src/amerta/apps/google-merchant).

Settings (stored under `appSettings["google-merchant"]`):

| Setting | What it does |
|---|---|
| Merchant ID | Your Merchant Center account id |
| Service Account JSON | The Google Cloud service account key used to call the Merchant API |
| Data Source ID | The Merchant Center data source to write to. Use **Fetch Sources** to list them. |
| Sales channel | Only published products in this sales channel are sent. Its default currency is the feed currency. |
| Target country | Its ISO code is used as the feed label |

The page is a three-step wizard. Step 1 takes the merchant ID and service account. Step 2 has the one-time setup buttons (**Register API** registers the service account's Google Cloud project with the Merchant account; **Grant Access** gives the service account's email access rights on it) and **Fetch Sources**. Step 3 picks the sales channel and country and has **Start Full Sync** and **Clear Merchant Center**.

Sync sends every published product in the sales channel, once for every site locale. Each variant becomes its own offer; a simple product becomes one offer. Products and variants without a price are skipped. Availability is `IN_STOCK` when the item is in stock or has tracked quantity above zero, otherwise `OUT_OF_STOCK`. Clear deletes the products from Merchant Center.

All Google Merchant endpoints (`/api/google-merchant/…`) require an admin.

### Loyalty & VIP Circle

A points program with VIP tiers. Slug: `loyalty`. Admin page: **Apps → Loyalty & VIP** (`/admin/loyalty-settings`). [Source](https://github.com/n-for-all/amerta/tree/main/src/amerta/apps/loyalty).

How points work:

- **Earning.** When an order becomes paid, the customer earns `floor(order subtotal × earning rate × tier multiplier)` points, capped at the single-order collect limit. Guests (`hasAccount: "0"`) earn nothing. An order is never counted twice.
- **Tiers.** A customer's tier depends on their lifetime points. Moving up a tier adds the tier promotion bonus.
- **Sign-up bonus.** A new registered customer gets the welcome bonus once.
- **Clawback.** When an order is cancelled, refunded or deleted, the points it earned are taken back.

Each customer's balance, lifetime points, tier and history are stored on the customer, in `metafields` with namespace `LoyaltyCircle` and key `account`.

Settings (stored under `appSettings.loyalty`; defaults in brackets):

| Setting | What it does |
|---|---|
| Enabled | Turns earning on or off (on) |
| Base earning rate | Points per 1 unit of store currency (1) |
| Redemption value | Currency discount per 100 points (5) |
| Min / max redeem points | Smallest and largest number of points usable on one order (100 / 2000) |
| Single order collect limit | Most points one order can earn (5000) |
| Signup bonus points | Welcome bonus (50) |
| Tier promotion bonus points | Bonus on moving up a tier (100) |
| Tiers | Name, slug, minimum lifetime points, multiplier, colour, badge, free-shipping flag. Defaults: Bronze (0, 1×), Silver (500, 1.25×), Gold (1500, 1.5×), Platinum (3000, 2×). |
| Product page message, checkout messages | Storefront texts. `%s` is replaced by the number of points. |

The admin page also has a customer manager: search registered customers, see their orders with points earned and redeemed, adjust their points, and edit their name.

Storefront widgets:

| Widget | Slot target |
|---|---|
| `ProductPointsBadge`: points earned by this product | `product.price.after` |
| `LoyaltyCheckoutRedemption`: balance and a points slider at checkout | `checkout.order_summary.before_totals` |
| `CustomerAccountLoyaltyCard`: balance, tier and progress | `account.dashboard.cards` |

The widgets load their data from `GET /api/loyalty/customer-status`.

The checkout widget shows the discount for the chosen points, but in the current code the discount is not sent with the order, and no points are deducted. The tier **free shipping** flag is displayed on the account card but is not applied to shipping costs. Check both before you promise them to customers.

## Writing a new app

Apps are part of Amerta itself. `availableApps` is a fixed list in `src/amerta/apps/index.ts`, and a site's theme cannot add to it. Write a new app in Amerta (or contribute it upstream) so every site can turn it on.

1. **Create the folder** `src/amerta/apps/my-app/` with an `index.ts`:

   ```ts
   import { AmertaApp } from "../types";
   import { myEndpoint } from "./endpoints/myEndpoint";

   export const myApp: AmertaApp = {
     name: "My App",
     slug: "my-app",
     description: "What it does.",
     version: "1.0.0",
     adminNavigation: {
       label: "My App",
       path: "/admin/my-app-settings",
     },
     hooks: {
       onOrderPaid: async (order, previousOrder, payload) => {
         // react to a paid order
       },
     },
     extendConfig: (config) => ({
       ...config,
       admin: {
         ...(config.admin || {}),
         components: {
           ...(config.admin?.components || {}),
           views: {
             ...(config.admin?.components?.views || {}),
             MyAppSettingsPage: {
               Component: "@/amerta/apps/my-app/components/SettingsView#SettingsView",
               path: "/my-app-settings",
             },
           },
         },
       },
       endpoints: [...(config.endpoints || []), myEndpoint],
     }),
   };
   ```

   Always spread the existing config, as above. Other apps change the same config after yours.

2. **Register it** in `src/amerta/apps/index.ts`:

   ```ts
   export const availableApps = [googleMerchantApp, cjDropshippingApp, loyaltyApp, myApp];
   ```

   It now appears in **Apps → Settings → Active Apps**.

3. **Store settings** under your slug in the `apps` global's `appSettings`. Read them with `getAppSettings("my-app")`. The bundled settings pages read and write `/api/globals/apps` from the browser.

4. **Protect admin endpoints.** Wrap the handler in `withGuard` from `@/amerta/utilities/withGuard`; it returns 401 unless the request comes from an admin user. Endpoints exist even when the app is off, so check `activeApps` if that matters.

5. **Add storefront widgets** to the registry in `src/amerta/apps/storefront-extensions.ts`:

   ```ts
   {
     appSlug: "my-app",
     target: "product.price.after",
     Component: MyBadge,
   },
   ```

   Widgets are client components. Get data from `useEcommerce()`, `useAuth()` or your own endpoint.

6. **Regenerate** after adding admin components or changing the app list:

   ```bash
   npm run generate:importmap
   npm run generate:types
   ```

   Never edit `importMap.js` by hand. `generate:types` updates the `activeApps` options in `src/payload-types.ts`.

7. **Expose it over MCP** if needed. The `apps` global is already available to MCP clients, including `appSettings`. See [MCP](/guides/mcp.md).
