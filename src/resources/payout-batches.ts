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
import { payoutBatchCreateInternalSchema, type PayoutBatchCreate } from "../models/payout-batch-create.js";
import { payoutBatchListInternalSchema, type PayoutBatchList } from "../models/payout-batch-list.js";
import { payoutBatchRunInternalSchema, type PayoutBatchRun } from "../models/payout-batch-run.js";
import { payoutBatchInternalSchema, type PayoutBatch } from "../models/payout-batch.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class PayoutBatches {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List payout batches
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns Batches
   *
   * @throws {@link PayoutBatches.GetV1PayoutBatchesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1PayoutBatches(
    request: PayoutBatches.GetV1PayoutBatchesRequest,
    options?: RequestOptions,
  ): ApiPromise<PayoutBatchList, PayoutBatches.GetV1PayoutBatchesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/payout_batches"),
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
        success: { kind: "json", schema: payoutBatchListInternalSchema },
        errorFactory: PayoutBatches.GetV1PayoutBatchesError,
      },
      options,
    );
  }

  /**
   * Retrieve a payout batch
   *
   * @remarks
   * The payouts inside it are `GET /v1/payouts?batch_id=…`.
   *
   * **Scope:** `read`
   *
   * @returns The batch
   *
   * @throws {@link PayoutBatches.GetV1PayoutBatchesByIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1PayoutBatchesById(
    request: PayoutBatches.GetV1PayoutBatchesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<PayoutBatch, PayoutBatches.GetV1PayoutBatchesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/payout_batches/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: payoutBatchInternalSchema },
        errorFactory: PayoutBatches.GetV1PayoutBatchesByIdError,
      },
      options,
    );
  }

  /**
   * Generate a payout batch
   *
   * @remarks
   * Turns every `due` commission up to `period_end` into payouts, one per partner per currency,
   * netting clawbacks and applying the threshold, payout-method and tax-form checks. Idempotent per
   * partner per month: a second run for the same month skips partners already paid and re-evaluates
   * the not-eligible ones. Money does not move; this creates the payable set.
   *
   * **Scope:** `payouts:write` (or `write`)
   *
   * @returns What the run produced
   *
   * @throws {@link PayoutBatches.PostV1PayoutBatchesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1PayoutBatches(
    request: PayoutBatches.PostV1PayoutBatchesRequest,
    options?: RequestOptions,
  ): ApiPromise<PayoutBatchRun, PayoutBatches.PostV1PayoutBatchesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/payout_batches"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: payoutBatchCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: payoutBatchRunInternalSchema },
        errorFactory: PayoutBatches.PostV1PayoutBatchesError,
      },
      options,
    );
  }
}

export namespace PayoutBatches {
  export type GetV1PayoutBatchesRequest = {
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

  export class GetV1PayoutBatchesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1PayoutBatchesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1PayoutBatchesByIdRequest = {
    /** Prefixed id (`batch_…`) */
    id: string;
  };

  export const getV1PayoutBatchesByIdRequestSchema: Schema<GetV1PayoutBatchesByIdRequest> = s.lazySchema(() =>
    s.object<GetV1PayoutBatchesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?batch_")),
    }),
  );

  export class GetV1PayoutBatchesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1PayoutBatchesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1PayoutBatchesRequest = {
    body: PayoutBatchCreate;
  };

  export class PostV1PayoutBatchesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1PayoutBatchesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
