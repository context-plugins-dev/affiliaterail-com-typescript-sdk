import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { finderErrorInternalSchema, type FinderError } from "../models/finder-error.js";
import {
  finderWebhookDeletedInternalSchema,
  type FinderWebhookDeleted,
} from "../models/finder-webhook-deleted.js";
import {
  finderWebhookDeliveryPageInternalSchema,
  type FinderWebhookDeliveryPage,
} from "../models/finder-webhook-delivery-page.js";
import {
  finderWebhookEndpointCreateInternalSchema,
  type FinderWebhookEndpointCreate,
} from "../models/finder-webhook-endpoint-create.js";
import {
  finderWebhookEndpointPageInternalSchema,
  type FinderWebhookEndpointPage,
} from "../models/finder-webhook-endpoint-page.js";
import {
  finderWebhookEndpointUpdateSchema,
  type FinderWebhookEndpointUpdate,
} from "../models/finder-webhook-endpoint-update.js";
import {
  finderWebhookEndpointWithSecretInternalSchema,
  type FinderWebhookEndpointWithSecret,
} from "../models/finder-webhook-endpoint-with-secret.js";
import {
  finderWebhookEndpointInternalSchema,
  type FinderWebhookEndpoint,
} from "../models/finder-webhook-endpoint.js";
import {
  finderWebhookReplayInternalSchema,
  type FinderWebhookReplay,
} from "../models/finder-webhook-replay.js";
import {
  finderWebhookTestResultInternalSchema,
  type FinderWebhookTestResult,
} from "../models/finder-webhook-test-result.js";
import { finderWebhookTestSchema, type FinderWebhookTest } from "../models/finder-webhook-test.js";
import type { Servers } from "../servers.js";

export class RecruitAffiliatesWebhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a webhook endpoint
   *
   * @remarks
   * Deletes the endpoint and its delivery log. You can't undo it.
   *
   * **Scope:** `finder:write`
   *
   * @returns Deleted
   *
   * @throws {@link RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1FinderWebhookEndpointsById(
    request: RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderWebhookDeleted, RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderWebhookDeletedInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.DeleteV1FinderWebhookEndpointsByIdError,
      },
      options,
    );
  }

  /**
   * List webhook endpoints
   *
   * @remarks
   * Your endpoints, oldest first. Secrets are never listed. The events and their payloads are on
   * the webhooks docs page.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Webhook endpoints
   *
   * @throws {@link RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderWebhookEndpoints(
    request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderWebhookEndpointPage, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderWebhookEndpointPageInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsError,
      },
      options,
    );
  }

  /**
   * Retrieve a webhook endpoint
   *
   * @remarks
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The endpoint
   *
   * @throws {@link RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderWebhookEndpointsById(
    request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderWebhookEndpoint, RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderWebhookEndpointInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdError,
      },
      options,
    );
  }

  /**
   * Recent deliveries
   *
   * @remarks
   * The endpoint's last 50 deliveries, newest first, with the full request and response.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Deliveries, newest first
   *
   * @throws {@link RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderWebhookEndpointsByIdDeliveries(
    request: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    FinderWebhookDeliveryPage,
    RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints/{id}/deliveries"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderWebhookDeliveryPageInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.GetV1FinderWebhookEndpointsByIdDeliveriesError,
      },
      options,
    );
  }

  /**
   * Replay a delivery
   *
   * @remarks
   * Sends a past delivery again as a new one, with the same body and the same `webhook-id`, so a
   * receiver that skips repeats stays safe. Deliveries from the last 30 days only.
   *
   * **Scope:** `finder:write`
   *
   * @returns The new delivery
   *
   * @throws {@link RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderWebhookDeliveriesByIdReplay(
    request: RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderWebhookReplay, RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/webhook_deliveries/{id}/replay"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderWebhookReplayInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.PostV1FinderWebhookDeliveriesByIdReplayError,
      },
      options,
    );
  }

  /**
   * Create a webhook endpoint
   *
   * @remarks
   * A public https:// address, or a Slack incoming webhook address with `kind: "slack"`. The answer
   * carries `secret` this once. A test key always makes a test endpoint.
   *
   * **Scope:** `finder:write`
   *
   * @returns The new endpoint, with its secret
   *
   * @throws {@link RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderWebhookEndpoints(
    request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    FinderWebhookEndpointWithSecret,
    RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderWebhookEndpointCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderWebhookEndpointWithSecretInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsError,
      },
      options,
    );
  }

  /**
   * Turn a webhook endpoint off or on
   *
   * @remarks
   * `enabled: false` stops deliveries. Turn it back on and it gets what happens next. Events from
   * while it was off aren't sent.
   *
   * **Scope:** `finder:write`
   *
   * @returns The endpoint
   *
   * @throws {@link RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderWebhookEndpointsById(
    request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderWebhookEndpoint, RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderWebhookEndpointUpdateSchema },
      },
      {
        success: { kind: "json", schema: finderWebhookEndpointInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdError,
      },
      options,
    );
  }

  /**
   * Rotate the signing secret
   *
   * @remarks
   * A new secret now. For 24 hours we sign with both, so you can swap at your own pace. The answer
   * carries the new `secret` this once.
   *
   * **Scope:** `finder:write`
   *
   * @returns The endpoint, with its new secret
   *
   * @throws {@link RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderWebhookEndpointsByIdRotateSecret(
    request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<
    FinderWebhookEndpointWithSecret,
    RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints/{id}/rotate_secret"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderWebhookEndpointWithSecretInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdRotateSecretError,
      },
      options,
    );
  }

  /**
   * Send a test event
   *
   * @remarks
   * Sends one sample event to the endpoint now, once, and says what came back. It's marked
   * `livemode: false` and isn't retried. It lands in the delivery log like any other.
   *
   * **Scope:** `finder:write`
   *
   * @returns What the one attempt did
   *
   * @throws {@link RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderWebhookEndpointsByIdTest(
    request: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestRequest,
    options?: RequestOptions,
  ): ApiPromise<
    FinderWebhookTestResult,
    RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/webhook_endpoints/{id}/test"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => finderWebhookTestSchema)),
        },
      },
      {
        success: { kind: "json", schema: finderWebhookTestResultInternalSchema },
        errorFactory: RecruitAffiliatesWebhooks.PostV1FinderWebhookEndpointsByIdTestError,
      },
      options,
    );
  }
}

export namespace RecruitAffiliatesWebhooks {
  export type DeleteV1FinderWebhookEndpointsByIdRequest = {
    /** Prefixed id (`fwe_…`) */
    id: string;
  };

  export const deleteV1FinderWebhookEndpointsByIdRequestSchema: Schema<DeleteV1FinderWebhookEndpointsByIdRequest> =
    s.lazySchema(() =>
      s.object<DeleteV1FinderWebhookEndpointsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwe_")),
      }),
    );

  export class DeleteV1FinderWebhookEndpointsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1FinderWebhookEndpointsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderWebhookEndpointsRequest = {
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export class GetV1FinderWebhookEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderWebhookEndpointsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderWebhookEndpointsByIdRequest = {
    /** Prefixed id (`fwe_…`) */
    id: string;
  };

  export const getV1FinderWebhookEndpointsByIdRequestSchema: Schema<GetV1FinderWebhookEndpointsByIdRequest> =
    s.lazySchema(() =>
      s.object<GetV1FinderWebhookEndpointsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwe_")),
      }),
    );

  export class GetV1FinderWebhookEndpointsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderWebhookEndpointsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderWebhookEndpointsByIdDeliveriesRequest = {
    /** Prefixed id (`fwe_…`) */
    id: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderWebhookEndpointsByIdDeliveriesRequestSchema: Schema<GetV1FinderWebhookEndpointsByIdDeliveriesRequest> =
    s.lazySchema(() =>
      s.object<GetV1FinderWebhookEndpointsByIdDeliveriesRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwe_")),
        limit: s.optional(s.string()),
        cursor: s.optional(s.string()),
      }),
    );

  export class GetV1FinderWebhookEndpointsByIdDeliveriesError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderWebhookEndpointsByIdDeliveriesError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderWebhookDeliveriesByIdReplayRequest = {
    /** Prefixed id (`fwd_…`) */
    id: string;
  };

  export const postV1FinderWebhookDeliveriesByIdReplayRequestSchema: Schema<PostV1FinderWebhookDeliveriesByIdReplayRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderWebhookDeliveriesByIdReplayRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwd_")),
      }),
    );

  export class PostV1FinderWebhookDeliveriesByIdReplayError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderWebhookDeliveriesByIdReplayError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderWebhookEndpointsRequest = {
    body: FinderWebhookEndpointCreate;
  };

  export class PostV1FinderWebhookEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderWebhookEndpointsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderWebhookEndpointsByIdRequest = {
    /** Prefixed id (`fwe_…`) */
    id: string;
    body: FinderWebhookEndpointUpdate;
  };

  export const postV1FinderWebhookEndpointsByIdRequestSchema: Schema<PostV1FinderWebhookEndpointsByIdRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderWebhookEndpointsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwe_")),
        body: finderWebhookEndpointUpdateSchema,
      }),
    );

  export class PostV1FinderWebhookEndpointsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderWebhookEndpointsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderWebhookEndpointsByIdRotateSecretRequest = {
    /** Prefixed id (`fwe_…`) */
    id: string;
  };

  export const postV1FinderWebhookEndpointsByIdRotateSecretRequestSchema: Schema<PostV1FinderWebhookEndpointsByIdRotateSecretRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderWebhookEndpointsByIdRotateSecretRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwe_")),
      }),
    );

  export class PostV1FinderWebhookEndpointsByIdRotateSecretError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderWebhookEndpointsByIdRotateSecretError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderWebhookEndpointsByIdTestRequest = {
    /** Prefixed id (`fwe_…`) */
    id: string;
    body?: FinderWebhookTest;
  };

  export const postV1FinderWebhookEndpointsByIdTestRequestSchema: Schema<PostV1FinderWebhookEndpointsByIdTestRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderWebhookEndpointsByIdTestRequest>({
        id: s.string().check(s.pattern("^(sample_)?fwe_")),
        body: s.optional(s.lazy(() => finderWebhookTestSchema)),
      }),
    );

  export class PostV1FinderWebhookEndpointsByIdTestError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderWebhookEndpointsByIdTestError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }
}
