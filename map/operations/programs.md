<!-- Generated file — do not edit; regenerated with the SDK. -->

# Programs — operations

Accessor: `client.programs` · Source: `src/resources/programs.ts` · 3 operations · Request and error types: namespace `Programs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV1Programs

- **Signature**: `getV1Programs(request?: Programs.GetV1ProgramsRequest, options?: RequestOptions): ApiPromise<ProgramList, Programs.GetV1ProgramsError>`
- **Wire**: `GET /v1/programs`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProgramList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Programs.GetV1ProgramsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.GetV1ProgramsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `ProgramList` | `programListSchema` | `src/models/program-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1ProgramsById

- **Signature**: `getV1ProgramsById(request: Programs.GetV1ProgramsByIdRequest, options?: RequestOptions): ApiPromise<Program, Programs.GetV1ProgramsByIdError>`
- **Wire**: `GET /v1/programs/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Program`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Programs.GetV1ProgramsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.GetV1ProgramsByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `IncludeGetV1ProgramsById` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `IncludeGetV1ProgramsById` | `includeGetV1ProgramsByIdSchema` | `src/models/unions/include-get-v1-programs-by-id.ts` |
| `Program` | `programSchema` | `src/models/program.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1ProgramsById

- **Signature**: `postV1ProgramsById(request: Programs.PostV1ProgramsByIdRequest, options?: RequestOptions): ApiPromise<Program, Programs.PostV1ProgramsByIdError>`
- **Wire**: `POST /v1/programs/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Program`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `Programs.PostV1ProgramsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.PostV1ProgramsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ProgramUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProgramUpdate` | `programUpdateSchema` | `src/models/program-update.ts` |
| `Program` | `programSchema` | `src/models/program.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

