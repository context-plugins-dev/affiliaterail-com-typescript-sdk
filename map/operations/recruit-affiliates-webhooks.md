<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecruitAffiliatesWebhooks — operations

Accessor: `client.recruitAffiliatesWebhooks` · Source: `src/resources/recruit-affiliates-webhooks.ts` · 9 operations · Request and error types: namespace `RecruitAffiliatesWebhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1FinderWebhookEndpointsById

- **Signature**: `deleteV1FinderWebhookEndpointsById(request: RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise<FinderWebhookDeleted, RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError>`
- **Wire**: `DELETE /v1/finder/webhook_endpoints/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderWebhookDeleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookDeleted` | `finderWebhookDeletedSchema` | `src/models/finder-webhook-deleted.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderWebhookEndpoints

- **Signature**: `getV1FinderWebhookEndpoints(request?: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsRequest, options?: RequestOptions): ApiPromise<FinderWebhookEndpointPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError>`
- **Wire**: `GET /v1/finder/webhook_endpoints`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderWebhookEndpointPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookEndpointPage` | `finderWebhookEndpointPageSchema` | `src/models/finder-webhook-endpoint-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderWebhookEndpointsById

- **Signature**: `getV1FinderWebhookEndpointsById(request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise<FinderWebhookEndpoint, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError>`
- **Wire**: `GET /v1/finder/webhook_endpoints/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderWebhookEndpoint`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookEndpoint` | `finderWebhookEndpointSchema` | `src/models/finder-webhook-endpoint.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### getV1FinderWebhookEndpointsByIdDeliveries

- **Signature**: `getV1FinderWebhookEndpointsByIdDeliveries(request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesRequest, options?: RequestOptions): ApiPromise<FinderWebhookDeliveryPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError>`
- **Wire**: `GET /v1/finder/webhook_endpoints/{id}/deliveries`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinderWebhookDeliveryPage`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `limit` | `query` | `string` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookDeliveryPage` | `finderWebhookDeliveryPageSchema` | `src/models/finder-webhook-delivery-page.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderWebhookDeliveriesByIdReplay

- **Signature**: `postV1FinderWebhookDeliveriesByIdReplay(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayRequest, options?: RequestOptions): ApiPromise<FinderWebhookReplay, RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError>`
- **Wire**: `POST /v1/finder/webhook_deliveries/{id}/replay`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderWebhookReplay`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookReplay` | `finderWebhookReplaySchema` | `src/models/finder-webhook-replay.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderWebhookEndpoints

- **Signature**: `postV1FinderWebhookEndpoints(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsRequest, options?: RequestOptions): ApiPromise<FinderWebhookEndpointWithSecret, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError>`
- **Wire**: `POST /v1/finder/webhook_endpoints`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderWebhookEndpointWithSecret`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FinderWebhookEndpointCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookEndpointCreate` | `finderWebhookEndpointCreateSchema` | `src/models/finder-webhook-endpoint-create.ts` |
| `FinderWebhookEndpointWithSecret` | `finderWebhookEndpointWithSecretSchema` | `src/models/finder-webhook-endpoint-with-secret.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderWebhookEndpointsById

- **Signature**: `postV1FinderWebhookEndpointsById(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise<FinderWebhookEndpoint, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError>`
- **Wire**: `POST /v1/finder/webhook_endpoints/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderWebhookEndpoint`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderWebhookEndpointUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookEndpointUpdate` | `finderWebhookEndpointUpdateSchema` | `src/models/finder-webhook-endpoint-update.ts` |
| `FinderWebhookEndpoint` | `finderWebhookEndpointSchema` | `src/models/finder-webhook-endpoint.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderWebhookEndpointsByIdRotateSecret

- **Signature**: `postV1FinderWebhookEndpointsByIdRotateSecret(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretRequest, options?: RequestOptions): ApiPromise<FinderWebhookEndpointWithSecret, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError>`
- **Wire**: `POST /v1/finder/webhook_endpoints/{id}/rotate_secret`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderWebhookEndpointWithSecret`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookEndpointWithSecret` | `finderWebhookEndpointWithSecretSchema` | `src/models/finder-webhook-endpoint-with-secret.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

### postV1FinderWebhookEndpointsByIdTest

- **Signature**: `postV1FinderWebhookEndpointsByIdTest(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestRequest, options?: RequestOptions): ApiPromise<FinderWebhookTestResult, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError>`
- **Wire**: `POST /v1/finder/webhook_endpoints/{id}/test`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinderWebhookTestResult`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"finderError"` [400] `FinderError` · `"finderError2"` [401] `FinderError` · `"finderError3"` [402] `FinderError` · `"finderError4"` [403] `FinderError` · `"finderError5"` [404] `FinderError` · `"finderError6"` [409] `FinderError` · `"finderError7"` [422] `FinderError` · `"finderError8"` [429] `FinderError` · `"finderError9"` [501] `FinderError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FinderWebhookTest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FinderWebhookTest` | `finderWebhookTestSchema` | `src/models/finder-webhook-test.ts` |
| `FinderWebhookTestResult` | `finderWebhookTestResultSchema` | `src/models/finder-webhook-test-result.ts` |
| `FinderError` | `finderErrorSchema` | `src/models/finder-error.ts` |

