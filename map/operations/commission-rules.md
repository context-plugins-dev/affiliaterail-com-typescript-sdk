<!-- Generated file — do not edit; regenerated with the SDK. -->

# CommissionRules — operations

Accessor: `client.commissionRules` · Source: `src/resources/commission-rules.ts` · 6 operations · Request and error types: namespace `CommissionRules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `affiliaterail-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV1RulesById

- **Signature**: `deleteV1RulesById(request: CommissionRules.DeleteV1RulesByIdRequest, options?: RequestOptions): ApiPromise<Deleted, CommissionRules.DeleteV1RulesByIdError>`
- **Wire**: `DELETE /v1/rules/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deleted`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `CommissionRules.DeleteV1RulesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommissionRules.DeleteV1RulesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deleted` | `deletedSchema` | `src/models/deleted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1Rules

- **Signature**: `getV1Rules(request: CommissionRules.GetV1RulesRequest, options?: RequestOptions): ApiPromise<RuleList, CommissionRules.GetV1RulesError>`
- **Wire**: `GET /v1/rules`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RuleList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `CommissionRules.GetV1RulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommissionRules.GetV1RulesRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `programId` | `query` | `program_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `startingAfter` | `query` | `starting_after` | `string` | no |
| `endingBefore` | `query` | `ending_before` | `string` | no |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |
| `status` | `query` | — | `StatusAffiliaterailComCommissionRulesApi` | no |
| `groupId` | `query` | `group_id` | `string` | no |
| `partnerId` | `query` | `partner_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `StatusAffiliaterailComCommissionRulesApi` | `statusAffiliaterailComCommissionRulesApiSchema` | `src/models/status-affiliaterail-com-commission-rules-api.ts` |
| `RuleList` | `ruleListSchema` | `src/models/rule-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1RulesById

- **Signature**: `getV1RulesById(request: CommissionRules.GetV1RulesByIdRequest, options?: RequestOptions): ApiPromise<Rule, CommissionRules.GetV1RulesByIdError>`
- **Wire**: `GET /v1/rules/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Rule`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `CommissionRules.GetV1RulesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommissionRules.GetV1RulesByIdRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand` | no |
| `include` | `query` | `include[]` | `Include` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand` | `expandSchema` | `src/models/unions/expand.ts` |
| `Include` | `includeSchema` | `src/models/unions/include.ts` |
| `Rule` | `ruleSchema` | `src/models/rule.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getV1RulesByIdRevisions

- **Signature**: `getV1RulesByIdRevisions(request: CommissionRules.GetV1RulesByIdRevisionsRequest, options?: RequestOptions): ApiPromise<RuleRevisionList, CommissionRules.GetV1RulesByIdRevisionsError>`
- **Wire**: `GET /v1/rules/{id}/revisions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RuleRevisionList`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `CommissionRules.GetV1RulesByIdRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommissionRules.GetV1RulesByIdRevisionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `limit` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuleRevisionList` | `ruleRevisionListSchema` | `src/models/rule-revision-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1Rules

- **Signature**: `postV1Rules(request: CommissionRules.PostV1RulesRequest, options?: RequestOptions): ApiPromise<Rule, CommissionRules.PostV1RulesError>`
- **Wire**: `POST /v1/rules`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Rule`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `CommissionRules.PostV1RulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommissionRules.PostV1RulesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RuleCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuleCreate` | `ruleCreateSchema` | `src/models/rule-create.ts` |
| `Rule` | `ruleSchema` | `src/models/rule.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### postV1RulesById

- **Signature**: `postV1RulesById(request: CommissionRules.PostV1RulesByIdRequest, options?: RequestOptions): ApiPromise<Rule, CommissionRules.PostV1RulesByIdError>`
- **Wire**: `POST /v1/rules/{id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Rule`
- **Error**: `AffiliaterailComError` with `kind: "api"`, an instance of `CommissionRules.PostV1RulesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [422] `Error` · `"error6"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommissionRules.PostV1RulesByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RuleUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuleUpdate` | `ruleUpdateSchema` | `src/models/rule-update.ts` |
| `Rule` | `ruleSchema` | `src/models/rule.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

