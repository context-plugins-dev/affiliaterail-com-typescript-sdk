<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reports — operations

Accessor: `client.reports` · Source: `src/resources/reports.ts` · 1 operation · Request and error types: namespace `Reports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Reports

- **Signature**: `getV1Reports(request: Reports.GetV1ReportsRequest, options?: RequestOptions): ApiPromise<Report, Reports.GetV1ReportsError>`
- **Wire**: `GET /v1/reports`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Report`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Reports.GetV1ReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.GetV1ReportsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes | — |
| `dimension` | `query` | — | `Dimension` | no | `Dimension.Partner` |
| `from` | `query` | — | `string` | no | — |
| `to` | `query` | — | `string` | no | — |
| `partnerId` | `query` | `partner_id` | `string` | no | — |
| `groupId` | `query` | `group_id` | `string` | no | — |
| `tagId` | `query` | `tag_id` | `string` | no | — |
| `granularity` | `query` | — | `Granularity` | no | `Granularity.Month` |
| `compare` | `query` | — | `Compare` | no | `Compare.PreviousPeriod` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Dimension` | `dimensionSchema` | `src/models/dimension.ts` |
| `Granularity` | `granularitySchema` | `src/models/granularity.ts` |
| `Compare` | `compareSchema` | `src/models/compare.ts` |
| `Report` | `reportSchema` | `src/models/report.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

