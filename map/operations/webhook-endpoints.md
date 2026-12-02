<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhookEndpoints — operations

Accessor: `client.webhookEndpoints` · Source: `src/resources/webhook-endpoints.ts` · 10 operations · Request and error types: namespace `WebhookEndpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1WebhookEndpointsById

- **Signature**: `deleteV1WebhookEndpointsById(request: WebhookEndpoints.DeleteV1WebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise<Deleted, WebhookEndpoints.DeleteV1WebhookEndpointsByIdError>`
- **Wire**: `DELETE /v1/webhook_endpoints/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.DeleteV1WebhookEndpointsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.DeleteV1WebhookEndpointsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1WebhookEndpoints

- **Signature**: `getV1WebhookEndpoints(request: WebhookEndpoints.GetV1WebhookEndpointsRequest, options?: RequestOptions): ApiPromise<WebhookEndpointList, WebhookEndpoints.GetV1WebhookEndpointsError>`
- **Wire**: `GET /v1/webhook_endpoints`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEndpointList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.GetV1WebhookEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.GetV1WebhookEndpointsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `WebhookEndpointList` | `webhookEndpointListSchema` | `src/models/webhook-endpoint-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1WebhookEndpointsById

- **Signature**: `getV1WebhookEndpointsById(request: WebhookEndpoints.GetV1WebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise<WebhookEndpoint, WebhookEndpoints.GetV1WebhookEndpointsByIdError>`
- **Wire**: `GET /v1/webhook_endpoints/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEndpoint`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.GetV1WebhookEndpointsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.GetV1WebhookEndpointsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpoint` | `webhookEndpointSchema` | `src/models/webhook-endpoint.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1WebhookEndpointsByIdDeliveries

- **Signature**: `getV1WebhookEndpointsByIdDeliveries(request: WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesRequest, options?: RequestOptions): ApiPromise<V1WebhookEndpointsDeliveriesResponse, WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError>`
- **Wire**: `GET /v1/webhook_endpoints/{id}/deliveries`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1WebhookEndpointsDeliveriesResponse`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1WebhookEndpointsDeliveriesResponse` | `v1WebhookEndpointsDeliveriesResponseSchema` | `src/models/v1-webhook-endpoints-deliveries-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1WebhookEvents

- **Signature**: `getV1WebhookEvents(options?: RequestOptions): ApiPromise<V1WebhookEventsResponse, WebhookEndpoints.GetV1WebhookEventsError>`
- **Wire**: `GET /v1/webhook_events`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1WebhookEventsResponse`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.GetV1WebhookEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `V1WebhookEventsResponse` | `v1WebhookEventsResponseSchema` | `src/models/v1-webhook-events-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1WebhookDeliveriesByIdReplay

- **Signature**: `postV1WebhookDeliveriesByIdReplay(request: WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayRequest, options?: RequestOptions): ApiPromise<V1WebhookDeliveriesReplayResponse, WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError>`
- **Wire**: `POST /v1/webhook_deliveries/{id}/replay`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `V1WebhookDeliveriesReplayResponse`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1WebhookDeliveriesReplayResponse` | `v1WebhookDeliveriesReplayResponseSchema` | `src/models/v1-webhook-deliveries-replay-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1WebhookEndpoints

- **Signature**: `postV1WebhookEndpoints(request: WebhookEndpoints.PostV1WebhookEndpointsRequest, options?: RequestOptions): ApiPromise<WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsError>`
- **Wire**: `POST /v1/webhook_endpoints`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpoint`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.PostV1WebhookEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.PostV1WebhookEndpointsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WebhookEndpointCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointCreate` | `webhookEndpointCreateSchema` | `src/models/webhook-endpoint-create.ts` |
| `WebhookEndpoint` | `webhookEndpointSchema` | `src/models/webhook-endpoint.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1WebhookEndpointsById

- **Signature**: `postV1WebhookEndpointsById(request: WebhookEndpoints.PostV1WebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise<WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdError>`
- **Wire**: `POST /v1/webhook_endpoints/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpoint`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.PostV1WebhookEndpointsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.PostV1WebhookEndpointsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `WebhookEndpointUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpointUpdate` | `webhookEndpointUpdateSchema` | `src/models/webhook-endpoint-update.ts` |
| `WebhookEndpoint` | `webhookEndpointSchema` | `src/models/webhook-endpoint.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1WebhookEndpointsByIdPing

- **Signature**: `postV1WebhookEndpointsByIdPing(request: WebhookEndpoints.PostV1WebhookEndpointsByIdPingRequest, options?: RequestOptions): ApiPromise<V1WebhookEndpointsPingResponse, WebhookEndpoints.PostV1WebhookEndpointsByIdPingError>`
- **Wire**: `POST /v1/webhook_endpoints/{id}/ping`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `V1WebhookEndpointsPingResponse`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.PostV1WebhookEndpointsByIdPingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.PostV1WebhookEndpointsByIdPingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1WebhookEndpointsPingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1WebhookEndpointsPingRequest` | `v1WebhookEndpointsPingRequestSchema` | `src/models/v1-webhook-endpoints-ping-request.ts` |
| `V1WebhookEndpointsPingResponse` | `v1WebhookEndpointsPingResponseSchema` | `src/models/v1-webhook-endpoints-ping-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1WebhookEndpointsByIdRotateSecret

- **Signature**: `postV1WebhookEndpointsByIdRotateSecret(request: WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretRequest, options?: RequestOptions): ApiPromise<WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError>`
- **Wire**: `POST /v1/webhook_endpoints/{id}/rotate_secret`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhookEndpoint`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEndpoint` | `webhookEndpointSchema` | `src/models/webhook-endpoint.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

