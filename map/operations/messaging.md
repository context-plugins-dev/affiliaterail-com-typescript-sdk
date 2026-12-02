<!-- Generated file — do not edit; regenerated with the SDK. -->

# Messaging — operations

Accessor: `client.messaging` · Source: `src/resources/messaging.ts` · 6 operations · Request and error types: namespace `Messaging`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Campaigns

- **Signature**: `getV1Campaigns(request: Messaging.GetV1CampaignsRequest, options?: RequestOptions): ApiPromise<CampaignList, Messaging.GetV1CampaignsError>`
- **Wire**: `GET /v1/campaigns`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CampaignList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Messaging.GetV1CampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messaging.GetV1CampaignsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignList` | `campaignListSchema` | `src/models/campaign-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1CampaignsById

- **Signature**: `getV1CampaignsById(request: Messaging.GetV1CampaignsByIdRequest, options?: RequestOptions): ApiPromise<Campaign, Messaging.GetV1CampaignsByIdError>`
- **Wire**: `GET /v1/campaigns/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Campaign`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Messaging.GetV1CampaignsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messaging.GetV1CampaignsByIdRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `programId` | `query` | `program_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Sequences

- **Signature**: `getV1Sequences(request: Messaging.GetV1SequencesRequest, options?: RequestOptions): ApiPromise<SequenceList, Messaging.GetV1SequencesError>`
- **Wire**: `GET /v1/sequences`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SequenceList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Messaging.GetV1SequencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messaging.GetV1SequencesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequenceList` | `sequenceListSchema` | `src/models/sequence-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1CampaignsByIdSend

- **Signature**: `postV1CampaignsByIdSend(request: Messaging.PostV1CampaignsByIdSendRequest, options?: RequestOptions): ApiPromise<Campaign, Messaging.PostV1CampaignsByIdSendError>`
- **Wire**: `POST /v1/campaigns/{id}/send`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Campaign`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Messaging.PostV1CampaignsByIdSendError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messaging.PostV1CampaignsByIdSendRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CampaignSend` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignSend` | `campaignSendSchema` | `src/models/campaign-send.ts` |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1SequencesByIdPause

- **Signature**: `postV1SequencesByIdPause(request: Messaging.PostV1SequencesByIdPauseRequest, options?: RequestOptions): ApiPromise<Sequence, Messaging.PostV1SequencesByIdPauseError>`
- **Wire**: `POST /v1/sequences/{id}/pause`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Sequence`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Messaging.PostV1SequencesByIdPauseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messaging.PostV1SequencesByIdPauseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `SequenceAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequenceAction` | `sequenceActionSchema` | `src/models/sequence-action.ts` |
| `Sequence` | `sequenceSchema` | `src/models/sequence.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1SequencesByIdResume

- **Signature**: `postV1SequencesByIdResume(request: Messaging.PostV1SequencesByIdResumeRequest, options?: RequestOptions): ApiPromise<Sequence, Messaging.PostV1SequencesByIdResumeError>`
- **Wire**: `POST /v1/sequences/{id}/resume`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Sequence`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Messaging.PostV1SequencesByIdResumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messaging.PostV1SequencesByIdResumeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `SequenceResume` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequenceResume` | `sequenceResumeSchema` | `src/models/sequence-resume.ts` |
| `Sequence` | `sequenceSchema` | `src/models/sequence.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

