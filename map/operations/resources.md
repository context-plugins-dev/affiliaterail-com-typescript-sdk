<!-- Generated file — do not edit; regenerated with the SDK. -->

# Resources — operations

Accessor: `client.resources` · Source: `src/resources/resources.ts` · 5 operations · Request and error types: namespace `Resources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1ResourcesById

- **Signature**: `deleteV1ResourcesById(request: Resources.DeleteV1ResourcesByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Resources.DeleteV1ResourcesByIdError>`
- **Wire**: `DELETE /v1/resources/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Resources.DeleteV1ResourcesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Resources.DeleteV1ResourcesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Resources

- **Signature**: `getV1Resources(request: Resources.GetV1ResourcesRequest, options?: RequestOptions): ApiPromise<ResourceList, Resources.GetV1ResourcesError>`
- **Wire**: `GET /v1/resources`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResourceList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Resources.GetV1ResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Resources.GetV1ResourcesRequest` (6):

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
| `ResourceList` | `resourceListSchema` | `src/models/resource-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1ResourcesById

- **Signature**: `getV1ResourcesById(request: Resources.GetV1ResourcesByIdRequest, options?: RequestOptions): ApiPromise<Resource, Resources.GetV1ResourcesByIdError>`
- **Wire**: `GET /v1/resources/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Resource`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Resources.GetV1ResourcesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Resources.GetV1ResourcesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Resource` | `resourceSchema` | `src/models/resource.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Resources

- **Signature**: `postV1Resources(request: Resources.PostV1ResourcesRequest, options?: RequestOptions): ApiPromise<Resource, Resources.PostV1ResourcesError>`
- **Wire**: `POST /v1/resources`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Resource`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Resources.PostV1ResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Resources.PostV1ResourcesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResourceCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceCreate` | `resourceCreateSchema` | `src/models/resource-create.ts` |
| `Resource` | `resourceSchema` | `src/models/resource.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1ResourcesById

- **Signature**: `postV1ResourcesById(request: Resources.PostV1ResourcesByIdRequest, options?: RequestOptions): ApiPromise<Resource, Resources.PostV1ResourcesByIdError>`
- **Wire**: `POST /v1/resources/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Resource`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Resources.PostV1ResourcesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Resources.PostV1ResourcesByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ResourceUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceUpdate` | `resourceUpdateSchema` | `src/models/resource-update.ts` |
| `Resource` | `resourceSchema` | `src/models/resource.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

