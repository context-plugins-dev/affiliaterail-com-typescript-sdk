<!-- Generated file — do not edit; regenerated with the SDK. -->

# Balances — operations

Accessor: `client.balances` · Source: `src/resources/balances.ts` · 2 operations · Request and error types: namespace `Balances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Balances

- **Signature**: `getV1Balances(request: Balances.GetV1BalancesRequest, options?: RequestOptions): ApiPromise<BalanceList, Balances.GetV1BalancesError>`
- **Wire**: `GET /v1/balances`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BalanceList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Balances.GetV1BalancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Balances.GetV1BalancesRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `currency` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `BalanceList` | `balanceListSchema` | `src/models/balance-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1BalancesById

- **Signature**: `getV1BalancesById(request: Balances.GetV1BalancesByIdRequest, options?: RequestOptions): ApiPromise<Balance, Balances.GetV1BalancesByIdError>`
- **Wire**: `GET /v1/balances/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Balance`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Balances.GetV1BalancesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Balances.GetV1BalancesByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Balance` | `balanceSchema` | `src/models/balance.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

