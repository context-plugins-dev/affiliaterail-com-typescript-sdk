<!-- Generated file — do not edit; regenerated with the SDK. -->

# Referrals — operations

Accessor: `client.referrals` · Source: `src/resources/referrals.ts` · 2 operations · Request and error types: namespace `Referrals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Referrals

- **Signature**: `getV1Referrals(request: Referrals.GetV1ReferralsRequest, options?: RequestOptions): ApiPromise<ReferralList, Referrals.GetV1ReferralsError>`
- **Wire**: `GET /v1/referrals`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReferralList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Referrals.GetV1ReferralsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referrals.GetV1ReferralsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |
| `status` | `query` | — | `StatusAffiliaterailComReferralsApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusAffiliaterailComReferralsApi` | `statusAffiliaterailComReferralsApiSchema` | `src/models/status-affiliaterail-com-referrals-api.ts` |
| `ReferralList` | `referralListSchema` | `src/models/referral-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1ReferralsById

- **Signature**: `getV1ReferralsById(request: Referrals.GetV1ReferralsByIdRequest, options?: RequestOptions): ApiPromise<Referral, Referrals.GetV1ReferralsByIdError>`
- **Wire**: `GET /v1/referrals/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Referral`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Referrals.GetV1ReferralsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referrals.GetV1ReferralsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Referral` | `referralSchema` | `src/models/referral.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

