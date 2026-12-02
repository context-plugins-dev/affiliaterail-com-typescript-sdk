<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 4 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Applications

- **Signature**: `getV1Applications(request: Applications.GetV1ApplicationsRequest, options?: RequestOptions): ApiPromise<ApplicationList, Applications.GetV1ApplicationsError>`
- **Wire**: `GET /v1/applications`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApplicationList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Applications.GetV1ApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetV1ApplicationsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `status` | `query` | — | `Status` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Status` | `statusSchema` | `src/models/status.ts` |
| `ApplicationList` | `applicationListSchema` | `src/models/application-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1ApplicationsById

- **Signature**: `getV1ApplicationsById(request: Applications.GetV1ApplicationsByIdRequest, options?: RequestOptions): ApiPromise<Application, Applications.GetV1ApplicationsByIdError>`
- **Wire**: `GET /v1/applications/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Application`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Applications.GetV1ApplicationsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetV1ApplicationsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1ApplicationsByIdApprove

- **Signature**: `postV1ApplicationsByIdApprove(request: Applications.PostV1ApplicationsByIdApproveRequest, options?: RequestOptions): ApiPromise<Application, Applications.PostV1ApplicationsByIdApproveError>`
- **Wire**: `POST /v1/applications/{id}/approve`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Application`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Applications.PostV1ApplicationsByIdApproveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.PostV1ApplicationsByIdApproveRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1ApplicationsByIdReject

- **Signature**: `postV1ApplicationsByIdReject(request: Applications.PostV1ApplicationsByIdRejectRequest, options?: RequestOptions): ApiPromise<Application, Applications.PostV1ApplicationsByIdRejectError>`
- **Wire**: `POST /v1/applications/{id}/reject`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Application`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Applications.PostV1ApplicationsByIdRejectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.PostV1ApplicationsByIdRejectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ApplicationReject` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationReject` | `applicationRejectSchema` | `src/models/application-reject.ts` |
| `Application` | `applicationSchema` | `src/models/application.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

