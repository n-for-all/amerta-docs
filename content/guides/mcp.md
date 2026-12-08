---
title: MCP
description: Connect AI assistants to a shop through Payload's MCP plugin, control what each API key may do, and use Amerta's custom tools.
layout: docs
---

Amerta includes Payload's MCP plugin (`@payloadcms/plugin-mcp`). It lets an MCP client, such as Claude or another AI assistant, read and change the shop's content through tools: find products, update a page, upload an image, fix a typo across a blog post. Each client connects with an API key, and each key has its own list of allowed tools.

The plugin is set up in [`src/payload.config.ts`](https://github.com/n-for-all/amerta/blob/main/src/payload.config.ts).

## What is exposed

No collection can be deleted over MCP. Payment methods and the **Integrations** global (which holds API keys and secrets) are not exposed at all.

### Collections

| Collection | find | create | update | Notes |
|---|---|---|---|---|
| `products` | ✓ | ✓ | ✓ | Images go in `images` (ids from `product-media`). Set `_status: "published"` to publish. |
| `product-media` | ✓ | | ✓ | Upload new files with `uploadMedia` |
| `collections` | ✓ | ✓ | ✓ | Shop categories |
| `product-brands` | ✓ | ✓ | ✓ | |
| `product-tags` | ✓ | ✓ | ✓ | |
| `product-options` | ✓ | ✓ | ✓ | Variant options (size, weight…) |
| `product-reviews` | ✓ | ✓ | ✓ | |
| `pages` | ✓ | ✓ | ✓ | |
| `posts` | ✓ | ✓ | ✓ | Blog posts. Set `_status: "published"` to publish. |
| `categories` | ✓ | ✓ | ✓ | Blog categories |
| `tags` | ✓ | ✓ | ✓ | Blog tags |
| `media` | ✓ | | ✓ | Site and blog media. Upload new files with `uploadMedia`. |
| `menu` | ✓ | ✓ | ✓ | |
| `translations` | ✓ | ✓ | ✓ | |
| `email-templates` | ✓ | | ✓ | |
| `orders` | ✓ | | ✓ | |
| `customers` | ✓ | | ✓ | |
| `coupons` | ✓ | ✓ | ✓ | |
| `cart-rules` | ✓ | ✓ | ✓ | Offers |
| `shipping` | ✓ | ✓ | ✓ | |
| `currency` | ✓ | | ✓ | |
| `country` | ✓ | | ✓ | |
| `tax-rate` | ✓ | ✓ | ✓ | |
| `sales-channel` | ✓ | | | |

### Globals

Each of these can be read and updated: `settings`, `ecommerce-settings`, `header`, `footer`, and `apps` (active apps in `activeApps` and their settings in `appSettings`, for example the loyalty program).

The plugin names its tools after the operation and the slug, for example `findProducts`, `createPosts`, `updateCartRules`, `findSettings` or `updateEcommerceSettings`.

## Custom tools

The plugin's built-in tools can't upload files or edit block layouts, so Amerta adds three tools of its own.

Custom tools don't receive the API key's user, so they run with `overrideAccess: true`. The authorization is the tool's checkbox on the API key, which the plugin checks before the tool runs. Give these tools only to keys you trust with full write access to the affected collections.

### uploadMedia

Uploads an image, video or PDF into `media` (site and blog) or `product-media` (product images) and returns the new document's id.

| Parameter | Required | Description |
|---|---|---|
| `collection` | yes | `media` or `product-media` |
| `url` | one of `url` / `base64` | Public `https` URL of the file |
| `base64` | one of `url` / `base64` | File contents, base64-encoded. A `data:` URL prefix is allowed. Use it for files that exist only on the caller's machine. |
| `mimeType` | no | Content type for base64 uploads. Detected from the file for PNG, JPEG, GIF, WebP, AVIF and PDF. |
| `filename` | for base64 | File name, e.g. `blue-shirt.jpg` |
| `replaceId` | no | Id of an existing document whose file should be replaced. The id stays the same, so every product, page or post using it shows the new file. |
| `alt` | no | Alt text |
| `title` | no | Title |

Rules:

- Pass exactly one of `url` and `base64`.
- Maximum size is 25 MB.
- Only `image/…`, `video/…` and `application/pdf` are accepted.
- URLs must be `https` and must not point at `localhost` or a private network address.
- For base64 uploads, a declared `mimeType` that doesn't match the file's real type is rejected.

The result is JSON with `id`, `collection`, `replaced`, `filename`, `url` and `alt`.

### updateLayout

Replaces the blocks `layout` of a page, post or product. The built-in update tools can't accept block fields, so use this one for layouts and the normal update tools for every other field.

| Parameter | Required | Description |
|---|---|---|
| `collection` | yes | `pages`, `posts` or `products` |
| `id` | yes | Document id |
| `layout` | yes | The full list of blocks. Each has a `blockType`; relationship and upload fields take ids. |
| `locale` | no | Locale for localized fields inside the blocks, e.g. `en` or `ar`. Default: the default locale. |
| `publish` | no | `true` saves and publishes. Otherwise it is saved as a draft. |

Payload still validates every block on save. The result lists the saved block types and the document's `_status`.

### replaceText

Finds and replaces exact text in one locale of a page, post or product, without sending the whole document back.

| Parameter | Required | Description |
|---|---|---|
| `collection` | yes | `pages`, `posts` or `products` |
| `id` | yes | Document id |
| `locale` | yes | Locale to edit, e.g. `en` or `ar` |
| `replacements` | yes | List of `find` / `replace` pairs. `find` can't be empty. Applied in order, to every occurrence. |
| `dryRun` | no | `true` only counts the matches and saves nothing |

What it searches:

- every text node, at any depth, in the rich text fields `content` and `description`;
- `excerpt`;
- the SEO `meta.title` and `meta.description`.

Matching is exact and case-sensitive. The locale is read without fallback, so only text that really exists in that locale is changed. The document is saved only when at least one replacement matched and `dryRun` is not set. The slug is kept as it is.

The result is JSON with `saved` and, for each replacement, the `find` text and its `count`.

## Creating an API key

API keys live in the `payload-mcp-api-keys` collection, in the **MCP** group of the admin sidebar.

1. Open the API keys collection and create a new key.
2. Pick the **user** the key belongs to (an admin user from `users`).
3. Give it a **label** and a **description** so you know what it is for.
4. Turn on **Enable API Key** and copy the generated key.
5. In the sidebar, tick the permissions this key needs. There is one section per collection with **find**, **create** and **update** (only the operations exposed above appear), one per global with **find** and **update**, and a **Tools** section with `uploadMedia`, `updateLayout` and `replaceText`.
6. Save.

Collection and global permissions start **off** on a new key. The custom tools start **on**. A tool the key doesn't allow is not offered to the client at all. You can change permissions at any time; the next request uses the new settings.

Use one key per client or person, and allow only what it needs. A content writer's key might allow `find` and `update` on `posts` and `pages`, plus `replaceText`, and nothing on `orders` or `customers`.

## Connecting a client

The MCP endpoint is:

```
https://your-shop.com/api/mcp
```

It accepts `POST` requests (streamable HTTP). A `GET` request always answers "Method not allowed"; that is expected. The client sends the key as a bearer token:

```
Authorization: Bearer YOUR_API_KEY
```

For example, with Claude Code:

```bash
claude mcp add --transport http my-shop https://your-shop.com/api/mcp \
  --header "Authorization: Bearer YOUR_API_KEY"
```

Or in a client's JSON config:

```json
{
  "mcpServers": {
    "my-shop": {
      "type": "http",
      "url": "https://your-shop.com/api/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

For a local site, use `http://localhost:3000/api/mcp`. Treat the key like a password.

## Cache after MCP changes

Amerta caches settings, menus, translations, the header, footer and sitemaps with Next.js cache tags. Collection and global hooks expire those tags after a change, through `revalidateCacheTags()` in [`src/amerta/payload/utilities/revalidate.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/utilities/revalidate.ts).

A change made over MCP runs while the MCP response is being streamed, after Next.js has already handled the request's revalidations. A plain `revalidateTag()` call would be dropped. So when the request comes from MCP (`req.payloadAPI === "MCP"`), `revalidateCacheTags()` also:

1. waits 500 ms, so the change is saved;
2. calls `/next/revalidate?tags=…&token=…` on the site;
3. that route checks the token (an HMAC of the tag list signed with `PAYLOAD_SECRET`) and expires the tags. At most 20 tags are taken per call.

The result: a change made by an assistant shows on the storefront just like a change made in the admin.

Hooks that use `revalidateCacheTags()`:

| Change | Tags expired |
|---|---|
| `settings` global | `global_settings`, `layout` |
| `header` global | `global_header` |
| `footer` global | `global_footer` |
| `menu` | `globals` |
| `translations` | `translations` |
| `pages` (published or unpublished) | `pages-sitemap` |
| `posts` (published or unpublished) | `posts-sitemap` |
| Redirects | `redirects` |

Only cache tags get this second request. Hooks that call Next.js `revalidatePath()` directly (the page path in the `pages` hook, and the `ecommerce-settings` global) have no MCP fallback.

When you write a hook that clears cached data, call `revalidateCacheTags(tags, req)` instead of `revalidateTag()`, and pass `req` so changes from MCP are covered too.
