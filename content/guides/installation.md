---
title: Installation
description: Create a new Amerta project, start it locally, and sign in to the admin for the first time.
layout: docs
---

> **Self-hosting only.** This page is for running Amerta on your own server. For a store on the Amerta platform (amerta.io), skip it: see [Themes on the Amerta platform](/guides/amerta-platform.md).

This guide takes you from nothing to a running shop on your machine. You create a project with `create-amerta-app`, start the development server, and create the first admin user.

## Requirements

- **Node.js.** `package.json` has no `engines` field. Amerta runs on Next.js 16 and Payload 3.75, so use a Node.js version that both support (Node.js 20.9 or later).
- **npm.** `create-amerta-app` installs dependencies with npm, and the scripts in this guide use `npm run`.
- **MongoDB.** Amerta stores its data in MongoDB through Payload's Mongoose adapter (`@payloadcms/db-mongodb`), configured in [`src/payload.config.ts`](https://github.com/n-for-all/amerta/blob/main/src/payload.config.ts). A local MongoDB server on the default port (`mongodb://localhost:27017`) works for development.
- **git.** Optional, but needed to receive Amerta updates later. Without git, the project is created as a plain copy and `npm run system:upgrade` won't work.

## Create a project

```bash
npx create-amerta-app my-shop
```

If you leave out the folder name, the tool asks for one (default `my-amerta-app`). The tool does the following, in order:

1. **Checks the folder.** It creates the folder if it doesn't exist. If it exists, it must be empty (a `.git` folder, `.DS_Store` or `Thumbs.db` is allowed). Otherwise it stops.
2. **Picks a database name.** It uses the folder name as the MongoDB database name. If you run it in the current folder (`.`) or the folder name contains characters other than letters, digits, `-` and `_`, it asks you for a database name instead.
3. **Downloads Amerta with git.** It runs `git init`, adds Amerta as a remote named `upstream`, fetches its `main` branch and creates your local `main` branch from it. Your project shares Amerta's history, which is what lets updates merge later. See [Deployment and updates](/guides/deployment.md). If git is not installed, it downloads a plain copy instead and warns you.
4. **Writes `.env`.** It copies `.env.example` to `.env` (only if `.env` doesn't exist yet) and fills in:
   - `DATABASE_URL` as `mongodb://localhost:27017/` followed by the database name,
   - `NEXT_PUBLIC_SERVER_URL` as `http://localhost:3000`,
   - random values for `PAYLOAD_SECRET`, `PAYLOAD_PUBLIC_DRAFT_SECRET`, `REVALIDATION_KEY` and `NEXT_PRIVATE_REVALIDATION_KEY`.
5. **Installs dependencies** with `npm install`.

Two options let you test against another copy of Amerta:

| Option | Default | What it does |
|---|---|---|
| `--repo <url>` | `https://github.com/n-for-all/amerta.git` | Git repository to create the project from. It also becomes the `upstream` remote. |
| `--branch <name>` | `main` | Branch of that repository to start from. |

The source is in [`amerta-publish/create-amerta-app/cli.js`](https://github.com/n-for-all/amerta/blob/main/amerta-publish/create-amerta-app/cli.js).

### Check `.env` before the first run

Open `.env` and check two things. [Configuration](/guides/configuration.md) lists every variable.

- **`ENCRYPTION_SECRET`.** Amerta uses it to sign order links (for example the order-received page). `.env.example` doesn't contain this line, so add it yourself with a long random value.
- **`REVALIDATION_KEY` and `NEXT_PRIVATE_REVALIDATION_KEY`.** Amerta sends the first and the revalidation route checks the second, so they must be equal. `create-amerta-app` generates a different random value for each. Set both to the same value.

### Push to your own repository

The project has no `origin` remote yet. Add yours:

```bash
cd my-shop
git remote add origin <your-repo-url>
git push -u origin main
```

## First run

Start MongoDB, then start the development server:

```bash
npm run dev
```

The site opens at `http://localhost:3000`.

On the first start, Amerta checks whether a store exists. If not, it sets one up and prints its progress in the terminal:

- imports the list of currencies, countries and email templates,
- creates a **Default Sales Channel** with USD as its currency,
- creates a **Default Store**,
- creates a **Color** product option with a few colors.

This runs once. When a store exists, later starts skip it. You can change the currency and the rest later in the admin. See [Currencies](/guides/currencies.md).

## Create the first admin user

The admin lives at `/admin` (`http://localhost:3000/admin`). The path comes from `PAYLOAD_ADMIN_ROUTE` and defaults to `/admin`.

When there are no users, Payload sends you to `/admin/create-first-user`. Fill in the form. The first user created always gets the `admin` role, so this account can use the whole admin.

Users created later get the `user` role by default. Only users with the `admin` role can open the admin. To give someone access, sign in as an admin and add the `admin` role to their user under **Settings → Users**.

Admin users and shop customers are separate. Customers sign up on the storefront and are stored in the Customers collection. See [Customers](/guides/customers.md).

## Add sample content (optional)

To try the shop with content, open **Imports → Sample Data** in the admin sidebar. Its tabs import sample **Products**, **Pages** and **Blogs**. The same **Imports** group also has importers for **WooCommerce** and **Shopify**.

## Useful scripts

| Script | What it does |
|---|---|
| `npm run dev` | Starts the Next.js development server (with Turbopack). |
| `npm run generate:types` | Regenerates `src/payload-types.ts` from the Payload config. Run it after you add or change fields. |
| `npm run generate:importmap` | Regenerates the admin import map (`src/app/(payload)/admin/importMap.js`). Run it after you add admin components, for example a new block. Never edit that file by hand. |
| `npm run payload` | Runs the Payload CLI. |
| `npm run lint` | Runs ESLint on `src`. `npm run lint:fix` fixes what it can. |
| `npm run stripe:webhooks` | Forwards Stripe webhooks to `localhost:3000/api/payments/stripe/webhook` with the Stripe CLI. See [Payments](/guides/payments.md). |
| `npm run build` / `npm start` | Production build and server. See [Deployment and updates](/guides/deployment.md). |

## Next steps

- [Configuration](/guides/configuration.md): environment variables and admin settings.
- [Project structure](/guides/project-structure.md): what lives where.
- [Theme files](/guides/building-sites.md): give the site its own theme.
