---
title: Orders and emails
description: How Amerta creates and numbers orders, what each status triggers, how guest and logged-in checkout differ, how the order-received page is secured, and which emails are sent when.
layout: docs
---

An order is created when the shopper places it at checkout. It starts as `pending`. It becomes `processing` once the payment succeeds. Status changes after that drive stock, offer usage, apps and n8n. Emails go out when a payment succeeds and when an admin sends them from the order screen.

## The order

Orders live in the `orders` collection ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/index.ts)). The main fields:

| Field | Meaning |
|---|---|
| `orderId` | Public order number, e.g. `ORD-20261117-1000`. Generated, read-only. |
| `orderedBy` | The customer. Guests get a customer record too (see below). |
| `salesChannel` | The sales channel. |
| `status` | See [Statuses](#statuses). |
| `isTest` | Placed by a test customer. Read-only. See [Payments](/guides/payments.md#test-orders-and-sandbox-mode). |
| `orderNote` | The shopper's note. |
| `items` | Product, variant, image, price, quantity, bundle choices, and `isGift` for free gifts from offers. Product name, SKU and a readable variant text are filled in on save. |
| `subtotal`, `discountTotal`, `shippingTotal`, `tax`, `total` | Amounts in the base currency. |
| `couponCode`, `appliedRules`, `rulesDiscount` | Coupon and offers used. See [Offers and coupons](/guides/offers-and-coupons.md). |
| `isFreeShipping` | Free shipping was applied. |
| `customerTotal`, `customerCurrency`, `exchangeRate` | What the shopper saw and paid. See [Currencies](/guides/currencies.md). |
| `shippingMethod`, `paymentMethod` | The chosen methods. Their names are copied to hidden fields on save. |
| `shippingTrackingNumber`, `shippingCarrier` | Filled in by staff. |
| `paidAt` | Set when the payment succeeds. |
| `address`, `billingAddress` | Copies of the addresses. They don't change if the customer edits their address book later. |

Access: admins can read every order, and customers can read their own. Only admins can create, update or delete orders through the API. The storefront creates orders through its own endpoint.

## Order numbers

Set the format in **Ecommerce → Settings → Orders** ([EcommerceSettings](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/globals/EcommerceSettings/index.ts)):

| Setting | Default | Meaning |
|---|---|---|
| Order ID Template (`orderIdTemplate`) | `ORD-{YYYY}{MM}{DD}-{COUNTER}` | Pattern for new order numbers. |
| Start Order ID From (`startOrderIdFrom`) | `1000` | Counter for the first order. |

Template variables:

| Variable | Value |
|---|---|
| `{YYYY}` | Year, e.g. `2026`. |
| `{MM}` | Month, two digits. |
| `{DD}` | Day, two digits. |
| `{COUNTER}` | Sequence number, padded to at least 4 digits. |

How the number is built ([populateOrderData](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/hooks/populateOrderData.ts)):

- The counter is the highest `orderCounter` among existing orders plus 1. With no orders, it is `startOrderIdFrom`.
- The counter does not reset each day.
- Each variable is replaced once. Use each one only once in the template.
- The date is the server's local date.

Raising `startOrderIdFrom` later has no effect once orders exist.

## Placing an order

The checkout posts to `POST /api/orders/create` ([handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/handlers/create-order.ts)). The server:

1. Loads the cart from the `cartId` cookie. An empty cart is refused.
2. Resolves the shipping and billing addresses (guest or logged in, below).
3. Recalculates shipping and tax for the address. See [Shipping and tax](/guides/shipping-and-tax.md).
4. Compares its total with the `cartTotal` the browser sent. If they differ, the order is refused with "Cart total has changed".
5. Checks the payment method is active. For a test customer, it also checks that the gateway has test credentials.
6. Checks every item. If a product is unpublished or out of stock, the order is refused and the error names the products.
7. Adds free gifts from offers as separate lines with price 0.
8. Creates the order with status `pending` and returns its ID.

The browser then starts the payment. See [The payment flow](/guides/payments.md#the-payment-flow).

### Logged-in checkout

A logged-in customer picks a saved shipping address and a billing address from their address book. The request sends their IDs. If an ID does not match a saved address, the order is refused. Customers with no saved address must add one first.

### Guest checkout

A guest sends an email and a full address. The server then:

- Refuses the order if a customer account with that email already exists: "You already have an account with us. Please log in to continue."
- Creates a customer record for the guest:
  - `email` is a placeholder, `guest_<unix time>@email.com`.
  - `contact_email` holds the real email. Emails to guests go there.
  - `hasAccount` is `"0"`, the account is marked verified, and no verification email is sent.
  - The shipping and billing addresses are saved on it.
- Links the order to that record.

Billing can be the same as shipping. If not, a billing address is required.

The **Enable Guest Checkout** setting (`enableGuestCheckout`) exists in **Ecommerce → Settings → Orders**. The default checkout and order endpoint do not read it, so guest checkout is always available unless your theme hides it.

**Allow Order Notes** (`allowOrderNotes`) shows or hides the order note field on the checkout page.

## Statuses

| Status | Meaning |
|---|---|
| `pending` | Created, not paid. Every order starts here. |
| `processing` | Paid. Set automatically when the payment succeeds. |
| `shipped` | Sent to the customer. |
| `completed` | Done. |
| `on-hold` | Paused for review. |
| `cancelled` | Cancelled. |
| `refunded` | Refunded. |

Only one change is automatic: `pending` to `processing` when a payment is saved as `success` ([saveOrderPayment](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/save-order-payment.ts)). That also sets `paidAt`. Staff set every other status in the admin.

### What status changes trigger

`processing`, `shipped` and `completed` count as **paid**. `cancelled` and `refunded` count as **cancelled**. The `afterChange` hooks ([appHooks](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/appHooks.ts), [sendToN8N](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/hooks/sendToN8N.ts)) run:

| Event | What happens |
|---|---|
| Order created | Active apps get `onOrderCreated`. |
| Order becomes paid | Stock is reduced, once. Coupon and offer usage counts go up by one. Active apps get `onOrderPaid`. n8n gets an `order.paid` event, if enabled in Integrations. |
| Order becomes cancelled | Stock is restored, if it was reduced. Usage counts go down by one. Active apps get `onOrderCancelled`. |
| Order deleted | Stock and usage are restored, if they were counted. Apps get `onOrderCancelled` unless the order was already cancelled. n8n gets an `order.deleted` event. |

A hidden `stockReduced` flag makes stock changes happen only once per direction. Moving an order between `processing`, `shipped` and `completed` does not reduce stock again.

Changing a status in the admin does **not** send an email. See [Sending emails from an order](#sending-emails-from-an-order).

### Hooks on save

`populateOrderData` runs before every create and update. It:

- Generates `orderId` and `orderCounter` (create only).
- Copies the payment and shipping method names, and the country name.
- Copies each item's product name and SKU, and builds the variant text, e.g. "Color: Red, Size: Large".
- Recalculates `subtotal` from the items, `total` as `subtotal − discountTotal + shippingTotal + tax`, and `customerTotal` as `total × exchangeRate`.

So when staff edit items, shipping or tax in the admin, the totals follow.

## The order-received page

After payment the shopper lands on:

```
/checkout/order-received/<orderKey>
```

For a locale other than the default, the path starts with the locale, e.g. `/<locale>/checkout/order-received/<orderKey>`. Without a key, the path redirects to the home page.

The page needs no login, so it works for guests. The `orderKey` protects it ([createOrderKey](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/create-order-key.ts), [signOrder](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/sign-order.ts)):

- The key is `<database id>__<orderId>:<expiry>`, encrypted with AES-256-CBC and a random IV. The key is derived from the `ENCRYPTION_SECRET` environment variable.
- It expires 30 days after it was created. An expired key shows "Invalid or Expired Link".
- The page decrypts the key and loads the order by both its database ID and its `orderId`. A key that does not decrypt returns 404.

Anyone who has the link can view the order until it expires. Changing `ENCRYPTION_SECRET` invalidates every existing link.

The page ([route](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/routes/%28ecommerce%29/%5Blocale%5D/%28main%29/checkout/order-received/%5BorderKey%5D/page.tsx), [component](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/OrderReceived/index.tsx)):

- Clears the cart.
- Shows "Payment successful" when the payment is `success` or the method is COD. Otherwise it shows "Order Placed" and polls `/api/orders/check-status?orderKey=...` every 3 seconds.
- Sends one analytics `purchase` event per order once it is paid. See [Analytics](/guides/analytics.md).

Logged-in customers also see their orders in their account. See [Customers](/guides/customers.md).

## Emails

Amerta sends transactional emails from **email templates**. Each template is tied to one event type. The template's HTML is rendered with [Nunjucks](https://mozilla.github.io/nunjucks/).

### Email templates

Edit them in **Ecommerce → Email Templates** (`email-templates`, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/EmailTemplates/index.ts)):

| Field | Meaning |
|---|---|
| `type` | Event type (list below). Unique: one template per type. |
| `subject` | Subject line. Localized. Can use variables. |
| `body` | HTML, edited with the email builder. |
| `enabled` | If off, the email is not sent. |
| `staffRecipients` | Admin users who receive it. Admin types only. |
| `bccAddress` | Comma-separated BCC addresses. Hidden for `new_order` and `cancelled_order`. |

A template must exist and be enabled, or its email is skipped. On first start, when no store exists yet, Amerta imports all 15 templates from [email-templates.json](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/data/email-templates.json). Templates that already exist are kept.

### Which emails are sent when

| Type | To | Sent when |
|---|---|---|
| `new_order` | Staff | A payment succeeds on a `pending` order. |
| `customer_processing_order` | Customer | A payment succeeds on a `pending` order. Also sent by "Resend Receipt", and by "Send Status Notification" on a `processing` order. |
| `customer_invoice` | Customer | "Resend Order Details/Invoice". |
| `customer_shipped_order` | Customer | "Send Status Notification" on a `shipped` order. |
| `customer_completed_order` | Customer | "Send Status Notification" on a `completed` order. |
| `customer_on_hold_order` | Customer | "Send Status Notification" on an `on-hold` order. |
| `customer_refunded_order` | Customer | "Send Status Notification" on a `refunded` order. |
| `cancelled_order` | Staff | "Send Status Notification" on a `cancelled` order. |
| `customer_cancelled_order` | Customer | "Send Status Notification" on a `cancelled` order. |
| `failed_order`, `customer_failed_order` | Staff, customer | Defined, but no code sends them yet. |
| `new_account` | Staff | A shopper registers an account on the storefront. |
| `customer_new_account` | Customer | A shopper registers an account on the storefront. |
| `customer_verify_email` | Customer | Payload sends the email verification link. |
| `customer_reset_password` | Customer | A customer asks to reset their password. |

Notes:

- Account emails are not sent when an admin creates the customer, or for guest customer records.
- Staff emails go to the `staffRecipients` of the template. With no recipients, the staff email is skipped.
- Customer emails go to `email` for customers with an account, and to `contact_email` for guests.
- Sending errors in order and account emails are caught. A failed email never fails a checkout.

### Sending emails from an order

The order edit screen has an actions menu ([OrderActions](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/components/Order/Actions/index.tsx)). Save the order first: the menu refuses to send while there are unsaved changes.

| Action | Sends |
|---|---|
| Send Status Notification | The email for the order's **saved** status (table above). Fails for `pending`. |
| Resend Receipt | `customer_processing_order` to the customer. No staff email. |
| Resend Order Details/Invoice | `customer_invoice`. |

The menu calls `POST /api/orders/:id/send-email` with a body of `{ "action": "send_status_email" }`, `"resend_receipt"` or `"resend_invoice"` ([handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Orders/handlers/send-email-handler.ts)). Only admins can call it. Automations such as n8n can call it after changing a status.

### Template variables

Every template gets these values ([getDefaultEmailTemplateSettings](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/getDefaultEmailTemplateSettings.ts)), mostly from **Settings → Emails**:

| Variable | Value |
|---|---|
| `url` | Site home URL. |
| `verify_url`, `reset_password_url` | Base URLs of those pages. The account emails override them with a URL that has the token. |
| `admin_user_url` | Admin users list. |
| `logo` | Email logo (media). Use `logo.url`. |
| `color` | Email theme color. |
| `fromName`, `fromEmail` | Sender. |
| `siteName`, `siteDescription` | From general settings. |
| `footerAddress`, `footerEmail`, `footerPhone` | Footer details. |
| `footerHtml` | Footer rich text, as HTML. |
| `defaultDateFormat` | The site's date format. |
| `settings` | The whole Settings global. |

Per email type:

| Types | Extra variables |
|---|---|
| Order emails | `user` (the customer), `order` (the order, with relations populated) |
| `new_account`, `customer_new_account` | `user` |
| `customer_verify_email` | `user`, `verify_url` |
| `customer_reset_password` | `user`, `reset_password_url` |

The customer is passed as `user`. Some sample templates use `customer`, `order_url` or `account_url`. These are not passed, so they render empty. Use `user` and build links from `url`.

Autoescape is on. A `date` filter formats dates with [date-fns](https://date-fns.org/) patterns, defaulting to the site's date format:

```html
<p>Hi {{ user.firstName }},</p>
<p>Order #{{ order.orderId }} from {{ order.createdAt | date("dd MMM yyyy") }}</p>
<ul>
  {% for item in order.items %}
    <li>{{ item.productName }} {{ item.variantText }} × {{ item.quantity }}</li>
  {% endfor %}
</ul>
<p>Total: {{ order.customerTotal }} {{ order.customerCurrency.code }}</p>
<p>Tracking: {{ order.shippingTrackingNumber }}</p>
```

### Email transport

All email goes through one transport ([dynamicEmailTransport](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/emails/dynamicEmailTransport.ts)). It picks the server on every send:

**SMTP enabled in Settings → Emails** (`smtpEnabled`):

- Uses `smtpHost`, `smtpPort`, `smtpUsername` and `smtpPassword`.
- Uses a secure connection when the port is 465. The "Use Secure Connection" checkbox is not read.
- The sender is `fromName` and `fromEmail` from the same tab.
- A "send test email" button appears in the SMTP section.

**SMTP disabled:**

- Uses the `EMAIL_SERVER` environment variable as a nodemailer connection URL.
- Without `EMAIL_SERVER`, it uses the local `sendmail` binary at `/usr/sbin/sendmail`.
- The sender is `EMAIL_APP_NAME` and `EMAIL_FROM` from the environment.

If sending fails, the error is logged and the send returns a failure instead of throwing, so checkout keeps working. Only the test email throws, so the admin sees the error.

### Email logs

Every send is logged in **Settings → Email Logs** (`email-logs`, [source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/EmailLogs/index.ts)), successful or not. Each log has `to`, `from`, `subject`, `html`, `bcc`, `replyTo`, `status` (`sent` or `failed`) and `error`. Only admins can see logs. Check here first when a customer says an email never arrived.

## Related guides

- [Payments](/guides/payments.md)
- [Currencies](/guides/currencies.md)
- [Shipping and tax](/guides/shipping-and-tax.md)
- [Customers](/guides/customers.md)
- [Apps](/guides/apps.md)
