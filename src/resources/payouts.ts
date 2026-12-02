import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import { payoutListInternalSchema, type PayoutList } from "../models/payout-list.js";
import { payoutMarkPaidSchema, type PayoutMarkPaid } from "../models/payout-mark-paid.js";
import { payoutInternalSchema, type Payout } from "../models/payout.js";
import {
  statusAffiliaterailComPayoutsApiSchema,
  type StatusAffiliaterailComPayoutsApi,
} from "../models/status-affiliaterail-com-payouts-api.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Payouts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List payouts
   *
   * @remarks
   * `not_eligible` payouts carry the reason in words. Nothing is dropped silently.
   *
   * **Scope:** `read`
   *
   * @returns Payouts
   *
   * @throws {@link Payouts.GetV1PayoutsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Payouts(
    request: Payouts.GetV1PayoutsRequest,
    options?: RequestOptions,
  ): ApiPromise<PayoutList, Payouts.GetV1PayoutsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/payouts"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
          { name: "batch_id", value: request.batchId, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusAffiliaterailComPayoutsApiSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: payoutListInternalSchema },
        errorFactory: Payouts.GetV1PayoutsError,
      },
      options,
    );
  }

  /**
   * Retrieve a payout
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The payout
   *
   * @throws {@link Payouts.GetV1PayoutsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1PayoutsById(
    request: Payouts.GetV1PayoutsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Payout, Payouts.GetV1PayoutsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/payouts/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: payoutInternalSchema },
        errorFactory: Payouts.GetV1PayoutsByIdError,
      },
      options,
    );
  }

  /**
   * Mark a payout paid
   *
   * @remarks
   * You paid it yourself, outside PayPal or Wise. Moves the commissions to `paid` and the money
   * from due to paid. Allowed from `pending` and `failed`; never while a rail has it in flight,
   * never twice.
   *
   * **Scope:** `payouts:write` (or `write`)
   *
   * @returns The payout
   *
   * @throws {@link Payouts.PostV1PayoutsByIdMarkPaidError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1PayoutsByIdMarkPaid(
    request: Payouts.PostV1PayoutsByIdMarkPaidRequest,
    options?: RequestOptions,
  ): ApiPromise<Payout, Payouts.PostV1PayoutsByIdMarkPaidError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/payouts/{id}/mark_paid"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => payoutMarkPaidSchema)) },
      },
      {
        success: { kind: "json", schema: payoutInternalSchema },
        errorFactory: Payouts.PostV1PayoutsByIdMarkPaidError,
      },
      options,
    );
  }
}

export namespace Payouts {
  export type GetV1PayoutsRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, batch */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    partnerId?: string;
    batchId?: string;
    status?: StatusAffiliaterailComPayoutsApi;
  };

  export class GetV1PayoutsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1PayoutsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1PayoutsByIdRequest = {
    /** Prefixed id (`pyt_…`) */
    id: string;
    /** Relations to embed: partner, batch */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1PayoutsByIdRequestSchema: Schema<GetV1PayoutsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1PayoutsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?pyt_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1PayoutsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1PayoutsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1PayoutsByIdMarkPaidRequest = {
    /** Prefixed id (`pyt_…`) */
    id: string;
    body?: PayoutMarkPaid;
  };

  export const postV1PayoutsByIdMarkPaidRequestSchema: Schema<PostV1PayoutsByIdMarkPaidRequest> =
    s.lazySchema(() =>
      s.object<PostV1PayoutsByIdMarkPaidRequest>({
        id: s.string().check(s.pattern("^(sample_)?pyt_")),
        body: s.optional(s.lazy(() => payoutMarkPaidSchema)),
      }),
    );

  export class PostV1PayoutsByIdMarkPaidError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1PayoutsByIdMarkPaidError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
