---
title: Amerta Documentation
description: Guides and code reference for Amerta, the e-commerce skeleton built on Payload CMS and Next.js.
layout: docs
---

Amerta is an e-commerce skeleton built on **Payload CMS 3** and **Next.js 16**. Each shop gets its own look from a **theme**, the files in `src/theme`, and never edits Amerta itself. That keeps every shop able to take Amerta's updates.

## First: where does the store run?

There are two ways to run an Amerta store, and they are built differently. Pick yours before following any guide.

| | **On the Amerta platform** | **Self-hosted** |
|---|---|---|
| What it is | A store created at [amerta.io](https://amerta.io). Amerta runs the server, the database, the builds and the updates. | You run Amerta on your own server, with your own MongoDB. |
| What you work on | Only the theme, in `src/theme` | The whole project: theme, `.env`, server, updates |
| Start with | [Themes on the Amerta platform](/guides/amerta-platform.md) | [Installation](/guides/installation.md) |
| Then | [Theme files](/guides/building-sites.md) | [Configuration](/guides/configuration.md), [Theme files](/guides/building-sites.md), [Deployment](/guides/deployment.md) |
| Quick start | `npm install -g @amerta-dev/cli`, then `amerta dev` in an empty folder | `npx create-amerta-app my-store`, then `npm run dev` |

A folder made by `amerta dev` has a `.amerta-dev.json` file. If yours has one, the store is on the platform: change only `src/theme`, and ignore everything in these docs about `.env`, MongoDB, servers, deployment and `npm run system:upgrade`. [Themes on the Amerta platform](/guides/amerta-platform.md#for-ai-assistants) lists the rules.

The feature guides below (catalog, checkout, content, integrations) apply to both. Where one tells you to set something in `.env`, a store on the platform already has it set by Amerta.

The docs have two tabs:

- **Guides** explain how to build, run and update a shop.
- **Reference** is generated from the source code and lists every function, collection and type.

## Guides by topic

| Topic | Guides |
|---|---|
| Amerta platform | [Themes on the Amerta platform](/guides/amerta-platform.md) |
| Catalog | [Products](/guides/products.md), [Offers and coupons](/guides/offers-and-coupons.md) |
| Checkout | [Currencies](/guides/currencies.md), [Payments](/guides/payments.md), [Shipping and tax](/guides/shipping-and-tax.md), [Orders and emails](/guides/orders-and-emails.md), [Customers](/guides/customers.md) |
| Content | [Pages, blog and menus](/guides/content.md), [Translations](/guides/translations.md), [SEO](/guides/seo.md) |
| Integrations | [Apps](/guides/apps.md), [Analytics](/guides/analytics.md), [MCP](/guides/mcp.md) |
| Themes | [Theme files](/guides/building-sites.md) |
| Self-hosting | [Installation](/guides/installation.md), [Configuration](/guides/configuration.md), [Deployment](/guides/deployment.md), [Project structure](/guides/project-structure.md) |
| Code | [Reference](/documentation/readme.md) |

The source code is on [GitHub](https://github.com/n-for-all/amerta). Report bugs in [GitHub issues](https://github.com/n-for-all/amerta/issues). For a store on the platform, ask us from [your account](https://admin.amerta.io) or on [Discord](https://discord.gg/GMDCny785D).
