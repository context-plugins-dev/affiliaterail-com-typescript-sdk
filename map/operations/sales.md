<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sales — operations

Accessor: `client.sales` · Source: `src/resources/sales.ts` · 4 operations · Request and error types: namespace `Sales`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Sales

- **Signature**: `getV1Sales(request: Sales.GetV1SalesRequest, options?: RequestOptions): ApiPromise<SaleList, Sales.GetV1SalesError>`
- **Wire**: `GET /v1/sales`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SaleList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Sales.GetV1SalesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sales.GetV1SalesRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `customerId` | `query` | `customer_id` | `string` | no |
| `occurredAfter` | `query` | `occurred_after` | `string` | no |
| `occurredBefore` | `query` | `occurred_before` | `string` | no |
| `refunded` | `query` | — | `Refunded` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Refunded` | `refundedSchema` | `src/models/refunded.ts` |
| `SaleList` | `saleListSchema` | `src/models/sale-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1SalesById

- **Signature**: `getV1SalesById(request: Sales.GetV1SalesByIdRequest, options?: RequestOptions): ApiPromise<Sale, Sales.GetV1SalesByIdError>`
- **Wire**: `GET /v1/sales/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Sale`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Sales.GetV1SalesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sales.GetV1SalesByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Sale` | `saleSchema` | `src/models/sale.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Sales

- **Signature**: `postV1Sales(request: Sales.PostV1SalesRequest, options?: RequestOptions): ApiPromise<SaleWithOutcome, Sales.PostV1SalesError>`
- **Wire**: `POST /v1/sales`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SaleWithOutcome`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Sales.PostV1SalesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [409] `Error` · `"error6"` [422] `Error` · `"error7"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sales.PostV1SalesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SaleCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SaleCreate` | `saleCreateSchema` | `src/models/sale-create.ts` |
| `SaleWithOutcome` | `saleWithOutcomeSchema` | `src/models/sale-with-outcome.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1SalesByIdRefund

- **Signature**: `postV1SalesByIdRefund(request: Sales.PostV1SalesByIdRefundRequest, options?: RequestOptions): ApiPromise<RefundResult, Sales.PostV1SalesByIdRefundError>`
- **Wire**: `POST /v1/sales/{id}/refund`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RefundResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Sales.PostV1SalesByIdRefundError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sales.PostV1SalesByIdRefundRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1SalesRefundRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SalesRefundRequest` | `v1SalesRefundRequestSchema` | `src/models/v1-sales-refund-request.ts` |
| `RefundResult` | `refundResultSchema` | `src/models/refund-result.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

