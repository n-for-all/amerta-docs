---
title: Project structure
description: What each folder in an Amerta project is for, and which parts a site should never edit.
layout: docs
---

> **Self-hosting only.** This page is for running Amerta on your own server. For a store on the Amerta platform (amerta.io), skip it: see [Themes on the Amerta platform](/guides/amerta-platform.md).

An Amerta project has three kinds of code:

- **Amerta itself**, in `src/amerta/`. Shared by every site and updated with `npm run system:upgrade`.
- **Next.js and Payload wiring**, in `src/app/` and a few root files. Mostly thin files that point into `src/amerta/`.
- **Your site**, in `src/theme/`. The only folder a site should change.

## Top level

```
my-shop/
├── src/
│   ├── amerta/            Amerta's code (don't edit)
│   ├── app/               Next.js routes (don't edit)
│   ├── theme/             your site's theme (create it; yours to edit)
│   ├── migrations/        Payload migrations
│   ├── payload.config.ts  Payload config
│   ├── payload-types.ts   generated types
│   └── proxy.ts           request proxy (admin and account guards, locales)
├── public/                static files and uploaded media
├── .env                   your environment variables (not in git)
├── .env.example           template for .env
├── check-env.js           runs before npm run build
├── next.config.js
├── next-sitemap.config.cjs
├── tsconfig.json          path aliases, including the theme lookup
└── package.json
```

## `src/amerta/`

All of Amerta's own code. It has four parts.

### `src/amerta/payload/` (the backend)

Everything Payload needs: the data model and the server logic. Imported as `@/amerta/...`.

| Folder | What it holds |
|---|---|
| `collections/` | Products, orders, customers, carts, coupons, cart rules, shipping, tax rates, currencies, countries, pages, blog, menus, media, email templates and more. |
| `globals/` | Admin settings: Settings, EcommerceSettings, Integrations. See [Configuration](/guides/configuration.md). |
| `payments/` | Payment gateways. See [Payments](/guides/payments.md). |
| `auth/` | Customer sign-in providers (Google, Facebook, Apple, passkeys). |
| `localization/` | The list of supported locales and the default locale. |
| `fields/`, `hooks/`, `access/` | Shared field definitions, hooks and access rules. |
| `components/` | Custom admin screens: dashboard, imports, order view and others. |
| `search/`, `stats/` | Site search and dashboard statistics. |
| `utilities/` | Helpers: URLs, emails, cache revalidation and more. |

[`src/amerta/config.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/config.ts) exports `withAmerta()`. It adds all of Amerta's collections, globals, plugins, admin views and endpoints to the Payload config, then lets each app change the config.

### `src/amerta/core/` (shop logic)

Code shared by the storefront and the backend. Imported as `@/amerta/core/...`.

- `utilities/`: cart, subtotal, discount, shipping and tax calculations, price formatting, order signing and other helpers.
- `providers/`: the storefront's ecommerce context and its server actions.
- `data/`: seed data (currencies, countries, email templates) and the sample products, pages and posts used by the admin importers.
- `types/`: shared types.

### `src/amerta/apps/` (apps)

Optional features that plug into Amerta: Google Merchant, CJ Dropshipping and Loyalty. Each app can add admin links, react to order and customer events, render widgets in storefront slots, and change the Payload config. The list of apps is in [`src/amerta/apps/index.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/index.ts). See [Apps](/guides/apps.md).

### `src/amerta/theme/` (the default storefront)

The storefront that every site starts with. Imported as `@/amerta/theme/...`.

| Folder | What it holds |
|---|---|
| `routes/` | The real code of every storefront page and layout, at the same path as in `src/app/`. |
| `components/` | Storefront components (product card, cart, checkout and so on). |
| `blocks/` | Page-builder blocks: the list shown in the admin and the renderer on the site. |
| `ui/` | Small UI parts: buttons, inputs, dialogs, tabs. |
| `css/` | Styles. `app.scss` is the entry file. |
| `layout.tsx` | Site layout: header, footer, announcement bar. |
| `admin/` | Logo and icon shown in the admin. |
| `assets/` | Images used by the theme. |

## `src/theme/` (your site)

Your site's theme. It doesn't exist in a new project; you create it. Any file here with the same path as a file in `src/amerta/theme/` replaces Amerta's version. Everything else falls back to Amerta. This works through the `@/amerta/theme/*` alias in `tsconfig.json`, which looks in `src/theme/` first.

[Theme files](/guides/building-sites.md) explains how to override pages, components, blocks and styles.

## `src/app/` (routes)

Next.js App Router routes. The folders in brackets are route groups; they don't appear in the URL.

| Path | What it is |
|---|---|
| `layout.tsx` | Root layout, shared by the storefront and the admin. |
| `(payload)/admin/` | The Payload admin. `importMap.js` in it is generated by `npm run generate:importmap`. |
| `(payload)/api/` | Payload's REST API (`/api/...`). |
| `(ecommerce)/(default)/` | The home page at `/`. |
| `(ecommerce)/[locale]/` | Storefront pages under a language prefix, for example `/ar/products`. |
| `(ecommerce)/[locale]/(main)/` | Shop pages: products, product, collections, brands, tags, cart, checkout, and content pages by slug. |
| `(ecommerce)/[locale]/(customer)/(public)/` | Login, create account, password recovery and reset, email verification, logout. |
| `(ecommerce)/[locale]/(customer)/(account)/` | The customer account: profile, addresses, orders. |
| `(ecommerce)/[locale]/blog/` | Blog articles, categories and tags. |
| `next/` | Helper routes: `preview`, `exit-preview` and `revalidate`. |
| `sitemap.ts`, `robots.ts`, `manifest.ts` | Generated `sitemap.xml`, `robots.txt` and web app manifest. |

Each storefront `page.tsx` and `layout.tsx` under `(ecommerce)` is a one-line pointer to the same path under `src/amerta/theme/routes/`, so a theme can override it.

## Other files

- [`src/payload.config.ts`](https://github.com/n-for-all/amerta/blob/main/src/payload.config.ts): the Payload config. It sets the admin route, the secret, the MongoDB adapter and the MCP plugin, and wraps everything in `withAmerta()`. See [MCP](/guides/mcp.md).
- `src/payload-types.ts`: TypeScript types for every collection and global. Generated by `npm run generate:types`; don't edit it.
- `src/proxy.ts`: runs before each request. It sends visitors without an admin session to the admin login, sends visitors without a customer session from `/account` to the storefront login, and handles the language prefix.
- `public/`: static files. Uploaded media are stored in `public/media` and product images in `public/products`. Only `public/assets/` is in git; uploads are not.

## What a site should never edit

Leave these as they are, so `npm run system:upgrade` merges without conflicts:

- `src/amerta/`
- `src/app/`
- `tsconfig.json`
- `src/app/(payload)/admin/importMap.js` (regenerate it with `npm run generate:importmap` instead)
- `src/payload-types.ts` (regenerate it with `npm run generate:types` instead)

Put site changes in `src/theme/`. If something can't be overridden from there, add the hook to Amerta itself, so every site gets it. See [Deployment and updates](/guides/deployment.md) for how upgrades merge.
