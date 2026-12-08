---
title: Offers and coupons
description: Set up automatic offers (cart rules) such as free delivery, discounts, free gifts and buy X get Y, and coupon codes customers type in at the cart.
layout: docs
---

Amerta has two kinds of promotion:

- **Offers** (the **Cart Rules** collection, slug `cart-rules`) apply on their own when the cart meets a condition. The customer does nothing.
- **Coupons** (the **Coupons** collection, slug `coupons`) apply only when the customer types in a code.

Both are worked out every time the cart is read, in [`get-cart.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-cart.ts). The cart, the checkout and the order therefore always show the same discount.

## Offers (cart rules)

An offer has three parts:

1. **What triggers it**: a cart amount, a number of items, specific products or a collection.
2. **What it gives**: free delivery, a discount, a free gift, or buy X get Y.
3. **Who and when**: which customers, between which dates, how many times.

The logic is in [`cart.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/cart.ts).

### Basic fields

| Field | What it does |
|---|---|
| **Name** | Internal name, e.g. "Free Delivery Over 50" (required) |
| **Description** | The offer's name shown to customers in the cart, the order and the product page (translatable). Falls back to Name. |
| **Rule Type** | Free Delivery, Discount, Free Gift or Buy X Get Y |
| **Trigger Type** | Minimum Purchase Amount, Minimum Quantity, Specific Product or Product Collection |
| **Applicability** | All Customers, Specific Customers or Customer Groups |

### Triggers

| Trigger | The offer applies when | Extra field |
|---|---|---|
| **Minimum Purchase Amount** | The cart subtotal is at least the value | **Trigger Value** |
| **Minimum Quantity** | The total number of items in the cart is at least the value | **Trigger Value** |
| **Specific Product** | At least one of the selected products is in the cart | **Trigger Products** |
| **Product Collection** | At least one product from the selected collections is in the cart | **Trigger Collection** |

The subtotal uses sale prices where they apply. An empty cart never triggers an offer.

### Free delivery

When triggered, the order's shipping cost is 0. The checkout shows delivery as free. A shipping method can also have its own free-delivery threshold; see [Shipping and tax](/guides/shipping-and-tax.md).

### Discount

| Field | What it does |
|---|---|
| **Discount Type** | Fixed Amount or Percentage |
| **Discount Value** | The amount, or the percentage (anything above 100 counts as 100) |
| **Combine with other discounts** | See [When several offers match](#when-several-offers-match) |

What the discount is taken from depends on the trigger:

- **Specific Product** and **Product Collection**: only the matching cart lines.
- **Minimum Purchase Amount** and **Minimum Quantity**: the whole cart subtotal.

A fixed discount is never more than the amount it is taken from. The discount is given **once per cart**. It does not repeat for every qualifying item. For "buy more, save more" pricing, create one discount rule per tier (see the example below).

### Free gift

| Field | What it does |
|---|---|
| **Free Gift Product** | The product to give |
| **Free Gift Quantity** | How many to give (default 1) |

When triggered, the gift is added to the cart at no cost. It is a **fixed quantity per cart**: it does not grow with the number of qualifying items. For a reward that repeats, use Buy X Get Y.

The gift is given only when the gift product is published and in stock in that quantity. For a variant product, Amerta picks the first variant that is in stock.

Gifts show in the cart as separate "Free gift" lines. The customer can't change or remove them; they come and go with the offer. When the order is placed, each gift becomes an order line at price 0, and its stock is reduced like any other item.

### Buy X Get Y

| Field | What it does |
|---|---|
| **Buy X Get Y Buy Quantity** (X) | How many must be bought |
| **Buy X Get Y Buy Product** | The product to buy. Leave empty to count every product that matches the trigger, e.g. any size from the selected collection. |
| **Buy X Get Y Get Quantity** (Y) | How many the customer gets |
| **Buy X Get Y Get Product** | The product the customer gets. Leave empty for the same product as the buy product. |
| **Buy X Get Y Discount Type** | Free, Fixed Discount or Percentage Discount, for each "get" unit |
| **Buy X Get Y Discount Value** | The amount or percentage (not shown for Free) |

The trigger must still be met first. Then the reward **repeats for every full set** in the cart:

- **Same product** (e.g. buy 2 get 1 free of the same coffee): each set needs X + Y units in the cart. With 6 units in the cart and "buy 2 get 1", the customer gets 2 free.
- **Different product** (e.g. buy 2 coffees, get a cream): each set needs X units. With 4 coffees and "buy 2 get 1 cream", the customer gets 2 creams.

The cheapest "get" units in the cart are discounted first.

If the reward is **Free**, uses a **different** product, and the cart doesn't hold enough of it, the missing units are added as free gifts (when they are in stock). Rewards with a fixed or percentage discount only discount units already in the cart.

Leave at least one of the Buy product and Get product fields filled in. With both empty, the rule has no product to reward and gives nothing.

### Who and when

| Field | What it does |
|---|---|
| **Customers** | With Applicability "Specific Customers": the customers who get the offer. The customer must be logged in. |
| **Customer Groups** | With Applicability "Customer Groups": the groups that get the offer. See [Customers](/guides/customers.md). |
| **Priority** | Higher numbers are evaluated first (0 is lowest) |
| **Status** | Active, Inactive or Expired. Only Active offers apply. |
| **Start Date** | The first day the offer applies (required) |
| **Expiry Date** | The last day the offer applies. Leave empty for no end. |
| **Usage Limit** | How many orders can use the offer. Leave empty for unlimited. |
| **Times Used** | Read-only count |

Dates are compared by day, not by time.

**Times Used** goes up by one when an order that used the offer reaches a paid status (processing, completed or shipped). It goes down by one if that order is later cancelled or refunded. Once Times Used reaches the Usage Limit, the offer stops applying. When an offer is saved with Times Used at or over its limit, its status is set to Inactive. When it is saved after its expiry date, its status is set to Expired.

### Messages in the cart

| Field | When it shows |
|---|---|
| **Upsell Message** | While the offer does **not** apply yet. Tells the customer what is missing. |
| **Active Message** | While the offer applies, e.g. "You qualify for free delivery!" |

Upsell messages work for **Minimum Purchase Amount** and **Minimum Quantity** triggers, and for **Buy X Get Y** rules that are short of a full set. Two placeholders are filled in:

- `{amount}`: the money still missing, formatted in the customer's currency.
- `{quantity}`: the number of items still missing.

For example: `Add {amount} more for free delivery`.

When several discount rules have upsell messages, the cart shows only the nearest next tier (one for amounts, one for quantities). The active messages of discount rules that lost to a bigger discount are hidden.

### When several offers match

- **Free delivery** and **free gifts** always apply.
- **Discount** rules don't add up by default. Only the largest one applies.
- A discount rule with **Combine with other discounts** ticked adds to the others.
- **Buy X Get Y** discounts always add to the others.

The total offer discount is never more than the cart subtotal.

Example: tiered discounts on coffee bags. Create two Discount rules with trigger Minimum Quantity: 2 items for 10% off and 3 items for 15% off. Leave **Combine with other discounts** off. A cart with 3 items gets 15%, not 25%. A cart with 1 item shows the upsell message of the 2-item tier only.

### Offers on the product page

The product page lists the active offers the product takes part in, using `ProductOffers` in [`ProductContext.tsx`](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/ProductDetail/ProductContext.tsx). An offer is listed when:

- its type is Discount, Free Gift or Buy X Get Y (free delivery offers are not listed), and
- its trigger is **Specific Product** with this product selected, or **Product Collection** with one of this product's collections, or it is a Buy X Get Y rule with this product as the Buy product, and
- it is active today, within its usage limit, and for **All Customers**.

Up to 10 offers are shown, highest priority first. Each shows the offer's Description (or Name). Free Gift offers and Buy X Get Y offers with a Get product are labelled "Free gift offer" and show the gift's image and a link to its page. Products marked **Not sold separately** don't list offers. See [Products](/guides/products.md#not-sold-separately).

## Coupons

A coupon is a code the customer types in at the cart or checkout.

### Coupon fields

| Field | What it does |
|---|---|
| **Code** | The code customers type, e.g. SUMMER20. Must be unique. |
| **Description** | Internal note (translatable) |
| **Discount Type** | Fixed Amount or Percentage |
| **Discount Value** | The amount in the store currency, or the percentage (0 to 100) |
| **Minimum Purchase** | The cart subtotal needed when the coupon is applied. Leave empty for no minimum. |
| **Can Combine With Product Discounts** | Whether the coupon adds to offer discounts (off by default) |
| **Usage Limit** | How many orders can use the coupon in total. Leave empty for unlimited. |
| **Times Used** | Read-only count |
| **Status** | Active, Inactive or Expired |
| **Start Date** | The first day the coupon works (required) |
| **Expiry Date** | The last day the coupon works. Leave empty for no end. |

The collection also has **Applicability**, **Customers**, **Customer Groups** and **Usage Per Customer** fields. Amerta's cart does not check them yet, so don't rely on them to limit who can use a coupon.

Like offers, a coupon saved after its expiry date gets status Expired, and a coupon saved with Times Used at or over its Usage Limit gets status Inactive. Times Used goes up when an order with the coupon is paid and down when that order is cancelled or refunded.

### How a customer applies a coupon

The coupon form (`CouponForm`) appears on the cart page, in the cart drawer and in the checkout order summary. The customer types the code and presses apply. The form calls `POST /api/cart/apply-coupon` with the code ([handler](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Cart/handlers/apply-coupon.ts)).

The code must match exactly. The coupon is refused when:

- no coupon has that code, or its status isn't Active;
- its start date is in the future, or its expiry date has passed;
- it has reached its usage limit;
- the cart is empty;
- the cart subtotal is below the Minimum Purchase.

A cart holds one coupon at a time. Applying a new code replaces the old one. The customer removes a coupon with the remove button, which calls `POST /api/cart/remove-coupon`.

When the order is placed, the coupon's code is saved on the order.

### How the coupon discount is worked out

1. The offer discounts are worked out first.
2. The coupon is applied to what is left: a percentage of the remaining amount, or a fixed amount (never more than the remaining amount).
3. If **Can Combine With Product Discounts** is off and an offer gave a discount, the two don't add up. The customer gets whichever is larger:
   - If the coupon alone (on the full subtotal) is larger, the coupon applies and the offer discounts are dropped. Free delivery and free gifts stay.
   - Otherwise the offer discounts stay and the coupon gives nothing.

The cart re-checks the coupon's status, dates and usage limit every time it is read. A coupon that expires while in the cart stops giving a discount.

The total discount (offers plus coupon) is never more than the subtotal. The order stores it as the discount total, together with the offers that applied.

## Where to change things in code

| What | File |
|---|---|
| Offer fields | [`CartRules/index.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/CartRules/index.ts) |
| Coupon fields | [`Coupons/index.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/payload/collections/Coupons/index.ts) |
| Offer evaluation and product page offers | [`cart.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/cart.ts) |
| How offers and coupon combine | [`get-cart.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/get-cart.ts) |
| Coupon discount | [`calculate-discount.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/core/utilities/calculate-discount.ts) |
| Usage counting | [`appHooks.ts`](https://github.com/n-for-all/amerta/blob/main/src/amerta/apps/appHooks.ts) |
| Coupon form, offer messages, gift lines | [`CouponForm/index.tsx`](https://github.com/n-for-all/amerta/blob/main/src/amerta/theme/components/CouponForm/index.tsx) |

The coupon form and the product page offers are theme components. Override them in your theme to change how they look. See [Theme files](/guides/building-sites.md).
