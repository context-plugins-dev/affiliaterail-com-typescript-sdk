import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deletedInternalSchema, type Deleted } from "../models/deleted.js";
import { errorSchema, type Error } from "../models/error.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import {
  v1WebhookDeliveriesReplayResponseSchema,
  type V1WebhookDeliveriesReplayResponse,
} from "../models/v1-webhook-deliveries-replay-response.js";
import {
  v1WebhookEndpointsDeliveriesResponseSchema,
  type V1WebhookEndpointsDeliveriesResponse,
} from "../models/v1-webhook-endpoints-deliveries-response.js";
import {
  v1WebhookEndpointsPingRequestSchema,
  type V1WebhookEndpointsPingRequest,
} from "../models/v1-webhook-endpoints-ping-request.js";
import {
  v1WebhookEndpointsPingResponseSchema,
  type V1WebhookEndpointsPingResponse,
} from "../models/v1-webhook-endpoints-ping-response.js";
import {
  v1WebhookEventsResponseSchema,
  type V1WebhookEventsResponse,
} from "../models/v1-webhook-events-response.js";
import {
  webhookEndpointCreateInternalSchema,
  type WebhookEndpointCreate,
} from "../models/webhook-endpoint-create.js";
import {
  webhookEndpointListInternalSchema,
  type WebhookEndpointList,
} from "../models/webhook-endpoint-list.js";
import {
  webhookEndpointUpdateInternalSchema,
  webhookEndpointUpdateSchema,
  type WebhookEndpointUpdate,
} from "../models/webhook-endpoint-update.js";
import { webhookEndpointInternalSchema, type WebhookEndpoint } from "../models/webhook-endpoint.js";
import type { Servers } from "../servers.js";

export class WebhookEndpoints {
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
   * **Scope:** `webhooks:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link WebhookEndpoints.DeleteV1WebhookEndpointsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1WebhookEndpointsById(
    request: WebhookEndpoints.DeleteV1WebhookEndpointsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, WebhookEndpoints.DeleteV1WebhookEndpointsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: WebhookEndpoints.DeleteV1WebhookEndpointsByIdError,
      },
      options,
    );
  }

  /**
   * List webhook endpoints
   *
   * @remarks
   * The event catalogue, payload examples and signature verification are published at
   * https://app.affiliaterail.com/webhooks/llms.txt.
   *
   * **Scope:** `read`
   *
   * @returns Endpoints
   *
   * @throws {@link WebhookEndpoints.GetV1WebhookEndpointsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1WebhookEndpoints(
    request: WebhookEndpoints.GetV1WebhookEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpointList, WebhookEndpoints.GetV1WebhookEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEndpointListInternalSchema },
        errorFactory: WebhookEndpoints.GetV1WebhookEndpointsError,
      },
      options,
    );
  }

  /**
   * Retrieve a webhook endpoint
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The endpoint
   *
   * @throws {@link WebhookEndpoints.GetV1WebhookEndpointsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1WebhookEndpointsById(
    request: WebhookEndpoints.GetV1WebhookEndpointsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpoint, WebhookEndpoints.GetV1WebhookEndpointsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEndpointInternalSchema },
        errorFactory: WebhookEndpoints.GetV1WebhookEndpointsByIdError,
      },
      options,
    );
  }

  /**
   * Recent deliveries
   *
   * @remarks
   * The last 50 attempts: status, attempt count, response code, and the exact body we sent.
   *
   * **Scope:** `read`
   *
   * @returns Deliveries, newest first
   *
   * @throws {@link WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1WebhookEndpointsByIdDeliveries(
    request: WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    V1WebhookEndpointsDeliveriesResponse,
    WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints/{id}/deliveries"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1WebhookEndpointsDeliveriesResponseSchema },
        errorFactory: WebhookEndpoints.GetV1WebhookEndpointsByIdDeliveriesError,
      },
      options,
    );
  }

  /**
   * The event catalogue
   *
   * @remarks
   * Every event type an endpoint can subscribe to, with a description and an example payload.
   *
   * **Scope:** `read`
   *
   * @returns Event types
   *
   * @throws {@link WebhookEndpoints.GetV1WebhookEventsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1WebhookEvents(
    options?: RequestOptions,
  ): ApiPromise<V1WebhookEventsResponse, WebhookEndpoints.GetV1WebhookEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhook_events"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1WebhookEventsResponseSchema },
        errorFactory: WebhookEndpoints.GetV1WebhookEventsError,
      },
      options,
    );
  }

  /**
   * Replay a delivery
   *
   * @remarks
   * Queues a fresh delivery carrying the original payload and the original `webhook-id`, so a
   * consumer that de-duplicates is unaffected. The original log row stays exactly as it was.
   *
   * **Scope:** `webhooks:write` (or `write`)
   *
   * @returns The queued replay
   *
   * @throws {@link WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1WebhookDeliveriesByIdReplay(
    request: WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayRequest,
    options?: RequestOptions,
  ): ApiPromise<V1WebhookDeliveriesReplayResponse, WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhook_deliveries/{id}/replay"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1WebhookDeliveriesReplayResponseSchema },
        errorFactory: WebhookEndpoints.PostV1WebhookDeliveriesByIdReplayError,
      },
      options,
    );
  }

  /**
   * Create a webhook endpoint
   *
   * @remarks
   * HTTPS, public address only. The response carries `secret` exactly once.
   *
   * **Scope:** `webhooks:write` (or `write`)
   *
   * @returns The new endpoint, with its secret
   *
   * @throws {@link WebhookEndpoints.PostV1WebhookEndpointsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1WebhookEndpoints(
    request: WebhookEndpoints.PostV1WebhookEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: webhookEndpointCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: webhookEndpointInternalSchema },
        errorFactory: WebhookEndpoints.PostV1WebhookEndpointsError,
      },
      options,
    );
  }

  /**
   * Update a webhook endpoint
   *
   * @remarks
   * **Scope:** `webhooks:write` (or `write`)
   *
   * @returns The updated endpoint
   *
   * @throws {@link WebhookEndpoints.PostV1WebhookEndpointsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1WebhookEndpointsById(
    request: WebhookEndpoints.PostV1WebhookEndpointsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: webhookEndpointUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: webhookEndpointInternalSchema },
        errorFactory: WebhookEndpoints.PostV1WebhookEndpointsByIdError,
      },
      options,
    );
  }

  /**
   * Send a test event
   *
   * @remarks
   * Delivers a sample event to the endpoint right now, once, and reports what came back. If it
   * can't be sent from here straight away, `outcome` is `pending` and `response_status` is null:
   * the delivery is queued and goes out within five minutes, and its result appears in the delivery
   * log. The delivery lands in the log like any other, so you can see exactly what was sent, and it
   * carries both signature schemes.
   *
   * **Scope:** `webhooks:write` (or `write`)
   *
   * @returns What the one attempt did
   *
   * @throws {@link WebhookEndpoints.PostV1WebhookEndpointsByIdPingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1WebhookEndpointsByIdPing(
    request: WebhookEndpoints.PostV1WebhookEndpointsByIdPingRequest,
    options?: RequestOptions,
  ): ApiPromise<V1WebhookEndpointsPingResponse, WebhookEndpoints.PostV1WebhookEndpointsByIdPingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints/{id}/ping"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1WebhookEndpointsPingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: v1WebhookEndpointsPingResponseSchema },
        errorFactory: WebhookEndpoints.PostV1WebhookEndpointsByIdPingError,
      },
      options,
    );
  }

  /**
   * Rotate the signing secret
   *
   * @remarks
   * Deliveries after this call are signed with the new secret, and with the old one as well for 24
   * hours (two `v1=` entries in `Rail-Signature`), so you can swap at your own pace.
   *
   * **Scope:** `webhooks:write` (or `write`)
   *
   * @returns The endpoint, with its new secret
   *
   * @throws {@link WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1WebhookEndpointsByIdRotateSecret(
    request: WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhookEndpoint, WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhook_endpoints/{id}/rotate_secret"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEndpointInternalSchema },
        errorFactory: WebhookEndpoints.PostV1WebhookEndpointsByIdRotateSecretError,
      },
      options,
    );
  }
}

export namespace WebhookEndpoints {
  export type DeleteV1WebhookEndpointsByIdRequest = {
    /** Prefixed id (`whe_…`) */
    id: string;
  };

  export const deleteV1WebhookEndpointsByIdRequestSchema: Schema<DeleteV1WebhookEndpointsByIdRequest> =
    s.lazySchema(() =>
      s.object<DeleteV1WebhookEndpointsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?whe_")),
      }),
    );

  export class DeleteV1WebhookEndpointsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1WebhookEndpointsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1WebhookEndpointsRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** No relations on this resource */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export class GetV1WebhookEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1WebhookEndpointsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1WebhookEndpointsByIdRequest = {
    /** Prefixed id (`whe_…`) */
    id: string;
  };

  export const getV1WebhookEndpointsByIdRequestSchema: Schema<GetV1WebhookEndpointsByIdRequest> =
    s.lazySchema(() =>
      s.object<GetV1WebhookEndpointsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?whe_")),
      }),
    );

  export class GetV1WebhookEndpointsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1WebhookEndpointsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1WebhookEndpointsByIdDeliveriesRequest = {
    /** Prefixed id (`whe_…`) */
    id: string;
  };

  export const getV1WebhookEndpointsByIdDeliveriesRequestSchema: Schema<GetV1WebhookEndpointsByIdDeliveriesRequest> =
    s.lazySchema(() =>
      s.object<GetV1WebhookEndpointsByIdDeliveriesRequest>({
        id: s.string().check(s.pattern("^(sample_)?whe_")),
      }),
    );

  export class GetV1WebhookEndpointsByIdDeliveriesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1WebhookEndpointsByIdDeliveriesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class GetV1WebhookEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1WebhookEventsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1WebhookDeliveriesByIdReplayRequest = {
    /** Prefixed id (`whd_…`) */
    id: string;
  };

  export const postV1WebhookDeliveriesByIdReplayRequestSchema: Schema<PostV1WebhookDeliveriesByIdReplayRequest> =
    s.lazySchema(() =>
      s.object<PostV1WebhookDeliveriesByIdReplayRequest>({
        id: s.string().check(s.pattern("^(sample_)?whd_")),
      }),
    );

  export class PostV1WebhookDeliveriesByIdReplayError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1WebhookDeliveriesByIdReplayError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1WebhookEndpointsRequest = {
    body: WebhookEndpointCreate;
  };

  export class PostV1WebhookEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1WebhookEndpointsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1WebhookEndpointsByIdRequest = {
    /** Prefixed id (`whe_…`) */
    id: string;
    body: WebhookEndpointUpdate;
  };

  export const postV1WebhookEndpointsByIdRequestSchema: Schema<PostV1WebhookEndpointsByIdRequest> =
    s.lazySchema(() =>
      s.object<PostV1WebhookEndpointsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?whe_")),
        body: webhookEndpointUpdateSchema,
      }),
    );

  export class PostV1WebhookEndpointsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1WebhookEndpointsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1WebhookEndpointsByIdPingRequest = {
    /** Prefixed id (`whe_…`) */
    id: string;
    body?: V1WebhookEndpointsPingRequest;
  };

  export const postV1WebhookEndpointsByIdPingRequestSchema: Schema<PostV1WebhookEndpointsByIdPingRequest> =
    s.lazySchema(() =>
      s.object<PostV1WebhookEndpointsByIdPingRequest>({
        id: s.string().check(s.pattern("^(sample_)?whe_")),
        body: s.optional(s.lazy(() => v1WebhookEndpointsPingRequestSchema)),
      }),
    );

  export class PostV1WebhookEndpointsByIdPingError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1WebhookEndpointsByIdPingError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1WebhookEndpointsByIdRotateSecretRequest = {
    /** Prefixed id (`whe_…`) */
    id: string;
  };

  export const postV1WebhookEndpointsByIdRotateSecretRequestSchema: Schema<PostV1WebhookEndpointsByIdRotateSecretRequest> =
    s.lazySchema(() =>
      s.object<PostV1WebhookEndpointsByIdRotateSecretRequest>({
        id: s.string().check(s.pattern("^(sample_)?whe_")),
      }),
    );

  export class PostV1WebhookEndpointsByIdRotateSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1WebhookEndpointsByIdRotateSecretError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
