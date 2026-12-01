---
title: "@pinanek/docskit"
description: "@pinanek/docskit for @pinanek/docskit 0.2.1. Generated from the public TypeScript exports."
---

# configuration

API version: `0.2.1`.

## Interfaces

<a id="docsconfig"></a>

### DocsConfig

#### Extended by

- [`ResolvedDocsConfig`](#resolveddocsconfig)

#### Properties

<a id="apinavigation"></a>

##### apiNavigation?

> `optional` **apiNavigation?**: [`Group`](#group)[]

<a id="basepath"></a>

##### basePath?

> `optional` **basePath?**: `string`

<a id="components"></a>

##### components?

> `optional` **components?**: `string`

Project-relative module exporting a default MDX component map.

<a id="copyright"></a>

##### copyright?

> `optional` **copyright?**: `string`

<a id="description"></a>

##### description

> **description**: `string`

<a id="editlink"></a>

##### editLink?

> `optional` **editLink?**: `false` \| [`EditLinkConfig`](#editlinkconfig)

Show source editing links on live authored pages; frozen snapshots are excluded.

<a id="favicon"></a>

##### favicon?

> `optional` **favicon?**: [`ThemeAsset`](#themeasset)

<a id="footerlinks"></a>

##### footerLinks?

> `optional` **footerLinks?**: [`FooterLink`](#footerlink)[]

<a id="homepage"></a>

##### homepage?

> `optional` **homepage?**: `string`

Project-relative module exporting a default React homepage.

<a id="image"></a>

##### image?

> `optional` **image?**: `string`

<a id="imagealt"></a>

##### imageAlt?

> `optional` **imageAlt?**: `string`

<a id="lang"></a>

##### lang?

> `optional` **lang?**: `string`

<a id="links"></a>

##### links?

> `optional` **links?**: [`NavLink`](#navlink)[]

<a id="logo"></a>

##### logo?

> `optional` **logo?**: [`ThemeAsset`](#themeasset)

<a id="markdown"></a>

##### markdown?

> `optional` **markdown?**: `boolean`

Export Markdown and LLM files and show page copy/download actions. Defaults to true.

<a id="name"></a>

##### name

> **name**: `string`

<a id="navigation"></a>

##### navigation

> **navigation**: [`Group`](#group)[]

<a id="og"></a>

##### og?

> `optional` **og?**: `false` \| [`OgImageConfig`](#ogimageconfig)

Automatic 1200 × 630 social image. Set false to disable generation.

<a id="pages"></a>

##### pages?

> `optional` **pages?**: `Record`&lt;`string`, `string`&gt;

Static routes mapped to project-relative modules exporting a default React page.

<a id="repository"></a>

##### repository?

> `optional` **repository?**: `string`

<a id="robots"></a>

##### robots?

> `optional` **robots?**: `boolean`

Generate robots.txt with the sitemap URL. Defaults to true.

<a id="sitemap"></a>

##### sitemap?

> `optional` **sitemap?**: `boolean` \| [`SitemapConfig`](#sitemapconfig)

Generate sitemap.xml. Next and archives are excluded once stable docs exist.

<a id="styles"></a>

##### styles?

> `optional` **styles?**: `string`[]

Project-relative CSS files, loaded after the built-in styles.

<a id="title"></a>

##### title?

> `optional` **title?**: `string`

<a id="url"></a>

##### url

> **url**: `string`

Public origin, e.g. https://example.com.

<a id="versioning"></a>

##### versioning?

> `optional` **versioning?**: `false` \| [`VersioningConfig`](#versioningconfig)

Enable documentation snapshots and a version selector.

***

<a id="editlinkconfig"></a>

### EditLinkConfig

#### Properties

<a id="pattern"></a>

##### pattern

> **pattern**: `string`

HTTP(S) URL template with :path replaced by the content-relative filename.

<a id="text"></a>

##### text?

> `optional` **text?**: `string`

***

<a id="ogimageconfig"></a>

### OgImageConfig

#### Properties

<a id="description-1"></a>

##### description?

> `optional` **description?**: `string`

<a id="footer"></a>

##### footer?

> `optional` **footer?**: `string`

<a id="highlight"></a>

##### highlight?

> `optional` **highlight?**: `string`

<a id="logo-1"></a>

##### logo?

> `optional` **logo?**: `string` \| `false`

Local public asset URL. Defaults to the site's light logo.

<a id="title-1"></a>

##### title?

> `optional` **title?**: `string`

***

<a id="resolveddocsconfig"></a>

### ResolvedDocsConfig

#### Extends

- [`DocsConfig`](#docsconfig)

#### Properties

<a id="apinavigation-1"></a>

##### apiNavigation

> **apiNavigation**: [`Group`](#group)[]

###### Overrides

[`DocsConfig`](#docsconfig).[`apiNavigation`](#apinavigation)

<a id="basepath-1"></a>

##### basePath

> **basePath**: `string`

###### Overrides

[`DocsConfig`](#docsconfig).[`basePath`](#basepath)

<a id="components-1"></a>

##### components?

> `optional` **components?**: `string`

Project-relative module exporting a default MDX component map.

###### Inherited from

[`DocsConfig`](#docsconfig).[`components`](#components)

<a id="copyright-1"></a>

##### copyright

> **copyright**: `string`

###### Overrides

[`DocsConfig`](#docsconfig).[`copyright`](#copyright)

<a id="description-2"></a>

##### description

> **description**: `string`

###### Inherited from

[`DocsConfig`](#docsconfig).[`description`](#description)

<a id="editlink-1"></a>

##### editLink

> **editLink**: `false` \| `Required`&lt;[`EditLinkConfig`](#editlinkconfig)&gt;

Show source editing links on live authored pages; frozen snapshots are excluded.

###### Overrides

[`DocsConfig`](#docsconfig).[`editLink`](#editlink)

<a id="favicon-1"></a>

##### favicon?

> `optional` **favicon?**: [`ThemeAsset`](#themeasset)

###### Inherited from

[`DocsConfig`](#docsconfig).[`favicon`](#favicon)

<a id="footerlinks-1"></a>

##### footerLinks

> **footerLinks**: [`FooterLink`](#footerlink)[]

###### Overrides

[`DocsConfig`](#docsconfig).[`footerLinks`](#footerlinks)

<a id="homepage-1"></a>

##### homepage?

> `optional` **homepage?**: `string`

Project-relative module exporting a default React homepage.

###### Inherited from

[`DocsConfig`](#docsconfig).[`homepage`](#homepage)

<a id="image-1"></a>

##### image?

> `optional` **image?**: `string`

###### Inherited from

[`DocsConfig`](#docsconfig).[`image`](#image)

<a id="imagealt-1"></a>

##### imageAlt?

> `optional` **imageAlt?**: `string`

###### Inherited from

[`DocsConfig`](#docsconfig).[`imageAlt`](#imagealt)

<a id="lang-1"></a>

##### lang

> **lang**: `string`

###### Overrides

[`DocsConfig`](#docsconfig).[`lang`](#lang)

<a id="links-1"></a>

##### links

> **links**: [`NavLink`](#navlink)[]

###### Overrides

[`DocsConfig`](#docsconfig).[`links`](#links)

<a id="logo-2"></a>

##### logo?

> `optional` **logo?**: [`ThemeAsset`](#themeasset)

###### Inherited from

[`DocsConfig`](#docsconfig).[`logo`](#logo)

<a id="markdown-1"></a>

##### markdown

> **markdown**: `boolean`

Export Markdown and LLM files and show page copy/download actions. Defaults to true.

###### Overrides

[`DocsConfig`](#docsconfig).[`markdown`](#markdown)

<a id="name-1"></a>

##### name

> **name**: `string`

###### Inherited from

[`DocsConfig`](#docsconfig).[`name`](#name)

<a id="navigation-1"></a>

##### navigation

> **navigation**: [`Group`](#group)[]

###### Inherited from

[`DocsConfig`](#docsconfig).[`navigation`](#navigation)

<a id="og-1"></a>

##### og

> **og**: `false` \| [`OgImageConfig`](#ogimageconfig)

Automatic 1200 × 630 social image. Set false to disable generation.

###### Overrides

[`DocsConfig`](#docsconfig).[`og`](#og)

<a id="pages-1"></a>

##### pages?

> `optional` **pages?**: `Record`&lt;`string`, `string`&gt;

Static routes mapped to project-relative modules exporting a default React page.

###### Inherited from

[`DocsConfig`](#docsconfig).[`pages`](#pages)

<a id="repository-1"></a>

##### repository?

> `optional` **repository?**: `string`

###### Inherited from

[`DocsConfig`](#docsconfig).[`repository`](#repository)

<a id="robots-1"></a>

##### robots

> **robots**: `boolean`

Generate robots.txt with the sitemap URL. Defaults to true.

###### Overrides

[`DocsConfig`](#docsconfig).[`robots`](#robots)

<a id="sitemap-1"></a>

##### sitemap

> **sitemap**: `false` \| `Required`&lt;[`SitemapConfig`](#sitemapconfig)&gt;

Generate sitemap.xml. Next and archives are excluded once stable docs exist.

###### Overrides

[`DocsConfig`](#docsconfig).[`sitemap`](#sitemap)

<a id="styles-1"></a>

##### styles?

> `optional` **styles?**: `string`[]

Project-relative CSS files, loaded after the built-in styles.

###### Inherited from

[`DocsConfig`](#docsconfig).[`styles`](#styles)

<a id="title-2"></a>

##### title

> **title**: `string`

###### Overrides

[`DocsConfig`](#docsconfig).[`title`](#title)

<a id="url-1"></a>

##### url

> **url**: `string`

Public origin, e.g. https://example.com.

###### Inherited from

[`DocsConfig`](#docsconfig).[`url`](#url)

<a id="versioning-1"></a>

##### versioning

> **versioning**: `false` \| `Required`&lt;[`VersioningConfig`](#versioningconfig)&gt;

Enable documentation snapshots and a version selector.

###### Overrides

[`DocsConfig`](#docsconfig).[`versioning`](#versioning)

***

<a id="sitemapconfig"></a>

### SitemapConfig

#### Properties

<a id="includearchives"></a>

##### includeArchives?

> `optional` **includeArchives?**: `boolean`

<a id="includenext"></a>

##### includeNext?

> `optional` **includeNext?**: `boolean`

***

<a id="tocitem"></a>

### TocItem

#### Properties

<a id="depth"></a>

##### depth

> **depth**: `number`

<a id="id"></a>

##### id

> **id**: `string`

<a id="title-3"></a>

##### title

> **title**: `string`

***

<a id="versioningconfig"></a>

### VersioningConfig

#### Properties

<a id="currentlabel"></a>

##### currentLabel?

> `optional` **currentLabel?**: `string`

<a id="defaultversion"></a>

##### defaultVersion?

> `optional` **defaultVersion?**: `"latest"` \| `"next"`

## Type Aliases

<a id="footerlink"></a>

### FooterLink

> **FooterLink** = [`NavLink`](#navlink) & `object`

#### Type Declaration

##### icon?

> `optional` **icon?**: `string`

***

<a id="group"></a>

### Group

> **Group** = `object`

#### Properties

<a id="items"></a>

##### items

> **items**: [`Item`](#item)[]

<a id="label"></a>

##### label

> **label**: `string`

***

<a id="item"></a>

### Item

> **Item** = [`NavLink`](#navlink) \| [`Group`](#group)

***

<a id="navlink"></a>

### NavLink

> **NavLink** = `object`

#### Properties

<a id="href"></a>

##### href

> **href**: `string`

<a id="label-1"></a>

##### label

> **label**: `string`

***

<a id="themeasset"></a>

### ThemeAsset

> **ThemeAsset** = `string` \| \{ `dark`: `string`; `light`: `string`; \}

## Functions

<a id="definedocs"></a>

### defineDocs()

> **defineDocs**(`config`): [`ResolvedDocsConfig`](#resolveddocsconfig)

#### Parameters

##### config

[`DocsConfig`](#docsconfig)

#### Returns

[`ResolvedDocsConfig`](#resolveddocsconfig)

***

<a id="flattennavigation"></a>

### flattenNavigation()

> **flattenNavigation**(`items`): [`NavLink`](#navlink)[]

#### Parameters

##### items

[`Item`](#item)[]

#### Returns

[`NavLink`](#navlink)[]

***

<a id="normalizebasepath"></a>

### normalizeBasePath()

> **normalizeBasePath**(`path?`): `string`

#### Parameters

##### path?

`string` = `"/"`

#### Returns

`string`

***

<a id="pagepath"></a>

### pagePath()

> **pagePath**(`path`): `string`

Preserve assets, external URLs, queries and fragments.

#### Parameters

##### path

`string`

#### Returns

`string`

***

<a id="withbasepath"></a>

### withBasePath()

> **withBasePath**(`path`, `basePath`): `string`

#### Parameters

##### path

`string`

##### basePath

`string`

#### Returns

`string`

## References

<a id="documentcollection"></a>

### DocumentCollection

Re-exports [DocumentCollection](content.md#documentcollection)

***

<a id="documentmodule"></a>

### DocumentModule

Re-exports [DocumentModule](content.md#documentmodule)

***

<a id="documentrecord"></a>

### DocumentRecord

Re-exports [DocumentRecord](content.md#documentrecord)

***

<a id="metadatavalues"></a>

### MetadataValues

Re-exports [MetadataValues](metadata.md#metadatavalues)
