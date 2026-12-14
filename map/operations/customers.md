<!-- Generated file — do not edit; regenerated with the SDK. -->

# Customers — operations

Accessor: `client.customers` · Source: `src/resources/customers.ts` · 5 operations · Request and error types: namespace `Customers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1CustomersById

- **Signature**: `deleteV1CustomersById(request: Customers.DeleteV1CustomersByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Customers.DeleteV1CustomersByIdError>`
- **Wire**: `DELETE /v1/customers/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Customers.DeleteV1CustomersByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.DeleteV1CustomersByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Customers

- **Signature**: `getV1Customers(request: Customers.GetV1CustomersRequest, options?: RequestOptions): ApiPromise<CustomerList, Customers.GetV1CustomersError>`
- **Wire**: `GET /v1/customers`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomerList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Customers.GetV1CustomersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.GetV1CustomersRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `status` | `query` | — | `StatusRefunded` | no |
| `email` | `query` | — | `string` | no |
| `externalCustomerId` | `query` | `external_customer_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusRefunded` | `statusRefundedSchema` | `src/models/status-refunded.ts` |
| `CustomerList` | `customerListSchema` | `src/models/customer-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1CustomersById

- **Signature**: `getV1CustomersById(request: Customers.GetV1CustomersByIdRequest, options?: RequestOptions): ApiPromise<Customer, Customers.GetV1CustomersByIdError>`
- **Wire**: `GET /v1/customers/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Customer`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Customers.GetV1CustomersByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.GetV1CustomersByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Customer` | `customerSchema` | `src/models/customer.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Customers

- **Signature**: `postV1Customers(request: Customers.PostV1CustomersRequest, options?: RequestOptions): ApiPromise<Customer, Customers.PostV1CustomersError>`
- **Wire**: `POST /v1/customers`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Customer`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Customers.PostV1CustomersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.PostV1CustomersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomerCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomerCreate` | `customerCreateSchema` | `src/models/customer-create.ts` |
| `Customer` | `customerSchema` | `src/models/customer.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1CustomersById

- **Signature**: `postV1CustomersById(request: Customers.PostV1CustomersByIdRequest, options?: RequestOptions): ApiPromise<Customer, Customers.PostV1CustomersByIdError>`
- **Wire**: `POST /v1/customers/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Customer`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Customers.PostV1CustomersByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.PostV1CustomersByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CustomerUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomerUpdate` | `customerUpdateSchema` | `src/models/customer-update.ts` |
| `Customer` | `customerSchema` | `src/models/customer.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

