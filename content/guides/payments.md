---
title: Payments
description: The payment gateways Amerta ships with, their settings and test modes, the webhook and callback URLs, the checkout payment flow, and how to add a new gateway.
layout: docs
---

Amerta takes payments through **payment adapters**. An adapter is a TypeScript object that talks to one gateway. In the admin, you create a **payment method** for each adapter you want to offer. The method holds the gateway's keys and settings.

Amerta ships with three adapters ([registry](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/index.ts)):

| Adapter | Slug | How the shopper pays |
|---|---|---|
| Credit Card (Stripe) | `stripe` | Card form (Stripe Payment Element) on the checkout page. |
| Cash on Delivery | `cod` | Nothing to pay online. |
| Mamo Pay | `mamo-pay` | Redirect to a Mamo Pay payment link. |

## Payment methods

Create methods in **Ecommerce → Payment Methods** (`payment-method` collection, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/index.ts)).

| Field | Meaning |
|---|---|
| `name` | Internal name. |
| `label` | Name shown at checkout. Localized. |
| `type` | The adapter (`stripe`, `cod`, `mamo-pay`). Unique: one method per adapter. |
| Adapter settings group | Appears when you pick a `type`, e.g. `stripeSettings`, `codSettings`, `mamoPaySettings`. |
| `salesChannels` | Channels where the method is offered. Required. |
| `currencies` | Currencies the gateway can charge in. Only currencies of the selected channels are listed. |
| `description` | Internal note. |
| `publicDescription` | Text shown under the method at checkout. Localized. |
| `active` | Turns the method on or off. |
| `order` | Sort position. Applied by `/api/payment-method/get`. |
| `icons` | Images shown with the method. |

The checkout page lists the active methods of the default sales channel ([getCheckoutData](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-checkout-data.ts)).

`currencies` matters. If the shopper's currency is not in the list, the amount is converted to the **first** currency in the list. A method with an empty list cannot take payments. See [Currencies](/guides/currencies.md).

## Stripe

Settings (`stripeSettings`, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/gateway/stripe.ts)):

| Field | Meaning |
|---|---|
| `publishableKey` | Live publishable key. Required. |
| `secretKey` | Live secret key. Required. |
| `webhookId`, `webhookSecret` | Filled in automatically when the webhook is created. |
| `testPublishableKey`, `testSecretKey` | Test keys. Used only for test orders. |
| `testWebhookId`, `testWebhookSecret` | Read-only. Filled in automatically. |

**Webhooks are created for you.** When you save the method, Amerta registers a webhook endpoint in your Stripe account:

```
<NEXT_PUBLIC_SERVER_URL>/api/payments/stripe/webhook/
```

It subscribes to `payment_intent.succeeded`, `payment_intent.payment_failed` and `charge.refunded`.

- The live webhook is created when `secretKey` is set, does not start with `sk_test_`, and no `webhookId`/`webhookSecret` is stored yet.
- The test webhook is created when `testSecretKey` is set and no test webhook is stored yet. If this fails (for example, Stripe refuses a localhost URL), the error is logged and the save still succeeds.
- To create a webhook again, clear its stored ID and secret and save.

Set `NEXT_PUBLIC_SERVER_URL` to the public URL of the site before you save. Otherwise Stripe gets a wrong URL.

**What the webhook does.** It verifies the `stripe-signature` header with the live secret first, then the test secret. Only `payment_intent.succeeded` is acted on. Failed payments and refunds are acknowledged but do not change anything. For a succeeded intent, it:

1. Reads the order ID from the intent's `metadata.orderId`.
2. Rejects a test-mode payment for an order that is not a test order.
3. Converts the paid amount to the base currency. Zero-decimal currencies such as JPY are not divided by 100.
4. Skips the event if a payment with the same transaction ID already exists.
5. Saves the payment as `success`. This moves the order to `processing`. See [The payment flow](#the-payment-flow).

## Cash on Delivery

Settings (`codSettings`, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/gateway/cod.ts)):

| Field | Meaning |
|---|---|
| `instructions` | Text meant for the Thank You page. The default storefront does not display it yet. |

COD has no webhook and no external calls. When the shopper confirms the order, the adapter saves a payment with status `success` and a transaction ID like `cod-1731840000000`. The order moves to `processing` at once.

## Mamo Pay

Settings (`mamoPaySettings`, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/gateway/mamo.ts)):

| Field | Meaning |
|---|---|
| `liveApiKey` | Live API key. |
| `testApiKey` | Sandbox API key. |
| `testMode` | "Enable Sandbox Mode". Sends **every** order to the sandbox. |
| `webhookId`, `testWebhookId` | Hidden. Filled in automatically. |

The adapter uses these API base URLs:

- Live: `https://business.mamopay.com/manage_api/v1`
- Sandbox: `https://sandbox.dev.business.mamopay.com/manage_api/v1`

**Webhooks are created for you.** On save, Amerta registers this URL with every environment that has a key and no stored webhook ID:

```
<NEXT_PUBLIC_SERVER_URL>/api/payments/mamo-pay/webhook
```

It subscribes to `charge.succeeded` and `charge.failed`. If registration fails, the error is logged and the save still succeeds.

**Payment.** On confirm, the adapter creates a Mamo payment link for the order and sends the shopper there. The link's return URL is the callback:

```
<NEXT_PUBLIC_SERVER_URL>/api/payments/action/<locale>/<order id>/callback
```

**Callback.** Mamo sends the shopper back with `transactionId` or `chargeUID` in the query string. The adapter fetches that charge from the Mamo API. The status in the URL is ignored. It saves the payment as `success` if the charge is `captured`, otherwise as `failed`. Then the shopper goes to the order-received page.

**Webhook.** The webhook ignores events whose status is not `captured`. For captured events, it finds the order from `custom_data.orderId`, by order number or database ID. It does not trust the request body. It fetches the charge from the Mamo API and checks that the charge is captured and belongs to that order. Then it converts the amount to the base currency, skips duplicates, and saves the payment.

## Test orders and sandbox mode

Mark a customer as **Test customer** (`isTestCustomer` on the customer, admins only) to test payments on a live shop:

- Their orders get `isTest: true` and show as "TEST order" in the admin.
- The order is only accepted if the chosen gateway has test credentials. Each adapter decides this with `isTestModeConfigured`:
  - Stripe: both `testSecretKey` and `testPublishableKey` are set.
  - Mamo Pay: `testApiKey` is set.
  - COD: always, because no money moves.
- At checkout, a logged-in test customer only sees the methods that pass this check.
- Stripe uses the test keys for these orders. Mamo Pay uses the sandbox.
- Everything else runs as for a live order: emails, stock, apps, n8n.

Test mode is decided on the server from the order, or from the logged-in customer before the order exists ([isTestPayment](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/index.ts)). The client cannot switch it on.

Delete a test order to revert it. Stock and offer usage are restored. See [Orders and emails](/guides/orders-and-emails.md).

## The payment flow

```
Checkout page
  │ POST /api/orders/create          → order saved with status "pending"
  ▼
Gateway component (browser)
  │ POST /api/payment-method/confirm → adapter.confirm()
  ▼
COD:    payment saved as success     → redirect to order-received page
Stripe: stripe.confirmPayment()      → Stripe redirects to order-received page
                                       Stripe webhook saves the payment
Mamo:   redirect to Mamo payment link → callback saves the payment
                                       → redirect to order-received page
  ▼
Order-received page
  │ GET /api/orders/check-status every 3 s until paid
```

Step by step:

1. **Create the order.** The checkout form posts to `/api/orders/create`. The server recalculates the cart, shipping and tax, checks stock, and creates the order with status `pending`. See [Orders and emails](/guides/orders-and-emails.md).
2. **Confirm.** The browser calls the gateway component's `confirm(orderId)`. Each component calls `POST /api/payment-method/confirm` with `orderId` and `locale` ([handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/PaymentMethods/handlers/execute-payment-method-confirm.ts)). The handler works out the amount and currency, builds a signed order-received URL, and calls the adapter's `confirm()`. It returns `redirectTo`.
3. **Pay.** Stripe updates its payment intent with the order ID through `/api/payment-method/action` (`updatePaymentIntent`), then runs `stripe.confirmPayment` with `redirectTo` as the return URL. Mamo and COD send the browser to `redirectTo`.
4. **Record the payment.** A webhook, callback or the COD adapter calls `saveOrderPayment` ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/save-order-payment.ts)). It creates or updates the one `payments` record of the order. If the status is `success` and the order is `pending`, it sets the order to `processing`, sets `paidAt`, and sends the new-order emails.
5. **Show the result.** The order-received page reads the order and its payment. Until the payment is `success`, it polls `/api/orders/check-status?orderKey=...` every 3 seconds. COD orders show as confirmed at once.

## Endpoints

| Method and path | Purpose |
|---|---|
| `GET /api/payment-method/get` | Active methods of the default sales channel. |
| `POST /api/payment-method/action` | Runs an adapter action (`executeAction`). Body: `paymentMethodId`, `action`, `amount`, `currencyCode`, and optionally `orderId`, `paymentIntentId`, `redirectTo`. |
| `POST /api/payment-method/confirm` | Runs the adapter's `confirm()` for an order. Body: `orderId`, `locale`. |
| `GET /api/payments/action/:locale/:orderId/callback` | Return URL for redirect gateways. Runs the adapter's `callback()`, then redirects to the order-received page. If the order is missing, it redirects to `/checkout/error`. |
| `POST /api/payments/:name/webhook` | Runs the adapter's `handleWebhook()`. `:name` is the adapter slug. Returns 404 for an unknown slug, and 501 if the adapter has no webhook handler. |
| `GET /api/orders/check-status?orderKey=...` | Returns `isPaid`, `paymentAmount`, `paymentStatus` for a signed order key. |

Actions supported by the shipped adapters:

| Adapter | Actions |
|---|---|
| Stripe | `getClientSettings` (returns the publishable key), `createPaymentIntent`, `updatePaymentIntent` (both return `clientSecret`) |
| Mamo Pay | `getClientSettings` (returns `isTestMode`), `createPaymentLink` |
| COD | none |

## The Payments collection

Each order has at most one record in **Payments** (`payments`, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Payment/index.ts)). Only admins can read it. It cannot be created from the admin or the REST API.

| Field | Meaning |
|---|---|
| `order` | The order. |
| `amount`, `currency` | Amount paid and its currency. |
| `amountInDefaultCurrency`, `defaultCurrency` | The order total in the channel's base currency. |
| `status` | `pending`, `success`, `failed` or `refunded`. |
| `gateway` | Adapter slug. |
| `paymentMethod` | The payment method used. |
| `transactionId` | The gateway's ID. Used to skip duplicate webhooks. |
| `rawResponse` | The gateway's response, as JSON. |
| `salesChannel` | The order's channel. |

## Adding a gateway

A gateway has two parts: a server adapter and a checkout component.

### 1. The adapter

An adapter implements `PaymentAdapter` ([types](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/types/index.d.ts)):

```ts
export interface PaymentAdapter {
  slug: string;              // stored in payment-method.type, used in the webhook URL
  label: string;             // shown in the admin "type" dropdown
  settingsFields: Field[];   // Payload fields, stored in the "<camelSlug>Settings" group

  // Runs in the payment method's beforeChange hook. Mutate data.<camelSlug>Settings here,
  // e.g. to register a webhook and store its ID.
  onSaveSettings: (args: { data; operation; originalDoc?; req }) => Promise<any>;

  // Any action the checkout needs before the order exists (client keys, intents...).
  executeAction: (
    actionName: string,
    actionData: { amount: number; currencyCode?: string; [key: string]: any },
    method: PaymentMethod,
    context?: { isTest: boolean },
  ) => Promise<any>;

  // Called by /api/payment-method/confirm once the order exists.
  // Return the URL the shopper should go to next.
  confirm: (
    amount: number,
    currency: Currency,
    orderNumber: string,
    redirectUrl: string,   // signed order-received URL
    locale: string,
    order: Order,
  ) => Promise<{ success: boolean; redirectUrl: string }>;

  isTestModeConfigured?: (method: PaymentMethod) => boolean;  // required for test orders
  handleWebhook?: (req: PayloadRequest) => Promise<Response>; // POST /api/payments/<slug>/webhook
  callback?: (req: PayloadRequest, order: Order) => Promise<any>; // GET .../callback
}
```

To record a payment, call `saveOrderPayment` from `confirm`, `handleWebhook` or `callback`:

```ts
import { saveOrderPayment } from "@/amerta/core/utilities/save-order-payment";

await saveOrderPayment({
  orderId: order.id,
  paymentMethodId: method.id,
  gateway: "my-gateway",
  transactionId,
  amount,
  currency,            // currency ID
  status: "success",   // "pending" | "success" | "failed" | "refunded"
  rawResponse,
});
```

Guidelines taken from the shipped adapters:

- In webhooks, verify the event with the gateway: check a signature (Stripe) or fetch the charge from the gateway API (Mamo). Never trust the request body.
- Check for an existing payment with the same `transactionId` before saving.
- Use sandbox credentials when `context.isTest` or `order.isTest` is true.
- Don't throw from `onSaveSettings` when a remote call fails. Log it, so the admin can still save.

### 2. Register the adapter

Add it to `PAYMENT_ADAPTERS` in [src/amerta/payload/payments/index.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/payments/index.ts):

```ts
export const PAYMENT_ADAPTERS: PaymentAdapter[] = [StripeAdapter, CODAdapter, MamoPayAdapter, MyGatewayAdapter];
```

The payment method collection builds its `type` options and settings groups from this list. Settings add fields to the database schema, so regenerate types and the import map afterwards (`npm run generate:types`, `npm run generate:importmap`).

### 3. The checkout component

The checkout renders a component per adapter slug in [PaymentMethodRenderer](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/PaymentMethodRenderer.tsx). The component gets `PaymentGatewayProps` (`method`, `amount`, `currencyCode`, `locale`, `onError`, `onValid`, `paymentRef`). It must expose a `PaymentHandle` through `useImperativeHandle`:

```tsx
useImperativeHandle(paymentRef, () => ({
  validate: async () => true,            // called before the order is created
  confirm: async (orderId: string) => {  // called after the order is created
    const { error, redirectTo } = await confirmPayment(orderId, locale);
    if (error || !redirectTo) throw new Error(error || "Payment failed");
    window.location.href = redirectTo;
    return new Promise(() => {});
  },
}));
```

[CODPayment.tsx](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/CODPayment.tsx) and [MamoPayment.tsx](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/Payment/gateways/MamoPayment.tsx) are short examples to copy.

The renderer is a theme file, so a client site can override it from `src/theme/` (see [Theme files](/guides/building-sites.md)). The adapter list in `src/amerta/payload/payments/index.ts` is not part of the theme. A new adapter has to be added there, so consider contributing it to Amerta instead of keeping a site-only change.

## Related guides

- [Currencies](/guides/currencies.md)
- [Orders and emails](/guides/orders-and-emails.md)
- [Customers](/guides/customers.md)
