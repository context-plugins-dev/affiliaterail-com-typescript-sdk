<!-- Generated file — do not edit; regenerated with the SDK. -->

# Coupons — operations

Accessor: `client.coupons` · Source: `src/resources/coupons.ts` · 5 operations · Request and error types: namespace `Coupons`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1CouponsById

- **Signature**: `deleteV1CouponsById(request: Coupons.DeleteV1CouponsByIdRequest, options?: RequestOptions): ApiPromise<Deleted, Coupons.DeleteV1CouponsByIdError>`
- **Wire**: `DELETE /v1/coupons/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Coupons.DeleteV1CouponsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coupons.DeleteV1CouponsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Coupons

- **Signature**: `getV1Coupons(request: Coupons.GetV1CouponsRequest, options?: RequestOptions): ApiPromise<CouponList, Coupons.GetV1CouponsError>`
- **Wire**: `GET /v1/coupons`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CouponList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Coupons.GetV1CouponsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coupons.GetV1CouponsRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `CouponList` | `couponListSchema` | `src/models/coupon-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1CouponsById

- **Signature**: `getV1CouponsById(request: Coupons.GetV1CouponsByIdRequest, options?: RequestOptions): ApiPromise<Coupon, Coupons.GetV1CouponsByIdError>`
- **Wire**: `GET /v1/coupons/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Coupon`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Coupons.GetV1CouponsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coupons.GetV1CouponsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Coupon` | `couponSchema` | `src/models/coupon.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Coupons

- **Signature**: `postV1Coupons(request: Coupons.PostV1CouponsRequest, options?: RequestOptions): ApiPromise<Coupon, Coupons.PostV1CouponsError>`
- **Wire**: `POST /v1/coupons`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Coupon`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Coupons.PostV1CouponsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coupons.PostV1CouponsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CouponCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CouponCreate` | `couponCreateSchema` | `src/models/coupon-create.ts` |
| `Coupon` | `couponSchema` | `src/models/coupon.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1CouponsById

- **Signature**: `postV1CouponsById(request: Coupons.PostV1CouponsByIdRequest, options?: RequestOptions): ApiPromise<Coupon, Coupons.PostV1CouponsByIdError>`
- **Wire**: `POST /v1/coupons/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Coupon`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Coupons.PostV1CouponsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coupons.PostV1CouponsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CouponUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CouponUpdate` | `couponUpdateSchema` | `src/models/coupon-update.ts` |
| `Coupon` | `couponSchema` | `src/models/coupon.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

