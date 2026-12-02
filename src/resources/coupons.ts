import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { couponCreateInternalSchema, type CouponCreate } from "../models/coupon-create.js";
import { couponListInternalSchema, type CouponList } from "../models/coupon-list.js";
import {
  couponUpdateInternalSchema,
  couponUpdateSchema,
  type CouponUpdate,
} from "../models/coupon-update.js";
import { couponInternalSchema, type Coupon } from "../models/coupon.js";
import { deletedInternalSchema, type Deleted } from "../models/deleted.js";
import { errorSchema, type Error } from "../models/error.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Coupons {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a coupon
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link Coupons.DeleteV1CouponsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1CouponsById(
    request: Coupons.DeleteV1CouponsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Coupons.DeleteV1CouponsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/coupons/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Coupons.DeleteV1CouponsByIdError,
      },
      options,
    );
  }

  /**
   * List coupons
   *
   * @remarks
   * Coupon codes are created by you in your payment processor and registered here so a checkout
   * that used one is attributed to the partner.
   *
   * **Scope:** `read`
   *
   * @returns Coupons
   *
   * @throws {@link Coupons.GetV1CouponsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Coupons(
    request: Coupons.GetV1CouponsRequest,
    options?: RequestOptions,
  ): ApiPromise<CouponList, Coupons.GetV1CouponsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/coupons"),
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
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: couponListInternalSchema },
        errorFactory: Coupons.GetV1CouponsError,
      },
      options,
    );
  }

  /**
   * Retrieve a coupon
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The coupon
   *
   * @throws {@link Coupons.GetV1CouponsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1CouponsById(
    request: Coupons.GetV1CouponsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Coupon, Coupons.GetV1CouponsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/coupons/{id}"),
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
        success: { kind: "json", schema: couponInternalSchema },
        errorFactory: Coupons.GetV1CouponsByIdError,
      },
      options,
    );
  }

  /**
   * Create a coupon
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The new coupon
   *
   * @throws {@link Coupons.PostV1CouponsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Coupons(
    request: Coupons.PostV1CouponsRequest,
    options?: RequestOptions,
  ): ApiPromise<Coupon, Coupons.PostV1CouponsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/coupons"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: couponCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: couponInternalSchema },
        errorFactory: Coupons.PostV1CouponsError,
      },
      options,
    );
  }

  /**
   * Update a coupon
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The updated coupon
   *
   * @throws {@link Coupons.PostV1CouponsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1CouponsById(
    request: Coupons.PostV1CouponsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Coupon, Coupons.PostV1CouponsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/coupons/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: couponUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: couponInternalSchema },
        errorFactory: Coupons.PostV1CouponsByIdError,
      },
      options,
    );
  }
}

export namespace Coupons {
  export type DeleteV1CouponsByIdRequest = {
    /** Prefixed id (`cpn_…`) */
    id: string;
  };

  export const deleteV1CouponsByIdRequestSchema: Schema<DeleteV1CouponsByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1CouponsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?cpn_")),
    }),
  );

  export class DeleteV1CouponsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1CouponsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CouponsRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, group */
    expand?: Expand;
    /** Extras to include: stats */
    include?: Include;
    partnerId?: string;
  };

  export class GetV1CouponsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CouponsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CouponsByIdRequest = {
    /** Prefixed id (`cpn_…`) */
    id: string;
    /** Relations to embed: partner, group */
    expand?: Expand;
    /** Extras to include: stats */
    include?: Include;
  };

  export const getV1CouponsByIdRequestSchema: Schema<GetV1CouponsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1CouponsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?cpn_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1CouponsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CouponsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CouponsRequest = {
    body: CouponCreate;
  };

  export class PostV1CouponsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CouponsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CouponsByIdRequest = {
    /** Prefixed id (`cpn_…`) */
    id: string;
    body: CouponUpdate;
  };

  export const postV1CouponsByIdRequestSchema: Schema<PostV1CouponsByIdRequest> = s.lazySchema(() =>
    s.object<PostV1CouponsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?cpn_")),
      body: couponUpdateSchema,
    }),
  );

  export class PostV1CouponsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CouponsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
