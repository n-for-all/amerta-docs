---
title: Import Map
layout: docs
---

[**amerta**](../../../../../README.md)

***

[amerta](../../../../../modules.md) / [app/⟮payload⟯/admin/importMap](../README.md) / importMap

# Variable: importMap

> `const` **importMap**: \{ `@/amerta/collections/Pages/Label#Label`: `FC`\<`RowLabelProps`\>; `@/amerta/components/BeforeLogin#default`: `FC`\<\{ \}\>; `@/amerta/components/Branding/AmertaBranding#AmertaBranding`: `FC`\<\{ \}\>; `@/amerta/components/ColorPicker/#default`: (`__namedParameters`) => `Element`; `@/amerta/components/Dashboard#default`: `FC`\<\{ \}\>; `@/amerta/components/DashboardLink#default`: `FC`\<\{ `payload`: `BasePayload`; `viewType`: `string`; \}\>; `@/amerta/components/EmailTemplate/index#EmailBuilder`: `FC`\<`Props`\>; `@/amerta/components/Imports/ImportSampleData#ImportSampleData`: (`__namedParameters`) => `Element`; `@/amerta/components/Imports/ImportShopifyData#ImportShopifyData`: (`__namedParameters`) => `Element`; `@/amerta/components/Imports/ImportView#ImportView`: (`__namedParameters`) => `Element`; `@/amerta/components/Imports/index#default`: (`__namedParameters`) => `Promise`\<`Element`\>; `@/amerta/components/Order/Actions/index#OrderActions`: `FC`\<\{ \}\>; `@/amerta/components/Order#OrderAdmin`: `FC`\<`any`\>; `@/amerta/components/Price/#default`: (`props`) => `Element`; `@/amerta/components/Product/ProductVariant#default`: `FC`\<\{ `path`: `string`; \}\>; `@/amerta/components/SendTestEmailButton/index#SendTestEmailButton`: `FC`\<\{ \}\>; `@/amerta/components/UnsplashImport#UnsplashImport`: (`__namedParameters`) => `Element`; `@/amerta/components/UnsplashImport#UnsplashImportProductMedia`: () => `Element`; `@/amerta/components/VariantField/#default`: (`__namedParameters`) => `Element`; `@/amerta/components/Versions/Pages/PageVersions#PageVersions`: (`__namedParameters`) => `Element`; `@/amerta/fields/color/ColorField#ColorPickerFieldComponent`: `FC`\<`ColorPickerFieldBaseClientProps` & \{ \} & `Omit`\<`ClientComponentProps`, `"customComponents"` \| `"field"`\>\>; `@/amerta/fields/icon/IconField#default`: `FC`\<\{ `label`: `string`; `path`: `string`; \}\>; `@/amerta/fields/link/AutoLabel#AutoLabel`: `FC`\<`Props`\>; `@/amerta/fields/link/RowLabel#Label`: (`props`) => `Element`; `@/amerta/fields/link/RowLabel#RowLabel`: `FC`\<`RowLabelProps`\>; `@/amerta/fields/localeSelector/index#LocaleSelector`: `FC`\<`Props`\>; `@/amerta/fields/phone/PhoneFieldComponent#default`: `FC`\<`PhoneFieldProps`\>; `@/amerta/fields/slug/SlugComponent#SlugComponent`: `FC`\<`SlugComponentProps`\>; `@/amerta/fields/translate/AIAgentButton#AIAgentButton`: `FC`\<\{ \}\>; `@/amerta/fields/translate/AIBulkTranslateButton#AIBulkTranslateButton`: `FC`\<\{ `collectionSlug`: `string`; \}\>; `@/amerta/fields/translate/AITranslateButton#AITranslateButton`: `FC`\<\{ \}\>; `@/amerta/globals/Integrations/fields/N8NHelp#N8NHelp`: `FC`\<\{ \}\>; `@/amerta/globals/Integrations/fields/N8NTestButton#N8NTestButton`: `FC`\<\{ \}\>; `@/amerta/theme/admin/Icon#Icon`: () => `Promise`\<`Element`\>; `@/amerta/theme/admin/Logo#Logo`: () => `Promise`\<`Element`\>; `@/amerta/theme/blocks/common/Footer/RowLabel#RowLabel`: `FC`\<`RowLabelProps`\>; `@/amerta/theme/blocks/common/Footer/RowLabel#SocialMediaRowLabel`: `FC`\<`RowLabelProps`\>; `@payloadcms/next/rsc#CollectionCards`: (`props`) => `Promise`\<`Element`\>; `@payloadcms/plugin-seo/client#MetaDescriptionComponent`: `FC`\<`MetaDescriptionProps`\>; `@payloadcms/plugin-seo/client#MetaImageComponent`: `FC`\<`MetaImageProps`\>; `@payloadcms/plugin-seo/client#MetaTitleComponent`: `FC`\<`MetaTitleProps`\>; `@payloadcms/plugin-seo/client#OverviewComponent`: `FC`\<`OverviewProps`\>; `@payloadcms/plugin-seo/client#PreviewComponent`: `FC`\<`PreviewProps`\>; `@payloadcms/richtext-lexical/client#AlignFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#BlockquoteFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#BlocksFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `any`\>; `@payloadcms/richtext-lexical/client#BoldFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#ChecklistFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#FixedToolbarFeatureClient`: `FeatureProviderProviderClient`\<`FixedToolbarFeatureProps`, `FixedToolbarFeatureProps`\>; `@payloadcms/richtext-lexical/client#HeadingFeatureClient`: `FeatureProviderProviderClient`\<`HeadingFeatureProps`, `HeadingFeatureProps`\>; `@payloadcms/richtext-lexical/client#HorizontalRuleFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#IndentFeatureClient`: `FeatureProviderProviderClient`\<`IndentFeatureProps`, `IndentFeatureProps`\>; `@payloadcms/richtext-lexical/client#InlineCodeFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#InlineToolbarFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#ItalicFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#LinkFeatureClient`: `FeatureProviderProviderClient`\<`ClientProps`, `ClientProps`\>; `@payloadcms/richtext-lexical/client#OrderedListFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#ParagraphFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#RelationshipFeatureClient`: `FeatureProviderProviderClient`\<`RelationshipFeatureProps`, `RelationshipFeatureProps`\>; `@payloadcms/richtext-lexical/client#SlateToLexicalFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#StrikethroughFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#SubscriptFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#SuperscriptFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#UnderlineFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#UnorderedListFeatureClient`: `FeatureProviderProviderClient`\<`undefined`, `undefined`\>; `@payloadcms/richtext-lexical/client#UploadFeatureClient`: `FeatureProviderProviderClient`\<`UploadFeaturePropsClient`, `UploadFeaturePropsClient`\>; `@payloadcms/richtext-lexical/rsc#LexicalDiffComponent`: `RichTextFieldDiffServerComponent`; `@payloadcms/richtext-lexical/rsc#RscEntryLexicalCell`: `FC`\<`LexicalRichTextCellProps`\>; `@payloadcms/richtext-lexical/rsc#RscEntryLexicalField`: `FC`\<\{ \} & `ClientComponentProps` & `Pick`\<`FieldPaths`, `"path"`\> & `Pick`\<`LexicalEditorProps`, `"admin"`\> & `ServerComponentProps`\>; \}

Defined in: [app/(payload)/admin/importMap.js:71](https://github.com/n-for-all/amerta/blob/main/src/app/(payload)/admin/importMap.js#L71)

## Type Declaration

### @/amerta/collections/Pages/Label#Label

> **@/amerta/collections/Pages/Label#Label**: `FC`\<`RowLabelProps`\> = `Label_af1192929b02b764ee8d11c4d1c96ee8`

### @/amerta/components/BeforeLogin#default

> **@/amerta/components/BeforeLogin#default**: `FC`\<\{ \}\> = `default_79d3346fbd10228dede0f2b504e327b1`

### @/amerta/components/Branding/AmertaBranding#AmertaBranding

> **@/amerta/components/Branding/AmertaBranding#AmertaBranding**: `FC`\<\{ \}\> = `AmertaBranding_678971af90eba11248fe8384adb74578`

### @/amerta/components/ColorPicker/#default()

> **@/amerta/components/ColorPicker/#default**: (`__namedParameters`) => `Element` = `default_8632f4bd9476e2343e3e4d85c87cc9e6`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `field`: \{ `label`: `string`; `required?`: `boolean`; \}; `path`: `string`; \} |
| `__namedParameters.field` | \{ `label`: `string`; `required?`: `boolean`; \} |
| `__namedParameters.field.label` | `string` |
| `__namedParameters.field.required?` | `boolean` |
| `__namedParameters.path` | `string` |

#### Returns

`Element`

### @/amerta/components/Dashboard#default

> **@/amerta/components/Dashboard#default**: `FC`\<\{ \}\> = `default_1adc9c57051681d25f140e20110aee95`

### @/amerta/components/DashboardLink#default

> **@/amerta/components/DashboardLink#default**: `FC`\<\{ `payload`: `BasePayload`; `viewType`: `string`; \}\> = `default_c3bc619fc6ea9a58b3c734facecbaf67`

### @/amerta/components/EmailTemplate/index#EmailBuilder

> **@/amerta/components/EmailTemplate/index#EmailBuilder**: `FC`\<`Props`\> = `EmailBuilder_67fa476ffa01b051d0a96133b1314340`

### @/amerta/components/Imports/ImportSampleData#ImportSampleData()

> **@/amerta/components/Imports/ImportSampleData#ImportSampleData**: (`__namedParameters`) => `Element` = `ImportSampleData_860412cd692c06c6c62c55a738e6a64f`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | `AdminViewServerProps` |

#### Returns

`Element`

### @/amerta/components/Imports/ImportShopifyData#ImportShopifyData()

> **@/amerta/components/Imports/ImportShopifyData#ImportShopifyData**: (`__namedParameters`) => `Element` = `ImportShopifyData_361417f9da6060fadef2ba6a85278576`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | `AdminViewServerProps` |

#### Returns

`Element`

### @/amerta/components/Imports/ImportView#ImportView()

> **@/amerta/components/Imports/ImportView#ImportView**: (`__namedParameters`) => `Element` = `ImportView_78d45beff5565c48bd6068642c03a030`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | `AdminViewServerProps` |

#### Returns

`Element`

### @/amerta/components/Imports/index#default()

> **@/amerta/components/Imports/index#default**: (`__namedParameters`) => `Promise`\<`Element`\> = `default_98f051e3cd759a61574cdf9728f35fef`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `req`: `any`; \} |
| `__namedParameters.req` | `any` |

#### Returns

`Promise`\<`Element`\>

### @/amerta/components/Order/Actions/index#OrderActions

> **@/amerta/components/Order/Actions/index#OrderActions**: `FC`\<\{ \}\> = `OrderActions_02135cdcbc0c9326a6ba3c2660c4c740`

### @/amerta/components/Order#OrderAdmin

> **@/amerta/components/Order#OrderAdmin**: `FC`\<`any`\> = `OrderAdmin_18a50d419bd44b124c382b13f5e7610d`

### @/amerta/components/Price/#default()

> **@/amerta/components/Price/#default**: (`props`) => `Element` = `default_cf557267df5c0cb5e1268847ab214899`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `props` | `any` |

#### Returns

`Element`

### @/amerta/components/Product/ProductVariant#default

> **@/amerta/components/Product/ProductVariant#default**: `FC`\<\{ `path`: `string`; \}\> = `default_0dccb26643971045d66d36c52aa9af99`

### @/amerta/components/SendTestEmailButton/index#SendTestEmailButton

> **@/amerta/components/SendTestEmailButton/index#SendTestEmailButton**: `FC`\<\{ \}\> = `SendTestEmailButton_417456c3abb8d06fe8fd73955487a582`

### @/amerta/components/UnsplashImport#UnsplashImport()

> **@/amerta/components/UnsplashImport#UnsplashImport**: (`__namedParameters`) => `Element` = `UnsplashImport_87eec4ae3a925586386d06209c58fdaa`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `collection?`: `string`; \} |
| `__namedParameters.collection?` | `string` |

#### Returns

`Element`

### @/amerta/components/UnsplashImport#UnsplashImportProductMedia()

> **@/amerta/components/UnsplashImport#UnsplashImportProductMedia**: () => `Element` = `UnsplashImportProductMedia_87eec4ae3a925586386d06209c58fdaa`

#### Returns

`Element`

### @/amerta/components/VariantField/#default()

> **@/amerta/components/VariantField/#default**: (`__namedParameters`) => `Element` = `default_076aee7798ed124b89518413d2129a15`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | \{ `field`: \{ `label`: `string`; `required?`: `boolean`; \}; `path`: `string`; \} |
| `__namedParameters.field` | \{ `label`: `string`; `required?`: `boolean`; \} |
| `__namedParameters.field.label` | `string` |
| `__namedParameters.field.required?` | `boolean` |
| `__namedParameters.path` | `string` |

#### Returns

`Element`

### @/amerta/components/Versions/Pages/PageVersions#PageVersions()

> **@/amerta/components/Versions/Pages/PageVersions#PageVersions**: (`__namedParameters`) => `Element` = `PageVersions_5a815c3a6134f53dd529f87e979e076c`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | `AdminViewServerProps` |

#### Returns

`Element`

### @/amerta/fields/color/ColorField#ColorPickerFieldComponent

> **@/amerta/fields/color/ColorField#ColorPickerFieldComponent**: `FC`\<`ColorPickerFieldBaseClientProps` & \{ \} & `Omit`\<`ClientComponentProps`, `"customComponents"` \| `"field"`\>\> = `ColorPickerFieldComponent_dcaf2a7c947f567348373d926fff513b`

### @/amerta/fields/icon/IconField#default

> **@/amerta/fields/icon/IconField#default**: `FC`\<\{ `label`: `string`; `path`: `string`; \}\> = `default_8946a584fc5892c7d04541413780438b`

### @/amerta/fields/link/AutoLabel#AutoLabel

> **@/amerta/fields/link/AutoLabel#AutoLabel**: `FC`\<`Props`\> = `AutoLabel_4136483de40157b0b51a9c8419afb728`

### @/amerta/fields/link/RowLabel#Label()

> **@/amerta/fields/link/RowLabel#Label**: (`props`) => `Element` = `Label_9f89a51446befc05f6190d7c481d0d20`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `props` | `any` |

#### Returns

`Element`

### @/amerta/fields/link/RowLabel#RowLabel

> **@/amerta/fields/link/RowLabel#RowLabel**: `FC`\<`RowLabelProps`\> = `RowLabel_9f89a51446befc05f6190d7c481d0d20`

### @/amerta/fields/localeSelector/index#LocaleSelector

> **@/amerta/fields/localeSelector/index#LocaleSelector**: `FC`\<`Props`\> = `LocaleSelector_33fbf62731a3e0f8e4b56572c17ae705`

### @/amerta/fields/phone/PhoneFieldComponent#default

> **@/amerta/fields/phone/PhoneFieldComponent#default**: `FC`\<`PhoneFieldProps`\> = `default_730fb1b5206d51ba3a4a24c948c8c7e3`

### @/amerta/fields/slug/SlugComponent#SlugComponent

> **@/amerta/fields/slug/SlugComponent#SlugComponent**: `FC`\<`SlugComponentProps`\> = `SlugComponent_6856789cec373e2140f714702910988e`

### @/amerta/fields/translate/AIAgentButton#AIAgentButton

> **@/amerta/fields/translate/AIAgentButton#AIAgentButton**: `FC`\<\{ \}\> = `AIAgentButton_0b7ecaa83dbe456b758af7f412c01a6b`

### @/amerta/fields/translate/AIBulkTranslateButton#AIBulkTranslateButton

> **@/amerta/fields/translate/AIBulkTranslateButton#AIBulkTranslateButton**: `FC`\<\{ `collectionSlug`: `string`; \}\> = `AIBulkTranslateButton_dfda55403b80c8859d6e8bf0cc691a5b`

### @/amerta/fields/translate/AITranslateButton#AITranslateButton

> **@/amerta/fields/translate/AITranslateButton#AITranslateButton**: `FC`\<\{ \}\> = `AITranslateButton_6b5e411106171f4df368bdf10bad55f2`

### @/amerta/globals/Integrations/fields/N8NHelp#N8NHelp

> **@/amerta/globals/Integrations/fields/N8NHelp#N8NHelp**: `FC`\<\{ \}\> = `N8NHelp_938b5e1385d981bfb0396f904d611ec1`

### @/amerta/globals/Integrations/fields/N8NTestButton#N8NTestButton

> **@/amerta/globals/Integrations/fields/N8NTestButton#N8NTestButton**: `FC`\<\{ \}\> = `N8NTestButton_3fc92912a4711ac7db0cd57d17c1a99e`

### @/amerta/theme/admin/Icon#Icon()

> **@/amerta/theme/admin/Icon#Icon**: () => `Promise`\<`Element`\> = `Icon_cb15aefbbc30e5bb599344050f8664f7`

#### Returns

`Promise`\<`Element`\>

### @/amerta/theme/admin/Logo#Logo()

> **@/amerta/theme/admin/Logo#Logo**: () => `Promise`\<`Element`\> = `Logo_46634ccd9d720bf8ed75cdbe749851ad`

#### Returns

`Promise`\<`Element`\>

### @/amerta/theme/blocks/common/Footer/RowLabel#RowLabel

> **@/amerta/theme/blocks/common/Footer/RowLabel#RowLabel**: `FC`\<`RowLabelProps`\> = `RowLabel_4027df51f784d590fe12493398326d17`

### @/amerta/theme/blocks/common/Footer/RowLabel#SocialMediaRowLabel

> **@/amerta/theme/blocks/common/Footer/RowLabel#SocialMediaRowLabel**: `FC`\<`RowLabelProps`\> = `SocialMediaRowLabel_4027df51f784d590fe12493398326d17`

### @payloadcms/next/rsc#CollectionCards()

> **@payloadcms/next/rsc#CollectionCards**: (`props`) => `Promise`\<`Element`\> = `CollectionCards_f9c02e79a4aed9a3924487c0cd4cafb1`

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `props` | `WidgetServerProps` |

#### Returns

`Promise`\<`Element`\>

### @payloadcms/plugin-seo/client#MetaDescriptionComponent

> **@payloadcms/plugin-seo/client#MetaDescriptionComponent**: `FC`\<`MetaDescriptionProps`\> = `MetaDescriptionComponent_a8a977ebc872c5d5ea7ee689724c0860`

### @payloadcms/plugin-seo/client#MetaImageComponent

> **@payloadcms/plugin-seo/client#MetaImageComponent**: `FC`\<`MetaImageProps`\> = `MetaImageComponent_a8a977ebc872c5d5ea7ee689724c0860`

### @payloadcms/plugin-seo/client#MetaTitleComponent

> **@payloadcms/plugin-seo/client#MetaTitleComponent**: `FC`\<`MetaTitleProps`\> = `MetaTitleComponent_a8a977ebc872c5d5ea7ee689724c0860`

### @payloadcms/plugin-seo/client#OverviewComponent

> **@payloadcms/plugin-seo/client#OverviewComponent**: `FC`\<`OverviewProps`\> = `OverviewComponent_a8a977ebc872c5d5ea7ee689724c0860`

### @payloadcms/plugin-seo/client#PreviewComponent

> **@payloadcms/plugin-seo/client#PreviewComponent**: `FC`\<`PreviewProps`\> = `PreviewComponent_a8a977ebc872c5d5ea7ee689724c0860`

### @payloadcms/richtext-lexical/client#AlignFeatureClient

> **@payloadcms/richtext-lexical/client#AlignFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `AlignFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#BlockquoteFeatureClient

> **@payloadcms/richtext-lexical/client#BlockquoteFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `BlockquoteFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#BlocksFeatureClient

> **@payloadcms/richtext-lexical/client#BlocksFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `any`\> = `BlocksFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#BoldFeatureClient

> **@payloadcms/richtext-lexical/client#BoldFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `BoldFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#ChecklistFeatureClient

> **@payloadcms/richtext-lexical/client#ChecklistFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `ChecklistFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#FixedToolbarFeatureClient

> **@payloadcms/richtext-lexical/client#FixedToolbarFeatureClient**: `FeatureProviderProviderClient`\<`FixedToolbarFeatureProps`, `FixedToolbarFeatureProps`\> = `FixedToolbarFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#HeadingFeatureClient

> **@payloadcms/richtext-lexical/client#HeadingFeatureClient**: `FeatureProviderProviderClient`\<`HeadingFeatureProps`, `HeadingFeatureProps`\> = `HeadingFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#HorizontalRuleFeatureClient

> **@payloadcms/richtext-lexical/client#HorizontalRuleFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `HorizontalRuleFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#IndentFeatureClient

> **@payloadcms/richtext-lexical/client#IndentFeatureClient**: `FeatureProviderProviderClient`\<`IndentFeatureProps`, `IndentFeatureProps`\> = `IndentFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#InlineCodeFeatureClient

> **@payloadcms/richtext-lexical/client#InlineCodeFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `InlineCodeFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#InlineToolbarFeatureClient

> **@payloadcms/richtext-lexical/client#InlineToolbarFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `InlineToolbarFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#ItalicFeatureClient

> **@payloadcms/richtext-lexical/client#ItalicFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `ItalicFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#LinkFeatureClient

> **@payloadcms/richtext-lexical/client#LinkFeatureClient**: `FeatureProviderProviderClient`\<`ClientProps`, `ClientProps`\> = `LinkFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#OrderedListFeatureClient

> **@payloadcms/richtext-lexical/client#OrderedListFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `OrderedListFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#ParagraphFeatureClient

> **@payloadcms/richtext-lexical/client#ParagraphFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `ParagraphFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#RelationshipFeatureClient

> **@payloadcms/richtext-lexical/client#RelationshipFeatureClient**: `FeatureProviderProviderClient`\<`RelationshipFeatureProps`, `RelationshipFeatureProps`\> = `RelationshipFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#SlateToLexicalFeatureClient

> **@payloadcms/richtext-lexical/client#SlateToLexicalFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `SlateToLexicalFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#StrikethroughFeatureClient

> **@payloadcms/richtext-lexical/client#StrikethroughFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `StrikethroughFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#SubscriptFeatureClient

> **@payloadcms/richtext-lexical/client#SubscriptFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `SubscriptFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#SuperscriptFeatureClient

> **@payloadcms/richtext-lexical/client#SuperscriptFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `SuperscriptFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#UnderlineFeatureClient

> **@payloadcms/richtext-lexical/client#UnderlineFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `UnderlineFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#UnorderedListFeatureClient

> **@payloadcms/richtext-lexical/client#UnorderedListFeatureClient**: `FeatureProviderProviderClient`\<`undefined`, `undefined`\> = `UnorderedListFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/client#UploadFeatureClient

> **@payloadcms/richtext-lexical/client#UploadFeatureClient**: `FeatureProviderProviderClient`\<`UploadFeaturePropsClient`, `UploadFeaturePropsClient`\> = `UploadFeatureClient_e70f5e05f09f93e00b997edb1ef0c864`

### @payloadcms/richtext-lexical/rsc#LexicalDiffComponent

> **@payloadcms/richtext-lexical/rsc#LexicalDiffComponent**: `RichTextFieldDiffServerComponent` = `LexicalDiffComponent_44fe37237e0ebf4470c9990d8cb7b07e`

### @payloadcms/richtext-lexical/rsc#RscEntryLexicalCell

> **@payloadcms/richtext-lexical/rsc#RscEntryLexicalCell**: `FC`\<`LexicalRichTextCellProps`\> = `RscEntryLexicalCell_44fe37237e0ebf4470c9990d8cb7b07e`

### @payloadcms/richtext-lexical/rsc#RscEntryLexicalField

> **@payloadcms/richtext-lexical/rsc#RscEntryLexicalField**: `FC`\<\{ \} & `ClientComponentProps` & `Pick`\<`FieldPaths`, `"path"`\> & `Pick`\<`LexicalEditorProps`, `"admin"`\> & `ServerComponentProps`\> = `RscEntryLexicalField_44fe37237e0ebf4470c9990d8cb7b07e`
