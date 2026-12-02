<!-- Generated file — do not edit; regenerated with the SDK. -->

# Risk — operations

Accessor: `client.risk` · Source: `src/resources/risk.ts` · 3 operations · Request and error types: namespace `Risk`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1RiskFlags

- **Signature**: `getV1RiskFlags(request: Risk.GetV1RiskFlagsRequest, options?: RequestOptions): ApiPromise<RiskFlagList, Risk.GetV1RiskFlagsError>`
- **Wire**: `GET /v1/risk_flags`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RiskFlagList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Risk.GetV1RiskFlagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Risk.GetV1RiskFlagsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `status` | `query` | — | `Status1AffiliaterailComRiskApi` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `offset` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status1AffiliaterailComRiskApi` | `status1AffiliaterailComRiskApiSchema` | `src/models/status1-affiliaterail-com-risk-api.ts` |
| `RiskFlagList` | `riskFlagListSchema` | `src/models/risk-flag-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1RiskFlagsById

- **Signature**: `getV1RiskFlagsById(request: Risk.GetV1RiskFlagsByIdRequest, options?: RequestOptions): ApiPromise<RiskFlag, Risk.GetV1RiskFlagsByIdError>`
- **Wire**: `GET /v1/risk_flags/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RiskFlag`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Risk.GetV1RiskFlagsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Risk.GetV1RiskFlagsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RiskFlag` | `riskFlagSchema` | `src/models/risk-flag.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1RiskFlagsByIdResolve

- **Signature**: `postV1RiskFlagsByIdResolve(request: Risk.PostV1RiskFlagsByIdResolveRequest, options?: RequestOptions): ApiPromise<RiskFlag, Risk.PostV1RiskFlagsByIdResolveError>`
- **Wire**: `POST /v1/risk_flags/{id}/resolve`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RiskFlag`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Risk.PostV1RiskFlagsByIdResolveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Risk.PostV1RiskFlagsByIdResolveRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RiskFlagResolve` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RiskFlagResolve` | `riskFlagResolveSchema` | `src/models/risk-flag-resolve.ts` |
| `RiskFlag` | `riskFlagSchema` | `src/models/risk-flag.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

