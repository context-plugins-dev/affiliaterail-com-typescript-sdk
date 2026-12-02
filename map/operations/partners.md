<!-- Generated file — do not edit; regenerated with the SDK. -->

# Partners — operations

Accessor: `client.partners` · Source: `src/resources/partners.ts` · 6 operations · Request and error types: namespace `Partners`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1PartnersById

- **Signature**: `deleteV1PartnersById(request: Partners.DeleteV1PartnersByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Partners.DeleteV1PartnersByIdError>`
- **Wire**: `DELETE /v1/partners/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Partners.DeleteV1PartnersByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partners.DeleteV1PartnersByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Partners

- **Signature**: `getV1Partners(request: Partners.GetV1PartnersRequest, options?: RequestOptions): ApiPromise<PartnerList, Partners.GetV1PartnersError>`
- **Wire**: `GET /v1/partners`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PartnerList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Partners.GetV1PartnersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partners.GetV1PartnersRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `status` | `query` | — | `Status1AffiliaterailComPartnersApi` | no |
| `groupId` | `query` | `group_id` | `string` | no |
| `email` | `query` | — | `string` | no |
| `handle` | `query` | — | `string` | no |
| `search` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Status1AffiliaterailComPartnersApi` | `status1AffiliaterailComPartnersApiSchema` | `src/models/status1-affiliaterail-com-partners-api.ts` |
| `PartnerList` | `partnerListSchema` | `src/models/partner-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1PartnersById

- **Signature**: `getV1PartnersById(request: Partners.GetV1PartnersByIdRequest, options?: RequestOptions): ApiPromise<Partner, Partners.GetV1PartnersByIdError>`
- **Wire**: `GET /v1/partners/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Partner`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Partners.GetV1PartnersByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partners.GetV1PartnersByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Partner` | `partnerSchema` | `src/models/partner.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Partners

- **Signature**: `postV1Partners(request: Partners.PostV1PartnersRequest, options?: RequestOptions): ApiPromise<Partner, Partners.PostV1PartnersError>`
- **Wire**: `POST /v1/partners`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Partner`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Partners.PostV1PartnersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"v1Partners409Error1"` [409] `V1Partners409Error1` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partners.PostV1PartnersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PartnerCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PartnerCreate` | `partnerCreateSchema` | `src/models/partner-create.ts` |
| `Partner` | `partnerSchema` | `src/models/partner.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `V1Partners409Error1` | `v1Partners409Error1Schema` | `src/models/v1-partners409-error1.ts` |

### postV1PartnersById

- **Signature**: `postV1PartnersById(request: Partners.PostV1PartnersByIdRequest, options?: RequestOptions): ApiPromise<Partner, Partners.PostV1PartnersByIdError>`
- **Wire**: `POST /v1/partners/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Partner`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Partners.PostV1PartnersByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partners.PostV1PartnersByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `PartnerUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PartnerUpdate` | `partnerUpdateSchema` | `src/models/partner-update.ts` |
| `Partner` | `partnerSchema` | `src/models/partner.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1PartnersByIdSso

- **Signature**: `postV1PartnersByIdSso(request: Partners.PostV1PartnersByIdSsoRequest, options?: RequestOptions): ApiPromise<MagicLink, Partners.PostV1PartnersByIdSsoError>`
- **Wire**: `POST /v1/partners/{id}/sso`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MagicLink`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Partners.PostV1PartnersByIdSsoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"error501"` [501] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partners.PostV1PartnersByIdSsoRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1PartnersSsoRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1PartnersSsoRequest` | `v1PartnersSsoRequestSchema` | `src/models/v1-partners-sso-request.ts` |
| `MagicLink` | `magicLinkSchema` | `src/models/magic-link.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

