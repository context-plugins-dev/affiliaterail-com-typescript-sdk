<!-- Generated file — do not edit; regenerated with the SDK. -->

# Commissions — operations

Accessor: `client.commissions` · Source: `src/resources/commissions.ts` · 6 operations · Request and error types: namespace `Commissions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Commissions

- **Signature**: `getV1Commissions(request: Commissions.GetV1CommissionsRequest, options?: RequestOptions): ApiPromise<CommissionList, Commissions.GetV1CommissionsError>`
- **Wire**: `GET /v1/commissions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CommissionList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Commissions.GetV1CommissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commissions.GetV1CommissionsRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `status` | `query` | — | `StatusAffiliaterailComCommissionsApi` | no |
| `saleId` | `query` | `sale_id` | `string` | no |
| `payoutId` | `query` | `payout_id` | `string` | no |
| `kind` | `query` | — | `Kind` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusAffiliaterailComCommissionsApi` | `statusAffiliaterailComCommissionsApiSchema` | `src/models/status-affiliaterail-com-commissions-api.ts` |
| `Kind` | `kindSchema` | `src/models/kind.ts` |
| `CommissionList` | `commissionListSchema` | `src/models/commission-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1CommissionsById

- **Signature**: `getV1CommissionsById(request: Commissions.GetV1CommissionsByIdRequest, options?: RequestOptions): ApiPromise<Commission, Commissions.GetV1CommissionsByIdError>`
- **Wire**: `GET /v1/commissions/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Commission`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Commissions.GetV1CommissionsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commissions.GetV1CommissionsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Commission` | `commissionSchema` | `src/models/commission.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1CommissionsMaturing

- **Signature**: `getV1CommissionsMaturing(request: Commissions.GetV1CommissionsMaturingRequest, options?: RequestOptions): ApiPromise<MaturingCommissionList, Commissions.GetV1CommissionsMaturingError>`
- **Wire**: `GET /v1/commissions/maturing`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MaturingCommissionList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Commissions.GetV1CommissionsMaturingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commissions.GetV1CommissionsMaturingRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `from` | `query` | — | `string` | yes |
| `to` | `query` | — | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `status` | `query` | — | `StatusGetV1CommissionsMaturing` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusGetV1CommissionsMaturing` | `statusGetV1CommissionsMaturingSchema` | `src/models/status-get-v1-commissions-maturing.ts` |
| `MaturingCommissionList` | `maturingCommissionListSchema` | `src/models/maturing-commission-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Commissions

- **Signature**: `postV1Commissions(request: Commissions.PostV1CommissionsRequest, options?: RequestOptions): ApiPromise<Commission, Commissions.PostV1CommissionsError>`
- **Wire**: `POST /v1/commissions`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Commission`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Commissions.PostV1CommissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commissions.PostV1CommissionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CommissionCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommissionCreate` | `commissionCreateSchema` | `src/models/commission-create.ts` |
| `Commission` | `commissionSchema` | `src/models/commission.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1CommissionsByIdApprove

- **Signature**: `postV1CommissionsByIdApprove(request: Commissions.PostV1CommissionsByIdApproveRequest, options?: RequestOptions): ApiPromise<Commission, Commissions.PostV1CommissionsByIdApproveError>`
- **Wire**: `POST /v1/commissions/{id}/approve`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Commission`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Commissions.PostV1CommissionsByIdApproveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commissions.PostV1CommissionsByIdApproveRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CommissionDecision` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommissionDecision` | `commissionDecisionSchema` | `src/models/commission-decision.ts` |
| `Commission` | `commissionSchema` | `src/models/commission.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1CommissionsByIdReject

- **Signature**: `postV1CommissionsByIdReject(request: Commissions.PostV1CommissionsByIdRejectRequest, options?: RequestOptions): ApiPromise<Commission, Commissions.PostV1CommissionsByIdRejectError>`
- **Wire**: `POST /v1/commissions/{id}/reject`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Commission`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Commissions.PostV1CommissionsByIdRejectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commissions.PostV1CommissionsByIdRejectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CommissionReject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommissionReject` | `commissionRejectSchema` | `src/models/commission-reject.ts` |
| `Commission` | `commissionSchema` | `src/models/commission.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

