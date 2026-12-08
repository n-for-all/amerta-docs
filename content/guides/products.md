---
title: Products
description: How products, variants, bundles, options, brands, tags, collections, product media and reviews work in Amerta, in the admin and on the storefront.
layout: docs
---

The catalog is a set of Payload collections. The main one is **Products**. Around it sit the collections a product links to: options (for variants), collections, brands, tags, product media and reviews. All of them live in [`src/amerta/payload/collections/Products/`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Products/index.ts).

| Collection | Slug | What it holds |
|---|---|---|
| Products | `products` | Everything you sell |
| Product Options | `product-options` | Option types such as Size or Color, used to build variants |
| Collections | `collections` | Groups of products (categories) |
| Product Brands | `product-brands` | Brands, with a logo |
| Product Tags | `product-tags` | Tags, with an optional image |
| Product Files | `product-media` | Images used by the catalog |
| Product Reviews | `product-reviews` | Customer reviews, moderated in the admin |

## Product types

Every product has a **Type**. It decides which fields the admin shows and how price and stock work.

| Type | Use it for | Price and stock live on |
|---|---|---|
| **Simple** | One item, one price | The product |
| **Variant** | One item in several versions (sizes, colors) | Each variant |
| **Bundle** | A product that comes with other products | The bundle itself, plus every product inside it |

The type defaults to Simple.

## Fields every product has

At the top of the edit screen:

- **Title** (required, translatable).
- **Callout**: an optional short line shown as a badge on the product page, e.g. "Free cream with this coffee".
- **Images**: one or more files from Product Files. The first images are the product gallery.

In the **Product Details** tab:

- **Excerpt**: a short text shown under the price on the product page.
- **Description**: rich text.
- **SKU** and **Barcode** (ISBN, UPC, GTIN, etc.).
- **Not sold separately** (simple and variant products only). See [Bundles](#bundles).

In the sidebar:

- **Collections**, **Brand** (one) and **Tags** (many).
- **Is Featured**: a flag stored on the product. Amerta's own theme does not read it; your theme can.
- **Slug**: the product's URL is `/product/<slug>` (with the locale prefix).
- **Published On**: filled in automatically the first time the product is published.
- **Stores** and **Sales Channels**: default to every enabled store and sales channel. A product is listed only in the sales channels you pick. At least one sales channel is required.
- **Only allow in these Countries**: limits the product to customers from the selected countries. The field's own note says this works only if the theme supports it.
- **Average Rating** and **Review Count**: updated when a customer submits a review (see [Reviews](#reviews)).

Products use Payload drafts. A product is visible to customers and can be added to the cart only once it is **published**. Publishing a product revalidates its page so the storefront shows the change.

## Simple products

Fill in:

- **Regular Price** (required).
- **Sale Price** (optional).
- **Track Inventory**. When ticked, enter a **Quantity**. When not ticked, pick a **Stock Status**: In Stock, Out of Stock or On Back Order.
- **Dimensions**: width, length, height and weight.

## Prices and sale prices

Prices are entered in the **default currency of the default sales channel**. The price field shows that currency's symbol next to the input. If no default sales channel or default currency is set, the price field shows an error instead of an input. See [Currencies](/guides/currencies.md) for how other currencies are shown.

A **Sale Price** is used only when it is above 0 and lower than the Regular Price. Otherwise the customer pays the Regular Price.

The cart reads prices from the product every time it is loaded, so a price change applies to carts that already hold the product.

A product whose price works out to 0 can't be added to the cart. The add-to-cart request fails with an error.

## Variant products

A variant product is one product sold in several versions, e.g. a T-shirt in three sizes and two colors. Each version is a **variant** with its own price, stock and SKU.

### 1. Create the options

Options are shared by all products. Create them once under **Products → Product Options**.

| Field | What it does |
|---|---|
| **Label** | Name shown to customers (translatable) |
| **Name** | Internal name, shown in the admin |
| **Type** | How the option is shown: Text, Image, Dropdown, Radio or Color |
| **Show In Filter** | Show this option as a filter on product listing pages (on by default) |
| **Show In Search** | Stored on the option (on by default) |

The values depend on the type:

| Type | Values you enter | Storefront control |
|---|---|---|
| Dropdown | A list of options (value, optional translated label) | Dropdown |
| Radio | A list of options (value, optional translated label) | Buttons with text |
| Color | A list of colors (label and a color picker) | Color swatches |
| Image | A list of images (label and an image from Product Files) | Image swatches |
| Text | None on the option; you type the value on each variant | Buttons with text |

When you delete an option, Amerta removes it from the variants of products that use it.

### 2. Add the variants

Set the product's Type to **Variant**. A **Variants** list appears. For each variant fill in:

- The **option values**: one input per option (pick a value, or type it for a Text option).
- **Regular Price** (required) and **Sale Price**.
- **SKU** and **Barcode**.
- **Image**: shown for this variant.
- **Track inventory**, then **Quantity** (when tracked) or **Stock Status** (when not tracked).
- **Requires shipping**: on by default. When off, customers don't enter shipping details at checkout for it.
- **Dimensions**.

A variant product has no price or stock of its own. The product-level price, stock and dimension fields are hidden for this type.

### What the customer sees

The product page shows one selector per option. Values that no variant uses are hidden. After the customer picks one option, values that don't exist together with that pick are disabled. Product cards and the product page show the price range of the variants, from the lowest to the highest (using sale prices where set). Once a variant is selected, the product page shows its price.

The customer must pick a value for every option before adding to the cart. Without a selection, the add-to-cart request fails and lists the options to choose from.

## Bundles

A bundle is a normal product (its own title, price, images, SKU and stock) that **comes with other products**. For example, a board game sold with four bags of coffee. The bundle's price is the price of the whole set.

Set the Type to **Bundle**. Price, SKU, stock and dimensions work like a simple product. Then fill in:

| Field | What it does |
|---|---|
| **This product's item** | What the bundle itself is, shown under its image, e.g. the game's name. The product title stays the bundle's name. |
| **Item detail** | Optional second line under it, e.g. "2 players · 30 min". |
| **Included products** | The products that always come with the bundle. At least one row. |
| **Customer choices** | Groups where the customer picks one product, e.g. "Choose your game". |

### Included products

Each row has:

- **Product**: a simple or variant product (bundles can't contain bundles).
- **Variant**: for a variant product, which variant is included.
- **Quantity**: how many come in one bundle (at least 1).
- **Main (shown first)**: the product to show first on the bundle page. Only one row can be Main.

### Customer choices

Each choice has:

- **Label**: the question, e.g. "Choose your game" (translatable).
- **Products**: the simple products the customer can pick from.
- **Quantity**: how many of the picked product come in one bundle.

The bundle page shows a picker per choice. Products that are out of stock are shown as "Sold out" and can't be picked. When nothing is picked yet, the first product in stock is preselected.

### The `?choice=` URL parameter

The customer's picks live in the page URL:

```
/product/game-time?choice=<product id>
/product/game-time?choice=<product id>,<product id>
```

Pass one product id per choice group, separated by commas. Each id is matched against the products allowed in each group. An id that isn't allowed is ignored and that group falls back to the first product in stock. Clicking a product in the picker updates `?choice=` in place, so a picked bundle can be shared or linked to.

### What the bundle page shows

Instead of the image gallery, the page shows the bundle's parts side by side with a "+" between them, then an "In the box" list with quantities. The order is:

1. The included product marked **Main**, if any.
2. The bundle's own item (shown when **This product's item** is filled in, or when the bundle has no customer choices).
3. The other included products.
4. The products the customer picked.

In the cart, each bundle line lists its contents. The same bundle with different picks becomes separate cart lines.

### Stock for bundles

A bundle can be bought only while the bundle itself, every included product and every picked product are in stock, in the quantities needed. For example, if the bundle includes 4 bags of coffee and the customer orders 2 bundles, 8 bags must be available.

When an order is paid, Amerta takes stock from the bundle, from each included product (or its variant) and from each picked product. When the order is cancelled or refunded, the stock is given back. See [Stock](#stock).

### Not sold separately

Tick **Not sold separately** on a simple or variant product that should only be sold inside a bundle, e.g. a game offered as a bundle choice. Such a product:

- is hidden from product listings, collection pages, search and related products;
- can't be added to the cart on its own;
- still has its own page, which says "Not sold separately" and links to the published bundles that include it. Each link opens the bundle with this product already picked (`?choice=<this product id>`).

## Stock

Stock is tracked per product (simple and bundle) or per variant.

| Track Inventory | What decides "in stock" |
|---|---|
| On | The **Quantity** must cover the amount ordered |
| Off | The **Stock Status** |

Rules from [`is-in-stock.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/is-in-stock.ts):

- A simple product or variant with tracking off can be added to the cart only when its Stock Status is **In Stock**.
- A bundle's own stock, with tracking off, blocks the sale only when its Stock Status is **Out of Stock**.
- A variant product needs the selected variant to be in stock.
- The quantity selector on the product page goes up to the stock available, and never above 10 per add.

Stock is checked when a product is added to the cart, when a cart quantity changes, and again when the order is placed. Lines that are no longer available stop the order with a message naming them.

Stock is reduced once, when an order reaches a paid status (processing, completed or shipped). It is restored when the order is cancelled or refunded. Only products and variants with **Track Inventory** on are changed. See [Orders and emails](/guides/orders-and-emails.md).

## Product page content

The **Content** tab holds what the product page shows below the main details:

| Field | Shown as |
|---|---|
| **Layout** | Blocks, rendered below the product. The block list is the theme's (see [Theme files](/guides/building-sites.md)). |
| **Show Product Details** / **Product Details** | A list in the "About" tab |
| **Show Product Features** / **Product Features** | A list in the "About" tab |
| **Show Benefits** / **Benefits** | The "Benefits" tab: icon, title, description |
| **Show FAQs** / **FAQs** | The "FAQs" tab: question and answer |
| **Show Pair It With** / **Pair It With** | A "Pair it with" box next to the add-to-cart form, with product cards |
| **Related Products** | A related products list. Products that are not in the current sales channel or are not sold separately are left out. |

The page also shows active offers that include this product. See [Offers and coupons](/guides/offers-and-coupons.md#offers-on-the-product-page).

## SEO

Products and collections have an **SEO** group (translatable) from the Payload SEO plugin: meta title, meta description, meta image and a preview. A product's meta image comes from Product Files. The product page also outputs Product and breadcrumb JSON-LD. See [SEO](/guides/seo.md).

## Collections

Collections (slug `collections`) group products, like categories. Each has:

- **Title**, **Image**, **Description** (rich text) and **Slug**.
- **Parent**: another collection, for nesting.
- **Sales Channels** (required, defaults to every enabled one).
- An **SEO** group.

Collections use drafts. A product joins a collection through its own **Collections** field. The storefront lists collections at `/collections` and each one at `/collections/<slug>`. Offers can target a collection (see [Offers and coupons](/guides/offers-and-coupons.md)).

## Brands and tags

**Product Brands** have a title, slug, description, logo and sales channels. A product has at most one brand. The brand name is shown on the product page. Brand pages are at `/brands` and `/brands/<slug>`.

**Product Tags** have a name, description, image, slug and sales channels. A product can have many tags. Tag pages are at `/tags` and `/tags/<slug>`.

Both use drafts and keep up to 5 versions.

## Product media

**Product Files** (slug `product-media`) is the upload collection for catalog images. It is separate from the general Media collection. Each file has a title, alt text and caption (all translatable) and a focal point. Amerta generates these sizes:

| Size | Width | Height |
|---|---|---|
| `thumbnail` | 400 | auto |
| `medium` | 900 | auto |
| `large` | 1400 | auto |
| `xlarge` | 1920 | auto |
| `og` | 1200 | 630 (cropped from the center) |

Deleting a file also deletes its resized copies from disk. The list view has an Unsplash import button.

## Reviews

Customers submit reviews with the review form on the product page. The form posts to `/api/product-reviews/submit?productId=<id>` ([handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Products/handlers/submit-review.ts)). It checks:

- **Author**: at least 2 characters.
- **Email**: a valid address.
- **Rating**: 1 to 5.
- **Content**: at least 10 characters.

A new review is saved with status **Pending** and **Verified Purchase** off. The product's **Average Rating** and **Review Count** are updated right away.

In the admin, open **Products → Product Reviews** to moderate. Set **Status** to Approved or Rejected (with an optional rejection reason). Only **Approved** reviews show on the product page.

If review notifications are turned on in the Settings global, each new review is emailed to the listed addresses. The email text comes from the notification template, with these placeholders filled in: `{productName}`, `{reviewAuthor}`, `{reviewRating}`, `{reviewContent}`, `{timestamp}`.

## Where to change things in code

| What | File |
|---|---|
| Product fields | [`Products.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Products/Products.ts) |
| Stock and bundle rules | [`is-in-stock.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/is-in-stock.ts) |
| Price lookup | [`get-product-price.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-product-price.ts) |
| Add to cart checks | [`add-cart-item.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Cart/handlers/add-cart-item.ts) |
| Product page | [`ProductDetail/index.tsx`](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/ProductDetail/index.tsx) and [`ProductContext.tsx`](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/ProductDetail/ProductContext.tsx) |

The storefront components are theme files. To change how a product page looks, override them in your theme instead of editing Amerta. See [Theme files](/guides/building-sites.md).
