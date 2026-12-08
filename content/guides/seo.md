---
title: SEO
description: How Amerta builds page titles, descriptions, share images, structured data, canonical and hreflang links, the sitemap and robots.txt.
layout: docs
---

Amerta builds search and social metadata for every storefront page. Editors control it from each document's **SEO** tab and from site-wide defaults in the settings. Developers find the logic in one file: [src/amerta/payload/utilities/generateMeta.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/generateMeta.ts).

## Where editors set SEO

### On each document

Pages, posts, blog categories, blog tags and products have an **SEO** tab or group with:

- **Meta title**
- **Meta description**
- **Meta image** (the share image), from Media
- A preview of the search result

The fields come from Payload's SEO plugin. On pages, posts and tags they are localized: each language has its own title, description and image. On blog categories they are not localized. For products see [Products](/guides/products.md).

The **Generate** buttons next to the fields fill them in from the document:

- Title: the title template from the settings applied to the meta title, or to the document title.
- Description: the meta description, or for the front page the site description, otherwise the default SEO description.
- Image: the meta image, otherwise the default SEO image.

These generators are in [src/amerta/config.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/config.ts).

### Site-wide defaults

Go to **Settings → General**.

| Tab | Field | Used for |
|---|---|---|
| General | Site Title | The `{siteName}` part of titles, and the name in structured data. |
| General | Site Description | The front page description when it has none of its own. |
| SEO | SEO Title Template | How titles are built. Default `%s \| {siteName}`: `%s` is the page title. Localized. |
| SEO | Default SEO Title | Used by the admin's Generate button when a document has no title. |
| SEO | Default SEO Description | Fallback description for every page. |
| SEO | Default SEO Image | Fallback share image. 1200 by 630 recommended. |
| SEO | Default SEO Pagination Title | Title for page 2 and later of a listing. Default `%s - Page %d`. |
| SEO | No Index | Asks search engines not to index the whole site. |
| SEO | Per-page sections (Blog Page, Products Page, Cart Page, …) | Title and description for pages that aren't documents: blog, products, collections, brands, categories, tags, product tags, cart, checkout, account pages, login and the other customer pages. Localized. |
| Social Media | Twitter Handle | Sets `twitter:creator`. Enter it without `@`. |
| Social Media | Default Open Graph Type | `website` or `article`. |

## How metadata is built

Document pages (pages, posts, products) call `generateMeta`. Fixed pages such as `/products`, `/blog` and `/cart` call `generateStaticMeta`, which takes its title and description from the per-page fields in the settings.

### Title

1. If the document has a meta title, it is used **as is**. The title template isn't applied.
2. Otherwise the template is filled with the document title (or the site title if the document has none). For page 2 and later of a listing, the pagination title is applied first.

### Description

The first one that is set:

1. The meta description.
2. The excerpt (posts and products).
3. The document's `description` or `content` field, with formatting removed, cut to 160 characters.
4. For the front page: the site description. For other documents: the default SEO description.

### Share image

The first one that is set:

1. The meta image. Amerta uses its `og` size (1200 by 630, cropped from the centre) when available, otherwise the original file.
2. For posts: the hero image. This covers posts whose meta image was only set in one language.
3. The default SEO image from the settings.

The image goes into both Open Graph and Twitter tags. The Twitter card is always `summary_large_image`.

### Open Graph type

The site's default Open Graph type, unless the page asks for another. Product pages use `product` and add price and currency tags.

## Canonical and hreflang

Every page gets a canonical URL and a set of language alternates (`generateCanonicalURL` in generateMeta.ts):

- **Canonical:** the page's own URL in the current language. An Arabic page's canonical is the Arabic URL, not the English one.
- **Alternates:** one URL per language checked in **Settings → General → Localization**, built the same way.
- **`x-default`:** the default-language URL, if the default language is checked.

Pages without their own address get the site URL as canonical and no alternates.

URLs are absolute and built from `NEXT_PUBLIC_SERVER_URL`. Set it to the public address of the shop, without a trailing slash. See [Languages and translations](/guides/translations.md) for the URL format.

## Structured data (JSON-LD)

Amerta adds JSON-LD scripts that describe the page to search engines. Helpers are at the bottom of generateMeta.ts; `jsonLdString` escapes the data so it can't break out of the script tag.

### Home page: Organization and WebSite

`organizationJSONLD` runs on the front page.

- **Organization:** `name` is the site title, `url` the site URL. `logo` is the first one set of: the header's light logo, the Android icon, the Apple touch icon, the default SEO image. `sameAs` lists the footer's social media links. `email` and `telephone` come from the footer email and phone in **Settings → General → Emails**.
- **WebSite:** the home URL for the current language, `inLanguage`, and the Organization as publisher.

### Blog posts: BlogPosting and BreadcrumbList

`articleJSONLD` runs on every post:

- `headline`: the meta title or title, up to 110 characters.
- `description`: the meta description or excerpt.
- `image`: the meta image or the hero image.
- `datePublished` (published date, or creation date), `dateModified`, `inLanguage`, `url`.
- `author`: the post's authors as Person entries. With no authors, the Organization is used.
- `publisher`: the Organization, with the header's light logo or the Android icon.

`breadcrumbJSONLD` adds Home, Blog and the post title.

### Products

Product pages add Product and BreadcrumbList data. See [Products](/guides/products.md).

### Adding structured data to your own pages

```tsx
import { breadcrumbJSONLD, jsonLdString } from "@/amerta/utilities/generateMeta";
import { getURL } from "@/amerta/utilities/getURL";

const jsonLd = breadcrumbJSONLD([
  { name: "Home", url: getURL("/", locale) },
  { name: "Stores", url: getURL("/stores", locale) },
]);

return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />;
```

## Sitemap

`/sitemap.xml` is generated by [src/app/sitemap.ts](https://github.com/n-for-all/amerta/blob/main/src/app/sitemap.ts) on every request, so it is always current.

For each checked language it lists:

| Entry | Change frequency | Priority |
|---|---|---|
| Home | daily | 1.0 |
| `/products`, `/collections`, `/blog` | daily | 0.8 |
| Published pages, except the front page | weekly | 0.7 |
| Published posts, products and collections | weekly | 0.7 |

Documents are queried in each language with fallback off, and carry their last update time. Each collection is capped at 20,000 entries per language. Brand, tag and category listings are left out on purpose.

### The generate:sitemaps script

`npm run generate:sitemaps` runs `next-sitemap` with [next-sitemap.config.cjs](https://github.com/n-for-all/amerta/blob/main/next-sitemap.config.cjs) (site URL from `NEXT_PUBLIC_SERVER_URL`, 5,000 URLs per file, robots.txt on). It is not part of `npm run build`. The routes above already serve the sitemap and robots.txt, so you don't need it.

There is also an admin-only endpoint, `POST /api/<admin-route>/settings/generate-sitemaps`, which revalidates `/sitemap.xml`.

## robots.txt

`/robots.txt` comes from [src/app/robots.ts](https://github.com/n-for-all/amerta/blob/main/src/app/robots.ts). It:

- allows everything by default, including `/api`, because product and media images are served from it,
- disallows `/admin` and the private pages: `/account`, `/cart`, `/checkout`, `/login`, `/logout`, `/create-account`, `/recover-password`, `/reset-password`, `/verify-email`, `/resend-verification-email`, each with and without a language prefix,
- points to the sitemap and sets `host` to the site URL.

The disallowed admin path is `/admin`. If you change the admin route with `PAYLOAD_ADMIN_ROUTE`, override robots.txt to match.

## noindex rules

| What | Rule | Where |
|---|---|---|
| The whole site | **Settings → General → SEO → No Index** adds `noindex` to every storefront page. Use it on staging sites. | [layout.tsx](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/routes/%28ecommerce%29/%28default%29/layout.tsx) |
| Private pages | Account, addresses, orders, profile, cart, checkout, login, logout, create account and the password and verification pages get `noindex, follow`. | `generateStaticMeta` |
| Untranslated posts | A post opened in a language it isn't translated into shows the default-language post, marked `noindex, follow`, with its canonical set to the default-language URL. | [article page](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/routes/%28ecommerce%29/%5Blocale%5D/blog/article/%5Bslug%5D/page.tsx) |
| Blog category and tag pages | Only page 1 is indexed; later pages are `noindex`. Their canonical points to `/blog`. | category and tag page routes |

## Redirects

Amerta has no redirects manager in the admin. The storefront redirects these on its own:

| Request | Goes to |
|---|---|
| `/blog/article`, `/blog/categories`, `/blog/tags` | `/blog` |
| `/product` | `/` |
| `/checkout/order-received` without an order key | `/` |
| A collection, brand or product tag that doesn't exist | `/collections`, `/brands` or `/tags` |
| A language that isn't enabled | `/` |

Each target keeps the current language prefix, except the last one. A `revalidateRedirects` hook ([revalidate-redirects.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/hooks/revalidate-redirects.ts)) that expires a `redirects` cache tag is included for a redirects collection, but nothing uses it yet.

## Changing SEO behaviour in a site

Every storefront route, including its `generateMetadata`, lives in the theme. To change metadata for one page type, override that route in `src/theme/routes/` and edit its `generateMetadata`. `src/app/sitemap.ts` and `src/app/robots.ts` are not theme files. See [Theme files](/guides/building-sites.md).
