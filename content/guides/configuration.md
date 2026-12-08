---
title: Configuration
description: The environment variables Amerta reads and the main settings screens in the admin.
layout: docs
---

> **Self-hosting only.** This page is for running Amerta on your own server. For a store on the Amerta platform (amerta.io), skip it: see [Themes on the Amerta platform](/guides/amerta-platform.md).

Amerta has two places for configuration. **Environment variables** in `.env` hold what the server needs before it can start: the database, secrets and the site URL. **Admin settings** (Payload globals) hold everything a shop owner may change while the site runs: emails, SEO, login providers, order IDs and more.

## Environment variables

Put these in `.env` at the project root. Never commit `.env`; it is in `.gitignore`. [`.env.example`](https://github.com/n-for-all/amerta/blob/main/.env.example) is the template that `create-amerta-app` copies.

`NEXT_PUBLIC_SERVER_URL` and other `NEXT_PUBLIC_` variables are built into the site when you run `npm run build`. After you change them, build again.

### Core

| Variable | Required | What it does |
|---|---|---|
| `DATABASE_URL` | Yes | MongoDB connection string, for example `mongodb://localhost:27017/my-shop`. |
| `PAYLOAD_SECRET` | Yes | Payload's secret for signing login tokens. Amerta also derives the signature for cache-revalidation requests from it. Use a long random value. |
| `NEXT_PUBLIC_SERVER_URL` | Yes | Public URL of the site, without a trailing slash (`https://shop.example.com`). Used to build links, the admin URL, preview URLs, the sitemap and passkey origins. `npm run build` refuses to continue without it (see below). |
| `ENCRYPTION_SECRET` | Yes | Key used to sign and check order links, such as the order-received page. Not in `.env.example`; add it yourself. |
| `PAYLOAD_ADMIN_ROUTE` | No | Admin path. Default `/admin`. |
| `DEFAULT_LOCALE` | No | Default storefront language code. Default `en`. Must be one of the locales Amerta defines. See [Translations](/guides/translations.md). |
| `PORT` | No | Port the server listens on. Default `3000`. Next.js reads it when the server starts, before it loads `.env`, so set it in the shell or your process manager (`PORT=4000 npm start`). |

### Cache and preview

| Variable | Required | What it does |
|---|---|---|
| `REVALIDATION_KEY` | Yes | Key Amerta sends to its own `/next/revalidate` route after a product, page, blog category or tag changes, so the cached page is refreshed. |
| `NEXT_PRIVATE_REVALIDATION_KEY` | Yes | Key the `/next/revalidate` route accepts. **Must equal `REVALIDATION_KEY`.** |
| `PAYLOAD_PUBLIC_DRAFT_SECRET` | No | Added as the `secret` parameter to the preview links the admin builds. The preview route itself only lets in signed-in admins. |

### Email

These apply only while **Enable SMTP** is off in **Settings → General → Emails**. When SMTP is on, the admin settings are used instead.

| Variable | Required | What it does |
|---|---|---|
| `EMAIL_SERVER` | No | Nodemailer connection URL, for example `smtps://user:pass@smtp.example.com:465`. If it is empty, Amerta sends through the local `sendmail` at `/usr/sbin/sendmail`. |
| `EMAIL_FROM` | No | Sender address. |
| `EMAIL_APP_NAME` | No | Sender name shown next to the address. |

### Integrations

| Variable | Required | What it does |
|---|---|---|
| `UNSPLASH_ACCESS_KEY` | No | Unsplash API key for searching and importing stock photos in the admin media library. |
| `WEBAUTHN_RP_ID` | No | Passkey relying party ID. Used only when **Relying Party ID** is empty in the passkey settings. Without either, Amerta derives it from the request host. |
| `WEBAUTHN_RP_NAME` | No | Passkey relying party name. Used only when the passkey settings leave it empty. Default `Amerta`. |
| `MAMO_API_KEY` | No | Mamo Pay API key, used to verify live payments when the payment method has no API key of its own. See [Payments](/guides/payments.md). |

### Build and tooling

| Variable | Required | What it does |
|---|---|---|
| `ANALYZE` | No | Set to `true` to run the Next.js bundle analyzer during the build. |
| `NODE_ALLOW_SOURCE_MAPS` | No | Set to `true` to output browser and server source maps in a production build. `npm run build:local` sets it for you. |
| `NEXT_TELEMETRY_DISABLED` | No | Set to `1` to turn off Next.js telemetry. `.env.example` sets it. |

### What `npm run build` checks

`npm run build` first runs [`check-env.js`](https://github.com/n-for-all/amerta/blob/main/check-env.js) (the `prebuild` script). If `.env` is missing, or `NEXT_PUBLIC_SERVER_URL` is missing or empty, it asks for the server URL and **writes a new `.env`**. That new file contains a default `DATABASE_URL` (`mongodb://localhost:27017/amerta`), new random `PAYLOAD_SECRET` and `ENCRYPTION_SECRET` values, and fixed placeholder values for the draft and revalidation keys. It replaces the whole file, so set `NEXT_PUBLIC_SERVER_URL` before you build on a server that already has a `.env`.

## Admin settings

Settings that can change while the site runs live in Payload globals, in [`src/amerta/payload/globals`](https://github.com/n-for-all/amerta/tree/main/src/amerta/payload/globals). Everyone can read them; only admins can change them. Saving **Settings → General** or **Ecommerce → Settings** refreshes the cached pages, so changes show on the site right away.

### Settings → General

The `settings` global. Its tabs:

| Tab | What it configures |
|---|---|
| **General** | Site title, description and keywords, date format, default phone country code, favicon, Apple touch icon and Android icon. |
| **SEO** | SEO title template, default SEO title, description and image, pagination title, a site-wide **No Index** switch, and titles and descriptions for the blog page and the customer pages (login, create account, account, password recovery, email verification). See [SEO](/guides/seo.md). |
| **Emails** | Default sender address and name, SMTP server (host, port, secure connection, username, password) with a test-email button, and the logo, theme color and footer used in emails. See [Orders and emails](/guides/orders-and-emails.md). |
| **Localization** | Which of Amerta's locales are enabled on the site. See [Translations](/guides/translations.md). |
| **Notifications** | Email notifications for new product reviews: on or off, who receives them, and the message template. |
| **Authentication** | Customer sign-in providers: Google, Facebook, Apple and WebAuthn / Passkeys. Each has an enable switch and its own keys. See [Customers](/guides/customers.md). |
| **Social Media** | Twitter handle, Facebook App ID, default Open Graph type, and a WhatsApp chat button with its link. |
| **AI Settings** | Gemini model and API key used for AI content generation and translation. |
| **Google GTag** | Google Analytics 4 tag: on or off, tag ID, Consent Mode and privacy policy URL. See [Analytics](/guides/analytics.md). |
| **Manifest** | Progressive web app manifest: icon, desktop and mobile screenshots, theme and background colors, scope, language, text direction and ID. |

### Ecommerce → Settings

The `ecommerce-settings` global. Its tabs:

| Tab | What it configures |
|---|---|
| **Orders** | Guest checkout on or off, the order ID template (default `ORD-{YYYY}{MM}{DD}-{COUNTER}`), the number the counter starts from (default `1000`), and whether customers can add order notes. See [Orders and emails](/guides/orders-and-emails.md). |
| **Announcement Bar** | The bar above the header: on or off, carousel buttons, social icons, auto-rotation with direction and speed, the messages (each with an optional link) and the social links. |

### Ecommerce → Integrations

The `integrations` global. It has one tab, **n8n Automation**: an enable switch, the n8n webhook URL, an environment (`Prod` or `Dev`), a secret token, and a test button that sends a chosen order to the webhook. Setup instructions are shown on the same screen.

The admin has more globals for the header, the footer and the installed apps. See [Content](/guides/content.md) and [Apps](/guides/apps.md).
