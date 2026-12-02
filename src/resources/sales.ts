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
import { refundResultInternalSchema, type RefundResult } from "../models/refund-result.js";
import { refundedSchema, type Refunded } from "../models/refunded.js";
import { saleCreateInternalSchema, type SaleCreate } from "../models/sale-create.js";
import { saleListInternalSchema, type SaleList } from "../models/sale-list.js";
import { saleWithOutcomeInternalSchema, type SaleWithOutcome } from "../models/sale-with-outcome.js";
import { saleInternalSchema, type Sale } from "../models/sale.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import { v1SalesRefundRequestSchema, type V1SalesRefundRequest } from "../models/v1-sales-refund-request.js";
import type { Servers } from "../servers.js";

export class Sales {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List sales
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns Sales
   *
   * @throws {@link Sales.GetV1SalesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Sales(
    request: Sales.GetV1SalesRequest,
    options?: RequestOptions,
  ): ApiPromise<SaleList, Sales.GetV1SalesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sales"),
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
          { name: "customer_id", value: request.customerId, schema: s.optional(s.string()) },
          { name: "occurred_after", value: request.occurredAfter, schema: s.optional(s.string()) },
          { name: "occurred_before", value: request.occurredBefore, schema: s.optional(s.string()) },
          { name: "refunded", value: request.refunded, schema: s.optional(s.lazy(() => refundedSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: saleListInternalSchema },
        errorFactory: Sales.GetV1SalesError,
      },
      options,
    );
  }

  /**
   * Retrieve a sale
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The sale
   *
   * @throws {@link Sales.GetV1SalesByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1SalesById(
    request: Sales.GetV1SalesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Sale, Sales.GetV1SalesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sales/{id}"),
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
        success: { kind: "json", schema: saleInternalSchema },
        errorFactory: Sales.GetV1SalesByIdError,
      },
      options,
    );
  }

  /**
   * Record a sale
   *
   * @remarks
   * Charge -> sale -> commission -> balance, atomically, through the same writer the processor
   * webhooks use. Idempotent on `external_charge_id`: sending the same charge twice returns the
   * same sale with a 200 instead of a 201. `amount_minor` is gross; tax is subtracted before the
   * rate when the program commissions on net revenue. The response says explicitly whether money
   * followed: `activity_outcome` is `commission_created` or `sale_recorded`, and a sale that paid
   * nobody carries machine-readable `warnings` instead of failing the call. Customer auto-enrol
   * runs on processor webhooks, not on this endpoint. Charge ids are unique per program, so another
   * program using the same id never affects yours. A charge id already recorded in your program in
   * the other mode (a test-mode id sent with a live key, or the reverse) answers 409
   * `external_charge_id_taken` with no sale fields.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns Already recorded: the existing sale
   *
   * @throws {@link Sales.PostV1SalesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Sales(
    request: Sales.PostV1SalesRequest,
    options?: RequestOptions,
  ): ApiPromise<SaleWithOutcome, Sales.PostV1SalesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sales"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: saleCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: saleWithOutcomeInternalSchema },
        errorFactory: Sales.PostV1SalesError,
      },
      options,
    );
  }

  /**
   * Refund a sale
   *
   * @remarks
   * Voids the sale's unpaid commissions; an already-paid commission becomes a clawback against the
   * partner's next balance. Replay-safe: refunding twice is a no-op.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns What the refund did
   *
   * @throws {@link Sales.PostV1SalesByIdRefundError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1SalesByIdRefund(
    request: Sales.PostV1SalesByIdRefundRequest,
    options?: RequestOptions,
  ): ApiPromise<RefundResult, Sales.PostV1SalesByIdRefundError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sales/{id}/refund"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SalesRefundRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: refundResultInternalSchema },
        errorFactory: Sales.PostV1SalesByIdRefundError,
      },
      options,
    );
  }
}

export namespace Sales {
  export type GetV1SalesRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, customer */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    partnerId?: string;
    customerId?: string;
    occurredAfter?: string;
    occurredBefore?: string;
    refunded?: Refunded;
  };

  export class GetV1SalesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1SalesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1SalesByIdRequest = {
    /** Prefixed id (`sale_…`) */
    id: string;
    /** Relations to embed: partner, customer */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1SalesByIdRequestSchema: Schema<GetV1SalesByIdRequest> = s.lazySchema(() =>
    s.object<GetV1SalesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?sale_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1SalesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1SalesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1SalesRequest = {
    body: SaleCreate;
  };

  export class PostV1SalesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1SalesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error7", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1SalesByIdRefundRequest = {
    /** Prefixed id (`sale_…`) */
    id: string;
    body?: V1SalesRefundRequest;
  };

  export const postV1SalesByIdRefundRequestSchema: Schema<PostV1SalesByIdRefundRequest> = s.lazySchema(() =>
    s.object<PostV1SalesByIdRefundRequest>({
      id: s.string().check(s.pattern("^(sample_)?sale_")),
      body: s.optional(s.lazy(() => v1SalesRefundRequestSchema)),
    }),
  );

  export class PostV1SalesByIdRefundError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1SalesByIdRefundError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
