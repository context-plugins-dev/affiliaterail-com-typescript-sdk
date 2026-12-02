<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApiKeys — operations

Accessor: `client.apiKeys` · Source: `src/resources/api-keys.ts` · 1 operation · Request and error types: namespace `ApiKeys`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### postV1InboundSigning

- **Signature**: `postV1InboundSigning(request: ApiKeys.PostV1InboundSigningRequest, options?: RequestOptions): ApiPromise<InboundSigning, ApiKeys.PostV1InboundSigningError>`
- **Wire**: `POST /v1/inbound_signing`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InboundSigning`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `ApiKeys.PostV1InboundSigningError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeys.PostV1InboundSigningRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InboundSigningUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InboundSigningUpdate` | `inboundSigningUpdateSchema` | `src/models/inbound-signing-update.ts` |
| `InboundSigning` | `inboundSigningSchema` | `src/models/inbound-signing.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

