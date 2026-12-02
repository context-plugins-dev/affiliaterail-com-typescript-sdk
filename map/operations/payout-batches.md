<!-- Generated file — do not edit; regenerated with the SDK. -->

# PayoutBatches — operations

Accessor: `client.payoutBatches` · Source: `src/resources/payout-batches.ts` · 3 operations · Request and error types: namespace `PayoutBatches`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1PayoutBatches

- **Signature**: `getV1PayoutBatches(request: PayoutBatches.GetV1PayoutBatchesRequest, options?: RequestOptions): ApiPromise<PayoutBatchList, PayoutBatches.GetV1PayoutBatchesError>`
- **Wire**: `GET /v1/payout_batches`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PayoutBatchList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `PayoutBatches.GetV1PayoutBatchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PayoutBatches.GetV1PayoutBatchesRequest` (6):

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
| `PayoutBatchList` | `payoutBatchListSchema` | `src/models/payout-batch-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1PayoutBatchesById

- **Signature**: `getV1PayoutBatchesById(request: PayoutBatches.GetV1PayoutBatchesByIdRequest, options?: RequestOptions): ApiPromise<PayoutBatch, PayoutBatches.GetV1PayoutBatchesByIdError>`
- **Wire**: `GET /v1/payout_batches/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PayoutBatch`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `PayoutBatches.GetV1PayoutBatchesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PayoutBatches.GetV1PayoutBatchesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PayoutBatch` | `payoutBatchSchema` | `src/models/payout-batch.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1PayoutBatches

- **Signature**: `postV1PayoutBatches(request: PayoutBatches.PostV1PayoutBatchesRequest, options?: RequestOptions): ApiPromise<PayoutBatchRun, PayoutBatches.PostV1PayoutBatchesError>`
- **Wire**: `POST /v1/payout_batches`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PayoutBatchRun`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `PayoutBatches.PostV1PayoutBatchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PayoutBatches.PostV1PayoutBatchesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PayoutBatchCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PayoutBatchCreate` | `payoutBatchCreateSchema` | `src/models/payout-batch-create.ts` |
| `PayoutBatchRun` | `payoutBatchRunSchema` | `src/models/payout-batch-run.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

