<!-- Generated file — do not edit; regenerated with the SDK. -->

# Payouts — operations

Accessor: `client.payouts` · Source: `src/resources/payouts.ts` · 3 operations · Request and error types: namespace `Payouts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Payouts

- **Signature**: `getV1Payouts(request: Payouts.GetV1PayoutsRequest, options?: RequestOptions): ApiPromise<PayoutList, Payouts.GetV1PayoutsError>`
- **Wire**: `GET /v1/payouts`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PayoutList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Payouts.GetV1PayoutsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payouts.GetV1PayoutsRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `batchId` | `query` | `batch_id` | `string` | no |
| `status` | `query` | — | `StatusAffiliaterailComPayoutsApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusAffiliaterailComPayoutsApi` | `statusAffiliaterailComPayoutsApiSchema` | `src/models/status-affiliaterail-com-payouts-api.ts` |
| `PayoutList` | `payoutListSchema` | `src/models/payout-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1PayoutsById

- **Signature**: `getV1PayoutsById(request: Payouts.GetV1PayoutsByIdRequest, options?: RequestOptions): ApiPromise<Payout, Payouts.GetV1PayoutsByIdError>`
- **Wire**: `GET /v1/payouts/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Payout`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Payouts.GetV1PayoutsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payouts.GetV1PayoutsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Payout` | `payoutSchema` | `src/models/payout.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1PayoutsByIdMarkPaid

- **Signature**: `postV1PayoutsByIdMarkPaid(request: Payouts.PostV1PayoutsByIdMarkPaidRequest, options?: RequestOptions): ApiPromise<Payout, Payouts.PostV1PayoutsByIdMarkPaidError>`
- **Wire**: `POST /v1/payouts/{id}/mark_paid`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Payout`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Payouts.PostV1PayoutsByIdMarkPaidError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payouts.PostV1PayoutsByIdMarkPaidRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `PayoutMarkPaid` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PayoutMarkPaid` | `payoutMarkPaidSchema` | `src/models/payout-mark-paid.ts` |
| `Payout` | `payoutSchema` | `src/models/payout.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

