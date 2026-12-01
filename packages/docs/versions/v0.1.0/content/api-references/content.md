---
title: "@pinanek/docs-kit/content"
description: "@pinanek/docs-kit/content for @pinanek/docs-kit 0.1.0. Generated from the public TypeScript exports."
---

# content

API version: `0.1.0`.

## Interfaces

<a id="documentcollection"></a>

### DocumentCollection

#### Methods

<a id="getdocument"></a>

##### getDocument()

> **getDocument**(`path`): [`DocumentRecord`](#documentrecord)

###### Parameters

###### path

`string`

###### Returns

[`DocumentRecord`](#documentrecord)

<a id="getstaticpaths"></a>

##### getStaticPaths()

> **getStaticPaths**(`section?`): `string`[][]

###### Parameters

###### section?

`"docs"` \| `"api-references"`

###### Returns

`string`[][]

<a id="isapireference"></a>

##### isApiReference()

> **isApiReference**(`slug`): `boolean`

###### Parameters

###### slug

`string`

###### Returns

`boolean`

<a id="resolvedocumentlink"></a>

##### resolveDocumentLink()

> **resolveDocumentLink**(`href`, `file`): `string` \| `undefined`

###### Parameters

###### href

`string` \| `undefined`

###### file

`string`

###### Returns

`string` \| `undefined`

***

<a id="documentrecord"></a>

### DocumentRecord

#### Properties

<a id="file"></a>

##### file

> **file**: `string`

<a id="load"></a>

##### load

> **load**: () => `Promise`&lt;[`DocumentModule`](#documentmodule)&gt;

###### Returns

`Promise`&lt;[`DocumentModule`](#documentmodule)&gt;

<a id="metadata"></a>

##### metadata

> **metadata**: [`MetadataValues`](metadata.md#metadatavalues)

<a id="slug"></a>

##### slug

> **slug**: `string`

## Type Aliases

<a id="documentmodule"></a>

### DocumentModule

> **DocumentModule** = `MDXModule` & `object`

#### Type Declaration

##### metadata

> **metadata**: [`MetadataValues`](metadata.md#metadatavalues)

##### toc

> **toc**: [`TocItem`](configuration.md#tocitem)[]

## Functions

<a id="createdocuments"></a>

### createDocuments()

> **createDocuments**(`modules`): [`DocumentCollection`](#documentcollection)

#### Parameters

##### modules

`Record`&lt;`string`, () => `Promise`&lt;[`DocumentModule`](#documentmodule)&gt;&gt;

#### Returns

[`DocumentCollection`](#documentcollection)
