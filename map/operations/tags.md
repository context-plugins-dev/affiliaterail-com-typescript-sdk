<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 5 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1TagsById

- **Signature**: `deleteV1TagsById(request: Tags.DeleteV1TagsByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Tags.DeleteV1TagsByIdError>`
- **Wire**: `DELETE /v1/tags/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Tags.DeleteV1TagsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.DeleteV1TagsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Tags

- **Signature**: `getV1Tags(request: Tags.GetV1TagsRequest, options?: RequestOptions): ApiPromise<TagList, Tags.GetV1TagsError>`
- **Wire**: `GET /v1/tags`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TagList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Tags.GetV1TagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.GetV1TagsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `TagList` | `tagListSchema` | `src/models/tag-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1TagsById

- **Signature**: `getV1TagsById(request: Tags.GetV1TagsByIdRequest, options?: RequestOptions): ApiPromise<Tag, Tags.GetV1TagsByIdError>`
- **Wire**: `GET /v1/tags/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Tag`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Tags.GetV1TagsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.GetV1TagsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Tag` | `tagSchema` | `src/models/tag.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Tags

- **Signature**: `postV1Tags(request: Tags.PostV1TagsRequest, options?: RequestOptions): ApiPromise<Tag, Tags.PostV1TagsError>`
- **Wire**: `POST /v1/tags`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Tag`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Tags.PostV1TagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.PostV1TagsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagCreate` | `tagCreateSchema` | `src/models/tag-create.ts` |
| `Tag` | `tagSchema` | `src/models/tag.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1TagsById

- **Signature**: `postV1TagsById(request: Tags.PostV1TagsByIdRequest, options?: RequestOptions): ApiPromise<Tag, Tags.PostV1TagsByIdError>`
- **Wire**: `POST /v1/tags/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Tag`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Tags.PostV1TagsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.PostV1TagsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `TagUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagUpdate` | `tagUpdateSchema` | `src/models/tag-update.ts` |
| `Tag` | `tagSchema` | `src/models/tag.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

