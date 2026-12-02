<!-- Generated file — do not edit; regenerated with the SDK. -->

# TaxForms — operations

Accessor: `client.taxForms` · Source: `src/resources/tax-forms.ts` · 2 operations · Request and error types: namespace `TaxForms`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1TaxFormStatuses

- **Signature**: `getV1TaxFormStatuses(request: TaxForms.GetV1TaxFormStatusesRequest, options?: RequestOptions): ApiPromise<TaxFormStatusList, TaxForms.GetV1TaxFormStatusesError>`
- **Wire**: `GET /v1/tax_form_statuses`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TaxFormStatusList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `TaxForms.GetV1TaxFormStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaxForms.GetV1TaxFormStatusesRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `status` | `query` | — | `StatusAffiliaterailComTaxFormsApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusAffiliaterailComTaxFormsApi` | `statusAffiliaterailComTaxFormsApiSchema` | `src/models/status-affiliaterail-com-tax-forms-api.ts` |
| `TaxFormStatusList` | `taxFormStatusListSchema` | `src/models/tax-form-status-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1TaxFormStatusesById

- **Signature**: `getV1TaxFormStatusesById(request: TaxForms.GetV1TaxFormStatusesByIdRequest, options?: RequestOptions): ApiPromise<TaxFormStatus, TaxForms.GetV1TaxFormStatusesByIdError>`
- **Wire**: `GET /v1/tax_form_statuses/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TaxFormStatus`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `TaxForms.GetV1TaxFormStatusesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaxForms.GetV1TaxFormStatusesByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `TaxFormStatus` | `taxFormStatusSchema` | `src/models/tax-form-status.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

