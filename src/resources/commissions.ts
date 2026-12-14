import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { commissionCreateInternalSchema, type CommissionCreate } from "../models/commission-create.js";
import { commissionDecisionSchema, type CommissionDecision } from "../models/commission-decision.js";
import { commissionListInternalSchema, type CommissionList } from "../models/commission-list.js";
import {
  commissionRejectInternalSchema,
  commissionRejectSchema,
  type CommissionReject,
} from "../models/commission-reject.js";
import { commissionInternalSchema, type Commission } from "../models/commission.js";
import { errorSchema, type Error } from "../models/error.js";
import { kindSchema, type Kind } from "../models/kind.js";
import {
  maturingCommissionListInternalSchema,
  type MaturingCommissionList,
} from "../models/maturing-commission-list.js";
import {
  statusAffiliaterailComCommissionsApiSchema,
  type StatusAffiliaterailComCommissionsApi,
} from "../models/status-affiliaterail-com-commissions-api.js";
import {
  statusGetV1CommissionsMaturingSchema,
  type StatusGetV1CommissionsMaturing,
} from "../models/status-get-v1-commissions-maturing.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Commissions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List commissions
   *
   * @remarks
   * Every commission says which rule and which branch produced it.
   *
   * **Scope:** `read`
   *
   * @returns Commissions
   *
   * @throws {@link Commissions.GetV1CommissionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Commissions(
    request: Commissions.GetV1CommissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<CommissionList, Commissions.GetV1CommissionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/commissions"),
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
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusAffiliaterailComCommissionsApiSchema)),
          },
          { name: "sale_id", value: request.saleId, schema: s.optional(s.string()) },
          { name: "payout_id", value: request.payoutId, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.lazy(() => kindSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: commissionListInternalSchema },
        errorFactory: Commissions.GetV1CommissionsError,
      },
      options,
    );
  }

  /**
   * Retrieve a commission
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The commission
   *
   * @throws {@link Commissions.GetV1CommissionsByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1CommissionsById(
    request: Commissions.GetV1CommissionsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Commission, Commissions.GetV1CommissionsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/commissions/{id}"),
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
        success: { kind: "json", schema: commissionInternalSchema },
        errorFactory: Commissions.GetV1CommissionsByIdError,
      },
      options,
    );
  }

  /**
   * What matures between two dates
   *
   * @remarks
   * Commissions whose `mature_at` falls inside the inclusive range, oldest first, straight off the
   * maturity index. This answers the most common partner question, when am I paid: `approved`
   * commissions become payable at `mature_at`; `pending` ones still need approval first, so filter
   * by `status` when you only want the certain money. Amounts are integer minor units with their
   * currency, as everywhere.
   *
   * **Scope:** `read`
   *
   * @returns Commissions in maturity order
   *
   * @throws {@link Commissions.GetV1CommissionsMaturingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1CommissionsMaturing(
    request: Commissions.GetV1CommissionsMaturingRequest,
    options?: RequestOptions,
  ): ApiPromise<MaturingCommissionList, Commissions.GetV1CommissionsMaturingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/commissions/maturing"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "from", value: request.from, schema: s.string() },
          { name: "to", value: request.to, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusGetV1CommissionsMaturingSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: maturingCommissionListInternalSchema },
        errorFactory: Commissions.GetV1CommissionsMaturingError,
      },
      options,
    );
  }

  /**
   * Create a manual commission
   *
   * @remarks
   * A commission the engine did not produce: a bonus, or a missed referral attached to a sale.
   * Approved on creation, held for the program's holding period, audited with your reason.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The new commission
   *
   * @throws {@link Commissions.PostV1CommissionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Commissions(
    request: Commissions.PostV1CommissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<Commission, Commissions.PostV1CommissionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/commissions"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: commissionCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: commissionInternalSchema },
        errorFactory: Commissions.PostV1CommissionsError,
      },
      options,
    );
  }

  /**
   * Approve a commission
   *
   * @remarks
   * `pending` -> `approved`, or straight to `due` when the holding period has already run. Anything
   * else is refused with the reason.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The commission
   *
   * @throws {@link Commissions.PostV1CommissionsByIdApproveError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1CommissionsByIdApprove(
    request: Commissions.PostV1CommissionsByIdApproveRequest,
    options?: RequestOptions,
  ): ApiPromise<Commission, Commissions.PostV1CommissionsByIdApproveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/commissions/{id}/approve"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => commissionDecisionSchema)),
        },
      },
      {
        success: { kind: "json", schema: commissionInternalSchema },
        errorFactory: Commissions.PostV1CommissionsByIdApproveError,
      },
      options,
    );
  }

  /**
   * Reject a commission
   *
   * @remarks
   * Unpaid only. The reason is required and lands in the audit log and the partner's view.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The commission
   *
   * @throws {@link Commissions.PostV1CommissionsByIdRejectError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1CommissionsByIdReject(
    request: Commissions.PostV1CommissionsByIdRejectRequest,
    options?: RequestOptions,
  ): ApiPromise<Commission, Commissions.PostV1CommissionsByIdRejectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/commissions/{id}/reject"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: commissionRejectInternalSchema },
      },
      {
        success: { kind: "json", schema: commissionInternalSchema },
        errorFactory: Commissions.PostV1CommissionsByIdRejectError,
      },
      options,
    );
  }
}

export namespace Commissions {
  export type GetV1CommissionsRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, customer, sale, payout, rule */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    partnerId?: string;
    status?: StatusAffiliaterailComCommissionsApi;
    saleId?: string;
    payoutId?: string;
    kind?: Kind;
  };

  export class GetV1CommissionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CommissionsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CommissionsByIdRequest = {
    /** Prefixed id (`com_…`) */
    id: string;
    /** Relations to embed: partner, customer, sale, payout, rule */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1CommissionsByIdRequestSchema: Schema<GetV1CommissionsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1CommissionsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?com_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1CommissionsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CommissionsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CommissionsMaturingRequest = {
    /** Required on every list */
    programId: string;
    /** ISO-8601, inclusive. Required. */
    from: string;
    /** ISO-8601, inclusive. Required. */
    to: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, customer, sale, payout, rule */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    partnerId?: string;
    /** Default: both */
    status?: StatusGetV1CommissionsMaturing;
  };

  export class GetV1CommissionsMaturingError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CommissionsMaturingError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CommissionsRequest = {
    body: CommissionCreate;
  };

  export class PostV1CommissionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CommissionsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CommissionsByIdApproveRequest = {
    /** Prefixed id (`com_…`) */
    id: string;
    body?: CommissionDecision;
  };

  export const postV1CommissionsByIdApproveRequestSchema: Schema<PostV1CommissionsByIdApproveRequest> =
    s.lazySchema(() =>
      s.object<PostV1CommissionsByIdApproveRequest>({
        id: s.string().check(s.pattern("^(sample_)?com_")),
        body: s.optional(s.lazy(() => commissionDecisionSchema)),
      }),
    );

  export class PostV1CommissionsByIdApproveError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CommissionsByIdApproveError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CommissionsByIdRejectRequest = {
    /** Prefixed id (`com_…`) */
    id: string;
    body: CommissionReject;
  };

  export const postV1CommissionsByIdRejectRequestSchema: Schema<PostV1CommissionsByIdRejectRequest> =
    s.lazySchema(() =>
      s.object<PostV1CommissionsByIdRejectRequest>({
        id: s.string().check(s.pattern("^(sample_)?com_")),
        body: commissionRejectSchema,
      }),
    );

  export class PostV1CommissionsByIdRejectError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CommissionsByIdRejectError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
