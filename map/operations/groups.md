<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groups — operations

Accessor: `client.groups` · Source: `src/resources/groups.ts` · 5 operations · Request and error types: namespace `Groups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1GroupsById

- **Signature**: `deleteV1GroupsById(request: Groups.DeleteV1GroupsByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Groups.DeleteV1GroupsByIdError>`
- **Wire**: `DELETE /v1/groups/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Groups.DeleteV1GroupsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.DeleteV1GroupsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Groups

- **Signature**: `getV1Groups(request: Groups.GetV1GroupsRequest, options?: RequestOptions): ApiPromise<GroupList, Groups.GetV1GroupsError>`
- **Wire**: `GET /v1/groups`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Groups.GetV1GroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GetV1GroupsRequest` (6):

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
| `GroupList` | `groupListSchema` | `src/models/group-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1GroupsById

- **Signature**: `getV1GroupsById(request: Groups.GetV1GroupsByIdRequest, options?: RequestOptions): ApiPromise<Group, Groups.GetV1GroupsByIdError>`
- **Wire**: `GET /v1/groups/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Group`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Groups.GetV1GroupsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GetV1GroupsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Group` | `groupSchema` | `src/models/group.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Groups

- **Signature**: `postV1Groups(request: Groups.PostV1GroupsRequest, options?: RequestOptions): ApiPromise<Group, Groups.PostV1GroupsError>`
- **Wire**: `POST /v1/groups`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Group`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Groups.PostV1GroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.PostV1GroupsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupCreate` | `groupCreateSchema` | `src/models/group-create.ts` |
| `Group` | `groupSchema` | `src/models/group.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1GroupsById

- **Signature**: `postV1GroupsById(request: Groups.PostV1GroupsByIdRequest, options?: RequestOptions): ApiPromise<Group, Groups.PostV1GroupsByIdError>`
- **Wire**: `POST /v1/groups/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Group`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Groups.PostV1GroupsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.PostV1GroupsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `GroupUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupUpdate` | `groupUpdateSchema` | `src/models/group-update.ts` |
| `Group` | `groupSchema` | `src/models/group.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

