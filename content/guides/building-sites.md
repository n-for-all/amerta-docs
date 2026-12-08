---
title: Theme files
description: How a theme in src/theme overrides Amerta's pages, components, blocks and styles. The same on the Amerta platform and on a self-hosted site.
layout: docs
---

Amerta is a **skeleton**. You don't change Amerta to build a shop: everything a shop changes lives in its **theme**, the folder `src/theme`. Amerta's own files stay untouched, so every shop keeps receiving Amerta's updates.

This works the same way on the Amerta platform and on a self-hosted site. Only getting the project and getting updates differ.

## 1. Get the project

### On the Amerta platform

```bash
npm install -g @amerta-dev/cli
mkdir my-store && cd my-store
amerta dev
```

That is all. `amerta dev` signs you in, puts Amerta (at your store's version) and your store's theme in the folder, and runs the shop at `http://localhost:3000`. `src/theme` is already there: edit it, and publish with `amerta publish`. No git, `.env` or database to set up. See [Themes on the Amerta platform](/guides/amerta-platform.md).

### Self-hosted

```bash
npx create-amerta-app my-shop
cd my-shop
git remote add origin <your-repo-url>
git push -u origin main
```

`create-amerta-app` sets the new project up with Amerta's git history and an `upstream` remote that points at Amerta. That link is what lets updates merge later. It also writes a `.env` with new secrets and a database named after the project. See [Installation](/guides/installation.md).

## 2. The theme folder

Every shop keeps its theme in one folder with a fixed name:

```
src/theme/
```

There is nothing to configure: no `tsconfig.json` or other Amerta file to edit. Amerta's `tsconfig.json` already contains

```json
"@/amerta/theme/*": [
  "./src/theme/*",
  "./src/amerta/theme/*"
],
```

so every theme file is looked up in `src/theme/` first, falling back to Amerta's own `src/amerta/theme/` when the site doesn't have its own version. A site with no `src/theme/` folder (or an empty one) is an unchanged Amerta site. You add only the files you want to change.

On a self-hosted site, restart the dev server after creating `src/theme/` for the first time, so Next.js picks the folder up. With `amerta dev` the folder is there from the start.

### Using the original from inside your override

`@/amerta/parent-theme/*` always points at Amerta's own theme. Use it to wrap or extend an original instead of copying it whole:

```tsx
// src/theme/blocks/index.ts — keep every Amerta block and add your own
import AmertaBlocks from "@/amerta/parent-theme/blocks";
import { MyHeroBlock } from "./my-hero/config";

export default [MyHeroBlock, ...AmertaBlocks];
```

## 3. What a theme can override

To override something, copy the file from `src/amerta/theme/` to the **same path** under `src/theme/`, then edit the copy.

| What | Amerta file | Your override |
|---|---|---|
| **Any page or layout** | `src/amerta/theme/routes/…/page.tsx` | `src/theme/routes/…/page.tsx` |
| A component | `src/amerta/theme/components/ProductCard/index.tsx` | `src/theme/components/ProductCard/index.tsx` |
| The block list (admin) | `src/amerta/theme/blocks/index.ts` | `src/theme/blocks/index.ts` |
| The block renderer (site) | `src/amerta/theme/blocks/Blocks.tsx` | `src/theme/blocks/Blocks.tsx` |
| Site layout (header, footer, announcement bar) | `src/amerta/theme/layout.tsx` | `src/theme/layout.tsx` |
| Styles | `src/amerta/theme/css/app.scss` | `src/theme/css/app.scss` |

### Pages

Every storefront page and layout is implemented in `src/amerta/theme/routes/`, at the same path it has under `src/app/`. The file in `src/app/` is a one-line pointer:

```tsx
// src/app/(ecommerce)/[locale]/(main)/products/page.tsx  (Amerta — don't edit)
export { default, generateMetadata } from "@/amerta/theme/routes/(ecommerce)/[locale]/(main)/products/page";
```

To give a site its own shop page, copy

```
src/amerta/theme/routes/(ecommerce)/[locale]/(main)/products/page.tsx
```

to

```
src/theme/routes/(ecommerce)/[locale]/(main)/products/page.tsx
```

and edit it. The page's metadata (`generateMetadata`) and static params come from your copy too.

A few things stay in Amerta:

- **Route settings** such as `export const dynamic` and `export const revalidate` stay in the `src/app/` file, because Next.js reads them at build time from that exact file.
- **The root layout** (`src/app/layout.tsx`) is shared with the Payload admin.
- **The admin** (`src/app/(payload)`) is Payload's.

Payload's generator and CLI follow the same aliases, so overridden blocks also show up in the admin.

### Styles

Load Amerta's stylesheet, then add yours:

```scss
// src/theme/css/app.scss
@import "../../amerta/theme/css/app.scss";
@import "./my-shop.scss";
```

Amerta's components are written with Tailwind's neutral colours (`bg-white`, `text-zinc-900`, …). Tailwind v4 builds each of them from a CSS variable, so a theme can restyle every component at once by redefining those variables (`--color-white`, `--color-zinc-900`, …) instead of editing components.

### App widgets (loyalty badge, etc.)

Widgets that apps add to pages are rendered by `AppSlot`. Each one is wrapped with stable attributes, so a theme can style it without touching the app:

```scss
[data-app="loyalty"][data-app-slot="product.price.after"] > div {
  background: #262422;
  border-color: #f0983a;
}
```

### Languages

A site chooses its main language and the language of the admin's screens in `src/theme/extend.ts`:

```ts
const extension: ThemeExtension = {
  languages: { default: "ar", admin: "en" },
};
```

- `default` is served without a prefix: with `"ar"` the Arabic shop is at `/` and English at `/en`. Without it, English.
- `admin` is the language of the admin's screens, `en` or `ar`, whatever the browser asks for. Without it, English.
- Both are fixed when the shop is compiled. The file is read as text, not run, so write them as plain quoted values. `DEFAULT_LOCALE` and `ADMIN_LANGUAGE` in the environment win over the file.
- Which languages are turned on is chosen in the admin, under Settings, Localization, with no rebuild. The main language is always on.

Choose the main language when the site starts: changing it later moves every address (`/` becomes the other language).

## 4. Getting Amerta updates

### On the Amerta platform

Choose the Amerta version on your store's page in your Amerta account. The store is rebuilt with it, and the next `amerta dev` fetches the same version to your computer. Nothing to merge.

### Self-hosted

```bash
git add -A && git commit -m "Site changes"   # commit first
npm run system:upgrade
```

`system:upgrade` fetches Amerta and **merges** it into the site, then installs, builds and starts the site. Your commits and your theme are kept.

- **Files in `src/theme/`** never conflict: Amerta doesn't have them.
- **Amerta files you didn't override** update normally.
- **Files you overrode** keep your version (on the platform too). Amerta's improvements to that file **won't reach your copy** automatically. To see what changed in Amerta's original since the last upgrade:

  ```bash
  git diff ORIG_HEAD HEAD -- "src/amerta/theme/routes/(ecommerce)/[locale]/(main)/products/page.tsx"
  ```

- **Amerta files you edited directly** are merged by git; if Amerta changed the same lines, git stops with a merge conflict. If you follow this guide there are none: a site never edits `tsconfig.json`, `src/app/` or `src/amerta/`.
- **`src/payload-types.ts`** is generated. If it conflicts, take either version and run `npm run generate:types`.

## Rules that keep upgrades painless

1. **Don't edit `src/amerta/`, `src/app/` or `tsconfig.json` in a site.** Override in `src/theme/` instead. If something can't be overridden, add the hook to Amerta itself, so every site gets it.
2. **Override the smallest thing you can.** Prefer one component over a whole page. You keep receiving Amerta's updates for everything you didn't copy.
3. **Self-hosted: commit before upgrading.** Git won't merge over uncommitted changes to files Amerta also changed.
4. **Self-hosted: deploy the theme with the code.** The server runs a production build, so after uploading or pulling `src/theme/` run `npm run build` and restart the site. On the platform, `amerta publish` does this.
5. **Self-hosted: uploaded files are per project.** Media and product images live in each site's `public/` folders, not in git. Copy them when moving a site to a new server. On the platform they are in the store's own storage.
