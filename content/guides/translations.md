---
title: Languages and translations
description: Enable languages, translate content and UI text, and understand how Amerta builds URLs for each language.
layout: docs
---

Amerta uses Payload's localization. There are two kinds of text to translate:

- **Content** stored in documents: page titles, post bodies, menu items, SEO fields. You translate it by switching the language in the admin and editing the document.
- **Interface text** written in the theme code: "Add to cart", "Select Language", "Related posts". You translate it in the **Translations** collection.

## Languages

### The language list

The list of languages Amerta knows is fixed in code: [src/amerta/payload/localization/locales.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/localization/locales.ts). It has 25 entries, each with a label and a code:

English (`en`), Español (`es`), Chinese (`zh`), Japanese (`ja`), Korean (`ko`), Français (`fr`), Deutsch (`de`), Italiano (`it`), Português (`pt`), Nederlands (`nl`), Russian (`ru`), Polski (`pl`), Türkçe (`tr`), Čeština (`cs`), Greek (`el`), Arabic (`ar`), Hindi (`hi`), Bahasa Indonesia (`id`), Thai (`th`), Tiếng Việt (`vi`), Bahasa Melayu (`ms`), Svenska (`sv`), Dansk (`da`), Norsk (`no`), Suomi (`fi`).

This list is passed to Payload as `localization.locales` in [src/amerta/config.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/config.ts).

### The default language

The default language comes from the `DEFAULT_LOCALE` environment variable and is `en` when it isn't set. It must be one of the codes above. The default language:

- has no prefix in URLs (`/products`, not `/en/products`),
- is where the slug of a page or post is generated,
- is the language new interface strings are created in,
- is always available in the admin, even if it isn't checked in the settings.

Pick the default language before you add content. Content entered under one default language doesn't move when you change it.

### Turning languages on

Go to **Settings → General → Localization** and check the languages under **Available Locales**. The field is filled with every language the first time it is empty, and it won't let you uncheck the last one.

The selection controls:

- **The admin language picker.** Only checked languages, plus the default language, are offered when editing ([filter-available-locales.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/hooks/filter-available-locales.ts)).
- **The storefront.** A URL with a language that isn't checked redirects to `/`. If nothing is saved yet, only the default language is served ([layout.tsx](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/routes/%28ecommerce%29/%5Blocale%5D/layout.tsx)).
- **The language switcher** in the header. It lists the checked languages and is hidden when only one is checked.
- **SEO.** `hreflang` links and the sitemap cover the checked languages. See [SEO](/guides/seo.md).

Keep the default language checked.

### Right-to-left languages

A language with `rtl: true` in the list is rendered with `dir="rtl"` on the `html` element. Arabic is the only one in the list. Amerta's components use Tailwind's `rtl:` variants to flip margins, alignment and arrows. When you write theme components, use logical classes (`ms-`, `me-`, `text-start`) or add `rtl:` variants.

## URLs for each language

The default language has no prefix. Every other language starts with its code:

| Page | Default language | Arabic |
|---|---|---|
| Home | `/` | `/ar` |
| A page | `/about` | `/ar/about` |
| A product | `/product/<slug>` | `/ar/product/<slug>` |
| A post | `/blog/article/<slug>` | `/ar/blog/article/<slug>` |

How it works:

- **The proxy** ([src/proxy.ts](https://github.com/n-for-all/amerta/blob/main/src/proxy.ts)) rewrites any address without a language code to the default language, so `/about` is served by the `[locale]` route as `/en/about`. An address that already starts with a language code is passed through. `/en/about` therefore also works; it isn't redirected.
- **`getURL(path, locale)`** in [src/amerta/payload/utilities/getURL.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/getURL.ts) builds an absolute URL from `NEXT_PUBLIC_SERVER_URL`, adding the language code unless it is the default. Use it whenever you build a link in theme code:

  ```ts
  import { getURL } from "@/amerta/utilities/getURL";

  getURL("/products", "en"); // https://shop.example/products
  getURL("/products", "ar"); // https://shop.example/ar/products
  ```

- **`getLinkUrl(link)`** in the same file turns a link field (internal document or custom URL) into an address. For internal links it adds the path for the document type from [getPathSegment.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/getPathSegment.ts): pages have none, products `/product`, posts `/blog/article`, blog categories `/blog/categories`, collections `/collections`, brands `/brands`. For custom URLs it replaces `{locale}` with the language code, or removes it in the default language.

Slugs are not localized. A page or post has one slug, generated from its default-language title, and every language uses it.

## Translating content

### Localized fields

A field with `localized: true` stores one value per language. In the admin, switch the language with the locale picker at the top of the edit view, then edit and save.

Localized fields include:

- **Pages:** title, SEO fields, and text fields inside blocks (for example the Blog Posts and Collection Archive titles).
- **Posts:** title, excerpt, content, SEO fields. Categories and tags: title and description.
- **Media:** title, alt text, caption.
- **Menus:** the whole list of navigation items, so each language has its own items and labels.
- **Footer:** title, description, menu column titles, form title and description, copyright.
- **Settings:** the SEO title template, default SEO title and description, and the per-page SEO titles and descriptions.
- **Forms:** field placeholders and the confirmation message.

Link labels are localized wherever a link field is used. Fields that are not localized, such as slugs, the post hero image, relationships, and the header's menus and logos, are shared by all languages.

### What visitors see when something isn't translated

Payload's default fallback is on, so for most content an empty field in one language shows the default-language value.

Blog posts are different. They are read with fallback off, and each language has its own published status (`localizeStatus`). When a visitor opens a post that has no title in their language:

1. In the default language, the page is a 404.
2. In any other language, the page shows the default-language post with a notice: "Content Not Available in Your Language".
3. That page is marked `noindex, follow` and its canonical URL points to the default-language post, so search engines don't index the duplicate. See [SEO](/guides/seo.md).

### AI translation

Pages, posts and products have an AI button in the edit view that translates or generates the document's localized fields. The Translations collection has a translate button in the edit view and a bulk translate button in the list view (see below). All of them use Google Gemini: set the model and API key in **Settings → General → AI Settings**.

## Translating interface text

### The Translations collection

Interface text lives in **Settings → Translations** ([src/amerta/payload/collections/Translations/index.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Translations/index.ts)). Each document has:

| Field | What it is |
|---|---|
| `key` | The text as written in the code, e.g. `Select Language`. Unique. |
| `value` | The translation. Localized: one value per language. |
| `domain` | A group name. Defaults to `default`. |

### Using translations in code

The text you write in the code is the key. Write it in the default language.

In client components, take `__` from the e-commerce context:

```tsx
"use client";
import { useEcommerce } from "@/amerta/core/providers/EcommerceProvider";

export function Example() {
  const { __ } = useEcommerce();
  return <h3>{__("Select Language")}</h3>;
}
```

In server components, create a translator for the page's language:

```tsx
import { createTranslator } from "@/amerta/core/utilities/translation";

const __ = await createTranslator(locale);
const heading = __("Related posts");
```

Both take an optional second argument, the domain: `__("Checkout", "theme")`. A lookup tries the given domain, then the `default` domain, and finally returns the key itself. So an untranslated string shows the key, which is the default-language text.

For text with values in it, translate the pattern and fill it in afterwards. Amerta uses `printf` from `fast-printf` for this:

```tsx
printf(__("%s min read"), `${minutes}`);
```

### Keys are created automatically

You don't add keys by hand. When `__()` finds no value for a key, Amerta records the key ([reportMissingTranslation.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/providers/actions/reportMissingTranslation.ts)):

- If no document with that key and domain exists, it creates one with the key as its value in the default language.
- In the browser, missing keys are queued and sent every 2 seconds, once per key per page load.
- On the server, `createTranslator` reports each missing key when it is called with a language.

So to collect the strings of a new component, add it, then open the pages that use it. The keys appear in **Settings → Translations**.

### Translating keys

1. Open **Settings → Translations**.
2. Open a key, switch to the target language with the locale picker, and fill in **Value**.
3. Save.

To translate many at once, select rows in the list and use the bulk translate button: choose the target language, review the suggested translations, and apply the ones you want.

### Caching

Each language's dictionary is loaded once and cached under the `translations` tag for up to 7 days ([translation.ts](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/translation.ts)). Saving or deleting a translation expires the tag, so changes show on the next page load. Automatically created keys don't expire it, because their value equals the key.
