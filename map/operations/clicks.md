<!-- Generated file — do not edit; regenerated with the SDK. -->

# Clicks — operations

Accessor: `client.clicks` · Source: `src/resources/clicks.ts` · 3 operations · Request and error types: namespace `Clicks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Clicks

- **Signature**: `getV1Clicks(request: Clicks.GetV1ClicksRequest, options?: RequestOptions): ApiPromise<ClickList, Clicks.GetV1ClicksError>`
- **Wire**: `GET /v1/clicks`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClickList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Clicks.GetV1ClicksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clicks.GetV1ClicksRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `linkId` | `query` | `link_id` | `string` | no |
| `referralId` | `query` | `referral_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `ClickList` | `clickListSchema` | `src/models/click-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1ClicksById

- **Signature**: `getV1ClicksById(request: Clicks.GetV1ClicksByIdRequest, options?: RequestOptions): ApiPromise<Click, Clicks.GetV1ClicksByIdError>`
- **Wire**: `GET /v1/clicks/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Click`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Clicks.GetV1ClicksByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clicks.GetV1ClicksByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Click` | `clickSchema` | `src/models/click.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Clicks

- **Signature**: `postV1Clicks(request: Clicks.PostV1ClicksRequest, options?: RequestOptions): ApiPromise<Click, Clicks.PostV1ClicksError>`
- **Wire**: `POST /v1/clicks`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Click`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Clicks.PostV1ClicksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clicks.PostV1ClicksRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClickCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClickCreate` | `clickCreateSchema` | `src/models/click-create.ts` |
| `Click` | `clickSchema` | `src/models/click.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

