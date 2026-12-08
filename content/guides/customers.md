---
title: Customers and accounts
description: How shoppers sign up, log in and manage their account, how their session is kept apart from the admin's, and how the wishlist works.
layout: docs
---

Amerta has two kinds of people who log in:

| | Collection | Who | Where they log in | Session cookie |
|---|---|---|---|---|
| **Users** | `users` | Shop staff and admins | `/admin` | `payload-token` |
| **Customers** | `customers` | Shoppers | `/login` on the storefront | `amerta-customer-token` |

They are separate collections with separate cookies. A shopper's account never gives access to the admin, and being logged into the admin does not log you into the storefront.

## Users (admins)

The `users` collection ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Users/index.ts)) is Payload's admin user collection. Each user has a `name` and `roles` (`admin` or `user`).

- Only users with the `admin` role can open the admin panel.
- The first user created gets the `admin` role automatically.
- Only admins can change roles.

Users appear in the admin under **Settings → Users**.

## Customers

The `customers` collection ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Customers/index.ts)) holds everyone who buys from the shop, with or without an account.

| Field | What it holds |
|---|---|
| `firstName`, `lastName`, `displayName` | Name |
| `email` | Login email (required) |
| `contact_email` | The email a guest typed at checkout |
| `phoneCountryCode`, `phone` | Phone number |
| `address.items` | Saved addresses |
| `groups`, `tags` | Customer groups and tags (sidebar) |
| `metafields` | Extra data stored by apps, as `namespace` + `key` + JSON `value`. The loyalty app keeps points here. |
| `hasAccount` | `Yes` for a registered customer, `No` for a guest |
| `isTestCustomer` | **Test customer**. Only admins can set it. See below. |
| `passkeys` | Registered passkeys (hidden) |

Access rules:

- Anyone can create a customer (that is how sign-up works).
- A customer can read and update only their own record. Admins can read and update all of them.
- Only admins can delete customers.
- Customers can never open the admin panel.

### Guest customers

When someone checks out as a guest, the order handler creates a customer for them with `hasAccount: "0"`, a generated `guest_…@email.com` login email, and the real address in `contact_email`. The record is marked verified and no verification email is sent. Emails for guest orders go to `contact_email`. The order screen in the admin shows a **Guest** badge for these customers.

### Test customers

Tick **Test customer** on a customer (admins only) to run test orders on the live site. Orders by this customer are paid through the payment gateway's sandbox and marked as **TEST**. Everything else (emails, loyalty, stock, n8n, tracking) runs as for a live order. Tracking events from a test customer carry test flags; see [Analytics](/guides/analytics.md).

## How the two sessions stay separate

Admins use Payload's normal login. Payload sets the `payload-token` cookie, and the `/admin` routes check for it.

Customers use their own cookie, `amerta-customer-token`:

1. **Login.** The storefront posts the email and password to `/api/customers/login`. The collection's `afterLogin` hook (and the custom `/login` endpoint) writes the JWT to `amerta-customer-token`. The cookie is `httpOnly`, `sameSite: lax`, `secure` in production, and lasts one week.
2. **Every request.** The `customers` collection has a custom auth strategy, `amerta-customer-strategy`. It reads `amerta-customer-token`, verifies it with the Payload secret, and loads the customer. Payload's own `req.user` is then the customer, with `collection: "customers"`.
3. **Who am I.** `GET /api/customers/me` reads the same cookie and returns the customer. Server components call [`getMeCustomer()`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/getMeCustomer.ts), which calls this endpoint and can redirect when there is no customer, when the customer is not verified, or when one is already logged in.
4. **Logout.** The `afterLogout` hook clears `amerta-customer-token`.
5. **Route guard.** [`src/proxy.ts`](https://github.com/n-for-all/amerta/blob/main/src/proxy.ts) sends any `/account` page (in any locale) to `/login` when there is no `amerta-customer-token`, or when the token belongs to a collection other than `customers`. `/admin` pages need a `payload-token`.

Because each side has its own cookie name, an admin and a shopper can be logged in at the same time in the same browser.

### Social login and passkeys

[`src/amerta/payload/auth`](https://github.com/n-for-all/amerta/tree/main/src/amerta/payload/auth) holds the customer login providers:

| Provider | Settings |
|---|---|
| Google | Client ID, client secret |
| Apple | Service ID (client ID), team ID, key ID, private key |
| Facebook | App ID, app secret |
| WebAuthn / Passkeys | Relying party name, relying party ID, allowed origins |

Turn each one on in the admin under **Settings → General → Authentication**. The login and sign-up forms ask `GET /api/auth/providers` which ones are enabled.

The OAuth flow:

1. `/api/auth/:provider/:locale/authenticate` redirects to the provider.
2. The provider returns to `/api/auth/:provider/callback`.
3. The callback finds the customer by email, or creates one with a random password.
4. It signs a customer JWT (7 days), sets `amerta-customer-token`, and redirects to `/account`.

Social login always logs into the `customers` collection, never `users`.

Passkeys use the endpoints under `/api/customers/webauthn/…` (`register/options`, `register/verify`, `authenticate/options`, `authenticate/verify`). A successful passkey login sets the same `amerta-customer-token` cookie.

## Sign-up, verification and password reset

The `customers` collection has Payload's email verification and forgot-password features turned on. Each email is built from an email template, so you edit the text under the email templates in the admin (see [Orders and emails](/guides/orders-and-emails.md)).

| Step | Page | API call | Email template |
|---|---|---|---|
| Sign up | `/create-account` | `POST /api/customers` | `customer_verify_email`, plus `customer_new_account` (and the admin `new_account` notice) |
| Verify | `/verify-email?token=…` | `POST /api/customers/verify/:token` | |
| Resend verification | `/resend-verification-email` | `POST /api/customers/verify` with `email` and `triggerVerification: true` | `customer_verify_email` |
| Log in | `/login` | `POST /api/customers/login` | |
| Forgot password | `/recover-password` | `POST /api/customers/forgot-password` | `customer_reset_password` |
| Reset password | `/reset-password?token=…` | `POST /api/customers/reset-password` | |
| Log out | `/logout` | `POST /api/customers/logout` | |

Links in these emails use the request's locale, for example `/ar/verify-email?token=…`.

What happens after sign-up:

1. The form creates the customer, then tries to log in.
2. If Payload answers `UnverifiedEmail`, the customer is sent to `/login` and must click the link in the verification email first.
3. Otherwise they go to `/account` (or to the `redirect` query parameter).

The new-account emails are sent only when a shopper registers. They are not sent when an admin creates the customer or when a guest customer is created at checkout.

The account pages also check verification. An unverified customer who reaches `/account` is sent back to `/login` with the message "Your account is not verified." The resend endpoint always answers with the same message, so it does not reveal which emails have accounts.

## Account pages

The account area has its own layout with a sidebar: **Dashboard**, **Account Details**, **Addresses**, **Orders** and **Log Out**.

| URL | What it shows |
|---|---|
| `/account` | Dashboard: number of orders, member since, email, app cards, recent orders |
| `/account/profile` | Profile form (name, email, phone, password). Saves with `PATCH /api/customers/:id`. |
| `/account/addresses` | Shipping and billing addresses, saved into `address.items` |
| `/account/orders` | Paged order history |
| `/account/orders/:id` | One order, loaded through `/api/orders/:id` with the customer's cookie |

Every page is implemented in Amerta's theme and has a one-line pointer in `src/app/`:

```
src/amerta/theme/routes/(ecommerce)/[locale]/(customer)/
├── (account)/account/
│   ├── layout.tsx            ← checks the customer, renders AccountSidebar
│   ├── page.tsx              ← dashboard
│   ├── profile/page.tsx
│   ├── addresses/page.tsx
│   └── orders/
│       ├── page.tsx
│       └── [id]/page.tsx
└── (public)/
    ├── login/page.tsx
    ├── logout/page.tsx
    ├── create-account/page.tsx
    ├── verify-email/page.tsx
    ├── resend-verification-email/page.tsx
    ├── recover-password/page.tsx
    └── reset-password/page.tsx
```

To change one of them for a site, copy it to the same path under `src/theme/routes/` (see [Theme files](/guides/building-sites.md)). The components they use live in `src/amerta/theme/components/` (`Account/`, `LoginForm`, `CreateAccountForm`, `ProfileForm`, `AddressManager`, `RecoverPasswordForm`, `ResetPasswordForm`) and can be overridden the same way.

The dashboard contains an `AppSlot` with the target `account.dashboard.cards`. Active apps can add cards there; the loyalty app shows the customer's points and tier. See [Apps](/guides/apps.md).

`GET /api/customers/orders` returns the logged-in customer's orders (query parameters `page`, `limit` and an optional status filter). It answers only for customers.

## Wishlist

The heart button on products (`WishlistButton`) and the wishlist menu in the header (`Wishlist`) work for both guests and customers.

- **Guests.** The wishlist lives only in the browser, in `localStorage` under the key `wishlist`.
- **Logged-in customers.** The wishlist is stored in the `wishlist` collection ([source](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Wishlist/index.ts)), one document per customer. When the header loads for a logged-in customer, any items in `localStorage` are merged into their saved wishlist and `localStorage` is cleared.

The `wishlist` collection has these fields:

| Field | What it holds |
|---|---|
| `wishlistId` | Unique id, generated when empty |
| `customer` | The customer it belongs to |
| `sessionId` | Session id for anonymous wishlists |
| `items` | `product` and `addedAt` for each saved product |

If a wishlist is updated to point at a customer who already has one, the items are merged into the existing wishlist and the duplicate is deleted. Wishlists are listed in the admin under **Ecommerce → Wishlist**.

The server functions in [`src/amerta/core/utilities/wishlist.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/wishlist.ts) (`getCustomerWishlist`, `removeWishlistItem`, `syncLocalWishlist`) read and change the logged-in customer's wishlist. Use them from your own components.

## Apps that react to customers

When a customer is created, every active app with an `onCustomerCreated` hook is called. The loyalty app uses it to give a sign-up bonus (registered customers only, not guests). See [Apps](/guides/apps.md).
