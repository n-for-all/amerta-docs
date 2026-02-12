---
title: Config
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Config

# Interface: Config

Defined in: [payload-types.ts:95](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L95)

## Properties

### auth

> **auth**: \{ `customers`: [`CustomerAuthOperations`](CustomerAuthOperations.md); `users`: [`UserAuthOperations`](UserAuthOperations.md); \}

Defined in: [payload-types.ts:96](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L96)

#### customers

> **customers**: [`CustomerAuthOperations`](CustomerAuthOperations.md)

#### users

> **users**: [`UserAuthOperations`](UserAuthOperations.md)

***

### blocks

> **blocks**: \{ \}

Defined in: [payload-types.ts:100](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L100)

***

### collections

> **collections**: \{ `cart`: [`Cart`](Cart.md); `cart-rules`: [`CartRule`](CartRule.md); `categories`: [`Category`](Category.md); `collections`: [`Collection`](Collection.md); `country`: [`Country`](Country.md); `coupons`: [`Coupon`](Coupon.md); `currency`: [`Currency`](Currency.md); `customer-groups`: [`CustomerGroup`](CustomerGroup.md); `customer-tags`: [`CustomerTag`](CustomerTag.md); `customers`: [`Customer`](Customer.md); `email-templates`: [`EmailTemplate`](EmailTemplate.md); `form-submissions`: [`FormSubmission`](FormSubmission.md); `forms`: [`Form`](Form.md); `media`: [`Media`](Media.md); `menu`: [`Menu`](Menu.md); `orders`: [`Order`](Order.md); `pages`: [`Page`](Page.md); `payload-jobs`: [`PayloadJob`](PayloadJob.md); `payload-kv`: [`PayloadKv`](PayloadKv.md); `payload-locked-documents`: [`PayloadLockedDocument`](PayloadLockedDocument.md); `payload-migrations`: [`PayloadMigration`](PayloadMigration.md); `payload-preferences`: [`PayloadPreference`](PayloadPreference.md); `payment-method`: [`PaymentMethod`](PaymentMethod.md); `payments`: [`Payment`](Payment.md); `posts`: [`Post`](Post.md); `product-brands`: [`ProductBrand`](ProductBrand.md); `product-media`: [`ProductMedia`](ProductMedia.md); `product-options`: [`ProductOption`](ProductOption.md); `product-reviews`: [`ProductReview`](ProductReview.md); `product-tags`: [`ProductTag`](ProductTag.md); `products`: [`Product`](Product.md); `redirects`: [`Redirect`](Redirect.md); `sales-channel`: [`SalesChannel`](SalesChannel.md); `shipping`: [`Shipping`](Shipping.md); `store`: [`Store`](Store.md); `tags`: [`Tag`](Tag.md); `tax-rate`: [`TaxRate`](TaxRate.md); `translations`: [`Translation`](Translation.md); `users`: [`User`](User.md); `wishlist`: [`Wishlist`](Wishlist.md); \}

Defined in: [payload-types.ts:101](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L101)

#### cart

> **cart**: [`Cart`](Cart.md)

#### cart-rules

> **cart-rules**: [`CartRule`](CartRule.md)

#### categories

> **categories**: [`Category`](Category.md)

#### collections

> **collections**: [`Collection`](Collection.md)

#### country

> **country**: [`Country`](Country.md)

#### coupons

> **coupons**: [`Coupon`](Coupon.md)

#### currency

> **currency**: [`Currency`](Currency.md)

#### customer-groups

> **customer-groups**: [`CustomerGroup`](CustomerGroup.md)

#### customer-tags

> **customer-tags**: [`CustomerTag`](CustomerTag.md)

#### customers

> **customers**: [`Customer`](Customer.md)

#### email-templates

> **email-templates**: [`EmailTemplate`](EmailTemplate.md)

#### form-submissions

> **form-submissions**: [`FormSubmission`](FormSubmission.md)

#### forms

> **forms**: [`Form`](Form.md)

#### media

> **media**: [`Media`](Media.md)

#### menu

> **menu**: [`Menu`](Menu.md)

#### orders

> **orders**: [`Order`](Order.md)

#### pages

> **pages**: [`Page`](Page.md)

#### payload-jobs

> **payload-jobs**: [`PayloadJob`](PayloadJob.md)

#### payload-kv

> **payload-kv**: [`PayloadKv`](PayloadKv.md)

#### payload-locked-documents

> **payload-locked-documents**: [`PayloadLockedDocument`](PayloadLockedDocument.md)

#### payload-migrations

> **payload-migrations**: [`PayloadMigration`](PayloadMigration.md)

#### payload-preferences

> **payload-preferences**: [`PayloadPreference`](PayloadPreference.md)

#### payment-method

> **payment-method**: [`PaymentMethod`](PaymentMethod.md)

#### payments

> **payments**: [`Payment`](Payment.md)

#### posts

> **posts**: [`Post`](Post.md)

#### product-brands

> **product-brands**: [`ProductBrand`](ProductBrand.md)

#### product-media

> **product-media**: [`ProductMedia`](ProductMedia.md)

#### product-options

> **product-options**: [`ProductOption`](ProductOption.md)

#### product-reviews

> **product-reviews**: [`ProductReview`](ProductReview.md)

#### product-tags

> **product-tags**: [`ProductTag`](ProductTag.md)

#### products

> **products**: [`Product`](Product.md)

#### redirects

> **redirects**: [`Redirect`](Redirect.md)

#### sales-channel

> **sales-channel**: [`SalesChannel`](SalesChannel.md)

#### shipping

> **shipping**: [`Shipping`](Shipping.md)

#### store

> **store**: [`Store`](Store.md)

#### tags

> **tags**: [`Tag`](Tag.md)

#### tax-rate

> **tax-rate**: [`TaxRate`](TaxRate.md)

#### translations

> **translations**: [`Translation`](Translation.md)

#### users

> **users**: [`User`](User.md)

#### wishlist

> **wishlist**: [`Wishlist`](Wishlist.md)

***

### collectionsJoins

> **collectionsJoins**: \{ \}

Defined in: [payload-types.ts:143](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L143)

***

### collectionsSelect

> **collectionsSelect**: \{ `cart`: [`CartSelect`](CartSelect.md)\<`false`\> \| [`CartSelect`](CartSelect.md)\<`true`\>; `cart-rules`: [`CartRulesSelect`](CartRulesSelect.md)\<`false`\> \| [`CartRulesSelect`](CartRulesSelect.md)\<`true`\>; `categories`: [`CategoriesSelect`](CategoriesSelect.md)\<`false`\> \| [`CategoriesSelect`](CategoriesSelect.md)\<`true`\>; `collections`: [`CollectionsSelect`](CollectionsSelect.md)\<`false`\> \| [`CollectionsSelect`](CollectionsSelect.md)\<`true`\>; `country`: [`CountrySelect`](CountrySelect.md)\<`false`\> \| [`CountrySelect`](CountrySelect.md)\<`true`\>; `coupons`: [`CouponsSelect`](CouponsSelect.md)\<`false`\> \| [`CouponsSelect`](CouponsSelect.md)\<`true`\>; `currency`: [`CurrencySelect`](CurrencySelect.md)\<`false`\> \| [`CurrencySelect`](CurrencySelect.md)\<`true`\>; `customer-groups`: [`CustomerGroupsSelect`](CustomerGroupsSelect.md)\<`false`\> \| [`CustomerGroupsSelect`](CustomerGroupsSelect.md)\<`true`\>; `customer-tags`: [`CustomerTagsSelect`](CustomerTagsSelect.md)\<`false`\> \| [`CustomerTagsSelect`](CustomerTagsSelect.md)\<`true`\>; `customers`: [`CustomersSelect`](CustomersSelect.md)\<`false`\> \| [`CustomersSelect`](CustomersSelect.md)\<`true`\>; `email-templates`: [`EmailTemplatesSelect`](EmailTemplatesSelect.md)\<`false`\> \| [`EmailTemplatesSelect`](EmailTemplatesSelect.md)\<`true`\>; `form-submissions`: [`FormSubmissionsSelect`](FormSubmissionsSelect.md)\<`false`\> \| [`FormSubmissionsSelect`](FormSubmissionsSelect.md)\<`true`\>; `forms`: [`FormsSelect`](FormsSelect.md)\<`false`\> \| [`FormsSelect`](FormsSelect.md)\<`true`\>; `media`: [`MediaSelect`](MediaSelect.md)\<`false`\> \| [`MediaSelect`](MediaSelect.md)\<`true`\>; `menu`: [`MenuSelect`](MenuSelect.md)\<`false`\> \| [`MenuSelect`](MenuSelect.md)\<`true`\>; `orders`: [`OrdersSelect`](OrdersSelect.md)\<`false`\> \| [`OrdersSelect`](OrdersSelect.md)\<`true`\>; `pages`: [`PagesSelect`](PagesSelect.md)\<`false`\> \| [`PagesSelect`](PagesSelect.md)\<`true`\>; `payload-jobs`: [`PayloadJobsSelect`](PayloadJobsSelect.md)\<`false`\> \| [`PayloadJobsSelect`](PayloadJobsSelect.md)\<`true`\>; `payload-kv`: [`PayloadKvSelect`](PayloadKvSelect.md)\<`false`\> \| [`PayloadKvSelect`](PayloadKvSelect.md)\<`true`\>; `payload-locked-documents`: [`PayloadLockedDocumentsSelect`](PayloadLockedDocumentsSelect.md)\<`false`\> \| [`PayloadLockedDocumentsSelect`](PayloadLockedDocumentsSelect.md)\<`true`\>; `payload-migrations`: [`PayloadMigrationsSelect`](PayloadMigrationsSelect.md)\<`false`\> \| [`PayloadMigrationsSelect`](PayloadMigrationsSelect.md)\<`true`\>; `payload-preferences`: [`PayloadPreferencesSelect`](PayloadPreferencesSelect.md)\<`false`\> \| [`PayloadPreferencesSelect`](PayloadPreferencesSelect.md)\<`true`\>; `payment-method`: [`PaymentMethodSelect`](PaymentMethodSelect.md)\<`false`\> \| [`PaymentMethodSelect`](PaymentMethodSelect.md)\<`true`\>; `payments`: [`PaymentsSelect`](PaymentsSelect.md)\<`false`\> \| [`PaymentsSelect`](PaymentsSelect.md)\<`true`\>; `posts`: [`PostsSelect`](PostsSelect.md)\<`false`\> \| [`PostsSelect`](PostsSelect.md)\<`true`\>; `product-brands`: [`ProductBrandsSelect`](ProductBrandsSelect.md)\<`false`\> \| [`ProductBrandsSelect`](ProductBrandsSelect.md)\<`true`\>; `product-media`: [`ProductMediaSelect`](ProductMediaSelect.md)\<`false`\> \| [`ProductMediaSelect`](ProductMediaSelect.md)\<`true`\>; `product-options`: [`ProductOptionsSelect`](ProductOptionsSelect.md)\<`false`\> \| [`ProductOptionsSelect`](ProductOptionsSelect.md)\<`true`\>; `product-reviews`: [`ProductReviewsSelect`](ProductReviewsSelect.md)\<`false`\> \| [`ProductReviewsSelect`](ProductReviewsSelect.md)\<`true`\>; `product-tags`: [`ProductTagsSelect`](ProductTagsSelect.md)\<`false`\> \| [`ProductTagsSelect`](ProductTagsSelect.md)\<`true`\>; `products`: [`ProductsSelect`](ProductsSelect.md)\<`false`\> \| [`ProductsSelect`](ProductsSelect.md)\<`true`\>; `redirects`: [`RedirectsSelect`](RedirectsSelect.md)\<`false`\> \| [`RedirectsSelect`](RedirectsSelect.md)\<`true`\>; `sales-channel`: [`SalesChannelSelect`](SalesChannelSelect.md)\<`false`\> \| [`SalesChannelSelect`](SalesChannelSelect.md)\<`true`\>; `shipping`: [`ShippingSelect`](ShippingSelect.md)\<`false`\> \| [`ShippingSelect`](ShippingSelect.md)\<`true`\>; `store`: [`StoreSelect`](StoreSelect.md)\<`false`\> \| [`StoreSelect`](StoreSelect.md)\<`true`\>; `tags`: [`TagsSelect`](TagsSelect.md)\<`false`\> \| [`TagsSelect`](TagsSelect.md)\<`true`\>; `tax-rate`: [`TaxRateSelect`](TaxRateSelect.md)\<`false`\> \| [`TaxRateSelect`](TaxRateSelect.md)\<`true`\>; `translations`: [`TranslationsSelect`](TranslationsSelect.md)\<`false`\> \| [`TranslationsSelect`](TranslationsSelect.md)\<`true`\>; `users`: [`UsersSelect`](UsersSelect.md)\<`false`\> \| [`UsersSelect`](UsersSelect.md)\<`true`\>; `wishlist`: [`WishlistSelect`](WishlistSelect.md)\<`false`\> \| [`WishlistSelect`](WishlistSelect.md)\<`true`\>; \}

Defined in: [payload-types.ts:144](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L144)

#### cart

> **cart**: [`CartSelect`](CartSelect.md)\<`false`\> \| [`CartSelect`](CartSelect.md)\<`true`\>

#### cart-rules

> **cart-rules**: [`CartRulesSelect`](CartRulesSelect.md)\<`false`\> \| [`CartRulesSelect`](CartRulesSelect.md)\<`true`\>

#### categories

> **categories**: [`CategoriesSelect`](CategoriesSelect.md)\<`false`\> \| [`CategoriesSelect`](CategoriesSelect.md)\<`true`\>

#### collections

> **collections**: [`CollectionsSelect`](CollectionsSelect.md)\<`false`\> \| [`CollectionsSelect`](CollectionsSelect.md)\<`true`\>

#### country

> **country**: [`CountrySelect`](CountrySelect.md)\<`false`\> \| [`CountrySelect`](CountrySelect.md)\<`true`\>

#### coupons

> **coupons**: [`CouponsSelect`](CouponsSelect.md)\<`false`\> \| [`CouponsSelect`](CouponsSelect.md)\<`true`\>

#### currency

> **currency**: [`CurrencySelect`](CurrencySelect.md)\<`false`\> \| [`CurrencySelect`](CurrencySelect.md)\<`true`\>

#### customer-groups

> **customer-groups**: [`CustomerGroupsSelect`](CustomerGroupsSelect.md)\<`false`\> \| [`CustomerGroupsSelect`](CustomerGroupsSelect.md)\<`true`\>

#### customer-tags

> **customer-tags**: [`CustomerTagsSelect`](CustomerTagsSelect.md)\<`false`\> \| [`CustomerTagsSelect`](CustomerTagsSelect.md)\<`true`\>

#### customers

> **customers**: [`CustomersSelect`](CustomersSelect.md)\<`false`\> \| [`CustomersSelect`](CustomersSelect.md)\<`true`\>

#### email-templates

> **email-templates**: [`EmailTemplatesSelect`](EmailTemplatesSelect.md)\<`false`\> \| [`EmailTemplatesSelect`](EmailTemplatesSelect.md)\<`true`\>

#### form-submissions

> **form-submissions**: [`FormSubmissionsSelect`](FormSubmissionsSelect.md)\<`false`\> \| [`FormSubmissionsSelect`](FormSubmissionsSelect.md)\<`true`\>

#### forms

> **forms**: [`FormsSelect`](FormsSelect.md)\<`false`\> \| [`FormsSelect`](FormsSelect.md)\<`true`\>

#### media

> **media**: [`MediaSelect`](MediaSelect.md)\<`false`\> \| [`MediaSelect`](MediaSelect.md)\<`true`\>

#### menu

> **menu**: [`MenuSelect`](MenuSelect.md)\<`false`\> \| [`MenuSelect`](MenuSelect.md)\<`true`\>

#### orders

> **orders**: [`OrdersSelect`](OrdersSelect.md)\<`false`\> \| [`OrdersSelect`](OrdersSelect.md)\<`true`\>

#### pages

> **pages**: [`PagesSelect`](PagesSelect.md)\<`false`\> \| [`PagesSelect`](PagesSelect.md)\<`true`\>

#### payload-jobs

> **payload-jobs**: [`PayloadJobsSelect`](PayloadJobsSelect.md)\<`false`\> \| [`PayloadJobsSelect`](PayloadJobsSelect.md)\<`true`\>

#### payload-kv

> **payload-kv**: [`PayloadKvSelect`](PayloadKvSelect.md)\<`false`\> \| [`PayloadKvSelect`](PayloadKvSelect.md)\<`true`\>

#### payload-locked-documents

> **payload-locked-documents**: [`PayloadLockedDocumentsSelect`](PayloadLockedDocumentsSelect.md)\<`false`\> \| [`PayloadLockedDocumentsSelect`](PayloadLockedDocumentsSelect.md)\<`true`\>

#### payload-migrations

> **payload-migrations**: [`PayloadMigrationsSelect`](PayloadMigrationsSelect.md)\<`false`\> \| [`PayloadMigrationsSelect`](PayloadMigrationsSelect.md)\<`true`\>

#### payload-preferences

> **payload-preferences**: [`PayloadPreferencesSelect`](PayloadPreferencesSelect.md)\<`false`\> \| [`PayloadPreferencesSelect`](PayloadPreferencesSelect.md)\<`true`\>

#### payment-method

> **payment-method**: [`PaymentMethodSelect`](PaymentMethodSelect.md)\<`false`\> \| [`PaymentMethodSelect`](PaymentMethodSelect.md)\<`true`\>

#### payments

> **payments**: [`PaymentsSelect`](PaymentsSelect.md)\<`false`\> \| [`PaymentsSelect`](PaymentsSelect.md)\<`true`\>

#### posts

> **posts**: [`PostsSelect`](PostsSelect.md)\<`false`\> \| [`PostsSelect`](PostsSelect.md)\<`true`\>

#### product-brands

> **product-brands**: [`ProductBrandsSelect`](ProductBrandsSelect.md)\<`false`\> \| [`ProductBrandsSelect`](ProductBrandsSelect.md)\<`true`\>

#### product-media

> **product-media**: [`ProductMediaSelect`](ProductMediaSelect.md)\<`false`\> \| [`ProductMediaSelect`](ProductMediaSelect.md)\<`true`\>

#### product-options

> **product-options**: [`ProductOptionsSelect`](ProductOptionsSelect.md)\<`false`\> \| [`ProductOptionsSelect`](ProductOptionsSelect.md)\<`true`\>

#### product-reviews

> **product-reviews**: [`ProductReviewsSelect`](ProductReviewsSelect.md)\<`false`\> \| [`ProductReviewsSelect`](ProductReviewsSelect.md)\<`true`\>

#### product-tags

> **product-tags**: [`ProductTagsSelect`](ProductTagsSelect.md)\<`false`\> \| [`ProductTagsSelect`](ProductTagsSelect.md)\<`true`\>

#### products

> **products**: [`ProductsSelect`](ProductsSelect.md)\<`false`\> \| [`ProductsSelect`](ProductsSelect.md)\<`true`\>

#### redirects

> **redirects**: [`RedirectsSelect`](RedirectsSelect.md)\<`false`\> \| [`RedirectsSelect`](RedirectsSelect.md)\<`true`\>

#### sales-channel

> **sales-channel**: [`SalesChannelSelect`](SalesChannelSelect.md)\<`false`\> \| [`SalesChannelSelect`](SalesChannelSelect.md)\<`true`\>

#### shipping

> **shipping**: [`ShippingSelect`](ShippingSelect.md)\<`false`\> \| [`ShippingSelect`](ShippingSelect.md)\<`true`\>

#### store

> **store**: [`StoreSelect`](StoreSelect.md)\<`false`\> \| [`StoreSelect`](StoreSelect.md)\<`true`\>

#### tags

> **tags**: [`TagsSelect`](TagsSelect.md)\<`false`\> \| [`TagsSelect`](TagsSelect.md)\<`true`\>

#### tax-rate

> **tax-rate**: [`TaxRateSelect`](TaxRateSelect.md)\<`false`\> \| [`TaxRateSelect`](TaxRateSelect.md)\<`true`\>

#### translations

> **translations**: [`TranslationsSelect`](TranslationsSelect.md)\<`false`\> \| [`TranslationsSelect`](TranslationsSelect.md)\<`true`\>

#### users

> **users**: [`UsersSelect`](UsersSelect.md)\<`false`\> \| [`UsersSelect`](UsersSelect.md)\<`true`\>

#### wishlist

> **wishlist**: [`WishlistSelect`](WishlistSelect.md)\<`false`\> \| [`WishlistSelect`](WishlistSelect.md)\<`true`\>

***

### db

> **db**: \{ `defaultIDType`: `string`; \}

Defined in: [payload-types.ts:186](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L186)

#### defaultIDType

> **defaultIDType**: `string`

***

### fallbackLocale

> **fallbackLocale**: `false` \| `"en"` \| `"es"` \| `"zh"` \| `"ja"` \| `"ko"` \| `"fr"` \| `"de"` \| `"it"` \| `"pt"` \| `"nl"` \| `"ru"` \| `"pl"` \| `"tr"` \| `"cs"` \| `"el"` \| `"ar"` \| `"hi"` \| `"id"` \| `"th"` \| `"vi"` \| `"ms"` \| `"sv"` \| `"da"` \| `"no"` \| `"fi"` \| `"false"` \| `"none"` \| `"null"` \| (`"en"` \| `"es"` \| `"zh"` \| `"ja"` \| `"ko"` \| `"fr"` \| `"de"` \| `"it"` \| `"pt"` \| `"nl"` \| `"ru"` \| `"pl"` \| `"tr"` \| `"cs"` \| `"el"` \| `"ar"` \| `"hi"` \| `"id"` \| `"th"` \| `"vi"` \| `"ms"` \| `"sv"` \| `"da"` \| `"no"` \| `"fi"`)[] \| `null`

Defined in: [payload-types.ts:189](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L189)

***

### globals

> **globals**: \{ `ecommerce-settings`: [`EcommerceSettings`](EcommerceSettings.md); `footer`: [`Footer`](Footer.md); `header`: [`Header`](Header.md); `settings`: [`Settings`](Settings.md); \}

Defined in: [payload-types.ts:247](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L247)

#### ecommerce-settings

> **ecommerce-settings**: [`EcommerceSettings`](EcommerceSettings.md)

#### footer

> **footer**: [`Footer`](Footer.md)

#### header

> **header**: [`Header`](Header.md)

#### settings

> **settings**: [`Settings`](Settings.md)

***

### globalsSelect

> **globalsSelect**: \{ `ecommerce-settings`: [`EcommerceSettingsSelect`](EcommerceSettingsSelect.md)\<`false`\> \| [`EcommerceSettingsSelect`](EcommerceSettingsSelect.md)\<`true`\>; `footer`: [`FooterSelect`](FooterSelect.md)\<`false`\> \| [`FooterSelect`](FooterSelect.md)\<`true`\>; `header`: [`HeaderSelect`](HeaderSelect.md)\<`false`\> \| [`HeaderSelect`](HeaderSelect.md)\<`true`\>; `settings`: [`SettingsSelect`](SettingsSelect.md)\<`false`\> \| [`SettingsSelect`](SettingsSelect.md)\<`true`\>; \}

Defined in: [payload-types.ts:253](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L253)

#### ecommerce-settings

> **ecommerce-settings**: [`EcommerceSettingsSelect`](EcommerceSettingsSelect.md)\<`false`\> \| [`EcommerceSettingsSelect`](EcommerceSettingsSelect.md)\<`true`\>

#### footer

> **footer**: [`FooterSelect`](FooterSelect.md)\<`false`\> \| [`FooterSelect`](FooterSelect.md)\<`true`\>

#### header

> **header**: [`HeaderSelect`](HeaderSelect.md)\<`false`\> \| [`HeaderSelect`](HeaderSelect.md)\<`true`\>

#### settings

> **settings**: [`SettingsSelect`](SettingsSelect.md)\<`false`\> \| [`SettingsSelect`](SettingsSelect.md)\<`true`\>

***

### jobs

> **jobs**: \{ `tasks`: \{ `inline`: \{ `input`: `unknown`; `output`: `unknown`; \}; `schedulePublish`: [`TaskSchedulePublish`](TaskSchedulePublish.md); \}; `workflows`: `unknown`; \}

Defined in: [payload-types.ts:292](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L292)

#### tasks

> **tasks**: \{ `inline`: \{ `input`: `unknown`; `output`: `unknown`; \}; `schedulePublish`: [`TaskSchedulePublish`](TaskSchedulePublish.md); \}

##### tasks.inline

> **inline**: \{ `input`: `unknown`; `output`: `unknown`; \}

##### tasks.inline.input

> **input**: `unknown`

##### tasks.inline.output

> **output**: `unknown`

##### tasks.schedulePublish

> **schedulePublish**: [`TaskSchedulePublish`](TaskSchedulePublish.md)

#### workflows

> **workflows**: `unknown`

***

### locale

> **locale**: `"en"` \| `"es"` \| `"zh"` \| `"ja"` \| `"ko"` \| `"fr"` \| `"de"` \| `"it"` \| `"pt"` \| `"nl"` \| `"ru"` \| `"pl"` \| `"tr"` \| `"cs"` \| `"el"` \| `"ar"` \| `"hi"` \| `"id"` \| `"th"` \| `"vi"` \| `"ms"` \| `"sv"` \| `"da"` \| `"no"` \| `"fi"`

Defined in: [payload-types.ts:259](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L259)

***

### user

> **user**: [`Customer`](Customer.md) & \{ `collection`: `"customers"`; \} \| [`User`](User.md) & \{ `collection`: `"users"`; \}

Defined in: [payload-types.ts:285](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L285)
