---
title: Settings
layout: docs
---

[**amerta**](../../README.md)

***

[amerta](../../modules.md) / [payload-types](../README.md) / Settings

# Interface: Settings

Defined in: [payload-types.ts:5641](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5641)

This interface was referenced by `Config`'s JSON-Schema
via the `definition` "settings".

## Properties

### accountPageDescription?

> `optional` **accountPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5810](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5810)

SEO description for the account page

***

### accountPageTitle?

> `optional` **accountPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5806](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5806)

SEO title for the account page

***

### addressesPageDescription?

> `optional` **addressesPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5818](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5818)

SEO description for the addresses page

***

### addressesPageTitle?

> `optional` **addressesPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5814](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5814)

SEO title for the addresses page

***

### aiModel?

> `optional` **aiModel**: `"gemini-2.0-flash"` \| `"gemini-2.5-flash"` \| `"gemini-2.0-flash-lite"` \| `"gemini-flash-latest"` \| `"gemini-pro-latest"` \| `null`

Defined in: [payload-types.ts:6052](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6052)

Select the AI model to use for content generation

***

### androidIcon?

> `optional` **androidIcon**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5726](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5726)

Android icon for home screen (192x192 pixels recommended)

***

### appleSettings?

> `optional` **appleSettings**: \{ `clientId?`: `string` \| `null`; `enabled?`: `boolean` \| `null`; `keyId?`: `string` \| `null`; `privateKey?`: `string` \| `null`; `teamId?`: `string` \| `null`; \}

Defined in: [payload-types.ts:6037](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6037)

#### clientId?

> `optional` **clientId**: `string` \| `null`

#### enabled?

> `optional` **enabled**: `boolean` \| `null`

#### keyId?

> `optional` **keyId**: `string` \| `null`

#### privateKey?

> `optional` **privateKey**: `string` \| `null`

#### teamId?

> `optional` **teamId**: `string` \| `null`

***

### appleTouchIcon?

> `optional` **appleTouchIcon**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5722](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5722)

Apple touch icon for iOS devices (180x180 pixels recommended)

***

### backgroundColor?

> `optional` **backgroundColor**: `string` \| `null`

Defined in: [payload-types.ts:6094](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6094)

Background color for PWA (e.g., #ffffff)

***

### blogPageDescription?

> `optional` **blogPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5754](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5754)

SEO description for the blog page

***

### blogPageTitle?

> `optional` **blogPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5750](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5750)

SEO title for the blog page

***

### brandsPageDescription?

> `optional` **brandsPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5850](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5850)

SEO description for the brands page

***

### brandsPageTitle?

> `optional` **brandsPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5846](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5846)

SEO title for the brands page

***

### cartPageDescription?

> `optional` **cartPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5890](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5890)

SEO description for the cart page

***

### cartPageTitle?

> `optional` **cartPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5886](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5886)

SEO title for the cart page

***

### categoriesPageDescription?

> `optional` **categoriesPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5874](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5874)

SEO description for the categories page

***

### categoriesPageTitle?

> `optional` **categoriesPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5870](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5870)

SEO title for the categories page

***

### checkoutPageDescription?

> `optional` **checkoutPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5898](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5898)

SEO description for the checkout page

***

### checkoutPageTitle?

> `optional` **checkoutPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5894](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5894)

SEO title for the checkout page

***

### collectionsPageDescription?

> `optional` **collectionsPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5842](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5842)

SEO description for the collections page

***

### collectionsPageTitle?

> `optional` **collectionsPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5838](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5838)

SEO title for the collections page

***

### consentPrivacyPolicy?

> `optional` **consentPrivacyPolicy**: `string` \| [`Page`](Page.md) \| `null`

Defined in: [payload-types.ts:6074](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6074)

URL to your privacy policy for consent purposes

***

### createAccountPageDescription?

> `optional` **createAccountPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5762](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5762)

SEO description for the create account page

***

### createAccountPageTitle?

> `optional` **createAccountPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5758](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5758)

SEO title for the create account page

***

### createdAt?

> `optional` **createdAt**: `string` \| `null`

Defined in: [payload-types.ts:6112](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6112)

***

### dateFormat?

> `optional` **dateFormat**: `string` \| `null`

Defined in: [payload-types.ts:5658](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5658)

Format for displaying dates throughout the site (e.g., 'MMM dd, yyyy')

***

### defaultPhoneCountryCode?

> `optional` **defaultPhoneCountryCode**: `"+1"` \| `"+44"` \| `"+61"` \| `"+91"` \| `"+86"` \| `"+81"` \| `"+82"` \| `"+33"` \| `"+49"` \| `"+39"` \| `"+34"` \| `"+31"` \| `"+46"` \| `"+41"` \| `"+43"` \| `"+47"` \| `"+45"` \| `"+358"` \| `"+48"` \| `"+421"` \| `"+385"` \| `"+36"` \| `"+40"` \| `"+359"` \| `"+30"` \| `"+213"` \| `"+20"` \| `"+27"` \| `"+55"` \| `"+57"` \| `"+56"` \| `"+54"` \| `"+51"` \| `"+52"` \| `"+506"` \| `"+966"` \| `"+971"` \| `"+974"` \| `"+965"` \| `"+968"` \| `"+92"` \| `"+880"` \| `"+66"` \| `"+60"` \| `"+65"` \| `"+63"` \| `"+84"` \| `"+62"` \| `"+64"` \| `null`

Defined in: [payload-types.ts:5662](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5662)

Default country code for phone number inputs (e.g., '+1' for USA)

***

### defaultSeoDescription?

> `optional` **defaultSeoDescription**: `string` \| `null`

Defined in: [payload-types.ts:5738](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5738)

Default description when no specific description is set

***

### defaultSeoImage?

> `optional` **defaultSeoImage**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5742](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5742)

Default image for social media sharing (1200x630 recommended)

***

### defaultSeoPaginationTitle?

> `optional` **defaultSeoPaginationTitle**: `string` \| `null`

Defined in: [payload-types.ts:5746](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5746)

Don't add {siteName} here, it will be appended automatically from the SEO Title Template setting. Use %s for the base title and %d for the page number

***

### defaultSeoTitle?

> `optional` **defaultSeoTitle**: `string` \| `null`

Defined in: [payload-types.ts:5734](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5734)

Default title when no specific title is set

***

### desktopScreenshot?

> `optional` **desktopScreenshot**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:6082](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6082)

Desktop PWA screenshot (must be exactly 1920x1080 pixels, landscape)

***

### dir?

> `optional` **dir**: `"rtl"` \| `"ltr"` \| `null`

Defined in: [payload-types.ts:6106](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6106)

Text direction for the PWA

***

### emailFooterAddress?

> `optional` **emailFooterAddress**: `string` \| `null`

Defined in: [payload-types.ts:5950](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5950)

Business address to display in email footer

***

### emailFooterEmail?

> `optional` **emailFooterEmail**: `string` \| `null`

Defined in: [payload-types.ts:5954](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5954)

Contact email to display in email footer

***

### emailFooterHtml?

> `optional` **emailFooterHtml**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:5962](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5962)

Additional custom HTML to append at the end of all emails (e.g., social media links, legal text)

***

### emailFooterPhone?

> `optional` **emailFooterPhone**: `string` \| `null`

Defined in: [payload-types.ts:5958](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5958)

Phone number to display in email footer

***

### emailLogo?

> `optional` **emailLogo**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5942](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5942)

Logo to display at the top of emails (recommended: max 600px wide, optimal height: 80-100px)

***

### emailThemeColor?

> `optional` **emailThemeColor**: `string` \| `null`

Defined in: [payload-types.ts:5946](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5946)

Choose a color for this email theme

***

### enableWhatsappChat?

> `optional` **enableWhatsappChat**: `boolean` \| `null`

Defined in: [payload-types.ts:6024](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6024)

Toggle to enable or disable WhatsApp chat support on the site

***

### facebookAppId?

> `optional` **facebookAppId**: `string` \| `null`

Defined in: [payload-types.ts:6019](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6019)

Facebook App ID for Open Graph

***

### facebookSettings?

> `optional` **facebookSettings**: \{ `clientId?`: `string` \| `null`; `clientSecret?`: `string` \| `null`; `enabled?`: `boolean` \| `null`; \}

Defined in: [payload-types.ts:6044](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6044)

#### clientId?

> `optional` **clientId**: `string` \| `null`

#### clientSecret?

> `optional` **clientSecret**: `string` \| `null`

#### enabled?

> `optional` **enabled**: `boolean` \| `null`

***

### favicon?

> `optional` **favicon**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:5718](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5718)

Site favicon (.ico, .png, or .svg format, 32x32 pixels recommended)

***

### fromEmail?

> `optional` **fromEmail**: `string` \| `null`

Defined in: [payload-types.ts:5910](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5910)

Default sender email address for all outgoing emails

***

### fromName?

> `optional` **fromName**: `string` \| `null`

Defined in: [payload-types.ts:5914](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5914)

Default sender name for all outgoing emails

***

### geminiTranslateApiKey?

> `optional` **geminiTranslateApiKey**: `string` \| `null`

Defined in: [payload-types.ts:6058](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6058)

API key for the selected AI service

***

### googleSettings?

> `optional` **googleSettings**: \{ `clientId?`: `string` \| `null`; `clientSecret?`: `string` \| `null`; `enabled?`: `boolean` \| `null`; \}

Defined in: [payload-types.ts:6029](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6029)

#### clientId?

> `optional` **clientId**: `string` \| `null`

#### clientSecret?

> `optional` **clientSecret**: `string` \| `null`

From Google Cloud Console

#### enabled?

> `optional` **enabled**: `boolean` \| `null`

***

### gtagConsentEnabled?

> `optional` **gtagConsentEnabled**: `boolean` \| `null`

Defined in: [payload-types.ts:6066](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6066)

Enable Google Consent Mode for GDPR compliance

***

### gtagEnabled?

> `optional` **gtagEnabled**: `boolean` \| `null`

Defined in: [payload-types.ts:6062](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6062)

Enable Google Analytics 4 tracking via GTag

***

### gtagId?

> `optional` **gtagId**: `string` \| `null`

Defined in: [payload-types.ts:6070](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6070)

Your Google Analytics 4 Measurement ID (e.g., GTM-XXXXXXXX)

***

### id

> **id**: `string`

Defined in: [payload-types.ts:5642](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5642)

***

### lang?

> `optional` **lang**: `string` \| `null`

Defined in: [payload-types.ts:6102](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6102)

Primary language for the PWA (default: en)

***

### locales?

> `optional` **locales**: `string`[]

Defined in: [payload-types.ts:5980](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5980)

Simple list of variant values

***

### loginPageDescription?

> `optional` **loginPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5770](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5770)

SEO description for the login page

***

### loginPageTitle?

> `optional` **loginPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5766](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5766)

SEO title for the login page

***

### logoutPageDescription?

> `optional` **logoutPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5906](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5906)

SEO description for the logout page

***

### logoutPageTitle?

> `optional` **logoutPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5902](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5902)

SEO title for the logout page

***

### manifestIcon?

> `optional` **manifestIcon**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:6078](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6078)

PWA icon image (must be exactly 512x512 pixels, SVG/PNG/WebP only)

***

### mobileScreenshot?

> `optional` **mobileScreenshot**: `string` \| [`Media`](Media.md) \| `null`

Defined in: [payload-types.ts:6086](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6086)

Mobile PWA screenshot (must be exactly 1080x1920 pixels, portrait)

***

### ogType?

> `optional` **ogType**: `"article"` \| `"website"` \| `null`

Defined in: [payload-types.ts:6020](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6020)

***

### ordersPageDescription?

> `optional` **ordersPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5826](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5826)

SEO description for the orders page

***

### ordersPageTitle?

> `optional` **ordersPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5822](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5822)

SEO title for the orders page

***

### productsPageDescription?

> `optional` **productsPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5858](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5858)

SEO description for the products page

***

### productsPageTitle?

> `optional` **productsPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5854](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5854)

SEO title for the products page

***

### productTagsPageDescription?

> `optional` **productTagsPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5866](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5866)

SEO description for the product tags page

***

### productTagsPageTitle?

> `optional` **productTagsPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5862](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5862)

SEO title for the product tags page

***

### profilePageDescription?

> `optional` **profilePageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5834](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5834)

SEO description for the profile page

***

### profilePageTitle?

> `optional` **profilePageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5830](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5830)

SEO title for the profile page

***

### pwaId?

> `optional` **pwaId**: `string` \| `null`

Defined in: [payload-types.ts:6110](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6110)

Unique identifier for the PWA

***

### recoverPasswordPageDescription?

> `optional` **recoverPasswordPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5778](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5778)

SEO description for the recover password page

***

### recoverPasswordPageTitle?

> `optional` **recoverPasswordPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5774](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5774)

SEO title for the recover password page

***

### resendVerificationEmailPageDescription?

> `optional` **resendVerificationEmailPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5786](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5786)

SEO description for the resend verification email page

***

### resendVerificationEmailPageTitle?

> `optional` **resendVerificationEmailPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5782](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5782)

SEO title for the resend verification email page

***

### resetPasswordPageDescription?

> `optional` **resetPasswordPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5794](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5794)

SEO description for the reset password page

***

### resetPasswordPageTitle?

> `optional` **resetPasswordPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5790](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5790)

SEO title for the reset password page

***

### reviewNotificationEmails?

> `optional` **reviewNotificationEmails**: \{ `email`: `string`; `id?`: `string` \| `null`; \}[] \| `null`

Defined in: [payload-types.ts:5988](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5988)

Add email addresses that should receive product review notifications

***

### reviewNotificationsEnabled?

> `optional` **reviewNotificationsEnabled**: `boolean` \| `null`

Defined in: [payload-types.ts:5984](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5984)

Enable email notifications when product reviews are submitted

***

### reviewNotificationTemplate?

> `optional` **reviewNotificationTemplate**: \{\[`k`: `string`\]: `unknown`; `root`: \{ `children`: \{\[`k`: `string`\]: `unknown`; `type`: `any`; `version`: `number`; \}[]; `direction`: `"rtl"` \| `"ltr"` \| `null`; `format`: `""` \| `"center"` \| `"left"` \| `"start"` \| `"right"` \| `"end"` \| `"justify"`; `indent`: `number`; `type`: `string`; `version`: `number`; \}; \} \| `null`

Defined in: [payload-types.ts:5997](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5997)

Template for review notification emails. Use {productName}, {reviewAuthor}, {reviewRating}, {reviewContent}, {timestamp} as placeholders

***

### scope?

> `optional` **scope**: `string` \| `null`

Defined in: [payload-types.ts:6098](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6098)

Navigation scope for the PWA (default: /)

***

### seoTitleTemplate?

> `optional` **seoTitleTemplate**: `string` \| `null`

Defined in: [payload-types.ts:5730](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5730)

Template for page titles. Use %s as placeholder for page title and {siteName} for site name

***

### siteDescription

> **siteDescription**: `string`

Defined in: [payload-types.ts:5650](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5650)

A brief description of your website for search engines and social media

***

### siteKeywords?

> `optional` **siteKeywords**: `string` \| `null`

Defined in: [payload-types.ts:5654](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5654)

Comma-separated keywords relevant to your site (e.g., 'ecommerce, fashion, clothing')

***

### siteTitle

> **siteTitle**: `string`

Defined in: [payload-types.ts:5646](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5646)

The main title of your website

***

### smtpEnabled?

> `optional` **smtpEnabled**: `boolean` \| `null`

Defined in: [payload-types.ts:5918](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5918)

Enable SMTP to send emails

***

### smtpHost?

> `optional` **smtpHost**: `string` \| `null`

Defined in: [payload-types.ts:5922](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5922)

SMTP server hostname (e.g., smtp.gmail.com)

***

### smtpPassword?

> `optional` **smtpPassword**: `string` \| `null`

Defined in: [payload-types.ts:5938](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5938)

Password for SMTP authentication

***

### smtpPort?

> `optional` **smtpPort**: `number` \| `null`

Defined in: [payload-types.ts:5926](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5926)

SMTP port number (typically 587 for TLS or 465 for SSL)

***

### smtpSecure?

> `optional` **smtpSecure**: `boolean` \| `null`

Defined in: [payload-types.ts:5930](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5930)

Enable SSL/TLS encryption for SMTP connection

***

### smtpUsername?

> `optional` **smtpUsername**: `string` \| `null`

Defined in: [payload-types.ts:5934](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5934)

Username for SMTP authentication

***

### tagsPageDescription?

> `optional` **tagsPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5882](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5882)

SEO description for the tags page

***

### tagsPageTitle?

> `optional` **tagsPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5878](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5878)

SEO title for the tags page

***

### themeColor?

> `optional` **themeColor**: `string` \| `null`

Defined in: [payload-types.ts:6090](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6090)

Primary theme color for PWA (e.g., #000000)

***

### twitterHandle?

> `optional` **twitterHandle**: `string` \| `null`

Defined in: [payload-types.ts:6015](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6015)

Your Twitter username (without @)

***

### updatedAt?

> `optional` **updatedAt**: `string` \| `null`

Defined in: [payload-types.ts:6111](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6111)

***

### verifyEmailPageDescription?

> `optional` **verifyEmailPageDescription**: `string` \| `null`

Defined in: [payload-types.ts:5802](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5802)

SEO description for the verify email page

***

### verifyEmailPageTitle?

> `optional` **verifyEmailPageTitle**: `string` \| `null`

Defined in: [payload-types.ts:5798](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L5798)

SEO title for the verify email page

***

### whatsappChatLink?

> `optional` **whatsappChatLink**: `string` \| `null`

Defined in: [payload-types.ts:6028](https://github.com/n-for-all/amerta/blob/main/src/payload-types.ts#L6028)

Link to enable WhatsApp chat support on the site
