# Reference

> Source: [AffiliaterailComClient](src/client.ts)

## ApiKeys

> Source: [ApiKeys](src/resources/api-keys.ts)

<details>
<summary><code>postV1InboundSigning(request: ApiKeys.PostV1InboundSigningRequest, options?: RequestOptions): ApiPromise&lt;InboundSigning, ApiKeys.PostV1InboundSigningError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies to the key making the call. With `required: true`, every later request with this key must carry a valid `Rail-Signature` header: `t=,v1=` where the secret is the full API key string. Five-minute tolerance. `required: false` turns the requirement off; a signature sent voluntarily is always verified either way.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeys.postV1InboundSigning({ body: { required: true } });
  // TODO: Handle 'response' of type InboundSigning
} catch (err) {
  // TODO: Handle 'err' of type ApiKeys.PostV1InboundSigningError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeys.postV1InboundSigning({ body: { required: true } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InboundSigning
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[InboundSigningUpdate](src/models/inbound-signing-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeys.postV1InboundSigning(request)`

- **OnSuccess**: <code>[InboundSigning](src/models/inbound-signing.ts)</code>
- **OnError**: throws <code>[ApiKeys.PostV1InboundSigningError](src/resources/api-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeys.postV1InboundSigning(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InboundSigning, ApiKeys.PostV1InboundSigningError&gt;</code>, with `result.value` of type <code>[InboundSigning](src/models/inbound-signing.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>getV1Applications(request: Applications.GetV1ApplicationsRequest, options?: RequestOptions): ApiPromise&lt;ApplicationList, Applications.GetV1ApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A real object with history: who applied, when, what they answered, who decided and why.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getV1Applications({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type ApplicationList
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetV1ApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getV1Applications({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApplicationList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, group |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>status?</code> | <code>[Status](src/models/status.ts)</code> | - |
| <code>partnerId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getV1Applications(request)`

- **OnSuccess**: <code>[ApplicationList](src/models/application-list.ts)</code>
- **OnError**: throws <code>[Applications.GetV1ApplicationsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getV1Applications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApplicationList, Applications.GetV1ApplicationsError&gt;</code>, with `result.value` of type <code>[ApplicationList](src/models/application-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1ApplicationsById(request: Applications.GetV1ApplicationsByIdRequest, options?: RequestOptions): ApiPromise&lt;Application, Applications.GetV1ApplicationsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getV1ApplicationsById({ id: "app_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetV1ApplicationsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getV1ApplicationsById({ id: "app_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`app_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, group |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getV1ApplicationsById(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.GetV1ApplicationsByIdError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getV1ApplicationsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.GetV1ApplicationsByIdError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1ApplicationsByIdApprove(request: Applications.PostV1ApplicationsByIdApproveRequest, options?: RequestOptions): ApiPromise&lt;Application, Applications.PostV1ApplicationsByIdApproveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The partner becomes active, the reviewer and time are recorded, `application.approved` and `affiliate.confirmed` fire, and the applicant gets the approval email with your overrides and sending domain. Refused when the application was already decided, or when your plan's revenue meter blocks new approvals.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.postV1ApplicationsByIdApprove({
    id: "app_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.PostV1ApplicationsByIdApproveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .postV1ApplicationsByIdApprove({ id: "app_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`app_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.postV1ApplicationsByIdApprove(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.PostV1ApplicationsByIdApproveError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.postV1ApplicationsByIdApprove(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.PostV1ApplicationsByIdApproveError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1ApplicationsByIdReject(request: Applications.PostV1ApplicationsByIdRejectRequest, options?: RequestOptions): ApiPromise&lt;Application, Applications.PostV1ApplicationsByIdRejectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The partner is declined and told why: your `reason` reaches them word for word, and a blank one falls back to the program's default sentence. `application.rejected` fires.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.postV1ApplicationsByIdReject({ id: "app_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Application
} catch (err) {
  // TODO: Handle 'err' of type Applications.PostV1ApplicationsByIdRejectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .postV1ApplicationsByIdReject({ id: "app_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Application
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`app_…`) |
| <code>body?</code> | <code>[ApplicationReject](src/models/application-reject.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.postV1ApplicationsByIdReject(request)`

- **OnSuccess**: <code>[Application](src/models/application.ts)</code>
- **OnError**: throws <code>[Applications.PostV1ApplicationsByIdRejectError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.postV1ApplicationsByIdReject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Application, Applications.PostV1ApplicationsByIdRejectError&gt;</code>, with `result.value` of type <code>[Application](src/models/application.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Balances

> Source: [Balances](src/resources/balances.ts)

<details>
<summary><code>getV1Balances(request: Balances.GetV1BalancesRequest, options?: RequestOptions): ApiPromise&lt;BalanceList, Balances.GetV1BalancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One row per partner per currency: `pending_minor` (earned, inside the hold), `due_minor` (payable now), `paid_minor` (sent). Ordered by partner then currency; the cursor is a balance id.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.balances.getV1Balances({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type BalanceList
} catch (err) {
  // TODO: Handle 'err' of type Balances.GetV1BalancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.balances
  .getV1Balances({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BalanceList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>currency?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.balances.getV1Balances(request)`

- **OnSuccess**: <code>[BalanceList](src/models/balance-list.ts)</code>
- **OnError**: throws <code>[Balances.GetV1BalancesError](src/resources/balances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.balances.getV1Balances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BalanceList, Balances.GetV1BalancesError&gt;</code>, with `result.value` of type <code>[BalanceList](src/models/balance-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1BalancesById(request: Balances.GetV1BalancesByIdRequest, options?: RequestOptions): ApiPromise&lt;Balance, Balances.GetV1BalancesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.balances.getV1BalancesById({ id: "bal_part_7uSyy9FqVLCFWrdPeZaK_USD" });
  // TODO: Handle 'response' of type Balance
} catch (err) {
  // TODO: Handle 'err' of type Balances.GetV1BalancesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.balances
  .getV1BalancesById({ id: "bal_part_7uSyy9FqVLCFWrdPeZaK_USD" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Balance
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.balances.getV1BalancesById(request)`

- **OnSuccess**: <code>[Balance](src/models/balance.ts)</code>
- **OnError**: throws <code>[Balances.GetV1BalancesByIdError](src/resources/balances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.balances.getV1BalancesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Balance, Balances.GetV1BalancesByIdError&gt;</code>, with `result.value` of type <code>[Balance](src/models/balance.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Clicks

> Source: [Clicks](src/resources/clicks.ts)

<details>
<summary><code>getV1Clicks(request: Clicks.GetV1ClicksRequest, options?: RequestOptions): ApiPromise&lt;ClickList, Clicks.GetV1ClicksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clicks.getV1Clicks({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type ClickList
} catch (err) {
  // TODO: Handle 'err' of type Clicks.GetV1ClicksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clicks
  .getV1Clicks({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClickList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, link, referral |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>linkId?</code> | <code>string</code> | - |
| <code>referralId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clicks.getV1Clicks(request)`

- **OnSuccess**: <code>[ClickList](src/models/click-list.ts)</code>
- **OnError**: throws <code>[Clicks.GetV1ClicksError](src/resources/clicks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clicks.getV1Clicks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClickList, Clicks.GetV1ClicksError&gt;</code>, with `result.value` of type <code>[ClickList](src/models/click-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1ClicksById(request: Clicks.GetV1ClicksByIdRequest, options?: RequestOptions): ApiPromise&lt;Click, Clicks.GetV1ClicksByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clicks.getV1ClicksById({ id: "clk_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Click
} catch (err) {
  // TODO: Handle 'err' of type Clicks.GetV1ClicksByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clicks.getV1ClicksById({ id: "clk_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Click
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`clk_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, link, referral |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clicks.getV1ClicksById(request)`

- **OnSuccess**: <code>[Click](src/models/click.ts)</code>
- **OnError**: throws <code>[Clicks.GetV1ClicksByIdError](src/resources/clicks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clicks.getV1ClicksById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Click, Clicks.GetV1ClicksByIdError&gt;</code>, with `result.value` of type <code>[Click](src/models/click.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Clicks(request: Clicks.PostV1ClicksRequest, options?: RequestOptions): ApiPromise&lt;Click, Clicks.PostV1ClicksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Server-side tracking: the same resolution `rail.js` uses (handle first, then custom link values). An unknown value is a 404, not a silent drop. The same `visitor_token` across clicks joins one referral.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clicks.postV1Clicks({
    body: {
      programId: "some example string",
      value: "some example string",
      landingUrl: "https://example.com",
      visitorToken: "some example string",
    },
  });
  // TODO: Handle 'response' of type Click
} catch (err) {
  // TODO: Handle 'err' of type Clicks.PostV1ClicksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clicks
  .postV1Clicks({
    body: {
      programId: "some example string",
      value: "some example string",
      landingUrl: "https://example.com",
      visitorToken: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Click
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ClickCreate](src/models/click-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clicks.postV1Clicks(request)`

- **OnSuccess**: <code>[Click](src/models/click.ts)</code>
- **OnError**: throws <code>[Clicks.PostV1ClicksError](src/resources/clicks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clicks.postV1Clicks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Click, Clicks.PostV1ClicksError&gt;</code>, with `result.value` of type <code>[Click](src/models/click.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CommissionRules

> Source: [CommissionRules](src/resources/commission-rules.ts)

<details>
<summary><code>deleteV1RulesById(request: CommissionRules.DeleteV1RulesByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, CommissionRules.DeleteV1RulesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Commissions it produced keep their `rule_id` for the audit trail.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissionRules.deleteV1RulesById({ id: "flw_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type CommissionRules.DeleteV1RulesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissionRules
  .deleteV1RulesById({ id: "flw_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`flw_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissionRules.deleteV1RulesById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[CommissionRules.DeleteV1RulesByIdError](src/resources/commission-rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissionRules.deleteV1RulesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, CommissionRules.DeleteV1RulesByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Rules(request: CommissionRules.GetV1RulesRequest, options?: RequestOptions): ApiPromise&lt;RuleList, CommissionRules.GetV1RulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ordered by `priority` then specificity (partner beats group beats program-wide). Each rule carries its ordered `branches`; the first matching branch wins, falling back to the rule's own rate.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissionRules.getV1Rules({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type RuleList
} catch (err) {
  // TODO: Handle 'err' of type CommissionRules.GetV1RulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissionRules
  .getV1Rules({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RuleList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: group, partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>status?</code> | <code>[StatusAffiliaterailComCommissionRulesApi](src/models/status-affiliaterail-com-commission-rules-api.ts)</code> | - |
| <code>groupId?</code> | <code>string</code> | - |
| <code>partnerId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissionRules.getV1Rules(request)`

- **OnSuccess**: <code>[RuleList](src/models/rule-list.ts)</code>
- **OnError**: throws <code>[CommissionRules.GetV1RulesError](src/resources/commission-rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissionRules.getV1Rules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RuleList, CommissionRules.GetV1RulesError&gt;</code>, with `result.value` of type <code>[RuleList](src/models/rule-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1RulesById(request: CommissionRules.GetV1RulesByIdRequest, options?: RequestOptions): ApiPromise&lt;Rule, CommissionRules.GetV1RulesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissionRules.getV1RulesById({ id: "flw_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Rule
} catch (err) {
  // TODO: Handle 'err' of type CommissionRules.GetV1RulesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissionRules.getV1RulesById({ id: "flw_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Rule
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`flw_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: group, partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissionRules.getV1RulesById(request)`

- **OnSuccess**: <code>[Rule](src/models/rule.ts)</code>
- **OnError**: throws <code>[CommissionRules.GetV1RulesByIdError](src/resources/commission-rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissionRules.getV1RulesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Rule, CommissionRules.GetV1RulesByIdError&gt;</code>, with `result.value` of type <code>[Rule](src/models/rule.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1RulesByIdRevisions(request: CommissionRules.GetV1RulesByIdRevisionsRequest, options?: RequestOptions): ApiPromise&lt;RuleRevisionList, CommissionRules.GetV1RulesByIdRevisionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every version this rule has been in, newest first. A revision holds the rule as it stood BEFORE one edit, so the revisions plus the live rule are its whole history: `created_at` is the moment that version stopped being true, and the version before it ran until then. A rule nobody has edited has no revisions. Rate changes here are forward-only and are never grandfathered, so this is a record and not an undo.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissionRules.getV1RulesByIdRevisions({
    id: "flw_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type RuleRevisionList
} catch (err) {
  // TODO: Handle 'err' of type CommissionRules.GetV1RulesByIdRevisionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissionRules
  .getV1RulesByIdRevisions({ id: "flw_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RuleRevisionList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`flw_…`) |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissionRules.getV1RulesByIdRevisions(request)`

- **OnSuccess**: <code>[RuleRevisionList](src/models/rule-revision-list.ts)</code>
- **OnError**: throws <code>[CommissionRules.GetV1RulesByIdRevisionsError](src/resources/commission-rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissionRules.getV1RulesByIdRevisions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RuleRevisionList, CommissionRules.GetV1RulesByIdRevisionsError&gt;</code>, with `result.value` of type <code>[RuleRevisionList](src/models/rule-revision-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Rules(request: CommissionRules.PostV1RulesRequest, options?: RequestOptions): ApiPromise&lt;Rule, CommissionRules.PostV1RulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Counts against the plan's commission-rule quota. Scope to a group or a partner, not both.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissionRules.postV1Rules({
    body: { programId: "some example string", name: "some example string" },
  });
  // TODO: Handle 'response' of type Rule
} catch (err) {
  // TODO: Handle 'err' of type CommissionRules.PostV1RulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissionRules
  .postV1Rules({ body: { programId: "some example string", name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Rule
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[RuleCreate](src/models/rule-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissionRules.postV1Rules(request)`

- **OnSuccess**: <code>[Rule](src/models/rule.ts)</code>
- **OnError**: throws <code>[CommissionRules.PostV1RulesError](src/resources/commission-rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissionRules.postV1Rules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Rule, CommissionRules.PostV1RulesError&gt;</code>, with `result.value` of type <code>[Rule](src/models/rule.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1RulesById(request: CommissionRules.PostV1RulesByIdRequest, options?: RequestOptions): ApiPromise&lt;Rule, CommissionRules.PostV1RulesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send the whole rule. `branches` replaces the list: branches with an `id` are kept (and the commissions citing them keep pointing at them), the rest are created, omitted ones are deleted.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissionRules.postV1RulesById({ id: "flw_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Rule
} catch (err) {
  // TODO: Handle 'err' of type CommissionRules.PostV1RulesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissionRules
  .postV1RulesById({ id: "flw_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Rule
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`flw_…`) |
| <code>body</code> | <code>[RuleUpdate](src/models/rule-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissionRules.postV1RulesById(request)`

- **OnSuccess**: <code>[Rule](src/models/rule.ts)</code>
- **OnError**: throws <code>[CommissionRules.PostV1RulesByIdError](src/resources/commission-rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissionRules.postV1RulesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Rule, CommissionRules.PostV1RulesByIdError&gt;</code>, with `result.value` of type <code>[Rule](src/models/rule.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Commissions

> Source: [Commissions](src/resources/commissions.ts)

<details>
<summary><code>getV1Commissions(request: Commissions.GetV1CommissionsRequest, options?: RequestOptions): ApiPromise&lt;CommissionList, Commissions.GetV1CommissionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every commission says which rule and which branch produced it.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissions.getV1Commissions({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type CommissionList
} catch (err) {
  // TODO: Handle 'err' of type Commissions.GetV1CommissionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissions
  .getV1Commissions({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CommissionList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, customer, sale, payout, rule |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusAffiliaterailComCommissionsApi](src/models/status-affiliaterail-com-commissions-api.ts)</code> | - |
| <code>saleId?</code> | <code>string</code> | - |
| <code>payoutId?</code> | <code>string</code> | - |
| <code>kind?</code> | <code>[Kind](src/models/kind.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissions.getV1Commissions(request)`

- **OnSuccess**: <code>[CommissionList](src/models/commission-list.ts)</code>
- **OnError**: throws <code>[Commissions.GetV1CommissionsError](src/resources/commissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissions.getV1Commissions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CommissionList, Commissions.GetV1CommissionsError&gt;</code>, with `result.value` of type <code>[CommissionList](src/models/commission-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1CommissionsById(request: Commissions.GetV1CommissionsByIdRequest, options?: RequestOptions): ApiPromise&lt;Commission, Commissions.GetV1CommissionsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissions.getV1CommissionsById({ id: "com_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Commission
} catch (err) {
  // TODO: Handle 'err' of type Commissions.GetV1CommissionsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissions
  .getV1CommissionsById({ id: "com_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Commission
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`com_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, customer, sale, payout, rule |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissions.getV1CommissionsById(request)`

- **OnSuccess**: <code>[Commission](src/models/commission.ts)</code>
- **OnError**: throws <code>[Commissions.GetV1CommissionsByIdError](src/resources/commissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissions.getV1CommissionsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Commission, Commissions.GetV1CommissionsByIdError&gt;</code>, with `result.value` of type <code>[Commission](src/models/commission.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1CommissionsMaturing(request: Commissions.GetV1CommissionsMaturingRequest, options?: RequestOptions): ApiPromise&lt;MaturingCommissionList, Commissions.GetV1CommissionsMaturingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Commissions whose `mature_at` falls inside the inclusive range, oldest first, straight off the maturity index. This answers the most common partner question, when am I paid: `approved` commissions become payable at `mature_at`; `pending` ones still need approval first, so filter by `status` when you only want the certain money. Amounts are integer minor units with their currency, as everywhere.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissions.getV1CommissionsMaturing({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    from: "some example string",
    to: "some example string",
    limit: "25",
  });
  // TODO: Handle 'response' of type MaturingCommissionList
} catch (err) {
  // TODO: Handle 'err' of type Commissions.GetV1CommissionsMaturingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissions
  .getV1CommissionsMaturing({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    from: "some example string",
    to: "some example string",
    limit: "25",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MaturingCommissionList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>from</code> | <code>string</code> | ISO-8601, inclusive. Required. |
| <code>to</code> | <code>string</code> | ISO-8601, inclusive. Required. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, customer, sale, payout, rule |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusGetV1CommissionsMaturing](src/models/status-get-v1-commissions-maturing.ts)</code> | Default: both |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissions.getV1CommissionsMaturing(request)`

- **OnSuccess**: <code>[MaturingCommissionList](src/models/maturing-commission-list.ts)</code>
- **OnError**: throws <code>[Commissions.GetV1CommissionsMaturingError](src/resources/commissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissions.getV1CommissionsMaturing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MaturingCommissionList, Commissions.GetV1CommissionsMaturingError&gt;</code>, with `result.value` of type <code>[MaturingCommissionList](src/models/maturing-commission-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Commissions(request: Commissions.PostV1CommissionsRequest, options?: RequestOptions): ApiPromise&lt;Commission, Commissions.PostV1CommissionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A commission the engine did not produce: a bonus, or a missed referral attached to a sale. Approved on creation, held for the program's holding period, audited with your reason.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissions.postV1Commissions({
    body: {
      programId: "some example string",
      partnerId: "some example string",
      amountMinor: 1,
      reason: "some example string",
    },
  });
  // TODO: Handle 'response' of type Commission
} catch (err) {
  // TODO: Handle 'err' of type Commissions.PostV1CommissionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissions
  .postV1Commissions({
    body: {
      programId: "some example string",
      partnerId: "some example string",
      amountMinor: 1,
      reason: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Commission
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CommissionCreate](src/models/commission-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissions.postV1Commissions(request)`

- **OnSuccess**: <code>[Commission](src/models/commission.ts)</code>
- **OnError**: throws <code>[Commissions.PostV1CommissionsError](src/resources/commissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissions.postV1Commissions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Commission, Commissions.PostV1CommissionsError&gt;</code>, with `result.value` of type <code>[Commission](src/models/commission.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1CommissionsByIdApprove(request: Commissions.PostV1CommissionsByIdApproveRequest, options?: RequestOptions): ApiPromise&lt;Commission, Commissions.PostV1CommissionsByIdApproveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

`pending` -> `approved`, or straight to `due` when the holding period has already run. Anything else is refused with the reason.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissions.postV1CommissionsByIdApprove({ id: "com_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Commission
} catch (err) {
  // TODO: Handle 'err' of type Commissions.PostV1CommissionsByIdApproveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissions
  .postV1CommissionsByIdApprove({ id: "com_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Commission
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`com_…`) |
| <code>body?</code> | <code>[CommissionDecision](src/models/commission-decision.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissions.postV1CommissionsByIdApprove(request)`

- **OnSuccess**: <code>[Commission](src/models/commission.ts)</code>
- **OnError**: throws <code>[Commissions.PostV1CommissionsByIdApproveError](src/resources/commissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissions.postV1CommissionsByIdApprove(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Commission, Commissions.PostV1CommissionsByIdApproveError&gt;</code>, with `result.value` of type <code>[Commission](src/models/commission.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1CommissionsByIdReject(request: Commissions.PostV1CommissionsByIdRejectRequest, options?: RequestOptions): ApiPromise&lt;Commission, Commissions.PostV1CommissionsByIdRejectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unpaid only. The reason is required and lands in the audit log and the partner's view.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.commissions.postV1CommissionsByIdReject({
    id: "com_7uSyy9FqVLCFWrdPeZaK",
    body: { reason: "some example string" },
  });
  // TODO: Handle 'response' of type Commission
} catch (err) {
  // TODO: Handle 'err' of type Commissions.PostV1CommissionsByIdRejectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commissions
  .postV1CommissionsByIdReject({ id: "com_7uSyy9FqVLCFWrdPeZaK", body: { reason: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Commission
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`com_…`) |
| <code>body</code> | <code>[CommissionReject](src/models/commission-reject.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commissions.postV1CommissionsByIdReject(request)`

- **OnSuccess**: <code>[Commission](src/models/commission.ts)</code>
- **OnError**: throws <code>[Commissions.PostV1CommissionsByIdRejectError](src/resources/commissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commissions.postV1CommissionsByIdReject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Commission, Commissions.PostV1CommissionsByIdRejectError&gt;</code>, with `result.value` of type <code>[Commission](src/models/commission.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Coupons

> Source: [Coupons](src/resources/coupons.ts)

<details>
<summary><code>deleteV1CouponsById(request: Coupons.DeleteV1CouponsByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Coupons.DeleteV1CouponsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coupons.deleteV1CouponsById({ id: "cpn_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Coupons.DeleteV1CouponsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coupons.deleteV1CouponsById({ id: "cpn_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`cpn_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coupons.deleteV1CouponsById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Coupons.DeleteV1CouponsByIdError](src/resources/coupons.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coupons.deleteV1CouponsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Coupons.DeleteV1CouponsByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Coupons(request: Coupons.GetV1CouponsRequest, options?: RequestOptions): ApiPromise&lt;CouponList, Coupons.GetV1CouponsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Coupon codes are created by you in your payment processor and registered here so a checkout that used one is attributed to the partner.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coupons.getV1Coupons({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type CouponList
} catch (err) {
  // TODO: Handle 'err' of type Coupons.GetV1CouponsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coupons
  .getV1Coupons({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CouponList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, group |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats |
| <code>partnerId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coupons.getV1Coupons(request)`

- **OnSuccess**: <code>[CouponList](src/models/coupon-list.ts)</code>
- **OnError**: throws <code>[Coupons.GetV1CouponsError](src/resources/coupons.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coupons.getV1Coupons(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CouponList, Coupons.GetV1CouponsError&gt;</code>, with `result.value` of type <code>[CouponList](src/models/coupon-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1CouponsById(request: Coupons.GetV1CouponsByIdRequest, options?: RequestOptions): ApiPromise&lt;Coupon, Coupons.GetV1CouponsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coupons.getV1CouponsById({ id: "cpn_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Coupon
} catch (err) {
  // TODO: Handle 'err' of type Coupons.GetV1CouponsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coupons.getV1CouponsById({ id: "cpn_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Coupon
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`cpn_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, group |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coupons.getV1CouponsById(request)`

- **OnSuccess**: <code>[Coupon](src/models/coupon.ts)</code>
- **OnError**: throws <code>[Coupons.GetV1CouponsByIdError](src/resources/coupons.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coupons.getV1CouponsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Coupon, Coupons.GetV1CouponsByIdError&gt;</code>, with `result.value` of type <code>[Coupon](src/models/coupon.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Coupons(request: Coupons.PostV1CouponsRequest, options?: RequestOptions): ApiPromise&lt;Coupon, Coupons.PostV1CouponsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coupons.postV1Coupons({
    body: { programId: "some example string", code: "some example string" },
  });
  // TODO: Handle 'response' of type Coupon
} catch (err) {
  // TODO: Handle 'err' of type Coupons.PostV1CouponsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coupons
  .postV1Coupons({ body: { programId: "some example string", code: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Coupon
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CouponCreate](src/models/coupon-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coupons.postV1Coupons(request)`

- **OnSuccess**: <code>[Coupon](src/models/coupon.ts)</code>
- **OnError**: throws <code>[Coupons.PostV1CouponsError](src/resources/coupons.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coupons.postV1Coupons(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Coupon, Coupons.PostV1CouponsError&gt;</code>, with `result.value` of type <code>[Coupon](src/models/coupon.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1CouponsById(request: Coupons.PostV1CouponsByIdRequest, options?: RequestOptions): ApiPromise&lt;Coupon, Coupons.PostV1CouponsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coupons.postV1CouponsById({ id: "cpn_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Coupon
} catch (err) {
  // TODO: Handle 'err' of type Coupons.PostV1CouponsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coupons
  .postV1CouponsById({ id: "cpn_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Coupon
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`cpn_…`) |
| <code>body</code> | <code>[CouponUpdate](src/models/coupon-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coupons.postV1CouponsById(request)`

- **OnSuccess**: <code>[Coupon](src/models/coupon.ts)</code>
- **OnError**: throws <code>[Coupons.PostV1CouponsByIdError](src/resources/coupons.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coupons.postV1CouponsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Coupon, Coupons.PostV1CouponsByIdError&gt;</code>, with `result.value` of type <code>[Coupon](src/models/coupon.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Customers

> Source: [Customers](src/resources/customers.ts)

<details>
<summary><code>deleteV1CustomersById(request: Customers.DeleteV1CustomersByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Customers.DeleteV1CustomersByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Refused once the customer has sales: money that moved stays on the ledger.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.deleteV1CustomersById({ id: "cus_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Customers.DeleteV1CustomersByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers.deleteV1CustomersById({ id: "cus_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`cus_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.deleteV1CustomersById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Customers.DeleteV1CustomersByIdError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.deleteV1CustomersById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Customers.DeleteV1CustomersByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Customers(request: Customers.GetV1CustomersRequest, options?: RequestOptions): ApiPromise&lt;CustomerList, Customers.GetV1CustomersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Six explicit statuses, `refunded` included. The envelope is the same flat `{ data, has_more, total_count }` as every other list.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.getV1Customers({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type CustomerList
} catch (err) {
  // TODO: Handle 'err' of type Customers.GetV1CustomersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers
  .getV1Customers({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomerList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, referral, link |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusRefunded](src/models/status-refunded.ts)</code> | - |
| <code>email?</code> | <code>string</code> | - |
| <code>externalCustomerId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.getV1Customers(request)`

- **OnSuccess**: <code>[CustomerList](src/models/customer-list.ts)</code>
- **OnError**: throws <code>[Customers.GetV1CustomersError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.getV1Customers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomerList, Customers.GetV1CustomersError&gt;</code>, with `result.value` of type <code>[CustomerList](src/models/customer-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1CustomersById(request: Customers.GetV1CustomersByIdRequest, options?: RequestOptions): ApiPromise&lt;Customer, Customers.GetV1CustomersByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.getV1CustomersById({ id: "cus_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Customer
} catch (err) {
  // TODO: Handle 'err' of type Customers.GetV1CustomersByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers.getV1CustomersById({ id: "cus_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Customer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`cus_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, referral, link |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.getV1CustomersById(request)`

- **OnSuccess**: <code>[Customer](src/models/customer.ts)</code>
- **OnError**: throws <code>[Customers.GetV1CustomersByIdError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.getV1CustomersById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Customer, Customers.GetV1CustomersByIdError&gt;</code>, with `result.value` of type <code>[Customer](src/models/customer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Customers(request: Customers.PostV1CustomersRequest, options?: RequestOptions): ApiPromise&lt;Customer, Customers.PostV1CustomersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Through a click (`click_id`, the referral's identity carries over and the partner is whoever owns it) or directly to a partner (`partner_id`, recorded as `tracked_by: api`). Set `external_customer_id` so charges you send later match.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.postV1Customers({ body: { programId: "some example string" } });
  // TODO: Handle 'response' of type Customer
} catch (err) {
  // TODO: Handle 'err' of type Customers.PostV1CustomersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers
  .postV1Customers({ body: { programId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Customer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CustomerCreate](src/models/customer-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.postV1Customers(request)`

- **OnSuccess**: <code>[Customer](src/models/customer.ts)</code>
- **OnError**: throws <code>[Customers.PostV1CustomersError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.postV1Customers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Customer, Customers.PostV1CustomersError&gt;</code>, with `result.value` of type <code>[Customer](src/models/customer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1CustomersById(request: Customers.PostV1CustomersByIdRequest, options?: RequestOptions): ApiPromise&lt;Customer, Customers.PostV1CustomersByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

`partner_id` reassigns the customer; the change is recorded as manual attribution and shown to both partners.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.postV1CustomersById({ id: "cus_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Customer
} catch (err) {
  // TODO: Handle 'err' of type Customers.PostV1CustomersByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers
  .postV1CustomersById({ id: "cus_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Customer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`cus_…`) |
| <code>body</code> | <code>[CustomerUpdate](src/models/customer-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.postV1CustomersById(request)`

- **OnSuccess**: <code>[Customer](src/models/customer.ts)</code>
- **OnError**: throws <code>[Customers.PostV1CustomersByIdError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.postV1CustomersById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Customer, Customers.PostV1CustomersByIdError&gt;</code>, with `result.value` of type <code>[Customer](src/models/customer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Groups

> Source: [Groups](src/resources/groups.ts)

<details>
<summary><code>deleteV1GroupsById(request: Groups.DeleteV1GroupsByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Groups.DeleteV1GroupsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partners in it are left without a group; commission rules scoped to it are deleted with it. The default group cannot be deleted.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.deleteV1GroupsById({ id: "grp_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Groups.DeleteV1GroupsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.deleteV1GroupsById({ id: "grp_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`grp_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.deleteV1GroupsById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Groups.DeleteV1GroupsByIdError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.deleteV1GroupsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Groups.DeleteV1GroupsByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Groups(request: Groups.GetV1GroupsRequest, options?: RequestOptions): ApiPromise&lt;GroupList, Groups.GetV1GroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A group is the commission and approval axis: commission rules scope to it. Presentation and tags are separate, so one group never has to carry seven concerns.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.getV1Groups({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type GroupList
} catch (err) {
  // TODO: Handle 'err' of type Groups.GetV1GroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .getV1Groups({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.getV1Groups(request)`

- **OnSuccess**: <code>[GroupList](src/models/group-list.ts)</code>
- **OnError**: throws <code>[Groups.GetV1GroupsError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.getV1Groups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupList, Groups.GetV1GroupsError&gt;</code>, with `result.value` of type <code>[GroupList](src/models/group-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1GroupsById(request: Groups.GetV1GroupsByIdRequest, options?: RequestOptions): ApiPromise&lt;Group, Groups.GetV1GroupsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.getV1GroupsById({ id: "grp_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Group
} catch (err) {
  // TODO: Handle 'err' of type Groups.GetV1GroupsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.getV1GroupsById({ id: "grp_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Group
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`grp_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.getV1GroupsById(request)`

- **OnSuccess**: <code>[Group](src/models/group.ts)</code>
- **OnError**: throws <code>[Groups.GetV1GroupsByIdError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.getV1GroupsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Group, Groups.GetV1GroupsByIdError&gt;</code>, with `result.value` of type <code>[Group](src/models/group.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Groups(request: Groups.PostV1GroupsRequest, options?: RequestOptions): ApiPromise&lt;Group, Groups.PostV1GroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.postV1Groups({
    body: { programId: "some example string", name: "some example string" },
  });
  // TODO: Handle 'response' of type Group
} catch (err) {
  // TODO: Handle 'err' of type Groups.PostV1GroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .postV1Groups({ body: { programId: "some example string", name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Group
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GroupCreate](src/models/group-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.postV1Groups(request)`

- **OnSuccess**: <code>[Group](src/models/group.ts)</code>
- **OnError**: throws <code>[Groups.PostV1GroupsError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.postV1Groups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Group, Groups.PostV1GroupsError&gt;</code>, with `result.value` of type <code>[Group](src/models/group.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1GroupsById(request: Groups.PostV1GroupsByIdRequest, options?: RequestOptions): ApiPromise&lt;Group, Groups.PostV1GroupsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

`is_default: true` makes this the group new partners land in and clears the flag on the previous default.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.postV1GroupsById({ id: "grp_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Group
} catch (err) {
  // TODO: Handle 'err' of type Groups.PostV1GroupsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .postV1GroupsById({ id: "grp_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Group
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`grp_…`) |
| <code>body</code> | <code>[GroupUpdate](src/models/group-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.postV1GroupsById(request)`

- **OnSuccess**: <code>[Group](src/models/group.ts)</code>
- **OnError**: throws <code>[Groups.PostV1GroupsByIdError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.postV1GroupsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Group, Groups.PostV1GroupsByIdError&gt;</code>, with `result.value` of type <code>[Group](src/models/group.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Links

> Source: [Links](src/resources/links.ts)

<details>
<summary><code>deleteV1LinksById(request: Links.DeleteV1LinksByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Links.DeleteV1LinksByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The link stops being listed and cannot be retrieved again. The URL itself keeps redirecting for anyone still holding it, and its click history stays grouped under it, because deleting a link a partner has already published would break a promise they made to their own audience.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.deleteV1LinksById({ id: "lnk_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Links.DeleteV1LinksByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links.deleteV1LinksById({ id: "lnk_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`lnk_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.deleteV1LinksById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Links.DeleteV1LinksByIdError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.deleteV1LinksById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Links.DeleteV1LinksByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Links(request: Links.GetV1LinksRequest, options?: RequestOptions): ApiPromise&lt;LinkList, Links.GetV1LinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.getV1Links({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type LinkList
} catch (err) {
  // TODO: Handle 'err' of type Links.GetV1LinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links
  .getV1Links({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LinkList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats |
| <code>partnerId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.getV1Links(request)`

- **OnSuccess**: <code>[LinkList](src/models/link-list.ts)</code>
- **OnError**: throws <code>[Links.GetV1LinksError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.getV1Links(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LinkList, Links.GetV1LinksError&gt;</code>, with `result.value` of type <code>[LinkList](src/models/link-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1LinksById(request: Links.GetV1LinksByIdRequest, options?: RequestOptions): ApiPromise&lt;Link, Links.GetV1LinksByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.getV1LinksById({ id: "lnk_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Link
} catch (err) {
  // TODO: Handle 'err' of type Links.GetV1LinksByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links.getV1LinksById({ id: "lnk_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Link
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`lnk_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.getV1LinksById(request)`

- **OnSuccess**: <code>[Link](src/models/link.ts)</code>
- **OnError**: throws <code>[Links.GetV1LinksByIdError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.getV1LinksById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Link, Links.GetV1LinksByIdError&gt;</code>, with `result.value` of type <code>[Link](src/models/link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Links(request: Links.PostV1LinksRequest, options?: RequestOptions): ApiPromise&lt;Link, Links.PostV1LinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A destination plus a tracking value. The value defaults to the partner's handle; a custom value must be unique in the program.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.postV1Links({
    body: {
      programId: "some example string",
      partnerId: "some example string",
      destinationUrl: "https://example.com",
    },
  });
  // TODO: Handle 'response' of type Link
} catch (err) {
  // TODO: Handle 'err' of type Links.PostV1LinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links
  .postV1Links({
    body: {
      programId: "some example string",
      partnerId: "some example string",
      destinationUrl: "https://example.com",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Link
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[LinkCreate](src/models/link-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.postV1Links(request)`

- **OnSuccess**: <code>[Link](src/models/link.ts)</code>
- **OnError**: throws <code>[Links.PostV1LinksError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.postV1Links(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Link, Links.PostV1LinksError&gt;</code>, with `result.value` of type <code>[Link](src/models/link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1LinksById(request: Links.PostV1LinksByIdRequest, options?: RequestOptions): ApiPromise&lt;Link, Links.PostV1LinksByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changing the destination never rewrites the tracking value: published links keep working.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.postV1LinksById({ id: "lnk_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Link
} catch (err) {
  // TODO: Handle 'err' of type Links.PostV1LinksByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links.postV1LinksById({ id: "lnk_7uSyy9FqVLCFWrdPeZaK", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Link
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`lnk_…`) |
| <code>body</code> | <code>[LinkUpdate](src/models/link-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.postV1LinksById(request)`

- **OnSuccess**: <code>[Link](src/models/link.ts)</code>
- **OnError**: throws <code>[Links.PostV1LinksByIdError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.postV1LinksById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Link, Links.PostV1LinksByIdError&gt;</code>, with `result.value` of type <code>[Link](src/models/link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Messaging

> Source: [Messaging](src/resources/messaging.ts)

<details>
<summary><code>getV1Campaigns(request: Messaging.GetV1CampaignsRequest, options?: RequestOptions): ApiPromise&lt;CampaignList, Messaging.GetV1CampaignsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Newest first, with delivery stats. Drafts are composed in the dashboard.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.getV1Campaigns({ programId: "some example string" });
  // TODO: Handle 'response' of type CampaignList
} catch (err) {
  // TODO: Handle 'err' of type Messaging.GetV1CampaignsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging.getV1Campaigns({ programId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.getV1Campaigns(request)`

- **OnSuccess**: <code>[CampaignList](src/models/campaign-list.ts)</code>
- **OnError**: throws <code>[Messaging.GetV1CampaignsError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.getV1Campaigns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignList, Messaging.GetV1CampaignsError&gt;</code>, with `result.value` of type <code>[CampaignList](src/models/campaign-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1CampaignsById(request: Messaging.GetV1CampaignsByIdRequest, options?: RequestOptions): ApiPromise&lt;Campaign, Messaging.GetV1CampaignsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.getV1CampaignsById({
    id: "some example string",
    programId: "some example string",
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Messaging.GetV1CampaignsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .getV1CampaignsById({ id: "some example string", programId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>programId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.getV1CampaignsById(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Messaging.GetV1CampaignsByIdError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.getV1CampaignsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Messaging.GetV1CampaignsByIdError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Sequences(request: Messaging.GetV1SequencesRequest, options?: RequestOptions): ApiPromise&lt;SequenceList, Messaging.GetV1SequencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every sequence with its trigger, step count and enrolment counts.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.getV1Sequences({ programId: "some example string" });
  // TODO: Handle 'response' of type SequenceList
} catch (err) {
  // TODO: Handle 'err' of type Messaging.GetV1SequencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging.getV1Sequences({ programId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SequenceList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.getV1Sequences(request)`

- **OnSuccess**: <code>[SequenceList](src/models/sequence-list.ts)</code>
- **OnError**: throws <code>[Messaging.GetV1SequencesError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.getV1Sequences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SequenceList, Messaging.GetV1SequencesError&gt;</code>, with `result.value` of type <code>[SequenceList](src/models/sequence-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1CampaignsByIdSend(request: Messaging.PostV1CampaignsByIdSendRequest, options?: RequestOptions): ApiPromise&lt;Campaign, Messaging.PostV1CampaignsByIdSendError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a draft or paused campaign now, to the audience saved on it: the audience is queued atomically and the sender runs exactly as the dashboard's Send button. Refused when nobody matches the audience or the campaign is not sendable from its current state.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.postV1CampaignsByIdSend({
    id: "some example string",
    body: { programId: "some example string" },
  });
  // TODO: Handle 'response' of type Campaign
} catch (err) {
  // TODO: Handle 'err' of type Messaging.PostV1CampaignsByIdSendError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .postV1CampaignsByIdSend({ id: "some example string", body: { programId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Campaign
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>body</code> | <code>[CampaignSend](src/models/campaign-send.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.postV1CampaignsByIdSend(request)`

- **OnSuccess**: <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: throws <code>[Messaging.PostV1CampaignsByIdSendError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.postV1CampaignsByIdSend(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Campaign, Messaging.PostV1CampaignsByIdSendError&gt;</code>, with `result.value` of type <code>[Campaign](src/models/campaign.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1SequencesByIdPause(request: Messaging.PostV1SequencesByIdPauseRequest, options?: RequestOptions): ApiPromise&lt;Sequence, Messaging.PostV1SequencesByIdPauseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Nobody is dropped: a paused sequence advances nobody, and resuming carries each partner on from the step they were on.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.postV1SequencesByIdPause({
    id: "some example string",
    body: { programId: "some example string" },
  });
  // TODO: Handle 'response' of type Sequence
} catch (err) {
  // TODO: Handle 'err' of type Messaging.PostV1SequencesByIdPauseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .postV1SequencesByIdPause({ id: "some example string", body: { programId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Sequence
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>body</code> | <code>[SequenceAction](src/models/sequence-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.postV1SequencesByIdPause(request)`

- **OnSuccess**: <code>[Sequence](src/models/sequence.ts)</code>
- **OnError**: throws <code>[Messaging.PostV1SequencesByIdPauseError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.postV1SequencesByIdPause(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Sequence, Messaging.PostV1SequencesByIdPauseError&gt;</code>, with `result.value` of type <code>[Sequence](src/models/sequence.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1SequencesByIdResume(request: Messaging.PostV1SequencesByIdResumeRequest, options?: RequestOptions): ApiPromise&lt;Sequence, Messaging.PostV1SequencesByIdResumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Turns a paused sequence back on. Each enrolled partner carries on from the step they were on.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.postV1SequencesByIdResume({
    id: "some example string",
    body: { programId: "some example string" },
  });
  // TODO: Handle 'response' of type Sequence
} catch (err) {
  // TODO: Handle 'err' of type Messaging.PostV1SequencesByIdResumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .postV1SequencesByIdResume({ id: "some example string", body: { programId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Sequence
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>body</code> | <code>[SequenceResume](src/models/sequence-resume.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.postV1SequencesByIdResume(request)`

- **OnSuccess**: <code>[Sequence](src/models/sequence.ts)</code>
- **OnError**: throws <code>[Messaging.PostV1SequencesByIdResumeError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.postV1SequencesByIdResume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Sequence, Messaging.PostV1SequencesByIdResumeError&gt;</code>, with `result.value` of type <code>[Sequence](src/models/sequence.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Partners

> Source: [Partners](src/resources/partners.ts)

<details>
<summary><code>deleteV1PartnersById(request: Partners.DeleteV1PartnersByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Partners.DeleteV1PartnersByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the partner and everything attributed to them: links, referrals, customers, commissions, payouts. Not reversible.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.partners.deleteV1PartnersById({ id: "part_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Partners.DeleteV1PartnersByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partners.deleteV1PartnersById({ id: "part_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`part_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partners.deleteV1PartnersById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Partners.DeleteV1PartnersByIdError](src/resources/partners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partners.deleteV1PartnersById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Partners.DeleteV1PartnersByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Partners(request: Partners.GetV1PartnersRequest, options?: RequestOptions): ApiPromise&lt;PartnerList, Partners.GetV1PartnersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.partners.getV1Partners({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type PartnerList
} catch (err) {
  // TODO: Handle 'err' of type Partners.GetV1PartnersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partners
  .getV1Partners({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PartnerList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: group |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats, tags |
| <code>status?</code> | <code>[StatusPending](src/models/status-pending.ts)</code> | - |
| <code>groupId?</code> | <code>string</code> | - |
| <code>email?</code> | <code>string</code> | - |
| <code>handle?</code> | <code>string</code> | - |
| <code>search?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partners.getV1Partners(request)`

- **OnSuccess**: <code>[PartnerList](src/models/partner-list.ts)</code>
- **OnError**: throws <code>[Partners.GetV1PartnersError](src/resources/partners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partners.getV1Partners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PartnerList, Partners.GetV1PartnersError&gt;</code>, with `result.value` of type <code>[PartnerList](src/models/partner-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1PartnersById(request: Partners.GetV1PartnersByIdRequest, options?: RequestOptions): ApiPromise&lt;Partner, Partners.GetV1PartnersByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.partners.getV1PartnersById({ id: "part_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Partner
} catch (err) {
  // TODO: Handle 'err' of type Partners.GetV1PartnersByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partners.getV1PartnersById({ id: "part_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Partner
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`part_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: group |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Extras to include: stats, tags |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partners.getV1PartnersById(request)`

- **OnSuccess**: <code>[Partner](src/models/partner.ts)</code>
- **OnError**: throws <code>[Partners.GetV1PartnersByIdError](src/resources/partners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partners.getV1PartnersById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Partner, Partners.GetV1PartnersByIdError&gt;</code>, with `result.value` of type <code>[Partner](src/models/partner.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Partners(request: Partners.PostV1PartnersRequest, options?: RequestOptions): ApiPromise&lt;Partner, Partners.PostV1PartnersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a partner directly (`status: active`) or into the review queue (`status: pending`). The handle is derived from the email when omitted. A duplicate answers 409 WITH the existing partner under `existing`, so you can connect it to your system without a second lookup.

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.partners.postV1Partners({
    body: { programId: "some example string", email: "user@example.com" },
  });
  // TODO: Handle 'response' of type Partner
} catch (err) {
  // TODO: Handle 'err' of type Partners.PostV1PartnersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partners
  .postV1Partners({ body: { programId: "some example string", email: "user@example.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Partner
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[PartnerCreate](src/models/partner-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partners.postV1Partners(request)`

- **OnSuccess**: <code>[Partner](src/models/partner.ts)</code>
- **OnError**: throws <code>[Partners.PostV1PartnersError](src/resources/partners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partners.postV1Partners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Partner, Partners.PostV1PartnersError&gt;</code>, with `result.value` of type <code>[Partner](src/models/partner.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1PartnersById(request: Partners.PostV1PartnersByIdRequest, options?: RequestOptions): ApiPromise&lt;Partner, Partners.PostV1PartnersByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.partners.postV1PartnersById({ id: "part_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Partner
} catch (err) {
  // TODO: Handle 'err' of type Partners.PostV1PartnersByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partners
  .postV1PartnersById({ id: "part_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Partner
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`part_…`) |
| <code>body</code> | <code>[PartnerUpdate](src/models/partner-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partners.postV1PartnersById(request)`

- **OnSuccess**: <code>[Partner](src/models/partner.ts)</code>
- **OnError**: throws <code>[Partners.PostV1PartnersByIdError](src/resources/partners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partners.postV1PartnersById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Partner, Partners.PostV1PartnersByIdError&gt;</code>, with `result.value` of type <code>[Partner](src/models/partner.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1PartnersByIdSso(request: Partners.PostV1PartnersByIdSsoRequest, options?: RequestOptions): ApiPromise&lt;MagicLink, Partners.PostV1PartnersByIdSsoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A single-use magic link that signs the partner straight into their portal. Fifteen-minute life. Drop it into your own emails or app. Needs the umbrella `write` scope: a sign-in link is a session on the partner's portal, not a partner record, so no narrower scope hands one out.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.partners.postV1PartnersByIdSso({ id: "part_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type MagicLink
} catch (err) {
  // TODO: Handle 'err' of type Partners.PostV1PartnersByIdSsoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partners.postV1PartnersByIdSso({ id: "part_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MagicLink
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`part_…`) |
| <code>body?</code> | <code>[V1PartnersSsoRequest](src/models/v1-partners-sso-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partners.postV1PartnersByIdSso(request)`

- **OnSuccess**: <code>[MagicLink](src/models/magic-link.ts)</code>
- **OnError**: throws <code>[Partners.PostV1PartnersByIdSsoError](src/resources/partners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partners.postV1PartnersByIdSso(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MagicLink, Partners.PostV1PartnersByIdSsoError&gt;</code>, with `result.value` of type <code>[MagicLink](src/models/magic-link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PayoutBatches

> Source: [PayoutBatches](src/resources/payout-batches.ts)

<details>
<summary><code>getV1PayoutBatches(request: PayoutBatches.GetV1PayoutBatchesRequest, options?: RequestOptions): ApiPromise&lt;PayoutBatchList, PayoutBatches.GetV1PayoutBatchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payoutBatches.getV1PayoutBatches({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type PayoutBatchList
} catch (err) {
  // TODO: Handle 'err' of type PayoutBatches.GetV1PayoutBatchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payoutBatches
  .getV1PayoutBatches({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutBatchList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payoutBatches.getV1PayoutBatches(request)`

- **OnSuccess**: <code>[PayoutBatchList](src/models/payout-batch-list.ts)</code>
- **OnError**: throws <code>[PayoutBatches.GetV1PayoutBatchesError](src/resources/payout-batches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payoutBatches.getV1PayoutBatches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutBatchList, PayoutBatches.GetV1PayoutBatchesError&gt;</code>, with `result.value` of type <code>[PayoutBatchList](src/models/payout-batch-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1PayoutBatchesById(request: PayoutBatches.GetV1PayoutBatchesByIdRequest, options?: RequestOptions): ApiPromise&lt;PayoutBatch, PayoutBatches.GetV1PayoutBatchesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The payouts inside it are `GET /v1/payouts?batch_id=…`.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payoutBatches.getV1PayoutBatchesById({ id: "batch_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type PayoutBatch
} catch (err) {
  // TODO: Handle 'err' of type PayoutBatches.GetV1PayoutBatchesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payoutBatches
  .getV1PayoutBatchesById({ id: "batch_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutBatch
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`batch_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payoutBatches.getV1PayoutBatchesById(request)`

- **OnSuccess**: <code>[PayoutBatch](src/models/payout-batch.ts)</code>
- **OnError**: throws <code>[PayoutBatches.GetV1PayoutBatchesByIdError](src/resources/payout-batches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payoutBatches.getV1PayoutBatchesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutBatch, PayoutBatches.GetV1PayoutBatchesByIdError&gt;</code>, with `result.value` of type <code>[PayoutBatch](src/models/payout-batch.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1PayoutBatches(request: PayoutBatches.PostV1PayoutBatchesRequest, options?: RequestOptions): ApiPromise&lt;PayoutBatchRun, PayoutBatches.PostV1PayoutBatchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Turns every `due` commission up to `period_end` into payouts, one per partner per currency, netting clawbacks and applying the threshold, payout-method and tax-form checks. Idempotent per partner per month: a second run for the same month skips partners already paid and re-evaluates the not-eligible ones. Money does not move; this creates the payable set.

**Scope:** `payouts:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payoutBatches.postV1PayoutBatches({
    body: { programId: "some example string", periodEnd: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
  });
  // TODO: Handle 'response' of type PayoutBatchRun
} catch (err) {
  // TODO: Handle 'err' of type PayoutBatches.PostV1PayoutBatchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payoutBatches
  .postV1PayoutBatches({
    body: { programId: "some example string", periodEnd: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutBatchRun
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[PayoutBatchCreate](src/models/payout-batch-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payoutBatches.postV1PayoutBatches(request)`

- **OnSuccess**: <code>[PayoutBatchRun](src/models/payout-batch-run.ts)</code>
- **OnError**: throws <code>[PayoutBatches.PostV1PayoutBatchesError](src/resources/payout-batches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payoutBatches.postV1PayoutBatches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutBatchRun, PayoutBatches.PostV1PayoutBatchesError&gt;</code>, with `result.value` of type <code>[PayoutBatchRun](src/models/payout-batch-run.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Payouts

> Source: [Payouts](src/resources/payouts.ts)

<details>
<summary><code>getV1Payouts(request: Payouts.GetV1PayoutsRequest, options?: RequestOptions): ApiPromise&lt;PayoutList, Payouts.GetV1PayoutsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

`not_eligible` payouts carry the reason in words. Nothing is dropped silently.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.getV1Payouts({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type PayoutList
} catch (err) {
  // TODO: Handle 'err' of type Payouts.GetV1PayoutsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts
  .getV1Payouts({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, batch |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>batchId?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusAffiliaterailComPayoutsApi](src/models/status-affiliaterail-com-payouts-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.getV1Payouts(request)`

- **OnSuccess**: <code>[PayoutList](src/models/payout-list.ts)</code>
- **OnError**: throws <code>[Payouts.GetV1PayoutsError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.getV1Payouts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutList, Payouts.GetV1PayoutsError&gt;</code>, with `result.value` of type <code>[PayoutList](src/models/payout-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1PayoutsById(request: Payouts.GetV1PayoutsByIdRequest, options?: RequestOptions): ApiPromise&lt;Payout, Payouts.GetV1PayoutsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.getV1PayoutsById({ id: "pyt_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Payout
} catch (err) {
  // TODO: Handle 'err' of type Payouts.GetV1PayoutsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts.getV1PayoutsById({ id: "pyt_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Payout
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`pyt_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, batch |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.getV1PayoutsById(request)`

- **OnSuccess**: <code>[Payout](src/models/payout.ts)</code>
- **OnError**: throws <code>[Payouts.GetV1PayoutsByIdError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.getV1PayoutsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Payout, Payouts.GetV1PayoutsByIdError&gt;</code>, with `result.value` of type <code>[Payout](src/models/payout.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1PayoutsByIdMarkPaid(request: Payouts.PostV1PayoutsByIdMarkPaidRequest, options?: RequestOptions): ApiPromise&lt;Payout, Payouts.PostV1PayoutsByIdMarkPaidError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You paid it yourself, outside PayPal or Wise. Moves the commissions to `paid` and the money from due to paid. Allowed from `pending` and `failed`; never while a rail has it in flight, never twice.

**Scope:** `payouts:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.postV1PayoutsByIdMarkPaid({ id: "pyt_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Payout
} catch (err) {
  // TODO: Handle 'err' of type Payouts.PostV1PayoutsByIdMarkPaidError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts
  .postV1PayoutsByIdMarkPaid({ id: "pyt_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Payout
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`pyt_…`) |
| <code>body?</code> | <code>[PayoutMarkPaid](src/models/payout-mark-paid.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.postV1PayoutsByIdMarkPaid(request)`

- **OnSuccess**: <code>[Payout](src/models/payout.ts)</code>
- **OnError**: throws <code>[Payouts.PostV1PayoutsByIdMarkPaidError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.postV1PayoutsByIdMarkPaid(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Payout, Payouts.PostV1PayoutsByIdMarkPaidError&gt;</code>, with `result.value` of type <code>[Payout](src/models/payout.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Programs

> Source: [Programs](src/resources/programs.ts)

<details>
<summary><code>getV1Programs(request?: Programs.GetV1ProgramsRequest, options?: RequestOptions): ApiPromise&lt;ProgramList, Programs.GetV1ProgramsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every program in your organization. The one list that does not take `program_id`.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.getV1Programs();
  // TODO: Handle 'response' of type ProgramList
} catch (err) {
  // TODO: Handle 'err' of type Programs.GetV1ProgramsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs.getV1Programs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProgramList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>string</code> | - |
| <code>startingAfter?</code> | <code>string</code> | - |
| <code>endingBefore?</code> | <code>string</code> | - |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.getV1Programs(request)`

- **OnSuccess**: <code>[ProgramList](src/models/program-list.ts)</code>
- **OnError**: throws <code>[Programs.GetV1ProgramsError](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.getV1Programs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProgramList, Programs.GetV1ProgramsError&gt;</code>, with `result.value` of type <code>[ProgramList](src/models/program-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1ProgramsById(request: Programs.GetV1ProgramsByIdRequest, options?: RequestOptions): ApiPromise&lt;Program, Programs.GetV1ProgramsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.getV1ProgramsById({ id: "prg_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Program
} catch (err) {
  // TODO: Handle 'err' of type Programs.GetV1ProgramsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs.getV1ProgramsById({ id: "prg_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Program
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`prg_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[IncludeGetV1ProgramsById](src/models/unions/include-get-v1-programs-by-id.ts)</code> | Extras to include: stats |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.getV1ProgramsById(request)`

- **OnSuccess**: <code>[Program](src/models/program.ts)</code>
- **OnError**: throws <code>[Programs.GetV1ProgramsByIdError](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.getV1ProgramsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Program, Programs.GetV1ProgramsByIdError&gt;</code>, with `result.value` of type <code>[Program](src/models/program.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1ProgramsById(request: Programs.PostV1ProgramsByIdRequest, options?: RequestOptions): ApiPromise&lt;Program, Programs.PostV1ProgramsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Settings a merchant can change from the API. Portal branding and processor connections stay in the app.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.postV1ProgramsById({ id: "prg_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Program
} catch (err) {
  // TODO: Handle 'err' of type Programs.PostV1ProgramsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs
  .postV1ProgramsById({ id: "prg_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Program
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`prg_…`) |
| <code>body</code> | <code>[ProgramUpdate](src/models/program-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.postV1ProgramsById(request)`

- **OnSuccess**: <code>[Program](src/models/program.ts)</code>
- **OnError**: throws <code>[Programs.PostV1ProgramsByIdError](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.postV1ProgramsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Program, Programs.PostV1ProgramsByIdError&gt;</code>, with `result.value` of type <code>[Program](src/models/program.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecruitAffiliatesWebhooks

> Source: [RecruitAffiliatesWebhooks](src/resources/recruit-affiliates-webhooks.ts)

<details>
<summary><code>deleteV1FinderWebhookEndpointsById(request: RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookDeleted, RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the endpoint and its delivery log. You can't undo it.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.deleteV1FinderWebhookEndpointsById({
    id: "fwe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderWebhookDeleted
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .deleteV1FinderWebhookEndpointsById({ id: "fwe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookDeleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.deleteV1FinderWebhookEndpointsById(request)`

- **OnSuccess**: <code>[FinderWebhookDeleted](src/models/finder-webhook-deleted.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.deleteV1FinderWebhookEndpointsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookDeleted, RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError&gt;</code>, with `result.value` of type <code>[FinderWebhookDeleted](src/models/finder-webhook-deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderWebhookEndpoints(request?: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookEndpointPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Your endpoints, oldest first. Secrets are never listed. The events and their payloads are on the webhooks docs page.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpoints({ limit: "25" });
  // TODO: Handle 'response' of type FinderWebhookEndpointPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .getV1FinderWebhookEndpoints({ limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookEndpointPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpoints(request)`

- **OnSuccess**: <code>[FinderWebhookEndpointPage](src/models/finder-webhook-endpoint-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookEndpointPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError&gt;</code>, with `result.value` of type <code>[FinderWebhookEndpointPage](src/models/finder-webhook-endpoint-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderWebhookEndpointsById(request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookEndpoint, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpointsById({
    id: "fwe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderWebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .getV1FinderWebhookEndpointsById({ id: "fwe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpointsById(request)`

- **OnSuccess**: <code>[FinderWebhookEndpoint](src/models/finder-webhook-endpoint.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpointsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookEndpoint, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError&gt;</code>, with `result.value` of type <code>[FinderWebhookEndpoint](src/models/finder-webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderWebhookEndpointsByIdDeliveries(request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookDeliveryPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The endpoint's last 50 deliveries, newest first, with the full request and response.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpointsByIdDeliveries({
    id: "fwe_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderWebhookDeliveryPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .getV1FinderWebhookEndpointsByIdDeliveries({ id: "fwe_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookDeliveryPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwe_…`) |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpointsByIdDeliveries(request)`

- **OnSuccess**: <code>[FinderWebhookDeliveryPage](src/models/finder-webhook-delivery-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.getV1FinderWebhookEndpointsByIdDeliveries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookDeliveryPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError&gt;</code>, with `result.value` of type <code>[FinderWebhookDeliveryPage](src/models/finder-webhook-delivery-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderWebhookDeliveriesByIdReplay(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookReplay, RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a past delivery again as a new one, with the same body and the same `webhook-id`, so a receiver that skips repeats stays safe. Deliveries from the last 30 days only.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.postV1FinderWebhookDeliveriesByIdReplay({
    id: "fwd_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderWebhookReplay
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .postV1FinderWebhookDeliveriesByIdReplay({ id: "fwd_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookReplay
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwd_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookDeliveriesByIdReplay(request)`

- **OnSuccess**: <code>[FinderWebhookReplay](src/models/finder-webhook-replay.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookDeliveriesByIdReplay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookReplay, RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError&gt;</code>, with `result.value` of type <code>[FinderWebhookReplay](src/models/finder-webhook-replay.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderWebhookEndpoints(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookEndpointWithSecret, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A public https:// address, or a Slack incoming webhook address with `kind: "slack"`. The answer carries `secret` this once. A test key always makes a test endpoint.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpoints({
    body: { url: "some example string" },
  });
  // TODO: Handle 'response' of type FinderWebhookEndpointWithSecret
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .postV1FinderWebhookEndpoints({ body: { url: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookEndpointWithSecret
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderWebhookEndpointCreate](src/models/finder-webhook-endpoint-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpoints(request)`

- **OnSuccess**: <code>[FinderWebhookEndpointWithSecret](src/models/finder-webhook-endpoint-with-secret.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookEndpointWithSecret, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError&gt;</code>, with `result.value` of type <code>[FinderWebhookEndpointWithSecret](src/models/finder-webhook-endpoint-with-secret.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderWebhookEndpointsById(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookEndpoint, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

`enabled: false` stops deliveries. Turn it back on and it gets what happens next. Events from while it was off aren't sent.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsById({
    id: "fwe_7uSyy9FqVLCFWrdPeZaK",
    body: { enabled: true },
  });
  // TODO: Handle 'response' of type FinderWebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .postV1FinderWebhookEndpointsById({ id: "fwe_7uSyy9FqVLCFWrdPeZaK", body: { enabled: true } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwe_…`) |
| <code>body</code> | <code>[FinderWebhookEndpointUpdate](src/models/finder-webhook-endpoint-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsById(request)`

- **OnSuccess**: <code>[FinderWebhookEndpoint](src/models/finder-webhook-endpoint.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookEndpoint, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError&gt;</code>, with `result.value` of type <code>[FinderWebhookEndpoint](src/models/finder-webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderWebhookEndpointsByIdRotateSecret(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookEndpointWithSecret, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A new secret now. For 24 hours we sign with both, so you can swap at your own pace. The answer carries the new `secret` this once.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsByIdRotateSecret({
    id: "fwe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderWebhookEndpointWithSecret
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .postV1FinderWebhookEndpointsByIdRotateSecret({ id: "fwe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookEndpointWithSecret
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsByIdRotateSecret(request)`

- **OnSuccess**: <code>[FinderWebhookEndpointWithSecret](src/models/finder-webhook-endpoint-with-secret.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsByIdRotateSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookEndpointWithSecret, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError&gt;</code>, with `result.value` of type <code>[FinderWebhookEndpointWithSecret](src/models/finder-webhook-endpoint-with-secret.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderWebhookEndpointsByIdTest(request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestRequest, options?: RequestOptions): ApiPromise&lt;FinderWebhookTestResult, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends one sample event to the endpoint now, once, and says what came back. It's marked `livemode: false` and isn't retried. It lands in the delivery log like any other.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsByIdTest({
    id: "fwe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderWebhookTestResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesWebhooks
  .postV1FinderWebhookEndpointsByIdTest({ id: "fwe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderWebhookTestResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fwe_…`) |
| <code>body?</code> | <code>[FinderWebhookTest](src/models/finder-webhook-test.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsByIdTest(request)`

- **OnSuccess**: <code>[FinderWebhookTestResult](src/models/finder-webhook-test-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError](src/resources/recruit-affiliates-webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesWebhooks.postV1FinderWebhookEndpointsByIdTest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderWebhookTestResult, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError&gt;</code>, with `result.value` of type <code>[FinderWebhookTestResult](src/models/finder-webhook-test-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecruitAffiliatesAi

> Source: [RecruitAffiliatesAi](src/resources/recruit-affiliates-ai.ts)

<details>
<summary><code>getV1FinderActivity(request?: RecruitAffiliatesAi.GetV1FinderActivityRequest, options?: RequestOptions): ApiPromise&lt;FinderActivityPage, RecruitAffiliatesAi.GetV1FinderActivityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

What your team and the product did on a brand, newest first: stage moves, notes, owners, replies, invites and more. Filter by `verb`, `actor`, `prospect_id` and `since`. A test key sees only lines about sample prospects.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderActivity({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    prospectId: "fdi_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderActivityPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderActivityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderActivity({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    prospectId: "fdi_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderActivityPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>verb?</code> | <code>string</code> | Only this kind of line, like `note.added`. Send several separated by commas. |
| <code>actor?</code> | <code>string</code> | One teammate's `id` from `GET /team`, or `system` for what the product did on its own |
| <code>prospectId?</code> | <code>string</code> | One prospect's lines |
| <code>since?</code> | <code>Date</code> (date-time) | Only lines from this time on, ISO 8601 |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderActivity(request)`

- **OnSuccess**: <code>[FinderActivityPage](src/models/finder-activity-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderActivityError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderActivity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderActivityPage, RecruitAffiliatesAi.GetV1FinderActivityError&gt;</code>, with `result.value` of type <code>[FinderActivityPage](src/models/finder-activity-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderBrands(request?: RecruitAffiliatesAi.GetV1FinderBrandsRequest, options?: RequestOptions): ApiPromise&lt;FinderBrandPage, RecruitAffiliatesAi.GetV1FinderBrandsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every brand of the organization, oldest first. The oldest is the default wherever a `brand_id` is left out.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderBrands({ limit: "25" });
  // TODO: Handle 'response' of type FinderBrandPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderBrandsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderBrands({ limit: "25" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderBrandPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderBrands(request)`

- **OnSuccess**: <code>[FinderBrandPage](src/models/finder-brand-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderBrandsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderBrands(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderBrandPage, RecruitAffiliatesAi.GetV1FinderBrandsError&gt;</code>, with `result.value` of type <code>[FinderBrandPage](src/models/finder-brand-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderBrandsById(request: RecruitAffiliatesAi.GetV1FinderBrandsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderBrandDetail, RecruitAffiliatesAi.GetV1FinderBrandsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's profile and its scans: the latest, the one running now if any, and when the next weekly scan is due.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderBrandsById({ id: "fbr_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type FinderBrandDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderBrandsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderBrandsById({ id: "fbr_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderBrandDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fbr_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderBrandsById(request)`

- **OnSuccess**: <code>[FinderBrandDetail](src/models/finder-brand-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderBrandsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderBrandsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderBrandDetail, RecruitAffiliatesAi.GetV1FinderBrandsByIdError&gt;</code>, with `result.value` of type <code>[FinderBrandDetail](src/models/finder-brand-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderCampaigns(request?: RecruitAffiliatesAi.GetV1FinderCampaignsRequest, options?: RequestOptions): ApiPromise&lt;FinderCampaignPage, RecruitAffiliatesAi.GetV1FinderCampaignsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's campaigns, newest first.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderCampaigns({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderCampaignPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderCampaignsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderCampaigns({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCampaignPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderCampaigns(request)`

- **OnSuccess**: <code>[FinderCampaignPage](src/models/finder-campaign-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderCampaignsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderCampaigns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCampaignPage, RecruitAffiliatesAi.GetV1FinderCampaignsError&gt;</code>, with `result.value` of type <code>[FinderCampaignPage](src/models/finder-campaign-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderCampaignsById(request: RecruitAffiliatesAi.GetV1FinderCampaignsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderCampaignDetail, RecruitAffiliatesAi.GetV1FinderCampaignsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One campaign with its numbers: members, enrolled, sent, replied, bounced and unsubscribed.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderCampaignsById({
    id: "fca_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderCampaignDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderCampaignsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderCampaignsById({ id: "fca_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCampaignDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fca_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderCampaignsById(request)`

- **OnSuccess**: <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderCampaignsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderCampaignsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCampaignDetail, RecruitAffiliatesAi.GetV1FinderCampaignsByIdError&gt;</code>, with `result.value` of type <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderCredits(options?: RequestOptions): ApiPromise&lt;FinderCredits, RecruitAffiliatesAi.GetV1FinderCreditsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Email and search credits: this period's allowance, what's spent (net of refunds), what's left and when it resets.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderCredits();
  // TODO: Handle 'response' of type FinderCredits
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderCreditsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderCredits().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCredits
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderCredits()`

- **OnSuccess**: <code>[FinderCredits](src/models/finder-credits.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderCreditsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderCredits().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCredits, RecruitAffiliatesAi.GetV1FinderCreditsError&gt;</code>, with `result.value` of type <code>[FinderCredits](src/models/finder-credits.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderCreditsLedger(request?: RecruitAffiliatesAi.GetV1FinderCreditsLedgerRequest, options?: RequestOptions): ApiPromise&lt;FinderCreditEntryPage, RecruitAffiliatesAi.GetV1FinderCreditsLedgerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every credit spent, refunded or granted, newest first. A refund names the spend it gives back in `refund_of`.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderCreditsLedger({ limit: "25" });
  // TODO: Handle 'response' of type FinderCreditEntryPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderCreditsLedgerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderCreditsLedger({ limit: "25" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCreditEntryPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>kind?</code> | <code>[KindSearch](src/models/kind-search.ts)</code> | - |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderCreditsLedger(request)`

- **OnSuccess**: <code>[FinderCreditEntryPage](src/models/finder-credit-entry-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderCreditsLedgerError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderCreditsLedger(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCreditEntryPage, RecruitAffiliatesAi.GetV1FinderCreditsLedgerError&gt;</code>, with `result.value` of type <code>[FinderCreditEntryPage](src/models/finder-credit-entry-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderDeals(request?: RecruitAffiliatesAi.GetV1FinderDealsRequest, options?: RequestOptions): ApiPromise&lt;FinderDealPage, RecruitAffiliatesAi.GetV1FinderDealsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Saved prospects with a deal, best fit first: the Deals view.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderDeals({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderDealPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderDealsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderDeals({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderDealPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderDeals(request)`

- **OnSuccess**: <code>[FinderDealPage](src/models/finder-deal-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderDealsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderDeals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderDealPage, RecruitAffiliatesAi.GetV1FinderDealsError&gt;</code>, with `result.value` of type <code>[FinderDealPage](src/models/finder-deal-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderDealsById(request: RecruitAffiliatesAi.GetV1FinderDealsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderDealDetail, RecruitAffiliatesAi.GetV1FinderDealsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One deal with every version of its terms, oldest first.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderDealsById({ id: "fdl_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type FinderDealDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderDealsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderDealsById({ id: "fdl_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderDealDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdl_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderDealsById(request)`

- **OnSuccess**: <code>[FinderDealDetail](src/models/finder-deal-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderDealsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderDealsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderDealDetail, RecruitAffiliatesAi.GetV1FinderDealsByIdError&gt;</code>, with `result.value` of type <code>[FinderDealDetail](src/models/finder-deal-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderExclusions(request?: RecruitAffiliatesAi.GetV1FinderExclusionsRequest, options?: RequestOptions): ApiPromise&lt;FinderExclusionPage, RecruitAffiliatesAi.GetV1FinderExclusionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Affiliates the brand already works with, so Discover never offers them. Email addresses marked do not contact are left out of this list.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderExclusions({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderExclusionPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderExclusionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderExclusions({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderExclusionPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderExclusions(request)`

- **OnSuccess**: <code>[FinderExclusionPage](src/models/finder-exclusion-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderExclusionsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderExclusions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderExclusionPage, RecruitAffiliatesAi.GetV1FinderExclusionsError&gt;</code>, with `result.value` of type <code>[FinderExclusionPage](src/models/finder-exclusion-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderLanes(request?: RecruitAffiliatesAi.GetV1FinderLanesRequest, options?: RequestOptions): ApiPromise&lt;FinderLanePage, RecruitAffiliatesAi.GetV1FinderLanesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's lanes, by stage and then position. A **lane** is a column your team adds inside a stage, like "Sent the sample" inside Interested. A card's `stage` is always one of the nine stages, and `lane_id` says where it sits inside it.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderLanes({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderLanePage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderLanesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderLanes({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderLanePage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>stage?</code> | <code>[StageGetV1FinderLanes](src/models/stage-get-v1-finder-lanes.ts)</code> | Only this stage's lanes |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderLanes(request)`

- **OnSuccess**: <code>[FinderLanePage](src/models/finder-lane-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderLanesError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderLanes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderLanePage, RecruitAffiliatesAi.GetV1FinderLanesError&gt;</code>, with `result.value` of type <code>[FinderLanePage](src/models/finder-lane-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderLists(request?: RecruitAffiliatesAi.GetV1FinderListsRequest, options?: RequestOptions): ApiPromise&lt;FinderListPage, RecruitAffiliatesAi.GetV1FinderListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's lists, oldest first, each with how many saved prospects are on it.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderLists({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderListPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderLists({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderListPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderLists(request)`

- **OnSuccess**: <code>[FinderListPage](src/models/finder-list-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderListsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderListPage, RecruitAffiliatesAi.GetV1FinderListsError&gt;</code>, with `result.value` of type <code>[FinderListPage](src/models/finder-list-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderNotifications(request?: RecruitAffiliatesAi.GetV1FinderNotificationsRequest, options?: RequestOptions): ApiPromise&lt;FinderNotificationPage, RecruitAffiliatesAi.GetV1FinderNotificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A teammate's notification timeline, newest first, up to 100. A key belongs to the organization, not a person, so this reads the account owner's unless `user_id` names another teammate.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderNotifications({ limit: "25" });
  // TODO: Handle 'response' of type FinderNotificationPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderNotificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderNotifications({ limit: "25" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderNotificationPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>userId?</code> | <code>string</code> | Whose notifications. Defaults to the account owner. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderNotifications(request)`

- **OnSuccess**: <code>[FinderNotificationPage](src/models/finder-notification-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderNotificationsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderNotifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderNotificationPage, RecruitAffiliatesAi.GetV1FinderNotificationsError&gt;</code>, with `result.value` of type <code>[FinderNotificationPage](src/models/finder-notification-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderPipeline(request?: RecruitAffiliatesAi.GetV1FinderPipelineRequest, options?: RequestOptions): ApiPromise&lt;FinderPipeline, RecruitAffiliatesAi.GetV1FinderPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's saved prospects by stage, up to 100 cards a stage, with the board's five numbers.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderPipeline({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    listId: "fls_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderPipeline
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderPipeline({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", listId: "fls_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderPipeline
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>channel?</code> | <code>[Channel](src/models/channel.ts)</code> | - |
| <code>country?</code> | <code>string</code> | - |
| <code>assignee?</code> | <code>string</code> | A user id, or `unassigned` |
| <code>listId?</code> | <code>string</code> | Prefixed id (`fls_…`) |
| <code>tag?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderPipeline(request)`

- **OnSuccess**: <code>[FinderPipeline](src/models/finder-pipeline.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderPipelineError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderPipeline, RecruitAffiliatesAi.GetV1FinderPipelineError&gt;</code>, with `result.value` of type <code>[FinderPipeline](src/models/finder-pipeline.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderProspects(request?: RecruitAffiliatesAi.GetV1FinderProspectsRequest, options?: RequestOptions): ApiPromise&lt;FinderProspectPage, RecruitAffiliatesAi.GetV1FinderProspectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's prospects in one view (`discover` by default), with the app's filters and sorts. `total_count` counts the rows matching the filters. With the one list on, `discover` holds every row the scans kept, best fit first, and `possible` is always empty.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderProspects({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    listId: "fls_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderProspectPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderProspectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderProspects({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    listId: "fls_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderProspectPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>view?</code> | <code>[View](src/models/view.ts)</code> | Default `discover`: matches scoring 60 and over, not saved-away, not hidden |
| <code>channel?</code> | <code>[Channel](src/models/channel.ts)</code> | - |
| <code>fit?</code> | <code>[Fit](src/models/fit.ts)</code> | - |
| <code>search?</code> | <code>string</code> | Matches a name, domain or handle |
| <code>country?</code> | <code>string</code> | - |
| <code>language?</code> | <code>string</code> | - |
| <code>competitor?</code> | <code>string</code> | Only prospects whose content names this competitor |
| <code>stage?</code> | <code>[Stage](src/models/stage.ts)</code> | - |
| <code>hasEmail?</code> | <code>[HasEmail](src/models/has-email.ts)</code> | - |
| <code>assignee?</code> | <code>string</code> | A user id, or `unassigned` |
| <code>listId?</code> | <code>string</code> | Prefixed id (`fls_…`) |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Default `fit`: best score first |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderProspects(request)`

- **OnSuccess**: <code>[FinderProspectPage](src/models/finder-prospect-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderProspectsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderProspects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderProspectPage, RecruitAffiliatesAi.GetV1FinderProspectsError&gt;</code>, with `result.value` of type <code>[FinderProspectPage](src/models/finder-prospect-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderProspectsById(request: RecruitAffiliatesAi.GetV1FinderProspectsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderProspectDetail, RecruitAffiliatesAi.GetV1FinderProspectsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One prospect with the lists it is on.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderProspectsById({
    id: "fdi_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderProspectDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderProspectsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderProspectsById({ id: "fdi_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderProspectDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdi_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderProspectsById(request)`

- **OnSuccess**: <code>[FinderProspectDetail](src/models/finder-prospect-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderProspectsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderProspectsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderProspectDetail, RecruitAffiliatesAi.GetV1FinderProspectsByIdError&gt;</code>, with `result.value` of type <code>[FinderProspectDetail](src/models/finder-prospect-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderProspectsByIdActivity(request: RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityRequest, options?: RequestOptions): ApiPromise&lt;FinderActivityPage, RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One prospect's timeline, newest first. Filter by `verb` and `since`.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderProspectsByIdActivity({
    id: "fdi_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderActivityPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderProspectsByIdActivity({ id: "fdi_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderActivityPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdi_…`) |
| <code>verb?</code> | <code>string</code> | Only this kind of line, like `note.added`. Send several separated by commas. |
| <code>since?</code> | <code>Date</code> (date-time) | Only lines from this time on, ISO 8601 |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderProspectsByIdActivity(request)`

- **OnSuccess**: <code>[FinderActivityPage](src/models/finder-activity-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderProspectsByIdActivity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderActivityPage, RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError&gt;</code>, with `result.value` of type <code>[FinderActivityPage](src/models/finder-activity-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderProspectsByIdNotes(request: RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesRequest, options?: RequestOptions): ApiPromise&lt;FinderNotePage, RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The team's notes on one prospect, newest first. A mention of a teammate reads as @Name.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderProspectsByIdNotes({
    id: "fdi_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderNotePage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderProspectsByIdNotes({ id: "fdi_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderNotePage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdi_…`) |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderProspectsByIdNotes(request)`

- **OnSuccess**: <code>[FinderNotePage](src/models/finder-note-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderProspectsByIdNotes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderNotePage, RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError&gt;</code>, with `result.value` of type <code>[FinderNotePage](src/models/finder-note-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderRequests(request?: RecruitAffiliatesAi.GetV1FinderRequestsRequest, options?: RequestOptions): ApiPromise&lt;FinderRequestPage, RecruitAffiliatesAi.GetV1FinderRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The last 100 requests this key made to the Recruit Affiliates API, newest first: request id, method, path, status, error code, duration and time. No bodies or query strings are kept.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderRequests({ limit: "25" });
  // TODO: Handle 'response' of type FinderRequestPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderRequests({ limit: "25" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderRequestPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderRequests(request)`

- **OnSuccess**: <code>[FinderRequestPage](src/models/finder-request-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderRequestsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderRequestPage, RecruitAffiliatesAi.GetV1FinderRequestsError&gt;</code>, with `result.value` of type <code>[FinderRequestPage](src/models/finder-request-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderSaved(request?: RecruitAffiliatesAi.GetV1FinderSavedRequest, options?: RequestOptions): ApiPromise&lt;FinderSavedProspectPage, RecruitAffiliatesAi.GetV1FinderSavedError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Saved's three views: `saved` (default), `deals` (saved with a deal) and `hidden` (ruled out, restorable).

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderSaved({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    listId: "fls_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderSavedProspectPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderSavedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderSaved({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", listId: "fls_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSavedProspectPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>view?</code> | <code>[ViewGetV1FinderSaved](src/models/view-get-v1-finder-saved.ts)</code> | Default `saved` |
| <code>channel?</code> | <code>[Channel](src/models/channel.ts)</code> | - |
| <code>fit?</code> | <code>[Fit](src/models/fit.ts)</code> | - |
| <code>search?</code> | <code>string</code> | Matches a name, domain or handle |
| <code>country?</code> | <code>string</code> | - |
| <code>language?</code> | <code>string</code> | - |
| <code>competitor?</code> | <code>string</code> | Only prospects whose content names this competitor |
| <code>stage?</code> | <code>[Stage](src/models/stage.ts)</code> | - |
| <code>hasEmail?</code> | <code>[HasEmail](src/models/has-email.ts)</code> | - |
| <code>assignee?</code> | <code>string</code> | A user id, or `unassigned` |
| <code>listId?</code> | <code>string</code> | Prefixed id (`fls_…`) |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Default `fit`: best score first |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderSaved(request)`

- **OnSuccess**: <code>[FinderSavedProspectPage](src/models/finder-saved-prospect-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderSavedError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderSaved(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSavedProspectPage, RecruitAffiliatesAi.GetV1FinderSavedError&gt;</code>, with `result.value` of type <code>[FinderSavedProspectPage](src/models/finder-saved-prospect-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderSearches(request?: RecruitAffiliatesAi.GetV1FinderSearchesRequest, options?: RequestOptions): ApiPromise&lt;FinderSearchPage, RecruitAffiliatesAi.GetV1FinderSearchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's searches, newest first, up to 100, with how far each has got.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderSearches({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderSearchPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderSearchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderSearches({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSearchPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderSearches(request)`

- **OnSuccess**: <code>[FinderSearchPage](src/models/finder-search-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderSearchesError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderSearches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSearchPage, RecruitAffiliatesAi.GetV1FinderSearchesError&gt;</code>, with `result.value` of type <code>[FinderSearchPage](src/models/finder-search-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderSearchesById(request: RecruitAffiliatesAi.GetV1FinderSearchesByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderSearch, RecruitAffiliatesAi.GetV1FinderSearchesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One search and its state: `queued`, `running`, `done`, `failed` (credit refunded) or `stopped_at_ceiling`.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderSearchesById({
    id: "fsc_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderSearch
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderSearchesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderSearchesById({ id: "fsc_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSearch
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fsc_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderSearchesById(request)`

- **OnSuccess**: <code>[FinderSearch](src/models/finder-search.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderSearchesByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderSearchesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSearch, RecruitAffiliatesAi.GetV1FinderSearchesByIdError&gt;</code>, with `result.value` of type <code>[FinderSearch](src/models/finder-search.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderSegments(request?: RecruitAffiliatesAi.GetV1FinderSegmentsRequest, options?: RequestOptions): ApiPromise&lt;FinderSegmentPage, RecruitAffiliatesAi.GetV1FinderSegmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The brand's smart segments. A **segment** is a saved filter over your saved prospects, so who is in it changes as they do. `count` and `with_email` are worked out when you ask.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderSegments({
    brandId: "fbr_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderSegmentPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderSegments({ brandId: "fbr_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSegmentPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>brandId?</code> | <code>string</code> | Which brand. Defaults to the organization's oldest. |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderSegments(request)`

- **OnSuccess**: <code>[FinderSegmentPage](src/models/finder-segment-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderSegmentsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSegmentPage, RecruitAffiliatesAi.GetV1FinderSegmentsError&gt;</code>, with `result.value` of type <code>[FinderSegmentPage](src/models/finder-segment-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderSegmentsByIdMembers(request: RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersRequest, options?: RequestOptions): ApiPromise&lt;FinderProspectPage, RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The saved prospects in a segment right now, in the same shape as `GET /prospects`. A segment that reads `owner: me` means whoever made the key.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderSegmentsByIdMembers({
    id: "fseg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderProspectPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderSegmentsByIdMembers({ id: "fseg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderProspectPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fseg_…`) |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Default `fit`: best score first |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderSegmentsByIdMembers(request)`

- **OnSuccess**: <code>[FinderProspectPage](src/models/finder-prospect-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderSegmentsByIdMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderProspectPage, RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError&gt;</code>, with `result.value` of type <code>[FinderProspectPage](src/models/finder-prospect-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderSettings(options?: RequestOptions): ApiPromise&lt;FinderSettings, RecruitAffiliatesAi.GetV1FinderSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The plan, the team's seats and the connected inboxes.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderSettings();
  // TODO: Handle 'response' of type FinderSettings
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderSettings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSettings
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderSettings()`

- **OnSuccess**: <code>[FinderSettings](src/models/finder-settings.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderSettingsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderSettings().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSettings, RecruitAffiliatesAi.GetV1FinderSettingsError&gt;</code>, with `result.value` of type <code>[FinderSettings](src/models/finder-settings.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderTeam(request?: RecruitAffiliatesAi.GetV1FinderTeamRequest, options?: RequestOptions): ApiPromise&lt;FinderTeamMemberPage, RecruitAffiliatesAi.GetV1FinderTeamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Everyone who has joined your team, owners first. Use `user_id` for a prospect's owner and a note's author; webhook events name people by `id`. Email addresses are shown only when an owner or an admin made the key.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderTeam({ limit: "25" });
  // TODO: Handle 'response' of type FinderTeamMemberPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderTeamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.getV1FinderTeam({ limit: "25" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderTeamMemberPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderTeam(request)`

- **OnSuccess**: <code>[FinderTeamMemberPage](src/models/finder-team-member-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderTeamError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderTeam(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderTeamMemberPage, RecruitAffiliatesAi.GetV1FinderTeamError&gt;</code>, with `result.value` of type <code>[FinderTeamMemberPage](src/models/finder-team-member-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderThreads(request?: RecruitAffiliatesAi.GetV1FinderThreadsRequest, options?: RequestOptions): ApiPromise&lt;FinderThreadPage, RecruitAffiliatesAi.GetV1FinderThreadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Your Mailroom's threads: the ones that need a reply first, then newest first. A **thread** is one email conversation with one person. Message bodies never come back over the API. A test key gets an empty list.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderThreads({
    inboxId: "fin_7uSyy9FqVLCFWrdPeZaK",
    campaignId: "fca_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type FinderThreadPage
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderThreadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderThreads({
    inboxId: "fin_7uSyy9FqVLCFWrdPeZaK",
    campaignId: "fca_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderThreadPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>view?</code> | <code>[ViewGetV1FinderThreads](src/models/view-get-v1-finder-threads.ts)</code> | `replies` (the default): every thread they've written on. `needs_reply`: their message is the latest and it's interested or a question. `snoozed`, or `all` for everything sent. |
| <code>filter?</code> | <code>[Filter](src/models/filter.ts)</code> | One kind of reply |
| <code>inboxId?</code> | <code>string</code> | One mailbox, from `GET /settings` |
| <code>ownerUserId?</code> | <code>string</code> | A teammate's `user_id` from `GET /team`, or `unassigned` |
| <code>stage?</code> | <code>[Stage](src/models/stage.ts)</code> | - |
| <code>campaignId?</code> | <code>string</code> | Prefixed id (`fca_…`) |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>cursor?</code> | <code>string</code> | `next_cursor` from the previous page, with the same filters |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderThreads(request)`

- **OnSuccess**: <code>[FinderThreadPage](src/models/finder-thread-page.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderThreadsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderThreads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderThreadPage, RecruitAffiliatesAi.GetV1FinderThreadsError&gt;</code>, with `result.value` of type <code>[FinderThreadPage](src/models/finder-thread-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1FinderThreadsById(request: RecruitAffiliatesAi.GetV1FinderThreadsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderThreadDetail, RecruitAffiliatesAi.GetV1FinderThreadsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One thread and its messages, oldest first: who wrote, what kind of reply it was and when. No message bodies: read those in the Mailroom.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.getV1FinderThreadsById({
    id: "fth_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderThreadDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.GetV1FinderThreadsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .getV1FinderThreadsById({ id: "fth_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderThreadDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fth_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.getV1FinderThreadsById(request)`

- **OnSuccess**: <code>[FinderThreadDetail](src/models/finder-thread-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.GetV1FinderThreadsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.getV1FinderThreadsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderThreadDetail, RecruitAffiliatesAi.GetV1FinderThreadsByIdError&gt;</code>, with `result.value` of type <code>[FinderThreadDetail](src/models/finder-thread-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderAsk(request: RecruitAffiliatesAi.PostV1FinderAskRequest, options?: RequestOptions): ApiPromise&lt;FinderAsk, RecruitAffiliatesAi.PostV1FinderAskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Turn a sentence such as "UK bloggers who write about baby sleep and already work with my rivals" into the filters Discover has, and read the first matches. One model call on the cheap writer model, then a read. Free: it spends no credit and starts no search. It is a POST because the question is a body, not because it changes anything, so a read key may call it.

`understood` is what the question set, and only that. `not_understood` is any part no filter can hold. `matched` counts every prospect that fits, `prospects` is the first `limit` of them, best fit first.

When under 10 match and the question had a topic, `search_for_the_gap` names it: pass it to `POST /searches` to look for more, which costs a search credit. Asking never does.

Answers 404 `feature_off` while ask isn't switched on for the deployment, and 501 `ask_unavailable` when this deployment has no model key. A test key reads the sample prospects only.

**Scope:** `finder:read` (or `finder:write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderAsk({
    body: { question: "some example string" },
  });
  // TODO: Handle 'response' of type FinderAsk
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderAskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderAsk({ body: { question: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderAsk
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderAskCreate](src/models/finder-ask-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderAsk(request)`

- **OnSuccess**: <code>[FinderAsk](src/models/finder-ask.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderAskError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderAsk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderAsk, RecruitAffiliatesAi.PostV1FinderAskError&gt;</code>, with `result.value` of type <code>[FinderAsk](src/models/finder-ask.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderBrandsById(request: RecruitAffiliatesAi.PostV1FinderBrandsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderBrand, RecruitAffiliatesAi.PostV1FinderBrandsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Each field sent replaces what is there; fields left out are unchanged. Summary, competitors and keywords reach the next weekly scan. Targeting re-scores the brand's prospects before this answers.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderBrandsById({
    id: "fbr_7uSyy9FqVLCFWrdPeZaK",
    body: {},
  });
  // TODO: Handle 'response' of type FinderBrand
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderBrandsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderBrandsById({ id: "fbr_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderBrand
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fbr_…`) |
| <code>body</code> | <code>[FinderBrandUpdate](src/models/finder-brand-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderBrandsById(request)`

- **OnSuccess**: <code>[FinderBrand](src/models/finder-brand.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderBrandsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderBrandsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderBrand, RecruitAffiliatesAi.PostV1FinderBrandsByIdError&gt;</code>, with `result.value` of type <code>[FinderBrand](src/models/finder-brand.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderCampaigns(request: RecruitAffiliatesAi.PostV1FinderCampaignsRequest, options?: RequestOptions): ApiPromise&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A draft, with who's in checked straight away. Nothing sends: someone reviews and approves the emails, then starts it, in the app.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderCampaigns({
    body: { name: "some example string", inboxId: "some example string" },
  });
  // TODO: Handle 'response' of type FinderCampaignDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderCampaignsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderCampaigns({ body: { name: "some example string", inboxId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCampaignDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderCampaignCreate](src/models/finder-campaign-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderCampaigns(request)`

- **OnSuccess**: <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderCampaignsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderCampaigns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsError&gt;</code>, with `result.value` of type <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderCampaignsByIdPause(request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseRequest, options?: RequestOptions): ApiPromise&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Only a running campaign pauses. Nothing more sends until it resumes; everything sent is kept. Pausing a paused campaign changes nothing.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderCampaignsByIdPause({
    id: "fca_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderCampaignDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderCampaignsByIdPause({ id: "fca_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCampaignDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fca_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderCampaignsByIdPause(request)`

- **OnSuccess**: <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderCampaignsByIdPause(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError&gt;</code>, with `result.value` of type <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderCampaignsByIdResume(request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeRequest, options?: RequestOptions): ApiPromise&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Only a paused campaign resumes, and only when every check it passed at launch still passes (a 422 `preflight_failed` names the first that doesn't). The next emails go in the next sending window. Resuming a running campaign changes nothing.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderCampaignsByIdResume({
    id: "fca_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderCampaignDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderCampaignsByIdResume({ id: "fca_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCampaignDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fca_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderCampaignsByIdResume(request)`

- **OnSuccess**: <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderCampaignsByIdResume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError&gt;</code>, with `result.value` of type <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderCampaignsByIdStop(request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopRequest, options?: RequestOptions): ApiPromise&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For good: nothing else sends from it. People never reached are cancelled; everything sent is kept. Stopping a stopped campaign changes nothing.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderCampaignsByIdStop({
    id: "fca_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderCampaignDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderCampaignsByIdStop({ id: "fca_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCampaignDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fca_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderCampaignsByIdStop(request)`

- **OnSuccess**: <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderCampaignsByIdStop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError&gt;</code>, with `result.value` of type <code>[FinderCampaignDetail](src/models/finder-campaign-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderDeals(request: RecruitAffiliatesAi.PostV1FinderDealsRequest, options?: RequestOptions): ApiPromise&lt;FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A deal for a saved prospect, from the brand's default offer. Send `terms` to offer different ones straight away, as the next version. A prospect that already has a deal gets that deal back, with 200 instead of 201.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderDeals({
    body: { prospectId: "some example string" },
  });
  // TODO: Handle 'response' of type FinderDealDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderDealsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderDeals({ body: { prospectId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderDealDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderDealCreate](src/models/finder-deal-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderDeals(request)`

- **OnSuccess**: <code>[FinderDealDetail](src/models/finder-deal-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderDealsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderDeals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsError&gt;</code>, with `result.value` of type <code>[FinderDealDetail](src/models/finder-deal-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderDealsById(request: RecruitAffiliatesAi.PostV1FinderDealsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

New `terms` are written as the next version; once the terms are agreed they can't change (409 `deal_frozen`). The verdict, their ask and your notes can always change. Marking terms agreed is done in the app.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderDealsById({
    id: "fdl_7uSyy9FqVLCFWrdPeZaK",
    body: {},
  });
  // TODO: Handle 'response' of type FinderDealDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderDealsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderDealsById({ id: "fdl_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderDealDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdl_…`) |
| <code>body</code> | <code>[FinderDealUpdate](src/models/finder-deal-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderDealsById(request)`

- **OnSuccess**: <code>[FinderDealDetail](src/models/finder-deal-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderDealsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderDealsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsByIdError&gt;</code>, with `result.value` of type <code>[FinderDealDetail](src/models/finder-deal-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderExclusions(request: RecruitAffiliatesAi.PostV1FinderExclusionsRequest, options?: RequestOptions): ApiPromise&lt;FinderExclusionResult, RecruitAffiliatesAi.PostV1FinderExclusionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds what is new; an entry already on the list is skipped, so sending the same file twice is safe.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderExclusions({
    body: {
      entries: [{ kind: KindAffiliaterailComRecruitAffiliatesAiApi.Email, value: "some example string" }],
    },
  });
  // TODO: Handle 'response' of type FinderExclusionResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderExclusionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderExclusions({
    body: {
      entries: [{ kind: KindAffiliaterailComRecruitAffiliatesAiApi.Email, value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderExclusionResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderExclusionCreate](src/models/finder-exclusion-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderExclusions(request)`

- **OnSuccess**: <code>[FinderExclusionResult](src/models/finder-exclusion-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderExclusionsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderExclusions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderExclusionResult, RecruitAffiliatesAi.PostV1FinderExclusionsError&gt;</code>, with `result.value` of type <code>[FinderExclusionResult](src/models/finder-exclusion-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderLists(request: RecruitAffiliatesAi.PostV1FinderListsRequest, options?: RequestOptions): ApiPromise&lt;FinderList, RecruitAffiliatesAi.PostV1FinderListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list with the same name (any case) already on the brand is returned as it is, with 200 instead of 201.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderLists({
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type FinderList
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderLists({ body: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderListCreate](src/models/finder-list-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderLists(request)`

- **OnSuccess**: <code>[FinderList](src/models/finder-list.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderListsError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderList, RecruitAffiliatesAi.PostV1FinderListsError&gt;</code>, with `result.value` of type <code>[FinderList](src/models/finder-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderListsByIdMembers(request: RecruitAffiliatesAi.PostV1FinderListsByIdMembersRequest, options?: RequestOptions): ApiPromise&lt;FinderListMembersResult, RecruitAffiliatesAi.PostV1FinderListsByIdMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Puts saved prospects on the list (`on: true`, the default) or takes them off. Prospects that aren't saved, or belong to another brand, are skipped and not counted in `changed`.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderListsByIdMembers({
    id: "fls_7uSyy9FqVLCFWrdPeZaK",
    body: { ids: ["some example string"] },
  });
  // TODO: Handle 'response' of type FinderListMembersResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderListsByIdMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderListsByIdMembers({ id: "fls_7uSyy9FqVLCFWrdPeZaK", body: { ids: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderListMembersResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fls_…`) |
| <code>body</code> | <code>[FinderListMembers](src/models/finder-list-members.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderListsByIdMembers(request)`

- **OnSuccess**: <code>[FinderListMembersResult](src/models/finder-list-members-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderListsByIdMembersError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderListsByIdMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderListMembersResult, RecruitAffiliatesAi.PostV1FinderListsByIdMembersError&gt;</code>, with `result.value` of type <code>[FinderListMembersResult](src/models/finder-list-members-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderPipelineByDiscoveryIdLane(request: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneRequest, options?: RequestOptions): ApiPromise&lt;FinderLaneResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves a saved prospect into a lane of the stage it's in, or back to the stage's main column with `lane_id: null`. To change stage too, send `lane_id` to the stage move instead.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderPipelineByDiscoveryIdLane({
    discoveryId: "fdi_7uSyy9FqVLCFWrdPeZaK",
    body: { laneId: "some example string" },
  });
  // TODO: Handle 'response' of type FinderLaneResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderPipelineByDiscoveryIdLane({
    discoveryId: "fdi_7uSyy9FqVLCFWrdPeZaK",
    body: { laneId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderLaneResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>discoveryId</code> | <code>string</code> | Prefixed id (`fdi_…`) |
| <code>body</code> | <code>[FinderLanePlacement](src/models/finder-lane-placement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderPipelineByDiscoveryIdLane(request)`

- **OnSuccess**: <code>[FinderLaneResult](src/models/finder-lane-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderPipelineByDiscoveryIdLane(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderLaneResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError&gt;</code>, with `result.value` of type <code>[FinderLaneResult](src/models/finder-lane-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderPipelineByDiscoveryIdStage(request: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageRequest, options?: RequestOptions): ApiPromise&lt;FinderStageResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves a saved prospect to another stage, and into one of its lanes if you send `lane_id`. `declined` and `on_hold` need a `reason`. `activated` is never set by hand: agree the terms and add them to AffiliateRail in the app.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderPipelineByDiscoveryIdStage({
    discoveryId: "fdi_7uSyy9FqVLCFWrdPeZaK",
    body: { stage: StageFinderStageChange.Saved },
  });
  // TODO: Handle 'response' of type FinderStageResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderPipelineByDiscoveryIdStage({
    discoveryId: "fdi_7uSyy9FqVLCFWrdPeZaK",
    body: { stage: StageFinderStageChange.Saved },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderStageResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>discoveryId</code> | <code>string</code> | Prefixed id (`fdi_…`) |
| <code>body</code> | <code>[FinderStageChange](src/models/finder-stage-change.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderPipelineByDiscoveryIdStage(request)`

- **OnSuccess**: <code>[FinderStageResult](src/models/finder-stage-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderPipelineByDiscoveryIdStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderStageResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError&gt;</code>, with `result.value` of type <code>[FinderStageResult](src/models/finder-stage-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderProspectsById(request: RecruitAffiliatesAi.PostV1FinderProspectsByIdRequest, options?: RequestOptions): ApiPromise&lt;FinderProspectDetail, RecruitAffiliatesAi.PostV1FinderProspectsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The notes a team keeps on a prospect: who owns it, its tags, a new note, a follow-up date and the do-not-contact mark. Each field sent is written; fields left out are unchanged. `note` adds a note to the thread rather than replacing one. Stage changes go through the pipeline.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderProspectsById({
    id: "fdi_7uSyy9FqVLCFWrdPeZaK",
    body: {},
  });
  // TODO: Handle 'response' of type FinderProspectDetail
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderProspectsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderProspectsById({ id: "fdi_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderProspectDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdi_…`) |
| <code>body</code> | <code>[FinderProspectUpdate](src/models/finder-prospect-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderProspectsById(request)`

- **OnSuccess**: <code>[FinderProspectDetail](src/models/finder-prospect-detail.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderProspectsByIdError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderProspectsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderProspectDetail, RecruitAffiliatesAi.PostV1FinderProspectsByIdError&gt;</code>, with `result.value` of type <code>[FinderProspectDetail](src/models/finder-prospect-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderProspectsByIdNotes(request: RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesRequest, options?: RequestOptions): ApiPromise&lt;FinderNote, RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a note to the prospect's thread. The author is `author_user_id` when you send one, otherwise whoever made the key, or the account owner if they've left. Mentions aren't sent from the API: an @Name stays as text.

Your team sees it in the app, and a `note.added` webhook goes out. With a test key, on a sample prospect, the note is written and the webhook goes to your test endpoints only.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderProspectsByIdNotes({
    id: "fdi_7uSyy9FqVLCFWrdPeZaK",
    body: { body: "some example string" },
  });
  // TODO: Handle 'response' of type FinderNote
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderProspectsByIdNotes({ id: "fdi_7uSyy9FqVLCFWrdPeZaK", body: { body: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderNote
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdi_…`) |
| <code>body</code> | <code>[FinderNoteCreate](src/models/finder-note-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderProspectsByIdNotes(request)`

- **OnSuccess**: <code>[FinderNote](src/models/finder-note.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderProspectsByIdNotes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderNote, RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError&gt;</code>, with `result.value` of type <code>[FinderNote](src/models/finder-note.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderProspectsByIdRevealEmail(request: RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailRequest, options?: RequestOptions): ApiPromise&lt;FinderRevealResult, RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Looks up the email address of one saved prospect. Spends one email credit, only when a usable address comes back: if nothing is found the credit is refunded in the same call, and `refunded` says so. A prospect already revealed costs nothing.

Send an `Idempotency-Key`: a retry with the same key answers the first result and never spends twice.

A test key answers a sample address and spends nothing.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderProspectsByIdRevealEmail({
    id: "fdi_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type FinderRevealResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderProspectsByIdRevealEmail({ id: "fdi_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderRevealResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`fdi_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderProspectsByIdRevealEmail(request)`

- **OnSuccess**: <code>[FinderRevealResult](src/models/finder-reveal-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderProspectsByIdRevealEmail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderRevealResult, RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError&gt;</code>, with `result.value` of type <code>[FinderRevealResult](src/models/finder-reveal-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderProspectsHide(request: RecruitAffiliatesAi.PostV1FinderProspectsHideRequest, options?: RequestOptions): ApiPromise&lt;FinderHideResult, RecruitAffiliatesAi.PostV1FinderProspectsHideError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Not a fit. Soft, never a delete: the rows move to the `hidden` view and `restore` brings them back.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderProspectsHide({
    body: { ids: ["some example string"], reason: Reason.SellsOwnProduct },
  });
  // TODO: Handle 'response' of type FinderHideResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderProspectsHideError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderProspectsHide({ body: { ids: ["some example string"], reason: Reason.SellsOwnProduct } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderHideResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderProspectHide](src/models/finder-prospect-hide.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderProspectsHide(request)`

- **OnSuccess**: <code>[FinderHideResult](src/models/finder-hide-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderProspectsHideError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderProspectsHide(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderHideResult, RecruitAffiliatesAi.PostV1FinderProspectsHideError&gt;</code>, with `result.value` of type <code>[FinderHideResult](src/models/finder-hide-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderProspectsRestore(request: RecruitAffiliatesAi.PostV1FinderProspectsRestoreRequest, options?: RequestOptions): ApiPromise&lt;FinderRestoreResult, RecruitAffiliatesAi.PostV1FinderProspectsRestoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderProspectsRestore({
    body: { ids: ["some example string"] },
  });
  // TODO: Handle 'response' of type FinderRestoreResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderProspectsRestoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderProspectsRestore({ body: { ids: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderRestoreResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderProspectRestore](src/models/finder-prospect-restore.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderProspectsRestore(request)`

- **OnSuccess**: <code>[FinderRestoreResult](src/models/finder-restore-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderProspectsRestoreError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderProspectsRestore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderRestoreResult, RecruitAffiliatesAi.PostV1FinderProspectsRestoreError&gt;</code>, with `result.value` of type <code>[FinderRestoreResult](src/models/finder-restore-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderProspectsSave(request: RecruitAffiliatesAi.PostV1FinderProspectsSaveRequest, options?: RequestOptions): ApiPromise&lt;FinderSaveResult, RecruitAffiliatesAi.PostV1FinderProspectsSaveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Free: saving never spends a credit. Each newly saved prospect gets a deal from the brand's default offer; with no offer yet, `needs_offer` is true.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderProspectsSave({
    body: { ids: ["some example string"] },
  });
  // TODO: Handle 'response' of type FinderSaveResult
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderProspectsSaveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderProspectsSave({ body: { ids: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSaveResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderProspectSave](src/models/finder-prospect-save.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderProspectsSave(request)`

- **OnSuccess**: <code>[FinderSaveResult](src/models/finder-save-result.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderProspectsSaveError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderProspectsSave(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSaveResult, RecruitAffiliatesAi.PostV1FinderProspectsSaveError&gt;</code>, with `result.value` of type <code>[FinderSaveResult](src/models/finder-save-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderSearches(request: RecruitAffiliatesAi.PostV1FinderSearchesRequest, options?: RequestOptions): ApiPromise&lt;FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Spends one search credit and starts the search in the background. Poll `GET /searches/{id}`, then read what it found with `GET /prospects`. If the search can't start, the credit comes back straight away and the search answers `failed` with `credit_refunded: true`.

Send an `Idempotency-Key`: a retry with the same key answers the first search and never spends twice.

A test key answers a `queued` search that is stored nowhere and never runs. It spends nothing.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderSearches({
    body: { type: TypeFinderSearchCreate.Topic, seed: "some example string" },
  });
  // TODO: Handle 'response' of type FinderSearch
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderSearchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderSearches({ body: { type: TypeFinderSearchCreate.Topic, seed: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSearch
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderSearchCreate](src/models/finder-search-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderSearches(request)`

- **OnSuccess**: <code>[FinderSearch](src/models/finder-search.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderSearchesError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderSearches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesError&gt;</code>, with `result.value` of type <code>[FinderSearch](src/models/finder-search.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderSearchesClone(request: RecruitAffiliatesAi.PostV1FinderSearchesCloneRequest, options?: RequestOptions): ApiPromise&lt;FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesCloneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clone your best affiliates, step two. Spends one search credit and looks for creators like the ones you send, on the profile you send. Leave `profile` out and the creators are read again first, free, as `POST /searches/clone-profile` would.

Poll `GET /searches/{id}` like any search. If it can't start, the credit comes back straight away and the search answers `failed` with `credit_refunded: true`. A profile with no topic, brand or hashtag is refused with `profile_empty` before anything is spent.

Send an `Idempotency-Key`: a retry with the same key answers the first search and never spends twice.

A test key answers a `queued` search that is stored nowhere and never runs. It spends nothing.

Answers 404 `feature_off` while clone search isn't switched on for the deployment.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderSearchesClone({
    body: { country: "some example string" },
  });
  // TODO: Handle 'response' of type FinderSearch
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderSearchesCloneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi
  .postV1FinderSearchesClone({ body: { country: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderSearch
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderCloneSearchCreate](src/models/finder-clone-search-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderSearchesClone(request)`

- **OnSuccess**: <code>[FinderSearch](src/models/finder-search.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderSearchesCloneError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderSearchesClone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesCloneError&gt;</code>, with `result.value` of type <code>[FinderSearch](src/models/finder-search.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1FinderSearchesCloneProfile(request: RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileRequest, options?: RequestOptions): ApiPromise&lt;FinderCloneProfile, RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clone your best affiliates, step one. Send one to ten creators you already rate, as links or as your own prospects, and get back what they have in common: topics, audience, formats, brands they promote, size and hashtags. Free: no credit is spent.

Check the profile, edit it if you like, and send it to `POST /searches/clone`. If `searchable` is false the profile has nothing to search on, so add a topic, a brand or a hashtag first.

A test key reads nobody. It parses the links like a live key and answers a profile with only the platforms filled in.

Answers 404 `feature_off` while clone search isn't switched on for the deployment.

**Scope:** `finder:write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recruitAffiliatesAi.postV1FinderSearchesCloneProfile({ body: {} });
  // TODO: Handle 'response' of type FinderCloneProfile
} catch (err) {
  // TODO: Handle 'err' of type RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recruitAffiliatesAi.postV1FinderSearchesCloneProfile({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinderCloneProfile
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FinderCloneProfileCreate](src/models/finder-clone-profile-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recruitAffiliatesAi.postV1FinderSearchesCloneProfile(request)`

- **OnSuccess**: <code>[FinderCloneProfile](src/models/finder-clone-profile.ts)</code>
- **OnError**: throws <code>[RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError](src/resources/recruit-affiliates-ai.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recruitAffiliatesAi.postV1FinderSearchesCloneProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinderCloneProfile, RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError&gt;</code>, with `result.value` of type <code>[FinderCloneProfile](src/models/finder-clone-profile.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Referrals

> Source: [Referrals](src/resources/referrals.ts)

<details>
<summary><code>getV1Referrals(request: Referrals.GetV1ReferralsRequest, options?: RequestOptions): ApiPromise&lt;ReferralList, Referrals.GetV1ReferralsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A referral is a unique visit, not a person. It moves `visit` -> `lead` -> `converted` and expires at `expires_at`, written from the program's cookie window at creation.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referrals.getV1Referrals({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type ReferralList
} catch (err) {
  // TODO: Handle 'err' of type Referrals.GetV1ReferralsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referrals
  .getV1Referrals({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReferralList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, link |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusAffiliaterailComReferralsApi](src/models/status-affiliaterail-com-referrals-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referrals.getV1Referrals(request)`

- **OnSuccess**: <code>[ReferralList](src/models/referral-list.ts)</code>
- **OnError**: throws <code>[Referrals.GetV1ReferralsError](src/resources/referrals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referrals.getV1Referrals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReferralList, Referrals.GetV1ReferralsError&gt;</code>, with `result.value` of type <code>[ReferralList](src/models/referral-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1ReferralsById(request: Referrals.GetV1ReferralsByIdRequest, options?: RequestOptions): ApiPromise&lt;Referral, Referrals.GetV1ReferralsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referrals.getV1ReferralsById({ id: "ref_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Referral
} catch (err) {
  // TODO: Handle 'err' of type Referrals.GetV1ReferralsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referrals.getV1ReferralsById({ id: "ref_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Referral
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`ref_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, link |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referrals.getV1ReferralsById(request)`

- **OnSuccess**: <code>[Referral](src/models/referral.ts)</code>
- **OnError**: throws <code>[Referrals.GetV1ReferralsByIdError](src/resources/referrals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referrals.getV1ReferralsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Referral, Referrals.GetV1ReferralsByIdError&gt;</code>, with `result.value` of type <code>[Referral](src/models/referral.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reports

> Source: [Reports](src/resources/reports.ts)

<details>
<summary><code>getV1Reports(request: Reports.GetV1ReportsRequest, options?: RequestOptions): ApiPromise&lt;Report, Reports.GetV1ReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clicks, leads, customers, sales, refunds, revenue and commissions, cut by `dimension` over an inclusive range. Rows keyed `direct` are money that arrived without a partner; filtering by partner, group or tag reports that slice of the partner programme and excludes direct money. The window of the same length immediately before `from` rides along as `previous_period` with a basis-point `delta`, so a chart never needs two round trips; pass `compare=none` to skip it. `drill_down_config` says how a row's key becomes a filter.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getV1Reports({ programId: "prg_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Report
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetV1ReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getV1Reports({ programId: "prg_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Report
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | - |
| <code>dimension?</code> | <code>[Dimension](src/models/dimension.ts)</code> | -<br>**Default**: "partner" |
| <code>from?</code> | <code>string</code> | ISO date, inclusive. Defaults to twelve months back. |
| <code>to?</code> | <code>string</code> | ISO date, inclusive. Defaults to now. |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>groupId?</code> | <code>string</code> | - |
| <code>tagId?</code> | <code>string</code> | - |
| <code>granularity?</code> | <code>[Granularity](src/models/granularity.ts)</code> | Bucket size for the period dimension<br>**Default**: "month" |
| <code>compare?</code> | <code>[Compare](src/models/compare.ts)</code> | `previous_period` (the default) returns the preceding window and the delta in the same response<br>**Default**: "previous_period" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getV1Reports(request)`

- **OnSuccess**: <code>[Report](src/models/report.ts)</code>
- **OnError**: throws <code>[Reports.GetV1ReportsError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getV1Reports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Report, Reports.GetV1ReportsError&gt;</code>, with `result.value` of type <code>[Report](src/models/report.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Resources

> Source: [Resources](src/resources/resources.ts)

<details>
<summary><code>deleteV1ResourcesById(request: Resources.DeleteV1ResourcesByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Resources.DeleteV1ResourcesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Files also lose their stored blob, best effort.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resources.deleteV1ResourcesById({ id: "res_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Resources.DeleteV1ResourcesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources.deleteV1ResourcesById({ id: "res_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`res_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.deleteV1ResourcesById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Resources.DeleteV1ResourcesByIdError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.deleteV1ResourcesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Resources.DeleteV1ResourcesByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Resources(request: Resources.GetV1ResourcesRequest, options?: RequestOptions): ApiPromise&lt;ResourceList, Resources.GetV1ResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Everything on the shelf, folders flattened onto each row. Empty `group_ids` and `tag_ids` mean every partner sees it.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resources.getV1Resources({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type ResourceList
} catch (err) {
  // TODO: Handle 'err' of type Resources.GetV1ResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .getV1Resources({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.getV1Resources(request)`

- **OnSuccess**: <code>[ResourceList](src/models/resource-list.ts)</code>
- **OnError**: throws <code>[Resources.GetV1ResourcesError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.getV1Resources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceList, Resources.GetV1ResourcesError&gt;</code>, with `result.value` of type <code>[ResourceList](src/models/resource-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1ResourcesById(request: Resources.GetV1ResourcesByIdRequest, options?: RequestOptions): ApiPromise&lt;Resource, Resources.GetV1ResourcesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resources.getV1ResourcesById({ id: "res_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Resource
} catch (err) {
  // TODO: Handle 'err' of type Resources.GetV1ResourcesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources.getV1ResourcesById({ id: "res_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`res_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.getV1ResourcesById(request)`

- **OnSuccess**: <code>[Resource](src/models/resource.ts)</code>
- **OnError**: throws <code>[Resources.GetV1ResourcesByIdError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.getV1ResourcesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resource, Resources.GetV1ResourcesByIdError&gt;</code>, with `result.value` of type <code>[Resource](src/models/resource.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Resources(request: Resources.PostV1ResourcesRequest, options?: RequestOptions): ApiPromise&lt;Resource, Resources.PostV1ResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A link on the shelf, published straight away unless you say otherwise. File uploads happen in the dashboard.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resources.postV1Resources({
    body: { programId: "some example string", title: "some example string", url: "https://example.com" },
  });
  // TODO: Handle 'response' of type Resource
} catch (err) {
  // TODO: Handle 'err' of type Resources.PostV1ResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .postV1Resources({
    body: { programId: "some example string", title: "some example string", url: "https://example.com" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ResourceCreate](src/models/resource-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.postV1Resources(request)`

- **OnSuccess**: <code>[Resource](src/models/resource.ts)</code>
- **OnError**: throws <code>[Resources.PostV1ResourcesError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.postV1Resources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resource, Resources.PostV1ResourcesError&gt;</code>, with `result.value` of type <code>[Resource](src/models/resource.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1ResourcesById(request: Resources.PostV1ResourcesByIdRequest, options?: RequestOptions): ApiPromise&lt;Resource, Resources.PostV1ResourcesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Title, folder, audience scoping and `published`; `url` on links only. Moving folders puts the resource at the end of the new one.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resources.postV1ResourcesById({ id: "res_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Resource
} catch (err) {
  // TODO: Handle 'err' of type Resources.PostV1ResourcesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .postV1ResourcesById({ id: "res_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`res_…`) |
| <code>body</code> | <code>[ResourceUpdate](src/models/resource-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.postV1ResourcesById(request)`

- **OnSuccess**: <code>[Resource](src/models/resource.ts)</code>
- **OnError**: throws <code>[Resources.PostV1ResourcesByIdError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.postV1ResourcesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resource, Resources.PostV1ResourcesByIdError&gt;</code>, with `result.value` of type <code>[Resource](src/models/resource.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Risk

> Source: [Risk](src/resources/risk.ts)

<details>
<summary><code>getV1RiskFlags(request: Risk.GetV1RiskFlagsRequest, options?: RequestOptions): ApiPromise&lt;RiskFlagList, Risk.GetV1RiskFlagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Highest severity first, newest first within one. `evidence` carries what the check saw. New flags are created by the risk checks, which run on plans with fraud monitoring; history stays readable on every plan.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.risk.getV1RiskFlags({ programId: "some example string" });
  // TODO: Handle 'response' of type RiskFlagList
} catch (err) {
  // TODO: Handle 'err' of type Risk.GetV1RiskFlagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.risk.getV1RiskFlags({ programId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RiskFlagList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusOpen](src/models/status-open.ts)</code> | - |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 50 |
| <code>offset?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.risk.getV1RiskFlags(request)`

- **OnSuccess**: <code>[RiskFlagList](src/models/risk-flag-list.ts)</code>
- **OnError**: throws <code>[Risk.GetV1RiskFlagsError](src/resources/risk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.risk.getV1RiskFlags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RiskFlagList, Risk.GetV1RiskFlagsError&gt;</code>, with `result.value` of type <code>[RiskFlagList](src/models/risk-flag-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1RiskFlagsById(request: Risk.GetV1RiskFlagsByIdRequest, options?: RequestOptions): ApiPromise&lt;RiskFlag, Risk.GetV1RiskFlagsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.risk.getV1RiskFlagsById({ id: "some example string" });
  // TODO: Handle 'response' of type RiskFlag
} catch (err) {
  // TODO: Handle 'err' of type Risk.GetV1RiskFlagsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.risk.getV1RiskFlagsById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RiskFlag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.risk.getV1RiskFlagsById(request)`

- **OnSuccess**: <code>[RiskFlag](src/models/risk-flag.ts)</code>
- **OnError**: throws <code>[Risk.GetV1RiskFlagsByIdError](src/resources/risk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.risk.getV1RiskFlagsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RiskFlag, Risk.GetV1RiskFlagsByIdError&gt;</code>, with `result.value` of type <code>[RiskFlag](src/models/risk-flag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1RiskFlagsByIdResolve(request: Risk.PostV1RiskFlagsByIdResolveRequest, options?: RequestOptions): ApiPromise&lt;RiskFlag, Risk.PostV1RiskFlagsByIdResolveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Closes the flag as `resolved` (acted on) or `dismissed` (false alarm). The note is required: it is the audit trail for why a fraud signal was waved through or acted on, and the change lands in the audit log naming your API key.

**Scope:** `write`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.risk.postV1RiskFlagsByIdResolve({
    id: "some example string",
    body: { note: "some example string" },
  });
  // TODO: Handle 'response' of type RiskFlag
} catch (err) {
  // TODO: Handle 'err' of type Risk.PostV1RiskFlagsByIdResolveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.risk
  .postV1RiskFlagsByIdResolve({ id: "some example string", body: { note: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RiskFlag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>body</code> | <code>[RiskFlagResolve](src/models/risk-flag-resolve.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.risk.postV1RiskFlagsByIdResolve(request)`

- **OnSuccess**: <code>[RiskFlag](src/models/risk-flag.ts)</code>
- **OnError**: throws <code>[Risk.PostV1RiskFlagsByIdResolveError](src/resources/risk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.risk.postV1RiskFlagsByIdResolve(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RiskFlag, Risk.PostV1RiskFlagsByIdResolveError&gt;</code>, with `result.value` of type <code>[RiskFlag](src/models/risk-flag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sales

> Source: [Sales](src/resources/sales.ts)

<details>
<summary><code>getV1Sales(request: Sales.GetV1SalesRequest, options?: RequestOptions): ApiPromise&lt;SaleList, Sales.GetV1SalesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sales.getV1Sales({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type SaleList
} catch (err) {
  // TODO: Handle 'err' of type Sales.GetV1SalesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sales
  .getV1Sales({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SaleList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, customer |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>customerId?</code> | <code>string</code> | - |
| <code>occurredAfter?</code> | <code>string</code> | - |
| <code>occurredBefore?</code> | <code>string</code> | - |
| <code>refunded?</code> | <code>[Refunded](src/models/refunded.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sales.getV1Sales(request)`

- **OnSuccess**: <code>[SaleList](src/models/sale-list.ts)</code>
- **OnError**: throws <code>[Sales.GetV1SalesError](src/resources/sales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sales.getV1Sales(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SaleList, Sales.GetV1SalesError&gt;</code>, with `result.value` of type <code>[SaleList](src/models/sale-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1SalesById(request: Sales.GetV1SalesByIdRequest, options?: RequestOptions): ApiPromise&lt;Sale, Sales.GetV1SalesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sales.getV1SalesById({ id: "sale_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Sale
} catch (err) {
  // TODO: Handle 'err' of type Sales.GetV1SalesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sales.getV1SalesById({ id: "sale_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Sale
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`sale_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner, customer |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sales.getV1SalesById(request)`

- **OnSuccess**: <code>[Sale](src/models/sale.ts)</code>
- **OnError**: throws <code>[Sales.GetV1SalesByIdError](src/resources/sales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sales.getV1SalesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Sale, Sales.GetV1SalesByIdError&gt;</code>, with `result.value` of type <code>[Sale](src/models/sale.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Sales(request: Sales.PostV1SalesRequest, options?: RequestOptions): ApiPromise&lt;SaleWithOutcome, Sales.PostV1SalesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Charge -> sale -> commission -> balance, atomically, through the same writer the processor webhooks use. Idempotent on `external_charge_id`: sending the same charge twice returns the same sale with a 200 instead of a 201. `amount_minor` is gross; tax is subtracted before the rate when the program commissions on net revenue. The response says explicitly whether money followed: `activity_outcome` is `commission_created` or `sale_recorded`, and a sale that paid nobody carries machine-readable `warnings` instead of failing the call. Customer auto-enrol runs on processor webhooks, not on this endpoint. Charge ids are unique per program, so another program using the same id never affects yours. A charge id already recorded in your program in the other mode (a test-mode id sent with a live key, or the reverse) answers 409 `external_charge_id_taken` with no sale fields.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sales.postV1Sales({
    body: {
      programId: "some example string",
      customerId: "some example string",
      externalChargeId: "some example string",
      amountMinor: 1,
      currency: "some example string",
    },
  });
  // TODO: Handle 'response' of type SaleWithOutcome
} catch (err) {
  // TODO: Handle 'err' of type Sales.PostV1SalesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sales
  .postV1Sales({
    body: {
      programId: "some example string",
      customerId: "some example string",
      externalChargeId: "some example string",
      amountMinor: 1,
      currency: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SaleWithOutcome
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SaleCreate](src/models/sale-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sales.postV1Sales(request)`

- **OnSuccess**: <code>[SaleWithOutcome](src/models/sale-with-outcome.ts)</code>
- **OnError**: throws <code>[Sales.PostV1SalesError](src/resources/sales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sales.postV1Sales(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SaleWithOutcome, Sales.PostV1SalesError&gt;</code>, with `result.value` of type <code>[SaleWithOutcome](src/models/sale-with-outcome.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1SalesByIdRefund(request: Sales.PostV1SalesByIdRefundRequest, options?: RequestOptions): ApiPromise&lt;RefundResult, Sales.PostV1SalesByIdRefundError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Voids the sale's unpaid commissions; an already-paid commission becomes a clawback against the partner's next balance. Replay-safe: refunding twice is a no-op.

**Scope:** `commissions:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sales.postV1SalesByIdRefund({ id: "sale_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type RefundResult
} catch (err) {
  // TODO: Handle 'err' of type Sales.PostV1SalesByIdRefundError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sales.postV1SalesByIdRefund({ id: "sale_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RefundResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`sale_…`) |
| <code>body?</code> | <code>[V1SalesRefundRequest](src/models/v1-sales-refund-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sales.postV1SalesByIdRefund(request)`

- **OnSuccess**: <code>[RefundResult](src/models/refund-result.ts)</code>
- **OnError**: throws <code>[Sales.PostV1SalesByIdRefundError](src/resources/sales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sales.postV1SalesByIdRefund(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RefundResult, Sales.PostV1SalesByIdRefundError&gt;</code>, with `result.value` of type <code>[RefundResult](src/models/refund-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>deleteV1TagsById(request: Tags.DeleteV1TagsByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, Tags.DeleteV1TagsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.deleteV1TagsById({ id: "tag_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type Tags.DeleteV1TagsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.deleteV1TagsById({ id: "tag_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`tag_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.deleteV1TagsById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[Tags.DeleteV1TagsByIdError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.deleteV1TagsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, Tags.DeleteV1TagsByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1Tags(request: Tags.GetV1TagsRequest, options?: RequestOptions): ApiPromise&lt;TagList, Tags.GetV1TagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags are the free second axis: commission rules, campaigns, notifications and resources can all target them.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.getV1Tags({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" });
  // TODO: Handle 'response' of type TagList
} catch (err) {
  // TODO: Handle 'err' of type Tags.GetV1TagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .getV1Tags({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TagList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.getV1Tags(request)`

- **OnSuccess**: <code>[TagList](src/models/tag-list.ts)</code>
- **OnError**: throws <code>[Tags.GetV1TagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.getV1Tags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TagList, Tags.GetV1TagsError&gt;</code>, with `result.value` of type <code>[TagList](src/models/tag-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1TagsById(request: Tags.GetV1TagsByIdRequest, options?: RequestOptions): ApiPromise&lt;Tag, Tags.GetV1TagsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.getV1TagsById({ id: "tag_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type Tag
} catch (err) {
  // TODO: Handle 'err' of type Tags.GetV1TagsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.getV1TagsById({ id: "tag_7uSyy9FqVLCFWrdPeZaK" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Tag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`tag_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.getV1TagsById(request)`

- **OnSuccess**: <code>[Tag](src/models/tag.ts)</code>
- **OnError**: throws <code>[Tags.GetV1TagsByIdError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.getV1TagsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Tag, Tags.GetV1TagsByIdError&gt;</code>, with `result.value` of type <code>[Tag](src/models/tag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1Tags(request: Tags.PostV1TagsRequest, options?: RequestOptions): ApiPromise&lt;Tag, Tags.PostV1TagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.postV1Tags({
    body: { programId: "some example string", name: "some example string" },
  });
  // TODO: Handle 'response' of type Tag
} catch (err) {
  // TODO: Handle 'err' of type Tags.PostV1TagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .postV1Tags({ body: { programId: "some example string", name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Tag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[TagCreate](src/models/tag-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.postV1Tags(request)`

- **OnSuccess**: <code>[Tag](src/models/tag.ts)</code>
- **OnError**: throws <code>[Tags.PostV1TagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.postV1Tags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Tag, Tags.PostV1TagsError&gt;</code>, with `result.value` of type <code>[Tag](src/models/tag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1TagsById(request: Tags.PostV1TagsByIdRequest, options?: RequestOptions): ApiPromise&lt;Tag, Tags.PostV1TagsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `partners:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.postV1TagsById({ id: "tag_7uSyy9FqVLCFWrdPeZaK", body: {} });
  // TODO: Handle 'response' of type Tag
} catch (err) {
  // TODO: Handle 'err' of type Tags.PostV1TagsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.postV1TagsById({ id: "tag_7uSyy9FqVLCFWrdPeZaK", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Tag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`tag_…`) |
| <code>body</code> | <code>[TagUpdate](src/models/tag-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.postV1TagsById(request)`

- **OnSuccess**: <code>[Tag](src/models/tag.ts)</code>
- **OnError**: throws <code>[Tags.PostV1TagsByIdError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.postV1TagsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Tag, Tags.PostV1TagsByIdError&gt;</code>, with `result.value` of type <code>[Tag](src/models/tag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TaxForms

> Source: [TaxForms](src/resources/tax-forms.ts)

<details>
<summary><code>getV1TaxFormStatuses(request: TaxForms.GetV1TaxFormStatusesRequest, options?: RequestOptions): ApiPromise&lt;TaxFormStatusList, TaxForms.GetV1TaxFormStatusesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.taxForms.getV1TaxFormStatuses({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type TaxFormStatusList
} catch (err) {
  // TODO: Handle 'err' of type TaxForms.GetV1TaxFormStatusesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taxForms
  .getV1TaxFormStatuses({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TaxFormStatusList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |
| <code>partnerId?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[StatusAffiliaterailComTaxFormsApi](src/models/status-affiliaterail-com-tax-forms-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taxForms.getV1TaxFormStatuses(request)`

- **OnSuccess**: <code>[TaxFormStatusList](src/models/tax-form-status-list.ts)</code>
- **OnError**: throws <code>[TaxForms.GetV1TaxFormStatusesError](src/resources/tax-forms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taxForms.getV1TaxFormStatuses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TaxFormStatusList, TaxForms.GetV1TaxFormStatusesError&gt;</code>, with `result.value` of type <code>[TaxFormStatusList](src/models/tax-form-status-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1TaxFormStatusesById(request: TaxForms.GetV1TaxFormStatusesByIdRequest, options?: RequestOptions): ApiPromise&lt;TaxFormStatus, TaxForms.GetV1TaxFormStatusesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.taxForms.getV1TaxFormStatusesById({ id: "tax_7uSyy9FqVLCFWrdPeZaK" });
  // TODO: Handle 'response' of type TaxFormStatus
} catch (err) {
  // TODO: Handle 'err' of type TaxForms.GetV1TaxFormStatusesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taxForms
  .getV1TaxFormStatusesById({ id: "tax_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TaxFormStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`tax_…`) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | Relations to embed: partner |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taxForms.getV1TaxFormStatusesById(request)`

- **OnSuccess**: <code>[TaxFormStatus](src/models/tax-form-status.ts)</code>
- **OnError**: throws <code>[TaxForms.GetV1TaxFormStatusesByIdError](src/resources/tax-forms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taxForms.getV1TaxFormStatusesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TaxFormStatus, TaxForms.GetV1TaxFormStatusesByIdError&gt;</code>, with `result.value` of type <code>[TaxFormStatus](src/models/tax-form-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhookEndpoints

> Source: [WebhookEndpoints](src/resources/webhook-endpoints.ts)

<details>
<summary><code>deleteV1WebhookEndpointsById(request: WebhookEndpoints.DeleteV1WebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise&lt;Deleted, WebhookEndpoints.DeleteV1WebhookEndpointsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `webhooks:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.deleteV1WebhookEndpointsById({
    id: "whe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type Deleted
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.DeleteV1WebhookEndpointsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .deleteV1WebhookEndpointsById({ id: "whe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.deleteV1WebhookEndpointsById(request)`

- **OnSuccess**: <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.DeleteV1WebhookEndpointsByIdError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.deleteV1WebhookEndpointsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deleted, WebhookEndpoints.DeleteV1WebhookEndpointsByIdError&gt;</code>, with `result.value` of type <code>[Deleted](src/models/deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1WebhookEndpoints(request: WebhookEndpoints.GetV1WebhookEndpointsRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpointList, WebhookEndpoints.GetV1WebhookEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The event catalogue, payload examples and signature verification are published at https://app.affiliaterail.com/webhooks/llms.txt.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.getV1WebhookEndpoints({
    programId: "prg_7uSyy9FqVLCFWrdPeZaK",
    limit: "25",
  });
  // TODO: Handle 'response' of type WebhookEndpointList
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.GetV1WebhookEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .getV1WebhookEndpoints({ programId: "prg_7uSyy9FqVLCFWrdPeZaK", limit: "25" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpointList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>programId</code> | <code>string</code> | Required on every list |
| <code>limit?</code> | <code>string</code> | 1 to 100, default 25 |
| <code>startingAfter?</code> | <code>string</code> | Object id; returns the page after it (older) |
| <code>endingBefore?</code> | <code>string</code> | Object id; returns the page before it (newer) |
| <code>expand?</code> | <code>[Expand](src/models/unions/expand.ts)</code> | No relations on this resource |
| <code>include?</code> | <code>[Include](src/models/unions/include.ts)</code> | Nothing to include on this resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.getV1WebhookEndpoints(request)`

- **OnSuccess**: <code>[WebhookEndpointList](src/models/webhook-endpoint-list.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.GetV1WebhookEndpointsError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.getV1WebhookEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpointList, WebhookEndpoints.GetV1WebhookEndpointsError&gt;</code>, with `result.value` of type <code>[WebhookEndpointList](src/models/webhook-endpoint-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1WebhookEndpointsById(request: WebhookEndpoints.GetV1WebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpoint, WebhookEndpoints.GetV1WebhookEndpointsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.getV1WebhookEndpointsById({
    id: "whe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type WebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.GetV1WebhookEndpointsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .getV1WebhookEndpointsById({ id: "whe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.getV1WebhookEndpointsById(request)`

- **OnSuccess**: <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.GetV1WebhookEndpointsByIdError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.getV1WebhookEndpointsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpoint, WebhookEndpoints.GetV1WebhookEndpointsByIdError&gt;</code>, with `result.value` of type <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1WebhookEndpointsByIdDeliveries(request: WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesRequest, options?: RequestOptions): ApiPromise&lt;V1WebhookEndpointsDeliveriesResponse, WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The last 50 attempts: status, attempt count, response code, and the exact body we sent.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.getV1WebhookEndpointsByIdDeliveries({
    id: "whe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type V1WebhookEndpointsDeliveriesResponse
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .getV1WebhookEndpointsByIdDeliveries({ id: "whe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1WebhookEndpointsDeliveriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.getV1WebhookEndpointsByIdDeliveries(request)`

- **OnSuccess**: <code>[V1WebhookEndpointsDeliveriesResponse](src/models/v1-webhook-endpoints-deliveries-response.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.getV1WebhookEndpointsByIdDeliveries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1WebhookEndpointsDeliveriesResponse, WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError&gt;</code>, with `result.value` of type <code>[V1WebhookEndpointsDeliveriesResponse](src/models/v1-webhook-endpoints-deliveries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV1WebhookEvents(options?: RequestOptions): ApiPromise&lt;V1WebhookEventsResponse, WebhookEndpoints.GetV1WebhookEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every event type an endpoint can subscribe to, with a description and an example payload.

**Scope:** `read`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.getV1WebhookEvents();
  // TODO: Handle 'response' of type V1WebhookEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.GetV1WebhookEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints.getV1WebhookEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1WebhookEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.getV1WebhookEvents()`

- **OnSuccess**: <code>[V1WebhookEventsResponse](src/models/v1-webhook-events-response.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.GetV1WebhookEventsError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.getV1WebhookEvents().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1WebhookEventsResponse, WebhookEndpoints.GetV1WebhookEventsError&gt;</code>, with `result.value` of type <code>[V1WebhookEventsResponse](src/models/v1-webhook-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1WebhookDeliveriesByIdReplay(request: WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayRequest, options?: RequestOptions): ApiPromise&lt;V1WebhookDeliveriesReplayResponse, WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues a fresh delivery carrying the original payload and the original `webhook-id`, so a consumer that de-duplicates is unaffected. The original log row stays exactly as it was.

**Scope:** `webhooks:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.postV1WebhookDeliveriesByIdReplay({
    id: "whd_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type V1WebhookDeliveriesReplayResponse
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .postV1WebhookDeliveriesByIdReplay({ id: "whd_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1WebhookDeliveriesReplayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whd_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.postV1WebhookDeliveriesByIdReplay(request)`

- **OnSuccess**: <code>[V1WebhookDeliveriesReplayResponse](src/models/v1-webhook-deliveries-replay-response.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.postV1WebhookDeliveriesByIdReplay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1WebhookDeliveriesReplayResponse, WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError&gt;</code>, with `result.value` of type <code>[V1WebhookDeliveriesReplayResponse](src/models/v1-webhook-deliveries-replay-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1WebhookEndpoints(request: WebhookEndpoints.PostV1WebhookEndpointsRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

HTTPS, public address only. The response carries `secret` exactly once.

**Scope:** `webhooks:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.postV1WebhookEndpoints({
    body: { programId: "some example string", url: "https://example.com" },
  });
  // TODO: Handle 'response' of type WebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.PostV1WebhookEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .postV1WebhookEndpoints({ body: { programId: "some example string", url: "https://example.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[WebhookEndpointCreate](src/models/webhook-endpoint-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.postV1WebhookEndpoints(request)`

- **OnSuccess**: <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.PostV1WebhookEndpointsError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.postV1WebhookEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsError&gt;</code>, with `result.value` of type <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1WebhookEndpointsById(request: WebhookEndpoints.PostV1WebhookEndpointsByIdRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Scope:** `webhooks:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.postV1WebhookEndpointsById({
    id: "whe_7uSyy9FqVLCFWrdPeZaK",
    body: {},
  });
  // TODO: Handle 'response' of type WebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.PostV1WebhookEndpointsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .postV1WebhookEndpointsById({ id: "whe_7uSyy9FqVLCFWrdPeZaK", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whe_…`) |
| <code>body</code> | <code>[WebhookEndpointUpdate](src/models/webhook-endpoint-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.postV1WebhookEndpointsById(request)`

- **OnSuccess**: <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.PostV1WebhookEndpointsByIdError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.postV1WebhookEndpointsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdError&gt;</code>, with `result.value` of type <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1WebhookEndpointsByIdPing(request: WebhookEndpoints.PostV1WebhookEndpointsByIdPingRequest, options?: RequestOptions): ApiPromise&lt;V1WebhookEndpointsPingResponse, WebhookEndpoints.PostV1WebhookEndpointsByIdPingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delivers a sample event to the endpoint right now, once, and reports what came back. If it can't be sent from here straight away, `outcome` is `pending` and `response_status` is null: the delivery is queued and goes out within five minutes, and its result appears in the delivery log. The delivery lands in the log like any other, so you can see exactly what was sent, and it carries both signature schemes.

**Scope:** `webhooks:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.postV1WebhookEndpointsByIdPing({
    id: "whe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type V1WebhookEndpointsPingResponse
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.PostV1WebhookEndpointsByIdPingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .postV1WebhookEndpointsByIdPing({ id: "whe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1WebhookEndpointsPingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whe_…`) |
| <code>body?</code> | <code>[V1WebhookEndpointsPingRequest](src/models/v1-webhook-endpoints-ping-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.postV1WebhookEndpointsByIdPing(request)`

- **OnSuccess**: <code>[V1WebhookEndpointsPingResponse](src/models/v1-webhook-endpoints-ping-response.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.PostV1WebhookEndpointsByIdPingError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.postV1WebhookEndpointsByIdPing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1WebhookEndpointsPingResponse, WebhookEndpoints.PostV1WebhookEndpointsByIdPingError&gt;</code>, with `result.value` of type <code>[V1WebhookEndpointsPingResponse](src/models/v1-webhook-endpoints-ping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV1WebhookEndpointsByIdRotateSecret(request: WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretRequest, options?: RequestOptions): ApiPromise&lt;WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deliveries after this call are signed with the new secret, and with the old one as well for 24 hours (two `v1=` entries in `Rail-Signature`), so you can swap at your own pace.

**Scope:** `webhooks:write` (or `write`)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhookEndpoints.postV1WebhookEndpointsByIdRotateSecret({
    id: "whe_7uSyy9FqVLCFWrdPeZaK",
  });
  // TODO: Handle 'response' of type WebhookEndpoint
} catch (err) {
  // TODO: Handle 'err' of type WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhookEndpoints
  .postV1WebhookEndpointsByIdRotateSecret({ id: "whe_7uSyy9FqVLCFWrdPeZaK" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEndpoint
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Prefixed id (`whe_…`) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhookEndpoints.postV1WebhookEndpointsByIdRotateSecret(request)`

- **OnSuccess**: <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: throws <code>[WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError](src/resources/webhook-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhookEndpoints.postV1WebhookEndpointsByIdRotateSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError&gt;</code>, with `result.value` of type <code>[WebhookEndpoint](src/models/webhook-endpoint.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AffiliaterailComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

