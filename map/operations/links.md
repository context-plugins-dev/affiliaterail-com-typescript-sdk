<!-- Generated file — do not edit; regenerated with the SDK. -->

# Links — operations

Accessor: `client.links` · Source: `src/resources/links.ts` · 5 operations · Request and error types: namespace `Links`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1LinksById

- **Signature**: `deleteV1LinksById(request: Links.DeleteV1LinksByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Links.DeleteV1LinksByIdError>`
- **Wire**: `DELETE /v1/links/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Links.DeleteV1LinksByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Links.DeleteV1LinksByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Links

- **Signature**: `getV1Links(request: Links.GetV1LinksRequest, options?: RequestOptions): ApiPromise<LinkList, Links.GetV1LinksError>`
- **Wire**: `GET /v1/links`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LinkList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Links.GetV1LinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Links.GetV1LinksRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `LinkList` | `linkListSchema` | `src/models/link-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1LinksById

- **Signature**: `getV1LinksById(request: Links.GetV1LinksByIdRequest, options?: RequestOptions): ApiPromise<Link, Links.GetV1LinksByIdError>`
- **Wire**: `GET /v1/links/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Link`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Links.GetV1LinksByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Links.GetV1LinksByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Link` | `linkSchema` | `src/models/link.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Links

- **Signature**: `postV1Links(request: Links.PostV1LinksRequest, options?: RequestOptions): ApiPromise<Link, Links.PostV1LinksError>`
- **Wire**: `POST /v1/links`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Link`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Links.PostV1LinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Links.PostV1LinksRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LinkCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LinkCreate` | `linkCreateSchema` | `src/models/link-create.ts` |
| `Link` | `linkSchema` | `src/models/link.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1LinksById

- **Signature**: `postV1LinksById(request: Links.PostV1LinksByIdRequest, options?: RequestOptions): ApiPromise<Link, Links.PostV1LinksByIdError>`
- **Wire**: `POST /v1/links/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Link`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Links.PostV1LinksByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Links.PostV1LinksByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `LinkUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LinkUpdate` | `linkUpdateSchema` | `src/models/link-update.ts` |
| `Link` | `linkSchema` | `src/models/link.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

