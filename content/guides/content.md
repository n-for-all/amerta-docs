---
title: Site content
description: Build pages from blocks, set the front page, write blog posts, manage media and menus, edit the header and footer, and understand how changes reach the live site.
layout: docs
---

This guide covers the content side of an Amerta shop: everything an editor manages in the admin outside products and orders. In the admin sidebar most of it sits under **Content** (Pages, Menu, Files, Form Submissions) and **Blog** (Posts, Categories, Tags). The Header, Footer and General settings sit under **Settings**.

To change how any of this looks on the site, override the theme files described here. See [Theme files](/guides/building-sites.md).

## Pages

A page is a list of **sections**. Each section is a block: a hero, a product carousel, a text area, and so on. Editors add, reorder and remove sections in the page's **Sections** field (`layout` in code).

Source: [src/amerta/payload/collections/Pages/index.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Pages/index.ts)

### Page fields

| Field | What it does |
|---|---|
| Title | The page name. Localized. Used for the default SEO title and the slug. |
| Sections (`layout`) | The blocks that make up the page. |
| Slug | The page address, e.g. `about` for `/about`. Generated from the title. See below. |
| Is frontpage? (`isFrontPage`) | Makes this page the home page. See [The front page](#the-front-page). |
| Published on (`publishedOn`) | Set to the current time the first time the page is published, if empty. |
| SEO (`meta`) | Title, description and share image. Localized. See [SEO](/guides/seo.md). |

Every section also gets a **Hide from Frontend** checkbox (`hideOnFrontend`) in its sidebar. A hidden section stays in the page but isn't rendered. The admin shows it greyed out with "(Hidden)" next to its name.

Duplicating a page adds "(Copy)" to the title and "-copy" to the slug, clears the published date and unchecks "Is frontpage?".

### Slugs

The slug is made from the title by the slug field ([src/amerta/payload/fields/slug](https://github.com/n-for-all/amerta/tree/main/src/amerta/payload/fields/slug)). It is set when the document is created, from the default-language title. The slug is **not** localized: a page has the same slug in every language, and only the language prefix changes (`/about`, `/ar/about`). Edits made in another language never change it.

### Available blocks

Amerta's block list is [src/amerta/theme/blocks/index.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/blocks/index.ts). The Pages collection uses that list for its Sections field. Each block's fields are in `src/amerta/theme/blocks/general/<Block>/config.ts`.

| Block (slug) | What it shows |
|---|---|
| Hero (`themeShopHero`) | Image, logo with link, top title, title, subtitle, primary and secondary buttons, background colour. |
| Hero Video (`themeShopHeroVideo`) | Hero with a background video (upload or URL) or image, overlay and blur, an optional foreground video or image, and stacked text rows with font size and weight options. |
| Collection Showcase (`themeShopCollectionShowcase`) | Title, subtitle and a hand-picked set of product collections. |
| CTA Feature (`themeShopCtaFeature`) | Title and description with a left and a right image, and a background colour. |
| Grid Showcase (`themeShopGridShowcase`) | Three-part grid: a left text section with image, a centre image, and a right column with an image and a text card. |
| Media (`themeShopMediaBlock`) | A single file from Media. |
| Banner (`themeShopBanner`) | A rich-text notice in one of four styles: info, warning, error, success. |
| Code (`themeShopCode`) | A code sample in TypeScript, JavaScript or CSS. |
| Call to Action Text (`themeShopCallToActionText`) | Rich text with headings, plus a group of links. |
| Newsletter (`themeShopNewsletterBlock`) | Headline, a form from the form builder with its own title and description, and small print under the form. |
| Collection Archive (`themeShopCollectionArchive`) | Products from one collection, with a title, description, button and a limit. |
| Features (`themeShopFeaturesBlock`) | An image, a headline and a list of features (title and rich-text description). |
| Benefits Grid (`themeShopBenefitsBlock`) | A grid of items, each with a title, description and icon. |
| Blog Posts (`themeShopBlogPosts`) | Latest or featured posts, optionally from one category, with a title, description, button and a limit (default 8). |
| Contact Us (`themeShopContactUs`) | Title, image, email, phone, address, social links and a form from the form builder. |
| Content (`themeShopContentBlock`) | Rich-text columns. Each column has a width (1 to 12, full, or two thirds), an optional link and CSS classes. |
| Image (`themeShopImageBlock`) | A full-width image with a height (small, medium, large, full screen), optional parallax, and overlay text with position and darkness. |
| Spacer (`themeShopSpacerBlock`) | Vertical space, with separate sizes for tablet and mobile. |
| Integration Grid (`themeShopIntegrationGrid`) | Heading, subtext and 2 to 12 items, each with a logo, name, description and link. |

The site renders blocks with [src/amerta/theme/blocks/Blocks.tsx](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/blocks/Blocks.tsx), which maps each block slug to a component. In the current code, Media, Banner, Code and Call to Action Text have no entry in that map, so they don't render as page sections. Media, Banner and Code are also the blocks available inside blog post content.

To add or remove blocks for one site, override `blocks/index.ts` (the admin list) and `blocks/Blocks.tsx` (the renderer) in your theme. [Theme files](/guides/building-sites.md) shows how to keep Amerta's blocks and add your own.

## The front page

Check **Is frontpage?** on one page to make it the home page. It is then served at `/` (and `/ar` and so on for other languages).

- Only one page can be the front page. Saving a page with the box checked unchecks it on every other page ([ensure-unique-homepage.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Pages/hooks/ensure-unique-homepage.ts)).
- If no published page is marked as the front page, `/` returns a 404.
- The home page gets the shop's Organization and WebSite structured data. See [SEO](/guides/seo.md).
- If the front page has no SEO description, the site description from **Settings → General** is used.

## Blog

The blog has three collections, in the **Blog** group: Posts, Categories and Tags.

Source: [src/amerta/payload/collections/Blog](https://github.com/n-for-all/amerta/tree/main/src/amerta/payload/collections/Blog)

### Posts

| Field | What it does |
|---|---|
| Title | Localized. |
| Excerpt | Short summary. Localized. Used as the SEO description when the SEO description is empty. |
| Featured Post | Marks the post for "featured" lists, such as the Blog Posts block. |
| Hero image | Main image. Also the share image when the post has no SEO image. |
| Content | Rich text with headings H1 to H4, horizontal rules and three embedded blocks: Banner, Code and Media. Localized. Required. |
| Related posts | Other posts to show under this one. A post can't relate to itself. |
| Published at (`publishedAt`) | Set to the current time on first publish, if empty. |
| Authors | Admin users. Their names are copied into `populatedAuthors` when the post is read, so the site never needs access to the users collection. |
| Categories, Tags | Any number of each. |
| Slug | Same rules as page slugs. |
| SEO (`meta`) | Localized. |

Posts can be published **per language**. Their drafts use `localizeStatus`, so a post can be published in English and still be a draft in Arabic. See [Translations](/guides/translations.md) for what visitors see when a post isn't translated.

### Categories and tags

Both have a title, a rich-text description (both localized), a published date, a slug and SEO fields. Both have drafts, so they must be published to show on the site.

### Blog URLs

| Address | What it shows |
|---|---|
| `/blog` | All posts, newest first. |
| `/blog/article/<slug>` | One post. |
| `/blog/categories/<slug>` | Posts in a category. |
| `/blog/tags/<slug>` | Posts with a tag. |

`/blog/article`, `/blog/categories` and `/blog/tags` on their own redirect to `/blog`.

## Media

The **Files** collection (`media`) holds images, videos and PDFs used by pages, posts, the header and footer, and SEO. Product images live in a separate collection; see [Products](/guides/products.md).

Source: [src/amerta/payload/collections/Media.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Media.ts)

- **Fields:** title, alt text and caption. All three are localized, so each language can have its own alt text.
- **Focal point:** editors can set the focal point used when an image is cropped.
- **Sizes:** each upload is resized to `thumbnail` (300 wide), `square` (500 by 500), `small` (600), `medium` (900), `large` (1400), `xlarge` (1920) and `og` (1200 by 630, cropped from the centre). The `og` size is used for share images.
- **Storage:** files are saved in the project's `public/media` folder, not in the build folder, so a rebuild doesn't delete them. Copy this folder when you move a site to another server.
- **Stock images:** the list view has an Unsplash import. It needs an Unsplash access key in the `UNSPLASH_ACCESS_KEY` environment variable.

Any logged-in user (`authenticated` access) can upload, edit and delete files. Anyone can read them.

## Menus

A **Menu** is a named list of links. The header and footer each pick which menus to show.

Source: [src/amerta/payload/collections/Menu.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Menu.ts)

A menu has a title, a slug and up to 6 **Navigation Items**. The item list is localized: each language has its own items, so you can translate labels or show different links per language.

Each item is a link ([src/amerta/payload/fields/link/link.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/fields/link/link.ts)):

- **Internal link:** pick a page, post, blog category, product, collection or brand. The site builds the address for the current language, e.g. a product links to `/product/<slug>` or `/ar/product/<slug>`. A link to the front page goes to `/`.
- **Custom URL:** type any address. Put `{locale}` in it to insert the current language code, e.g. `/{locale}/products`. In the default language the code and its extra slash are removed, giving `/products`.
- **Label:** the text shown. Localized.
- **Open in new tab.**

## Header and footer

The header and footer are **globals** in the **Settings** group. Their configs live in the theme, so a site can override them like any theme file:

- [src/amerta/theme/blocks/common/Header/config.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/blocks/common/Header/config.ts)
- [src/amerta/theme/blocks/common/Footer/config.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/blocks/common/Footer/config.ts)

### Header

| Field | What it does |
|---|---|
| Primary Menu, Secondary Menu | Menus to show in the header. |
| Logo (Light Mode), Logo (Dark Mode) | SVG, PNG, JPEG or WebP. The light logo is also used in structured data. |
| Logo Class Name | CSS classes for the logo. |
| Enable Theme Switch | Lets visitors switch between light and dark mode. |
| Default Theme | Light, dark or system. Shown when the theme switch is on. |
| Header Button | An optional button link. |
| Class Name | CSS classes for the header. |

The header also shows the language switcher when more than one language is enabled. See [Translations](/guides/translations.md).

### Footer

| Field | What it does |
|---|---|
| Footer Title | Optional title above the logo. Localized. |
| Logo (Light Mode), Logo (Dark Mode), Logo Class Name | As in the header. |
| Footer Description | Text under the logo. Localized. |
| Footer Button | An optional button link. |
| Footer Menus | Up to 4 columns, each with a title (localized) and a menu. |
| Footer Bottom Menu | One menu for the bottom bar. |
| Footer Form | Turn on to show a form from the form builder, such as a newsletter signup, with its own title and description. |
| Social Media Links | Up to 8 links. Platforms: Facebook, Twitter, Instagram, LinkedIn, YouTube, TikTok, GitHub, Discord. These links also go into the Organization structured data. |
| Copyright Text | Localized. |
| Footer Class Name | CSS classes for the footer. |

### Forms

Newsletter, Contact Us and the footer form use Payload's form builder. Forms are under **Settings → Forms**; submissions are under **Content → Form Submissions**. Text, email, phone and URL fields get an extra localized **Placeholder**, and the confirmation message is localized.

## Drafts, publishing and preview

Pages, posts, categories and tags have drafts. Visitors only see published content.

| Collection | Autosave | Scheduled publishing | Versions kept |
|---|---|---|---|
| Pages | every 3 seconds | yes | 10 |
| Posts | every 0.5 seconds | yes | 5 |
| Categories, Tags | no | no | 5 |

Pages, posts, categories and tags also use Payload's trash: a deleted document can be restored from the trash.

**Preview button.** Pages, posts, categories and tags have a Preview button. It opens `/next/preview` with the document's address for the current language ([src/app/next/preview/route.ts](https://github.com/n-for-all/amerta/blob/main/src/app/next/preview/route.ts)). That route checks that you are logged in as an admin, then redirects to the page. `/next/exit-preview` turns Next.js draft mode off.

**Live preview.** Posts have Payload's live preview configured: the edit view can show the post at `/blog/article/<slug>` in the current language. Separately, the page route (`[slug]/page.tsx`) includes Payload's refresh-on-save listener when Next.js draft mode is on.

## How changes reach the site

The storefront layout reads the visitor's currency cookie, so storefront pages are rendered on each request. Page, post and product content is read from the database on each request. What is cached is shared data that every page needs:

| Cached data | Cache tags | Cleared when |
|---|---|---|
| Globals (Settings, Header, Footer, …), per language ([getGlobals.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/getGlobals.ts)) | `globals`, `global_<slug>`, `global_<slug>_<locale>` | Header saved (`global_header`), Footer saved (`global_footer`), Settings saved (`global_settings`), any Menu saved (`globals`) |
| Translation dictionary | `translations` | A translation is saved or deleted |

Saving **Settings → General** also revalidates every layout and the web manifest. Saving the e-commerce settings revalidates every layout.

When a page is published or unpublished, Amerta also calls `revalidatePath` for its address and expires the `pages-sitemap` tag. Posts do the same with `posts-sitemap`.

### The revalidation helpers

[src/amerta/payload/utilities/revalidate.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/revalidate.ts) has two helpers:

- **`revalidateCacheTags(tags, req)`** expires cache tags. Use it in your own hooks instead of calling `revalidateTag` directly. When the change comes from the [MCP connection](/guides/mcp.md), Next.js has already finished the request's revalidation, so the helper also calls `/next/revalidate` about half a second later with the tag list and a signature made from `PAYLOAD_SECRET`.
- **`revalidate(...)`** calls `/next/revalidate` with a collection and slug and the `REVALIDATION_KEY` environment variable. Categories, tags and products use it.

[src/app/next/revalidate/route.ts](https://github.com/n-for-all/amerta/blob/main/src/app/next/revalidate/route.ts) accepts two kinds of request:

- `?tags=...&token=...`: the signed tag list from `revalidateCacheTags`. At most 20 tags per request.
- `?collection=...&slug=...&secret=...`: expires the tag `<collection>_<slug>`. The secret must equal the `NEXT_PRIVATE_REVALIDATION_KEY` environment variable, so set it to the same value as `REVALIDATION_KEY`.

Any other request gets a 400 response.

A hook can skip revalidation by passing `context: { disableRevalidate: true }` to the Payload operation. The page, post, header and footer hooks respect it.

If you add your own cached data, give it a cache tag and expire that tag from a hook with `revalidateCacheTags`.
