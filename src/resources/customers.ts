import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { customerCreateInternalSchema, type CustomerCreate } from "../models/customer-create.js";
import { customerListInternalSchema, type CustomerList } from "../models/customer-list.js";
import {
  customerUpdateInternalSchema,
  customerUpdateSchema,
  type CustomerUpdate,
} from "../models/customer-update.js";
import { customerInternalSchema, type Customer } from "../models/customer.js";
import { deletedInternalSchema, type Deleted } from "../models/deleted.js";
import { errorSchema, type Error } from "../models/error.js";
import { statusRefundedSchema, type StatusRefunded } from "../models/status-refunded.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Customers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a customer
   *
   * @remarks
   * Refused once the customer has sales: money that moved stays on the ledger.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link Customers.DeleteV1CustomersByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1CustomersById(
    request: Customers.DeleteV1CustomersByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Customers.DeleteV1CustomersByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/customers/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Customers.DeleteV1CustomersByIdError,
      },
      options,
    );
  }

  /**
   * List customers
   *
   * @remarks
   * Six explicit statuses, `refunded` included. The envelope is the same flat `{ data, has_more,
   * total_count }` as every other list.
   *
   * **Scope:** `read`
   *
   * @returns Customers
   *
   * @throws {@link Customers.GetV1CustomersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Customers(
    request: Customers.GetV1CustomersRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomerList, Customers.GetV1CustomersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/customers"),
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
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusRefundedSchema)) },
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "external_customer_id", value: request.externalCustomerId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customerListInternalSchema },
        errorFactory: Customers.GetV1CustomersError,
      },
      options,
    );
  }

  /**
   * Retrieve a customer
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The customer
   *
   * @throws {@link Customers.GetV1CustomersByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1CustomersById(
    request: Customers.GetV1CustomersByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Customer, Customers.GetV1CustomersByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/customers/{id}"),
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
        success: { kind: "json", schema: customerInternalSchema },
        errorFactory: Customers.GetV1CustomersByIdError,
      },
      options,
    );
  }

  /**
   * Create a customer
   *
   * @remarks
   * Through a click (`click_id`, the referral's identity carries over and the partner is whoever
   * owns it) or directly to a partner (`partner_id`, recorded as `tracked_by: api`). Set
   * `external_customer_id` so charges you send later match.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The new customer
   *
   * @throws {@link Customers.PostV1CustomersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Customers(
    request: Customers.PostV1CustomersRequest,
    options?: RequestOptions,
  ): ApiPromise<Customer, Customers.PostV1CustomersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/customers"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: customerCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: customerInternalSchema },
        errorFactory: Customers.PostV1CustomersError,
      },
      options,
    );
  }

  /**
   * Update a customer
   *
   * @remarks
   * `partner_id` reassigns the customer; the change is recorded as manual attribution and shown to
   * both partners.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The updated customer
   *
   * @throws {@link Customers.PostV1CustomersByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1CustomersById(
    request: Customers.PostV1CustomersByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Customer, Customers.PostV1CustomersByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/customers/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: customerUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: customerInternalSchema },
        errorFactory: Customers.PostV1CustomersByIdError,
      },
      options,
    );
  }
}

export namespace Customers {
  export type DeleteV1CustomersByIdRequest = {
    /** Prefixed id (`cus_…`) */
    id: string;
  };

  export const deleteV1CustomersByIdRequestSchema: Schema<DeleteV1CustomersByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1CustomersByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?cus_")),
    }),
  );

  export class DeleteV1CustomersByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1CustomersByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CustomersRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, referral, link */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    partnerId?: string;
    status?: StatusRefunded;
    email?: string;
    externalCustomerId?: string;
  };

  export class GetV1CustomersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CustomersError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CustomersByIdRequest = {
    /** Prefixed id (`cus_…`) */
    id: string;
    /** Relations to embed: partner, referral, link */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1CustomersByIdRequestSchema: Schema<GetV1CustomersByIdRequest> = s.lazySchema(() =>
    s.object<GetV1CustomersByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?cus_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1CustomersByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CustomersByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CustomersRequest = {
    body: CustomerCreate;
  };

  export class PostV1CustomersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CustomersError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CustomersByIdRequest = {
    /** Prefixed id (`cus_…`) */
    id: string;
    body: CustomerUpdate;
  };

  export const postV1CustomersByIdRequestSchema: Schema<PostV1CustomersByIdRequest> = s.lazySchema(() =>
    s.object<PostV1CustomersByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?cus_")),
      body: customerUpdateSchema,
    }),
  );

  export class PostV1CustomersByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CustomersByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
