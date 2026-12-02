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
import { resourceCreateInternalSchema, type ResourceCreate } from "../models/resource-create.js";
import { resourceListInternalSchema, type ResourceList } from "../models/resource-list.js";
import {
  resourceUpdateInternalSchema,
  resourceUpdateSchema,
  type ResourceUpdate,
} from "../models/resource-update.js";
import { resourceInternalSchema, type Resource } from "../models/resource.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Resources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a resource
   *
   * @remarks
   * Files also lose their stored blob, best effort.
   *
   * **Scope:** `write`
   *
   * @returns Deleted
   *
   * @throws {@link Resources.DeleteV1ResourcesByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1ResourcesById(
    request: Resources.DeleteV1ResourcesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Resources.DeleteV1ResourcesByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/resources/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Resources.DeleteV1ResourcesByIdError,
      },
      options,
    );
  }

  /**
   * List resources
   *
   * @remarks
   * Everything on the shelf, folders flattened onto each row. Empty `group_ids` and `tag_ids` mean
   * every partner sees it.
   *
   * **Scope:** `read`
   *
   * @returns Resources
   *
   * @throws {@link Resources.GetV1ResourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Resources(
    request: Resources.GetV1ResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ResourceList, Resources.GetV1ResourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/resources"),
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
        success: { kind: "json", schema: resourceListInternalSchema },
        errorFactory: Resources.GetV1ResourcesError,
      },
      options,
    );
  }

  /**
   * Retrieve a resource
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The resource
   *
   * @throws {@link Resources.GetV1ResourcesByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1ResourcesById(
    request: Resources.GetV1ResourcesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Resource, Resources.GetV1ResourcesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/resources/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: resourceInternalSchema },
        errorFactory: Resources.GetV1ResourcesByIdError,
      },
      options,
    );
  }

  /**
   * Create a link resource
   *
   * @remarks
   * A link on the shelf, published straight away unless you say otherwise. File uploads happen in
   * the dashboard.
   *
   * **Scope:** `write`
   *
   * @returns The new resource
   *
   * @throws {@link Resources.PostV1ResourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Resources(
    request: Resources.PostV1ResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<Resource, Resources.PostV1ResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/resources"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: resourceCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: resourceInternalSchema },
        errorFactory: Resources.PostV1ResourcesError,
      },
      options,
    );
  }

  /**
   * Update a resource
   *
   * @remarks
   * Title, folder, audience scoping and `published`; `url` on links only. Moving folders puts the
   * resource at the end of the new one.
   *
   * **Scope:** `write`
   *
   * @returns The resource
   *
   * @throws {@link Resources.PostV1ResourcesByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1ResourcesById(
    request: Resources.PostV1ResourcesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Resource, Resources.PostV1ResourcesByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/resources/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: resourceUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: resourceInternalSchema },
        errorFactory: Resources.PostV1ResourcesByIdError,
      },
      options,
    );
  }
}

export namespace Resources {
  export type DeleteV1ResourcesByIdRequest = {
    /** Prefixed id (`res_…`) */
    id: string;
  };

  export const deleteV1ResourcesByIdRequestSchema: Schema<DeleteV1ResourcesByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1ResourcesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?res_")),
    }),
  );

  export class DeleteV1ResourcesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1ResourcesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1ResourcesRequest = {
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

  export class GetV1ResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ResourcesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1ResourcesByIdRequest = {
    /** Prefixed id (`res_…`) */
    id: string;
  };

  export const getV1ResourcesByIdRequestSchema: Schema<GetV1ResourcesByIdRequest> = s.lazySchema(() =>
    s.object<GetV1ResourcesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?res_")),
    }),
  );

  export class GetV1ResourcesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ResourcesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1ResourcesRequest = {
    body: ResourceCreate;
  };

  export class PostV1ResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1ResourcesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1ResourcesByIdRequest = {
    /** Prefixed id (`res_…`) */
    id: string;
    body: ResourceUpdate;
  };

  export const postV1ResourcesByIdRequestSchema: Schema<PostV1ResourcesByIdRequest> = s.lazySchema(() =>
    s.object<PostV1ResourcesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?res_")),
      body: resourceUpdateSchema,
    }),
  );

  export class PostV1ResourcesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1ResourcesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
