<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecruitAffiliatesAi — operations

Accessor: `client.recruitAffiliatesAi` · Source: `src/resources/recruit-affiliates-ai.ts` · 50 operations · Request and error types: namespace `RecruitAffiliatesAi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1FinderActivity

- **Signature**: `getV1FinderActivity(request?: RecruitAffiliatesAi.GetV1FinderActivityRequest, options?: RequestOptions): ApiPromise<FinderActivityPage, RecruitAffiliatesAi.GetV1FinderActivityError>`
- **Wire**: `GET /v1/finder/activity`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderActivityPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderActivityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderActivityRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `verb` | `query` | — | `string` | no |
| `actor` | `query` | — | `string` | no |
| `prospectId` | `query` | `prospect_id` | `string` | no |
| `since` | `query` | — | `Date` (date-time) | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderActivityPage` | `finderActivityPageSchema` | `src/models/finder-activity-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderBrands

- **Signature**: `getV1FinderBrands(request?: RecruitAffiliatesAi.GetV1FinderBrandsRequest, options?: RequestOptions): ApiPromise<FinderBrandPage, RecruitAffiliatesAi.GetV1FinderBrandsError>`
- **Wire**: `GET /v1/finder/brands`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderBrandPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderBrandsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderBrandsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderBrandPage` | `finderBrandPageSchema` | `src/models/finder-brand-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderBrandsById

- **Signature**: `getV1FinderBrandsById(request: RecruitAffiliatesAi.GetV1FinderBrandsByIdRequest, options?: RequestOptions): ApiPromise<FinderBrandDetail, RecruitAffiliatesAi.GetV1FinderBrandsByIdError>`
- **Wire**: `GET /v1/finder/brands/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderBrandDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderBrandsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderBrandsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderBrandDetail` | `finderBrandDetailSchema` | `src/models/finder-brand-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderCampaigns

- **Signature**: `getV1FinderCampaigns(request?: RecruitAffiliatesAi.GetV1FinderCampaignsRequest, options?: RequestOptions): ApiPromise<FinderCampaignPage, RecruitAffiliatesAi.GetV1FinderCampaignsError>`
- **Wire**: `GET /v1/finder/campaigns`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderCampaignPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderCampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderCampaignsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCampaignPage` | `finderCampaignPageSchema` | `src/models/finder-campaign-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderCampaignsById

- **Signature**: `getV1FinderCampaignsById(request: RecruitAffiliatesAi.GetV1FinderCampaignsByIdRequest, options?: RequestOptions): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.GetV1FinderCampaignsByIdError>`
- **Wire**: `GET /v1/finder/campaigns/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderCampaignDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderCampaignsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderCampaignsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCampaignDetail` | `finderCampaignDetailSchema` | `src/models/finder-campaign-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderCredits

- **Signature**: `getV1FinderCredits(options?: RequestOptions): ApiPromise<FinderCredits, RecruitAffiliatesAi.GetV1FinderCreditsError>`
- **Wire**: `GET /v1/finder/credits`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderCredits`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderCreditsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCredits` | `finderCreditsSchema` | `src/models/finder-credits.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderCreditsLedger

- **Signature**: `getV1FinderCreditsLedger(request?: RecruitAffiliatesAi.GetV1FinderCreditsLedgerRequest, options?: RequestOptions): ApiPromise<FinderCreditEntryPage, RecruitAffiliatesAi.GetV1FinderCreditsLedgerError>`
- **Wire**: `GET /v1/finder/credits/ledger`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderCreditEntryPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderCreditsLedgerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderCreditsLedgerRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `kind` | `query` | `KindSearch` | no |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KindSearch` | `kindSearchSchema` | `src/models/kind-search.ts` |
| `FinderCreditEntryPage` | `finderCreditEntryPageSchema` | `src/models/finder-credit-entry-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderDeals

- **Signature**: `getV1FinderDeals(request?: RecruitAffiliatesAi.GetV1FinderDealsRequest, options?: RequestOptions): ApiPromise<FinderDealPage, RecruitAffiliatesAi.GetV1FinderDealsError>`
- **Wire**: `GET /v1/finder/deals`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderDealPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderDealsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderDealsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderDealPage` | `finderDealPageSchema` | `src/models/finder-deal-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderDealsById

- **Signature**: `getV1FinderDealsById(request: RecruitAffiliatesAi.GetV1FinderDealsByIdRequest, options?: RequestOptions): ApiPromise<FinderDealDetail, RecruitAffiliatesAi.GetV1FinderDealsByIdError>`
- **Wire**: `GET /v1/finder/deals/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderDealDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderDealsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderDealsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderDealDetail` | `finderDealDetailSchema` | `src/models/finder-deal-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderExclusions

- **Signature**: `getV1FinderExclusions(request?: RecruitAffiliatesAi.GetV1FinderExclusionsRequest, options?: RequestOptions): ApiPromise<FinderExclusionPage, RecruitAffiliatesAi.GetV1FinderExclusionsError>`
- **Wire**: `GET /v1/finder/exclusions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderExclusionPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderExclusionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderExclusionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderExclusionPage` | `finderExclusionPageSchema` | `src/models/finder-exclusion-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderLanes

- **Signature**: `getV1FinderLanes(request?: RecruitAffiliatesAi.GetV1FinderLanesRequest, options?: RequestOptions): ApiPromise<FinderLanePage, RecruitAffiliatesAi.GetV1FinderLanesError>`
- **Wire**: `GET /v1/finder/lanes`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderLanePage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderLanesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderLanesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `stage` | `query` | — | `StageGetV1FinderLanes` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StageGetV1FinderLanes` | `stageGetV1FinderLanesSchema` | `src/models/stage-get-v1-finder-lanes.ts` |
| `FinderLanePage` | `finderLanePageSchema` | `src/models/finder-lane-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderLists

- **Signature**: `getV1FinderLists(request?: RecruitAffiliatesAi.GetV1FinderListsRequest, options?: RequestOptions): ApiPromise<FinderListPage, RecruitAffiliatesAi.GetV1FinderListsError>`
- **Wire**: `GET /v1/finder/lists`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderListPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderListsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderListPage` | `finderListPageSchema` | `src/models/finder-list-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderNotifications

- **Signature**: `getV1FinderNotifications(request?: RecruitAffiliatesAi.GetV1FinderNotificationsRequest, options?: RequestOptions): ApiPromise<FinderNotificationPage, RecruitAffiliatesAi.GetV1FinderNotificationsError>`
- **Wire**: `GET /v1/finder/notifications`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderNotificationPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderNotificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderNotificationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `query` | `user_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderNotificationPage` | `finderNotificationPageSchema` | `src/models/finder-notification-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderPipeline

- **Signature**: `getV1FinderPipeline(request?: RecruitAffiliatesAi.GetV1FinderPipelineRequest, options?: RequestOptions): ApiPromise<FinderPipeline, RecruitAffiliatesAi.GetV1FinderPipelineError>`
- **Wire**: `GET /v1/finder/pipeline`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderPipeline`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderPipelineRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `channel` | `query` | — | `Channel` | no |
| `country` | `query` | — | `string` | no |
| `assignee` | `query` | — | `string` | no |
| `listId` | `query` | `list_id` | `string` | no |
| `tag` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Channel` | `channelSchema` | `src/models/channel.ts` |
| `FinderPipeline` | `finderPipelineSchema` | `src/models/finder-pipeline.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderProspects

- **Signature**: `getV1FinderProspects(request?: RecruitAffiliatesAi.GetV1FinderProspectsRequest, options?: RequestOptions): ApiPromise<FinderProspectPage, RecruitAffiliatesAi.GetV1FinderProspectsError>`
- **Wire**: `GET /v1/finder/prospects`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderProspectPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderProspectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderProspectsRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `view` | `query` | — | `View` | no |
| `channel` | `query` | — | `Channel` | no |
| `fit` | `query` | — | `Fit` | no |
| `search` | `query` | — | `string` | no |
| `country` | `query` | — | `string` | no |
| `language` | `query` | — | `string` | no |
| `competitor` | `query` | — | `string` | no |
| `stage` | `query` | — | `Stage` | no |
| `hasEmail` | `query` | `has_email` | `HasEmail` | no |
| `assignee` | `query` | — | `string` | no |
| `listId` | `query` | `list_id` | `string` | no |
| `sort` | `query` | — | `Sort` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `View` | `viewSchema` | `src/models/view.ts` |
| `Channel` | `channelSchema` | `src/models/channel.ts` |
| `Fit` | `fitSchema` | `src/models/fit.ts` |
| `Stage` | `stageSchema` | `src/models/stage.ts` |
| `HasEmail` | `hasEmailSchema` | `src/models/has-email.ts` |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `FinderProspectPage` | `finderProspectPageSchema` | `src/models/finder-prospect-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderProspectsById

- **Signature**: `getV1FinderProspectsById(request: RecruitAffiliatesAi.GetV1FinderProspectsByIdRequest, options?: RequestOptions): ApiPromise<FinderProspectDetail, RecruitAffiliatesAi.GetV1FinderProspectsByIdError>`
- **Wire**: `GET /v1/finder/prospects/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderProspectDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderProspectsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderProspectsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderProspectDetail` | `finderProspectDetailSchema` | `src/models/finder-prospect-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderProspectsByIdActivity

- **Signature**: `getV1FinderProspectsByIdActivity(request: RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityRequest, options?: RequestOptions): ApiPromise<FinderActivityPage, RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError>`
- **Wire**: `GET /v1/finder/prospects/{id}/activity`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderActivityPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `verb` | `query` | `string` | no |
| `since` | `query` | `Date` (date-time) | no |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderActivityPage` | `finderActivityPageSchema` | `src/models/finder-activity-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderProspectsByIdNotes

- **Signature**: `getV1FinderProspectsByIdNotes(request: RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesRequest, options?: RequestOptions): ApiPromise<FinderNotePage, RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError>`
- **Wire**: `GET /v1/finder/prospects/{id}/notes`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderNotePage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderNotePage` | `finderNotePageSchema` | `src/models/finder-note-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderRequests

- **Signature**: `getV1FinderRequests(request?: RecruitAffiliatesAi.GetV1FinderRequestsRequest, options?: RequestOptions): ApiPromise<FinderRequestPage, RecruitAffiliatesAi.GetV1FinderRequestsError>`
- **Wire**: `GET /v1/finder/requests`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderRequestPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderRequestsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderRequestPage` | `finderRequestPageSchema` | `src/models/finder-request-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderSaved

- **Signature**: `getV1FinderSaved(request?: RecruitAffiliatesAi.GetV1FinderSavedRequest, options?: RequestOptions): ApiPromise<FinderSavedProspectPage, RecruitAffiliatesAi.GetV1FinderSavedError>`
- **Wire**: `GET /v1/finder/saved`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderSavedProspectPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderSavedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderSavedRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `view` | `query` | — | `ViewGetV1FinderSaved` | no |
| `channel` | `query` | — | `Channel` | no |
| `fit` | `query` | — | `Fit` | no |
| `search` | `query` | — | `string` | no |
| `country` | `query` | — | `string` | no |
| `language` | `query` | — | `string` | no |
| `competitor` | `query` | — | `string` | no |
| `stage` | `query` | — | `Stage` | no |
| `hasEmail` | `query` | `has_email` | `HasEmail` | no |
| `assignee` | `query` | — | `string` | no |
| `listId` | `query` | `list_id` | `string` | no |
| `sort` | `query` | — | `Sort` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewGetV1FinderSaved` | `viewGetV1FinderSavedSchema` | `src/models/view-get-v1-finder-saved.ts` |
| `Channel` | `channelSchema` | `src/models/channel.ts` |
| `Fit` | `fitSchema` | `src/models/fit.ts` |
| `Stage` | `stageSchema` | `src/models/stage.ts` |
| `HasEmail` | `hasEmailSchema` | `src/models/has-email.ts` |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `FinderSavedProspectPage` | `finderSavedProspectPageSchema` | `src/models/finder-saved-prospect-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderSearches

- **Signature**: `getV1FinderSearches(request?: RecruitAffiliatesAi.GetV1FinderSearchesRequest, options?: RequestOptions): ApiPromise<FinderSearchPage, RecruitAffiliatesAi.GetV1FinderSearchesError>`
- **Wire**: `GET /v1/finder/searches`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderSearchPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderSearchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderSearchesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderSearchPage` | `finderSearchPageSchema` | `src/models/finder-search-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderSearchesById

- **Signature**: `getV1FinderSearchesById(request: RecruitAffiliatesAi.GetV1FinderSearchesByIdRequest, options?: RequestOptions): ApiPromise<FinderSearch, RecruitAffiliatesAi.GetV1FinderSearchesByIdError>`
- **Wire**: `GET /v1/finder/searches/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderSearch`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderSearchesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderSearchesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderSearch` | `finderSearchSchema` | `src/models/finder-search.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderSegments

- **Signature**: `getV1FinderSegments(request?: RecruitAffiliatesAi.GetV1FinderSegmentsRequest, options?: RequestOptions): ApiPromise<FinderSegmentPage, RecruitAffiliatesAi.GetV1FinderSegmentsError>`
- **Wire**: `GET /v1/finder/segments`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderSegmentPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderSegmentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `brandId` | `query` | `brand_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderSegmentPage` | `finderSegmentPageSchema` | `src/models/finder-segment-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderSegmentsByIdMembers

- **Signature**: `getV1FinderSegmentsByIdMembers(request: RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersRequest, options?: RequestOptions): ApiPromise<FinderProspectPage, RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError>`
- **Wire**: `GET /v1/finder/segments/{id}/members`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderProspectPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `sort` | `query` | `Sort` | no |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `FinderProspectPage` | `finderProspectPageSchema` | `src/models/finder-prospect-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderSettings

- **Signature**: `getV1FinderSettings(options?: RequestOptions): ApiPromise<FinderSettings, RecruitAffiliatesAi.GetV1FinderSettingsError>`
- **Wire**: `GET /v1/finder/settings`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderSettings`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderSettings` | `finderSettingsSchema` | `src/models/finder-settings.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderTeam

- **Signature**: `getV1FinderTeam(request?: RecruitAffiliatesAi.GetV1FinderTeamRequest, options?: RequestOptions): ApiPromise<FinderTeamMemberPage, RecruitAffiliatesAi.GetV1FinderTeamError>`
- **Wire**: `GET /v1/finder/team`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderTeamMemberPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderTeamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderTeamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderTeamMemberPage` | `finderTeamMemberPageSchema` | `src/models/finder-team-member-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderThreads

- **Signature**: `getV1FinderThreads(request?: RecruitAffiliatesAi.GetV1FinderThreadsRequest, options?: RequestOptions): ApiPromise<FinderThreadPage, RecruitAffiliatesAi.GetV1FinderThreadsError>`
- **Wire**: `GET /v1/finder/threads`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderThreadPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderThreadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderThreadsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `view` | `query` | — | `ViewGetV1FinderThreads` | no |
| `filter` | `query` | — | `Filter` | no |
| `inboxId` | `query` | `inbox_id` | `string` | no |
| `ownerUserId` | `query` | `owner_user_id` | `string` | no |
| `stage` | `query` | — | `Stage` | no |
| `campaignId` | `query` | `campaign_id` | `string` | no |
| `limit` | `query` | — | `string` | no |
| `cursor` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewGetV1FinderThreads` | `viewGetV1FinderThreadsSchema` | `src/models/view-get-v1-finder-threads.ts` |
| `Filter` | `filterSchema` | `src/models/filter.ts` |
| `Stage` | `stageSchema` | `src/models/stage.ts` |
| `FinderThreadPage` | `finderThreadPageSchema` | `src/models/finder-thread-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderThreadsById

- **Signature**: `getV1FinderThreadsById(request: RecruitAffiliatesAi.GetV1FinderThreadsByIdRequest, options?: RequestOptions): ApiPromise<FinderThreadDetail, RecruitAffiliatesAi.GetV1FinderThreadsByIdError>`
- **Wire**: `GET /v1/finder/threads/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderThreadDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.GetV1FinderThreadsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.GetV1FinderThreadsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderThreadDetail` | `finderThreadDetailSchema` | `src/models/finder-thread-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderAsk

- **Signature**: `postV1FinderAsk(request: RecruitAffiliatesAi.PostV1FinderAskRequest, options?: RequestOptions): ApiPromise<FinderAsk, RecruitAffiliatesAi.PostV1FinderAskError>`
- **Wire**: `POST /v1/finder/ask`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderAsk`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderAskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderAskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderAskCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderAskCreate` | `finderAskCreateSchema` | `src/models/finder-ask-create.ts` |
| `FinderAsk` | `finderAskSchema` | `src/models/finder-ask.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderBrandsById

- **Signature**: `postV1FinderBrandsById(request: RecruitAffiliatesAi.PostV1FinderBrandsByIdRequest, options?: RequestOptions): ApiPromise<FinderBrand, RecruitAffiliatesAi.PostV1FinderBrandsByIdError>`
- **Wire**: `POST /v1/finder/brands/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderBrand`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderBrandsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderBrandsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderBrandUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderBrandUpdate` | `finderBrandUpdateSchema` | `src/models/finder-brand-update.ts` |
| `FinderBrand` | `finderBrandSchema` | `src/models/finder-brand.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderCampaigns

- **Signature**: `postV1FinderCampaigns(request: RecruitAffiliatesAi.PostV1FinderCampaignsRequest, options?: RequestOptions): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsError>`
- **Wire**: `POST /v1/finder/campaigns`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderCampaignDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderCampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderCampaignsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderCampaignCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCampaignCreate` | `finderCampaignCreateSchema` | `src/models/finder-campaign-create.ts` |
| `FinderCampaignDetail` | `finderCampaignDetailSchema` | `src/models/finder-campaign-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderCampaignsByIdPause

- **Signature**: `postV1FinderCampaignsByIdPause(request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseRequest, options?: RequestOptions): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError>`
- **Wire**: `POST /v1/finder/campaigns/{id}/pause`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderCampaignDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCampaignDetail` | `finderCampaignDetailSchema` | `src/models/finder-campaign-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderCampaignsByIdResume

- **Signature**: `postV1FinderCampaignsByIdResume(request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeRequest, options?: RequestOptions): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError>`
- **Wire**: `POST /v1/finder/campaigns/{id}/resume`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderCampaignDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCampaignDetail` | `finderCampaignDetailSchema` | `src/models/finder-campaign-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderCampaignsByIdStop

- **Signature**: `postV1FinderCampaignsByIdStop(request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopRequest, options?: RequestOptions): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError>`
- **Wire**: `POST /v1/finder/campaigns/{id}/stop`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderCampaignDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCampaignDetail` | `finderCampaignDetailSchema` | `src/models/finder-campaign-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderDeals

- **Signature**: `postV1FinderDeals(request: RecruitAffiliatesAi.PostV1FinderDealsRequest, options?: RequestOptions): ApiPromise<FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsError>`
- **Wire**: `POST /v1/finder/deals`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderDealDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderDealsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderDealsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderDealCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderDealCreate` | `finderDealCreateSchema` | `src/models/finder-deal-create.ts` |
| `FinderDealDetail` | `finderDealDetailSchema` | `src/models/finder-deal-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderDealsById

- **Signature**: `postV1FinderDealsById(request: RecruitAffiliatesAi.PostV1FinderDealsByIdRequest, options?: RequestOptions): ApiPromise<FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsByIdError>`
- **Wire**: `POST /v1/finder/deals/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderDealDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderDealsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderDealsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderDealUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderDealUpdate` | `finderDealUpdateSchema` | `src/models/finder-deal-update.ts` |
| `FinderDealDetail` | `finderDealDetailSchema` | `src/models/finder-deal-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderExclusions

- **Signature**: `postV1FinderExclusions(request: RecruitAffiliatesAi.PostV1FinderExclusionsRequest, options?: RequestOptions): ApiPromise<FinderExclusionResult, RecruitAffiliatesAi.PostV1FinderExclusionsError>`
- **Wire**: `POST /v1/finder/exclusions`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderExclusionResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderExclusionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderExclusionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderExclusionCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderExclusionCreate` | `finderExclusionCreateSchema` | `src/models/finder-exclusion-create.ts` |
| `FinderExclusionResult` | `finderExclusionResultSchema` | `src/models/finder-exclusion-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderLists

- **Signature**: `postV1FinderLists(request: RecruitAffiliatesAi.PostV1FinderListsRequest, options?: RequestOptions): ApiPromise<FinderList, RecruitAffiliatesAi.PostV1FinderListsError>`
- **Wire**: `POST /v1/finder/lists`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderListsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderListCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderListCreate` | `finderListCreateSchema` | `src/models/finder-list-create.ts` |
| `FinderList` | `finderListSchema` | `src/models/finder-list.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderListsByIdMembers

- **Signature**: `postV1FinderListsByIdMembers(request: RecruitAffiliatesAi.PostV1FinderListsByIdMembersRequest, options?: RequestOptions): ApiPromise<FinderListMembersResult, RecruitAffiliatesAi.PostV1FinderListsByIdMembersError>`
- **Wire**: `POST /v1/finder/lists/{id}/members`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderListMembersResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderListsByIdMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderListsByIdMembersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderListMembers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderListMembers` | `finderListMembersSchema` | `src/models/finder-list-members.ts` |
| `FinderListMembersResult` | `finderListMembersResultSchema` | `src/models/finder-list-members-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderPipelineByDiscoveryIdLane

- **Signature**: `postV1FinderPipelineByDiscoveryIdLane(request: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneRequest, options?: RequestOptions): ApiPromise<FinderLaneResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError>`
- **Wire**: `POST /v1/finder/pipeline/{discovery_id}/lane`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderLaneResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `discoveryId` | `path` | `discovery_id` | `string` | yes |
| `body` | `body` | — | `FinderLanePlacement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderLanePlacement` | `finderLanePlacementSchema` | `src/models/finder-lane-placement.ts` |
| `FinderLaneResult` | `finderLaneResultSchema` | `src/models/finder-lane-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderPipelineByDiscoveryIdStage

- **Signature**: `postV1FinderPipelineByDiscoveryIdStage(request: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageRequest, options?: RequestOptions): ApiPromise<FinderStageResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError>`
- **Wire**: `POST /v1/finder/pipeline/{discovery_id}/stage`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderStageResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `discoveryId` | `path` | `discovery_id` | `string` | yes |
| `body` | `body` | — | `FinderStageChange` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderStageChange` | `finderStageChangeSchema` | `src/models/finder-stage-change.ts` |
| `FinderStageResult` | `finderStageResultSchema` | `src/models/finder-stage-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderProspectsById

- **Signature**: `postV1FinderProspectsById(request: RecruitAffiliatesAi.PostV1FinderProspectsByIdRequest, options?: RequestOptions): ApiPromise<FinderProspectDetail, RecruitAffiliatesAi.PostV1FinderProspectsByIdError>`
- **Wire**: `POST /v1/finder/prospects/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderProspectDetail`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderProspectsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderProspectsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderProspectUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderProspectUpdate` | `finderProspectUpdateSchema` | `src/models/finder-prospect-update.ts` |
| `FinderProspectDetail` | `finderProspectDetailSchema` | `src/models/finder-prospect-detail.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderProspectsByIdNotes

- **Signature**: `postV1FinderProspectsByIdNotes(request: RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesRequest, options?: RequestOptions): ApiPromise<FinderNote, RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError>`
- **Wire**: `POST /v1/finder/prospects/{id}/notes`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderNote`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderNoteCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderNoteCreate` | `finderNoteCreateSchema` | `src/models/finder-note-create.ts` |
| `FinderNote` | `finderNoteSchema` | `src/models/finder-note.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderProspectsByIdRevealEmail

- **Signature**: `postV1FinderProspectsByIdRevealEmail(request: RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailRequest, options?: RequestOptions): ApiPromise<FinderRevealResult, RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError>`
- **Wire**: `POST /v1/finder/prospects/{id}/reveal_email`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderRevealResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderRevealResult` | `finderRevealResultSchema` | `src/models/finder-reveal-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderProspectsHide

- **Signature**: `postV1FinderProspectsHide(request: RecruitAffiliatesAi.PostV1FinderProspectsHideRequest, options?: RequestOptions): ApiPromise<FinderHideResult, RecruitAffiliatesAi.PostV1FinderProspectsHideError>`
- **Wire**: `POST /v1/finder/prospects/hide`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderHideResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderProspectsHideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderProspectsHideRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderProspectHide` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderProspectHide` | `finderProspectHideSchema` | `src/models/finder-prospect-hide.ts` |
| `FinderHideResult` | `finderHideResultSchema` | `src/models/finder-hide-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderProspectsRestore

- **Signature**: `postV1FinderProspectsRestore(request: RecruitAffiliatesAi.PostV1FinderProspectsRestoreRequest, options?: RequestOptions): ApiPromise<FinderRestoreResult, RecruitAffiliatesAi.PostV1FinderProspectsRestoreError>`
- **Wire**: `POST /v1/finder/prospects/restore`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderRestoreResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderProspectsRestoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderProspectsRestoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderProspectRestore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderProspectRestore` | `finderProspectRestoreSchema` | `src/models/finder-prospect-restore.ts` |
| `FinderRestoreResult` | `finderRestoreResultSchema` | `src/models/finder-restore-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderProspectsSave

- **Signature**: `postV1FinderProspectsSave(request: RecruitAffiliatesAi.PostV1FinderProspectsSaveRequest, options?: RequestOptions): ApiPromise<FinderSaveResult, RecruitAffiliatesAi.PostV1FinderProspectsSaveError>`
- **Wire**: `POST /v1/finder/prospects/save`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderSaveResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderProspectsSaveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderProspectsSaveRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderProspectSave` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderProspectSave` | `finderProspectSaveSchema` | `src/models/finder-prospect-save.ts` |
| `FinderSaveResult` | `finderSaveResultSchema` | `src/models/finder-save-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderSearches

- **Signature**: `postV1FinderSearches(request: RecruitAffiliatesAi.PostV1FinderSearchesRequest, options?: RequestOptions): ApiPromise<FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesError>`
- **Wire**: `POST /v1/finder/searches`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderSearch`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderSearchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderSearchesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderSearchCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderSearchCreate` | `finderSearchCreateSchema` | `src/models/finder-search-create.ts` |
| `FinderSearch` | `finderSearchSchema` | `src/models/finder-search.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderSearchesClone

- **Signature**: `postV1FinderSearchesClone(request: RecruitAffiliatesAi.PostV1FinderSearchesCloneRequest, options?: RequestOptions): ApiPromise<FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesCloneError>`
- **Wire**: `POST /v1/finder/searches/clone`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderSearch`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderSearchesCloneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderSearchesCloneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderCloneSearchCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCloneSearchCreate` | `finderCloneSearchCreateSchema` | `src/models/finder-clone-search-create.ts` |
| `FinderSearch` | `finderSearchSchema` | `src/models/finder-search.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderSearchesCloneProfile

- **Signature**: `postV1FinderSearchesCloneProfile(request: RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileRequest, options?: RequestOptions): ApiPromise<FinderCloneProfile, RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError>`
- **Wire**: `POST /v1/finder/searches/clone-profile`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderCloneProfile`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderCloneProfileCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderCloneProfileCreate` | `finderCloneProfileCreateSchema` | `src/models/finder-clone-profile-create.ts` |
| `FinderCloneProfile` | `finderCloneProfileSchema` | `src/models/finder-clone-profile.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

